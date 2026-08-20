import React, { useState } from 'react';

export const SettingsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'account' | 'keys' | 'system'>('account');
  
  // Account state
  const [name, setName] = useState('Umesh Mamgai');
  const [email, setEmail] = useState('umeshmamgai780@gmail.com');
  const [role, setRole] = useState('Lead AI Security Engineer');
  const [phone, setPhone] = useState('+91 98765 43210');
  
  // API Keys state
  const [apiKey, setApiKey] = useState('••••••••••••••••••••••••••••••••••••');
  const [showKey, setShowKey] = useState(false);
  const [retrainToken, setRetrainToken] = useState('tok_live_sentinet_9029a1b83d1c');

  // System/SLA state
  const [slaTarget, setSlaTarget] = useState('15.0');
  const [quantization, setQuantization] = useState('INT8');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = () => {
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl pb-12">
      {/* Title Header */}
      <div className="border-b border-neutral-800 pb-6">
        <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider font-bold">
          Console Customization & Identity
        </span>
        <h3 className="text-3xl font-bold text-white mt-1">System Settings</h3>
      </div>

      {/* Tab Selector */}
      <div className="flex border-b border-neutral-800 font-mono text-xs gap-6 pb-px">
        <button
          onClick={() => setActiveSubTab('account')}
          className={`pb-3 px-1 transition-all border-b-2 font-bold cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'account'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <span className="material-symbols-outlined text-sm">person</span>
          Account Settings
        </button>
        <button
          onClick={() => setActiveSubTab('keys')}
          className={`pb-3 px-1 transition-all border-b-2 font-bold cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'keys'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <span className="material-symbols-outlined text-sm">key</span>
          API Keys & Tokens
        </button>
        <button
          onClick={() => setActiveSubTab('system')}
          className={`pb-3 px-1 transition-all border-b-2 font-bold cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'system'
              ? 'border-indigo-500 text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <span className="material-symbols-outlined text-sm">settings</span>
          SLA & System Configuration
        </button>
      </div>

      {/* Main Settings Card */}
      <div className="bento-card rounded-2xl p-8 border border-neutral-800 space-y-6">
        
        {/* TAB 1: ACCOUNT SETTINGS */}
        {activeSubTab === 'account' && (
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Profile Details
            </h4>

            {/* Profile Avatar Selection Row */}
            <div className="flex items-center gap-6 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800">
              <div className="relative w-20 h-20 rounded-full border border-neutral-700 p-0.5 overflow-hidden ring-4 ring-indigo-500/20">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZe0qT8x-DMCkDECBJIaGzTT8XJXX51xdRV0tLvzOXCFedpEGi9vEXTDIP8lKx1seHP9Dx_jqi9P6EYjV-Wc99AhdOO1S6GFw7kKudMrnK-qGjH4gRkTQCakbXysC9G65Ok7EntuKMEiIoauPGo3ozjU9O6LqRz9xr7gB0iTUjdJ-jR-_tBbO4Nls-b1aJ7m73snPJT5v7LiFOuKGU8DnlloJ8hLCQuCl2syaMVcx51Ddh4oAaTQn0UgS7n1lbLD7Fg5kuk7hm5yyB"
                  alt="User Profile Avatar"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-white font-mono">Avatar Upload</p>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-[10px] font-bold border border-neutral-700 cursor-pointer">
                    Change Photo
                  </button>
                  <button className="px-4 py-1.5 rounded-lg bg-transparent hover:bg-neutral-900 text-rose-400 font-mono text-[10px] font-bold cursor-pointer">
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Account Information Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="flex flex-col gap-2">
                <label className="text-neutral-400 font-bold">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-neutral-400 font-bold">Contact Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-neutral-400 font-bold">Workspace Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-neutral-400 font-bold">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 focus:border-indigo-500/50 rounded-xl px-4 py-3 text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: API KEYS & TOKENS */}
        {activeSubTab === 'keys' && (
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Security Tokens & Access Keys
            </h4>

            {/* Gemini API Key */}
            <div className="space-y-4 font-mono text-xs">
              <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">Gemini API Key</p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">
                      Required for live fallback reasoning models.
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/20">
                    INJECTED
                  </span>
                </div>
                
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-indigo-500/50 rounded-xl pl-4 pr-12 py-3 text-white focus:outline-none font-mono text-xs"
                  />
                  <button
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">
                      {showKey ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Developer Retrain Endpoint Token */}
              <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">Client Retraining Token</p>
                    <p className="text-neutral-400 text-[11px] mt-0.5">
                      Authenticates automated pipeline trigger runs.
                    </p>
                  </div>
                  <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer">
                    <span className="material-symbols-outlined text-xs">sync</span>
                    Regenerate
                  </button>
                </div>
                <input
                  type="text"
                  readOnly
                  value={retrainToken}
                  className="w-full bg-neutral-950 border border-neutral-800/80 rounded-xl px-4 py-3 text-neutral-400 focus:outline-none select-all"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SLA & SYSTEM SETTINGS */}
        {activeSubTab === 'system' && (
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Diagnostic Thresholds & Alerts
            </h4>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center bg-neutral-900/40 p-4 rounded-xl border border-neutral-800">
                <div>
                  <p className="font-bold text-white">Target P99 Latency SLA (ms)</p>
                  <p className="text-neutral-400 text-[11px] mt-0.5">
                    Triggers automatic alerts if execution exceeds target.
                  </p>
                </div>
                <input
                  type="text"
                  value={slaTarget}
                  onChange={(e) => setSlaTarget(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-right font-bold text-indigo-400 w-24 focus:outline-none focus:border-indigo-500/50"
                />
              </div>

              <div className="flex justify-between items-center bg-neutral-900/40 p-4 rounded-xl border border-neutral-800">
                <div>
                  <p className="font-bold text-white">Default Model Quantization</p>
                  <p className="text-neutral-400 text-[11px] mt-0.5">
                    Applied to retrained weights in Retrain Suite.
                  </p>
                </div>
                <select
                  value={quantization}
                  onChange={(e) => setQuantization(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-right font-bold text-indigo-400 focus:outline-none cursor-pointer focus:border-indigo-500/50"
                >
                  <option value="INT8">INT8 (Low Latency)</option>
                  <option value="FP16">FP16 (Balanced)</option>
                  <option value="BF16">BF16 (High Dynamic)</option>
                </select>
              </div>

              <div className="flex justify-between items-center bg-neutral-900/40 p-4 rounded-xl border border-neutral-800">
                <div>
                  <p className="font-bold text-white">Email Anomaly Notifications</p>
                  <p className="text-neutral-400 text-[11px] mt-0.5">
                    Send alerts to {email}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-5 h-5 accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Global Action Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-neutral-800">
          {savedMessage && (
            <span className="text-xs font-mono text-emerald-400 font-bold animate-pulse">
              ✓ Preferences saved successfully.
            </span>
          )}
          <button
            onClick={handleSave}
            className="ml-auto px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-mono text-xs font-bold hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
