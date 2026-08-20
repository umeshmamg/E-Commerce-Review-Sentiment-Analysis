import React, { useState, useEffect } from 'react';

interface RetrainSuiteModalProps {
  selectedModelName: string;
  onClose: () => void;
  onRetrainComplete: () => void;
}

export const RetrainSuiteModal: React.FC<RetrainSuiteModalProps> = ({
  selectedModelName,
  onClose,
  onRetrainComplete,
}) => {
  const [learningRate, setLearningRate] = useState('0.0002');
  const [batchSize, setBatchSize] = useState('64');
  const [epochs, setEpochs] = useState('20');
  const [quantization, setQuantization] = useState<'INT8' | 'FP16' | 'BF16'>('INT8');

  const [isRunning, setIsRunning] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [loss, setLoss] = useState(0.421);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (!isRunning) return;

    const targetEpochs = parseInt(epochs) || 20;
    const interval = setInterval(() => {
      setCurrentEpoch((prev) => {
        const next = prev + 1;
        const currentLoss = Math.max(0.0012, 0.421 * Math.exp(-0.25 * next) + (Math.random() - 0.5) * 0.005);
        setLoss(Number(currentLoss.toFixed(4)));

        setLogs((logArr) => [
          ...logArr,
          `[EPOCH ${next}/${targetEpochs}] Loss: ${currentLoss.toFixed(4)} | P99 Est: ${(12.4 - next * 0.15).toFixed(1)}ms | Val Acc: ${(98.2 + next * 0.05).toFixed(1)}%`
        ]);

        if (next >= targetEpochs) {
          setIsRunning(false);
          clearInterval(interval);
          setLogs((logArr) => [...logArr, `✅ Retraining Pipeline Completed. Checkpoint saved to /weights/${selectedModelName}-v2.5.ckpt`]);
        }
        return next;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isRunning, epochs, selectedModelName]);

  const handleStartRetrain = () => {
    setIsRunning(true);
    setCurrentEpoch(0);
    setLoss(0.421);
    setLogs([
      `Initializing Retraining Pipeline for ${selectedModelName}...`,
      `Hyperparameters: LR=${learningRate}, BatchSize=${batchSize}, Epochs=${epochs}, Precision=${quantization}`,
      `Loading dataset shards (8,420,000 vectors)...`,
    ]);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl w-full max-w-2xl border border-white/10 p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[#4edea3]">refresh</span>
              <h3 className="text-xl font-bold text-white">Retrain Suite Pipeline</h3>
            </div>
            <p className="text-xs text-[#c2c6d6]/70 font-mono">
              Target Model: <span className="text-[#adc6ff] font-bold">{selectedModelName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#c2c6d6] hover:text-white p-1 rounded-lg hover:bg-white/5 transition-all"
          >
            ✕
          </button>
        </div>

        {/* Hyperparameter Settings */}
        {!isRunning && currentEpoch === 0 && (
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#adc6ff] uppercase tracking-wider">
              Hyperparameter Configuration
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#c2c6d6] mb-1">Learning Rate</label>
                <input
                  type="text"
                  value={learningRate}
                  onChange={(e) => setLearningRate(e.target.value)}
                  className="w-full bg-[#1d2027] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#adc6ff]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#c2c6d6] mb-1">Batch Size</label>
                <input
                  type="text"
                  value={batchSize}
                  onChange={(e) => setBatchSize(e.target.value)}
                  className="w-full bg-[#1d2027] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#adc6ff]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#c2c6d6] mb-1">Total Epochs</label>
                <input
                  type="text"
                  value={epochs}
                  onChange={(e) => setEpochs(e.target.value)}
                  className="w-full bg-[#1d2027] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#adc6ff]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#c2c6d6] mb-1">Quantization Target</label>
                <select
                  value={quantization}
                  onChange={(e: any) => setQuantization(e.target.value)}
                  className="w-full bg-[#1d2027] border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#adc6ff]"
                >
                  <option value="INT8">INT8 (Quantized Low-Latency)</option>
                  <option value="FP16">FP16 (Half Precision)</option>
                  <option value="BF16">BF16 (Bfloat16 High dynamic)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleStartRetrain}
              className="w-full py-3 rounded-xl bg-[#adc6ff] text-[#002e6a] font-mono font-bold hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4 shadow-xl"
            >
              <span className="material-symbols-outlined text-lg">play_arrow</span>
              Launch Retraining Run
            </button>
          </div>
        )}

        {/* Live Training Stream */}
        {(isRunning || currentEpoch > 0) && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#1d2027] p-4 rounded-xl border border-white/10 font-mono text-xs">
              <div>
                <span className="text-[#c2c6d6]">Epoch: </span>
                <span className="font-bold text-white">{currentEpoch} / {epochs}</span>
              </div>
              <div>
                <span className="text-[#c2c6d6]">Current Loss: </span>
                <span className="font-bold text-[#adc6ff]">{loss}</span>
              </div>
              <div>
                <span className="text-[#c2c6d6]">Status: </span>
                <span className={`font-bold ${isRunning ? 'text-emerald-400 animate-pulse' : 'text-[#4edea3]'}`}>
                  {isRunning ? 'Training' : 'Completed'}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#adc6ff] to-[#4edea3] transition-all duration-300"
                style={{ width: `${(currentEpoch / (parseInt(epochs) || 20)) * 100}%` }}
              />
            </div>

            {/* Log Output Console */}
            <div className="bg-[#0b0e15] border border-white/10 rounded-xl p-4 font-mono text-[11px] text-[#c2c6d6] h-48 overflow-y-auto space-y-1">
              {logs.map((log, i) => (
                <div key={i} className="leading-relaxed">
                  {log}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {!isRunning && currentEpoch > 0 && (
                <button
                  onClick={() => {
                    onRetrainComplete();
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#4edea3] text-[#003824] font-mono text-xs font-bold hover:brightness-110 transition-all"
                >
                  Apply Retrained Model Weights
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
