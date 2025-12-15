import React from 'react';

interface AreaCardProps {
  title: string;
  value: string;
  unit: string;
  subValue: string;
  icon: React.ReactNode;
  borderColor: string;
}

export const AreaCard: React.FC<AreaCardProps> = ({ title, value, unit, subValue, icon, borderColor }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border-r-8 ${borderColor} flex flex-col md:flex-row items-center md:items-start justify-between gap-6`}>
      <div className="flex-1 text-center md:text-right">
        <h3 className="text-slate-500 font-semibold text-lg mb-2">{title}</h3>
        <div className="flex items-baseline justify-center md:justify-start gap-2">
            <span className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">{value}</span>
            <span className="text-xl text-slate-600 font-medium">{unit}</span>
        </div>
        <div className="mt-2 inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-sm font-mono">
            {subValue}
        </div>
      </div>
      <div className="p-4 bg-slate-50 rounded-full shadow-inner">
        {icon}
      </div>
    </div>
  );
};