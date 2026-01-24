'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function FreelancerProjectsPage() {
  const projects = [
    { id: 1, title: 'NFT Marketplace Frontend', client: 'Web3 Ventures', status: 'In Progress', deadline: '3 days left', earnings: '$4,000' },
    { id: 2, title: 'Token Staking UI', client: 'DeFi Pro', status: 'In Review', deadline: 'Submitted', earnings: '$1,500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Projects</h1>
      </div>

      <div className="space-y-4">
          {projects.map((project, index) => (
             <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
             >
                 <Card padding="lg" className="flex items-center justify-between">
                     <div>
                         <h3 className="font-bold text-lg">{project.title}</h3>
                         <p className="text-sm text-gray-500">{project.client}</p>
                     </div>
                     <div className="flex items-center gap-6">
                         <div className="text-right">
                             <p className="font-medium">{project.earnings}</p>
                             <p className="text-xs text-gray-400">Total Value</p>
                         </div>
                         <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                             project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                         }`}>
                             {project.status}
                         </div>
                         <Button size="sm" variant="outline">View Workspace</Button>
                     </div>
                 </Card>
             </motion.div>
          ))}

          {projects.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                  <p>You have no active projects.</p>
                  <Button className="mt-4">Find Work</Button>
              </div>
          )}
      </div>
    </div>
  );
}
