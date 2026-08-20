import React from 'react';
import { ConfusionMatrix } from '../components/ConfusionMatrix';
import { LatencyCard } from '../components/LatencyCard';
import { EpochDivergenceCard } from '../components/EpochDivergenceCard';
import { ArchitectureBenchmarks } from '../components/ArchitectureBenchmarks';
import { InferenceContext } from '../components/InferenceContext';
import { ConfusionMatrixCellData, ModelBenchmark } from '../types';

interface DiagnosticsViewProps {
  selectedModelName: string;
  matrixCells: ConfusionMatrixCellData[];
  benchmarks: ModelBenchmark[];
  onSelectCell: (cell: ConfusionMatrixCellData) => void;
  onOpenExportReport: () => void;
  onOpenRetrainSuite: () => void;
}

export const DiagnosticsView: React.FC<DiagnosticsViewProps> = ({
  selectedModelName,
  matrixCells,
  benchmarks,
  onSelectCell,
  onOpenExportReport,
  onOpenRetrainSuite,
}) => {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              LIVE DIAGNOSTICS
            </span>
            <span className="text-neutral-600 font-mono text-xs">/</span>
            <span className="text-neutral-400 font-mono text-xs uppercase tracking-wider font-semibold">
              {selectedModelName}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Performance Analysis
          </h2>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onOpenExportReport}
            className="flex items-center px-5 py-2.5 rounded-full border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 transition-all font-mono font-bold text-xs text-white gap-2"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Export Report</span>
          </button>
          <button
            onClick={onOpenRetrainSuite}
            className="flex items-center px-5 py-2.5 rounded-full bg-indigo-600 text-white font-mono font-bold shadow-lg shadow-indigo-500/25 hover:bg-indigo-500 active:scale-95 transition-all text-xs gap-2"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span>Retrain Suite</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Row 1: Confusion Matrix & KPIs */}
      <div className="grid grid-cols-12 gap-4">
        {/* Confusion Matrix (7 columns on large screen) */}
        <div className="col-span-12 lg:col-span-7">
          <ConfusionMatrix cells={matrixCells} onSelectCell={onSelectCell} />
        </div>

        {/* Right Column KPIs (5 columns) */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <div className="h-1/2">
            <LatencyCard />
          </div>
          <div className="h-1/2">
            <EpochDivergenceCard />
          </div>
        </div>
      </div>

      {/* Bento Grid Row 2: Architecture Benchmarks & Inference Context */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8">
          <ArchitectureBenchmarks
            benchmarks={benchmarks}
            onRunNewBenchmark={onOpenRetrainSuite}
          />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <InferenceContext />
        </div>
      </div>
    </div>
  );
};
