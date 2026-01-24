'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Button from '@/components/ui/Button';

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  // In a real app, fetch post data based on slug
  const post = {
    title: 'The Future of Work is on Solana',
    date: 'Oct 28, 2024',
    author: 'Team SolanaHub',
    content: `
      <p>The freelance economy is broken. High fees, delayed payments, and lack of transparency have plagued the industry for decades. Blockchain technology, specifically Solana, offers a solution.</p>
      
      <h2>Why Solana?</h2>
      <p>Solana's high throughput and low transaction costs make it the perfect foundation for a global freelance marketplace. Unlike Ethereum, where gas fees can eat into earnings, Solana transactions cost fractions of a cent.</p>
      
      <h2>Trustless Escrow</h2>
      <p>By using smart contracts, we can remove the need for a trusted third party. Funds are locked in a program and only released when predefined conditions are met. This protects both the client and the freelancer.</p>
      
      <h2>Instant Payments</h2>
      <p>Traditional platforms can take days or even weeks to process payments. On SolanaHub, payments are settled instantly in USDC once the work is approved.</p>
    `
  };

  return (
    <div className="bg-background min-h-screen py-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
        
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
        </div>

        <div className="prose dark:prose-invert prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        <div className="mt-16 pt-8 border-t border-border">
           <h3 className="text-2xl font-bold mb-4">Ready to join the future?</h3>
           <div className="flex gap-4">
              <Link href="/auth/signup">
                 <Button size="lg">Get Started</Button>
              </Link>
           </div>
        </div>
      </article>
    </div>
  );
}
