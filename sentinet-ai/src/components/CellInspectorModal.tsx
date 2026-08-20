import React from 'react';
import { ConfusionMatrixCellData } from '../types';

interface CellInspectorModalProps {
  cell: ConfusionMatrixCellData;
  onClose: () => void;
  onFilterExplorer: (actual: string, predicted: string) => void;
}

export const CellInspectorModal: React.FC<CellInspectorModalProps> = ({
  cell,
  onClose,
  onFilterExplorer,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl w-full max-w-lg border border-white/10 p-6 flex flex-col gap-5">
        <div className="flex justify-between items-start border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[#adc6ff]">grid_view</span>
              <h3 className="text-lg font-bold text-white">Cell Matrix Inspector</h3>
            </div>
            <p className="text-xs text-[#c2c6d6]/70 font-mono">
              Actual: <span className="text-white font-bold">{cell.actualCategory}</span> | Predicted:{' '}
              <span className="text-[#adc6ff] font-bold">{cell.predictedCategory}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#c2c6d6] hover:text-white p-1 rounded-lg hover:bg-white/5 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="bg-[#1d2027] p-3 rounded-xl border border-white/5">
            <span className="text-[#c2c6d6]/60 text-[10px] uppercase">Sample Count</span>
            <p className="text-xl font-bold text-white mt-1">{cell.rawCount.toLocaleString()}</p>
          </div>
          <div className="bg-[#1d2027] p-3 rounded-xl border border-white/5">
            <span className="text-[#c2c6d6]/60 text-[10px] uppercase">Normalized Ratio</span>
            <p className="text-xl font-bold text-[#adc6ff] mt-1">
              {cell.normalizedPercentage.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
          <span className="text-[10px] font-mono text-[#c2c6d6]/60 uppercase tracking-wider font-bold">
            Cell Classification Insight
          </span>
          <p className="text-[#c2c6d6] leading-relaxed">{cell.description}</p>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={() => {
              onFilterExplorer(cell.actualCategory, cell.predictedCategory);
              onClose();
            }}
            className="w-full py-2.5 rounded-xl bg-[#adc6ff] text-[#002e6a] font-mono text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">database</span>
            Inspect Matching Logs in Explorer
          </button>
        </div>
      </div>
    </div>
  );
};
