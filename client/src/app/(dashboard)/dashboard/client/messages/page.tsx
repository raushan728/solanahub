'use client';

import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Link from 'next/link';

export default function MessagesPage() {
  const threads = [
    { id: 1, user: 'Alex D.', lastMessage: 'Sure, I can have that done by Friday.', time: '10m ago', unread: 2, avatar: 'https://i.pravatar.cc/150?u=alex' },
    { id: 2, user: 'Sarah K.', lastMessage: 'Please check the latest commit.', time: '1h ago', unread: 0, avatar: 'https://i.pravatar.cc/150?u=sarah' },
  ];

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
       <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">Messages</h1>
       </div>
       
       <Card className="flex-1 overflow-hidden flex flex-col">
          <div className="overflow-y-auto flex-1 divide-y divide-gray-100 dark:divide-slate-800">
             {threads.map(thread => (
                <Link key={thread.id} href={`/dashboard/client/messages/${thread.id}`} className="block hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                   <div className="p-4 flex gap-4 items-center">
                      <div className="relative">
                         <Avatar src={thread.avatar} />
                         {thread.unread > 0 && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-800" />}
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-semibold truncate">{thread.user}</h3>
                            <span className="text-xs text-gray-500">{thread.time}</span>
                         </div>
                         <p className={`text-sm truncate ${thread.unread > 0 ? 'font-medium text-gray-900 dark:text-white' : 'text-gray-500'}`}>
                            {thread.lastMessage}
                         </p>
                      </div>
                   </div>
                </Link>
             ))}
          </div>
       </Card>
    </div>
  );
}
