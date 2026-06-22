import React, { useState } from 'react';
import { TransactionBuilder, Networks, Asset, Operation } from '@stellar/stellar-sdk';
import { signTransaction } from '@stellar/freighter-api';

function PaymentForm({ pubKey, server, onTransactionSuccess }) {
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!destination || !amount) {
      setStatus({ type: 'error', message: 'Please fill out all fields.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      // 1. Get the source account details
      const sourceAccount = await server.loadAccount(pubKey);

      // 2. Build the transaction
      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100', // Basic fee
        networkPassphrase: Networks.TESTNET,
      })
      .addOperation(Operation.payment({
        destination: destination,
        asset: Asset.native(),
        amount: amount.toString(),
      }))
      .setTimeout(30)
      .build();

      // 3. Request signature from Freighter
      const xdr = transaction.toXDR();
      const signedTransactionXDR = await signTransaction(xdr, {
        network: 'TESTNET'
      });

      // 4. Submit to Horizon
      const tx = TransactionBuilder.fromXDR(signedTransactionXDR, Networks.TESTNET);
      const result = await server.submitTransaction(tx);
      
      setStatus({ 
        type: 'success', 
        message: 'Transaction Successful!', 
        hash: result.hash 
      });
      setDestination('');
      setAmount('');
      onTransactionSuccess();

    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: error.message || 'Transaction failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
      <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Send XLM</h3>
      <form onSubmit={handleSend}>
        <div className="form-group">
          <label>Destination Address (Testnet)</label>
          <input 
            type="text" 
            placeholder="G..." 
            value={destination} 
            onChange={e => setDestination(e.target.value)} 
          />
        </div>
        <div className="form-group">
          <label>Amount (XLM)</label>
          <input 
            type="number" 
            step="0.0000001"
            placeholder="0.0" 
            value={amount} 
            onChange={e => setAmount(e.target.value)} 
          />
        </div>
        
        {status && (
          <div style={{ marginBottom: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
            {status.type === 'success' ? (
              <div>
                <span className="success-text">{status.message}</span>
                <br/>
                <a 
                  href={`https://stellar.expert/explorer/testnet/tx/${status.hash}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: '#3b82f6', fontSize: '0.9em' }}
                >
                  View on Stellar Expert
                </a>
              </div>
            ) : (
              <span className="error-text">{status.message}</span>
            )}
          </div>
        )}

        <button type="submit" disabled={loading} style={{ width: '100%', backgroundColor: '#3b82f6' }}>
          {loading ? 'Processing...' : 'Send Payment'}
        </button>
      </form>
    </div>
  );
}

export default PaymentForm;
