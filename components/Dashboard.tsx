import React from 'react';
import { UserRole } from '../types';
import { Activity, Users, FileText, TrendingUp, AlertCircle, Share2, Clock } from 'lucide-react';

interface DashboardProps {
  role: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  
  const stats = [
    { label: 'Active Cases', value: '1,248', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-100' },
    { label: 'Integrative Success', value: '86%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-100' },
    { label: 'Researchers', value: '342', icon: Users, color: 'text-purple-500', bg: 'bg-purple-100' },
    { label: 'Data Points', value: '12M+', icon: FileText, color: 'text-orange-500', bg: 'bg-orange-100' },
  ];

  const activities = [
    { id: 1, code: 'AY', system: 'Ayurveda', title: 'New Case: Prameha (Diabetes)', desc: 'Mapped to WHO-TM-ICD-11', time: 'Just now', color: 'bg-emerald-100 text-emerald-700' },
    { id: 2, code: 'AL', system: 'Allopathy', title: 'Upload: Hypertension Protocol', desc: 'Standardized drug interactions', time: '12m ago', color: 'bg-blue-100 text-blue-700' },
    { id: 3, code: 'HO', system: 'Homeopathy', title: 'Mapped: Migraine Trigger', desc: 'Belladonna efficacy logged', time: '45m ago', color: 'bg-orange-100 text-orange-700' },
    { id: 4, code: 'UN', system: 'Unani', title: 'Case: Arthritis Management', desc: 'Regimental therapy data', time: '1h ago', color: 'bg-purple-100 text-purple-700' },
    { id: 5, code: 'SI', system: 'Siddha', title: 'Record: Varmam Therapy', desc: 'Neurological outcome tracked', time: '2h ago', color: 'bg-rose-100 text-rose-700' },
    { id: 6, code: 'AI', system: 'AI Engine', title: 'Pattern Detected', desc: 'Cross-system synergy found', time: '3h ago', color: 'bg-indigo-100 text-indigo-700' },
  ];

  return (
    <div className="p-8 animate-fade-in">
      <style>{`
        @keyframes scroll-vertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-marquee-vertical {
          animation: scroll-vertical 20s linear infinite;
        }
        .animate-marquee-vertical:hover {
          animation-play-state: paused;
        }
        /* Mask to fade top and bottom */
        .mask-gradient {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-main)]">
          Good Morning, {role === UserRole.DOCTOR ? 'Dr. Sharma' : role}
        </h1>
        <p className="text-[var(--text-muted)] mt-2">Here is your integrative health overview for today.</p>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-[var(--bg-secondary)] p-6 rounded-xl shadow-[var(--card-shadow)] border border-[var(--border-color)] hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--text-muted)] font-medium">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-[var(--text-main)] mt-1">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-full ${stat.bg}`}>
                  <Icon className={stat.color} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
           {/* Recent Activity Carousel */}
           <div className="bg-[var(--bg-secondary)] rounded-xl shadow-[var(--card-shadow)] border border-[var(--border-color)] p-6 h-[450px] flex flex-col">
              <div className="flex items-center justify-between mb-2 flex-shrink-0 z-10 bg-[var(--bg-secondary)] pb-2 border-b border-[var(--border-color)]">
                <h3 className="font-bold text-lg text-[var(--text-main)] flex items-center gap-2">
                  <Activity size={18} className="text-[var(--accent-primary)]" />
                  Live System Activity
                </h3>
                <div className="flex items-center gap-2">
                   <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">UPDATING</span>
                </div>
              </div>
              
              <div className="relative flex-1 overflow-hidden mask-gradient">
                <div className="animate-marquee-vertical space-y-4 pt-4">
                  {/* Original + Duplicate for seamless loop */}
                  {[...activities, ...activities].map((act, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-color)] mx-1 hover:bg-[var(--bg-secondary)] hover:shadow-sm transition-colors cursor-default">
                      <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs shadow-sm ${act.color}`}>
                        {act.code}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                           <h4 className="font-medium text-[var(--text-main)] truncate">{act.title}</h4>
                           <span className="flex items-center gap-1 text-[10px] text-[var(--text-muted)] whitespace-nowrap bg-[var(--bg-primary)] px-2 py-0.5 rounded-full">
                            <Clock size={10} /> {act.time}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-1 truncate">
                          {act.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
           </div>

           {/* AI Insight Box */}
           <div className="rounded-xl border border-[var(--accent-primary)] p-6 bg-opacity-10" style={{ backgroundColor: 'rgba(135, 206, 235, 0.1)' }}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-lg shadow-sm text-[var(--accent-deep)]">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-main)]">AI Discovery Alert</h3>
                  <p className="text-[var(--text-muted)] text-sm mt-2 leading-relaxed">
                    Pattern recognition indicates a 15% higher success rate in treating 
                    <strong> Post-Viral Fatigue</strong> when combining 
                    <em> Ashwagandha (Ayurveda)</em> with standard electrolyte therapy compared to standard care alone.
                    Recommended for review by Research Council.
                  </p>
                  <button className="mt-4 px-4 py-2 text-white text-sm font-medium rounded-lg transition-colors shadow-sm" style={{ backgroundColor: 'var(--accent-deep)' }}>
                    Analyze Dataset
                  </button>
                </div>
              </div>
           </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-[var(--bg-secondary)] rounded-xl shadow-[var(--card-shadow)] border border-[var(--border-color)] p-6">
            <h3 className="font-bold text-lg text-[var(--text-main)] mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {role === UserRole.DOCTOR && (
                <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg hover:bg-[var(--bg-tertiary)] border border-transparent hover:border-[var(--border-color)] transition-all text-[var(--text-main)]">
                  <div className="p-2 bg-emerald-100 text-emerald-600 rounded"><FileText size={18}/></div>
                  <span className="font-medium text-sm">Upload New Case</span>
                </button>
              )}
               <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg hover:bg-[var(--bg-tertiary)] border border-transparent hover:border-[var(--border-color)] transition-all text-[var(--text-main)]">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded"><Share2 size={18}/></div>
                  <span className="font-medium text-sm">Share De-identified Data</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 text-left rounded-lg hover:bg-[var(--bg-tertiary)] border border-transparent hover:border-[var(--border-color)] transition-all text-[var(--text-main)]">
                  <div className="p-2 bg-orange-100 text-orange-600 rounded"><AlertCircle size={18}/></div>
                  <span className="font-medium text-sm">Report Adverse Event</span>
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;