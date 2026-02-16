import React from 'react';
import { useAppState } from '../state/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, Legend } from 'recharts';
import { TrendingUp, AlertCircle, FileCheck, Package, MapPin } from 'lucide-react';

export const Dashboard = () => {
  const { datasets, runs } = useAppState();

  const sectorData = [
    { name: 'Energy', value: 4520, previous: 4300 },
    { name: 'Transport', value: 3850, previous: 3600 },
    { name: 'Agri', value: 2980, previous: 3100 },
    { name: 'Industrial', value: 1420, previous: 1380 },
    { name: 'Waste', value: 950, previous: 900 },
  ];

  const trendData = [
    { year: '18', emissions: 410 },
    { year: '19', emissions: 425 },
    { year: '20', emissions: 405 },
    { year: '21', emissions: 435 },
    { year: '22', emissions: 455 },
    { year: '23', emissions: 468 },
  ];

  const pendingDatasets = datasets.filter(d => d.status === 'SUBMITTED' || d.status === 'ISSUE_RAISED').length;
  const approvedDatasets = datasets.filter(d => d.status === 'APPROVED' || d.status === 'LOCKED').length;
  const officialRuns = runs.filter(r => r.status === 'FROZEN' || r.status === 'PUBLISHED').length;

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">National Inventory Status</h1>
          <p className="text-slate-500 text-sm">Official data summary for the Government of Pakistan.</p>
        </div>
        <div className="inline-flex items-center gap-2 self-start text-[10px] font-black text-slate-400 bg-white px-4 py-2 rounded-full border border-slate-100 uppercase tracking-[0.2em] shadow-sm">
          <MapPin size={12} className="text-emerald-500" /> All Regions Active
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform"><AlertCircle size={20}/></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issues</span>
          </div>
          <h3 className="text-3xl font-black text-slate-900">{pendingDatasets}</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Pending/Issues raised</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform"><FileCheck size={20}/></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verify</span>
          </div>
          <h3 className="text-3xl font-black text-slate-900">{Math.round((approvedDatasets / (datasets.length || 1)) * 100)}%</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Approved datasets</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl group-hover:scale-110 transition-transform"><TrendingUp size={20}/></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</span>
          </div>
          <h3 className="text-3xl font-black text-slate-900">455.2</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Mt CO2e (2022 Total)</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-110 transition-transform"><Package size={20}/></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Freeze</span>
          </div>
          <h3 className="text-3xl font-black text-slate-900">{officialRuns}</h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">Immutable snapshots</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold mb-6 text-slate-900 flex items-center gap-2">
            <div className="w-2 h-6 bg-emerald-500 rounded-full" />
            Sectoral Comparison
          </h2>
          <div className="h-[280px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} 
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '11px', fontWeight: 'bold'}} />
                <Bar name="2023 Est" dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} barSize={window.innerWidth < 768 ? 20 : 40} />
                <Bar name="2022" dataKey="previous" fill="#e2e8f0" radius={[8, 8, 0, 0]} barSize={window.innerWidth < 768 ? 20 : 40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
          <h2 className="text-lg font-bold mb-1 text-slate-900">Emission Trend</h2>
          <p className="text-[10px] text-slate-400 mb-6 uppercase font-black tracking-widest">Million Tonnes CO2e</p>
          <div className="flex-1 h-[250px] lg:h-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorEm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} 
                />
                <Area type="monotone" dataKey="emissions" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorEm)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-50">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Projected 2024</span>
              <span className="font-black text-slate-900">475.5 Mt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};