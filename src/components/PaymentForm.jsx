import { useState } from 'react'
import { signTransaction } from '@stellar/freighter-api'
import {
  Asset,
  BASE_FEE,
  Networks,
  Operation,
  StrKey,
  TransactionBuilder,
} from '@stellar/stellar-sdk'

const EXPLORER_TX_URL = 'https://stellar.expert/explorer/testnet/tx'

function getErrorMessage(error) {
  if (error?.response?.data?.extras?.result_codes) {
    const codes = error.response.data.extras.result_codes
    return `Transaction failed: ${JSON.stringify(codes)}`
  }

  return error?.message || 'Transaction failed. Check the destination and try again.'
}

function validatePayment(destination, amount, source) {
  const trimmedDestination = destination.trim()
  const numericAmount = Number(amount)

  if (!StrKey.isValidEd25519PublicKey(trimmedDestination)) {
    return 'Enter a valid Stellar public key that starts with G.'
  }

  if (trimmedDestination === source) {
    return 'Destination must be different from the connected wallet.'
  }

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return 'Enter an XLM amount greater than 0.'
  }

  if (!/^\d+(\.\d{1,7})?$/.test(amount.trim())) {
    return 'Stellar payments support up to 7 decimal places.'
  }

  return null
}

function PaymentForm({ pubKey, server, onTransactionSuccess }) {
  const [destination, setDestination] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const handleSend = async (e) => {
    e.preventDefault()

    const validationError = validatePayment(destination, amount, pubKey)
    if (validationError) {
      setStatus({ type: 'error', message: validationError })
      return
    }

    setLoading(true)
    setStatus({ type: 'pending', message: 'Waiting for Freighter signature...' })

    try {
      const sourceAccount = await server.loadAccount(pubKey)

      const transaction = new TransactionBuilder(sourceAccount, {
        fee: BASE_FEE,
        networkPassphrase: Networks.TESTNET,
      })
        .addOperation(
          Operation.payment({
            destination: destination.trim(),
            asset: Asset.native(),
            amount: amount.trim(),
          }),
        )
        .setTimeout(180)
        .build()

      const signed = await signTransaction(transaction.toXDR(), {
        address: pubKey,
        networkPassphrase: Networks.TESTNET,
      })

      if (signed.error || !signed.signedTxXdr) {
        throw new Error(signed.error?.message || 'Freighter did not return a signed transaction.')
      }

      setStatus({ type: 'pending', message: 'Submitting transaction to Stellar Testnet...' })

      const signedTransaction = TransactionBuilder.fromXDR(
        signed.signedTxXdr,
        Networks.TESTNET,
      )
      const result = await server.submitTransaction(signedTransaction)

      setStatus({
        type: 'success',
        message: 'Payment sent on Stellar Testnet.',
        hash: result.hash,
      })
      setDestination('')
      setAmount('')
      onTransactionSuccess()

    } catch (error) {
      setStatus({ type: 'error', message: getErrorMessage(error) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="payment-panel">
      <div className="section-heading">
        <span className="label">Transaction flow</span>
        <h2>Send testnet XLM</h2>
      </div>

      <form onSubmit={handleSend}>
        <div className="form-group">
          <label htmlFor="destination">Destination address</label>
          <input
            id="destination"
            type="text"
            inputMode="text"
            autoComplete="off"
            placeholder="G..."
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (XLM)</label>
          <input
            id="amount"
            type="number"
            min="0"
            step="0.0000001"
            placeholder="1.0000000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>

        {status && (
          <div className={`transaction-status status-${status.type}`} role="status">
            <strong>{status.message}</strong>
            {status.type === 'success' ? (
              <>
                <code>{status.hash}</code>
                <a 
                  href={`${EXPLORER_TX_URL}/${status.hash}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  View transaction
                </a>
              </>
            ) : null}
          </div>
        )}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Send XLM'}
        </button>
      </form>
    </div>
  )
}

export default PaymentForm
