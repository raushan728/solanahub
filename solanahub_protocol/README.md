# SolanaHub Protocol

Decentralized freelance marketplace on Solana with trustless escrow, milestone-based payments, and DAO dispute resolution.

## Features

- **Smart Contract Escrow**: USDC funds locked until milestone approval
- **Milestone Payments**: Automated release upon deliverable approval
- **Dispute Resolution**: DAO-style voting by jurors
- **On-Chain Reputation**: Immutable reviews and ratings
- **Social Feed**: Portfolio showcase and community engagement
- **Messaging**: Encrypted on-chain communication

## Programs

- `project_registry`: Project creation and lifecycle management
- `escrow_manager`: USDC fund locking and release
- `milestone_controller`: Deliverable tracking and approval
- `dispute_resolution`: Decentralized arbitration
- `reputation_system`: Reviews and badges

## Build

```bash
anchor build
```

## Test

```bash
anchor test
```

## Deploy

```bash
anchor deploy --provider.cluster devnet
```

## Architecture

- **Blockchain**: Solana (Anchor Framework)
- **Language**: Rust 1.75+
- **Testing**: Anchor Test (TypeScript)
- **Token**: USDC (SPL Token)

## License

MIT
