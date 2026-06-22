import React from 'react';

function WalletConnect({ pubKey, onConnect, onDisconnect, loading }) {
  if (pubKey) {
    return (
      <button onClick={onDisconnect} style={{ width: '100%', backgroundColor: '#ef4444' }}>
        Disconnect Wallet
      </button>
    );
  }

  return (
    <button onClick={onConnect} disabled={loading} style={{ width: '100%' }}>
      {loading ? (
        <><span className="spinner" style={{ marginRight: '8px' }}></span> Connecting...</>
      ) : (
        "Connect Freighter Wallet"
      )}
    </button>
  );
}

export default WalletConnect;
