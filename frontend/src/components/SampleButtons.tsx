import React from 'react';
import { Sparkles, Send, Copy, Check, Clock } from 'lucide-react';
import { SamplePreset } from '../types';

interface SampleButtonsProps {
  samples: SamplePreset[];
  onSelectSample: (text: string) => void;
  onInstantRoute: (text: string) => void;
  loading: boolean;
}

export const SampleButtons: React.FC<SampleButtonsProps> = ({
  samples,
  onSelectSample,
  onInstantRoute,
  loading
}) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, sample: SamplePreset) => {
    e.stopPropagation();
    navigator.clipboard.writeText(sample.text);
    setCopiedId(sample.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const getPriorityBadgeClass = (prio: string) => {
    switch (prio) {
      case 'Critical':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'High':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'Medium':
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30';
      default:
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            E-Commerce Benchmark Scenarios (1-Click Test Cases)
          </h3>
        </div>
        <span className="text-[11px] text-slate-400">Click to autofill or run instant triage & SLA assignment</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {samples.map((sample, idx) => {
          return (
            <div
              key={sample.id}
              id={`sample-preset-${idx + 1}`}
              className="group bg-slate-900/70 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700/80 rounded-xl p-3 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            >
              <div className="space-y-1.5">
                {/* Header: Flag, Label & Copy */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 min-w-0">
                    <span className="text-sm shrink-0" role="img" aria-label={sample.language}>
                      {sample.flag}
                    </span>
                    <span className="text-xs font-bold text-slate-200 truncate">
                      {sample.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, sample)}
                    title="Copy complaint text"
                    className="text-slate-500 hover:text-slate-300 p-0.5 rounded transition-colors shrink-0"
                  >
                    {copiedId === sample.id ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>

                {/* Priority & SLA indicator */}
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span className={`px-1.5 py-0.2 rounded border font-semibold ${getPriorityBadgeClass(sample.expectedPriority)}`}>
                    {sample.expectedPriority}
                  </span>
                  {sample.sla && (
                    <span className="text-slate-400 flex items-center gap-0.5 font-mono text-[10px]">
                      <Clock className="w-2.5 h-2.5 text-slate-500" /> {sample.sla}
                    </span>
                  )}
                </div>

                {/* Complaint Preview */}
                <p 
                  onClick={() => onSelectSample(sample.text)}
                  className="text-xs text-slate-300/90 italic line-clamp-2 cursor-pointer hover:text-cyan-300 transition-colors my-1 font-sans"
                  title="Click to fill into textarea"
                >
                  "{sample.text}"
                </p>
              </div>

              {/* Actions */}
              <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectSample(sample.text)}
                  className="flex-1 text-[11px] font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 py-1 px-2 rounded-lg border border-slate-700/50 transition-colors"
                >
                  Fill Text
                </button>
                <button
                  type="button"
                  id={`btn-instant-route-${idx + 1}`}
                  disabled={loading}
                  onClick={() => onInstantRoute(sample.text)}
                  className="flex items-center justify-center gap-1 text-[11px] font-semibold text-white bg-gradient-to-r from-cyan-600 to-brand-600 hover:from-cyan-500 hover:to-brand-500 py-1 px-2.5 rounded-lg shadow-sm transition-all disabled:opacity-50"
                  title="Run instant classification and routing"
                >
                  <Send className="w-2.5 h-2.5" />
                  <span>Route</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
