'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function FreelancerJobs() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
       <div>
         <h1 className="text-3xl font-bold mb-6">Find Work</h1>
         <div className="flex gap-4">
            <div className="flex-1">
                <Input 
                    icon={<MagnifyingGlassIcon className="w-5 h-5" />} 
                    placeholder="Search for jobs..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    fullWidth
                />
            </div>
            <Button variant="outline">Filters</Button>
         </div>
       </div>

       <div className="grid gap-4">
          <p className="text-center text-gray-500 py-12">Job listings will appear here.</p>
       </div>
    </div>
  );
}
