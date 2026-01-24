'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AvailabilityPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <h1 className="text-3xl font-bold">Availability</h1>
       
       <Card className="p-8 space-y-8">
           <div>
              <h3 className="font-semibold mb-4">Current Status</h3>
              <div className="flex gap-4">
                 <Button variant="primary">Available for Work</Button>
                 <Button variant="outline">Busy / Not Looking</Button>
              </div>
              <p className="mt-2 text-sm text-gray-500">You are currently listed as <span className="font-bold text-green-500">Available</span></p>
           </div>
           
           <div>
              <h3 className="font-semibold mb-4">Hours per Week</h3>
              <select className="w-full rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-transparent">
                 <option>More than 30 hrs/week</option>
                 <option>Less than 30 hrs/week</option>
                 <option>As needed - Open to offers</option>
              </select>
           </div>
           
           <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
               <Button fullWidth>Save Changes</Button>
           </div>
       </Card>
    </div>
  );
}
