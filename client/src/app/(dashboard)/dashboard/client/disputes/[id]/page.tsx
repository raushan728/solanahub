'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { ChatBubbleLeftRightIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

export default function DisputeDetails() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
       <div className="flex justify-between items-center">
          <div>
              <h1 className="text-2xl font-bold mb-2">Dispute #8492</h1>
              <div className="flex gap-2">
                 <Badge variant="error" size="lg">Open</Badge>
                 <span className="text-gray-500 self-center">Created Oct 28, 2024</span>
              </div>
          </div>
          <div className="text-right">
              <div className="text-sm text-gray-500">Disputed Amount</div>
              <div className="text-3xl font-bold">$3,500.00</div>
          </div>
       </div>

       <div className="grid md:grid-cols-2 gap-8">
           <Card title="Status Timeline" className="p-6">
              <h3 className="font-semibold mb-6">Resolution Process</h3>
              <div className="space-y-6">
                 {[
                    { title: 'Dispute Filed', date: 'Oct 28', active: true },
                    { title: 'Evidence Submission', date: 'Oct 29', active: true },
                    { title: 'Arbitration Review', date: 'Pending', active: false },
                    { title: 'Final Verdict', date: 'Pending', active: false },
                 ].map((step, i) => (
                    <div key={step.title} className="flex gap-4">
                       <div className="flex flex-col items-center">
                          <div className={`w-4 h-4 rounded-full border-2 z-10 ${step.active ? 'bg-primary-500 border-primary-500' : 'bg-white dark:bg-slate-800 border-gray-300'}`} />
                          {i !== 3 && <div className="h-full w-0.5 bg-gray-200 dark:bg-slate-800 -my-1" />}
                       </div>
                       <div className="pb-6">
                          <div className={`font-medium ${step.active ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{step.title}</div>
                          <div className="text-sm text-gray-500">{step.date}</div>
                       </div>
                    </div>
                 ))}
              </div>
           </Card>

           <Card className="p-6 space-y-6">
               <h3 className="font-semibold">Evidence & Chat</h3>
               
               <div className="bg-gray-50 dark:bg-slate-900 p-4 rounded-lg h-60 overflow-y-auto space-y-4">
                   <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">You</div>
                      <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm text-sm max-w-[80%]">
                         The freelancer missed the deadline by 2 weeks and stopped responding.
                      </div>
                   </div>
                   <div className="flex gap-3 flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-600">DM</div>
                      <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-lg shadow-sm text-sm max-w-[80%]">
                         I had a medical emergency. I can finish the work in 3 days.
                      </div>
                   </div>
               </div>

               <div className="flex gap-2">
                   <Button fullWidth variant="outline" icon={<DocumentTextIcon className="w-4 h-4"/>} iconPosition="left">Upload Evidence</Button>
                   <Button fullWidth icon={<ChatBubbleLeftRightIcon className="w-4 h-4"/>} iconPosition="left">Send Message</Button>
               </div>
           </Card>
       </div>
    </div>
  );
}
