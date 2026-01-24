'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { UserCircleIcon, BellIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <h1 className="text-3xl font-bold">Settings</h1>

       <div className="flex gap-2 border-b border-gray-200 dark:border-slate-800 pb-1 overflow-x-auto">
          {['Profile', 'Notifications', 'Security', 'Billing'].map(tab => (
             <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${
                   activeTab === tab.toLowerCase() 
                   ? 'text-primary-600 border-b-2 border-primary-600' 
                   : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
             >
                {tab}
             </button>
          ))}
       </div>

       <Card className="p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
             <UserCircleIcon className="w-6 h-6" />
             Profile Information
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
             <Input label="Full Name" defaultValue="Client User" fullWidth />
             <Input label="Email" defaultValue="client@example.com" fullWidth />
             <Input label="Company Name" defaultValue="Tech Corp Inc." fullWidth />
             <Input label="Website" defaultValue="https://techcorp.com" fullWidth />
          </div>
          
          <div className="mt-8 flex justify-end">
             <Button>Save Changes</Button>
          </div>
       </Card>

       <Card className="p-8">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
             <BellIcon className="w-6 h-6" />
             Notifications
          </h2>
          
          <div className="space-y-4">
             {['Email me when a project is completed', 'Email me when I receive a message', 'Email me about platform updates'].map(setting => (
                <div key={setting} className="flex items-center justify-between">
                   <span className="text-gray-700 dark:text-gray-300">{setting}</span>
                   <input type="checkbox" defaultChecked className="toggle-checkbox" />
                </div>
             ))}
          </div>
       </Card>
    </div>
  );
}
