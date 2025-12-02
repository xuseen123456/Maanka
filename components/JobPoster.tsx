import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { storageService } from '../services/storageService';
import { User, Job } from '../types';
import { geminiService } from '../services/geminiService';
import { Sparkles, Send } from 'lucide-react';

interface JobPosterProps {
  user: User;
  onPostSuccess: () => void;
}

export const JobPoster: React.FC<JobPosterProps> = ({ user, onPostSuccess }) => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('Hargeisa');
  const [salary, setSalary] = useState('');
  const [contactPhone, setContactPhone] = useState('771909054');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  const handleGenerateAI = async () => {
    if (!title || !company) {
      alert("Please enter a job title and company name first.");
      return;
    }
    setIsGenerating(true);
    const generated = await geminiService.generateJobDescription(title, skills || 'General requirements', company);
    setDescription(generated);
    setIsGenerating(false);
  };

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPosting(true);
    
    // Simulate network delay
    setTimeout(() => {
        const newJob: Job = {
        id: Date.now().toString(),
        title,
        company,
        location,
        salary,
        contactPhone,
        description,
        postedBy: user.email,
        postedAt: Date.now()
        };

        storageService.addJob(newJob);
        setIsPosting(false);
        onPostSuccess();
    }, 800);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="bg-blue-100 p-2 rounded-lg mr-3 text-blue-600">
           <Send className="w-5 h-5" />
        </span>
        Post a New Job
      </h2>

      <form onSubmit={handlePostJob} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="Job Title"
            placeholder="e.g. Senior Accountant"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input 
            label="Company Name"
            placeholder="e.g. Somtel"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <Input 
                label="Location"
                placeholder="City, Country"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
            />
            <Input 
                label="Salary"
                placeholder="e.g. $500 - $800"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
            />
            <Input 
                label="Contact Phone"
                placeholder="e.g. 771909054"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                required
            />
        </div>
        
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            <h3 className="text-sm font-semibold text-indigo-900 mb-2 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-indigo-600" />
                AI Description Assistant
            </h3>
            <p className="text-xs text-indigo-700 mb-3">
                Enter some key skills below and let Gemini draft a professional description for you.
            </p>
            <div className="flex gap-2">
                <Input 
                    placeholder="Keywords: React, TypeScript, Team Lead..." 
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    className="mb-0"
                />
                <Button 
                    type="button" 
                    onClick={handleGenerateAI} 
                    isLoading={isGenerating}
                    variant="primary"
                    className="whitespace-nowrap bg-indigo-600 hover:bg-indigo-700"
                >
                    Generate with AI
                </Button>
            </div>
        </div>

        <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
            <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none h-40 resize-none"
                placeholder="Job details will appear here..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />
        </div>

        <div className="pt-4">
            <Button type="submit" className="w-full" isLoading={isPosting} variant="success">
                Post Job
            </Button>
        </div>
      </form>
    </div>
  );
};