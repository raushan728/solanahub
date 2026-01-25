# SolanaHub

<div align="center">

[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)
[![Rust](https://img.shields.io/badge/Rust-1.75+-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**A trustless, decentralized freelance marketplace built on Solana blockchain**

_Empowering freelancers and clients with instant payments, transparent escrow, and community-driven dispute resolution_

- [Features](#features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Tech Stack](#tech-stack)
- [Documentation](#documentation)

---

**[🔗 Live Demo](https://solanahub-hlde7obye-raushansinghrajpoot687-7047s-projects.vercel.app/)**

> **Note:** This is a UI demo only. The demo may be temporarily unavailable at times.

</div>

---

## Features

### Core Functionality

- **Trustless Escrow System** - Smart contract-based escrow with milestone-based payments
- **Instant Settlements** - Lightning-fast USDC payments on Solana blockchain
- **Milestone Management** - Create, track, and approve project milestones with on-chain verification
- **Reputation System** - Transparent rating and review system stored on-chain
- **Dispute Resolution** - Community-governed dispute resolution through decentralized voting
- **Messaging System** - Secure communication between clients and freelancers
- **Social Feed** - Share updates, achievements, and engage with the community
- **Project Categories** - Organized marketplace with multiple service categories

### Advanced Features

- **Smart Discovery** - MongoDB-powered search and filtering for efficient project discovery
- **Real-time Indexing** - Blockchain event watcher for instant data synchronization
- **Modern UI/UX** - Responsive Next.js frontend with Tailwind CSS
- **Notifications** - Real-time updates on project status, payments, and messages
- **Token Staking** - Stake tokens for governance participation and platform benefits

---

## Architecture

SolanaHub follows a three-tier architecture combining on-chain security with off-chain performance:

```mermaid
graph LR
    %% Define Styles (Professional Color Palette)
    classDef client fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1;
    classDef backend fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#15803d;
    classDef protocol fill:#f3e8ff,stroke:#9333ea,stroke-width:2px,color:#7e22ce;

    %% Client Layer
    subgraph ClientLayer ["🖥️ Client Layer (Next.js)"]
        C1[📊 Dashboard]:::client
        C2[👨‍💼 Freelancer]:::client
        C3[🗳️ Governance]:::client
        C4[📱 Feed]:::client
    end

    %% Backend Layer
    subgraph BackendLayer ["⚙️ Backend Layer (Node.js/Express)"]
        B1[🔌 API Controllers]:::backend
        B2[👁️ Watcher Service]:::backend
        B3[🔐 Auth Middleware]:::backend
        B4[💾 MongoDB Models]:::backend
    end

    %% Protocol Layer
    subgraph ProtocolLayer ["⛓️ Protocol Layer (Solana/Anchor)"]
        P1[📋 Project Registry]:::protocol
        P2[🔒 Escrow Logic]:::protocol
        P3[⚖️ Dispute Voting]:::protocol
        P4[⭐ Reviews & Rep]:::protocol
    end

    %% Detailed Connections - Client to Backend
    C1 -->|Project APIs| B1
    C1 -->|User Data| B4
    C2 -->|Profile APIs| B1
    C2 -->|Auth Requests| B3
    C3 -->|Vote APIs| B1
    C4 -->|Feed APIs| B1
    C4 -->|Post Data| B4

    %% Backend to Protocol
    B1 -->|Create Project| P1
    B1 -->|Lock Funds| P2
    B1 -->|Submit Vote| P3
    B1 -->|Add Review| P4

    B2 -->|Index Events| P1
    B2 -->|Monitor Escrow| P2
    B2 -->|Track Disputes| P3
    B2 -->|Sync Reviews| P4

    %% Protocol to Backend (Events)
    P1 -.->|Project Events| B2
    P2 -.->|Payment Events| B2
    P3 -.->|Vote Events| B2
    P4 -.->|Review Events| B2

    %% Backend to Client (Updates)
    B2 -.->|Real-time Updates| C1
    B4 -.->|Cached Data| C1
    B3 -.->|Auth Token| C2
```

### Data Flow

1. **Project Creation** → Client signs transaction → Protocol initializes PDA → Event emitted
2. **Indexing** → Watcher service detects event → Updates MongoDB → API serves to frontend
3. **Milestone Release** → Protocol verifies conditions → Transfers USDC from escrow PDA → Updates state
4. **Dispute Resolution** → Community votes → Smart contract tallies → Automated fund distribution

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Rust & Cargo** Latest stable ([Install](https://www.rust-lang.org/tools/install))
- **Solana CLI** ([Install Guide](https://docs.solana.com/cli/install-solana-cli-tools))
- **Anchor Framework** 0.30+ ([Install](https://www.anchor-lang.com/docs/installation))
- **MongoDB** Local or cloud instance ([MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/raushan728/solanahub.git
cd solanahub
```

2. **Setup Solana Program (Smart Contracts)**

```bash
cd solanahub_protocol
anchor build
anchor deploy --provider.cluster devnet
anchor test
```

3. **Setup Backend Server**

```bash
# Return to root directory
cd ..

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env and add your MONGODB_URI and other configurations

# Start development server
npm run dev
```

4. **Setup Frontend Application**

```bash
cd client
npm install
npm run dev
```

5. **Access the application**

Open your browser and navigate to:

```
http://localhost:3000
```

---

## Tech Stack

### Blockchain Layer

- **[Solana](https://solana.com)** - High-performance blockchain (Devnet deployment)
- **[Anchor Framework](https://www.anchor-lang.com)** - Solana program development framework (v0.30+)
- **[Rust](https://www.rust-lang.org)** - Systems programming language for smart contracts

### Backend Layer

- **[Node.js](https://nodejs.org)** - JavaScript runtime (v18+)
- **[Express.js](https://expressjs.com)** - Web application framework
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe JavaScript (v5.0+)
- **[MongoDB](https://www.mongodb.com)** - NoSQL database for indexing and caching
- **[Mongoose](https://mongoosejs.com)** - MongoDB object modeling
- **[@solana/web3.js](https://solana-labs.github.io/solana-web3.js/)** - Solana JavaScript API

### Frontend Layer

- **[Next.js 16](https://nextjs.org)** - React framework with App Router
- **[React](https://react.dev)** - UI component library
- **[Tailwind CSS v4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[React Query](https://tanstack.com/query)** - Data fetching and state management

### Development Tools

- **[Anchor](https://www.anchor-lang.com)** - Testing and deployment
- **[tsx](https://github.com/esbuild-kit/tsx)** - TypeScript execution
- **[dotenv](https://github.com/motdotla/dotenv)** - Environment variable management

---

## Project Structure

```
solanahub/
├── solanahub_protocol/    # Solana Smart Contracts (Rust/Anchor)
├── src/                   # Backend API (Node.js/Express)
├── client/                # Frontend (Next.js)
└── package.json           # Dependencies
```

---

## Documentation

### Smart Contract Instructions

The Solana program (`solanahub_protocol`) provides the following instructions:

- `initialize` - Initialize global state
- `create_project` - Create a new freelance project
- `assign_freelancer` - Assign freelancer to project
- `initialize_escrow` - Lock funds in escrow
- `create_milestone` - Define project milestones
- `submit_deliverable` - Submit milestone deliverable
- `approve_milestone` - Approve completed milestone
- `reject_milestone` - Reject milestone submission
- `release_milestone` - Release milestone payment
- `process_auto_release` - Auto-release after timeout
- `raise_dispute` - Initiate dispute resolution
- `cast_vote` - Vote on dispute outcome
- `submit_review` - Submit project review
- `create_post` - Create social feed post
- `like_post` - Like a post
- `send_message` - Send encrypted message
- `stake` - Stake platform tokens

### API Endpoints

Backend API provides RESTful endpoints for:

- Project management and search
- User profiles and authentication
- Notifications and messaging
- Social feed and interactions
- Blockchain event indexing

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Maintainer

**Raushan Kumar**

- Telegram: [@raushan_singh_29](https://t.me/raushan_singh_29)
- Twitter: [@Raushan_090](https://twitter.com/Raushan_090)
- LinkedIn: [raushan-kumar-807916390](https://linkedin.com/in/raushan-kumar-807916390)
- Email: raushansinghrajpoot687@gmail.com

---

<div align="center">

**Built on Solana**

</div>    DB -.->|Data| Client
```

### Data Flow

1. **Project Creation** → Client signs transaction → Protocol initializes PDA → Event emitted
2. **Indexing** → Watcher service detects event → Updates MongoDB → API serves to frontend
3. **Milestone Release** → Protocol verifies conditions → Transfers USDC from escrow PDA → Updates state
4. **Dispute Resolution** → Community votes → Smart contract tallies → Automated fund distribution

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Rust & Cargo** Latest stable ([Install](https://www.rust-lang.org/tools/install))
- **Solana CLI** ([Install Guide](https://docs.solana.com/cli/install-solana-cli-tools))
- **Anchor Framework** 0.30+ ([Install](https://www.anchor-lang.com/docs/installation))
- **MongoDB** Local or cloud instance ([MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/raushan728/solanahub.git
cd solanahub
```

2. **Setup Solana Program (Smart Contracts)**

```bash
cd solanahub_protocol
anchor build
anchor deploy --provider.cluster devnet
anchor test
```

3. **Setup Backend Server**

```bash
# Return to root directory
cd ..

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env and add your MONGODB_URI and other configurations

# Start development server
npm run dev
```

4. **Setup Frontend Application**

```bash
cd client
npm install
npm run dev
```

5. **Access the application**

Open your browser and navigate to:

```
http://localhost:3000
```

---

## Tech Stack

### Blockchain Layer

- **[Solana](https://solana.com)** - High-performance blockchain (Devnet deployment)
- **[Anchor Framework](https://www.anchor-lang.com)** - Solana program development framework (v0.30+)
- **[Rust](https://www.rust-lang.org)** - Systems programming language for smart contracts

### Backend Layer

- **[Node.js](https://nodejs.org)** - JavaScript runtime (v18+)
- **[Express.js](https://expressjs.com)** - Web application framework
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe JavaScript (v5.0+)
- **[MongoDB](https://www.mongodb.com)** - NoSQL database for indexing and caching
- **[Mongoose](https://mongoosejs.com)** - MongoDB object modeling
- **[@solana/web3.js](https://solana-labs.github.io/solana-web3.js/)** - Solana JavaScript API

### Frontend Layer

- **[Next.js 16](https://nextjs.org)** - React framework with App Router
- **[React](https://react.dev)** - UI component library
- **[Tailwind CSS v4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[React Query](https://tanstack.com/query)** - Data fetching and state management

### Development Tools

- **[Anchor](https://www.anchor-lang.com)** - Testing and deployment
- **[tsx](https://github.com/esbuild-kit/tsx)** - TypeScript execution
- **[dotenv](https://github.com/motdotla/dotenv)** - Environment variable management

---

## Project Structure

```
solanahub/
├── solanahub_protocol/    # Solana Smart Contracts (Rust/Anchor)
├── src/                   # Backend API (Node.js/Express)
├── client/                # Frontend (Next.js)
└── package.json           # Dependencies
```

---

## Documentation

### Smart Contract Instructions

The Solana program (`solanahub_protocol`) provides the following instructions:

- `initialize` - Initialize global state
- `create_project` - Create a new freelance project
- `assign_freelancer` - Assign freelancer to project
- `initialize_escrow` - Lock funds in escrow
- `create_milestone` - Define project milestones
- `submit_deliverable` - Submit milestone deliverable
- `approve_milestone` - Approve completed milestone
- `reject_milestone` - Reject milestone submission
- `release_milestone` - Release milestone payment
- `process_auto_release` - Auto-release after timeout
- `raise_dispute` - Initiate dispute resolution
- `cast_vote` - Vote on dispute outcome
- `submit_review` - Submit project review
- `create_post` - Create social feed post
- `like_post` - Like a post
- `send_message` - Send encrypted message
- `stake` - Stake platform tokens

### API Endpoints

Backend API provides RESTful endpoints for:

- Project management and search
- User profiles and authentication
- Notifications and messaging
- Social feed and interactions
- Blockchain event indexing

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Maintainer

**Raushan Kumar**

- Telegram: [@raushan_singh_29](https://t.me/raushan_singh_29)
- Twitter: [@Raushan_090](https://twitter.com/Raushan_090)
- LinkedIn: [raushan-kumar-807916390](https://linkedin.com/in/raushan-kumar-807916390)
- Email: raushansinghrajpoot687@gmail.com

---

<div align="center">

**Built on Solana**

</div>
