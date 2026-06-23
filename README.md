# Stellar White Belt Pay

> **Level 1 — White Belt** · Stellar Developer Program

**🌐 Live Demo:** [https://level-1-white-belt.vercel.app/](https://level-1-white-belt.vercel.app/)  
**📦 Repository:** [https://github.com/anukri7970/Level-1---White-Belt](https://github.com/anukri7970/Level-1---White-Belt)

---

## Project Description

**Stellar White Belt Pay** is a beginner-level Stellar dApp that lets users connect their **Freighter wallet** and send **XLM payments on the Stellar Testnet**. It demonstrates the core Stellar development primitives: wallet integration, balance fetching, transaction building, signing, and submission.

### What it does

- Connects to the **Freighter** browser-extension wallet
- Verifies the user is on **Stellar Testnet** before enabling transactions
- Displays the connected wallet public key and its live XLM balance (fetched from Horizon Testnet)
- Funds unfunded testnet accounts via **Friendbot** with one click
- Lets the user fill in a destination address and an XLM amount
- Builds, signs (via Freighter), and submits the payment transaction to Horizon
- Shows a **success screen** with the transaction hash and a direct link to **Stellar Expert**
- Handles and surfaces all error states (wrong network, insufficient funds, rejected signature, etc.)

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 + Vite |
| Wallet | Freighter (`@stellar/freighter-api`) |
| Blockchain SDK | `@stellar/stellar-sdk` |
| Network | Stellar Horizon Testnet |
| Deployment | Vercel |

---

## Prerequisites

1. **Node.js 20+** — [Download](https://nodejs.org/)
2. **Freighter Wallet** browser extension — [Install](https://www.freighter.app/)
3. A Freighter account created or imported
4. Freighter switched to **Testnet** mode

---

## Setup Instructions — Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/anukri7970/Level-1---White-Belt.git
cd Level-1---White-Belt

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open your browser at:

```
http://localhost:5173/
```

> Make sure the **Freighter** extension is installed in the same browser and set to **Testnet**.

---

## Testnet Walkthrough

1. Open the app in the browser where Freighter is installed.
2. Click **Connect Freighter Wallet** and approve the connection in Freighter.
3. Confirm the UI shows **Stellar Testnet** network.
4. If your account is unfunded, click **Fund with Friendbot** to get test XLM.
5. Your **XLM balance** appears in the account card.
6. Enter a destination testnet address and the amount of XLM to send.
7. Click **Send XLM** and approve the signature in the Freighter popup.
8. The app submits the transaction to Horizon and shows the **transaction hash** + Stellar Expert link on success.

---

## Screenshots

### Wallet Connected State

| Dashboard | Connecting |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Connecting](screenshots/connecting.png) |

---

### Balance Displayed

![Balance displayed](screenshots/connected_availbale%20balance.png)

---

### Successful Testnet Transaction — Wallet Signature

![Wallet signature prompt in Freighter](screenshots/wallet_signature.png)

---

### Transaction Result Shown to the User

| Transaction Verified | Balance Updated After Send |
|---|---|
| ![Transaction verified](screenshots/verified.png) | ![Balance updated](screenshots/success%26balance_updated.png) |

---

## Submission Checklist

- [x] Public GitHub repository
- [x] Live deployment on Vercel
- [x] README with project description
- [x] Setup instructions (run locally)
- [x] Screenshot — wallet connected state
- [x] Screenshot — balance displayed
- [x] Screenshot — successful testnet transaction (wallet signature)
- [x] Screenshot — transaction result shown to user
- [x] Freighter wallet connect / disconnect
- [x] Stellar Testnet network verification
- [x] XLM balance fetch and display
- [x] Friendbot funding helper
- [x] Validated XLM payment form
- [x] Freighter transaction signing
- [x] Horizon transaction submission
- [x] Transaction hash and Stellar Expert link shown on success
- [x] Error and failure feedback

---

## License

MIT
