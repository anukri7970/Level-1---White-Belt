function WalletConnect({ pubKey, onConnect, onDisconnect, loading }) {
  if (pubKey) {
    return (
      <button className="wallet-button disconnect-button" onClick={onDisconnect} type="button">
        Disconnect Wallet
      </button>
    )
  }

  return (
    <button className="wallet-button" onClick={onConnect} disabled={loading} type="button">
      {loading ? (
        <><span className="spinner" /> Connecting...</>
      ) : (
        'Connect Freighter Wallet'
      )}
    </button>
  )
}

export default WalletConnect
