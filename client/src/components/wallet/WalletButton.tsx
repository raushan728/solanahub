'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useEffect, useState } from 'react';

// Wrapper to handle hydration issues
export default function WalletButton() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-40 h-12 bg-gray-200 dark:bg-slate-800 rounded-lg animate-pulse" />
    );
  }

  return <WalletMultiButton className="!bg-primary-600 hover:!bg-primary-700 !rounded-lg !font-medium !h-10" />;
}
