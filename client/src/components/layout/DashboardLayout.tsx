'use client';

import Sidebar from './Sidebar';
import { useWallet } from '@solana/wallet-adapter-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { connected, publicKey } = useWallet();
  const router = useRouter();

  // In a real app, we would also check auth token or session
  
  return (
    <div className="min-h-screen pt-16 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar />
      <div className="lg:pl-64 flex flex-col min-h-[calc(100vh-4rem)]">
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
