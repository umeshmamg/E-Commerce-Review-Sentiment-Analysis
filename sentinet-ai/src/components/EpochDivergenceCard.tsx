import React from 'react';

export const EpochDivergenceCard: React.FC = () => {
  return (
    <div className="bento-card p-6 relative overflow-hidden flex flex-col justify-between h-full min-h-[220px]">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-wider">
            Epoch Divergence
          </span>
          <h5 className="text-3xl font-bold text-white mt-1.5 font-mono">0.0034</h5>
        </div>
        <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold">
          Low Risk
        </span>
      </div>

      <div className="mt-4 flex-grow">
        <div className="h-24 w-full sparkline-container">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="divGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.25 }} />
                <stop offset="100%" style={{ stopColor: 'transparent', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path
              className="text-emerald-400"
              d="M0 50 L 40 45 L 80 55 L 120 48 L 160 52 L 200 45 L 240 50 L 280 42 L 320 48 L 360 45 L 400 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 50 L 40 45 L 80 55 L 120 48 L 160 52 L 200 45 L 240 50 L 280 42 L 320 48 L 360 45 L 400 50 V 100 H 0 Z"
              fill="url(#divGrad)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
