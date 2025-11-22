import React from 'react';
import { ResponsiveContainer, FunnelChart, Funnel, LabelList, Tooltip, Cell } from 'recharts';

const data = [
  { value: 185511, name: 'Raw CDMs', fill: '#334155' },
  { value: 2750, name: 'Patera High Risk', fill: '#fbbf24' },
  { value: 359, name: 'MC Confirmed', fill: '#ef4444' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-xl">
        <p className="text-slate-300 text-sm font-bold">{data.name}</p>
        <p className="text-cyan-400 font-mono">{data.value.toLocaleString()} Events</p>
      </div>
    );
  }
  return null;
};

export const KillChainFunnel: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] flex flex-col">
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip content={<CustomTooltip />} />
            <Funnel
              dataKey="value"
              data={data}
              isAnimationActive
            >
              <LabelList position="right" fill="#94a3b8" stroke="none" dataKey="name" />
              {data.map((entry, index) => (
                 <Cell key={`cell-${index}`} fill={entry.fill} stroke="#1e293b" strokeWidth={2} />
              ))}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 px-4 py-2 bg-slate-900/50 rounded text-center">
        <p className="text-xs text-slate-400">
          Automated logic reduced workload by <span className="text-emerald-400 font-bold">99.8%</span>
        </p>
      </div>
    </div>
  );
};