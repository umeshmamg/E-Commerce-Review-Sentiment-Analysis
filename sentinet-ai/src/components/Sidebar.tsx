import React from 'react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedModelName: string;
  onOpenModelSelector: () => void;
  onOpenSettings: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedModelName,
  onOpenModelSelector,
  onOpenSettings,
}) => {
  return (
    <aside className="w-[280px] h-screen fixed left-0 top-0 bg-neutral-950/95 backdrop-blur-2xl border-r border-neutral-800/80 shadow-2xl flex flex-col py-8 z-[60]">
      {/* Brand Header */}
      <div className="px-8 mb-8 flex items-center gap-3">
        <div className="w-9 h-9 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold font-mono text-lg shadow-lg shadow-indigo-500/30">
          S
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Sentinet AI</h1>
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
            INTELLIGENCE LAYER
          </p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-grow space-y-1.5 px-4 font-mono">
        <button
          onClick={() => setActiveTab('home')}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'home'
              ? 'text-white bg-indigo-600 font-bold shadow-lg shadow-indigo-500/25'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">dashboard</span>
          <span>Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('playground')}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'playground'
              ? 'text-white bg-indigo-600 font-bold shadow-lg shadow-indigo-500/25'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">science</span>
          <span>Review Analysis</span>
        </button>

        <button
          onClick={() => setActiveTab('diagnostics')}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'diagnostics'
              ? 'text-white bg-indigo-600 font-bold shadow-lg shadow-indigo-500/25'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">monitoring</span>
          <span>Diagnostics</span>
        </button>

        <button
          onClick={() => setActiveTab('explorer')}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'explorer'
              ? 'text-white bg-indigo-600 font-bold shadow-lg shadow-indigo-500/25'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">travel_explore</span>
          <span>Explorer Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('datahub')}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'datahub'
              ? 'text-white bg-indigo-600 font-bold shadow-lg shadow-indigo-500/25'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">database</span>
          <span>Data Hub</span>
        </button>
      </nav>

      {/* Model Action Selector */}
      <div className="px-4 mb-6">
        <button
          onClick={onOpenModelSelector}
          className="w-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-200 font-bold py-3 px-4 rounded-2xl text-xs font-mono transition-all hover:bg-neutral-800 flex items-center justify-between shadow-inner"
        >
          <span className="truncate mr-1">{selectedModelName} Active</span>
          <span className="material-symbols-outlined text-sm text-indigo-400">unfold_more</span>
        </button>
      </div>

      {/* Bottom Settings & Logout */}
      <div className="border-t border-neutral-800/80 pt-4 space-y-1 px-4 font-mono">
        <button
          onClick={() => {
            setActiveTab('settings');
            onOpenSettings();
          }}
          className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all text-sm font-medium text-left ${
            activeTab === 'settings'
              ? 'text-white bg-neutral-900 font-bold border border-neutral-800'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <span className="material-symbols-outlined mr-3 text-lg">settings</span>
          <span>System Settings</span>
        </button>

        <button
          onClick={() => alert('Logged out safely. Session state preserved.')}
          className="w-full flex items-center px-4 py-3 rounded-2xl hover:bg-rose-500/10 transition-all text-neutral-400 hover:text-rose-400 text-sm font-medium text-left"
        >
          <span className="material-symbols-outlined mr-3 text-lg">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
