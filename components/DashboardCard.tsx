import React, { ReactNode } from 'react';

interface DashboardCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ title, children, className = '', action }) => {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-xl overflow-hidden flex flex-col shadow-lg ${className}`}>
      <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/30">
        <h2 className="text-lg font-semibold text-slate-100 uppercase tracking-wider flex items-center gap-2">
          <span className="w-1 h-4 bg-cyan-500 rounded-full"></span>
          {title}
        </h2>
        {action && <div>{action}</div>}
      </div>
      <div className="p-6 flex-1 overflow-hidden relative">
        {children}
      </div>
    </div>
  );
};