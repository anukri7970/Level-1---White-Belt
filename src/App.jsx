import { useState, useEffect } from 'react'
import { isConnected, getPublicKey, signTransaction } from '@stellar/freighter-api'
import { Horizon } from '@stellar/stellar-sdk'
import WalletConnect from './components/WalletConnect'
import PaymentForm from './components/PaymentForm'
import './App.css'

const server = new Horizon.Server("https://horizon-testnet.stellar.org")

function App() {
  const [pubKey, setPubKey] = useState("")
  const [balance, setBalance] = useState(null)
  const [loading, setLoading] = useState(false)

  // Fetch balance when pubKey changes
  useEffect(() => {
    if (pubKey) {
      fetchBalance(pubKey)
    } else {
      setBalance(null)
    }
  }, [pubKey])

  const fetchBalance = async (key) => {
    try {
      const account = await server.loadAccount(key)
      const xlmBalance = account.balances.find(b => b.asset_type === 'native')
      if (xlmBalance) {
        setBalance(xlmBalance.balance)
      } else {
        setBalance("0")
      }
    } catch (error) {
      console.error("Error fetching balance:", error)
      setBalance("Error/Not Funded")
    }
  }

  const handleConnect = async () => {
    try {
      const connected = await isConnected()
      if (connected) {
        setLoading(true)
        const key = await getPublicKey()
        setPubKey(key)
        setLoading(false)
      } else {
        alert("Freighter wallet not found! Please install the Freighter extension.")
      }
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  const handleDisconnect = () => {
    setPubKey("")
    setBalance(null)
  }

  return (
    <div className="app-container">
      <h1>Stellar Pay</h1>
      <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>
        Level 1 White Belt Submission
      </p>

      <div className="card">
        <WalletConnect 
          pubKey={pubKey} 
          onConnect={handleConnect} 
          onDisconnect={handleDisconnect}
          loading={loading}
        />

        {pubKey && (
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <p style={{ fontSize: '0.9em', color: 'rgba(255,255,255,0.7)', margin: '0 0 0.5rem 0' }}>Connected Address:</p>
            <p style={{ margin: '0 0 1rem 0', wordBreak: 'break-all', fontFamily: 'monospace' }}>
              {pubKey.substring(0,6)}...{pubKey.substring(pubKey.length-6)}
            </p>
            
            <p style={{ fontSize: '0.9em', color: 'rgba(255,255,255,0.7)', margin: '0 0 0.5rem 0' }}>Testnet Balance:</p>
            <h2 style={{ margin: 0, color: '#10b981' }}>{balance !== null ? `${balance} XLM` : 'Loading...'}</h2>
          </div>
        )}

        {pubKey && <PaymentForm pubKey={pubKey} server={server} onTransactionSuccess={() => fetchBalance(pubKey)} />}
      </div>
    </div>
  )
}

export default App
