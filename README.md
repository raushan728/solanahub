# SolanaHub - Decentralized Freelance Marketplace

<div align="center">

[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)
[![Rust](https://img.shields.io/badge/Rust-1.75+-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**A trustless, decentralized freelance marketplace built on Solana blockchain**

[Live Demo](https://solanahub-demo.vercel.app) · [Documentation](https://docs.solanahub.io) · [Report Bug](https://github.com/raushan728/solanahub/issues) · [Request Feature](https://github.com/raushan728/solanahub/issues)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Program Deployment](#program-deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Overview

SolanaHub is a next-generation freelance marketplace that eliminates the need for centralized intermediaries. Built on Solana blockchain, it offers:

- **Trustless Escrow**: Smart contracts hold funds until work is completed
- **Instant Payments**: Transactions settle in ~400ms
- **Low Fees**: Only 0.5% platform fee (vs 20% on traditional platforms)
- **Global Access**: No geographic restrictions or payment barriers
- **Decentralized Governance**: Community-driven dispute resolution

### Problem Statement

Traditional freelance platforms suffer from:

- High fees (15-20% commission)
- Payment delays (7-14 days)
- Geographic restrictions
- Centralized control
- Opaque dispute resolution

### Our Solution

SolanaHub leverages blockchain technology to provide:

- Transparent, immutable contracts
- Instant payment settlement
- DAO-based dispute resolution
- Cross-border payments without friction
- True ownership of reputation data

---

## Key Features

### Smart Contract Escrow

- Funds locked in program-controlled accounts
- Released automatically upon milestone completion
- Multi-signature approval system
- Partial payment support

### Instant Settlements

- Payments settle in ~400ms (Solana's block time)
- No waiting for platform approval
- USDC stablecoin integration
- Zero currency conversion fees

### Decentralized Governance

- Community jurors resolve disputes
- Reputation-weighted voting
- Evidence submission via IPFS
- Transparent decision history

### Social Features

- On-chain reputation system
- Public portfolio showcase
- Community feed and messaging
- Skill verification

### Professional UI/UX

- Modern, responsive design
- Dark/Light theme support
- Real-time notifications
- Smooth animations

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Client UI   │  │ Freelancer UI│  │  Social Feed │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────┬────────────────┬───────────────┬──────────────┘
             │                │               │
             ▼                ▼               ▼
┌─────────────────────────────────────────────────────────────┐
│                  Backend API (Node.js/Express)               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  REST APIs   │  │ Solana Watch │  │   MongoDB    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────┬────────────────┬───────────────┬──────────────┘
             │                │               │
             ▼                ▼               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Solana Blockchain (Devnet)                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              10 On-Chain Programs (Rust)             │   │
│  │  • Project Registry    • Escrow Manager              │   │
│  │  • Milestone Controller • Dispute Resolution         │   │
│  │  • Reputation System   • Token Staking               │   │
│  │  • Treasury Manager    • Notification Oracle         │   │
│  │  • Messaging System    • Social Feed                 │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
             │                                    │
             ▼                                    ▼
    ┌────────────────┐                  ┌────────────────┐
    │      IPFS      │                  │   USDC Token   │
    │ (File Storage) │                  │  (Payments)    │
    └────────────────┘                  └────────────────┘
```

### Data Flow

1. **User Action**: Client creates project via frontend
2. **Transaction**: Frontend signs and sends transaction to Solana
3. **On-Chain Execution**: Smart contract creates project account
4. **Event Emission**: Program emits `ProjectCreatedEvent`
5. **Indexing**: Backend watches and caches in MongoDB
6. **Real-Time Update**: Frontend queries MongoDB for fast display

---

## Tech Stack

### Blockchain Layer

- **Solana**: High-performance blockchain (65k TPS)
- **Anchor**: Rust framework for Solana programs
- **SPL Token**: USDC integration for stable payments

### Backend

- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **MongoDB**: Document database for caching
- **Mongoose**: ODM for MongoDB

### Frontend

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Wallet Adapter**: Solana wallet integration

### Infrastructure

- **IPFS**: Decentralized file storage
- **Vercel**: Frontend hosting
- **Railway**: Backend hosting

---

## Project Structure

```
solanahub/
├── solanahub_protocol/          # Solana Programs (Rust)
│   ├── programs/
│   │   ├── project_registry/    # Project creation & management
│   │   ├── escrow_manager/      # Fund locking & release
│   │   ├── milestone_controller/ # Milestone tracking
│   │   ├── dispute_resolution/  # DAO-based disputes
│   │   ├── reputation_system/   # On-chain reputation
│   │   ├── token_staking/       # Juror staking
│   │   ├── treasury_manager/    # Platform fees
│   │   ├── notification_oracle/ # Event notifications
│   │   ├── messaging_system/    # Encrypted messaging
│   │   └── social_feed/         # Community posts
│   ├── tests/                   # Integration tests
│   └── target/                  # Build output & IDL
│
├── src/                         # Node.js Backend
│   ├── config/                  # Configuration files
│   ├── models/                  # MongoDB schemas
│   ├── routes/                  # API endpoints
│   ├── controllers/             # Business logic
│   ├── services/                # External services
│   │   └── solanaWatcher.ts    # Blockchain event listener
│   └── index.ts                # Server entry point
│
├── client/                      # Next.js Frontend
│   ├── src/
│   │   ├── app/                # Pages (App Router)
│   │   ├── components/         # React components
│   │   │   ├── ui/            # Reusable UI elements
│   │   │   ├── wallet/        # Wallet integration
│   │   │   ├── layout/        # Layout components
│   │   │   └── project/       # Project-specific
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # Utilities & helpers
│   │   └── types/             # TypeScript types
│   └── public/                # Static assets
│
├── .env.example                # Environment variables template
├── Anchor.toml                 # Anchor configuration
├── Cargo.toml                  # Rust dependencies
└── package.json               # Node.js dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org))
- **Rust** 1.75+ ([Install](https://rustup.rs))
- **Solana CLI** 1.18+ ([Install](https://docs.solana.com/cli/install-solana-cli-tools))
- **Anchor CLI** 0.29+ ([Install](https://www.anchor-lang.com/docs/installation))
- **MongoDB** 7.0+ ([Download](https://www.mongodb.com/try/download/community))
- **Phantom Wallet** ([Install](https://phantom.app))

### Installation

#### 1. Clone Repository

```bash
git clone https://github.com/raushan728/solanahub.git
cd solanahub
```

#### 2. Setup Solana Programs

```bash
# Build programs
anchor build

# Deploy to devnet
solana config set --url devnet
anchor deploy

# Save the Program ID (e.g., H4R1nUBp4Gfuw9uPZwfrKyTVgP3TrQ2RzMD1puWjqYsY)
```

#### 3. Setup Backend

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your values:
nano .env
```

**.env Configuration:**

```env
MONGODB_URI=mongodb://localhost:27017/solanahub
SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_PROGRAM_ID=<YOUR_DEPLOYED_PROGRAM_ID>
PORT=3001
FRONTEND_URL=http://localhost:3000
```

```bash
# Start MongoDB
mongod

# Start backend (in new terminal)
npm run dev
```

#### 4. Setup Frontend

```bash
cd client

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local:
nano .env.local
```

**.env.local Configuration:**

```env
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_PROGRAM_ID=<YOUR_DEPLOYED_PROGRAM_ID>
NEXT_PUBLIC_API_URL=http://localhost:3001
```

```bash
# Copy IDL from backend
mkdir -p src/idl
cp ../target/idl/solanahub_protocol.json src/idl/

# Start frontend
npm run dev
```

#### 5. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

---

## Program Deployment

### Deploy to Devnet

```bash
# Set Solana to devnet
solana config set --url devnet

# Airdrop SOL for deployment (if needed)
solana airdrop 2

# Build programs
anchor build

# Deploy
anchor deploy

# Note the Program ID from output
```

### Initialize Global State

After deployment, initialize the global state:

```bash
# Run initialization script
anchor run initialize
```

Or manually:

```typescript
// scripts/initialize.ts
import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

async function initialize() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.SolanahubProtocol as Program;

  const [globalStatePDA] = PublicKey.findProgramAddressSync(
    [Buffer.from("global_state")],
    program.programId,
  );

  await program.methods
    .initialize()
    .accounts({
      globalState: globalStatePDA,
      authority: provider.wallet.publicKey,
      systemProgram: anchor.web3.SystemProgram.programId,
    })
    .rpc();

  console.log("Global state initialized");
}

initialize();
```

### Verify Deployment

```bash
# Check program account
solana program show <PROGRAM_ID>

# Test with Anchor
anchor test
```

---

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- **Rust**: Follow [Rust Style Guide](https://doc.rust-lang.org/1.0.0/style/)
- **TypeScript**: Use Prettier + ESLint
- **Commits**: Follow [Conventional Commits](https://www.conventionalcommits.org/)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Team

- **Raushan Kumar** - _Full Stack Developer_ - [@raushan728](https://github.com/raushan728)

---

## Acknowledgments

- [Solana Foundation](https://solana.com) for the high-performance blockchain
- [Anchor](https://www.anchor-lang.com/) for the excellent Solana framework
- [IPFS](https://ipfs.io) for decentralized storage
- [Phantom](https://phantom.app) for the seamless wallet experience

---

## Contact

- **GitHub**: [@raushan728](https://github.com/raushan728)
- **Project Link**: [https://github.com/raushan728/solanahub](https://github.com/raushan728/solanahub)
- **Email**: raushan.dev@example.com

---

<div align="center">

**Star this repo if you find it useful!**

Made by the SolanaHub team

</div>
