import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { DepartmentsDirectory } from './components/DepartmentsDirectory';
import { AnalyticsView } from './components/AnalyticsView';
import { QueueBoard } from './components/QueueBoard';
import { SampleButtons } from './components/SampleButtons';
import { ComplaintForm } from './components/ComplaintForm';
import { ResultCard } from './components/ResultCard';
import { HistoryLog } from './components/HistoryLog';
import { ArchDiagramModal } from './components/ArchDiagramModal';
import { 
  RoutedTicket, 
  DepartmentQueue, 
  SamplePreset, 
  BackendHealthResponse,
  ActiveTab
} from './types';
import { routeComplaint, checkBackendHealth, fetchSamples } from './api';

const INITIAL_QUEUE_COUNTS: Record<DepartmentQueue, number> = {
  'Payments & Refunds Desk': 0,
  'Logistics & Delivery Cell': 0,
  'Returns & Quality Assurance': 0,
  'Trust, Safety & Security': 0,
  'Customer Care & Shopping Assist': 0,
  'Escalation Cell & Manual Review': 0,
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [complaintText, setComplaintText] = useState('');
  const [currentTicket, setCurrentTicket] = useState<RoutedTicket | null>(null);
  const [queueCounts, setQueueCounts] = useState<Record<DepartmentQueue, number>>(INITIAL_QUEUE_COUNTS);
  const [latestDepartment, setLatestDepartment] = useState<DepartmentQueue | undefined>(undefined);
  const [activeFilter, setActiveFilter] = useState<DepartmentQueue | null>(null);
  const [history, setHistory] = useState<RoutedTicket[]>([]);
  const [samples, setSamples] = useState<SamplePreset[]>([]);
  const [health, setHealth] = useState<BackendHealthResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [isArchOpen, setIsArchOpen] = useState(false);

  useEffect(() => {
    checkBackendHealth().then((h) => setHealth(h));
    fetchSamples().then((s) => setSamples(s));

    const interval = setInterval(() => {
      checkBackendHealth().then((h) => setHealth(h));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const triggerTriageCelebration = (prio: string) => {
    try {
      if (prio === 'Critical' || prio === 'High') {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#06b6d4', '#3b82f6', '#f43f5e', '#fbbf24']
        });
      }
    } catch {
      // Ignore
    }
  };

  const handleRouteComplaint = async (textToRoute: string) => {
    if (!textToRoute.trim() || loading) return;

    setLoading(true);
    try {
      const ticket = await routeComplaint(textToRoute.trim());
      
      setCurrentTicket(ticket);
      setLatestDepartment(ticket.routed_department);
      
      // Increment department queue count
      setQueueCounts((prev) => ({
        ...prev,
        [ticket.routed_department]: (prev[ticket.routed_department] || 0) + 1,
      }));

      // Add to ticket history
      setHistory((prev) => [ticket, ...prev]);

      triggerTriageCelebration(ticket.priority);
    } catch (err) {
      console.error('Routing failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSample = (text: string) => {
    setComplaintText(text);
  };

  const handleInstantRoute = (text: string) => {
    setComplaintText(text);
    handleRouteComplaint(text);
  };

  const handleTriggerFromOtherView = (text: string) => {
    setComplaintText(text);
    setActiveTab('triage');
    handleRouteComplaint(text);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const handleReset = () => {
    setQueueCounts(INITIAL_QUEUE_COUNTS);
    setCurrentTicket(null);
    setLatestDepartment(undefined);
    setActiveFilter(null);
    setHistory([]);
    setComplaintText('');
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleSelectHistoryTicket = (ticket: RoutedTicket) => {
    setCurrentTicket(ticket);
    setLatestDepartment(ticket.routed_department);
    setActiveTab('triage');
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const totalRouted = Object.values(queueCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Top Header with Tab Navigation */}
      <Header
        health={health}
        totalRouted={totalRouted}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onReset={handleReset}
        onOpenArch={() => setIsArchOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
        
        {/* VIEW 1: HOME PAGE */}
        {activeTab === 'home' && (
          <HomePage
            queueCounts={queueCounts}
            totalRouted={totalRouted}
            onNavigateTab={setActiveTab}
            onInstantRouteSample={handleTriggerFromOtherView}
          />
        )}

        {/* VIEW 2: TRIAGE CONSOLE & LIVE OPS */}
        {activeTab === 'triage' && (
          <div className="space-y-5 animate-fade-in">
            {/* Live Queue Counters */}
            <QueueBoard
              queueCounts={queueCounts}
              latestDepartment={latestDepartment}
              onFilterQueue={setActiveFilter}
              activeFilter={activeFilter}
            />

            {/* Benchmark Presets */}
            <SampleButtons
              samples={samples}
              onSelectSample={handleSelectSample}
              onInstantRoute={handleInstantRoute}
              loading={loading}
            />

            {/* 2-Column Ingestion Form & Result Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 space-y-4">
                <ComplaintForm
                  complaintText={complaintText}
                  onChangeText={setComplaintText}
                  onSubmit={handleRouteComplaint}
                  loading={loading}
                />

                {/* E-Commerce SLA Policy Box */}
                <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 text-xs space-y-2">
                  <div className="text-slate-300 font-bold uppercase tracking-wider text-[11px] flex items-center justify-between">
                    <span>E-Commerce SLA Policy</span>
                    <span className="text-cyan-400 font-mono text-[10px]">AI Priority Driven</span>
                  </div>
                  <ul className="text-slate-400 space-y-1.5 text-[11px] leading-relaxed">
                    <li className="flex items-center justify-between">
                      <span>🔴 <strong className="text-rose-300">Critical (&lt; 1h):</strong> Failed checkout charge / Fraud</span>
                      <span className="font-mono text-slate-500 text-[10px]">Desk P1</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>🟠 <strong className="text-amber-300">High (&lt; 4h):</strong> Damaged phone / Missing parcel</span>
                      <span className="font-mono text-slate-500 text-[10px]">Desk P2</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>🔵 <strong className="text-indigo-300">Medium (&lt; 12h):</strong> Size replacement / Tracking sync</span>
                      <span className="font-mono text-slate-500 text-[10px]">Desk P3</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>🟢 <strong className="text-emerald-300">Low (&lt; 24h):</strong> Warranty &amp; Product specifications</span>
                      <span className="font-mono text-slate-500 text-[10px]">Desk P4</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ResultCard
                  ticket={currentTicket}
                  loading={loading}
                />
              </div>
            </div>

            {/* Audit History Stream */}
            <HistoryLog
              tickets={history}
              activeFilter={activeFilter}
              onSelectTicket={handleSelectHistoryTicket}
              onClearHistory={handleClearHistory}
            />
          </div>
        )}

        {/* VIEW 3: DEPARTMENTS DIRECTORY */}
        {activeTab === 'departments' && (
          <DepartmentsDirectory
            queueCounts={queueCounts}
            tickets={history}
            onTriggerComplaint={handleTriggerFromOtherView}
            onSelectTicket={handleSelectHistoryTicket}
          />
        )}

        {/* VIEW 4: ANALYTICS & SLA MONITOR */}
        {activeTab === 'analytics' && (
          <AnalyticsView
            tickets={history}
            queueCounts={queueCounts}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-3.5 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>OmniRoute AI — E-Commerce Customer Support Ops Console</span>
          <span className="text-slate-400">Multilingual Ingestion ➔ Dynamic Priority SLA ➔ Desk Dispatch</span>
        </div>
      </footer>

      {/* Architecture & SLA Modal */}
      <ArchDiagramModal
        isOpen={isArchOpen}
        onClose={() => setIsArchOpen(false)}
      />

    </div>
  );
};
