'use client';

import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { EnvelopeIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
             <Card className="p-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-lg">
                      <EnvelopeIcon className="w-6 h-6" />
                   </div>
                   <div>
                      <h3 className="text-lg font-semibold">Email Us</h3>
                      <p className="text-muted-foreground">support@solanahub.com</p>
                   </div>
                </div>
                <p className="text-sm text-muted-foreground">We usually respond within 24 hours.</p>
             </Card>

             <Card className="p-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="p-3 bg-accent-100 dark:bg-accent-900/30 text-accent-600 rounded-lg">
                      <ChatBubbleLeftRightIcon className="w-6 h-6" />
                   </div>
                   <div>
                      <h3 className="text-lg font-semibold">Join Community</h3>
                      <p className="text-muted-foreground">Discord & Twitter</p>
                   </div>
                </div>
                <p className="text-sm text-muted-foreground">Chat with us and other users directly.</p>
             </Card>
          </div>

          <Card className="p-8">
             <form className="space-y-6">
                <Input label="Name" placeholder="Your name" fullWidth />
                <Input label="Email" type="email" placeholder="you@example.com" fullWidth />
                <div>
                   <label className="block text-sm font-medium mb-1.5 dark:text-gray-300">Message</label>
                   <textarea 
                      className="w-full rounded-lg border border-gray-300 dark:border-slate-700 p-3 bg-transparent h-32"
                      placeholder="How can we help?"
                   />
                </div>
                <Button fullWidth size="lg">Send Message</Button>
             </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
