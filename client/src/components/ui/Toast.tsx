'use client';

import { Toaster as HotToaster } from 'react-hot-toast';

// Wrapper around react-hot-toast to style it with our theme
export default function Toast() {
  return (
    <HotToaster
      position="bottom-right"
      toastOptions={{
        className: '!bg-white dark:!bg-slate-800 !text-gray-900 dark:!text-white !shadow-lg border border-gray-100 dark:border-slate-700',
        duration: 4000,
        style: {
          borderRadius: '10px',
        },
      }}
    />
  );
}
