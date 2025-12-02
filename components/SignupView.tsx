import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { storageService } from '../services/storageService';
import { User, UserType } from '../types';
import { ArrowLeft, UserPlus } from 'lucide-react';

interface SignupViewProps {
  onNavigateToLogin: () => void;
}

export const SignupView: React.FC<SignupViewProps> = ({ onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    type: UserType.JobSeeker
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const success = storageService.addUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      type: formData.type
    });

    if (success) {
      setSuccess('Account created successfully!');
      setTimeout(onNavigateToLogin, 1500);
    } else {
      setError('An account with this email already exists.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100">
        <button 
          onClick={onNavigateToLogin}
          className="text-gray-500 hover:text-gray-700 flex items-center text-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Login
        </button>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-2">Join Maanka Jobs today</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <Input 
            name="name"
            placeholder="Full Name" 
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input 
            name="email"
            type="email" 
            placeholder="Email Address" 
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input 
            name="password"
            type="password" 
            placeholder="Password" 
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">I am a...</label>
            <div className="relative">
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value={UserType.JobSeeker}>Job Seeker (Shaqadoon)</option>
                <option value={UserType.Employer}>Employer (Shaqaale)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}
          {success && <div className="text-green-600 text-sm text-center bg-green-50 p-2 rounded">{success}</div>}

          <Button type="submit" className="w-full" variant="success">
            <UserPlus className="w-4 h-4 mr-2" />
            Sign Up
          </Button>
        </form>
      </div>
    </div>
  );
};