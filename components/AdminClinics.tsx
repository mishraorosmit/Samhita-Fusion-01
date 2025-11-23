
import React from 'react';
import { MOCK_CLINICS } from '../constants';
import { Star, MapPin, TrendingUp, Users, Edit, Trash2, Plus, ShieldCheck } from 'lucide-react';

const AdminClinics: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-main)]">Clinic Management</h1>
          <p className="text-[var(--text-muted)] mt-2">Monitor registration, performance, and AI-driven insights.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white rounded-lg hover:bg-opacity-90 transition-all shadow-md">
          <Plus size={18} />
          Add New Clinic
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {MOCK_CLINICS.map((clinic) => (
          <div key={clinic.id} className="bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)] shadow-[var(--card-shadow)] overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="flex flex-col md:flex-row h-full">
              {/* Image Section */}
              <div className="md:w-2/5 relative overflow-hidden h-48 md:h-auto">
                <img 
                  src={clinic.image} 
                  alt={clinic.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  {clinic.rating}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-[var(--text-main)]">{clinic.name}</h3>
                    <ShieldCheck size={18} className="text-emerald-500" title="Verified" />
                  </div>
                  <p className="text-sm text-[var(--text-muted)] font-medium mb-1">{clinic.doctorName}</p>
                  <p className="text-xs text-[var(--accent-primary)] mb-3 uppercase tracking-wide font-bold">{clinic.specialty}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-4">
                    <MapPin size={16} />
                    {clinic.location}
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border-color)]">
                       <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mb-1">
                         <TrendingUp size={12} /> Success Rate
                       </p>
                       <p className="text-lg font-bold text-emerald-600">{clinic.successRate}%</p>
                    </div>
                    <div className="bg-[var(--bg-tertiary)] p-3 rounded-lg border border-[var(--border-color)]">
                       <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mb-1">
                         <Users size={12} /> Patients
                       </p>
                       <p className="text-lg font-bold text-blue-600">{clinic.patientCount}</p>
                    </div>
                  </div>

                  {/* AI Insight - Hover Effect Added */}
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-lg border border-indigo-100 dark:border-indigo-700 text-xs text-indigo-800 dark:text-indigo-200 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500 cursor-default relative overflow-hidden">
                    <strong className="block mb-1 text-indigo-900 dark:text-indigo-100 flex items-center gap-1">
                       ✨ AI Analysis:
                    </strong> 
                    {clinic.aiInsight}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button className="flex-1 py-2 text-sm font-medium border border-[var(--border-color)] rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-main)] flex items-center justify-center gap-2 transition-colors">
                      <Edit size={14} /> Modify
                    </button>
                    <button className="p-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminClinics;
