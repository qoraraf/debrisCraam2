import React from 'react';
import { ConjunctionEvent } from '../types';
import { AlertOctagon, TrendingUp, Info } from 'lucide-react';

interface Props {
  events: ConjunctionEvent[];
}

export const AnomalyAlert: React.FC<Props> = ({ events }) => {
  // Find events where Monte Carlo found a risk that Patera missed/underestimated
  const anomalies = events.filter(e => e.isAnomaly).sort((a, b) => b.probMonteCarlo - a.probMonteCarlo);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-start gap-3 p-4 bg-yellow-900/10 border border-yellow-500/20 rounded-lg mb-4">
        <AlertOctagon className="text-yellow-500 shrink-0 mt-1" size={20} />
        <div>
          <h4 className="text-sm font-bold text-yellow-400">Hidden Dangers Detected</h4>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            The Monte Carlo validation engine detected <strong>{anomalies.length} events</strong> where the standard Patera algorithm significantly underestimated collision probability (Non-Gaussian behavior detected).
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3">
        {anomalies.map(anomaly => (
          <div key={anomaly.id} className="group bg-slate-900/50 p-3 rounded border border-slate-700 hover:border-yellow-500/50 transition-colors cursor-pointer">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-slate-200">{anomaly.threatObject}</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 border border-slate-600">
                    TCA: {anomaly.tca.toFixed(1)}h
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-400">
                  Standard Model: <span className="text-slate-500 line-through">{(anomaly.probPatera * 100).toFixed(3)}%</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-yellow-400 font-bold text-sm justify-end">
                   <TrendingUp size={14} />
                   {(anomaly.probMonteCarlo * 100).toFixed(2)}%
                </div>
                <div className="text-[10px] text-emerald-500 mt-1">
                  +{(anomaly.probMonteCarlo / Math.max(anomaly.probPatera, 0.000001)).toFixed(1)}x Risk
                </div>
              </div>
            </div>
            
            {/* Gemini-style insight simulation */}
             <div className="mt-3 pt-3 border-t border-slate-800 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200">
               <div className="flex gap-2 text-[10px] text-cyan-400">
                  <Info size={12} className="mt-0.5"/>
                  <span>
                    <strong>AI Analysis:</strong> Object trajectory suggests high area-to-mass ratio variance (Debris). Atmospheric drag modeling in MC engine confirms collision path. Recommend Maneuver.
                  </span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};