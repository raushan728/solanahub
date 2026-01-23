'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { 
  ShieldCheckIcon, 
  BoltIcon, 
  CurrencyDollarIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

export default function FeaturesPage() {
  const features = [
    {
      icon: ShieldCheckIcon,
      title: 'Smart Escrow',
      desc: 'Funds are held in a smart contract and only released when you approve the work.',
    },
    {
      icon: BoltIcon,
      title: 'Solana Speed',
      desc: 'Transactions settle in milliseconds, not days. Get paid instantly.',
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Low Fees',
      desc: 'Only 0.5% platform fee. Save up to 20% compared to Upwork or Fiverr.',
    },
    {
      icon: UserGroupIcon,
      title: 'Decentralized Identity',
      desc: 'Your reputation travels with you. Own your profile and reviews on-chain.',
    },
    {
      icon: DocumentTextIcon,
      title: 'Milestone Payments',
      desc: 'Break large projects into manageable milestones with automatic payouts.',
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Dispute Resolution',
      desc: 'Community-governed dispute resolution ensures fair outcomes for everyone.',
    },
  ];

  return (
    <div className="bg-background min-h-screen py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features for Modern Work</h1>
            <p className="text-xl text-muted-foreground">
              Built from the ground up to solve the biggest pain points in freelancing.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <Card className="h-full" hover padding="lg">
                <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
