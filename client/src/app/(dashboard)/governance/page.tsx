'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { ChartBarIcon, ScaleIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function GovernancePage() {
  const proposals = [
    {
      id: 1,
      title: 'Decrease Platform Fee to 0.4%',
      status: 'active',
      votes: { for: 85, against: 15 },
      ends: '2d 14h',
      author: 'dao_admin'
    },
    {
      id: 2,
      title: 'Add Support for SPL Token Payments',
      status: 'passed',
      votes: { for: 98, against: 2 },
      ends: 'Ended',
      author: 'solana_dev'
    },
    {
      id: 3,
      title: 'Update Dispute Resolution Protocol',
      status: 'defeated',
      votes: { for: 30, against: 70 },
      ends: 'Ended',
      author: 'legal_team'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Governance DAO</h1>
          <p className="text-gray-500 dark:text-gray-400">Vote on proposals and shape the future of SolanaHub.</p>
        </div>
        <div className="flex gap-4">
           <Link href="/governance/leaderboard">
              <Button variant="outline" icon={<ChartBarIcon className="w-5 h-5" />} iconPosition="left">
                Leaderboard
              </Button>
           </Link>
           <Button>New Proposal</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center p-6">
           <div className="p-3 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg mr-4">
              <ScaleIcon className="w-8 h-8" />
           </div>
           <div>
              <p className="text-sm text-gray-500">Voting Power</p>
              <h3 className="text-2xl font-bold">12,450 HUB</h3>
           </div>
        </Card>
        <Card className="flex items-center p-6">
           <div className="p-3 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg mr-4">
              <UserGroupIcon className="w-8 h-8" />
           </div>
           <div>
              <p className="text-sm text-gray-500">Active Proposals</p>
              <h3 className="text-2xl font-bold">4</h3>
           </div>
        </Card>
        <Card className="flex items-center p-6 bg-gradient-to-br from-primary-600 to-accent-600 text-white border-0">
           <div>
              <p className="text-white/80">DAO Treasury</p>
              <h3 className="text-3xl font-bold">$1,240,500</h3>
           </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
         <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-bold">Recent Proposals</h2>
            {proposals.map((proposal) => (
               <motion.div key={proposal.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <Card hover className="p-6">
                     <div className="flex justify-between items-start mb-4">
                        <div>
                           <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-lg font-semibold">{proposal.title}</h3>
                              <Badge 
                                variant={
                                   proposal.status === 'active' ? 'primary' :
                                   proposal.status === 'passed' ? 'success' : 'error'
                                }
                              >
                                 {proposal.status}
                              </Badge>
                           </div>
                           <p className="text-sm text-gray-500">Proposed by <span className="font-medium text-gray-700 dark:text-gray-300">@{proposal.author}</span> • Ends in {proposal.ends}</p>
                        </div>
                     </div>
                     
                     <div className="space-y-3">
                        <div className="flex justify-between text-sm mb-1">
                           <span>Yes ({proposal.votes.for}%)</span>
                           <span>No ({proposal.votes.against}%)</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden flex">
                           <div 
                              className="h-full bg-green-500" 
                              style={{ width: `${proposal.votes.for}%` }}
                           />
                           <div 
                              className="h-full bg-red-500" 
                              style={{ width: `${proposal.votes.against}%` }}
                           />
                        </div>
                     </div>
                  </Card>
               </motion.div>
            ))}
         </div>

         <div className="space-y-6">
            <Card title="Information" className="p-6">
               <h3 className="font-semibold mb-4">How it works</h3>
               <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex gap-3">
                     <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center font-bold">1</span>
                     <span>Hold HUB tokens to get voting power.</span>
                  </li>
                  <li className="flex gap-3">
                     <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center font-bold">2</span>
                     <span>Create proposals if you hold more than 10,000 HUB.</span>
                  </li>
                  <li className="flex gap-3">
                     <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 flex items-center justify-center font-bold">3</span>
                     <span>Vote on active proposals. Each vote is weighted by your stake.</span>
                  </li>
               </ul>
            </Card>
         </div>
      </div>
    </div>
  );
}
