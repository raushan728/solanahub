'use client';

import Card from '@/components/ui/Card';
import { TrophyIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/solid';

export default function LeaderboardPage() {
  const voters = [
    { rank: 1, wallet: '8xJ2...9kL1', votingPower: '1,250,000', proposals: 12, votes: 45 },
    { rank: 2, wallet: '4mP5...3nB2', votingPower: '850,000', proposals: 5, votes: 42 },
    { rank: 3, wallet: '9qR7...1vC4', votingPower: '720,000', proposals: 8, votes: 38 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
         <h1 className="text-3xl font-bold mb-4">Governance Leaderboard</h1>
         <p className="text-gray-500">Top contributors shaping the future of SolanaHub.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         <div className="md:col-span-1 pt-8 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                 <TrophyIcon className="w-12 h-12 text-gray-300" />
             </div>
             <Card className="p-6 text-center border-t-4 border-t-gray-300 relative z-10">
                 <div className="font-bold text-4xl mb-2 text-gray-400">#2</div>
                 <div className="font-medium text-lg mb-1">4mP5...3nB2</div>
                 <div className="text-sm text-gray-500">850k Voting Power</div>
             </Card>
         </div>
         
         <div className="md:col-span-1 relative -mt-4">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                 <TrophyIcon className="w-12 h-12 text-yellow-400" />
             </div>
             <Card className="p-6 text-center border-t-4 border-t-yellow-400 shadow-xl relative z-10 bg-gradient-to-b from-yellow-50/50 to-white dark:from-yellow-900/10 dark:to-slate-900">
                 <div className="font-bold text-5xl mb-2 text-yellow-500">#1</div>
                 <div className="font-medium text-lg mb-1">8xJ2...9kL1</div>
                 <div className="text-sm text-gray-500">1.25M Voting Power</div>
             </Card>
         </div>
         
         <div className="md:col-span-1 pt-8 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                 <TrophyIcon className="w-12 h-12 text-orange-400" />
             </div>
             <Card className="p-6 text-center border-t-4 border-t-orange-400 relative z-10">
                 <div className="font-bold text-4xl mb-2 text-orange-500">#3</div>
                 <div className="font-medium text-lg mb-1">9qR7...1vC4</div>
                 <div className="text-sm text-gray-500">720k Voting Power</div>
             </Card>
         </div>
      </div>

      <Card className="overflow-hidden">
         <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 dark:bg-slate-800">
               <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500 border-b dark:border-slate-700">Rank</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 border-b dark:border-slate-700">Member</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 border-b dark:border-slate-700">Voting Power</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 border-b dark:border-slate-700">Proposals</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 border-b dark:border-slate-700 text-right">Participation</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
               {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                     <td className="px-6 py-4 font-medium">#{i + 1}</td>
                     <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
                        <span className="font-mono text-sm">8xJ2...9kL1</span>
                     </td>
                     <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{(1250000 - i * 50000).toLocaleString()} HUB</td>
                     <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{Math.max(0, 12 - i)}</td>
                     <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center text-green-500 font-medium">
                           <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                           Top 5%
                        </span>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </Card>
    </div>
  );
}
