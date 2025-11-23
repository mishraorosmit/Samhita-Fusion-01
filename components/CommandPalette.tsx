import React, { useState, useEffect, useRef } from 'react';
import { Search, Activity, FilePlus, Users, X, LayoutDashboard, BookOpen } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (view: string) => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, navigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Enhanced suggestions based on prompt
  const suggestions = [
    { label: 'New Case: Diabetes', action: 'upload', icon: FilePlus, category: 'Action' },
    { label: 'Go to Diabetes Graph', action: 'knowledge-graph', icon: Activity, category: 'Navigation' },
    { label: 'Search Research: Diabetes', action: 'analytics', icon: Search, category: 'Research' },
    { label: 'Patient Profile: Rajesh Kumar', action: 'profile', icon: Users, category: 'Patient' },
    { label: 'Open Dashboard', action: 'dashboard', icon: LayoutDashboard, category: 'Navigation' },
    { label: 'Research Analytics', action: 'analytics', icon: BookOpen, category: 'View' },
  ];

  // Simple fuzzy matching
  const filtered = suggestions.filter(s => s.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-slate-900/60 backdrop-blur-sm transition-all" onClick={onClose}>
      <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
        <div className="relative border-b border-slate-100">
          <Search className="absolute left-4 top-4 text-slate-400" size={20} />
          <input
            ref={inputRef}
            type="text"
            className="w-full pl-12 pr-12 py-4 text-lg text-slate-800 placeholder-slate-400 outline-none bg-transparent"
            placeholder="Type 'Diab...' or command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
             <X size={20} />
          </button>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {query && (
            <div className="px-4 py-2 text-xs font-semibold text-emerald-600 bg-emerald-50 border-b border-emerald-100">
              Did you mean?
            </div>
          )}
          
          {filtered.length > 0 ? (
            <div className="p-2">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      navigate(item.action);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-slate-50 group transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-100 text-slate-500 rounded group-hover:bg-white group-hover:shadow-sm transition-all">
                        <Icon size={18} />
                      </div>
                      <span className="text-slate-700 font-medium group-hover:text-emerald-700">{item.label}</span>
                    </div>
                    <span className="text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">{item.category}</span>
                  </button>
                );
              })}
            </div>
          ) : (
             <div className="p-8 text-center text-slate-500">
               No exact matches for "{query}". Try "Diabetes".
             </div>
          )}
        </div>
        
        <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span><span className="font-bold">ProTip:</span> Search integrates across all systems</span>
          <div className="flex gap-2">
             <kbd className="bg-white border border-slate-200 rounded px-1">esc</kbd> to close
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;