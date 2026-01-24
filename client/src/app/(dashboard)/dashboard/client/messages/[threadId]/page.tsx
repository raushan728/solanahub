'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { PaperAirplaneIcon, PaperClipIcon } from '@heroicons/react/24/outline';

export default function MessageThreadPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'them', content: 'Hi, checking in on the project.', time: '10:00 AM' },
    { id: 2, sender: 'me', content: 'Hey! Making good progress. Will share an update shortly.', time: '10:05 AM' },
  ]);
  const [input, setInput] = useState('');

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
       <Card className="flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
             <div className="flex items-center gap-3">
                <Avatar fallback="AD" />
                <div>
                   <h3 className="font-bold">Alex D.</h3>
                   <div className="text-xs text-green-500 flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      Online
                   </div>
                </div>
             </div>
             <Button variant="ghost" size="sm">View Contract</Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[70%] rounded-2xl p-3 text-sm ${
                      msg.sender === 'me' 
                         ? 'bg-primary-600 text-white rounded-br-none' 
                         : 'bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-gray-100 rounded-bl-none'
                   }`}>
                      <p>{msg.content}</p>
                      <span className={`text-[10px] mt-1 block text-right ${msg.sender === 'me' ? 'text-primary-100' : 'text-gray-400'}`}>
                         {msg.time}
                      </span>
                   </div>
                </div>
             ))}
          </div>

          <div className="p-4 border-t border-gray-100 dark:border-slate-800 flex gap-2">
             <Button variant="ghost" className="px-2"><PaperClipIcon className="w-5 h-5" /></Button>
             <div className="flex-1">
                <Input 
                   placeholder="Type a message..." 
                   fullWidth 
                   value={input}
                   onChange={e => setInput(e.target.value)}
                   className="!rounded-full"
                />
             </div>
             <Button className="px-3 rounded-full"><PaperAirplaneIcon className="w-5 h-5" /></Button>
          </div>
       </Card>
    </div>
  );
}
