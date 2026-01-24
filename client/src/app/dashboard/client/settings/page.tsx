'use client';

import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { useTheme } from '@/lib/theme-provider';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      <Card padding="lg">
          <h2 className="text-lg font-bold mb-4">Profile Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
              <Input label="Display Name" defaultValue="John Doe" fullWidth />
              <Input label="Email" defaultValue="john@example.com" fullWidth />
              <div className="md:col-span-2">
                  <Input label="Bio" defaultValue="Product Manager looking for great talent." fullWidth />
              </div>
          </div>
          <div className="mt-6 flex justify-end">
              <Button>Save Changes</Button>
          </div>
      </Card>

      <Card padding="lg">
          <h2 className="text-lg font-bold mb-4">Appearance</h2>
          <div className="flex items-center gap-4">
              <Button 
                variant={theme === 'light' ? 'primary' : 'outline'} 
                onClick={() => setTheme('light')}
              >
                  Light Mode
              </Button>
              <Button 
                variant={theme === 'dark' ? 'primary' : 'outline'} 
                onClick={() => setTheme('dark')}
              >
                  Dark Mode
              </Button>
              <Button 
                variant={theme === 'system' ? 'primary' : 'outline'} 
                onClick={() => setTheme('system')}
              >
                  System
              </Button>
          </div>
      </Card>

      <Card padding="lg">
          <h2 className="text-lg font-bold mb-4">Notifications</h2>
          <div className="space-y-4">
              <div className="flex items-center justify-between">
                  <span>Email Notifications</span>
                  <div className="w-10 h-6 bg-primary-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
              </div>
              <div className="flex items-center justify-between">
                  <span>New Message Alerts</span>
                  <div className="w-10 h-6 bg-primary-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
              </div>
          </div>
      </Card>
    </div>
  );
}
