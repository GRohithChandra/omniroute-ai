import React from 'react';
import { 
  History, 
  Search, 
  ExternalLink, 
  Building2,
  Trash2,
  Timer
} from 'lucide-react';
import { RoutedTicket, DepartmentQueue } from '../types';

interface HistoryLogProps {
  tickets: RoutedTicket[];
  activeFilter: DepartmentQueue | null;
  onSelectTicket: (ticket: RoutedTicket) => void;
  onClearHistory: () => void;
}

export const HistoryLog: React.FC<HistoryLogProps> = ({
  tickets,
  activeFilter,
  onSelectTicket,
  onClearHistory
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredTickets = tickets.filter((t) => {
    const matchesFilter = activeFilter ? t.routed_department === activeFilter : true;
    const matchesSearch = searchTerm
      ? t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.translated_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.original_complaint && t.original_complaint.toLowerCase().includes(searchTerm.toLowerCase())) ||
        t.detected_language.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.complaint_category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.priority.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchesFilter && matchesSearch;
  });

  const getDeptColor = (dept: string) => {
    switch (dept) {
      case 'Payments & Refunds Desk':
        return 'text-cyan-300 bg-cyan-950/40 border-cyan-500/30';
      case 'Logistics & Delivery Cell':
        return 'text-indigo-300 bg-indigo-950/40 border-indigo-500/30';
      case 'Returns & Quality Assurance':
        return 'text-emerald-300 bg-emerald-950/40 border-emerald-500/30';
      case 'Trust, Safety & Security':
        return 'text-purple-300 bg-purple-950/40 border-purple-500/30';
      case 'Customer Care & Shopping Assist':
        return 'text-blue-300 bg-blue-950/40 border-blue-500/30';
      default:
        return 'text-rose-300 bg-rose-950/40 border-rose-500/30';
    }
  };

  const getPriorityBadge = (prio: string) => {
    switch (prio) {
      case 'Critical':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30 font-bold';
      case 'High':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30 font-semibold';
      case 'Medium':
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30';
      default:
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800/80 space-y-3.5">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-800/80">
        
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Triaged Orders Audit Stream ({tickets.length})
          </h3>
        </div>

        <div className="flex items-center space-x-2">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID, issue, text..."
              className="bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-40 sm:w-48"
            />
          </div>

          {tickets.length > 0 && (
            <button
              onClick={onClearHistory}
              title="Clear activity stream"
              className="text-slate-400 hover:text-rose-400 p-1 rounded transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>

      {/* Table / List */}
      {filteredTickets.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-500">
          No triage tickets recorded yet. Trigger a sample above or submit a complaint.
        </div>
      ) : (
        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
          {filteredTickets.map((t) => (
            <div
              key={t.id}
              onClick={() => onSelectTicket(t)}
              className="group bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-slate-700 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer transition-all duration-150"
            >
              {/* Left Side: ID, Language & Snippet */}
              <div className="flex items-start sm:items-center space-x-2.5 min-w-0">
                <span className="font-mono text-xs font-bold text-slate-300 shrink-0">
                  {t.id}
                </span>

                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium border border-slate-700/60 shrink-0">
                  {t.detected_language}
                </span>

                <span className="text-xs text-slate-300 truncate font-sans max-w-xs sm:max-w-md">
                  {t.translated_text}
                </span>
              </div>

              {/* Right Side: Desk, Priority, SLA & Timestamp */}
              <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border flex items-center gap-1 ${getDeptColor(t.routed_department)}`}>
                  <Building2 className="w-3 h-3" />
                  <span className="truncate max-w-[130px]">{t.routed_department}</span>
                </span>

                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getPriorityBadge(t.priority)}`}>
                  {t.priority}
                </span>

                <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700/50 flex items-center gap-1">
                  <Timer className="w-2.5 h-2.5 text-slate-500" />
                  {t.sla_target}
                </span>

                <span className="text-[10px] text-slate-500 font-mono">
                  {t.timestamp}
                </span>

                <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
