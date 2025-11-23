
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CaseUpload from './components/CaseUpload';
import KnowledgeGraph from './components/KnowledgeGraph';
import Analytics from './components/Analytics';
import PatientProfile from './components/PatientProfile';
import CommandPalette from './components/CommandPalette';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import Loader from './components/Loader';
import AdminClinics from './components/AdminClinics';
import BackToTopButton from './components/BackToTopButton';
import { UserRole } from './types';

const App: React.FC = () => {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole | null>(null);
  const [currentView, setCurrentView] = useState('landing'); // Default to landing
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Theme Effect
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Keyboard shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (currentUserRole) {
          setIsCommandOpen(prev => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentUserRole]);

  const handleLogin = (role: UserRole) => {
    setIsLoading(true);
    
    // Simulate loading delay for the transition
    setTimeout(() => {
      setCurrentUserRole(role);
      // Set default view based on role
      if (role === UserRole.DOCTOR) setCurrentView('dashboard');
      else if (role === UserRole.RESEARCHER) setCurrentView('knowledge-graph');
      else if (role === UserRole.ADMIN) setCurrentView('dashboard');
      else if (role === UserRole.PATIENT) setCurrentView('profile');
      else setCurrentView('dashboard');
      
      setIsLoading(false);
    }, 2500); // 2.5s delay to show off the loader
  };

  const handleLogout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentUserRole(null);
      setCurrentView('landing');
      setIsLoading(false);
    }, 1000);
  };

  // Route Handler
  const renderContent = () => {
    // If loading, show loader above everything else, or exclusive
    if (isLoading) {
       return <Loader />;
    }

    if (currentView === 'landing') {
      return <LandingPage onNavigate={(page) => setCurrentView(page)} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
    }

    if (currentView === 'about') {
      return <AboutPage onBack={() => setCurrentView('landing')} />;
    }

    if (currentView === 'contact') {
      return <ContactPage onBack={() => setCurrentView('landing')} />;
    }
    
    if (currentView === 'login') {
      return <Login onLogin={handleLogin} />;
    }

    // Authenticated Routes
    if (!currentUserRole) {
      return <Login onLogin={handleLogin} />; // Fallback
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard role={currentUserRole} />;
      case 'clinics':
        return <AdminClinics />;
      case 'upload':
        return <CaseUpload />;
      case 'knowledge-graph':
        return <KnowledgeGraph />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <PatientProfile />;
      default:
        return <Dashboard role={currentUserRole} />;
    }
  };

  // Layout Wrapper
  if (isLoading || currentView === 'landing' || currentView === 'login' || currentView === 'about' || currentView === 'contact') {
    return (
      <div id="main-scroll-container" className="font-sans h-screen overflow-y-auto transition-colors duration-300 bg-[var(--bg-primary)] text-[var(--text-main)]">
        {renderContent()}
        <BackToTopButton />
      </div>
    );
  }

  return (
    <div className="flex h-screen font-sans transition-colors duration-300 bg-[var(--bg-primary)] text-[var(--text-main)]">
      <Sidebar 
        role={currentUserRole!} 
        currentView={currentView} 
        setView={setCurrentView}
        onLogout={handleLogout}
        onOpenCommand={() => setIsCommandOpen(true)}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
      
      <main id="main-scroll-container" className="flex-1 overflow-y-auto relative">
        {renderContent()}
        <BackToTopButton />
      </main>

      <CommandPalette 
        isOpen={isCommandOpen} 
        onClose={() => setIsCommandOpen(false)} 
        navigate={setCurrentView}
      />
    </div>
  );
};

export default App;