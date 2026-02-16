import React, { useState } from 'react';
import { useAppState } from '../state/store';
import { DatasetStatus, ActivityData } from '../types';
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { DEPARTMENTS, POLLUTANTS, PAKISTAN_GEOGRAPHY } from '../constants';

export const DataUpload = () => {
  const { currentUser, setDatasets } = useAppState();
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<any[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  if (!currentUser?.departmentId && currentUser?.role !== 'ADMIN') {
    return <div className="p-8 text-center text-slate-500">Only departmental focal persons can upload data.</div>;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setTimeout(() => {
      const mockRows = [
        { district: 'Lahore', cat: '3A1', pollutant: 'CH4', val: 500, unit: 'heads' },
        { district: 'Faisalabad', cat: '3A1', pollutant: 'CH4', val: 420, unit: 'heads' },
        { district: 'InvalidCity', cat: '1A1', pollutant: 'CO2', val: 10, unit: 'kg' },
      ];
      
      const validationErrors: string[] = [];
      mockRows.forEach((row, idx) => {
        if (!PAKISTAN_GEOGRAPHY.find(g => g.name === row.district)) {
          validationErrors.push(`Row ${idx + 1}: Geography '${row.district}' not found.`);
        }
      });

      setPreview(mockRows);
      setErrors(validationErrors);
      setIsUploading(false);
    }, 1500);
  };

  const handleSubmit = () => {
    const newDataset = {
      id: `ds-${Date.now()}`,
      departmentId: currentUser.departmentId || 'dep-admin',
      year: 2023,
      status: DatasetStatus.SUBMITTED,
      rawFileHash: 'sha256:7f83b1...',
      s3Url: 's3://epa-inventory/uploads/2023/agri.csv',
      records: [],
      createdAt: new Date().toISOString()
    };
    setDatasets(prev => [...prev, newDataset]);
    alert('Dataset submitted.');
    setPreview([]);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Data Ingestion</h1>
        <p className="text-slate-500 text-sm">Department: <b className="text-slate-900">{DEPARTMENTS.find(d => d.id === currentUser.departmentId)?.name || 'Admin'}</b></p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center space-y-4 transition-colors hover:border-emerald-300">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-50">
          <Upload size={32} />
        </div>
        <div className="max-w-xs">
          <h3 className="text-lg font-bold text-slate-900">Upload Activity Data</h3>
          <p className="text-sm text-slate-400 mt-1 mb-6">Select your departmental .csv template</p>
          <input type="file" accept=".csv" className="hidden" id="file-upload" onChange={handleFileChange} disabled={isUploading} />
          <label htmlFor="file-upload" className="w-full bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 inline-block">
            {isUploading ? 'Validating...' : 'Select CSV File'}
          </label>
        </div>
      </div>

      {preview.length > 0 && (
        <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2"><FileText size={18}/> Preview</h3>
            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${errors.length === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
              {errors.length === 0 ? 'Schema Verified' : `${errors.length} Critical Issues`}
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="bg-slate-50/50 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                <tr>
                  <th className="px-6 py-4">District</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Pollutant</th>
                  <th className="px-6 py-4 text-right">Value</th>
                  <th className="px-6 py-4">Unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {preview.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-slate-900">{row.district}</td>
                    <td className="px-6 py-4 font-mono text-slate-500">{row.cat}</td>
                    <td className="px-6 py-4 font-black text-emerald-600">{row.pollutant}</td>
                    <td className="px-6 py-4 text-right font-black">{row.val}</td>
                    <td className="px-6 py-4 text-slate-400">{row.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="w-full flex flex-col gap-1.5">
              {errors.map((err, i) => (
                <p key={i} className="text-xs text-red-600 font-bold flex items-center gap-2 animate-in slide-in-from-left-2"><XCircle size={14}/> {err}</p>
              ))}
            </div>
            <button 
              onClick={handleSubmit}
              disabled={errors.length > 0}
              className={`w-full md:w-auto px-10 py-3 rounded-xl font-bold transition-all shadow-lg ${errors.length > 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100'}`}
            >
              Submit for Review
            </button>
          </div>
        </div>
      )}
    </div>
  );
};