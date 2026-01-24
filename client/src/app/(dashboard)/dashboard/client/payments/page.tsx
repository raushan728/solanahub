'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/24/outline';

export default function PaymentsPage() {
  const transactions = [
    { id: 1, type: 'Payment', to: 'Alex D.', amount: '-$500.00', date: 'Oct 12', status: 'Completed' },
    { id: 2, type: 'Deposit', from: 'External Wallet', amount: '+$5,000.00', date: 'Oct 10', status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Payments</h1>
          <div className="flex gap-2">
             <Button variant="outline">Export History</Button>
             <Button>Add Funds</Button>
          </div>
       </div>

       <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
             <p className="text-gray-500 mb-1">Total Spent</p>
             <h3 className="text-3xl font-bold">$12,450.00</h3>
          </Card>
          <Card className="p-6">
             <p className="text-gray-500 mb-1">In Escrow</p>
             <h3 className="text-3xl font-bold">$4,200.00</h3>
          </Card>
          <Card className="p-6">
             <p className="text-gray-500 mb-1">Available Balance</p>
             <h3 className="text-3xl font-bold">$850.00</h3>
          </Card>
       </div>

       <Card title="Transaction History" className="overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-gray-50 dark:bg-slate-800">
                <tr>
                   <th className="px-6 py-4 font-medium text-gray-500">Type</th>
                   <th className="px-6 py-4 font-medium text-gray-500">Counterparty</th>
                   <th className="px-6 py-4 font-medium text-gray-500">Date</th>
                   <th className="px-6 py-4 font-medium text-gray-500">Status</th>
                   <th className="px-6 py-4 font-medium text-gray-500 text-right">Amount</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {transactions.map(tx => (
                   <tr key={tx.id}>
                      <td className="px-6 py-4 flex items-center gap-2">
                         {tx.type === 'Deposit' ? (
                            <ArrowDownIcon className="w-4 h-4 text-green-500" />
                         ) : (
                            <ArrowUpIcon className="w-4 h-4 text-gray-400" />
                         )}
                         {tx.type}
                      </td>
                      <td className="px-6 py-4">{tx.to || tx.from}</td>
                      <td className="px-6 py-4 text-gray-500">{tx.date}</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Completed</span></td>
                      <td className={`px-6 py-4 text-right font-medium ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-gray-900 dark:text-gray-100'}`}>
                         {tx.amount}
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
       </Card>
    </div>
  );
}
