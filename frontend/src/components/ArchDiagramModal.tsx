import React from 'react';
import { 
  X, 
  ShieldCheck, 
  Sparkles, 
  Workflow, 
  Zap,
  ShoppingBag,
  Clock,
  CheckCircle2
} from 'lucide-react';

interface ArchDiagramModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchDiagramModal: React.FC<ArchDiagramModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-y-auto p-6 space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full uppercase">
              E-Commerce Triage Architecture
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            OmniRoute AI — Dynamic Priority & Multilingual Routing
          </h2>
        </div>

        {/* Dynamic Priority Logic */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            <span>Complaint-Based Priority & SLA Matrix</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="bg-slate-900/80 border border-rose-500/30 p-2.5 rounded-lg space-y-1">
              <div className="font-bold text-rose-300 flex items-center justify-between">
                <span>Critical Priority</span>
                <span className="text-[10px] font-mono">&lt; 1h SLA</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Unauthorized transaction / double deduction / money deducted without order creation.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 p-2.5 rounded-lg space-y-1">
              <div className="font-bold text-amber-300 flex items-center justify-between">
                <span>High Priority</span>
                <span className="text-[10px] font-mono">&lt; 4h SLA</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Shattered/damaged item unboxed / parcel marked delivered but stolen / delayed urgent refund.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-indigo-500/30 p-2.5 rounded-lg space-y-1">
              <div className="font-bold text-indigo-300 flex items-center justify-between">
                <span>Medium Priority</span>
                <span className="text-[10px] font-mono">&lt; 12h SLA</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Size/color exchange request / return pickup rescheduling / tracking sync delay.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-emerald-500/30 p-2.5 rounded-lg space-y-1">
              <div className="font-bold text-emerald-300 flex items-center justify-between">
                <span>Low Priority</span>
                <span className="text-[10px] font-mono">&lt; 24h SLA</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Pre-purchase queries / warranty specs / discount coupons / general shopping guides.
              </p>
            </div>
          </div>
        </div>

        {/* 6 E-Commerce Desks */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
          <div className="flex items-center space-x-2 text-brand-400 font-bold uppercase tracking-wider text-[11px]">
            <Workflow className="w-3.5 h-3.5" />
            <span>Deterministic Desk Assignment</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 text-[11px]">
            <div>• <strong>Payments & Refunds</strong> ➔ Payments & Refunds Desk</div>
            <div>• <strong>Shipping & Delivery</strong> ➔ Logistics & Delivery Cell</div>
            <div>• <strong>Returns & Defective Goods</strong> ➔ Returns & QA</div>
            <div>• <strong>Account Security & Fraud</strong> ➔ Trust & Safety</div>
            <div>• <strong>Product Inquiry</strong> ➔ Customer Care Assist</div>
            <div>• <strong>Unsupported Languages / Low Conf</strong> ➔ Escalation Cell</div>
          </div>
        </div>

        {/* Resilience */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Three-Tier Resilience Architecture</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            <strong>Tier 1:</strong> Live Google Gemini API with JSON output schema ➔ <strong>Tier 2:</strong> Pre-cached e-commerce mock dataset for rate-limit protection ➔ <strong>Tier 3:</strong> Deterministic heuristic routing to Escalation Cell (zero crash guarantee).
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end pt-1">
          <button
            onClick={onClose}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
