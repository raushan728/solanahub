'use client';

import Card from '@/components/ui/Card';
import { ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
       <h1 className="text-3xl font-bold">Analytics</h1>
       
       <div className="grid md:grid-cols-2 gap-6">
           <Card className="p-6">
              <h3 className="font-semibold mb-4 text-gray-500">Total Spend</h3>
              <div className="text-4xl font-bold mb-2">$12,450.00</div>
              <div className="flex items-center text-green-500 text-sm font-medium">
                 <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                 +12% from last month
              </div>
           </Card>
           
           <Card className="p-6">
              <h3 className="font-semibold mb-4 text-gray-500">Projects Completed</h3>
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="flex items-center text-green-500 text-sm font-medium">
                 <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                 +2 from last month
              </div>
           </Card>
       </div>
       
       <Card className="p-8 text-center text-gray-500 h-64 flex items-center justify-center">
           Detailed charts and graphs component...
       </Card>
    </div>
  );
}
