# SolanaHub Protocol

The on-chain component of **SolanaHub**, powered by the **Anchor Framework**. This program handles the core logic for:

- Escrow Management (USDC/SOL)
- Freelancer/Client Agreements
- Dispute Resolution
- Milestone Payments

## ⚙️ Requirements

- Rust (latest stable)
- Solana CLI 1.18+
- Anchor CLI 0.30+

## 🚀 Getting Started

### 1. Build

Compile the program to BPF code:

```bash
anchor build
```

### 2. Test

Run the full test suite (Local Validator):

```bash
anchor test
```

### 3. Deploy (Devnet)

Ensure you have a funded wallet:

```bash
anchor deploy --provider.cluster devnet
```

## 📂 Program Structure

- `programs/solanahub_protocol/src/lib.rs`: Entry point and instruction logic.
- `tests/`: TypeScript integration tests for all workflows.
- `Anchor.toml`: Configuration for different clusters (Localnet, Devnet).
