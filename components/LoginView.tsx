import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { storageService } from '../services/storageService';
import { User, UserType } from '../types';
import { LogIn, User as UserIcon } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToSignup: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onNavigateToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulate network delay for effect
    setTimeout(() => {
      const user = storageService.login(email, password);
      if (user) {
        onLoginSuccess(user);
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 600);
  };

  const handleGuestLogin = () => {
    const guestUser: User = {
      name: 'Guest User',
      email: 'guest@example.com',
      type: UserType.Guest
    };
    onLoginSuccess(guestUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100">
        <div className="text-center space-y-2">
           <div className="mx-auto h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center mb-4 overflow-hidden">
             <img src="https://picsum.photos/150/150" alt="Logo" className="h-full w-full object-cover" />
           </div>
          <h1 className="text-3xl font-bold text-blue-600">Maanka Jobs</h1>
          <p className="text-gray-500">Welcome back! Please login to continue.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

          <Button type="submit" className="w-full" isLoading={loading}>
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="space-y-3">
          <Button variant="success" className="w-full" onClick={onNavigateToSignup}>
            Create Account
          </Button>
          <Button variant="outline" className="w-full" onClick={handleGuestLogin}>
            <UserIcon className="w-4 h-4 mr-2" />
            Continue as Guest
          </Button>
        </div>
      </div>
    </div>
  );
};