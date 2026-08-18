import React, { useRef } from 'react';
import { 
  Send, 
  Trash2, 
  ShoppingBag, 
  Loader2, 
  CornerDownLeft,
  Keyboard
} from 'lucide-react';

interface ComplaintFormProps {
  complaintText: string;
  onChangeText: (text: string) => void;
  onSubmit: (text: string) => void;
  loading: boolean;
}

export const ComplaintForm: React.FC<ComplaintFormProps> = ({
  complaintText,
  onChangeText,
  onSubmit,
  loading
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintText.trim() || loading) return;
    onSubmit(complaintText.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (complaintText.trim() && !loading) {
        onSubmit(complaintText.trim());
      }
    }
  };

  const handleClear = () => {
    onChangeText('');
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800/80 shadow-lg relative overflow-hidden">
      
      {/* Top subtle highlight line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-brand-500 to-indigo-400 opacity-80" />

      <form onSubmit={handleSubmit} className="space-y-3.5">
        
        {/* Form header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              Customer Complaint Ingestion
            </h3>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
              {complaintText.length} chars
            </span>
            {complaintText.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-slate-400 hover:text-rose-400 p-0.5 transition-colors rounded"
                title="Clear input"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            id="complaint-input"
            ref={textareaRef}
            rows={4}
            value={complaintText}
            onChange={(e) => onChangeText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type customer complaint in English, Hindi (मेरे पैसे कट गए लेकिन ऑर्डर नहीं बना...), Spanish (El producto llegó roto...), or any other language..."
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 text-sm leading-relaxed transition-all resize-none shadow-inner"
          />
        </div>

        {/* Footer controls & Submit */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-0.5">
          
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <span className="flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono">
              <Keyboard className="w-3 h-3 text-slate-400" /> Ctrl+Enter to triage
            </span>
            <span className="text-[10px] text-slate-500">
              Languages: English • Hindi • Spanish • (Others fallback)
            </span>
          </div>

          <button
            id="btn-route-complaint"
            type="submit"
            disabled={!complaintText.trim() || loading}
            className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-600 via-brand-600 to-indigo-600 hover:from-cyan-500 hover:via-brand-500 hover:to-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none active:scale-95"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                <span>Evaluating Complaint & SLA...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Triage & Route Complaint</span>
                <CornerDownLeft className="w-3 h-3 opacity-60 ml-0.5" />
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
};
