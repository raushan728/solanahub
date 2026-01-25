# SolanaHub Client - Next.js Frontend

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com)
[![React](https://img.shields.io/badge/React-19.2-61dafb?style=flat-square&logo=react)](https://react.dev)

Modern, responsive frontend for the decentralized freelance marketplace built with Next.js 16 and TypeScript.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Development](#development)
- [Project Structure](#project-structure)
- [Deployment](#deployment)

---

## Overview

The SolanaHub client provides a complete user interface for the decentralized freelance marketplace. Built with Next.js 16 App Router, it features server components, optimized performance, and seamless Solana wallet integration.

### Key Features

- **Multi-Wallet Support**: Phantom, Solflare, Backpack integration
- **Client Dashboard**: Project creation, freelancer browsing, milestone tracking
- **Freelancer Dashboard**: Job browsing, workspace management, earnings tracking
- **Social Feed**: Community posts and interactions
- **Governance**: Dispute voting and juror dashboard
- **Dark Mode**: System-aware theme switching
- **Responsive Design**: Mobile-first approach with Tailwind CSS

---

## Tech Stack

### Core Framework

- **Next.js 16.1**: React framework with App Router
- **React 19.2**: Latest React with concurrent features
- **TypeScript 5**: Type-safe development

### Styling & UI

- **Tailwind CSS 4**: Utility-first CSS framework
- **Framer Motion 12**: Animation library
- **Heroicons**: Icon library
- **Lucide React**: Additional icon set
- **next-themes**: Dark mode support

### Blockchain Integration

- **@solana/web3.js**: Solana JavaScript SDK
- **@solana/wallet-adapter-react**: Wallet integration
- **@coral-xyz/anchor 0.32**: Anchor client SDK

### Utilities

- **axios**: HTTP client
- **clsx**: Conditional classnames
- **tailwind-merge**: Merge Tailwind classes
- **react-hot-toast**: Toast notifications

---

## Installation

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit environment variables
nano .env.local
```

---

## Configuration

### Environment Variables

Create `.env.local`:

```env
# Solana Configuration
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_PROGRAM_ID=F65dyNspaW3225BEuJh2W7wnigtdVjxnmeFxXPFr5Rpm
NEXT_PUBLIC_NETWORK=devnet

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Next.js Configuration

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["ipfs.io", "gateway.pinata.cloud"],
  },
};

export default nextConfig;
```

---

## Development

### Start Development Server

```bash
npm run dev
```

Access at [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
client/
├── public/                     # Static assets
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── dashboard/          # Client dashboard
│   │   ├── freelancer/         # Freelancer dashboard
│   │   ├── feed/               # Social feed
│   │   ├── governance/         # Governance & disputes
│   │   └── auth/               # Authentication
│   ├── components/
│   │   ├── ui/                 # 17 UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── ...
│   │   ├── layout/             # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── wallet/             # Wallet components
│   │   │   ├── WalletProvider.tsx
│   │   │   └── WalletButton.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── StatsCard.tsx
│   │   └── CreateProjectModal.tsx
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utilities
│   └── types/                  # TypeScript types
├── .env.local                  # Environment variables
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

---

## Components

### UI Components (17 Total)

The `src/components/ui` directory contains reusable UI primitives:

- **Button**: Primary, secondary, outline variants
- **Card**: Container with hover effects
- **Input**: Form input with validation
- **Modal**: Dialog component
- **Badge**: Status indicators
- **Dropdown**: Select menus
- **Tabs**: Tab navigation
- **Toast**: Notifications
- **Spinner**: Loading states
- **Avatar**: User avatars
- **Progress**: Progress bars
- **Tooltip**: Hover tooltips
- **Alert**: Alert messages
- **Checkbox**: Form checkboxes
- **Radio**: Radio buttons
- **Switch**: Toggle switches
- **Textarea**: Multi-line input

### Layout Components

- **Navbar**: Top navigation with wallet button
- **Sidebar**: Side navigation for dashboards
- **Footer**: Site footer
- **ThemeToggle**: Dark/light mode switcher
- **Container**: Max-width wrapper

### Wallet Integration

```tsx
// components/wallet/WalletProvider.tsx
"use client";

import { FC, ReactNode, useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
  BackpackWalletAdapter,
} from "@solana/wallet-adapter-wallets";

import "@solana/wallet-adapter-react-ui/styles.css";

export default function WalletProvider({ children }: { children: ReactNode }) {
  const endpoint = process.env.NEXT_PUBLIC_SOLANA_RPC_URL!;

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
      new BackpackWalletAdapter(),
    ],
    [],
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect={false}>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

Add environment variables in Vercel dashboard:

- `NEXT_PUBLIC_SOLANA_RPC_URL`
- `NEXT_PUBLIC_PROGRAM_ID`
- `NEXT_PUBLIC_API_URL`

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.ts ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

---

## Dependencies

### Production Dependencies

```json
{
  "@coral-xyz/anchor": "^0.32.1",
  "@headlessui/react": "^2.2.9",
  "@heroicons/react": "^2.2.0",
  "@solana/wallet-adapter-react": "^0.15.39",
  "@solana/wallet-adapter-react-ui": "^0.9.39",
  "@solana/wallet-adapter-wallets": "^0.19.37",
  "@solana/web3.js": "^1.98.4",
  "@tailwindcss/forms": "^0.5.11",
  "@tailwindcss/typography": "^0.5.19",
  "axios": "^1.13.2",
  "clsx": "^2.1.1",
  "framer-motion": "^12.29.0",
  "lucide-react": "^0.562.0",
  "next": "16.1.4",
  "next-themes": "^0.4.6",
  "react": "19.2.3",
  "react-dom": "19.2.3",
  "react-hot-toast": "^2.6.0",
  "tailwind-merge": "^3.4.0"
}
```

---

## License

MIT License

---

## Contact

- **GitHub:** [@raushan728](https://github.com/raushan728)
- **Repository:** [https://github.com/raushan728/solanahub](https://github.com/raushan728/solanahub)

---

Built with Next.js 16 and TypeScript.
