import React from 'react';

interface LandslideLevelCardProps {
  level: number;
  title: string;
  area: string;
  status: string;
  colorClass: string;
  icon: React.ReactNode;
  iconColor: string;
  badge: string;
}

export const LandslideLevelCard: React.FC<LandslideLevelCardProps> = ({ 
    level, 
    title, 
    area, 
    status, 
    colorClass, 
    icon,
    iconColor,
    badge
}) => {
  return (
    <div className={`rounded-2xl border p-6 flex flex-col justify-between h-full transition-transform hover:scale-[1.01] duration-300 shadow-sm hover:shadow-md bg-white`}>
      <div>
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl bg-opacity-10 ${colorClass.split(' ')[0]}`}>
                <div className={iconColor}>{icon}</div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${colorClass.replace('bg-', 'bg-opacity-20 ')}`}>
                {badge}
            </span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-800 mb-1">{title}</h3>
        <p className="text-sm font-semibold text-slate-400 mb-6">مستوى {level}</p>
        
        <div className="mb-6">
            <p className="text-sm text-slate-500 mb-1">المساحة المتأثرة</p>
            <div className="flex items-baseline gap-1">
                 <span className={`text-3xl font-extrabold ${iconColor.replace('text-', 'text-opacity-90 ')}`}>{area}</span>
                 <span className="text-slate-500 font-medium">دونم</span>
            </div>
        </div>
      </div>

      <div className={`mt-auto p-4 rounded-xl border border-dashed ${level === 3 ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-200'}`}>
        <p className="text-xs font-bold uppercase text-slate-400 mb-2">الحالة التنظيمية</p>
        <p className={`text-sm font-bold leading-relaxed ${level === 3 ? 'text-red-800' : 'text-orange-800'}`}>
            {status}
        </p>
      </div>
    </div>
  );
};