'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { StarIcon, MapPinIcon } from '@heroicons/react/24/solid';

export default function FreelancersPage() {
  const freelancers = [
    { id: 1, name: 'Sarah Key', role: 'Smart Contract Developer', rate: '$85/hr', rating: 5.0, skills: ['Rust', 'Solana', 'Anchor'] },
    { id: 2, name: 'Mike Ross', role: 'Frontend Engineer', rate: '$60/hr', rating: 4.8, skills: ['React', 'Next.js', 'Tailwind'] },
    { id: 3, name: 'Jessica Pearson', role: 'UI/UX Designer', rate: '$75/hr', rating: 4.9, skills: ['Figma', 'Prototyping'] },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Find Talent</h1>
        <Button>Post a Job</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {freelancers.map((freelancer, index) => (
            <motion.div
                key={freelancer.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
            >
                <Card padding="lg" hover className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-slate-700" />
                            <div>
                                <h3 className="font-bold">{freelancer.name}</h3>
                                <p className="text-sm text-gray-500">{freelancer.role}</p>
                            </div>
                        </div>
                        <div className="flex items-center text-yellow-500 text-sm font-bold">
                            <StarIcon className="w-4 h-4 mr-1" />
                            {freelancer.rating}
                        </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                        {freelancer.skills.map(skill => (
                            <span key={skill} className="px-2 py-1 bg-gray-100 dark:bg-slate-800 text-xs rounded-md text-gray-600 dark:text-gray-300">
                                {skill}
                            </span>
                        ))}
                    </div>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="font-bold text-lg">{freelancer.rate}</span>
                        <Button size="sm" variant="outline">View Profile</Button>
                    </div>
                </Card>
            </motion.div>
        ))}
      </div>
    </div>
  );
}
