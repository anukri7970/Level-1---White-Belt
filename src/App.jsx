import { useCallback, useState } from 'react'
import {
  getNetworkDetails,
  isConnected,
  requestAccess,
} from '@stellar/freighter-api'
import { Horizon, Networks } from '@stellar/stellar-sdk'
import WalletConnect from './components/WalletConnect'
import PaymentForm from './components/PaymentForm'
import './App.css'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const FRIEND_BOT_URL = 'https://friendbot.stellar.org'
const EXPLORER_ACCOUNT_URL = 'https://stellar.expert/explorer/testnet/account'

const server = new Horizon.Server(HORIZON_URL)

function shortenAddress(address) {
  if (!address) return ''
  return `${address.slice(0, 8)}...${address.slice(-8)}`
}

function getErrorMessage(error) {
  if (error?.response?.data?.extras?.result_codes) {
    const codes = error.response.data.extras.result_codes
    return `Transaction failed: ${JSON.stringify(codes)}`
  }

  return error?.message || 'Something went wrong. Please try again.'
}

function App() {
  const [pubKey, setPubKey] = useState('')
  const [network, setNetwork] = useState(null)
  const [balance, setBalance] = useState(null)
  const [balanceState, setBalanceState] = useState('idle')
  const [walletState, setWalletState] = useState('idle')
  const [fundState, setFundState] = useState('idle')
  const [notice, setNotice] = useState(null)

  const isTestnet = network?.networkPassphrase === Networks.TESTNET

  const fetchBalance = useCallback(async (key) => {
    if (!key) return

    setBalanceState('loading')
    try {
      const account = await server.loadAccount(key)
      const xlmBalance = account.balances.find((item) => item.asset_type === 'native')
      setBalance(xlmBalance?.balance ?? '0')
      setBalanceState('ready')
    } catch (error) {
      if (error?.response?.status === 404) {
        setBalance('0')
        setBalanceState('unfunded')
        return
      }

      setBalance(null)
      setBalanceState('error')
      setNotice({ type: 'error', message: getErrorMessage(error) })
    }
  }, [])

  const handleConnect = async () => {
    setWalletState('connecting')
    setNotice(null)

    try {
      const connection = await isConnected()
      if (connection.error || !connection.isConnected) {
        throw new Error('Freighter wallet was not detected. Install Freighter and refresh this page.')
      }

      const networkDetails = await getNetworkDetails()
      if (networkDetails.error) {
        throw new Error(networkDetails.error.message || 'Could not read the active Freighter network.')
      }

      const access = await requestAccess()
      if (access.error || !access.address) {
        throw new Error(access.error?.message || 'Wallet access was not approved.')
      }

      setNetwork(networkDetails)
      setPubKey(access.address)

      if (networkDetails.networkPassphrase !== Networks.TESTNET) {
        setBalance(null)
        setBalanceState('blocked')
        setNotice({
          type: 'error',
          message: 'Switch Freighter to Stellar Testnet before sending payments.',
        })
      } else {
        await fetchBalance(access.address)
      }
    } catch (error) {
      setNotice({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setWalletState('idle')
    }
  }

  const handleDisconnect = () => {
    setPubKey('')
    setNetwork(null)
    setBalance(null)
    setBalanceState('idle')
    setNotice(null)
  }

  const handleFundWallet = async () => {
    if (!pubKey) return

    setFundState('funding')
    setNotice(null)

    try {
      const response = await fetch(`${FRIEND_BOT_URL}?addr=${encodeURIComponent(pubKey)}`)
      if (!response.ok) {
        throw new Error('Friendbot could not fund this account. It may already be funded.')
      }

      await fetchBalance(pubKey)
      setNotice({
        type: 'success',
        message: 'Testnet account funded. Your XLM balance has been refreshed.',
      })
    } catch (error) {
      setNotice({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setFundState('idle')
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-panel" aria-labelledby="app-title">
        <div className="network-pill">
          <span className="status-dot" />
          Stellar Testnet
        </div>
        <h1 id="app-title">Stellar White Belt Pay</h1>
        <p>
          Connect Freighter, check your testnet XLM, fund a new account, and
          send a live payment with transaction confirmation.
        </p>
      </section>

      <section className="wallet-panel" aria-label="Stellar wallet controls">
        <WalletConnect
          pubKey={pubKey}
          onConnect={handleConnect}
          onDisconnect={handleDisconnect}
          loading={walletState === 'connecting'}
        />

        {notice && (
          <div className={`notice notice-${notice.type}`} role="status">
            {notice.message}
          </div>
        )}

        {pubKey && (
          <div className="account-summary">
            <div>
              <span className="label">Connected address</span>
              <a
                className="mono-link"
                href={`${EXPLORER_ACCOUNT_URL}/${pubKey}`}
                target="_blank"
                rel="noreferrer"
                title={pubKey}
              >
                {shortenAddress(pubKey)}
              </a>
            </div>

            <div>
              <span className="label">Freighter network</span>
              <strong className={isTestnet ? 'positive-text' : 'danger-text'}>
                {network?.network || 'Unknown'}
              </strong>
            </div>

            <div className="balance-block">
              <span className="label">XLM balance</span>
              <strong>
                {balanceState === 'loading' && 'Loading...'}
                {balanceState === 'ready' && `${Number(balance).toFixed(4)} XLM`}
                {balanceState === 'unfunded' && '0.0000 XLM'}
                {balanceState === 'blocked' && 'Switch to Testnet'}
                {balanceState === 'error' && 'Unavailable'}
              </strong>
              {balanceState === 'unfunded' && (
                <span className="helper-text">This testnet account has not been funded yet.</span>
              )}
            </div>

            {isTestnet && (
              <button
                className="secondary-button"
                type="button"
                onClick={handleFundWallet}
                disabled={fundState === 'funding'}
              >
                {fundState === 'funding' ? 'Funding...' : 'Fund with Friendbot'}
              </button>
            )}
          </div>
        )}

        {pubKey && isTestnet && (
          <PaymentForm
            pubKey={pubKey}
            server={server}
            onTransactionSuccess={() => fetchBalance(pubKey)}
          />
        )}
      </section>
    </main>
  )
}

export default App
