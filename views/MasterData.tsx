import React, { useState } from 'react';
import { POLLUTANTS, PAKISTAN_GEOGRAPHY, TAXONOMY, DEPARTMENTS } from '../constants';
import { Database, Search, MapPin, Wind, Layers, Building } from 'lucide-react';

export const MasterData = () => {
  const [tab, setTab] = useState<'POLLUTANTS' | 'GEOGRAPHY' | 'TAXONOMY' | 'DEPARTMENTS'>('POLLUTANTS');

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Master Registry</h1>
        <p className="text-slate-500 text-sm">Governance of national reporting standards.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
        {[
          { id: 'POLLUTANTS', label: 'Pollutants', icon: Wind },
          { id: 'GEOGRAPHY', label: 'Geography', icon: MapPin },
          { id: 'TAXONOMY', label: 'Taxonomy', icon: Layers },
          { id: 'DEPARTMENTS', label: 'Entities', icon: Building },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all whitespace-nowrap shadow-sm border ${tab === t.id ? 'bg-slate-900 text-white border-slate-900 scale-105 z-10' : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'}`}
          >
            <t.icon size={16}/> {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="font-bold text-slate-900 flex items-center gap-2"><Database size={18} className="text-emerald-500"/> Registry Explorer</h2>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
            <input type="text" placeholder="Search entries..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            {tab === 'POLLUTANTS' && (
              <>
                <thead className="bg-slate-50/50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Code</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Modality</th>
                    <th className="px-6 py-4 text-right">GWP (AR5)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {POLLUTANTS.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 font-mono font-black text-slate-900">{p.code}</td>
                      <td className="px-6 py-5 text-slate-600 font-medium">{p.name}</td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${p.isGHG ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                          {p.isGHG ? 'GHG' : 'AP'}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right font-black text-slate-900">{p.gwp}</td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}

            {tab === 'GEOGRAPHY' && (
              <>
                <thead className="bg-slate-50/50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4 text-center">Type</th>
                    <th className="px-6 py-4">Parent Province</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PAKISTAN_GEOGRAPHY.map(g => (
                    <tr key={g.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 text-slate-900 font-bold">{g.name}</td>
                      <td className="px-6 py-5 text-center"><span className="text-[10px] bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-black uppercase tracking-widest">{g.type}</span></td>
                      <td className="px-6 py-5 text-slate-400 font-medium">{g.parentId || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}

            {tab === 'TAXONOMY' && (
              <>
                <thead className="bg-slate-50/50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Code</th>
                    <th className="px-6 py-4">IPCC Section Name</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TAXONOMY.map(t => (
                    <tr key={t.code} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 font-mono font-black text-emerald-600">{t.code}</td>
                      <td className="px-6 py-5 text-slate-600 font-bold">{t.name}</td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}

            {tab === 'DEPARTMENTS' && (
              <>
                <thead className="bg-slate-50/50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Department Name</th>
                    <th className="px-6 py-4">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEPARTMENTS.map(d => (
                    <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 text-slate-900 font-bold">{d.name}</td>
                      <td className="px-6 py-5 text-slate-400 text-[10px] font-black uppercase tracking-widest">Reporting Entity</td>
                    </tr>
                  ))}
                </tbody>
              </>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};