'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { PlusIcon, CurrencyDollarIcon, BriefcaseIcon, ClockIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function ClientDashboard() {
  const stats = [
    { label: 'Active Projects', value: '3', icon: BriefcaseIcon, change: '+1' },
    { label: 'Total Spent', value: '$12,450', icon: CurrencyDollarIcon, change: '+$2,450' },
    { label: 'In Escrow', value: '$4,200', icon: ClockIcon, change: '-$800' },
  ];

  const recentProjects = [
    { id: 1, title: 'DeFi Dashboard UI Design', status: 'In Progress', budget: '$2,500', freelancer: 'Alex D.' },
    { id: 2, title: 'Solana Smart Contract Audit', status: 'Review', budget: '$1,800', freelancer: 'Sarah K.' },
    { id: 3, title: 'Marketing Landing Page', status: 'Posted', budget: '$800', freelancer: '-' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400">Welcome back, here's what's happening.</p>
        </div>
        <Link href="/dashboard/client/projects/new">
            <Button icon={<PlusIcon className="w-5 h-5" />} iconPosition="left">
                Post a Job
            </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="flex items-center p-6">
              <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 mr-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <div className="flex items-end gap-2">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
                    <span className="text-xs text-green-500 mb-1">{stat.change}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card title="Recent Projects">
        <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Projects</h3>
            <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                <tr className="border-b border-gray-100 dark:border-slate-800 text-sm text-gray-500">
                    <th className="pb-3 font-medium">Project Name</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Budget</th>
                    <th className="pb-3 font-medium">Freelancer</th>
                    <th className="pb-3 font-medium">Action</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {recentProjects.map((project) => (
                    <tr key={project.id} className="group">
                    <td className="py-4 font-medium text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                        {project.title}
                    </td>
                    <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            project.status === 'In Progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            project.status === 'Review' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                            'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                            {project.status}
                        </span>
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-300">{project.budget}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-300">{project.freelancer}</td>
                    <td className="py-4">
                        <Button variant="ghost" size="sm">View</Button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
      </Card>
    </div>
  );
}
