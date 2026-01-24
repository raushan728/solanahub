'use client';

import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function ProposalsPage() {
  const proposals = [
    { id: 1, job: 'Solana Smart Contract Audit', bid: '$1,800', date: '2 days ago', status: 'Active' },
    { id: 2, job: 'React Native Mobile App', bid: '$4,500', date: '5 days ago', status: 'Declined' },
    { id: 3, job: 'Landing Page Design', bid: '$800', date: '1 week ago', status: 'Accepted' },
  ];

  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold">My Proposals</h1>

       <div className="grid gap-4">
          {proposals.map(proposal => (
             <Card key={proposal.id} className="p-6">
                <div className="flex justify-between items-start">
                   <div>
                      <h3 className="text-lg font-semibold hover:text-primary-600 cursor-pointer transition-colors">{proposal.job}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-gray-500">
                         <span>Bid: <span className="font-medium text-gray-900 dark:text-gray-300">{proposal.bid}</span></span>
                         <span>Sent: {proposal.date}</span>
                      </div>
                   </div>
                   <Badge variant={
                      proposal.status === 'Active' ? 'primary' : 
                      proposal.status === 'Accepted' ? 'success' : 'error'
                   }>
                      {proposal.status}
                   </Badge>
                </div>
                {proposal.status === 'Active' && (
                   <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 flex gap-2">
                      <Button size="sm" variant="outline">Edit Proposal</Button>
                      <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600">Withdraw</Button>
                   </div>
                )}
             </Card>
          ))}
       </div>
    </div>
  );
}
