import React from 'react';

interface NotificationsDrawerProps {
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ onClose }) => {
  const alerts = [
    {
      id: 1,
      title: 'P99 Latency Anomaly Cleared',
      description: 'System Latency returned to 12.4ms across all US-East deployment regions.',
      time: '2 mins ago',
      type: 'success',
    },
    {
      id: 2,
      title: 'Adversarial Prompt Vector Detected',
      description: 'Sentinel-Lite v4 flagged suspicious token attempt on /api/v2/auth.',
      time: '14 mins ago',
      type: 'warning',
    },
    {
      id: 3,
      title: 'Model v2.4-STABLE Weight Validation',
      description: 'Epoch divergence converged at 0.0034. All diagnostic checks passed green.',
      time: '1 hour ago',
      type: 'info',
    },
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-[100] w-80 bg-[#10131a] border-l border-white/10 shadow-2xl p-6 flex flex-col gap-6 animate-slide-left">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#adc6ff]">notifications</span>
          <h3 className="text-base font-bold text-white">Telemetry Alerts</h3>
        </div>
        <button
          onClick={onClose}
          className="text-[#c2c6d6] hover:text-white p-1 rounded-lg hover:bg-white/5"
        >
          ✕
        </button>
      </div>

      <div className="space-y-3 flex-grow overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5 hover:bg-white/[0.04] transition-all"
          >
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white">{alert.title}</span>
              <span className="text-[10px] font-mono text-[#c2c6d6]/50">{alert.time}</span>
            </div>
            <p className="text-xs text-[#c2c6d6]/80 leading-snug">{alert.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
