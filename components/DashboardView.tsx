import React, { useState } from 'react';
import { User, UserType } from '../types';
import { Button } from './Button';
import { JobBoard } from './JobBoard';
import { JobPoster } from './JobPoster';
import { LogOut, LayoutDashboard, Briefcase, PlusCircle, Shield } from 'lucide-react';

interface DashboardViewProps {
  user: User;
  onLogout: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'jobs' | 'post' | 'admin'>('jobs');

  // Determine default view based on user type
  React.useEffect(() => {
    if (user.type === UserType.Employer) {
      setActiveTab('post');
    } else if (user.type === UserType.JobSeeker || user.type === UserType.Guest) {
      setActiveTab('jobs');
    }
  }, [user.type]);

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return <JobBoard />;
      case 'post':
        return <JobPoster user={user} onPostSuccess={() => alert('Job Posted Successfully!')} />;
      case 'admin':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center">
            <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
            <p className="text-gray-500 mt-2">Manage users and content here (Under Construction).</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center mr-3 text-white font-bold text-lg">M</div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">Maanka<span className="text-blue-600">Jobs</span></span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex flex-col items-end mr-4">
                <span className="text-sm font-medium text-gray-900">{user.name}</span>
                <span className="text-xs text-gray-500 capitalize">{user.type}</span>
              </div>
              <Button variant="ghost" onClick={onLogout} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 space-y-2 sticky top-24">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">Menu</h3>
              
              {(user.type === UserType.JobSeeker || user.type === UserType.Guest || user.type === UserType.Admin) && (
                <button
                  onClick={() => setActiveTab('jobs')}
                  className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'jobs' 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Briefcase className="w-5 h-5 mr-3" />
                  Find Jobs (Shaqadoon)
                </button>
              )}

              {(user.type === UserType.Employer || user.type === UserType.Admin) && (
                <button
                  onClick={() => setActiveTab('post')}
                  className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'post' 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <PlusCircle className="w-5 h-5 mr-3" />
                  Post Job (Shaqaale)
                </button>
              )}

              {user.type === UserType.Admin && (
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'admin' 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Shield className="w-5 h-5 mr-3" />
                  Admin Panel
                </button>
              )}
            </div>
            
            <div className="mt-6 bg-blue-600 rounded-xl p-6 text-white text-center">
                <p className="font-bold mb-2">Need Help?</p>
                <p className="text-sm text-blue-100 mb-4">Contact Maanka support for assistance.</p>
                <button className="bg-white text-blue-600 text-sm font-bold py-2 px-4 rounded-lg w-full">Support</button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};