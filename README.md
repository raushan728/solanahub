# SolanaHub - Decentralized Freelance Marketplace

<div align="center">

[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=flat-square&logo=solana&logoColor=white)](https://solana.com)
[![Rust](https://img.shields.io/badge/Rust-1.75+-000000?style=flat-square&logo=rust&logoColor=white)](https://www.rust-lang.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

A trustless, decentralized freelance marketplace built on Solana blockchain with instant payments, unique identity, and community governance.

**Repository:** [https://github.com/raushan728/solanahub](https://github.com/raushan728/solanahub)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [License](#license)

---

## Overview

SolanaHub leverages the Solana blockchain to provide a transparent freelance ecosystem. It removes intermediaries by using smart contracts for escrow, milestones, and dispute resolution.

### Core Capabilities

- **Unified Protocol**: A single, efficient Solana program handling projects, escrow, and reputation.
- **Hybrid Architecture**: On-chain logic for critical value transfer; off-chain indexing (MongoDB) for high-performance discovery and social feeds.
- **Zero-Friction Payments**: Instant settlement in USDC.

---

## Architecture

The system is composed of three primary layers:

1.  **Protocol Layer (Rust/Anchor)**:
    - `solanahub_protocol`: Handles Project Registry, Escrow Logic, and Milestone State.
2.  **Backend Layer (Node.js)**:
    - `src/services`: Indexes blockchain events to local MongoDB.
    - `src/controllers`: Provides REST APIs for search, notifications, and user profiles.
3.  **Client Layer (Next.js)**:
    - `client/src/app`: App Router based frontend.
    - `freelancer/*`: Dedicated workspace for job management.

### Data Flow

1.  **Project Creation**: Client signs transaction -> Protocol initializes PDA.
2.  **Discovery**: Watcher Service detects event -> Updates MongoDB -> API serves to Frontend.
3.  **Settlement**: Protocol verifies milestone -> Releases USDC from Escrow PDA.

---

## Tech Stack

### Blockchain

- **Solana**: Devnet deployment.
- **Anchor Framework**: 0.30+ for type-safe smart contact development.

### Backend

- **Runtime**: Node.js 18+.
- **Database**: MongoDB (Caching & Metadata).
- **Framework**: Express.js with TypeScript.

### Frontend

- **Framework**: Next.js 16 (App Router).
- **Styling**: Tailwind CSS v4.
- **State**: Framer Motion, React Query.

---

## Project Structure

This repository follows a monorepo structure:

```text
solanahub/
│
├── solanahub_protocol/           # Smart Contracts
│   ├── programs/
│   │   └── solanahub_protocol/   # Core Logic (Lib.rs)
│   ├── tests/                    # Anchor Tests
│   └── Anchor.toml               # Network Config
│
├── src/                          # Backend Services
│   ├── config/                   # DB & RPC Config
│   ├── controllers/              # API Logic
│   ├── models/                   # Mongoose Schemas
│   └── server.ts                 # Entry Point
│
├── client/                       # Frontend Application
│   ├── src/
│   │   ├── app/                  # Next.js Routes
│   │   ├── components/           # UI Kit
│   │   └── lib/                  # Utilities
│   └── public/                   # Static Assets
│
└── package.json                  # Root Dependencies
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Rust & Cargo (Latest Stable)
- Solana CLI
- MongoDB (Local or Cloud)

### Installation

1.  **Clone Repository**

    ```bash
    git clone https://github.com/raushan728/solanahub.git
    cd solanahub
    ```

2.  **Protocol Setup**

    ```bash
    cd solanahub_protocol
    anchor build
    anchor test
    ```

3.  **Backend Setup**

    ```bash
    # Root directory
    npm install
    # Set MONGODB_URI in .env
    npm run dev
    ```

4.  **Frontend Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```

Access the application at `http://localhost:3000`.

---

## License

This project is licensed under the MIT License.

**Maintainer**: [Raushan Kumar](mailto:raushansinghrajpoot687@gmail.com)
