import React from 'react';
import { QrCode, FileText, Calendar, Shield } from 'lucide-react';

const PatientProfile: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Col: ID Card */}
        <div className="md:w-1/3">
           <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
             <div className="bg-gradient-to-r from-emerald-500 to-teal-600 h-32 relative">
               <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                 <img src="https://picsum.photos/id/64/150/150" alt="Patient" className="w-24 h-24 rounded-full border-4 border-white shadow-md" />
               </div>
             </div>
             <div className="pt-14 pb-8 px-6 text-center">
               <h2 className="text-xl font-bold text-slate-900">Rajesh Kumar</h2>
               <p className="text-slate-500 text-sm">UHID: SF-2024-8839</p>
               
               <div className="mt-6 flex justify-center">
                 <div className="p-4 bg-white border-2 border-dashed border-slate-300 rounded-lg">
                   <QrCode size={120} className="text-slate-800" />
                   <p className="text-xs text-slate-400 mt-2">Scan for instant history</p>
                 </div>
               </div>
               
               <div className="mt-6 flex items-center justify-center gap-2 text-xs text-emerald-600 bg-emerald-50 py-2 rounded-full">
                 <Shield size={14} />
                 <span>Consent Active: Research Sharing</span>
               </div>
             </div>
           </div>
        </div>

        {/* Right Col: Timeline */}
        <div className="md:w-2/3">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Integrative Health Timeline</h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              
              {/* Item 1 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-[.is-active]:bg-emerald-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                   <FileText size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-700">Annual Checkup (Allopathy)</span>
                    <time className="font-mono text-xs text-slate-400">Oct 2023</time>
                  </div>
                  <p className="text-slate-500 text-sm">Diagnosed with Pre-diabetes. Prescribed lifestyle changes.</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-[.is-active]:bg-emerald-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                   <Calendar size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-700">Ayurvedic Consultation</span>
                    <time className="font-mono text-xs text-slate-400">Nov 2023</time>
                  </div>
                  <p className="text-slate-500 text-sm">Started Nisha Amalaki regimen. Mapped to WHO-TM code.</p>
                </div>
              </div>

               {/* Item 3 */}
               <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-emerald-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                   <Shield size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-emerald-50 p-4 rounded-xl border border-emerald-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-emerald-800">Current Status</span>
                    <time className="font-mono text-xs text-emerald-600">Today</time>
                  </div>
                  <p className="text-emerald-700 text-sm font-medium">Outcome: Stable. Blood sugar levels normalized. Integrative approach successful.</p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PatientProfile;
