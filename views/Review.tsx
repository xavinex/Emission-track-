
import React, { useState } from 'react';
import { useAppState } from '../state/store';
import { DatasetStatus } from '../types';
import { ShieldCheck, MessageSquare, CheckCircle, XCircle, AlertCircle, Eye } from 'lucide-react';
import { DEPARTMENTS } from '../constants';

export const Review = () => {
  const { datasets, setDatasets, issues, setIssues } = useAppState();
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);

  const approveDataset = (id: string) => {
    setDatasets(prev => prev.map(d => d.id === id ? { ...d, status: DatasetStatus.APPROVED } : d));
    alert('Dataset Approved for Inventory Runs');
  };

  const raiseIssue = (id: string) => {
    const desc = prompt('Enter issue description:');
    if (!desc) return;
    const newIssue = {
      id: `iss-${Date.now()}`,
      datasetId: id,
      description: desc,
      severity: 'WARNING' as const,
      status: 'OPEN' as const,
      createdAt: new Date().toISOString()
    };
    setIssues(prev => [...prev, newIssue]);
    setDatasets(prev => prev.map(d => d.id === id ? { ...d, status: DatasetStatus.ISSUE_RAISED } : d));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">QA/QC Workflow</h1>
        <p className="text-slate-500">Technical review of submitted departmental activity data.</p>
      </div>

      <div className="grid gap-6">
        {datasets.filter(d => d.status !== DatasetStatus.DRAFT).map(dataset => {
          const dept = DEPARTMENTS.find(dep => dep.id === dataset.departmentId);
          const datasetIssues = issues.filter(i => i.datasetId === dataset.id);

          return (
            <div key={dataset.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-emerald-200 transition-all">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-4 items-start">
                  <div className={`p-3 rounded-xl ${
                    dataset.status === DatasetStatus.APPROVED ? 'bg-emerald-50 text-emerald-600' :
                    dataset.status === DatasetStatus.ISSUE_RAISED ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    <ShieldCheck size={24}/>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{dept?.name} - {dataset.year}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase tracking-widest">{dataset.id}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-widest ${
                        dataset.status === DatasetStatus.APPROVED ? 'bg-emerald-100 text-emerald-700' :
                        dataset.status === DatasetStatus.ISSUE_RAISED ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {dataset.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => setSelectedDataset(dataset.id)} className="flex items-center gap-2 bg-slate-50 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-all">
                    <Eye size={16}/> Inspect Data
                  </button>
                  {dataset.status !== DatasetStatus.APPROVED && (
                    <>
                      <button onClick={() => raiseIssue(dataset.id)} className="flex items-center gap-2 bg-amber-50 text-amber-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-amber-100 transition-all">
                        <AlertCircle size={16}/> Raise Issue
                      </button>
                      <button onClick={() => approveDataset(dataset.id)} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md">
                        <CheckCircle size={16}/> Approve
                      </button>
                    </>
                  )}
                </div>
              </div>

              {datasetIssues.length > 0 && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <MessageSquare size={14}/> Active Audit Log ({datasetIssues.length})
                  </h4>
                  <div className="space-y-3">
                    {datasetIssues.map(issue => (
                      <div key={issue.id} className="bg-white p-3 rounded-lg border border-slate-200 text-sm flex justify-between items-start">
                        <p className="text-slate-600 italic">"{issue.description}"</p>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${issue.severity === 'CRITICAL' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                          {issue.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
