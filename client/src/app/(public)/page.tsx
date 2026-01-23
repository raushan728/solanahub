'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { ArrowRightIcon, SparklesIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function LandingPage() {
  const features = [
    { icon: ShieldCheckIcon, title: 'Trustless Escrow', desc: 'Smart contracts hold funds securely' },
    { icon: BoltIcon, title: 'Instant Payments', desc: 'Released in 400ms on Solana' },
    { icon: SparklesIcon, title: '0.5% Fee', desc: '40x cheaper than competitors' },
  ];

  const stats = [
    { value: '$2.5M', label: 'Total Value Locked' },
    { value: '1,200+', label: 'Projects Completed' },
    { value: '850+', label: 'Active Freelancers' },
    { value: '98%', label: 'Success Rate' },
  ];

  return (
    <div className="relative overflow-hidden pt-16">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20"
          >
            <SparklesIcon className="w-4 h-4 mr-2" />
            Built on Solana Blockchain
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
          >
            Freelancing, but
            <br />
            <span className="text-gradient">Decentralized</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Trustless escrow, instant payments, and 0.5% fees. 
            The future of work is on Solana.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/auth/signup">
              <Button size="lg" glow icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
                Get Started Free
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button size="lg" variant="outline">
                How It Works
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 pt-12 border-t border-border"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 rounded-3xl mb-24">
        <ScrollReveal>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Why Choose SolanaHub?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="h-full"
                >
                  <Card 
                    className="h-full flex flex-col items-center text-center border-border/50 bg-card/50 backdrop-blur-sm"
                    tilt={true}
                    glow={true}
                    padding="lg"
                  >
                    <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6 transition-transform duration-300 hover:scale-110">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>
      </section>
    </div>
  );
}
