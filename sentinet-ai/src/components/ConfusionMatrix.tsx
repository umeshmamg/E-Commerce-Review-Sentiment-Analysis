import React, { useState } from 'react';
import { MatrixMode, ConfusionMatrixCellData } from '../types';

interface ConfusionMatrixProps {
  cells: ConfusionMatrixCellData[];
  onSelectCell: (cell: ConfusionMatrixCellData) => void;
}

export const ConfusionMatrix: React.FC<ConfusionMatrixProps> = ({ cells, onSelectCell }) => {
  const [mode, setMode] = useState<MatrixMode>('raw');

  return (
    <div className="bento-card p-8 flex flex-col h-full justify-between">
      {/* Header & Toggle */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h4 className="text-xl font-bold text-white tracking-tight mb-1">Confusion Matrix</h4>
          <p className="text-neutral-400 text-xs">
            Probabilistic distribution of classification error across classes
          </p>
        </div>
        <div className="bg-neutral-900 rounded-full p-1.5 flex gap-1 border border-neutral-800">
          <button
            onClick={() => setMode('raw')}
            className={`px-4 py-1 rounded-full text-xs font-mono font-bold transition-all ${
              mode === 'raw'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Raw
          </button>
          <button
            onClick={() => setMode('normalized')}
            className={`px-4 py-1 rounded-full text-xs font-mono font-bold transition-all ${
              mode === 'normalized'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Normalized
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="flex-grow flex items-center justify-center py-4">
        <div className="grid grid-cols-4 gap-3 w-full max-w-[540px]">
          {cells.map((cell) => {
            const displayValue =
              mode === 'normalized'
                ? `${cell.normalizedPercentage.toFixed(1)}%`
                : cell.rawCount.toLocaleString();

            return (
              <div
                key={cell.id}
                onClick={() => onSelectCell(cell)}
                className={`confusion-matrix-cell ${cell.highlightClass}`}
                title={`Actual: ${cell.actualCategory} | Predicted: ${cell.predictedCategory} (${cell.rawCount} samples)`}
              >
                <span className="text-sm font-bold font-mono tracking-tight">{displayValue}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Axis Labels */}
      <div className="mt-6 flex justify-between text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-widest px-8">
        <span>Fraud</span>
        <span>Suspicious</span>
        <span>Flagged</span>
        <span>Clean</span>
      </div>
    </div>
  );
};
