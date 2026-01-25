# SolanaHub Protocol - Rust Smart Contracts

[![Anchor](https://img.shields.io/badge/Anchor-0.30.0-blueviolet?style=flat-square)](https://www.anchor-lang.com/)
[![Rust](https://img.shields.io/badge/Rust-1.75+-orange?style=flat-square&logo=rust)](https://www.rust-lang.org)
[![Solana](https://img.shields.io/badge/Solana-1.18+-9945FF?style=flat-square&logo=solana)](https://solana.com)

Unified Solana program powering the decentralized freelance marketplace with escrow, milestones, disputes, reputation, and social features.

**Program ID:** `F65dyNspaW3225BEuJh2W7wnigtdVjxnmeFxXPFr5Rpm`

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Installation](#installation)
- [Building & Testing](#building--testing)
- [Deployment](#deployment)
- [Program Instructions](#program-instructions)
- [State Accounts](#state-accounts)
- [Error Codes](#error-codes)

---

## Overview

The SolanaHub Protocol is a single, comprehensive Anchor program that handles all on-chain logic for the freelance marketplace. It manages projects, escrow, milestones, disputes, reputation, staking, messaging, and social features.

### Statistics

- **Instructions:** 20
- **State Accounts:** 10
- **Lines of Code:** ~9,500
- **Framework:** Anchor 0.30.0
- **Network:** Solana Devnet

---

## Architecture

### Module Structure

```
solanahub_protocol/
├── programs/solanahub_protocol/src/
│   ├── lib.rs                  # Program entry point
│   ├── errors.rs               # Error definitions
│   ├── events.rs               # Event emissions
│   ├── constants.rs            # Global constants
│   ├── instructions/           # 20 instruction handlers
│   │   ├── initialize.rs
│   │   ├── create_project.rs
│   │   ├── assign_freelancer.rs
│   │   ├── initialize_escrow.rs
│   │   ├── release_milestone.rs
│   │   ├── create_milestone.rs
│   │   ├── submit_deliverable.rs
│   │   ├── approve_milestone.rs
│   │   ├── reject_milestone.rs
│   │   ├── process_auto_release.rs
│   │   ├── raise_dispute.rs
│   │   ├── cast_vote.rs
│   │   ├── submit_review.rs
│   │   ├── like_post.rs
│   │   ├── stake.rs
│   │   ├── send_message.rs
│   │   └── create_post.rs
│   └── state/                  # 10 state account types
│       ├── global_state.rs
│       ├── project.rs
│       ├── escrow.rs
│       ├── milestone.rs
│       ├── dispute.rs
│       ├── reputation.rs
│       ├── social.rs
│       ├── messaging.rs
│       └── staking.rs
└── tests/                      # Integration tests
```

---

## Installation

### Prerequisites

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup install 1.75.0

# Install Solana CLI
sh -c "$(curl -sSfL https://release.solana.com/stable/install)"

# Install Anchor
cargo install --git https://github.com/coral-xyz/anchor avm --locked --force
avm install 0.30.0
avm use 0.30.0
```

### Clone Repository

```bash
git clone https://github.com/raushan728/solanahub.git
cd solanahub/solanahub_protocol
```

---

## Building & Testing

### Build

```bash
anchor build
```

Output:

- `target/deploy/solanahub_protocol.so` - Program binary
- `target/idl/solanahub_protocol.json` - Interface Definition

### Test

```bash
# Run all tests
anchor test

# Run specific test
anchor test -- test_create_project

# With logs
anchor test -- --nocapture
```

### Verify Build

```bash
# Check program size
ls -lh target/deploy/solanahub_protocol.so

# View IDL
cat target/idl/solanahub_protocol.json | jq '.instructions[] | .name'
```

---

## Deployment

### Deploy to Devnet

```bash
# Configure for devnet
solana config set --url devnet

# Airdrop SOL
solana airdrop 2

# Deploy
anchor deploy
```

### Initialize Global State

```bash
anchor run initialize
```

### Verify Deployment

```bash
solana program show F65dyNspaW3225BEuJh2W7wnigtdVjxnmeFxXPFr5Rpm
```

---

## Program Instructions

### Core Project Management

| Instruction         | Description                  | Parameters                                                                 |
| ------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `initialize`        | Initialize global state      | -                                                                          |
| `create_project`    | Create new project           | title, description_hash, total_budget, milestone_count, deadline, category |
| `assign_freelancer` | Assign freelancer to project | freelancer                                                                 |

### Escrow & Milestones

| Instruction            | Description                   | Parameters                                |
| ---------------------- | ----------------------------- | ----------------------------------------- |
| `initialize_escrow`    | Initialize escrow for project | project_id, milestone_amounts             |
| `create_milestone`     | Create milestone for project  | milestone_index, description_hash, amount |
| `submit_deliverable`   | Submit work for milestone     | milestone_index, deliverable_hash         |
| `approve_milestone`    | Approve submitted milestone   | milestone_index                           |
| `reject_milestone`     | Reject submitted milestone    | milestone_index                           |
| `release_milestone`    | Release funds for milestone   | milestone_index                           |
| `process_auto_release` | Auto-release after 7 days     | milestone_index                           |

### Dispute Resolution

| Instruction     | Description                 | Parameters                                    |
| --------------- | --------------------------- | --------------------------------------------- |
| `raise_dispute` | Raise dispute for milestone | project_id, milestone_index, description_hash |
| `cast_vote`     | Cast vote in dispute        | vote                                          |

### Reputation & Reviews

| Instruction     | Description           | Parameters                       |
| --------------- | --------------------- | -------------------------------- |
| `submit_review` | Submit project review | project_id, rating, comment_hash |

### Social Features

| Instruction   | Description        | Parameters              |
| ------------- | ------------------ | ----------------------- |
| `create_post` | Create social post | content_hash, post_type |
| `like_post`   | Like a post        | post_id                 |

### Messaging & Staking

| Instruction    | Description            | Parameters   |
| -------------- | ---------------------- | ------------ |
| `send_message` | Send encrypted message | content_hash |
| `stake`        | Stake tokens           | amount       |

---

## State Accounts

### GlobalState

```rust
pub struct GlobalState {
    pub authority: Pubkey,
    pub total_projects: u64,
    pub total_users: u64,
    pub platform_fee_bps: u16,
    pub bump: u8,
}
```

### Project

```rust
pub struct Project {
    pub project_id: u64,
    pub client: Pubkey,
    pub freelancer: Pubkey,
    pub title: String,              // max 128 chars
    pub description_hash: [u8; 32],
    pub total_budget: u64,
    pub milestone_count: u8,
    pub status: ProjectStatus,
    pub created_at: i64,
    pub deadline: i64,
    pub category: u8,
    pub bump: u8,
}

pub enum ProjectStatus {
    Open,
    Assigned,
    InProgress,
    Completed,
    Disputed,
    Cancelled,
}
```

### Escrow

```rust
pub struct Escrow {
    pub project_id: u64,
    pub total_amount: u64,
    pub released_amount: u64,
    pub bump: u8,
}
```

### Milestone

```rust
pub struct Milestone {
    pub project_id: u64,
    pub milestone_index: u8,
    pub description_hash: [u8; 32],
    pub amount: u64,
    pub status: MilestoneStatus,
    pub deliverable_hash: [u8; 32],
    pub submitted_at: Option<i64>,
    pub approved_at: Option<i64>,
    pub bump: u8,
}
```

### Dispute

```rust
pub struct Dispute {
    pub project_id: u64,
    pub milestone_index: u8,
    pub initiator: Pubkey,
    pub description_hash: [u8; 32],
    pub status: DisputeStatus,
    pub votes_for: u32,
    pub votes_against: u32,
    pub created_at: i64,
    pub bump: u8,
}
```

---

## Error Codes

```rust
pub enum ErrorCode {
    TitleTooLong,                    // Max 128 characters
    InvalidMilestoneCount,           // Must be 1-10
    InvalidDeadline,                 // Must be in future
    Unauthorized,                    // Unauthorized action
    FreelancerAlreadyAssigned,       // Project already assigned
    AlreadyReleased,                 // Milestone already released
    InvalidMilestoneIndex,           // Invalid index
    InvalidProjectStatus,            // Invalid status for operation
    InvalidMilestoneStatus,          // Invalid milestone status
    InsufficientBalance,             // Insufficient escrow balance
    AutoReleaseNotReady,             // Must wait 7 days
    InvalidRating,                   // Must be 1-5
}
```

---

## Usage Example

### Create Project

```typescript
import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

const program = anchor.workspace.SolanahubProtocol;

// Get global state
const [globalStatePDA] = PublicKey.findProgramAddressSync(
  [Buffer.from("global_state")],
  program.programId,
);

const globalState = await program.account.globalState.fetch(globalStatePDA);
const projectId = globalState.totalProjects.toNumber() + 1;

// Derive project PDA
const [projectPDA] = PublicKey.findProgramAddressSync(
  [
    Buffer.from("project"),
    new anchor.BN(projectId).toArrayLike(Buffer, "le", 8),
  ],
  program.programId,
);

// Create project
const tx = await program.methods
  .createProject(
    "Build DeFi Dashboard",
    Array.from(Buffer.alloc(32)), // IPFS hash
    new anchor.BN(5000 * 1e6), // 5000 USDC
    3, // 3 milestones
    new anchor.BN(Date.now() / 1000 + 2592000), // 30 days
    1, // Category
  )
  .accounts({
    project: projectPDA,
    globalState: globalStatePDA,
    client: wallet.publicKey,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .rpc();
```

---

## Security

### Access Control

All instructions validate authority:

```rust
#[account(
    mut,
    constraint = project.client == client.key() @ ErrorCode::Unauthorized
)]
pub project: Account<'info, Project>,
```

### Auto-Release Protection

Milestones auto-release after 7 days if not approved:

```rust
require!(
    clock.unix_timestamp >= milestone.submitted_at.unwrap() + 7 * 24 * 60 * 60,
    ErrorCode::AutoReleaseNotReady
);
```

---

## License

MIT License

---

## Contact

- **GitHub:** [@raushan728](https://github.com/raushan728)
- **Repository:** [https://github.com/raushan728/solanahub](https://github.com/raushan728/solanahub)

---

Built with Rust and Anchor Framework.
