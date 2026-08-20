import React, { useState } from 'react';

interface DataHubViewProps {
  searchQuery: string;
}

interface DatasetFile {
  id: string;
  name: string;
  format: 'CSV' | 'PARQUET' | 'TFRECORD' | 'JSON';
  size: string;
  records: string;
  status: 'READY' | 'PROCESSING' | 'INDEXED' | 'ARCHIVED';
  updatedAt: string;
}

export const DataHubView: React.FC<DataHubViewProps> = ({ searchQuery }) => {
  const [selectedFormat, setSelectedFormat] = useState<string>('ALL');
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const datasets: DatasetFile[] = [
    {
      id: 'ds-001',
      name: 'validation_v2.csv',
      format: 'CSV',
      size: '4.2 MB',
      records: '124,500',
      status: 'READY',
      updatedAt: '12 mins ago',
    },
    {
      id: 'ds-002',
      name: 'primary_fraud_train_2024.parquet',
      format: 'PARQUET',
      size: '142.8 MB',
      records: '1,241,082',
      status: 'INDEXED',
      updatedAt: '2 hours ago',
    },
    {
      id: 'ds-003',
      name: 'customer_embeddings_v4.tfrecord',
      format: 'TFRECORD',
      size: '88.5 MB',
      records: '850,000',
      status: 'READY',
      updatedAt: '1 day ago',
    },
    {
      id: 'ds-004',
      name: 'live_inference_snapshot.json',
      format: 'JSON',
      size: '12.1 MB',
      records: '45,200',
      status: 'PROCESSING',
      updatedAt: 'Just now',
    },
    {
      id: 'ds-005',
      name: 'historical_anomalies_2023.parquet',
      format: 'PARQUET',
      size: '310.2 MB',
      records: '2,800,000',
      status: 'ARCHIVED',
      updatedAt: '5 days ago',
    },
  ];

  const dataSources = [
    {
      name: 'Kafka Event Stream',
      type: 'Real-time Telemetry',
      status: 'CONNECTED',
      latency: '3ms',
      throughput: '12.4k msg/s',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      icon: 'sync_alt',
    },
    {
      name: 'Postgres Replica DB',
      type: 'Relational Store',
      status: 'SYNCED',
      latency: '18ms',
      throughput: '850 queries/s',
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      icon: 'database',
    },
    {
      name: 'AWS S3 Lakehouse',
      type: 'Object Storage',
      status: 'ONLINE',
      latency: '45ms',
      throughput: '4.2 GB/h',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      icon: 'cloud_download',
    },
    {
      name: 'Redis Feature Store',
      type: 'In-Memory Cache',
      status: 'ACTIVE',
      latency: '1.2ms',
      throughput: '45k ops/s',
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      icon: 'memory',
    },
  ];

  const handleSimulateUpload = () => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setUploadProgress(null), 1000);
          return 100;
        }
        return prev + 25;
      });
    }, 400);
  };

  const filteredDatasets = datasets.filter((ds) => {
    const matchesFormat = selectedFormat === 'ALL' || ds.format === selectedFormat;
    const matchesSearch =
      !searchQuery ||
      ds.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ds.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFormat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              DATA HUB & PIPELINES
            </span>
            <span className="text-neutral-600 font-mono text-xs">/</span>
            <span className="text-neutral-400 font-mono text-xs uppercase tracking-wider font-semibold">
              PRIMARY PIPELINES
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Data Hub</h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulateUpload}
            className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs hover:bg-indigo-500 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/25"
          >
            <span className="material-symbols-outlined text-sm">cloud_upload</span>
            Upload Dataset
          </button>
          <button className="px-4 py-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">refresh</span>
            Sync Pipeline
          </button>
        </div>
      </div>

      {/* Row 1: KPI Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bento-card p-6 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-neutral-400 text-xs font-mono">
            <span>TOTAL DATASETS</span>
            <span className="material-symbols-outlined text-indigo-400 text-sm">folder</span>
          </div>
          <div className="text-3xl font-bold font-mono text-white">128 Files</div>
          <p className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
            <span>↗ +12 new this week</span>
          </p>
        </div>

        <div className="bento-card p-6 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-neutral-400 text-xs font-mono">
            <span>STORAGE CONSUMPTION</span>
            <span className="material-symbols-outlined text-indigo-400 text-sm">hard_drive</span>
          </div>
          <div className="text-3xl font-bold font-mono text-white">558.2 GB</div>
          <p className="text-[11px] text-neutral-400 font-mono">Parquet, CSV, TFRecord</p>
        </div>

        <div className="bento-card p-6 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-neutral-400 text-xs font-mono">
            <span>INGESTION LATENCY</span>
            <span className="material-symbols-outlined text-emerald-400 text-sm">speed</span>
          </div>
          <div className="text-3xl font-bold font-mono text-emerald-400">3.4 ms</div>
          <p className="text-[11px] text-emerald-400 font-mono">⚡ Peak streaming health</p>
        </div>

        <div className="bento-card p-6 flex flex-col justify-between space-y-3">
          <div className="flex justify-between items-center text-neutral-400 text-xs font-mono">
            <span>SCHEMA INTEGRITY</span>
            <span className="material-symbols-outlined text-amber-400 text-sm">verified_user</span>
          </div>
          <div className="text-3xl font-bold font-mono text-white">99.8%</div>
          <p className="text-[11px] text-neutral-400 font-mono">Zero structural breaks</p>
        </div>
      </div>

      {/* Row 2: Batch Ops Dropzone & Connectors */}
      <div className="grid grid-cols-12 gap-4">
        {/* Batch Operations & Dataset Deployment Dropzone */}
        <div className="col-span-12 lg:col-span-5 bento-card p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-400">inventory_2</span>
                <h3 className="font-bold text-white text-lg">Batch Dataset Ops</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400">
                DRAG & DROP
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Deploy raw CSV or Parquet test sets directly into the evaluation pipeline.
            </p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleSimulateUpload();
            }}
            onClick={handleSimulateUpload}
            className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-3 ${
              dragOver
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-neutral-800 hover:border-indigo-500/50 bg-neutral-900/40'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">upload_file</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Click or Drag Dataset Here</p>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Supports CSV, Parquet, JSON, and TFRecord up to 2GB
              </p>
            </div>

            {uploadProgress !== null && (
              <div className="w-full space-y-1 pt-2">
                <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                  <span>Uploading dataset...</span>
                  <span className="font-bold text-indigo-400">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex gap-3">
            <button
              onClick={handleSimulateUpload}
              className="w-full py-3 rounded-full bg-emerald-500 text-neutral-950 font-mono font-bold text-xs hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <span className="material-symbols-outlined text-sm">play_arrow</span>
              Run Batch Scoring
            </button>
          </div>
        </div>

        {/* Data Source Stream Matrix */}
        <div className="col-span-12 lg:col-span-7 bento-card p-6 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-neutral-800/80">
            <div>
              <h3 className="font-bold text-white text-lg">Active Data Connectors</h3>
              <p className="text-xs text-neutral-400">
                Real-time ingestion pipelines feeding Sentinet AI
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              4/4 ONLINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dataSources.map((ds) => (
              <div
                key={ds.name}
                className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3 hover:border-neutral-700 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-neutral-800 text-indigo-400">
                      <span className="material-symbols-outlined text-base">{ds.icon}</span>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{ds.name}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">{ds.type}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border ${ds.color}`}
                  >
                    {ds.status}
                  </span>
                </div>

                <div className="flex justify-between items-center font-mono text-xs pt-2 border-t border-neutral-800/60 text-neutral-400">
                  <span>Latency: <strong className="text-white">{ds.latency}</strong></span>
                  <span>Rate: <strong className="text-white">{ds.throughput}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Dataset Catalog Table */}
      <div className="bento-card p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Dataset Catalog</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Registered feature sets, embeddings, and historical test logs
            </p>
          </div>

          {/* Format Filter Badges */}
          <div className="flex bg-neutral-900 p-1.5 rounded-full border border-neutral-800 font-mono text-xs">
            {(['ALL', 'CSV', 'PARQUET', 'TFRECORD', 'JSON'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setSelectedFormat(fmt)}
                className={`px-3 py-1 rounded-full transition-all ${
                  selectedFormat === fmt
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/25'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-neutral-800 text-neutral-500 uppercase text-[10px]">
                <th className="pb-4">DATASET NAME</th>
                <th className="pb-4">FORMAT</th>
                <th className="pb-4">SIZE</th>
                <th className="pb-4">RECORD COUNT</th>
                <th className="pb-4">STATUS</th>
                <th className="pb-4">LAST UPDATED</th>
                <th className="pb-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {filteredDatasets.map((ds) => (
                <tr
                  key={ds.id}
                  className="hover:bg-neutral-900/60 transition-colors group"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-indigo-400 text-sm">
                        description
                      </span>
                      <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {ds.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-bold text-[10px]">
                      {ds.format}
                    </span>
                  </td>
                  <td className="py-4 text-neutral-300">{ds.size}</td>
                  <td className="py-4 text-white font-bold">{ds.records}</td>
                  <td className="py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        ds.status === 'READY'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : ds.status === 'INDEXED'
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                          : ds.status === 'PROCESSING'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                          : 'bg-neutral-800 text-neutral-400 border-neutral-700'
                      }`}
                    >
                      {ds.status}
                    </span>
                  </td>
                  <td className="py-4 text-neutral-400">{ds.updatedAt}</td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => alert(`Inspecting schema for ${ds.name}`)}
                        className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all"
                        title="Inspect Schema"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                      </button>
                      <button
                        onClick={() => alert(`Downloading ${ds.name}`)}
                        className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all"
                        title="Download Dataset"
                      >
                        <span className="material-symbols-outlined text-sm">download</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
