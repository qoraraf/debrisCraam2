import React from 'react';
import { FleetStatus } from '../types';
import { AlertTriangle, ShieldCheck, Activity, Filter } from 'lucide-react';

interface StatusTickerProps {
  status: FleetStatus;
}

export const StatusTicker: React.FC<StatusTickerProps> = ({ status }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {/* Total Active */}
      <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-lg flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Active Conjunctions</p>
          <p className="text-2xl font-mono text-white mt-1">{status.totalActive.toLocaleString()}</p>
        </div>
        <div className="p-2 bg-slate-700/50 rounded-full text-slate-300">
          <Activity size={20} />
        </div>
      </div>

      {/* Screened Out */}
      <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-lg flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Screened Out (Patera)</p>
          <p className="text-2xl font-mono text-emerald-400 mt-1">{status.screenedOut.toLocaleString()}</p>
        </div>
        <div className="p-2 bg-emerald-900/30 rounded-full text-emerald-400">
          <Filter size={20} />
        </div>
      </div>

      {/* Pending */}
      <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-lg flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Pending Validation</p>
          <p className="text-2xl font-mono text-yellow-400 mt-1">{status.pendingValidation}</p>
        </div>
        <div className="p-2 bg-yellow-900/30 rounded-full text-yellow-400">
          <ShieldCheck size={20} />
        </div>
      </div>

      {/* Verified Threats - The Critical Metric */}
      <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-lg flex items-center justify-between shadow-md relative overflow-hidden group">
        <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
        <div className="relative z-10">
          <p className="text-red-300 text-xs uppercase tracking-widest font-bold">Verified Threats</p>
          <p className="text-3xl font-mono font-bold text-white mt-1 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]">
            {status.verifiedThreats}
          </p>
        </div>
        <div className="relative z-10 p-2 bg-red-500/20 rounded-full text-red-400">
          <AlertTriangle size={24} />
        </div>
      </div>

      {/* DEFCON Status */}
      <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg flex flex-col items-center justify-center text-center relative overflow-hidden">
        <p className="text-slate-500 text-[10px] uppercase tracking-widest">Operational Status</p>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
          <span className="text-xl font-black text-red-500 tracking-tighter">DEFCON {status.defconLevel}</span>
        </div>
        <div className="mt-1 text-xs text-red-400/80 font-mono">
          &lt; 24h Warning Active
        </div>
      </div>
    </div>
  );
};