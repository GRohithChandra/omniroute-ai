import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Cpu, 
  ShieldAlert, 
  Clock, 
  Layers, 
  Gauge, 
  Copy, 
  Check, 
  Globe,
  Building2,
  AlertCircle,
  Timer,
  AlertOctagon
} from 'lucide-react';
import { RoutedTicket } from '../types';

interface ResultCardProps {
  ticket: RoutedTicket | null;
  loading: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ ticket, loading }) => {
  const [copied, setCopied] = React.useState(false);

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-8 border border-cyan-500/30 flex flex-col items-center justify-center text-center space-y-4 min-h-[380px] animate-pulse">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-cyan-400 animate-spin" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
          </span>
        </div>
        <div className="space-y-1 max-w-sm">
          <h4 className="text-sm font-bold text-white">
            Triaging E-Commerce Complaint & Evaluating SLA...
          </h4>
          <p className="text-xs text-slate-400">
            Language Translation → Risk & Severity Analysis → Priority Justification → Desk Dispatch
          </p>
        </div>
        <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-500 via-brand-500 to-indigo-400 animate-shimmer w-full" />
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="glass-panel rounded-2xl p-8 border border-slate-800/80 flex flex-col items-center justify-center text-center space-y-3 min-h-[380px]">
        <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
          <Layers className="w-6 h-6" />
        </div>
        <div className="space-y-1 max-w-xs">
          <h4 className="text-sm font-bold text-slate-300">
            Awaiting Customer Complaint
          </h4>
          <p className="text-xs text-slate-500">
            Select a sample benchmark above or input customer text to see live classification, priority rationale, and desk assignment.
          </p>
        </div>
      </div>
    );
  }

  const handleCopyId = () => {
    navigator.clipboard.writeText(ticket.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const getLanguageMeta = (lang: string) => {
    switch (lang) {
      case 'Hindi':
        return { flag: '🇮🇳', name: 'Hindi', color: 'text-orange-400 bg-orange-500/10 border-orange-500/30' };
      case 'Spanish':
        return { flag: '🇪🇸', name: 'Spanish', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' };
      case 'English':
        return { flag: '🇬🇧', name: 'English', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' };
      default:
        return { flag: '⚠️', name: 'Unsupported (Fallback)', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
    }
  };

  const getPriorityMeta = (prio: string) => {
    switch (prio) {
      case 'Critical':
        return { 
          badgeClass: 'bg-rose-500/20 border-rose-500/50 text-rose-300 badge-glow-rose', 
          dot: 'bg-rose-500',
          title: 'CRITICAL PRIORITY',
          slaColor: 'text-rose-400 bg-rose-950/60 border-rose-500/40'
        };
      case 'High':
        return { 
          badgeClass: 'bg-amber-500/20 border-amber-500/50 text-amber-300 badge-glow-amber', 
          dot: 'bg-amber-500',
          title: 'HIGH PRIORITY',
          slaColor: 'text-amber-400 bg-amber-950/60 border-amber-500/40'
        };
      case 'Medium':
        return { 
          badgeClass: 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300 badge-glow-purple', 
          dot: 'bg-indigo-500',
          title: 'MEDIUM PRIORITY',
          slaColor: 'text-indigo-400 bg-indigo-950/60 border-indigo-500/40'
        };
      default:
        return { 
          badgeClass: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 badge-glow-emerald', 
          dot: 'bg-emerald-500',
          title: 'LOW PRIORITY',
          slaColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
        };
    }
  };

  const getDeptColor = (dept: string) => {
    switch (dept) {
      case 'Payments & Refunds Desk':
        return 'text-cyan-300 bg-cyan-950/40 border-cyan-500/40 badge-glow-blue';
      case 'Logistics & Delivery Cell':
        return 'text-indigo-300 bg-indigo-950/40 border-indigo-500/40 badge-glow-purple';
      case 'Returns & Quality Assurance':
        return 'text-emerald-300 bg-emerald-950/40 border-emerald-500/40 badge-glow-emerald';
      case 'Trust, Safety & Security':
        return 'text-purple-300 bg-purple-950/40 border-purple-500/40 badge-glow-purple';
      case 'Customer Care & Shopping Assist':
        return 'text-blue-300 bg-blue-950/40 border-blue-500/40 badge-glow-blue';
      default:
        return 'text-rose-300 bg-rose-950/40 border-rose-500/40 badge-glow-rose';
    }
  };

  const langMeta = getLanguageMeta(ticket.detected_language);
  const prioMeta = getPriorityMeta(ticket.priority);
  const confPct = Math.round(ticket.confidence * 100);

  return (
    <div 
      id="triage-result-card" 
      className="glass-panel-glow rounded-2xl p-5 border border-cyan-500/30 space-y-4 animate-slide-up shadow-2xl relative"
    >
      {/* Top Header: ID, Source, Timestamp */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
        
        {/* Ticket ID */}
        <div className="flex items-center space-x-2">
          <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Ticket:</span>
          <button
            onClick={handleCopyId}
            className="flex items-center space-x-1 font-mono text-xs font-bold text-white bg-slate-900/90 hover:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-700/80 transition-colors"
            title="Click to copy ID"
          >
            <span>{ticket.id}</span>
            {copied ? (
              <Check className="w-3 h-3 text-emerald-400" />
            ) : (
              <Copy className="w-3 h-3 text-slate-400" />
            )}
          </button>
        </div>

        {/* Source & Timestamp */}
        <div className="flex items-center space-x-2">
          {ticket.source === 'gemini' && (
            <span className="inline-flex items-center space-x-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
              <span>Tier-1: Gemini Live</span>
            </span>
          )}
          {ticket.source === 'mock' && (
            <span className="inline-flex items-center space-x-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
              <Cpu className="w-2.5 h-2.5 text-cyan-400" />
              <span>Tier-2: Cached Mock</span>
            </span>
          )}
          {ticket.source === 'fallback' && (
            <span className="inline-flex items-center space-x-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300">
              <ShieldAlert className="w-2.5 h-2.5 text-amber-400" />
              <span>Tier-3: Fallback</span>
            </span>
          )}

          <span className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
            <Clock className="w-2.5 h-2.5" />
            <span>{ticket.timestamp}</span>
          </span>
        </div>

      </div>

      {/* Priority & SLA Target Banner (Key E-Commerce Feature) */}
      <div className="bg-slate-900/90 rounded-xl p-3.5 border border-slate-800 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          
          {/* Priority Level */}
          <div className="flex items-center space-x-2">
            <div className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold ${prioMeta.badgeClass}`}>
              <span className={`w-2 h-2 rounded-full ${prioMeta.dot} animate-pulse`} />
              <span>{prioMeta.title}</span>
            </div>
          </div>

          {/* SLA Target */}
          <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold font-mono ${prioMeta.slaColor}`}>
            <Timer className="w-3.5 h-3.5" />
            <span>Resolution SLA: {ticket.sla_target}</span>
          </div>

        </div>

        {/* Dynamic Priority Rationale */}
        <div className="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 flex items-start space-x-2">
          <AlertOctagon className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-cyan-300">Priority Assessment: </span>
            <span className="text-slate-200">{ticket.priority_reason}</span>
          </div>
        </div>
      </div>

      {/* Language & Translation Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        
        {/* Original Input */}
        <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-800/80 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-400" /> Customer Language
            </span>
            <span className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${langMeta.color}`}>
              {langMeta.flag} {langMeta.name}
            </span>
          </div>
          <p className="text-xs text-slate-200 font-sans italic bg-slate-950/50 p-2 rounded-lg border border-slate-800/50 line-clamp-3">
            "{ticket.original_complaint || ticket.translated_text}"
          </p>
        </div>

        {/* English Translation */}
        <div className="bg-slate-900/80 rounded-xl p-3 border border-cyan-500/20 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-300 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-cyan-400" /> Standardized English
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
              Ready for Agent
            </span>
          </div>
          <p className="text-xs text-white font-medium bg-cyan-950/20 p-2 rounded-lg border border-cyan-500/30 line-clamp-3">
            "{ticket.translated_text}"
          </p>
        </div>

      </div>

      {/* Routing & Decision Section */}
      <div className="bg-slate-900/90 rounded-xl p-3.5 border border-slate-800 space-y-2.5">
        
        <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center justify-between">
          <span>AI Issue Classification ➔ Deterministic Desk Dispatch</span>
          <span className="text-slate-500 font-normal">Auditable Rules</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          
          {/* Category */}
          <div className="flex-1 space-y-0.5">
            <span className="text-[10px] text-slate-400">1. E-Commerce Category (AI)</span>
            <div className="text-xs font-bold text-white bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-700/80 flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>{ticket.complaint_category}</span>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden sm:flex items-center justify-center pt-3 text-slate-500">
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </div>

          {/* Routed Desk */}
          <div className="flex-1 space-y-0.5">
            <span className="text-[10px] text-slate-400">2. Assigned Desk (Rule Engine)</span>
            <div className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border flex items-center space-x-2 ${getDeptColor(ticket.routed_department)}`}>
              <Building2 className="w-3.5 h-3.5" />
              <span className="truncate">{ticket.routed_department}</span>
            </div>
          </div>

        </div>

      </div>

      {/* Confidence Score Bar */}
      <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-800/80 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium flex items-center gap-1">
            <Gauge className="w-3 h-3 text-slate-400" /> AI Classification Confidence
          </span>
          <span className="font-mono font-bold text-white text-xs">{confPct}%</span>
        </div>

        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            style={{ width: `${confPct}%` }}
            className={`h-full transition-all duration-300 ${
              confPct >= 80 ? 'bg-emerald-500' : confPct >= 65 ? 'bg-amber-500' : 'bg-rose-500'
            }`}
          />
        </div>
      </div>

      {/* Fallback Callout */}
      {ticket.routed_department === 'Escalation Cell & Manual Review' && (
        <div className="bg-rose-950/40 border border-rose-500/40 rounded-xl p-3 flex items-start space-x-2.5 text-xs text-rose-200">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rose-300">Escalation Cell Safe Harbor: </span>
            {ticket.detected_language === 'Unsupported' 
              ? 'Language detected is outside standard English/Hindi/Spanish bounds. Routed to specialist team.'
              : 'Confidence is below 65% or complaint contains multiple complex issues. Escalated for manual verification.'}
          </div>
        </div>
      )}

    </div>
  );
};
