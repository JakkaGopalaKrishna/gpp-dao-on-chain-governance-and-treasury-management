# 🏛️ DAO with On-Chain Governance and Treasury Management

## 📌 Project Overview
This project implements a **fully functional Decentralized Autonomous Organization (DAO)** with **on-chain governance** and **secure treasury management** using **Solidity**, **Hardhat**, and **OpenZeppelin Contracts**.

The DAO allows token holders to:
- Create governance proposals
- Vote on proposals on-chain
- Queue and execute approved proposals via a **TimelockController**
- Control an **upgradeable Treasury** without centralized ownership

The system follows industry-standard DAO architecture and demonstrates how modern decentralized protocols are designed, secured, and upgraded.

---

## 🧠 Core Concepts Implemented

- **ERC20Votes Governance Token** – voting power with delegation
- **Governor Contract** – proposal lifecycle management
- **Timelock Controller** – delayed execution for security
- **Upgradeable Treasury (Proxy Pattern)** – state-preserving upgrades
- **Role-Based Access Control** – no privileged deployer access
- **Automated Testing** – full governance lifecycle validation
- **Containerized Environment** – reproducible local blockchain setup

---

## 🏗️ Architecture

```
GovernanceToken (ERC20Votes)
        ↓
     MyGovernor
        ↓
   TimelockController
        ↓
     Treasury (Upgradeable Proxy)
```

### Component Responsibilities

| Component | Description |
|---------|-------------|
| GovernanceToken | ERC-20 token representing voting power |
| MyGovernor | Handles proposals, voting, quorum, execution |
| TimelockController | Enforces execution delay after approval |
| Treasury | Holds ETH and executes DAO-approved transfers |

---

## ⚙️ Tech Stack

- **Blockchain:** Ethereum (Hardhat Local Network)
- **Language:** Solidity, TypeScript
- **Framework:** Hardhat
- **Libraries:** OpenZeppelin Contracts & Upgrades
- **Testing:** Mocha, Chai
- **Containerization:** Docker, Docker Compose

---

## 📁 Project Structure

```
.
├── contracts/
│   ├── GovernanceToken.sol
│   ├── MyGovernor.sol
│   ├── Treasury.sol
│   └── TreasuryV2.sol
├── scripts/
│   └── deploy.ts
├── test/
│   └── dao.test.ts
├── Dockerfile
├── docker-compose.yml
├── hardhat.config.ts
├── .env.example
└── README.md
```

---

## 🚀 Setup & Installation

### 1️⃣ Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- Git

---

### 2️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd dao-onchain-governance
```

---

### 3️⃣ Environment Variables

Create a `.env` file using the example:

```bash
cp .env.example .env
```

**.env.example**
```
PRIVATE_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
RPC_URL=http://localhost:8545
```

---

### 4️⃣ Install Dependencies

```bash
npm install
```

---

## 🐳 Running with Docker (Required)

Start a local Hardhat node using Docker:

```bash
docker-compose up -d
```

### ✅ Verification

```bash
curl -X POST http://localhost:8545 \
  -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

You should receive a valid block number.

---

## 📦 Deployment

Deploy all DAO contracts:

```bash
npx hardhat run scripts/deploy.ts --network local
```

This will:
- Deploy Governance Token
- Mint and delegate voting power
- Deploy Timelock & Governor
- Deploy upgradeable Treasury
- Transfer ownership to Timelock
- Revoke deployer admin rights

---

## 🗳️ Governance Workflow

1. **Mint & Delegate Tokens**
2. **Create Proposal** (e.g., Treasury fund transfer)
3. **Voting Delay** → proposal becomes active
4. **Cast Votes** (For / Against / Abstain)
5. **Proposal Succeeds** if quorum met
6. **Queue Proposal** in Timelock
7. **Execute Proposal** after delay

---

## 🧪 Testing

Run full automated test suite:

```bash
npx hardhat test
```

### Tests Cover:
- Proposal creation
- Vote delegation
- Vote casting and tallying
- State transitions
- Timelock queue & execution
- Treasury ETH transfer
- Upgradeability without state loss

---

## 🔁 Upgradeability Demonstration

The Treasury contract uses a **proxy pattern**.

### Upgrade Steps:

1. Deploy Treasury V1
2. Send ETH to Treasury
3. Upgrade to TreasuryV2
4. Verify:
   - New function exists (`version()`)
   - ETH balance preserved

This ensures **long-term DAO maintainability**.

---

## 🔐 Security Considerations

- No `onlyOwner` EOAs controlling funds
- Timelock-enforced execution delay
- Governor is sole proposer
- Anyone can execute queued proposals
- Deployer renounces admin privileges

---

## 📚 Key Learnings

- On-chain governance mechanics
- Secure DAO treasury management
- OpenZeppelin Governor standard
- Smart contract upgrade patterns
- Hardhat time & block manipulation
- Containerized blockchain environments

---

## 🏁 Conclusion

This project demonstrates a **production-grade DAO backend system** with real-world governance patterns used by leading decentralized protocols.

> _A strong foundation for building scalable, community-owned blockchain applications._

---

## 📜 License

MIT License

