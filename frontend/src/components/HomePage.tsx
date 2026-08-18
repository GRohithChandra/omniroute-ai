import React from 'react';
import { 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  Globe, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CreditCard, 
  Truck, 
  PackageCheck, 
  ShieldAlert, 
  AlertTriangle,
  CheckCircle2,
  Workflow,
  Send
} from 'lucide-react';
import { DepartmentQueue, ActiveTab } from '../types';

interface HomePageProps {
  queueCounts: Record<DepartmentQueue, number>;
  totalRouted: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onInstantRouteSample: (text: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  queueCounts,
  totalRouted,
  onNavigateTab,
  onInstantRouteSample
}) => {
  const [quickInput, setQuickInput] = React.useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onInstantRouteSample(quickInput.trim());
    onNavigateTab('triage');
  };

  const departmentsSummary = [
    {
      name: 'Payments & Refunds Desk' as DepartmentQueue,
      icon: CreditCard,
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/30 border-cyan-500/30',
      sla: '< 1h SLA',
      desc: 'Double charges, payment debited without order confirmation, and delayed bank refunds.',
      sample: 'मेरे बैंक खाते से ₹4,599 कट गए लेकिन ऑर्डर कन्फर्म नहीं हुआ और डिलीवरी पेंडिंग दिखा रहा है। तुरंत रिफंड करें!',
      sampleLang: 'Hindi 🇮🇳'
    },
    {
      name: 'Logistics & Delivery Cell' as DepartmentQueue,
      icon: Truck,
      color: 'text-indigo-400',
      bg: 'bg-indigo-950/30 border-indigo-500/30',
      sla: '< 4h SLA',
      desc: 'Package marked delivered but missing, courier delays, and driver tracking inquiries.',
      sample: 'Tracking says my parcel was delivered to my doorstep 2 hours ago, but there is no package outside!',
      sampleLang: 'English 🇬🇧'
    },
    {
      name: 'Returns & Quality Assurance' as DepartmentQueue,
      icon: PackageCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/30 border-emerald-500/30',
      sla: '< 4h SLA',
      desc: 'Shattered phone screens, defective products on unboxing, and size/color exchange requests.',
      sample: 'El teléfono que compré llegó con la pantalla completamente rota y la caja venía abierta. Necesito un reemplazo urgente.',
      sampleLang: 'Spanish 🇪🇸'
    },
    {
      name: 'Trust, Safety & Security' as DepartmentQueue,
      icon: ShieldAlert,
      color: 'text-purple-400',
      bg: 'bg-purple-950/30 border-purple-500/30',
      sla: '< 30m SLA',
      desc: 'Unauthorized transactions, OTP security compromise, account takeover, and fraud risk.',
      sample: 'I received an OTP for an unauthorized purchase of $850 on my saved card and cannot log into my account.',
      sampleLang: 'English 🇬🇧'
    },
    {
      name: 'Customer Care & Shopping Assist' as DepartmentQueue,
      icon: ShoppingBag,
      color: 'text-blue-400',
      bg: 'bg-blue-950/30 border-blue-500/30',
      sla: '< 24h SLA',
      desc: 'Pre-purchase product specifications, international warranty terms, and coupon questions.',
      sample: 'Does the wireless noise-cancelling headphones come with an international manufacturer warranty and a USB-C charging cable?',
      sampleLang: 'English 🇬🇧'
    },
    {
      name: 'Escalation Cell & Manual Review' as DepartmentQueue,
      icon: AlertTriangle,
      color: 'text-rose-400',
      bg: 'bg-rose-950/30 border-rose-500/30',
      sla: '< 2h SLA',
      desc: 'Safe harbor for unsupported languages, multi-issue complaints, and low confidence scores.',
      sample: '我的退款还没到账，已经过去十天了。',
      sampleLang: 'Chinese 🇨🇳'
    }
  ];

  return (
    <div className="space-y-10 animate-fade-in pb-8">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 via-slate-950/90 to-slate-950 p-6 sm:p-10 shadow-2xl">
        
        {/* Glow background accents */}
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Next-Gen E-Commerce Customer Support Ops</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Multilingual Complaint Triage with <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-brand-400 to-indigo-400">
              Dynamic Priority &amp; SLA Routing
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Eliminate triage bottlenecks across global storefronts. OmniRoute AI ingests customer complaints in any language (Hindi, Spanish, English), standardizes translations, calculates urgency SLAs, and deterministically dispatches tickets to 6 specialized e-commerce desks.
          </p>

          {/* Live Quick Test Ingestion Bar */}
          <form onSubmit={handleQuickSubmit} className="pt-2 max-w-xl mx-auto">
            <div className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-2xl p-1.5 shadow-xl focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
              <input
                type="text"
                value={quickInput}
                onChange={(e) => setQuickInput(e.target.value)}
                placeholder="Try typing: 'मेरे ₹4,599 कट गए लेकिन ऑर्डर नहीं बना...' or any complaint"
                className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-cyan-600 to-brand-600 hover:from-cyan-500 hover:to-brand-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all shrink-0"
              >
                <span>Triage Now</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigateTab('triage')}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-600 via-brand-600 to-indigo-600 hover:from-cyan-500 hover:to-brand-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-cyan-500/20 transition-all"
            >
              <span>Launch Live Triage Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigateTab('departments')}
              className="inline-flex items-center space-x-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              <Workflow className="w-3.5 h-3.5 text-cyan-400" />
              <span>Explore All 6 Desks</span>
            </button>
          </div>

          {/* Mini Live Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 max-w-lg mx-auto text-center">
            <div>
              <div className="text-lg sm:text-xl font-mono font-extrabold text-cyan-400">{totalRouted}</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Tickets Triaged</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-mono font-extrabold text-emerald-400">100%</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Resilience Fallback</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-mono font-extrabold text-indigo-400">&lt; 1.2s</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Triage Latency</div>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive 4-Step Pipeline Flow */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-lg sm:text-xl font-extrabold text-white">
            How OmniRoute AI Triages E-Commerce Complaints
          </h2>
          <p className="text-xs text-slate-400">
            Strict separation between AI semantic understanding and deterministic business rules
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          
          {/* Step 1 */}
          <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center font-mono">1</span>
              <Globe className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="text-xs font-bold text-white">Multilingual Ingestion</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Detects customer language (Hindi, Spanish, English) and standardizes order details into clean English.
            </p>
          </div>

          {/* Step 2 */}
          <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-brand-500/20 text-brand-400 text-xs font-bold flex items-center justify-center font-mono">2</span>
              <Sparkles className="w-4 h-4 text-brand-400" />
            </div>
            <h3 className="text-xs font-bold text-white">AI Issue Categorization</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Gemini Flash classifies complaints into 5 canonical categories (Payments, Shipping, Returns, Security, Shopping).
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center font-mono">3</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <h3 className="text-xs font-bold text-white">Dynamic SLA & Priority</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Evaluates financial loss, customer distress, and severity to assign Critical/High/Medium/Low priority with SLA timers.
            </p>
          </div>

          {/* Step 4 */}
          <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center justify-center font-mono">4</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-xs font-bold text-white">Deterministic Desk Dispatch</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Hardcoded business routing rules map tickets directly to internal resolution queues without hallucination.
            </p>
          </div>

        </div>
      </div>

      {/* Interactive Department Directory Preview */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              All 6 E-Commerce Resolution Desks
            </h2>
            <p className="text-xs text-slate-400">
              Click "Test Ingestion" on any desk to simulate an incoming complaint in the Triage Console
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('departments')}
            className="inline-flex items-center space-x-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
          >
            <span>View Full Directory & Protocols</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departmentsSummary.map((dept) => {
            const Icon = dept.icon;
            const count = queueCounts[dept.name] || 0;

            return (
              <div
                key={dept.name}
                className={`rounded-2xl border p-4.5 space-y-3 transition-all duration-200 hover:-translate-y-1 backdrop-blur-md ${dept.bg}`}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-2 rounded-xl bg-slate-900/90 border border-slate-700/80 ${dept.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white">{dept.name}</h3>
                      <span className="text-[10px] font-mono text-slate-400">{dept.sla}</span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-xs font-mono font-bold text-slate-300 border border-slate-800">
                    {count} active
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {dept.desc}
                </p>

                {/* Sample Trigger */}
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400 truncate font-mono">
                    {dept.sampleLang}
                  </span>

                  <button
                    onClick={() => {
                      onInstantRouteSample(dept.sample);
                      onNavigateTab('triage');
                    }}
                    className="inline-flex items-center space-x-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300 bg-slate-900/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700/70 transition-colors"
                  >
                    <span>Test Ingestion</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
