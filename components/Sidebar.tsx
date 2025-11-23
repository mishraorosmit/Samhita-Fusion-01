import React from 'react';
import { LayoutDashboard, Upload, Network, BarChart2, UserCircle, LogOut, Search, Building2 } from 'lucide-react';
import { UserRole } from '../types';
import ThemeSwitch from './ThemeSwitch';

interface SidebarProps {
  role: UserRole;
  currentView: string;
  setView: (view: string) => void;
  onLogout: () => void;
  onOpenCommand: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, currentView, setView, onLogout, onOpenCommand, isDarkMode, toggleTheme }) => {
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.DOCTOR, UserRole.RESEARCHER] },
    { id: 'clinics', label: 'Clinics', icon: Building2, roles: [UserRole.ADMIN] },
    { id: 'upload', label: 'Case Upload', icon: Upload, roles: [UserRole.DOCTOR] },
    { id: 'knowledge-graph', label: 'Knowledge Graph', icon: Network, roles: [UserRole.RESEARCHER, UserRole.DOCTOR, UserRole.ADMIN] },
    { id: 'analytics', label: 'Research Analytics', icon: BarChart2, roles: [UserRole.RESEARCHER, UserRole.ADMIN] },
    { id: 'profile', label: 'Patient Profile', icon: UserCircle, roles: [UserRole.PATIENT, UserRole.DOCTOR] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="h-screen w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] text-[var(--text-main)] flex flex-col shadow-xl z-20">
      <div className="p-6 border-b border-[var(--border-color)]">
        <h1 className="text-xl font-bold text-[var(--accent-deep)]">
          Samhita Fusion
        </h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Integrative Health Data</p>
      </div>

      <div className="p-4">
        <button 
          onClick={onOpenCommand}
          className="w-full bg-[var(--bg-tertiary)] hover:bg-[var(--accent-primary)] hover:text-white text-[var(--text-muted)] py-2 px-3 rounded-md flex items-center justify-between transition-colors border border-[var(--border-color)] text-sm mb-4"
        >
          <span className="flex items-center gap-2"><Search size={14} /> Search...</span>
          <kbd className="bg-[var(--bg-primary)] px-1.5 py-0.5 rounded text-xs border border-[var(--border-color)]">⌘K</kbd>
        </button>

        <nav className="space-y-1">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-md transition-all ${
                  isActive 
                    ? 'bg-[var(--accent-primary)] text-white shadow-lg' 
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-main)]'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-[var(--border-color)]">
        <div className="flex items-center justify-between mb-4">
           <span className="text-xs font-bold text-[var(--text-muted)]">THEME</span>
           <ThemeSwitch isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center font-bold text-white text-xs">
            {role[0]}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{role}</p>
            <p className="text-xs text-emerald-500">Online</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-2 text-[var(--text-muted)] hover:text-red-400 text-sm transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;