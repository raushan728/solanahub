'use client';

import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function ClientFreelancersPage() {
  const freelancers = [
    { id: 1, name: 'Alex D.', role: 'Senior Frontend Dev', rate: '$65/hr', rating: 5.0, avatar: 'https://i.pravatar.cc/150?u=alex' },
    { id: 2, name: 'Sarah K.', role: 'Rust Engineer', rate: '$85/hr', rating: 4.9, avatar: 'https://i.pravatar.cc/150?u=sarah' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Freelancers</h1>
        <Button variant="outline">Invite Freelancer</Button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
         {freelancers.map(f => (
            <Card key={f.id} className="p-6 flex items-center gap-4">
               <Avatar src={f.avatar} size="lg" />
               <div className="flex-1">
                  <h3 className="font-bold text-lg">{f.name}</h3>
                  <p className="text-gray-500">{f.role}</p>
                  <div className="flex gap-4 mt-1 text-sm">
                     <span>{f.rate}</span>
                     <span className="text-yellow-500">★ {f.rating}</span>
                  </div>
               </div>
               <div className="flex flex-col gap-2">
                  <Link href={`/dashboard/client/freelancers/${f.id}`}>
                     <Button size="sm" variant="outline">View</Button>
                  </Link>
                  <Link href={`/dashboard/client/messages/${f.id}`}>
                     <Button size="sm">Message</Button>
                  </Link>
               </div>
            </Card>
         ))}
      </div>
    </div>
  );
}
