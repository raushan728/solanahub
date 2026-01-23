'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">SolanaHub</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              We are building the future of work on Solana. Decentralized, trustless, and efficient.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <ScrollReveal direction="left">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-xl blur-xl" />
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                    alt="Team working" 
                    className="relative rounded-xl shadow-2xl border border-white/10"
                  />
                </div>
             </ScrollReveal>
             
             <ScrollReveal direction="right" delay={0.2}>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  Traditional freelancing platforms charge high fees (up to 20%), have slow withdrawal times, and lack transparency.
                </p>
                <p className="text-muted-foreground mb-6 text-lg">
                  SolanaHub solves this by using smart contracts for trustless escrow, Solana blockchain for instant payments, and a DAO structure for governance.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="p-4 bg-primary-50 dark:bg-primary-900/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-1">0.5%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Platform Fee</div>
                  </div>
                  <div className="p-4 bg-accent-50 dark:bg-accent-900/10 rounded-lg">
                    <div className="text-2xl font-bold text-accent-600 dark:text-accent-400 mb-1">Instant</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Settlement</div>
                  </div>
                </div>
             </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
