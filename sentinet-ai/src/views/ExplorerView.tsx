import React, { useState } from 'react';
import { sampleLogEntries } from '../data/initialData';
import { LogEntry } from '../types';

interface ExplorerViewProps {
  searchQuery: string;
}

export const ExplorerView: React.FC<ExplorerViewProps> = ({ searchQuery }) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Fraud' | 'Suspicious' | 'Flagged' | 'Clean'>('All');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  const features = [
    { name: 'transaction_volume_zscore', value: '+0.482', percent: 85, color: 'bg-indigo-500' },
    { name: 'account_age_days', value: '-0.391', percent: 70, color: 'bg-emerald-400' },
    { name: 'geo_anomaly_score', value: '+0.312', percent: 62, color: 'bg-indigo-400' },
    { name: 'failed_login_recent', value: '+0.288', percent: 55, color: 'bg-indigo-400' },
    { name: 'merchant_risk_tier', value: '+0.245', percent: 45, color: 'bg-indigo-400' },
    { name: 'device_os_version', value: '-0.210', percent: 40, color: 'bg-emerald-400' },
    { name: 'mismatch_billing_zip', value: '+0.198', percent: 35, color: 'bg-indigo-400' },
  ];

  const filteredLogs = sampleLogEntries.filter((log) => {
    const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter;
    const matchesSearch =
      !searchQuery ||
      log.payloadSnippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userContext.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-2">
        <div>
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-bold">
            CORE &gt; EXPLORER &gt; PRIMARY_FRAUD_2024
          </span>
          <h2 className="text-3xl font-bold text-white mt-1">Explorer Dashboard</h2>
        </div>

        {/* Filter Categories */}
        <div className="flex bg-neutral-900 p-1.5 rounded-full border border-neutral-800 font-mono text-xs">
          {(['All', 'Fraud', 'Suspicious', 'Flagged', 'Clean'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-full transition-all ${
                categoryFilter === cat
                  ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid Top Section: Global Feature Importance + Batch Ops & Active Engine */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Bento Box (8 cols): Global Feature Importance */}
        <div className="col-span-12 lg:col-span-8 bento-card p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Global Feature Importance
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  SHAP-weighted signal analysis (1.2M records)
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                LIVE ANALYSIS
              </span>
            </div>

            {/* Feature Bars List */}
            <div className="space-y-4 my-6 font-mono text-xs">
              {features.map((feat) => (
                <div key={feat.name} className="space-y-1">
                  <div className="flex justify-between text-neutral-300">
                    <span className="font-medium text-white">{feat.name}</span>
                    <span className={`font-bold ${feat.value.startsWith('+') ? 'text-indigo-400' : 'text-emerald-400'}`}>
                      {feat.value}
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${feat.color} rounded-full transition-all duration-700`}
                      style={{ width: `${feat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800/80 flex justify-center">
            <button className="px-5 py-2 rounded-full bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 text-xs font-mono font-bold hover:bg-neutral-700 transition-all">
              View Complete Feature Set
            </button>
          </div>
        </div>

        {/* Right Bento Box Column (4 cols): Batch Ops & Active Engine */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          {/* Batch Ops Card */}
          <div className="bento-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-400">inventory_2</span>
                <h4 className="font-bold text-white text-base">Batch Ops</h4>
              </div>
              <span className="material-symbols-outlined text-neutral-500 text-sm">info</span>
            </div>

            {/* Dropzone Container */}
            <div className="border-2 border-dashed border-neutral-800 hover:border-indigo-500/50 rounded-2xl p-6 text-center bg-neutral-900/40 transition-all space-y-2 cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined">upload_file</span>
              </div>
              <p className="font-bold text-white text-sm">Deploy Dataset</p>
              <p className="text-[11px] text-neutral-400">
                Drop CSV or Parquet files to trigger intelligence scoring.
              </p>
            </div>

            {/* Validation File Badge */}
            <div className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-indigo-400">description</span>
                <div className="font-mono text-xs">
                  <p className="font-bold text-white">validation_v2.csv</p>
                  <p className="text-[10px] text-neutral-500">Ready for export • 4.2MB</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-emerald-400">check_circle</span>
            </div>

            <button className="w-full py-3 rounded-full bg-emerald-500 text-neutral-950 font-mono font-bold text-xs hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
              <span className="material-symbols-outlined text-sm">download</span>
              Export Predictions
            </button>
          </div>

          {/* Active Engine Bento Card */}
          <div className="bento-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold tracking-wider">
                ACTIVE ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/20">
                STABLE
              </span>
            </div>

            <div className="flex justify-between items-baseline font-mono">
              <div>
                <span className="text-3xl font-bold text-white">v2.4.1</span>
                <p className="text-[10px] text-neutral-400 mt-0.5">XGBoost Ensemble v2.0</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-emerald-400">99.2%</span>
                <p className="text-[10px] text-neutral-400 mt-0.5 uppercase">RECALL PRECISION</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-800/80 font-mono text-center text-xs">
              <div>
                <p className="text-[10px] text-neutral-500 uppercase">LATENCY</p>
                <p className="font-bold text-white">12ms</p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-500 uppercase">DRIFT</p>
                <p className="font-bold text-emerald-400">0.02</p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-500 uppercase">UPTIME</p>
                <p className="font-bold text-white">99.9%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bento Table Section: Dataset Preview */}
      <div className="bento-card p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Dataset Preview</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Latest inference logs from production stream
            </p>
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">tune</span>
              Adjust Filters
            </button>
            <button className="px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">view_column</span>
              Columns
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-neutral-800 text-neutral-500 uppercase text-[10px]">
                <th className="pb-4">TRACE ID</th>
                <th className="pb-4">SIGNAL SNAPSHOT</th>
                <th className="pb-4">CONFIDENCE ENGINE</th>
                <th className="pb-4 text-right">CLASSIFIER STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className="hover:bg-neutral-900/60 transition-colors cursor-pointer group"
                >
                  <td className="py-4 font-bold text-indigo-400">{log.id}</td>
                  <td className="py-4 text-neutral-200 max-w-md truncate pr-6">
                    {log.payloadSnippet}
                  </td>
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-neutral-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            log.category === 'Fraud'
                              ? 'bg-rose-500'
                              : log.category === 'Suspicious'
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${log.confidence * 100}%` }}
                        />
                      </div>
                      <span className="font-bold text-white">
                        {(log.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                        log.category === 'Fraud'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : log.category === 'Suspicious'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          : log.category === 'Flagged'
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}
                    >
                      {log.category.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-4 border-t border-neutral-800/80 flex justify-between items-center font-mono text-xs text-neutral-500">
          <span>VIEWING 1 - 25 OF 1,241,082</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white">
              Previous
            </button>
            <button className="px-3 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Log Detail Drawer Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bento-card w-full max-w-xl border border-neutral-800 p-6 space-y-4">
            <div className="flex justify-between items-start border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white font-mono">{selectedLog.id}</h3>
                <p className="text-xs text-neutral-400 font-mono">{selectedLog.timestamp}</p>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-neutral-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-1">
                <span className="text-[10px] text-indigo-400 uppercase font-bold">
                  Raw Payload
                </span>
                <p className="text-white break-all">{selectedLog.payloadSnippet}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
                  <span className="text-[10px] text-neutral-500 uppercase font-bold">
                    User Context
                  </span>
                  <p className="text-white font-bold mt-1">{selectedLog.userContext}</p>
                </div>
                <div className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
                  <span className="text-[10px] text-neutral-500 uppercase font-bold">
                    Vector Hash
                  </span>
                  <p className="text-indigo-400 font-bold mt-1">{selectedLog.vectorId}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-mono text-xs font-bold hover:bg-indigo-500"
              >
                Close Trace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
