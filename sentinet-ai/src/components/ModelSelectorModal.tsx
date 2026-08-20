import React from 'react';
import { ModelVersion } from '../types';

interface ModelSelectorModalProps {
  models: ModelVersion[];
  selectedModelId: string;
  onSelectModel: (model: ModelVersion) => void;
  onClose: () => void;
}

export const ModelSelectorModal: React.FC<ModelSelectorModalProps> = ({
  models,
  selectedModelId,
  onSelectModel,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl w-full max-w-xl border border-white/10 p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#adc6ff]">layers</span>
            <h3 className="text-lg font-bold text-white">Select Model Pipeline</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#c2c6d6] hover:text-white p-1 rounded-lg hover:bg-white/5 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {models.map((model) => {
            const isSelected = model.id === selectedModelId;
            return (
              <div
                key={model.id}
                onClick={() => {
                  onSelectModel(model);
                  onClose();
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                  isSelected
                    ? 'bg-[#adc6ff]/10 border-[#adc6ff] shadow-lg shadow-[#adc6ff]/10'
                    : 'bg-[#1d2027]/60 border-white/5 hover:border-white/20 hover:bg-[#1d2027]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{model.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#adc6ff]/10 text-[#adc6ff] font-mono text-[10px] font-bold border border-[#adc6ff]/20">
                      {model.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#c2c6d6]/70 max-w-md">{model.description}</p>
                </div>

                <div className="text-right font-mono text-xs space-y-1">
                  <div className="text-[#adc6ff] font-bold">{model.p99Latency}</div>
                  <div className="text-[10px] text-[#c2c6d6]/60">{model.fraudAccuracy} Acc</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
