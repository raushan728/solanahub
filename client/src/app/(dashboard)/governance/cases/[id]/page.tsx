'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function ProposalDetails() {
  const [voted, setVoted] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
       <Link href="/governance" className="inline-flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Proposals
       </Link>

       <div className="flex justify-between items-start">
          <div>
             <h1 className="text-3xl font-bold mb-3">Decrease Platform Fee to 0.4%</h1>
             <div className="flex gap-4 items-center text-sm text-gray-500">
                <Badge variant="primary">Active</Badge>
                <span>Proposal #124</span>
                <span>Created Oct 24, 2024</span>
             </div>
          </div>
          {voted ? (
             <Badge variant="success" size="lg">You Voted Yes</Badge>
          ) : (
             <div className="flex gap-3">
                <Button onClick={() => setVoted(true)} variant="primary">Vote For</Button>
                <Button onClick={() => setVoted(true)} variant="outline">Vote Against</Button>
             </div>
          )}
       </div>

       <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
             <Card title="Mockup" className="p-8">
                <h3 className="font-semibold text-lg mb-4">Description</h3>
                <div className="prose dark:prose-invert max-w-none">
                   <p>
                      We propose reducing the platform fee from 0.5% to 0.4% to attract more high-volume freelancers and clients.
                      Our analysis shows that this reduction could increase total transaction volume by 15%, resulting in a net positive revenue for the DAO treasury.
                   </p>
                   <h4>Impact Analysis</h4>
                   <ul>
                      <li>Estimated Volume Increase: +15%</li>
                      <li>Revenue impact: +2.5%</li>
                      <li>Competitor comparison: Lower than Upwork (10%), Fiverr (20%)</li>
                   </ul>
                </div>
             </Card>

             <Card className="p-8">
                <h3 className="font-semibold text-lg mb-6">Voting History</h3>
                <div className="space-y-4">
                   {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-slate-800 last:border-0">
                         <div className="flex item-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
                            <div>
                               <div className="font-medium">Wallet ...8xJ2</div>
                               <div className="text-xs text-gray-500">2 mins ago</div>
                            </div>
                         </div>
                         <div className="text-right">
                            <div className="font-bold text-green-500">For</div>
                            <div className="text-xs text-gray-500">1,250 Voting Power</div>
                         </div>
                      </div>
                   ))}
                </div>
             </Card>
          </div>

          <div className="space-y-6">
             <Card className="p-6">
                <h3 className="font-semibold mb-4">Current Results</h3>
                <div className="space-y-4">
                   <div>
                      <div className="flex justify-between text-sm mb-2">
                         <span className="font-medium text-green-600">For</span>
                         <span className="font-bold">85%</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-slate-800 rounded-full h-2">
                         <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
                      </div>
                      <p className="text-xs text-right mt-1 text-gray-400">125,000 HUB</p>
                   </div>
                   
                   <div>
                      <div className="flex justify-between text-sm mb-2">
                         <span className="font-medium text-red-600">Against</span>
                         <span className="font-bold">15%</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-slate-800 rounded-full h-2">
                         <div className="bg-red-500 h-2 rounded-full" style={{ width: '15%' }} />
                      </div>
                      <p className="text-xs text-right mt-1 text-gray-400">22,050 HUB</p>
                   </div>
                </div>
             </Card>

             <Card className="p-6">
                <h3 className="font-semibold mb-4">Details</h3>
                 <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                       <span className="text-gray-500">System</span>
                       <span className="font-medium">Single Choice Voting</span>
                    </div>
                    <div className="flex justify-between">
                       <span className="text-gray-500">Majority</span>
                       <span className="font-medium">More than 50%</span>
                    </div>
                    <div className="flex justify-between">
                       <span className="text-gray-500">Quorum</span>
                       <span className="font-medium">10% (Reached)</span>
                    </div>
                 </div>
             </Card>
          </div>
       </div>
    </div>
  );
}
