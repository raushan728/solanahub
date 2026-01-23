'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function EditPortfolio() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Edit Portfolio</h1>
        <Button>Save Changes</Button>
      </div>

      <Card className="p-8">
         <h2 className="text-xl font-bold mb-6">Basic Information</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input label="Display Name" defaultValue="Alex Developer" fullWidth />
             <Input label="Title" defaultValue="Senior Frontend Engineer" fullWidth />
             <div className="md:col-span-2">
                 <label className="block text-sm font-medium mb-1.5">Bio</label>
                 <textarea 
                    className="w-full rounded-lg border border-gray-300 dark:border-slate-700 p-3 bg-transparent"
                    rows={4}
                    defaultValue="Passionate developer with 5 years of experience in React and Solana..."
                 />
             </div>
         </div>
      </Card>

      <Card className="p-8">
         <div className="flex justify-between items-center mb-6">
             <h2 className="text-xl font-bold">Portfolio Items</h2>
             <Button size="sm" variant="outline">Add Item</Button>
         </div>
         
         <div className="space-y-4">
             <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4 flex justify-between items-center">
                 <div className="flex items-center gap-4">
                     <div className="w-16 h-12 bg-slate-100 dark:bg-slate-800 rounded"></div>
                     <div>
                         <div className="font-semibold">DeFi Lending Protocol</div>
                         <div className="text-sm text-gray-500">Frontend Architecture</div>
                     </div>
                 </div>
                 <div className="flex gap-2">
                     <Button size="sm" variant="ghost">Edit</Button>
                     <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600">Delete</Button>
                 </div>
             </div>
             {/* More items... */}
         </div>
      </Card>
      
      <Card className="p-8">
         <h2 className="text-xl font-bold mb-6">Skills</h2>
         <div className="flex flex-wrap gap-2">
             {['React', 'Next.js', 'TypeScript', 'Solana', 'Rust', 'Tailwind CSS'].map(skill => (
                 <div key={skill} className="px-3 py-1 bg-gray-100 dark:bg-slate-800 rounded-full text-sm flex items-center gap-2">
                     {skill}
                     <button className="text-gray-400 hover:text-gray-600">×</button>
                 </div>
             ))}
             <button className="px-3 py-1 border border-dashed border-gray-300 text-gray-500 rounded-full text-sm hover:bg-gray-50 dark:hover:bg-slate-800">
                 + Add Skill
             </button>
         </div>
      </Card>
    </div>
  );
}
