'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useProgram } from '@/hooks/useProgram';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { uploadToIPFS } from '@/lib/ipfs';
import { PublicKey } from '@solana/web3.js';
import * as anchor from '@coral-xyz/anchor';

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
  const { program } = useProgram();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 1,
    budget: 0,
    deadline: '',
    milestones: [{ title: '', amount: 0 }],
  });

  async function handleSubmit() {
    if (!program) {
        alert('Please connect your wallet first');
        return;
    }
    
    setLoading(true);
    try {
      const descriptionHash = await uploadToIPFS(formData.description);
      
      const [globalStatePDA] = PublicKey.findProgramAddressSync(
        [Buffer.from('global_state')],
        program.programId
      );
      
      const globalState = await program.account.globalState.fetch(globalStatePDA);
      const projectId = globalState.totalProjects.toNumber() + 1;
      
      const [projectPDA] = PublicKey.findProgramAddressSync(
        [Buffer.from('project'), new anchor.BN(projectId).toArrayLike(Buffer, 'le', 8)],
        program.programId
      );
      
      const tx = await program.methods
        .createProject(
          formData.title,
          Array.from(Buffer.from(descriptionHash)),
          new anchor.BN(formData.budget * 1e6),
          formData.milestones.length,
          new anchor.BN(new Date(formData.deadline).getTime() / 1000),
          formData.category
        )
        .accounts({
          project: projectPDA,
          globalState: globalStatePDA,
          client: program.provider.publicKey,
          systemProgram: anchor.web3.SystemProgram.programId,
        })
        .rpc();
      
      console.log('Project created:', tx);
      router.push(`/dashboard/client/projects`);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Create New Project</h1>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${index <= currentStep 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }
                `}>
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 ${index < currentStep ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            {steps.map((step, index) => (
              <div key={step} className={`text-xs text-center flex-1 ${index === currentStep ? 'font-bold text-primary-600' : 'text-gray-500'}`}>
                {step}
              </div>
            ))}
          </div>
        </div>

        <Card padding="lg">
          {/* Step 1: Project Details */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <Input
                label="Project Title"
                placeholder="e.g., Build a DeFi Landing Page"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
              />

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-slate-900 dark:border-gray-700 focus:outline-none"
                  placeholder="Describe your project requirements, goals, and deliverables..."
                />
              </div>

              <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Category</label>
                  <select 
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-slate-900 dark:border-gray-700 focus:outline-none"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: parseInt(e.target.value)})}
                  >
                      <option value={1}>Web Development</option>
                      <option value={2}>Smart Contracts</option>
                      <option value={3}>Design</option>
                      <option value={4}>Marketing</option>
                  </select>
              </div>
            </div>
          )}

          {/* Step 2: Budget & Timeline */}
          {currentStep === 1 && (
              <div className="space-y-6">
                  <Input
                    label="Budget (USDC)"
                    type="number"
                    placeholder="1000"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) })}
                    fullWidth
                  />
                  <Input
                    label="Deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    fullWidth
                  />
              </div>
          )}

          {/* Step 3: Milestones - Placeholder */}
          {currentStep === 2 && (
              <div className="space-y-4">
                  <p className="text-sm text-gray-500">Define milestones for payouts.</p>
                  <div className="p-4 border border-dashed rounded-lg text-center text-gray-400">
                      Milestone editor coming soon
                  </div>
              </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 3 && (
              <div className="space-y-4">
                  <h3 className="text-lg font-bold">Review Project</h3>
                  <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-lg space-y-2 text-sm">
                      <p><span className="font-semibold">Title:</span> {formData.title}</p>
                      <p><span className="font-semibold">Budget:</span> ${formData.budget}</p>
                      <p><span className="font-semibold">Deadline:</span> {formData.deadline}</p>
                  </div>
              </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t dark:border-gray-700">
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
              <Button onClick={handleSubmit} loading={loading}>
                Create Project
              </Button>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
