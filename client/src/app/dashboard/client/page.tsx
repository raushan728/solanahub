'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { 
  CurrencyDollarIcon, 
  BriefcaseIcon, 
  ClockIcon, 
  CheckCircleIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

export default function ClientDashboard() {
  const stats = [
    { label: 'Total Spend', value: '$12,450', change: '+12%', icon: CurrencyDollarIcon },
    { label: 'Active Projects', value: '3', change: '0', icon: BriefcaseIcon },
    { label: 'In Review', value: '2', change: '+1', icon: ClockIcon },
    { label: 'Completed', value: '14', change: '+2', icon: CheckCircleIcon },
  ];

  const recentProjects = [
    { id: 1, title: 'DeFi Dashboard UI Design', freelancer: 'Alex D.', status: 'In Progress', progress: 65, dueDate: '2 days left' },
    { id: 2, title: 'Solana Smart Contract Audit', freelancer: 'Sarah K.', status: 'In Review', progress: 90, dueDate: '1 day left' },
    { id: 3, title: 'Marketing Landing Page', freelancer: 'Mike R.', status: 'Pending', progress: 0, dueDate: '5 days left' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back, John</p>
        </div>
        <Link href="/dashboard/client/projects/new">
          <Button>
            <PlusIcon className="w-5 h-5 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card padding="sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400">
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.change.startsWith('+') 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {stat.label}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-lg font-bold text-gray-900 dark:text-white">Active Projects</h3>
             <Link href="/dashboard/client/projects" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
               View all
             </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
              <thead className="uppercase tracking-wider border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50 text-gray-500">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Project</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Freelancer</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Status</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Progress</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Due</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {recentProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {project.title}
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                      {project.freelancer}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        project.status === 'In Progress' 
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                          : project.status === 'In Review'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 w-48">
                      <div className="flex items-center">
                        <span className="mr-2 text-xs text-gray-500">{project.progress}%</span>
                        <div className="relative w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                           <div 
                             className="absolute top-0 left-0 h-full bg-primary-600 rounded-full" 
                             style={{ width: `${project.progress}%` }}
                           />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                      {project.dueDate}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button size="sm" variant="ghost">Manage</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
