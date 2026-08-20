import React, { useState } from 'react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenNotifications,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'home':
        return 'Executive Dashboard';
      case 'playground':
        return 'Review Analysis';
      case 'diagnostics':
        return 'Performance Analysis';
      case 'explorer':
        return 'Explorer Dashboard';
      case 'datahub':
        return 'Data Hub';
      case 'settings':
        return 'System Settings';
      default:
        return 'Executive Dashboard';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 h-20 bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-800/80 flex justify-between items-center px-8 pl-[304px] z-50">
      <div className="flex items-center gap-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">{getPageTitle()}</h2>
        <div className="hidden lg:flex items-center space-x-6 font-mono text-xs">
          <button
            onClick={() => setActiveTab('diagnostics')}
            className={`transition-all ${
              activeTab === 'diagnostics' ? 'text-indigo-400 font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Models
          </button>
          <button
            onClick={() => setActiveTab('playground')}
            className={`transition-all ${
              activeTab === 'playground' ? 'text-indigo-400 font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Integrations
          </button>
          <button
            onClick={() => setActiveTab('explorer')}
            className={`transition-all ${
              activeTab === 'explorer' ? 'text-indigo-400 font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Docs
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search Input */}
        <div className="relative group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompts..."
            className="bg-neutral-900 border border-neutral-800 rounded-full py-2 pl-10 pr-4 text-xs font-mono text-white placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500/50 w-60 md:w-72 transition-all"
          />
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 text-lg pointer-events-none">
            search
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 border-l border-neutral-800 pl-4 relative">
          <button
            onClick={onOpenNotifications}
            title="Notifications & System Alerts"
            className="relative material-symbols-outlined text-neutral-400 hover:text-white transition-all p-2 rounded-full hover:bg-neutral-900"
          >
            notifications
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
          </button>

          <button
            onClick={() => alert('Dark mode is active.')}
            title="Toggle Visual Theme"
            className="material-symbols-outlined text-neutral-400 hover:text-white transition-all p-2 rounded-full hover:bg-neutral-900"
          >
            dark_mode
          </button>

          {/* User Profile Avatar */}
          <div className="relative">
            <div
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-10 h-10 rounded-full border border-neutral-700 p-0.5 overflow-hidden ring-2 ring-indigo-500/20 cursor-pointer hover:ring-indigo-500/50 transition-all"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZe0qT8x-DMCkDECBJIaGzTT8XJXX51xdRV0tLvzOXCFedpEGi9vEXTDIP8lKx1seHP9Dx_jqi9P6EYjV-Wc99AhdOO1S6GFw7kKudMrnK-qGjH4gRkTQCakbXysC9G65Ok7EntuKMEiIoauPGo3ozjU9O6LqRz9xr7gB0iTUjdJ-jR-_tBbO4Nls-b1aJ7m73snPJT5v7LiFOuKGU8DnlloJ8hLCQuCl2syaMVcx51Ddh4oAaTQn0UgS7n1lbLD7Fg5kuk7hm5yyB"
                alt="User Profile Avatar"
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-64 bento-card p-4 shadow-2xl border border-neutral-800 z-50 text-xs">
                <div className="pb-3 border-b border-neutral-800 mb-3">
                  <p className="font-bold text-white">Umesh Mamgai</p>
                  <p className="text-neutral-400 truncate">umeshmamgai780@gmail.com</p>
                  <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-[10px] font-bold border border-indigo-500/20">
                    Lead AI Security Engineer
                  </span>
                </div>
                <div className="space-y-1 font-mono">
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">settings</span>
                    Account Settings
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">key</span>
                    API Keys & Tokens
                  </button>
                  <button
                    onClick={() => setShowProfileMenu(false)}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-rose-400 transition-all flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span>
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
