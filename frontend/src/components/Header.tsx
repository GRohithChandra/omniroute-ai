import React from 'react';
import { 
  ShoppingBag, 
  Cpu, 
  RotateCcw, 
  HelpCircle, 
  Sparkles, 
  Home, 
  Send, 
  Workflow, 
  BarChart3,
  Clock
} from 'lucide-react';
import { BackendHealthResponse, ActiveTab } from '../types';

interface HeaderProps {
  health: BackendHealthResponse | null;
  totalRouted: number;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onReset: () => void;
  onOpenArch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  health,
  totalRouted,
  activeTab,
  onSelectTab,
  onReset,
  onOpenArch
}) => {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        
        {/* Brand & Logo */}
        <div className="flex items-center space-x-3">
          <div 
            onClick={() => onSelectTab('home')}
            className="cursor-pointer relative flex items-center space-x-3 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-brand-500 to-indigo-500 p-[1.5px] shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-extrabold tracking-tight text-white font-sans flex items-center gap-1.5">
                  OmniRoute <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-brand-400 to-indigo-400">AI</span>
                </h1>
                <span className="px-2 py-0.2 text-[9px] font-bold tracking-wide uppercase bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 rounded-full">
                  E-Commerce Triage
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                Multilingual Support &amp; Dynamic SLA Engine
              </p>
            </div>
          </div>
        </div>

        {/* Center Tab Navigation Bar */}
        <nav className="flex items-center space-x-1 bg-slate-900/90 border border-slate-800 p-1 rounded-xl shadow-inner self-start md:self-auto">
          <button
            id="tab-btn-home"
            onClick={() => onSelectTab('home')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-cyan-600 to-brand-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>

          <button
            id="tab-btn-triage"
            onClick={() => onSelectTab('triage')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'triage'
                ? 'bg-gradient-to-r from-cyan-600 to-brand-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Triage Console</span>
            {totalRouted > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] font-mono font-extrabold rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                {totalRouted}
              </span>
            )}
          </button>

          <button
            id="tab-btn-departments"
            onClick={() => onSelectTab('departments')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'departments'
                ? 'bg-gradient-to-r from-cyan-600 to-brand-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Departments (6)</span>
          </button>

          <button
            id="tab-btn-analytics"
            onClick={() => onSelectTab('analytics')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'analytics'
                ? 'bg-gradient-to-r from-cyan-600 to-brand-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Analytics</span>
          </button>
        </nav>

        {/* Right Status & Quick Actions */}
        <div className="flex items-center space-x-2">
          
          {/* Live Engine Status */}
          <div className="hidden sm:flex items-center space-x-1.5 bg-slate-900/90 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs">
            {health?.gemini_configured ? (
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <Sparkles className="w-3.5 h-3.5" /> Gemini Flash Active
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
                <Cpu className="w-3.5 h-3.5" /> Pre-Cached Mock
              </span>
            )}
          </div>

          {/* Architecture Modal Button */}
          <button
            onClick={onOpenArch}
            className="flex items-center space-x-1 bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all shadow-sm active:scale-95 border border-slate-700"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Triage Logic</span>
          </button>

          {/* Reset Stats */}
          <button
            onClick={onReset}
            title="Reset queue counters and ticket history"
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-lg transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </header>
  );
};
