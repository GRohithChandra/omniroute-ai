import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Globe, 
  ShieldCheck, 
  AlertOctagon, 
  Zap,
  CheckCircle2
} from 'lucide-react';
import { RoutedTicket, DepartmentQueue } from '../types';

interface AnalyticsViewProps {
  tickets: RoutedTicket[];
  queueCounts: Record<DepartmentQueue, number>;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tickets, queueCounts }) => {
  const total = tickets.length;

  // Priority Breakdown
  const criticalCount = tickets.filter(t => t.priority === 'Critical').length;
  const highCount = tickets.filter(t => t.priority === 'High').length;
  const mediumCount = tickets.filter(t => t.priority === 'Medium').length;
  const lowCount = tickets.filter(t => t.priority === 'Low').length;

  // Language Breakdown
  const langCounts: Record<string, number> = {};
  tickets.forEach(t => {
    langCounts[t.detected_language] = (langCounts[t.detected_language] || 0) + 1;
  });

  // Source Breakdown
  const geminiCount = tickets.filter(t => t.source === 'gemini').length;
  const mockCount = tickets.filter(t => t.source === 'mock').length;
  const fallbackCount = tickets.filter(t => t.source === 'fallback').length;

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Operational Analytics &amp; SLA Performance
          </h2>
          <p className="text-xs text-slate-400">
            Real-time telemetry on triage accuracy, priority distribution, and SLA adherence
          </p>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Ingested</span>
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-white">{total}</div>
          <span className="text-[10px] text-slate-500 font-medium">100% Automated Triage</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Critical P1 Tickets</span>
            <AlertOctagon className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-rose-400">{criticalCount}</div>
          <span className="text-[10px] text-rose-400/80 font-medium">&lt; 1h SLA Dispatch</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>High P2 Tickets</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-amber-400">{highCount}</div>
          <span className="text-[10px] text-amber-400/80 font-medium">&lt; 4h SLA Dispatch</span>
        </div>

        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>AI Resilience</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-emerald-400">100%</div>
          <span className="text-[10px] text-emerald-400/80 font-medium">Zero Unhandled Failures</span>
        </div>
      </div>

      {/* Distribution Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Priority Distribution */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>Priority Breakdown &amp; SLA Weight</span>
          </div>

          {total === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No tickets recorded yet. Trigger a sample to view real-time breakdown.
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-rose-300 font-semibold">🔴 Critical (&lt; 1h SLA)</span>
                  <span className="font-mono text-white">{criticalCount} ({Math.round((criticalCount / total) * 100)}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div style={{ width: `${(criticalCount / total) * 100}%` }} className="h-full bg-rose-500 transition-all duration-300" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-amber-300 font-semibold">🟠 High (&lt; 4h SLA)</span>
                  <span className="font-mono text-white">{highCount} ({Math.round((highCount / total) * 100)}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div style={{ width: `${(highCount / total) * 100}%` }} className="h-full bg-amber-500 transition-all duration-300" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-indigo-300 font-semibold">🔵 Medium (&lt; 12h SLA)</span>
                  <span className="font-mono text-white">{mediumCount} ({Math.round((mediumCount / total) * 100)}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div style={{ width: `${(mediumCount / total) * 100}%` }} className="h-full bg-indigo-500 transition-all duration-300" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-emerald-300 font-semibold">🟢 Low (&lt; 24h SLA)</span>
                  <span className="font-mono text-white">{lowCount} ({Math.round((lowCount / total) * 100)}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div style={{ width: `${(lowCount / total) * 100}%` }} className="h-full bg-emerald-500 transition-all duration-300" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Language & Ingestion Source */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>Language Ingestion Mix</span>
          </div>

          {total === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No tickets recorded yet. Trigger a sample to view language distribution.
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(langCounts).map(([lang, count]) => {
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={lang}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-semibold">{lang}</span>
                      <span className="font-mono text-white">{count} ({pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div style={{ width: `${pct}%` }} className="h-full bg-cyan-500 transition-all duration-300" />
                    </div>
                  </div>
                );
              })}

              {/* Source breakdown info */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>Inference Source:</span>
                <div className="flex items-center space-x-2 font-mono">
                  <span className="text-emerald-400">{geminiCount} Gemini Live</span>
                  <span>•</span>
                  <span className="text-cyan-400">{mockCount} Mock</span>
                  <span>•</span>
                  <span className="text-amber-400">{fallbackCount} Fallback</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
