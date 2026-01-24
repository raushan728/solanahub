'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function NotificationsPage() {
  const notifications = [
    { id: 1, title: 'Project Update', desc: 'Alex D. submitted a milestone for review.', time: '2 hours ago', read: false },
    { id: 2, title: 'Payment Sent', desc: 'You sent $500.00 to Sarah K.', time: '1 day ago', read: true },
    { id: 3, title: 'New Proposal', desc: 'New proposal received for "DeFi Dashboard"', time: '2 days ago', read: true },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Notifications</h1>
          <Button variant="ghost" size="sm">Mark all as read</Button>
       </div>
       
       <div className="space-y-2">
           {notifications.map(n => (
              <Card key={n.id} className={`p-4 ${n.read ? 'opacity-70' : 'border-l-4 border-l-primary-500'}`}>
                 <div className="flex justify-between items-start">
                    <h3 className="font-semibold">{n.title}</h3>
                    <span className="text-xs text-gray-500">{n.time}</span>
                 </div>
                 <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{n.desc}</p>
              </Card>
           ))}
       </div>
    </div>
  );
}
