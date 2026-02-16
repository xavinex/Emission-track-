
import React from 'react';
import { useAppState } from '../state/store';
import { RunStatus } from '../types';
import { FileText, Download, Printer, PieChart, Info, CheckCircle2 } from 'lucide-react';

export const Reports = () => {
  const { runs } = useAppState();
  const publishedRuns = runs.filter(r => r.status === RunStatus.PUBLISHED || r.status === RunStatus.FROZEN);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Inventory Reporting Center</h1>
        <p className="text-slate-500">Official outputs for domestic policy and international climate agreements.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-800">Available Official Reports</h3>
          <div className="grid gap-4">
            {publishedRuns.map(run => (
              <div key={run.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group hover:border-emerald-500 transition-all">
                <div className="flex gap-4">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <FileText size={24}/>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{run.reportingYear} National Inventory Report (NIR)</h4>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <CheckCircle2 size={12}/> Published: {new Date(run.publishedAt || run.frozenAt!).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-2 text-xs font-bold">
                    <Printer size={14}/> Print
                  </button>
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-xs font-bold shadow-lg shadow-emerald-100 transition-all">
                    <Download size={14}/> Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex gap-4">
             <div className="text-blue-600"><Info size={24}/></div>
             <div>
                <h4 className="font-bold text-blue-900">International Compliance</h4>
                <p className="text-sm text-blue-800 mt-1">Reports generated here follow the 2006 IPCC Guidelines for National Greenhouse Gas Inventories and are ready for submission as part of Pakistans BUR (Biennial Update Reports) to the UNFCCC.</p>
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-lg font-bold text-slate-800">Stats at a Glance</h3>
           <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <div className="flex flex-col items-center">
                 <div className="w-32 h-32 rounded-full border-[10px] border-emerald-500 border-t-transparent flex items-center justify-center relative">
                    <span className="text-2xl font-bold">95%</span>
                    <PieChart className="absolute -top-2 -right-2 text-emerald-600 bg-white rounded-full p-1 border border-slate-100" size={28}/>
                 </div>
                 <p className="mt-4 font-bold text-slate-800">Confidence Interval</p>
                 <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">Tier 1 Uncertainty Analysis</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Methodology</span>
                  <span className="font-bold text-slate-800">IPCC 2006</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">GWP Reference</span>
                  <span className="font-bold text-slate-800">IPCC AR5</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Audit Status</span>
                  <span className="text-emerald-600 font-bold uppercase text-[10px]">Verified</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
