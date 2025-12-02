import React, { useState, useEffect } from 'react';
import { LoginView } from './components/LoginView';
import { SignupView } from './components/SignupView';
import { DashboardView } from './components/DashboardView';
import { User, View } from './types';
import { storageService } from './services/storageService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Login);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = storageService.getCurrentUser();
    if (storedUser) {
      setCurrentUser(storedUser);
      setCurrentView(View.Dashboard);
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentView(View.Dashboard);
  };

  const handleLogout = () => {
    storageService.logout();
    setCurrentUser(null);
    setCurrentView(View.Login);
  };

  if (loading) {
    return <div className="h-screen w-screen flex items-center justify-center text-blue-600">Loading...</div>;
  }

  return (
    <>
      {currentView === View.Login && (
        <LoginView 
          onLoginSuccess={handleLoginSuccess}
          onNavigateToSignup={() => setCurrentView(View.Signup)}
        />
      )}
      
      {currentView === View.Signup && (
        <SignupView 
          onNavigateToLogin={() => setCurrentView(View.Login)}
        />
      )}
      
      {currentView === View.Dashboard && currentUser && (
        <DashboardView 
          user={currentUser}
          onLogout={handleLogout}
        />
      )}
    </>
  );
};

export default App;