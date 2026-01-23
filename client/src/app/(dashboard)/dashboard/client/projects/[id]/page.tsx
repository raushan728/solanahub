'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { CheckCircleIcon, ClockIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

const milestones = [
  { id: 1, title: 'Project Kickoff & Design', amount: '$500', status: 'completed', date: 'Oct 12' },
  { id: 2, title: 'Frontend Implementation', amount: '$1,000', status: 'in-progress', date: 'Oct 25' },
  { id: 3, title: 'Smart Contract Integration', amount: '$1,000', status: 'pending', date: 'Nov 5' },
];

export default function ProjectDetails() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <h1 className="text-3xl font-bold">DeFi Dashboard UI Design</h1>
             <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs font-semibold">In Progress</span>
           </div>
           <p className="text-gray-500">Project ID: #8492 • Posted on Oct 10</p>
        </div>
        <Button variant="outline">View Contract</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="md:col-span-2 space-y-8">
            <Card title="Milestones">
                <div className="p-6">
                    <h3 className="text-lg font-semibold mb-6">Milestones & Payments</h3>
                    <div className="space-y-6">
                        {milestones.map((milestone, index) => (
                            <div key={milestone.id} className="relative pl-8 border-l-2 border-gray-200 dark:border-slate-800 last:border-0 pb-6 last:pb-0">
                                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                                    milestone.status === 'completed' ? 'bg-green-500 border-green-500' :
                                    milestone.status === 'in-progress' ? 'bg-blue-500 border-blue-500' :
                                    'bg-gray-200 dark:bg-slate-800 border-gray-300 dark:border-slate-600'
                                }`} />
                                
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-semibold text-lg">{milestone.title}</h4>
                                        <p className="text-sm text-gray-500">Due: {milestone.date}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">{milestone.amount}</div>
                                        <span className={`text-xs uppercase font-bold ${
                                             milestone.status === 'completed' ? 'text-green-500' :
                                             milestone.status === 'in-progress' ? 'text-blue-500' :
                                             'text-gray-400'
                                        }`}>
                                            {milestone.status}
                                        </span>
                                    </div>
                                </div>
                                {milestone.status === 'in-progress' && (
                                    <div className="mt-4">
                                        <Button size="sm">Review Work</Button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
            
            <Card title="Description">
                <div className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Description</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        We need a comprehensive UI design for our new DeFi dashboard. The design should be modern, clean, and mobile-responsive. 
                        Key requirements include:
                        <ul className="list-disc ml-5 mt-2 space-y-1">
                            <li>Dark mode support</li>
                            <li>Wallet connection flow</li>
                            <li>Asset overview charts</li>
                            <li>Transaction history table</li>
                        </ul>
                    </p>
                </div>
            </Card>
         </div>

         <div className="space-y-6">
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Freelancer</h3>
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">AD</div>
                    <div>
                        <div className="font-bold">Alex D.</div>
                        <div className="text-sm text-gray-500">Top Rated</div>
                    </div>
                </div>
                <Button fullWidth variant="outline">Message</Button>
            </Card>

            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Summary</h3>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Budget</span>
                        <span className="font-medium">$2,500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Paid</span>
                        <span className="font-medium text-green-500">$500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Remaining</span>
                        <span className="font-medium">$2,000</span>
                    </div>
                    <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex justify-between font-bold">
                        <span>Total</span>
                        <span>$2,500</span>
                    </div>
                </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
