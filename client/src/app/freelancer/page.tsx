'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { 
  CurrencyDollarIcon, 
  BriefcaseIcon, 
  StarIcon, 
  CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function FreelancerDashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$8,250', change: '+15%', icon: CurrencyDollarIcon },
    { label: 'Active Jobs', value: '2', change: '0', icon: BriefcaseIcon },
    { label: 'Success Score', value: '98%', change: '+2%', icon: StarIcon },
    { label: 'Completed', value: '12', change: '+1', icon: CheckCircleIcon },
  ];

  const activeJobs = [
    { id: 1, title: 'NFT Marketplace Frontend', client: 'Web3 Ventures', budget: '$4,000', deadline: '3 days left', progress: 75 },
    { id: 2, title: 'Token Staking UI', client: 'DeFi Pro', budget: '$1,500', deadline: '1 week left', progress: 30 },
  ];

  const recommendedJobs = [
    { id: 101, title: 'Rust Smart Contract Dev', budget: '$5,000', type: 'Fixed Price', posted: '2h ago' },
    { id: 102, title: 'React/Next.js Expert', budget: '$60/hr', type: 'Hourly', posted: '5h ago' },
    { id: 103, title: 'Solana Wallet Integration', budget: '$2,000', type: 'Fixed Price', posted: '1d ago' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Freelancer Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back, Sarah</p>
        </div>
        <Link href="/freelancer/profile/edit">
          <Button variant="outline">Edit Profile</Button>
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

      <div className="grid lg:grid-cols-2 gap-8">
          {/* Active Jobs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">Active Jobs</h3>
                 <Link href="/freelancer/projects" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                   View all
                 </Link>
              </div>
              
              <div className="space-y-4">
                {activeJobs.map((job) => (
                  <div key={job.id} className="p-4 border rounded-lg border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/50">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{job.title}</h4>
                            <p className="text-xs text-gray-500">{job.client}</p>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{job.budget}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-3">
                        <span className="text-orange-500 font-medium">{job.deadline}</span>
                        <span className="text-gray-500">{job.progress}% Complete</span>
                    </div>
                    <div className="mt-2 text-right">
                        <Button size="sm" variant="outline">Update</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Recommended Jobs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recommended for you</h3>
                 <Link href="/freelancer/jobs" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                   Browse all
                 </Link>
              </div>
              
              <div className="space-y-4">
                {recommendedJobs.map((job) => (
                  <div key={job.id} className="p-4 border rounded-lg border-gray-100 dark:border-slate-800 hover:border-primary-500 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-sm text-primary-600 dark:text-primary-400">{job.title}</h4>
                        <span className="text-sm font-bold">{job.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                        <span className="px-2 py-0.5 bg-gray-100 dark:bg-slate-800 rounded">{job.type}</span>
                        <span>•</span>
                        <span>{job.posted}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
      </div>
    </div>
  );
}
