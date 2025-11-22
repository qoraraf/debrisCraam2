import React, { useState, useEffect } from 'react';
import { StatusTicker } from './components/StatusTicker';
import { DashboardCard } from './components/DashboardCard';
import { KillChainFunnel } from './components/KillChainFunnel';
import { OperationalRadar } from './components/OperationalRadar';
import { ThreatTable } from './components/ThreatTable';
import { AnomalyAlert } from './components/AnomalyAlert';
import { ConjunctionEvent, FleetStatus, ValidationStatus, RiskLevel } from './types';
import { RefreshCw, Rocket, Menu, Clock } from 'lucide-react';

// --- Mock Data Generation ---
const generateMockData = (): ConjunctionEvent[] => {
  const events: ConjunctionEvent[] = [];
  const objects = ['DEB 14223', 'COSMOS 2251', 'FENGYUN 1C', 'SAT-X 002', 'UNK DEBRIS', 'STARLINK-3321'];
  
  for (let i = 0; i < 25; i++) {
    const isAnomaly = Math.random() > 0.8;
    const patera = Math.random() * 0.005; // Lowish probability
    const mc = isAnomaly ? patera * (10 + Math.random() * 50) : patera * (0.9 + Math.random() * 0.2);
    
    events.push({
      id: `CDM-${10000 + i}`,
      satelliteId: 'OURSAT-1',
      threatObject: objects[Math.floor(Math.random() * objects.length)],
      tca: 2 + Math.random() * 70, // 2 to 72 hours
      missDistance: 50 + Math.random() * 1000,
      probPatera: patera,
      probMonteCarlo: mc,
      status: ValidationStatus.VERIFIED,
      riskLevel: mc > 0.001 ? RiskLevel.CRITICAL : RiskLevel.WATCH,
      approachAngle: Math.random() * 360,
      isAnomaly: isAnomaly
    });
  }
  // Ensure we have a few criticals sorted by urgency
  return events.sort((a, b) => {
     if (a.riskLevel === RiskLevel.CRITICAL && b.riskLevel !== RiskLevel.CRITICAL) return -1;
     if (b.riskLevel === RiskLevel.CRITICAL && a.riskLevel !== RiskLevel.CRITICAL) return 1;
     return a.tca - b.tca; // Then by time
  });
};

const mockStatus: FleetStatus = {
  totalActive: 185511,
  screenedOut: 182761,
  pendingValidation: 0,
  verifiedThreats: 359,
  defconLevel: 2,
};

const App: React.FC = () => {
  const [data, setData] = useState<ConjunctionEvent[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    setData(generateMockData());
  }, []);

  const handleRefresh = () => {
    setLastUpdated(new Date());
    setData(prev => [...prev]); // Simulating refresh
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-6">
      {/* Top Nav / Header */}
      <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-900/30 border border-cyan-500/30 rounded-lg text-cyan-400">
            <Rocket size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">CRAAM <span className="text-slate-500 font-light">Dashboard</span></h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest">Collision Risk Assessment & Automated Maneuver</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right hidden md:block">
            <div className="flex items-center gap-2 text-xs text-slate-400 justify-end">
              <Clock size={14} />
              <span>UTC {lastUpdated.toISOString().slice(11, 19)}</span>
            </div>
            <div className="text-[10px] text-slate-600 uppercase font-mono mt-1">System Operational</div>
          </div>
          <button 
            onClick={handleRefresh}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <RefreshCw size={20} />
          </button>
          <button className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white md:hidden">
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Status Ticker */}
      <StatusTicker status={mockStatus} />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-6 h-auto lg:h-[800px]">
        
        {/* Q1: Kill Chain Funnel */}
        <DashboardCard title="The Kill Chain" className="lg:col-span-1 lg:row-span-1">
          <KillChainFunnel />
        </DashboardCard>

        {/* Q2: Operational Radar (Centerpiece) */}
        <DashboardCard title="Operational Radar" className="lg:col-span-1 lg:row-span-1">
          <OperationalRadar events={data} />
        </DashboardCard>

        {/* Q4: Anomaly Detection */}
        <DashboardCard title="Hidden Dangers" className="lg:col-span-1 lg:row-span-1">
          <AnomalyAlert events={data} />
        </DashboardCard>

        {/* Q3: Maneuver Table (Spans full width at bottom) */}
        <DashboardCard 
          title="Maneuver Decision Matrix" 
          className="lg:col-span-3 lg:row-span-1 min-h-[400px]"
          action={
            <div className="flex gap-2">
               <button className="bg-slate-700 hover:bg-slate-600 text-xs px-3 py-1.5 rounded text-white transition">Export Report</button>
               <button className="bg-cyan-600 hover:bg-cyan-500 text-xs px-3 py-1.5 rounded text-white shadow-lg shadow-cyan-500/20 transition font-bold">Review All 359</button>
            </div>
          }
        >
          <ThreatTable events={data} />
        </DashboardCard>

      </div>
    </div>
  );
};

export default App;