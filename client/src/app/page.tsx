"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-center sm:text-left">
        <h1 className="text-4xl font-bold">SolanaHub</h1>
        <p className="text-lg text-gray-400">
          Decentralized Freelance Marketplace & Reputation Protocol
        </p>
        
        <div className="flex gap-4 items-center flex-col sm:flex-row">
            <WalletMultiButton />
        </div>
      </main>
    </div>
  );
}
