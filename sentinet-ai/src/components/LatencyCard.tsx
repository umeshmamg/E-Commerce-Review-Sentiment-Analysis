import React, { useState, useEffect } from 'react';

export const LatencyCard: React.FC = () => {
  const [latency, setLatency] = useState(12.4);
  const [isLive, setIsLive] = useState(false);
  const [timeframe, setTimeframe] = useState<'1h' | '24h' | '7d'>('24h');

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.5) * 0.8;
      setLatency((prev) => Number((Math.max(8.0, Math.min(22.0, prev + delta))).toFixed(1)));
    }, 1200);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="bento-card p-6 relative overflow-hidden flex flex-col justify-between h-full min-h-[220px]">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-wider">
            System Latency (P99)
          </span>
          <div className="flex items-baseline gap-3 mt-1.5">
            <h5 className="text-3xl font-bold text-white font-mono">{latency}ms</h5>
            <button
              onClick={() => setIsLive(!isLive)}
              className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border transition-all ${
                isLive
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 animate-pulse font-bold'
                  : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:bg-neutral-700'
              }`}
            >
              {isLive ? '● Streaming' : 'Live Stream'}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-neutral-900 rounded-full p-1 border border-neutral-800 text-[10px] font-mono">
            {(['1h', '24h', '7d'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-0.5 rounded-full transition-all ${
                  timeframe === tf ? 'bg-indigo-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
            Optimal
          </span>
        </div>
      </div>

      <div className="mt-4 flex-grow">
        <div className="h-24 w-full sparkline-container">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="latGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#6366f1', stopOpacity: 0.35 }} />
                <stop offset="100%" style={{ stopColor: 'transparent', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path
              className="text-indigo-400 animate-pulse"
              d="M0 60 C 50 20, 80 80, 120 40 S 180 10, 240 50 S 320 80, 400 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M0 60 C 50 20, 80 80, 120 40 S 180 10, 240 50 S 320 80, 400 30 V 100 H 0 Z"
              fill="url(#latGrad)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
