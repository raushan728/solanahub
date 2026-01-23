'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  HomeIcon,
  BriefcaseIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/react/24/outline';
import { useWallet } from '@solana/wallet-adapter-react';

export default function Sidebar() {
  const pathname = usePathname();
  const { publicKey } = useWallet();

  const clientLinks = [
    { name: 'Dashboard', href: '/dashboard/client', icon: HomeIcon },
    { name: 'My Projects', href: '/dashboard/client/projects', icon: BriefcaseIcon },
    { name: 'Freelnacers', href: '/dashboard/client/freelancers', icon: UserGroupIcon },
    { name: 'Payments', href: '/dashboard/client/payments', icon: CurrencyDollarIcon },
    { name: 'Messages', href: '/dashboard/client/messages', icon: ChatBubbleLeftRightIcon },
  ];

  const freelancerLinks = [
    { name: 'Overview', href: '/freelancer', icon: HomeIcon },
    { name: 'Find Work', href: '/freelancer/jobs', icon: BriefcaseIcon },
    { name: 'My Proposals', href: '/freelancer/proposals', icon: DocumentTextIcon },
    { name: 'Earnings', href: '/freelancer/earnings', icon: CurrencyDollarIcon },
    { name: 'Messages', href: '/freelancer/messages', icon: ChatBubbleLeftRightIcon },
  ];

  // Determine which links to show based on path
  // In a real app, this would be based on user role
  const isFreelancerRoute = pathname?.startsWith('/freelancer');
  const links = isFreelancerRoute ? freelancerLinks : clientLinks;

  return (
    <div className="hidden lg:flex w-64 flex-col fixed inset-y-0 pt-16 border-r border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="flex flex-col flex-grow overflow-y-auto px-4 py-8">
        <div className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all',
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                    : 'text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                <link.icon
                  className={cn(
                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                    isActive
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                  )}
                  aria-hidden="true"
                />
                {link.name}
              </Link>
            );
          })}
        </div>
        
        <div className="mt-auto space-y-1 border-t border-gray-200 dark:border-slate-800 pt-4">
           {/* Settings & Help */}
            <Link
                href={isFreelancerRoute ? '/freelancer/settings' : '/dashboard/client/settings'}
                className="group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white transition-all"
            >
                <Cog6ToothIcon className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                Settings
            </Link>
            <Link
                href="/support"
                className="group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white transition-all"
            >
                <QuestionMarkCircleIcon className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                Help & Support
            </Link>
        </div>
      </div>
    </div>
  );
}
