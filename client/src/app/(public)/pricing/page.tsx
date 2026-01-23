'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { CheckIcon } from '@heroicons/react/24/solid';

export default function PricingPage() {
  const plans = [
    {
      name: 'Freelancer',
      price: '0.5%',
      period: 'per transaction',
      desc: 'Pay only when you earn. No monthly fees.',
      features: [
        'Unlimited Project Bids',
        'Secure Escrow Payments',
        'Instant Withdrawals',
        'Profile Verification',
        'Review System',
      ],
      cta: 'Start Earning',
      variant: 'outline' as const,
    },
    {
      name: 'Client',
      price: '0%',
      period: 'per transaction',
      desc: 'Post jobs and hire talent for free.',
      features: [
        'Unlimited Job Posts',
        'Access to Top Talent',
        'Milestone Payments',
        'Dispute Resolution',
        'Project Management Tools',
      ],
      cta: 'Post a Job',
      variant: 'primary' as const,
      popular: true,
    },
  ];

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-muted-foreground">
            We believe in fair fees. Keep more of what you earn.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className={`h-full relative ${plan.popular ? 'border-primary-500 ring-1 ring-primary-500' : ''}`}
                hover
                padding="lg"
              >
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-end mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2 mb-1">{plan.period}</span>
                </div>
                <p className="text-muted-foreground mb-8">{plan.desc}</p>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button fullWidth variant={plan.variant} size="lg">
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
