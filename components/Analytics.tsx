import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Jan', Allopathy: 400, Ayurveda: 240, Homeopathy: 240 },
  { name: 'Feb', Allopathy: 300, Ayurveda: 139, Homeopathy: 221 },
  { name: 'Mar', Allopathy: 200, Ayurveda: 980, Homeopathy: 229 },
  { name: 'Apr', Allopathy: 278, Ayurveda: 390, Homeopathy: 200 },
  { name: 'May', Allopathy: 189, Ayurveda: 480, Homeopathy: 218 },
  { name: 'Jun', Allopathy: 239, Ayurveda: 380, Homeopathy: 250 },
  { name: 'Jul', Allopathy: 349, Ayurveda: 430, Homeopathy: 210 },
];

const outcomeData = [
  { name: 'Diabetes', Cured: 10, Managed: 80, Failed: 10 },
  { name: 'Hypertension', Cured: 5, Managed: 90, Failed: 5 },
  { name: 'Migraine', Cured: 40, Managed: 50, Failed: 10 },
  { name: 'Arthritis', Cured: 20, Managed: 70, Failed: 10 },
];

const Analytics: React.FC = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Research Analytics</h1>
        <p className="text-slate-500 mt-2">Cross-system efficacy tracking and trend analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Patient Inflow by System</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Line type="monotone" dataKey="Allopathy" stroke="#3b82f6" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="Ayurveda" stroke="#10b981" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="Homeopathy" stroke="#f59e0b" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Treatment Outcomes (Integrative)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={outcomeData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Bar dataKey="Cured" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
                <Bar dataKey="Managed" stackId="a" fill="#3b82f6" />
                <Bar dataKey="Failed" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
