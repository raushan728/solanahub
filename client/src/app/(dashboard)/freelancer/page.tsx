'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { CurrencyDollarIcon, StarIcon, BriefcaseIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function FreelancerDashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$8,450', icon: CurrencyDollarIcon },
    { label: 'Success Score', value: '100%', icon: StarIcon },
    { label: 'Completed Jobs', value: '12', icon: BriefcaseIcon },
  ];

  const jobs = [
    { id: 1, title: 'React Frontend Developer Needed', budget: '$2,000', posted: '2h ago', tags: ['React', 'Next.js'] },
    { id: 2, title: 'Solana Smart Contract Integration', budget: '$3,500', posted: '5h ago', tags: ['Rust', 'Solana', 'Anchor'] },
    { id: 3, title: 'UI/UX Designer for DeFi App', budget: '$1,500', posted: '1d ago', tags: ['Figma', 'UI Design'] },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Freelancer Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400">Ready to work? Here are some jobs for you.</p>
        </div>
        <Link href="/freelancer/portfolio/edit">
            <Button variant="outline">Edit Portfolio</Button>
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
              <div className="p-3 rounded-lg bg-accent-100 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 mr-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recommended Jobs</h2>
            <Link href="/freelancer/jobs" className="text-primary-600 hover:text-primary-500 font-medium">
                View All
            </Link>
        </div>
        
        <div className="grid gap-4">
            {jobs.map((job) => (
                <Card key={job.id} hover className="p-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-semibold mb-1 group-hover:text-primary-600 transition-colors">
                                {job.title}
                            </h3>
                            <div className="flex gap-2 mb-3">
                                {job.tags.map(tag => (
                                    <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-slate-800 rounded-full text-gray-600 dark:text-gray-400">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm text-gray-500">{job.posted}</p>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-lg">{job.budget}</div>
                            <Button size="sm" className="mt-2">Apply Now</Button>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
