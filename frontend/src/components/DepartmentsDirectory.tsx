import React, { useState } from 'react';
import { 
  CreditCard, 
  Truck, 
  PackageCheck, 
  ShieldAlert, 
  ShoppingBag, 
  AlertTriangle, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Users, 
  FileText,
  Send,
  Sparkles
} from 'lucide-react';
import { DepartmentQueue, DepartmentDetail, RoutedTicket } from '../types';

interface DepartmentsDirectoryProps {
  queueCounts: Record<DepartmentQueue, number>;
  tickets: RoutedTicket[];
  onTriggerComplaint: (text: string) => void;
  onSelectTicket: (ticket: RoutedTicket) => void;
}

const DEPARTMENTS_DATA: DepartmentDetail[] = [
  {
    id: 'dept-payments',
    name: 'Payments & Refunds Desk',
    title: 'Payments, Invoices & Refunds Desk',
    category: 'Payments & Refunds',
    team: 'Financial Operations & Payment Gateway Team',
    sla: '< 1 Hour Target (P1 Urgency)',
    color: 'text-cyan-400',
    borderClass: 'border-cyan-500/30 hover:border-cyan-400/60',
    bgGlowClass: 'bg-cyan-950/20',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30',
    badgeText: 'text-cyan-300',
    description: 'Handles all transaction discrepancies, duplicate checkout debits, payment gateway timeout failures, wallet deductions, and bank refund escalations.',
    issuesHandled: [
      'Money deducted from UPI/Card but order status shows pending or failed',
      'Duplicate transaction debits for a single order',
      'Refund not credited after 7 business days SLA',
      'Invoice GST discrepancy and billing address updates'
    ],
    protocols: [
      '1. Verify gateway transaction ID with banking partner',
      '2. Force instant wallet credit or trigger NEFT/IMPS bank reversal within 1 hour',
      '3. Reconcile order creation status with inventory backend'
    ],
    sampleText: 'मेरे बैंक खाते से ₹4,599 कट गए लेकिन ऑर्डर कन्फर्म नहीं हुआ और डिलीवरी पेंडिंग दिखा रहा है। तुरंत रिफंड करें!',
    sampleLang: 'Hindi',
    sampleFlag: '🇮🇳'
  },
  {
    id: 'dept-logistics',
    name: 'Logistics & Delivery Cell',
    title: 'Logistics, Courier & Delivery Cell',
    category: 'Shipping & Delivery',
    team: 'Supply Chain, Courier Dispatch & Last-Mile Delivery',
    sla: '< 4 Hours Target (P2 Urgency)',
    color: 'text-indigo-400',
    borderClass: 'border-indigo-500/30 hover:border-indigo-400/60',
    bgGlowClass: 'bg-indigo-950/20',
    badgeBg: 'bg-indigo-500/10 border-indigo-500/30',
    badgeText: 'text-indigo-300',
    description: 'Manages courier tracking delays, driver contact failures, parcels marked delivered but unreceived (stolen/misplaced), and address rerouting.',
    issuesHandled: [
      'Package marked "Delivered" by courier driver but customer received nothing',
      'Courier tracking stuck in transit without updates for over 48 hours',
      'Wrong delivery address entered at checkout requiring driver rerouting',
      'Delivery driver unreachable or refused delivery attempt'
    ],
    protocols: [
      '1. Contact 3PL last-mile hub manager and request GPS delivery proof / photo verification',
      '2. If unlocated within 2 hours, trigger priority replacement dispatch',
      '3. Update customer tracking link with live driver coordinate'
    ],
    sampleText: 'Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside! Please check with the courier driver immediately.',
    sampleLang: 'English',
    sampleFlag: '🇬🇧'
  },
  {
    id: 'dept-returns',
    name: 'Returns & Quality Assurance',
    title: 'Returns, Replacements & QA Desk',
    category: 'Returns & Defective Goods',
    team: 'Reverse Logistics & Product Inspection Unit',
    sla: '< 4 Hours Target (P2 Urgency)',
    color: 'text-emerald-400',
    borderClass: 'border-emerald-500/30 hover:border-emerald-400/60',
    bgGlowClass: 'bg-emerald-950/20',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30',
    badgeText: 'text-emerald-300',
    description: 'Handles damaged goods unboxed by customers, shattered screens, defective electronics, counterfeit product reports, and size/color exchange workflows.',
    issuesHandled: [
      'Device unboxed with physical screen shatter or broken seal',
      'Apparel size or color mismatch requiring instant doorstep exchange',
      'Missing accessories or parts in sealed product box',
      'Suspected counterfeit or refurbished item sold as brand new'
    ],
    protocols: [
      '1. Review unboxing photo/video evidence submitted by customer',
      '2. Generate instant prepaid reverse pickup shipping label',
      '3. Dispatch brand-new replacement unit without waiting for warehouse return arrival'
    ],
    sampleText: 'El teléfono que compré llegó con la pantalla completamente rota y la caja venía abierta. Necesito un reemplazo urgente.',
    sampleLang: 'Spanish',
    sampleFlag: '🇪🇸'
  },
  {
    id: 'dept-security',
    name: 'Trust, Safety & Security',
    title: 'Trust, Account Safety & Anti-Fraud',
    category: 'Account Security & Fraud',
    team: 'Information Security & Fraud Risk Management',
    sla: '< 30 Minutes Target (P1 Critical)',
    color: 'text-purple-400',
    borderClass: 'border-purple-500/30 hover:border-purple-400/60',
    bgGlowClass: 'bg-purple-950/20',
    badgeBg: 'bg-purple-500/10 border-purple-500/30',
    badgeText: 'text-purple-300',
    description: 'Investigates unauthorized card transactions, suspicious OTP alerts, account takeovers, compromised saved credentials, and stolen gift vouchers.',
    issuesHandled: [
      'Unauthorized order placed using saved credit card credentials',
      'Account lockout due to brute-force login attempts',
      'Gift card voucher balance drained without customer knowledge',
      'Customer receiving suspicious 2FA OTP codes'
    ],
    protocols: [
      '1. Instantly freeze customer account and invalidate active login sessions',
      '2. Halt courier dispatch for any pending in-flight fraudulent orders',
      '3. Re-issue secure password reset link with mandatory 2FA enrollment'
    ],
    sampleText: 'I received an OTP for an unauthorized purchase of $850 on my saved card and cannot log into my account.',
    sampleLang: 'English',
    sampleFlag: '🇬🇧'
  },
  {
    id: 'dept-shopping',
    name: 'Customer Care & Shopping Assist',
    title: 'Customer Care & Shopping Assist',
    category: 'Shopping & Product Inquiry',
    team: 'Customer Success & Pre-Sales Advisory',
    sla: '< 24 Hours Target (P4 Informational)',
    color: 'text-blue-400',
    borderClass: 'border-blue-500/30 hover:border-blue-400/60',
    bgGlowClass: 'bg-blue-950/20',
    badgeBg: 'bg-blue-500/10 border-blue-500/30',
    badgeText: 'text-blue-300',
    description: 'Assists customers with pre-purchase specifications, international manufacturer warranty questions, discount coupon application, and compatibility guidance.',
    issuesHandled: [
      'Manufacturer warranty terms across different regions and countries',
      'Product technical specifications and package contents inquiries',
      'Coupon code not applying at checkout during promotional sales',
      'Order cancellation inquiries prior to warehouse fulfillment'
    ],
    protocols: [
      '1. Provide verified official manufacturer specification sheet',
      '2. Issue manual promo coupon code if system promotion failed',
      '3. Offer live shopping concierge assistance for checkout completion'
    ],
    sampleText: 'Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?',
    sampleLang: 'English',
    sampleFlag: '🇬🇧'
  },
  {
    id: 'dept-escalation',
    name: 'Escalation Cell & Manual Review',
    title: 'Escalation Cell & Manual Review',
    category: 'Ambiguous / Unsupported',
    team: 'Senior Customer Experience Escalations & Multilingual Specialists',
    sla: '< 2 Hours Target (Safe Harbor)',
    color: 'text-rose-400',
    borderClass: 'border-rose-500/30 hover:border-rose-400/60',
    bgGlowClass: 'bg-rose-950/20',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    badgeText: 'text-rose-300',
    description: 'Safe harbor triage destination for unsupported customer languages (e.g. Chinese, German, Russian), low classification confidence (< 65%), and VIP complaints.',
    issuesHandled: [
      'Customer complaints submitted in non-English/Hindi/Spanish languages',
      'Multi-issue complex complaints combining logistics, billing, and product defects',
      'AI confidence score falling below 65% threshold',
      'VIP enterprise client escalations requiring human supervisor oversight'
    ],
    protocols: [
      '1. Native multilingual human translation and cross-department triage review',
      '2. Direct supervisor assignment for complex multi-issue claims',
      '3. Audit AI classification telemetry to improve model taxonomy'
    ],
    sampleText: '我的退款还没到账，已经过去十天了。',
    sampleLang: 'Chinese',
    sampleFlag: '🇨🇳'
  }
];

export const DepartmentsDirectory: React.FC<DepartmentsDirectoryProps> = ({
  queueCounts,
  tickets,
  onTriggerComplaint,
  onSelectTicket
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  const filteredDepts = DEPARTMENTS_DATA.filter((d) => {
    const matchesSearch = searchTerm
      ? d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.issuesHandled.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()))
      : true;
    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      
      {/* Directory Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            E-Commerce Resolution Desks Directory
          </h2>
          <p className="text-xs text-slate-400">
            Overview of all 6 specialized resolution desks, SLA targets, operational protocols, and live queues
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search desks, issues, protocols..."
            className="bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* 6 Comprehensive Department Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredDepts.map((dept) => {
          const count = queueCounts[dept.name] || 0;
          const deptTickets = tickets.filter(t => t.routed_department === dept.name);

          return (
            <div
              key={dept.id}
              className={`rounded-2xl border p-5 space-y-4 backdrop-blur-md transition-all duration-200 ${dept.bgGlowClass} ${dept.borderClass} bg-slate-900/60 shadow-lg`}
            >
              {/* Card Header: Title, SLA, Counter */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold font-mono ${dept.badgeBg} ${dept.badgeText}`}>
                      {dept.sla}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Category: <strong className="text-slate-200">{dept.category}</strong>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {dept.title}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-2xl font-mono font-extrabold text-white">
                    {count}
                  </span>
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                    In Queue
                  </span>
                </div>
              </div>

              {/* Team Lead / Unit */}
              <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800/80">
                <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{dept.team}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed">
                {dept.description}
              </p>

              {/* Handled Issues List */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Typical Complaints Handled:
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {dept.issuesHandled.map((issue, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                      <span className="text-[11px] text-slate-300/90">{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Protocols */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Resolution Protocol:
                </span>
                <div className="space-y-1 text-[11px] text-slate-400">
                  {dept.protocols.map((p, idx) => (
                    <div key={idx} className="flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar: Test Ingestion Button */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                  <span>{dept.sampleFlag}</span>
                  <span>Sample in {dept.sampleLang}</span>
                </div>

                <button
                  onClick={() => onTriggerComplaint(dept.sampleText)}
                  className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-cyan-600 to-brand-600 hover:from-cyan-500 hover:to-brand-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
                >
                  <Send className="w-3 h-3" />
                  <span>Test Ingestion In Console</span>
                </button>
              </div>

              {/* Active Queue Tickets dropdown */}
              {deptTickets.length > 0 && (
                <div className="pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => setSelectedDeptId(selectedDeptId === dept.id ? null : dept.id)}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <span>{selectedDeptId === dept.id ? 'Hide' : 'Inspect'} {deptTickets.length} Active Ticket(s) in this desk</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  {selectedDeptId === dept.id && (
                    <div className="mt-2 space-y-1.5 max-h-36 overflow-y-auto">
                      {deptTickets.map((t) => (
                        <div
                          key={t.id}
                          onClick={() => onSelectTicket(t)}
                          className="bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-lg p-2 flex items-center justify-between text-xs cursor-pointer"
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span className="font-mono text-cyan-400 font-bold">{t.id}</span>
                            <span className="text-slate-300 truncate">{t.translated_text}</span>
                          </div>
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-bold text-slate-300 shrink-0">
                            {t.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
