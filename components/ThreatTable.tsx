import React from 'react';
import { ConjunctionEvent, RiskLevel } from '../types';
import { CheckCircle, AlertTriangle, Eye, Zap } from 'lucide-react';

interface Props {
  events: ConjunctionEvent[];
}

export const ThreatTable: React.FC<Props> = ({ events }) => {
  return (
    <div className="overflow-x-auto h-full">
      <table className="w-full text-left text-sm text-slate-400">
        <thead className="text-xs uppercase bg-slate-900/50 text-slate-300 sticky top-0 z-10">
          <tr>
            <th className="px-4 py-3 rounded-tl-lg">Threat Object</th>
            <th className="px-4 py-3">Sat ID</th>
            <th className="px-4 py-3 text-right">TCA (hrs)</th>
            <th className="px-4 py-3 text-right">Patera %</th>
            <th className="px-4 py-3 text-right bg-slate-800/50 border-b-2 border-cyan-500/50">MC % (Truth)</th>
            <th className="px-4 py-3">Recommendation</th>
            <th className="px-4 py-3 text-center rounded-tr-lg">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {events.slice(0, 8).map((event) => {
            const isUrgent = event.tca < 12;
            const delta = event.probMonteCarlo - event.probPatera;
            const isHiddenDanger = delta > 0.001; // Significant increase

            return (
              <tr key={event.id} className="hover:bg-slate-800/50 transition-colors group">
                <td className="px-4 py-3 font-mono text-slate-200 flex items-center gap-2">
                  {isHiddenDanger && <Zap size={14} className="text-yellow-400 animate-pulse" />}
                  {event.threatObject}
                </td>
                <td className="px-4 py-3">{event.satelliteId}</td>
                <td className={`px-4 py-3 font-mono text-right ${isUrgent ? 'text-red-400 font-bold' : ''}`}>
                  {event.tca.toFixed(2)}
                </td>
                <td className="px-4 py-3 font-mono text-right text-slate-500">
                  {(event.probPatera * 100).toFixed(4)}%
                </td>
                <td className={`px-4 py-3 font-mono text-right font-bold bg-slate-800/30 ${isHiddenDanger ? 'text-yellow-400' : 'text-white'}`}>
                  {(event.probMonteCarlo * 100).toFixed(4)}%
                </td>
                <td className="px-4 py-3">
                   {event.probMonteCarlo > 0.01 ? (
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-900/30 text-red-400 border border-red-500/30">
                       AUTO-MANEUVER
                     </span>
                   ) : (
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-900/30 text-yellow-400 border border-yellow-500/30">
                       MONITOR
                     </span>
                   )}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 hover:bg-cyan-900/50 rounded text-cyan-400" title="Details">
                      <Eye size={16} />
                    </button>
                    <button className="p-1 hover:bg-emerald-900/50 rounded text-emerald-400" title="Approve Maneuver">
                      <CheckCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {events.length > 8 && (
        <div className="text-center py-2 text-xs text-slate-500 border-t border-slate-700">
          + {events.length - 8} more critical events
        </div>
      )}
    </div>
  );
};