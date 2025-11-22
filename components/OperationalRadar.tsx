import React, { useMemo, useState } from 'react';
import { ConjunctionEvent, RiskLevel } from '../types';

interface Props {
  events: ConjunctionEvent[];
}

export const OperationalRadar: React.FC<Props> = ({ events }) => {
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);
  
  // Config
  const size = 400;
  const center = size / 2;
  const maxRadius = size / 2 - 20;
  const maxTCA = 72; // 72 hours max on radar

  // Filter for radar (only Verified or Critical)
  const radarEvents = useMemo(() => {
    return events.filter(e => e.tca <= maxTCA && e.riskLevel !== RiskLevel.SAFE);
  }, [events]);

  // Helper to convert polar to cartesian
  const polarToCartesian = (angleDegrees: number, tca: number) => {
    const angleRad = (angleDegrees - 90) * (Math.PI / 180); // -90 to start at top
    // Invert radius: Center is 0 hours (collision), Edge is 72h (safe)
    // Actually, usually center is "me". So closer to center = less time to impact.
    const radius = (tca / maxTCA) * maxRadius; 
    
    return {
      x: center + radius * Math.cos(angleRad),
      y: center + radius * Math.sin(angleRad)
    };
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
      <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="max-w-[400px] max-h-[400px]">
        <defs>
          <radialGradient id="radar-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="rgba(6, 182, 212, 0.2)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>
        </defs>

        {/* Background Gradient */}
        <circle cx={center} cy={center} r={maxRadius} fill="url(#radar-gradient)" />

        {/* Rings (Time thresholds) */}
        {[12, 24, 48, 72].map((hour, i) => {
          const r = (hour / maxTCA) * maxRadius;
          return (
            <g key={hour}>
              <circle 
                cx={center} 
                cy={center} 
                r={r} 
                fill="none" 
                stroke="#334155" 
                strokeWidth="1" 
                strokeDasharray="4 4"
              />
              <text 
                x={center + 5} 
                y={center - r + 10} 
                fill="#64748b" 
                fontSize="10" 
                className="font-mono"
              >
                {hour}h
              </text>
            </g>
          );
        })}

        {/* Crosshairs */}
        <line x1={center} y1={20} x2={center} y2={size - 20} stroke="#334155" strokeWidth="1" />
        <line x1={20} y1={center} x2={size - 20} y2={center} stroke="#334155" strokeWidth="1" />

        {/* Own Ship */}
        <circle cx={center} cy={center} r={4} fill="#06b6d4" className="animate-pulse" />

        {/* Radar Sweep Animation (Pure CSS via transparent cone) */}
        <g className="radar-scan" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
           <path 
             d={`M ${center} ${center} L ${center} 20 A ${maxRadius} ${maxRadius} 0 0 1 ${center + maxRadius} ${center} Z`} 
             fill="url(#sweep-gradient)" 
             opacity="0.3"
           />
        </g>
        <defs>
          <linearGradient id="sweep-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
             <stop offset="0%" stopColor="transparent" />
             <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Threats */}
        {radarEvents.map((e) => {
          const pos = polarToCartesian(e.approachAngle, e.tca);
          const isHovered = hoveredEvent === e.id;
          
          // Size based on probability (log scaleish)
          const dotSize = Math.max(3, Math.log10(e.probMonteCarlo * 10000) * 3); 

          return (
            <g 
              key={e.id} 
              onMouseEnter={() => setHoveredEvent(e.id)}
              onMouseLeave={() => setHoveredEvent(null)}
              className="cursor-pointer transition-all duration-200"
              style={{ opacity: hoveredEvent && !isHovered ? 0.3 : 1 }}
            >
              <circle 
                cx={pos.x} 
                cy={pos.y} 
                r={dotSize} 
                fill={e.isAnomaly ? '#fbbf24' : '#ef4444'}
                stroke={isHovered ? '#fff' : 'none'}
                strokeWidth={2}
                className="transition-all"
              />
              {/* Effect rings for high probability */}
              {e.probMonteCarlo > 0.01 && (
                 <circle cx={pos.x} cy={pos.y} r={dotSize + 4} fill="none" stroke={e.isAnomaly ? '#fbbf24' : '#ef4444'} strokeOpacity="0.5">
                    <animate attributeName="r" from={dotSize} to={dotSize + 10} dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.8" to="0" dur="1.5s" repeatCount="indefinite" />
                 </circle>
              )}
              
              {isHovered && (
                <g>
                  <rect x={pos.x + 10} y={pos.y - 25} width="120" height="50" rx="4" fill="#1e293b" stroke="#475569" />
                  <text x={pos.x + 18} y={pos.y - 10} fill="#fff" fontSize="10" fontWeight="bold">{e.threatObject}</text>
                  <text x={pos.x + 18} y={pos.y + 5} fill="#cbd5e1" fontSize="9" className="font-mono">TCA: {e.tca.toFixed(1)}h</text>
                  <text x={pos.x + 18} y={pos.y + 16} fill={e.isAnomaly ? '#fbbf24' : '#ef4444'} fontSize="9" fontWeight="bold">
                    PoC: {(e.probMonteCarlo * 100).toFixed(2)}%
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
      
      <div className="absolute bottom-2 right-2 text-[10px] text-slate-500 font-mono text-right">
        <div className="flex items-center gap-1 justify-end">
           <div className="w-2 h-2 rounded-full bg-red-500"></div> <span>Verified Threat</span>
        </div>
        <div className="flex items-center gap-1 justify-end mt-1">
           <div className="w-2 h-2 rounded-full bg-yellow-400"></div> <span>Anomaly (MC &gt; Patera)</span>
        </div>
        <div className="mt-2">Range: 72 Hours</div>
      </div>
    </div>
  );
};