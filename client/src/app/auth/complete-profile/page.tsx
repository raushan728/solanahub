'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

export default function CompleteProfilePage() {
  const router = useRouter();
  const [role, setRole] = useState<'client' | 'freelancer' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!role) return;
    setLoading(true);
    // Simulate profile completion
    setTimeout(() => {
        setLoading(false);
        if (role === 'client') router.push('/dashboard/client');
        else router.push('/freelancer');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Complete your profile
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          How do you plan to use SolanaHub?
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        <Card className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-4">
            <div 
                onClick={() => setRole('client')}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                    role === 'client' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                    : 'border-transparent bg-gray-50 dark:bg-slate-800 hover:border-gray-200 dark:hover:border-slate-700'
                }`}
            >
                <h3 className="font-semibold text-lg">I want to hire</h3>
                <p className="text-sm text-gray-500">Post jobs and find talent.</p>
            </div>

            <div 
                onClick={() => setRole('freelancer')}
                className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                    role === 'freelancer' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                    : 'border-transparent bg-gray-50 dark:bg-slate-800 hover:border-gray-200 dark:hover:border-slate-700'
                }`}
            >
                <h3 className="font-semibold text-lg">I want to work</h3>
                <p className="text-sm text-gray-500">Find jobs and earn crypto.</p>
            </div>

            <div className="pt-4">
                <Button 
                    fullWidth 
                    size="lg" 
                    disabled={!role} 
                    loading={loading}
                    onClick={handleSubmit}
                >
                    Continue
                </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
