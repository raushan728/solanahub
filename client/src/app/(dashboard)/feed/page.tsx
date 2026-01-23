'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { HeartIcon, ChatBubbleLeftIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState('all');

  const posts = [
    {
      id: 1,
      author: 'Sarah K.',
      handle: '@sarahk_dev',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      content: 'Just launched my first project on SolanaHub! The process was incredibly smooth. 🚀 #Solana #Freelancing',
      likes: 24,
      comments: 5,
      time: '2h ago'
    },
    {
      id: 2,
      author: 'Alex D.',
      handle: '@alex_builds',
      avatar: 'https://i.pravatar.cc/150?u=alex',
      content: 'Looking for a Rust developer to help with a new DeFi protocol. DM if interested!',
      likes: 12,
      comments: 8,
      time: '4h ago'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
         <h1 className="text-2xl font-bold">Community Feed</h1>
         <Button>New Post</Button>
      </div>

      <div className="space-y-6">
         {posts.map(post => (
             <Card key={post.id} className="p-6">
                 <div className="flex gap-4">
                     <Avatar src={post.avatar} alt={post.author} />
                     <div className="flex-1">
                         <div className="flex justify-between items-start">
                             <div>
                                 <span className="font-bold mr-2">{post.author}</span>
                                 <span className="text-gray-500 text-sm">{post.handle} • {post.time}</span>
                             </div>
                         </div>
                         <p className="mt-2 text-gray-800 dark:text-gray-200 leading-relaxed">
                             {post.content}
                         </p>
                         
                         <div className="flex gap-6 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                             <button className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors">
                                 <HeartIcon className="w-5 h-5" />
                                 <span className="text-sm">{post.likes}</span>
                             </button>
                             <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                                 <ChatBubbleLeftIcon className="w-5 h-5" />
                                 <span className="text-sm">{post.comments}</span>
                             </button>
                             <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
                                 <ShareIcon className="w-5 h-5" />
                             </button>
                         </div>
                     </div>
                 </div>
             </Card>
         ))}
      </div>
    </div>
  );
}
