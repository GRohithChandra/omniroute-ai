import React from 'react';
import { 
  CreditCard, 
  Truck, 
  PackageCheck, 
  ShieldAlert, 
  ShoppingBag, 
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Clock
} from 'lucide-react';
import { DepartmentQueue } from '../types';

interface QueueBoardProps {
  queueCounts: Record<DepartmentQueue, number>;
  latestDepartment?: DepartmentQueue;
  onFilterQueue?: (dept: DepartmentQueue | null) => void;
  activeFilter?: DepartmentQueue | null;
}

interface DepartmentMeta {
  name: DepartmentQueue;
  label: string;
  category: string;
  icon: React.ElementType;
  colorClass: string;
  borderClass: string;
  bgGlowClass: string;
  badgeBg: string;
  badgeText: string;
  sla: string;
  desc: string;
}

const DEPARTMENTS: DepartmentMeta[] = [
  {
    name: 'Payments & Refunds Desk',
    label: 'Payments & Refunds',
    category: 'Payments & Refunds',
    icon: CreditCard,
    colorClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/30 hover:border-cyan-400/60',
    bgGlowClass: 'bg-cyan-950/20 group-hover:bg-cyan-950/30',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
    badgeText: 'text-cyan-300',
    sla: '< 1h SLA',
    desc: 'Failed checkout, double charges, refunds'
  },
  {
    name: 'Logistics & Delivery Cell',
    label: 'Logistics & Delivery',
    category: 'Shipping & Delivery',
    icon: Truck,
    colorClass: 'text-indigo-400',
    borderClass: 'border-indigo-500/30 hover:border-indigo-400/60',
    bgGlowClass: 'bg-indigo-950/20 group-hover:bg-indigo-950/30',
    badgeBg: 'bg-indigo-500/10 border-indigo-500/30',
    badgeText: 'text-indigo-300',
    sla: '< 4h SLA',
    desc: 'Missing parcels, courier delays, tracking'
  },
  {
    name: 'Returns & Quality Assurance',
    label: 'Returns & QA',
    category: 'Returns & Defective Goods',
    icon: PackageCheck,
    colorClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/30 hover:border-emerald-400/60',
    bgGlowClass: 'bg-emerald-950/20 group-hover:bg-emerald-950/30',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
    badgeText: 'text-emerald-300',
    sla: '< 4h SLA',
    desc: 'Damaged items, wrong size, replacements'
  },
  {
    name: 'Trust, Safety & Security',
    label: 'Trust & Safety',
    category: 'Account Security & Fraud',
    icon: ShieldAlert,
    colorClass: 'text-purple-400',
    borderClass: 'border-purple-500/30 hover:border-purple-400/60',
    bgGlowClass: 'bg-purple-950/20 group-hover:bg-purple-950/30',
    badgeBg: 'bg-purple-500/10 border-purple-500/30',
    badgeText: 'text-purple-300',
    sla: '< 30m SLA',
    desc: 'Unauthorized orders, OTPs, fraud'
  },
  {
    name: 'Customer Care & Shopping Assist',
    label: 'Shopping Assist',
    category: 'Shopping & Product Inquiry',
    icon: ShoppingBag,
    colorClass: 'text-blue-400',
    borderClass: 'border-blue-500/30 hover:border-blue-400/60',
    bgGlowClass: 'bg-blue-950/20 group-hover:bg-blue-950/30',
    badgeBg: 'bg-blue-500/10 border-blue-500/30',
    badgeText: 'text-blue-300',
    sla: '< 24h SLA',
    desc: 'Product specs, warranties, coupons'
  },
  {
    name: 'Escalation Cell & Manual Review',
    label: 'Escalation / Review',
    category: 'Ambiguous / Unsupported',
    icon: AlertTriangle,
    colorClass: 'text-rose-400',
    borderClass: 'border-rose-500/30 hover:border-rose-400/60',
    bgGlowClass: 'bg-rose-950/20 group-hover:bg-rose-950/30',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    badgeText: 'text-rose-300',
    sla: '< 2h SLA',
    desc: 'Unsupported languages, low confidence'
  }
];

export const QueueBoard: React.FC<QueueBoardProps> = ({
  queueCounts,
  latestDepartment,
  onFilterQueue,
  activeFilter
}) => {
  const total = Object.values(queueCounts).reduce((a, b) => a + b, 0);

  return (
    <section className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            E-Commerce Resolution Desks (Live Ingestion)
          </h2>
        </div>
        {activeFilter && (
          <button
            onClick={() => onFilterQueue?.(null)}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium transition-colors"
          >
            Clear filter ({activeFilter}) <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* 6 Responsive Desk Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {DEPARTMENTS.map((dept) => {
          const count = queueCounts[dept.name] || 0;
          const isLatest = latestDepartment === dept.name;
          const isSelected = activeFilter === dept.name;
          const Icon = dept.icon;

          return (
            <div
              key={dept.name}
              onClick={() => onFilterQueue?.(isSelected ? null : dept.name)}
              className={`group relative rounded-xl border p-3 cursor-pointer transition-all duration-200 backdrop-blur-md ${dept.bgGlowClass} ${dept.borderClass} ${
                isLatest ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/15 -translate-y-0.5' : ''
              } ${isSelected ? 'ring-2 ring-white/60 bg-slate-800/90' : 'bg-slate-900/60'}`}
            >
              {/* Top Row: Icon & Counter */}
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg border ${dept.badgeBg} ${dept.colorClass}`}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <div className="flex flex-col items-end">
                  <span 
                    className={`text-xl font-extrabold font-mono transition-transform duration-200 ${
                      isLatest ? 'scale-110 text-white' : dept.colorClass
                    }`}
                  >
                    {count}
                  </span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">
                    Tickets
                  </span>
                </div>
              </div>

              {/* Desk Name */}
              <div className="space-y-0.5">
                <h3 className="text-xs font-bold text-white tracking-tight truncate">
                  {dept.label}
                </h3>
                <p className="text-[10px] text-slate-400 line-clamp-1">
                  {dept.desc}
                </p>
              </div>

              {/* SLA Target Tag */}
              <div className="mt-2.5 pt-2 border-t border-slate-800/70 flex items-center justify-between text-[10px]">
                <span className="text-slate-500 flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" /> Target:
                </span>
                <span className={`px-1.5 py-0.5 rounded border text-[9px] font-mono font-semibold ${dept.badgeBg} ${dept.badgeText}`}>
                  {dept.sla}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini Load Distribution Bar */}
      {total > 0 && (
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-lg px-3 py-1.5 flex items-center space-x-3 text-xs text-slate-400">
          <span className="text-[11px] font-semibold text-slate-300">Desk Load:</span>
          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
            {DEPARTMENTS.map((dept) => {
              const count = queueCounts[dept.name] || 0;
              const pct = (count / total) * 100;
              if (pct === 0) return null;
              
              const colorMap: Record<DepartmentQueue, string> = {
                'Payments & Refunds Desk': 'bg-cyan-500',
                'Logistics & Delivery Cell': 'bg-indigo-500',
                'Returns & Quality Assurance': 'bg-emerald-500',
                'Trust, Safety & Security': 'bg-purple-500',
                'Customer Care & Shopping Assist': 'bg-blue-500',
                'Escalation Cell & Manual Review': 'bg-rose-500',
              };

              return (
                <div
                  key={dept.name}
                  style={{ width: `${pct}%` }}
                  className={`${colorMap[dept.name]} transition-all duration-300`}
                  title={`${dept.name}: ${count} (${Math.round(pct)}%)`}
                />
              );
            })}
          </div>
          <span className="font-mono text-white text-[11px] font-bold">{total} routed</span>
        </div>
      )}
    </section>
  );
};
