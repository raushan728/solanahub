'use client';

import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function DisputesPage() {
  const disputes = [
    {
      id: 1,
      project: 'E-commerce Mobile App',
      freelancer: 'David M.',
      reason: 'Work not delivered on time',
      amount: '$3,500',
      status: 'Open',
      date: 'Oct 28',
    },
    {
      id: 2,
      project: 'Logo Design Pack',
      freelancer: 'Anna S.',
      reason: 'Quality unsatisfactory',
      amount: '$450',
      status: 'Resolving',
      date: 'Oct 15',
    }
  ];

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Dispute Resolution</h1>
          <Button variant="outline">Learn Process</Button>
       </div>

       <div className="grid gap-4">
          {disputes.map((dispute) => (
             <Card key={dispute.id} className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                 <div className="flex-1">
                     <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold">{dispute.project}</h3>
                        <Badge variant={dispute.status === 'Open' ? 'error' : 'warning'}>{dispute.status}</Badge>
                     </div>
                     <p className="text-sm text-gray-500">Dispute with <span className="font-medium">{dispute.freelancer}</span> • {dispute.date}</p>
                     <p className="mt-2 text-sm">Reason: {dispute.reason}</p>
                 </div>
                 <div className="text-right flex flex-col items-end gap-2">
                     <div className="font-bold text-lg">{dispute.amount}</div>
                     <Link href={`/dashboard/client/disputes/${dispute.id}`}>
                        <Button size="sm">View Details</Button>
                     </Link>
                 </div>
             </Card>
          ))}
          {disputes.length === 0 && (
             <div className="text-center py-12 text-gray-500">
                No active disputes. Great job!
             </div>
          )}
       </div>
    </div>
  );
}
