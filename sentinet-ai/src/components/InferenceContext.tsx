import React from 'react';

interface InferenceContextProps {
  onSelectSentiment?: (sentiment: string) => void;
}

export const InferenceContext: React.FC<InferenceContextProps> = ({ onSelectSentiment }) => {
  return (
    <div className="bento-card p-8 flex flex-col h-full justify-between">
      <div>
        <div className="mb-6">
          <h4 className="text-xl font-bold text-white tracking-tight mb-1">Inference Context</h4>
          <p className="text-neutral-400 text-xs font-mono uppercase tracking-wider">
            Token Length Distribution
          </p>
        </div>

        {/* Bar Chart SVG */}
        <div className="flex items-end justify-between space-x-2 h-36 mb-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 200 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <rect
              x="0"
              y="70"
              width="22"
              height="30"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="28"
              y="55"
              width="22"
              height="45"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="56"
              y="25"
              width="22"
              height="75"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="84"
              y="5"
              width="22"
              height="95"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="112"
              y="40"
              width="22"
              height="60"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="140"
              y="60"
              width="22"
              height="40"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
            <rect
              x="168"
              y="75"
              width="22"
              height="25"
              rx="4"
              fill="url(#barGrad)"
              className="hover:fill-indigo-400 transition-all duration-300 cursor-pointer"
            />
          </svg>
        </div>

        <div className="flex justify-between text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-widest px-1">
          <span>Short</span>
          <span>Long</span>
        </div>
      </div>

      {/* Semantic Sentiment Section */}
      <div className="mt-6 pt-6 border-t border-neutral-800 space-y-4">
        <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
          Semantic Sentiment
        </h5>
        <div className="space-y-3 font-mono text-xs">
          <div
            onClick={() => onSelectSentiment?.('Neutral')}
            className="group cursor-pointer hover:bg-neutral-900/60 p-2 rounded-xl transition-colors"
          >
            <div className="flex justify-between mb-1.5">
              <span className="text-neutral-300 group-hover:text-white transition-colors">
                Neutral Context
              </span>
              <span className="font-bold text-indigo-400">58%</span>
            </div>
            <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full"
                style={{ width: '58%' }}
              />
            </div>
          </div>

          <div
            onClick={() => onSelectSentiment?.('Aggressive')}
            className="group cursor-pointer hover:bg-neutral-900/60 p-2 rounded-xl transition-colors"
          >
            <div className="flex justify-between mb-1.5">
              <span className="text-neutral-300 group-hover:text-white transition-colors">
                Aggressive Vector
              </span>
              <span className="font-bold text-rose-400">24%</span>
            </div>
            <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full"
                style={{ width: '24%' }}
              />
            </div>
          </div>

          <div
            onClick={() => onSelectSentiment?.('Urgency')}
            className="group cursor-pointer hover:bg-neutral-900/60 p-2 rounded-xl transition-colors"
          >
            <div className="flex justify-between mb-1.5">
              <span className="text-neutral-300 group-hover:text-white transition-colors">
                Urgency Flag
              </span>
              <span className="font-bold text-amber-400">18%</span>
            </div>
            <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: '18%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
