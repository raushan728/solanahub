'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

const steps = [
  'Project Details',
  'Budget & Timeline',
  'Milestones',
  'Review & Submit'
];

export default function CreateProject() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'web-dev',
    budget: '',
    deadline: '',
  });

  async function handleSubmit() {
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
        setLoading(false);
        router.push('/dashboard/client/projects');
    }, 1500);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Create New Project</h1>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 dark:bg-slate-800 -z-10" />
            
            {steps.map((step, index) => (
              <div key={step} className="flex flex-col items-center bg-gray-50 dark:bg-slate-950 px-2">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300
                  ${index <= currentStep 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                  }
                `}>
                  {index + 1}
                </div>
                <span className={`text-xs mt-2 font-medium ${index <= currentStep ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}`}>
                    {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Card className="p-8">
          {/* Step Content */}
          {currentStep === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <Input
                label="Project Title"
                placeholder="e.g., Build a responsive landing page"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm"
                  placeholder="Describe your project requirements in detail..."
                />
              </div>
            </motion.div>
          )}
          
          {currentStep === 1 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <Input
                    label="Budget (USDC)"
                    type="number"
                    placeholder="1000"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    fullWidth
                />
                <Input
                    label="Deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    fullWidth
                />
             </motion.div>
          )}

          {currentStep === 2 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 text-gray-500">
                <p>Milestone configuration steps would go here.</p>
             </motion.div>
          )}
          
          {currentStep === 3 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h3 className="text-lg font-semibold">Review Project</h3>
                <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg space-y-2">
                    <p><span className="font-medium">Title:</span> {formData.title}</p>
                    <p><span className="font-medium">Budget:</span> ${formData.budget}</p>
                    <p><span className="font-medium">Deadline:</span> {formData.deadline}</p>
                </div>
             </motion.div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-slate-800">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button onClick={() => setCurrentStep(currentStep + 1)}>
                Next Step
              </Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading} glow>
                Create Project
              </Button>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
