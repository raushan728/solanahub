'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Link from 'next/link';

export default function BlogPage() {
  const posts = [
    {
      slug: 'future-of-work-solana',
      title: 'The Future of Work is on Solana',
      excerpt: 'How blockchain technology is revolutionizing the freelance economy by removing middlemen and reducing fees.',
      date: 'Oct 28, 2024',
      author: 'Team SolanaHub',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80'
    },
    {
      slug: 'smart-contracts-escrow',
      title: 'Understanding Trustless Escrow',
      excerpt: 'Why smart contracts are safer than traditional escrow services for both clients and freelancers.',
      date: 'Oct 15, 2024',
      author: 'Alex Dev',
      image: 'https://images.unsplash.com/photo-1639322537228-ad7127ef652e?auto=format&fit=crop&w=800&q=80'
    },
    {
      slug: 'getting-paid-in-usdc',
      title: 'Guide to Getting Paid in USDC',
      excerpt: 'Everything you need to know about receiving stablecoin payments and off-ramping to your local currency.',
      date: 'Sep 30, 2024',
      author: 'Sarah Finance',
      image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Latest Updates</h1>
          <p className="text-xl text-muted-foreground">
            News, guides, and insights from the SolanaHub team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <Card hover className="h-full overflow-hidden p-0 group">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {post.date} • {post.author}
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
