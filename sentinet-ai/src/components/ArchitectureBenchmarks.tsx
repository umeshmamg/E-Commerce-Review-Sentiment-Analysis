import React from 'react';
import { ModelBenchmark } from '../types';

interface ArchitectureBenchmarksProps {
  benchmarks: ModelBenchmark[];
  onBenchmarkSelect?: (benchmark: ModelBenchmark) => void;
  onRunNewBenchmark?: () => void;
}

export const ArchitectureBenchmarks: React.FC<ArchitectureBenchmarksProps> = ({
  benchmarks,
  onBenchmarkSelect,
  onRunNewBenchmark,
}) => {
  return (
    <div className="bento-card p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="text-xl font-bold text-white tracking-tight">Architecture Benchmarks</h4>
          <p className="text-neutral-400 text-xs mt-0.5">Comparative accuracy vs memory load</p>
        </div>
        <div className="flex items-center space-x-6 text-xs font-mono text-neutral-400">
          <span className="flex items-center">
            <span className="w-2 h-2 rounded-full bg-indigo-400 mr-2" /> Precision
          </span>
          <span className="flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" /> Efficiency
          </span>
          {onRunNewBenchmark && (
            <button
              onClick={onRunNewBenchmark}
              className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-white hover:bg-neutral-800 transition-all font-mono font-bold flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">add_chart</span>
              Run Test
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-neutral-800 text-neutral-500 font-mono text-[10px] uppercase tracking-wider">
              <th className="pb-4">MODEL ARCHITECTURE</th>
              <th className="pb-4">PRECISION</th>
              <th className="pb-4">RECALL</th>
              <th className="pb-4 text-center">SCORE</th>
              <th className="pb-4 text-right">RESOURCE LOAD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/60 font-mono text-xs">
            {benchmarks.map((item) => (
              <tr
                key={item.id}
                onClick={() => onBenchmarkSelect?.(item)}
                className="hover:bg-neutral-900/60 transition-colors group cursor-pointer"
              >
                <td className="py-5 pr-4">
                  <div className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-xl ${item.iconBg} flex items-center justify-center mr-3`}
                    >
                      <span className={`material-symbols-outlined ${item.iconColor} text-sm`}>
                        {item.icon}
                      </span>
                    </div>
                    <span className="font-bold text-white group-hover:text-indigo-400 transition-colors font-sans text-sm">
                      {item.name}
                    </span>
                  </div>
                </td>
                <td className="py-5">
                  <div className="flex flex-col gap-1.5 w-28">
                    <span className="font-bold text-indigo-400">{item.precision.toFixed(3)}</span>
                    <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-700"
                        style={{ width: `${item.precision * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-5">
                  <div className="flex flex-col gap-1.5 w-28">
                    <span className="font-bold text-neutral-300">{item.recall.toFixed(3)}</span>
                    <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-neutral-600 rounded-full transition-all duration-700"
                        style={{ width: `${item.recall * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-5 text-center">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-bold border border-indigo-500/20">
                    {item.score.toFixed(3)}
                  </span>
                </td>
                <td className="py-5 text-right">
                  <div className="flex items-center justify-end space-x-3">
                    <span className="font-bold text-white">{item.resourceLoad}%</span>
                    <div className="w-20 h-2 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.resourceGradient} transition-all duration-700`}
                        style={{ width: `${item.resourceLoad}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
