<div align="center">

<img src="frontend/public/logo_lsd.png" alt="LSD logo" width="160" />

# LSD — Lottery Simulation DApp

**A decentralized, transparent lottery simulation built on the Ethereum Sepolia testnet.**

Create lotteries, join others' lotteries, draw winners and claim prizes. Every action is recorded on-chain by a Solidity smart contract.

![Solidity](https://img.shields.io/badge/Solidity-0.8.21-363636?logo=solidity)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Web3.js](https://img.shields.io/badge/Web3.js-4-F16822)
![Network](https://img.shields.io/badge/Network-Sepolia%20Testnet-CFB53B)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

> [!IMPORTANT]
> **This is an academic simulation project.** It runs only on the **Sepolia test network** and uses **free test ETH**, which has **no real-world value**.
> Never send real (mainnet) ETH to this application or its smart contract, and never share your wallet's Secret Recovery Phrase with anyone.

---

## Table of Contents

1. [About the Project](#1-about-the-project)
2. [Key Features](#2-key-features)
3. [How It Works](#3-how-it-works)
4. [User Guide — Getting Started](#4-user-guide--getting-started)
   - [Step 1: Install MetaMask and create a wallet](#step-1-install-metamask-and-create-a-wallet)
   - [Step 2: Switch MetaMask to the Sepolia test network](#step-2-switch-metamask-to-the-sepolia-test-network)
   - [Step 3: Get free test ETH from the Google Cloud Web3 Faucet](#step-3-get-free-test-eth-from-the-google-cloud-web3-faucet)
   - [Step 4: Connect your wallet to the app](#step-4-connect-your-wallet-to-the-app)
5. [User Guide — Using the App](#5-user-guide--using-the-app)
6. [Troubleshooting & FAQ](#6-troubleshooting--faq)
7. [Developer Guide](#7-developer-guide)
8. [Smart Contract Reference](#8-smart-contract-reference)
9. [Known Limitations & Future Work](#9-known-limitations--future-work)
10. [License](#10-license)

---

## 1. About the Project

**LSD (Lottery Simulation DApp)** is a blockchain mini project that shows how a lottery can run **without a central authority**. Instead of trusting an organizer, all rules are enforced by a smart contract deployed on Ethereum:

- Entry fees, participant lists, winners and prize claims are stored **on-chain**, so anyone can verify them.
- The contract **automatically closes** a lottery when it is full and pays the collected entry fees to the organizer.
- ETH prizes are **locked inside the contract** when the lottery is created and can only be released to the winner.
- If an organizer cancels, every participant is **automatically refunded** by the contract.

| | |
|---|---|
| **Network** | Ethereum Sepolia Testnet (Chain ID `11155111`) |
| **Smart contract** | [`0x293Cb41cbE8B4739163061A3eB40E073fBb244b6`](https://sepolia.etherscan.io/address/0x293Cb41cbE8B4739163061A3eB40E073fBb244b6) |
| **Wallet** | MetaMask (browser extension or mobile app) |
| **Currency** | SepoliaETH (free test ETH) |

---

## 2. Key Features

| Feature | Description |
|---|---|
| 🎟️ **Create lotteries** | Set a prize, entry fee and maximum number of participants. |
| 🎁 **Three prize types** | **Physical prize** (delivered off-chain), **ETH prize** (locked in the contract and paid automatically) and **Other crypto** (simulated BTC / SOL / ETH). |
| 🙋 **Join lotteries** | Enter any open lottery by paying its entry fee. |
| 🎲 **Winner selection** | The organizer picks a winner **randomly** (on-chain pseudo-randomness) or **manually** from the participant list. |
| 🏆 **Claim prizes** | Winners claim on-chain. ETH prizes go straight to the winner's wallet, and physical prizes reveal the organizer's contact details. |
| ✕ **Cancel & refund** | Organizers can cancel an open lottery and every participant is refunded automatically. |
| 🔔 **Notifications** | Alerts when you win, when your lottery is full, or when a lottery you joined is cancelled. |
| 📜 **History & transactions** | A complete on-chain record of your activity, with links to Sepolia Etherscan. |
| 📱 **Fully responsive** | Works on phones, tablets, laptops and large monitors. |

---

## 3. How It Works

```mermaid
flowchart LR
    A[Organizer creates lottery] --> B{Open for entries}
    B -->|Players pay entry fee| B
    B -->|Max participants reached| C[Lottery auto-closes<br/>Entry fees sent to organizer]
    B -->|Organizer cancels| X[Cancelled<br/>All players refunded]
    C --> D[Organizer draws winner<br/>Random or Manual]
    D --> E[Winner claims prize]
    E --> F[ETH prize paid to winner<br/>or organizer contact revealed]
```

**Who can do what**

| Action | Who | When |
|---|---|---|
| Create a lottery | Anyone with SepoliaETH | Any time |
| Enter a lottery | Anyone **except** the organizer | While the lottery is open, once per wallet |
| Cancel a lottery | The organizer only | While the lottery is still open |
| Draw a winner | The organizer only | After the lottery is full (closed) |
| Claim a prize | The winner only | After the winner is drawn, once |

---

## 4. User Guide — Getting Started

You need about **5–10 minutes** for the one-time setup. You will need:

- A desktop browser (**Chrome, Edge, Brave or Firefox**) or the **MetaMask mobile app**.
- A **Google account** (for the free test ETH faucet).

### Step 1: Install MetaMask and create a wallet

MetaMask is a crypto wallet that lets the website ask you to approve blockchain transactions.

1. Go to the **official** website: **[metamask.io/download](https://metamask.io/download/)**.
   > ⚠️ Only install MetaMask from metamask.io or your browser's official extension store. Fake wallet extensions are common.
2. Click **Install MetaMask for your browser** and add the extension.
3. Pin it: click the 🧩 puzzle icon in the browser toolbar → click the 📌 pin next to **MetaMask**.
4. Open MetaMask and choose **Create a new wallet**.
5. Agree to the terms and **create a strong password**. It unlocks MetaMask on this device only.
6. **Secure your wallet:** MetaMask shows a **12-word Secret Recovery Phrase**.
   - Write it down on paper and keep it safe and offline.
   - **Never** share it with anyone, type it into any website, or store it in screenshots or chat apps.
   - Anyone with these 12 words controls your wallet.
7. Confirm the phrase when asked. Your wallet is ready, and your address (starting with `0x…`) is shown at the top.

> 💡 Newer MetaMask versions also offer **"Continue with Google / Apple"** sign-up. Either method works with this app.

**On mobile:** install **MetaMask** from the Google Play Store or Apple App Store, create a wallet the same way, then open the app's website **inside MetaMask's built-in browser** (MetaMask app → 🌐 Browser tab).

### Step 2: Switch MetaMask to the Sepolia test network

New wallets start on **Ethereum Mainnet** (real money). This project uses the free **Sepolia** test network.

1. Open MetaMask and click the **network selector** in the **top-left corner** (it says *Ethereum Mainnet* or shows a network icon).
2. At the bottom of the list, turn on **Show test networks**.
   - *If the switch isn't there:* ☰ menu (top-right) → **Settings** → **Advanced** → turn on **Show test networks**.
3. Open the network selector again and choose **Sepolia** under *Test networks*.
4. Your balance now shows **0 SepoliaETH**. That's expected, and the next step gets you test ETH.

> 💡 **Shortcut:** once your wallet is connected (Step 4), the app shows a red **Wrong Network** badge if you're on another network. Click it, or the **Switch to Sepolia** button, and approve the MetaMask popup.
>
> 💡 Newer MetaMask versions can remember a network **per website**. On the MetaMask home screen, the connected site (for example the app's URL) shows a small network dropdown. Make sure it shows **Sepolia (S)**.

### Step 3: Get free test ETH from the Google Cloud Web3 Faucet

Every action on the blockchain needs a small **gas fee**, and joining lotteries needs **entry fees**. Both are paid in SepoliaETH, which you can get for free.

1. In MetaMask, click your **account address** at the top (or the ⧉ copy icon) to copy it.
2. Open the **Google Cloud Web3 Faucet**:
   **👉 [cloud.google.com/application/web3/faucet/ethereum/sepolia](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)**
3. Sign in with your **Google account**.
4. Make sure the network is **Ethereum Sepolia**.
5. Paste your wallet address into the **Wallet address** field and click **Receive** (or *Get tokens*).
6. Wait about **30–60 seconds**. MetaMask should now show a balance such as **0.05 SepoliaETH**.

> ℹ️ The faucet gives a limited amount once per day. **0.05 SepoliaETH is enough** for many test transactions, since each one usually costs a tiny fraction of that.
>
> **Alternative faucet (no account needed):** [Sepolia PoW Faucet](https://sepolia-faucet.pk910.de/). Paste your address, click **Start Mining**, wait a few minutes, then **Claim Rewards**.
>
> All faucet links are also on the app's **Profile** page.

### Step 4: Connect your wallet to the app

1. Open the LSD app in the **same browser** where MetaMask is installed.
2. On the welcome page, click **Connect MetaMask**.
3. In the MetaMask popup, select your account and click **Connect**.
4. You're in. The header shows 🟢 **Sepolia Testnet** and your shortened address (e.g. `0x1a74…1701`).

> Want to look around first? Click **Explore Lotteries (Read-Only)** to browse without connecting. You'll need to connect before creating or entering lotteries.

---

## 5. User Guide — Using the App

Use the **sidebar** (or the ☰ menu on phones and tablets) to move between pages.

### 🏠 Dashboard — browse and join lotteries

- **Search** by prize name, category, creator address or lottery ID (e.g. `#5`), and **filter** by category.
- **Sort** by newest, lowest entry fee or most participants.
- Click **View Details** on any card to see the full information.

**To enter a lottery:**
1. Open the lottery with **View Details**.
2. Click **Enter Lottery (0.01 ETH)**. The button shows the exact entry fee.
3. Review the transaction in MetaMask and click **Confirm**.
4. Wait about 10–30 seconds for confirmation. The card will show **Entered**.

> You cannot enter your own lottery, enter the same lottery twice, or enter a full or cancelled lottery. The button explains why when it's disabled.

### ➕ Create Lottery — host your own

1. Go to **Create Lottery**.
2. **Basic information:** prize name, description and category.
3. **Prize type:**
   | Prize type | What happens |
   |---|---|
   | **Physical Prize** | A real-world item. The winner receives your contact details after claiming and you arrange delivery. Upload an image, paste an image URL, or pick a preset. |
   | **ETH Prize** | Enter an ETH amount. It is **sent to and locked in the smart contract** when you create the lottery, and paid to the winner when they claim. |
   | **Other Crypto (Simulated)** | Choose BTC, SOL or ETH as a simulated prize for demonstration. |
4. **Lottery rules:** set the **entry fee** (in ETH) and the **maximum participants**.
5. **Organizer contact:** an email, Telegram or phone number. It is **only revealed to the winner** after they claim.
6. Check the **Live Preview** and **Summary**, then click **Create Lottery** and confirm in MetaMask.
7. Once it's confirmed, click **View on Dashboard** to see your lottery live.

> 💡 For a quick demo, set **Maximum Participants = 1**. One entry fills the lottery, so you can immediately test drawing a winner and claiming.

### 🎲 Draw a winner (organizer)

When your lottery is **full**, it closes automatically and the **entry fees are sent to your wallet**.

1. Open your lottery from the Dashboard (**View Details**).
2. In the **Draw Winner** panel, choose:
   - **🎲 Random Selection:** the contract picks a participant using on-chain pseudo-randomness.
   - **🎯 Manual Selection:** pick a specific participant from the list.
3. Confirm in MetaMask. The winner's address is shown on the lottery card.

### ✕ Cancel a lottery (organizer)

While your lottery is **still open**, open it and click **Cancel Lottery & Refund Participants**. The contract refunds every participant's entry fee, and returns your ETH prize if there was one. This cannot be undone.

### 🏆 Claim Prizes (winner)

1. When you win, the 🔔 bell shows a **You Won!** notification.
2. Go to **Claim Prizes** (or click **Go to Claim Prizes** in the lottery details).
3. Click **Claim Prize** and confirm in MetaMask.
   - **ETH prize:** the ETH is transferred to your wallet automatically.
   - **Physical / simulated prize:** the organizer's **contact details** are revealed so you can arrange collection.

### 📜 History

Shows every lottery you **created** or **joined**, with your result (**Won / Lost / Pending / Cancelled**), status, date and transaction hash. Use search and filters (Winnings, Losses, My Lotteries, Active, Closed) and click **View** for full details.

### 💸 Transactions

A complete on-chain log of your entries, creations, entry fees received, prize claims, cancellations and refunds. It includes totals sent and received, filters, and links to **Sepolia Etherscan** for each transaction.

### 👤 Profile

- Your wallet address (with copy button), **SepoliaETH balance** and on-chain activity stats.
- The smart contract address and current network, with one-click network switching.
- Faucet links to top up test ETH.
- **Disconnect Wallet**.

---

## 6. Troubleshooting & FAQ

<details>
<summary><b>The header shows a red "Wrong Network" badge</b></summary>

MetaMask is not on Sepolia. Click the badge (or **Switch to Sepolia**) and approve the popup, or switch manually as described in [Step 2](#step-2-switch-metamask-to-the-sepolia-test-network). If MetaMask already shows Sepolia, refresh the page (**Ctrl + F5**).
</details>

<details>
<summary><b>"Connect MetaMask" does nothing / "MetaMask is not installed"</b></summary>

- Make sure the MetaMask extension is installed **in this browser** and **unlocked**.
- On a phone, open the site inside the **MetaMask app's browser**, not Chrome or Safari.
- Check for a MetaMask popup hidden behind the browser window (click the 🦊 icon).
</details>

<details>
<summary><b>"Insufficient funds" when creating or entering a lottery</b></summary>

You need enough SepoliaETH for the entry fee (or ETH prize) **plus** a small gas fee. Get more from the [Google Cloud Web3 Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia), then click **Refresh Balance** on the Profile page.
</details>

<details>
<summary><b>The app shows my old wallet / the wrong account</b></summary>

Switch accounts inside MetaMask and the app updates automatically. If it doesn't, go to **Profile → Disconnect Wallet**, refresh the page and click **Connect MetaMask** again. Make sure the correct account is ticked in the MetaMask popup.
</details>

<details>
<summary><b>The "Enter Lottery" button is disabled</b></summary>

The button tells you why. Common reasons: you created this lottery, you already entered, the lottery is full, a winner was already drawn, or it was cancelled.
</details>

<details>
<summary><b>A transaction is taking a long time</b></summary>

Sepolia transactions usually confirm in 10–30 seconds but can take longer when the network is busy. Don't close the page. You can watch the status in MetaMask's **Activity** tab.
</details>

<details>
<summary><b>I rejected a transaction by mistake</b></summary>

Nothing was sent and nothing is lost. Just click the action button again.
</details>

<details>
<summary><b>Is this real money? Can I win real prizes?</b></summary>

No. This is an **academic simulation** on a **test network**. SepoliaETH is free and has no real-world value. Physical prizes are part of the simulation.
</details>

---

## 7. Developer Guide

### Tech stack

| Layer | Technology |
|---|---|
| Smart contract | Solidity `0.8.21`, Truffle |
| Frontend | React 19, Vite 8, plain CSS (responsive) |
| Blockchain access | Web3.js 4, MetaMask (EIP-1193) |
| Network | Ethereum Sepolia testnet (Ganache supported for local development) |
| Hosting | Vercel (static site) |

### Project structure

```
Lottery-Simulation-Dapp/
├── contracts/
│   └── lottery.sol              # Lottery smart contract
├── migrations/                  # Truffle deployment scripts
├── scripts/export-abi.js        # Copies the compiled ABI + addresses into the frontend
├── truffle-config.js            # Ganache (1337) and Sepolia (11155111) networks
├── .env.example                 # Deployer settings (RPC URL, private key)
└── frontend/
    ├── public/                  # Logo, coin images, favicon
    ├── src/
    │   ├── components/          # Header, Sidebar
    │   ├── context/Web3Context.jsx   # Wallet connection, network & contract state
    │   ├── contracts/Lottery.json    # ABI + deployed addresses per network
    │   ├── hooks/               # Shared UI hooks
    │   ├── pages/               # Landing, Dashboard, Create, History, Transactions, Claim, Profile
    │   └── services/            # Contract reads/writes and helpers
    ├── vercel.json              # SPA routing for Vercel
    └── .env.example             # Optional frontend settings
```

### Prerequisites

- **Node.js `20.19+` or `22.12+`** (required by Vite 8) and npm
- **MetaMask** browser extension
- *(Only for redeploying the contract)* a Sepolia RPC URL (Infura / Alchemy) and a **test-only** wallet funded with SepoliaETH

### Run the frontend locally

The contract is already deployed on Sepolia and its address is included in `frontend/src/contracts/Lottery.json`, so **no configuration is needed**.

```bash
git clone https://github.com/Acharya-sh/Lottery-Simulation-Dapp.git
cd Lottery-Simulation-Dapp/frontend
npm install
npm run dev
```

Open **http://localhost:5173**. To test on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the **Network** URL that Vite prints inside the MetaMask mobile browser.

| Command (inside `frontend/`) | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `frontend/dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

### Frontend environment variables (optional)

Copy `frontend/.env.example` to `frontend/.env` if you need to override the defaults:

| Variable | Description |
|---|---|
| `VITE_LOTTERY_CONTRACT_ADDRESS` | Use a different contract address instead of the one in `Lottery.json`. |
| `VITE_LOTTERY_DEPLOY_BLOCK` | Block number the contract was deployed at. Speeds up History and Transactions by scanning events only from this block. |

### Deploy the frontend to Vercel

1. Push the repository to GitHub.
2. On **[vercel.com](https://vercel.com)** → **Add New… → Project** → import the repository.
3. Configure:
   | Setting | Value |
   |---|---|
   | **Root Directory** | `frontend` |
   | **Framework Preset** | Vite |
   | **Build Command** | `npm run build` |
   | **Output Directory** | `dist` |
   | **Environment Variables** | *(none required; see the optional ones above)* |
4. Click **Deploy**. `frontend/vercel.json` already handles single-page-app routing.

> MetaMask requires the site to be served over **HTTPS** (or `localhost`). Vercel provides HTTPS automatically.

### Redeploy the smart contract (optional)

Only needed if you change `contracts/lottery.sol` or want your own instance.

```bash
# From the repository root
npm install
cp .env.example .env        # then fill in SEPOLIA_RPC_URL and DEPLOYER_PRIVATE_KEY
npm run compile
npm run migrate:sepolia     # deploys to Sepolia
npm run export-abi          # updates frontend/src/contracts/Lottery.json
```

> 🔐 Use a **dedicated test wallet** for `DEPLOYER_PRIVATE_KEY`, never one that holds real funds. `.env` is git-ignored, so **never commit it**.

**Local blockchain (Ganache):** start Ganache on `127.0.0.1:8545` with chain ID `1337`, run `npm run migrate` then `npm run export-abi`, and switch MetaMask to the Ganache network (the Profile page has a one-click switch).

---

## 8. Smart Contract Reference

**Contract:** `contracts/lottery.sol` · **Sepolia address:** [`0x293Cb41cbE8B4739163061A3eB40E073fBb244b6`](https://sepolia.etherscan.io/address/0x293Cb41cbE8B4739163061A3eB40E073fBb244b6)

| Function | Description |
|---|---|
| `createLottery(...)` | Creates a lottery. For ETH prizes, the prize amount must be sent with the transaction. |
| `enterLottery(id)` | Joins a lottery by paying exactly the entry fee. Auto-closes the lottery when full and pays entry fees to the creator. |
| `pickWinnerRandom(id)` | Creator only. Selects a random participant after the lottery is closed. |
| `pickWinnerManually(id, address)` | Creator only. Selects a specific participant as the winner. |
| `claimPrize(id)` | Winner only. Transfers the ETH prize, or marks a physical prize as claimed. |
| `cancelLottery(id)` | Creator only, while open. Refunds all participants and returns any ETH prize. |
| `getLottery(id)` / `getParticipants(id)` / `getMyWinnings()` / `lotteryCount()` | Read-only views used by the frontend. |

**Events:** `LotteryCreated`, `LotteryEntered`, `LotteryClosed`, `WinnerSelected`, `PrizeClaimed`, `LotteryCancelled`.

---

## 9. Known Limitations & Future Work

- **Randomness:** `pickWinnerRandom` uses block data, which is fine for a simulation but predictable. A production system should use **Chainlink VRF**.
- **Image hosting:** uploaded prize images are stored on a temporary host and may expire. Using **IPFS** (e.g. Pinata) or a CDN is recommended. Pasted image URLs and presets are not affected.
- **Event history:** History and Transactions read contract events from the wallet's RPC provider. Some public RPCs limit how far back they can search; setting `VITE_LOTTERY_DEPLOY_BLOCK` or adding an indexer (e.g. **The Graph**) improves this.
- **Claimed ETH amount:** after an ETH prize is claimed the contract resets the stored amount, so the UI shows `0 ETH` for claimed prizes. Reading the value from the `PrizeClaimed` event would fix this.
- **Future ideas:** time-limited lotteries, URL-based routing, automated tests, and code-splitting for faster loading.

---

## 10. License

This project is licensed under the **MIT License**.

<div align="center">

Built as a blockchain mini project for learning and demonstration purposes. ⛓️🎟️

</div>
