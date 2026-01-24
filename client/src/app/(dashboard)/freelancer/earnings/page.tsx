'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ArrowDownIcon, BanknotesIcon } from '@heroicons/react/24/outline';

export default function EarningsPage() {
  const transactions = [
    { id: 1, project: 'DeFi Dashboard UI', amount: '+$500.00', date: 'Oct 12', status: 'Available' },
    { id: 2, project: 'NFT Marketplace', amount: '+$1,200.00', date: 'Oct 05', status: 'Withdrawn' },
  ];

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Earnings</h1>
          <Button icon={<ArrowDownIcon className="w-5 h-5"/>} iconPosition="left">Withdraw</Button>
       </div>

       <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-primary-600 text-white border-primary-600">
             <p className="text-primary-100 mb-1">Available to Withdraw</p>
             <h3 className="text-4xl font-bold">$500.00</h3>
          </Card>
          <Card className="p-6">
             <p className="text-gray-500 mb-1">Total Earned</p>
             <h3 className="text-3xl font-bold">$8,450.00</h3>
          </Card>
          <Card className="p-6">
             <p className="text-gray-500 mb-1">Pending Clearance</p>
             <h3 className="text-3xl font-bold">$1,000.00</h3>
          </Card>
       </div>

       <Card title="Transaction History">
          <div className="p-6">
             <div className="space-y-4">
                {transactions.map(tx => (
                   <div key={tx.id} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-800 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                         <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg">
                            <BanknotesIcon className="w-6 h-6" />
                         </div>
                         <div>
                            <div className="font-semibold">{tx.project}</div>
                            <div className="text-sm text-gray-500">{tx.date}</div>
                         </div>
                      </div>
                      <div className="text-right">
                         <div className="font-bold text-green-500">{tx.amount}</div>
                         <div className="text-xs text-gray-500">{tx.status}</div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
       </Card>
    </div>
  );
}
