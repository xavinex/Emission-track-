
import React, { useState } from 'react';
import { useAppState } from '../state/store';
import { RunStatus, InventoryRun } from '../types';
import { Play, Package, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import { calculateEmissions, performKCA } from '../services/calcEngine';

export const InventoryRuns = () => {
  const { runs, setRuns, datasets, emissionFactors } = useAppState();
  const [isRunning, setIsRunning] = useState(false);

  const createRun = () => {
    setIsRunning(true);
    
    // Simulation: Calculate based on approved datasets
    setTimeout(() => {
      // Dummy activity data mapping for simulation
      const approvedDatasets = datasets.filter(d => d.status === 'APPROVED');
      const mockActivity = [
        { id: '1', requestId: 'req-1', districtId: 'lhr', taxonomyCode: '3A1', pollutantId: 'ch4', value: 12000, unit: 'heads', uncertaintyPercent: 10, year: 2023 },
        { id: '2', requestId: 'req-1', districtId: 'khi', taxonomyCode: '1A3b', pollutantId: 'co2', value: 500000, unit: 'liters', uncertaintyPercent: 5, year: 2023 },
      ];

      const results = calculateEmissions(mockActivity, emissionFactors);
      const kca = performKCA(results);

      const newRun: InventoryRun = {
        id: `run-${Date.now()}`,
        reportingYear: 2023,
        status: RunStatus.COMPLETED,
        configSnapshot: { efVersion: 'v1.0-Pak-Standard' },
        datasetIds: approvedDatasets.map(d => d.id),
        efVersionIds: emissionFactors.map(ef => ef.id),
        results,
        kca,
        createdAt: new Date().toISOString()
      } as any;

      setRuns(prev => [...prev, newRun]);
      setIsRunning(false);
    }, 2000);
  };

  const freezeRun = (id: string) => {
    setRuns(prev => prev.map(r => r.id === id ? { ...r, status: RunStatus.FROZEN, frozenAt: new Date().toISOString() } : r));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500">Official reporting runs and immutable freeze packages.</p>
        </div>
        <button 
          onClick={createRun}
          disabled={isRunning}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-800 disabled:opacity-50 transition-all"
        >
          {isRunning ? <Clock className="animate-spin" size={18}/> : <Play size={18} />}
          {isRunning ? 'Running Engine...' : 'Initialize 2023 Run'}
        </button>
      </div>

      <div className="grid gap-4">
        {runs.length === 0 ? (
          <div className="p-12 text-center text-slate-400 bg-white rounded-2xl border border-slate-100">
            No official runs recorded yet.
          </div>
        ) : (
          runs.map(run => (
            <div key={run.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className={`p-3 rounded-xl ${run.status === RunStatus.FROZEN ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  {run.status === RunStatus.FROZEN ? <Package size={24}/> : <CheckCircle size={24}/>}
                </div>
                <div>
                  <h3 className="font-bold text-lg">Inventory Run {run.reportingYear}</h3>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">{run.id}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-right mr-8">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Status</p>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${run.status === RunStatus.FROZEN ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {run.status}
                  </span>
                </div>
                
                {run.status !== RunStatus.FROZEN && (
                  <button 
                    onClick={() => freezeRun(run.id)}
                    className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-all"
                  >
                    <Package size={16}/> Freeze Artifact
                  </button>
                )}
                
                <button className="flex items-center gap-2 border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-all">
                  <ExternalLink size={16}/> View Results
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
