# Stellar White Belt Pay

A Level 1 White Belt Stellar dApp for sending XLM on the Stellar Testnet. The
app connects to Freighter, verifies the active network, displays the connected
wallet balance, funds new testnet accounts with Friendbot, and submits signed
XLM payments through Horizon.

## Features

- Freighter wallet connect and disconnect flow
- Stellar Testnet network check before transactions are enabled
- Connected wallet address with Stellar Expert account link
- Native XLM balance fetch from Horizon Testnet
- Friendbot funding helper for unfunded testnet accounts
- Validated XLM payment form
- Freighter transaction signing
- Horizon transaction submission
- Success, pending, and failure feedback
- Transaction hash and Stellar Expert transaction link after success

## Tech Stack

- React 19
- Vite
- `@stellar/freighter-api`
- `@stellar/stellar-sdk`
- Stellar Horizon Testnet

## Prerequisites

1. Install Node.js 20 or newer.
2. Install the [Freighter wallet](https://www.freighter.app/) browser extension.
3. Create or import a Freighter account.
4. Switch Freighter to **Testnet**.

## Run Locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173/
```

## Testnet Flow

1. Open the app in the same browser where Freighter is installed.
2. Click **Connect Freighter Wallet** and approve access.
3. Confirm the UI shows **Stellar Testnet**.
4. If the account is unfunded, click **Fund with Friendbot**.
5. Confirm the XLM balance appears in the account summary.
6. Enter a destination testnet address and amount.
7. Click **Send XLM**, approve the Freighter signature, and wait for submission.
8. Confirm the success message includes a transaction hash and explorer link.

## Screenshots

Add the final screenshots in `docs/screenshots/` before submitting the public
repository. The filenames below are already referenced for the rubric.

### Wallet Connected State

![Wallet connected](docs/screenshots/wallet-connected.png)

### Balance Displayed

![Balance displayed](docs/screenshots/balance-displayed.png)

### Successful Testnet Transaction

![Successful testnet transaction](docs/screenshots/successful-transaction.png)

### Transaction Result Shown to the User

![Transaction result](docs/screenshots/transaction-result.png)

## Submission Checklist

- [x] Freighter wallet setup
- [x] Stellar Testnet support
- [x] Wallet connect functionality
- [x] Wallet disconnect functionality
- [x] XLM balance fetch
- [x] Balance display in the UI
- [x] Send XLM transaction on Stellar Testnet
- [x] Success and failure transaction feedback
- [x] Transaction hash shown after success
- [x] README with project description and setup instructions
- [ ] Public GitHub repository URL
- [ ] Final screenshots captured after a real Freighter testnet transaction
