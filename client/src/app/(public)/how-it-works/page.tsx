'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HowItWorksPage() {
  const steps = [
    {
      title: 'Create an Account',
      desc: 'Connect your Solana wallet and set up your profile in seconds.',
      num: '01'
    },
    {
      title: 'Find or Post Work',
      desc: 'Clients post jobs, freelancers submit proposals. Match made in heaven.',
      num: '02'
    },
    {
      title: 'Smart Escrow',
      desc: 'Client deposits funds into a smart contract. Trustless and secure.',
      num: '03'
    },
    {
      title: 'Work & Review',
      desc: 'Freelancer completes work. Client reviews and approves.',
      num: '04'
    },
    {
      title: 'Instant Pay',
      desc: 'Smart contract handles payment instantly. No waiting period.',
      num: '05'
    }
  ];

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">How SolanaHub Works</h1>
            <p className="text-xl text-muted-foreground">
                A simple, secure workflow powered by the blockchain.
            </p>
            </div>
        </ScrollReveal>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/0 via-primary-500/20 to-primary-500/0 transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <ScrollReveal key={step.num} direction={index % 2 === 0 ? 'left' : 'right'}>
                <div className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1 w-full md:w-auto">
                        <Card className="p-8 h-full relative overflow-hidden group">
                            <div className="absolute -right-4 -top-4 text-9xl font-bold text-gray-50 dark:text-white/5 z-0 group-hover:scale-110 transition-transform duration-500">
                                {step.num}
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                <p className="text-muted-foreground text-lg">{step.desc}</p>
                            </div>
                        </Card>
                    </div>
                    
                    <div className="w-12 h-12 rounded-full bg-primary-600 border-4 border-white dark:border-slate-900 z-10 flex items-center justify-center text-white font-bold shrink-0 shadow-lg shadow-primary-500/30">
                        {step.num}
                    </div>

                    <div className="flex-1 hidden md:block" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
