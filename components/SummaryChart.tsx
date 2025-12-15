import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SummaryChartProps {
  severe: number;
  moderate: number;
  total: number;
}

export const SummaryChart: React.FC<SummaryChartProps> = ({ severe, moderate, total }) => {
  const safe = total - (severe + moderate);
  
  const data = [
    { name: 'انزلاقات شديدة', value: severe, color: '#dc2626' }, // red-600
    { name: 'انزلاقات متوسطة', value: moderate, color: '#f59e0b' }, // amber-500
    { name: 'مناطق آمنة', value: safe, color: '#10b981' }, // emerald-500
  ];

  // Custom tooltip to handle RTL and styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-100 shadow-lg rounded-lg text-right">
          <p className="text-sm font-bold text-slate-800">{payload[0].name}</p>
          <p className="text-sm text-slate-500">
            {Number(payload[0].value).toLocaleString('en-US', { maximumFractionDigits: 2 })} دونم
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {((payload[0].value / total) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center text-sm font-medium text-slate-600">
            <span 
                className="inline-block w-3 h-3 rounded-full ml-2" 
                style={{ backgroundColor: entry.color }}
            />
            {entry.value}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="w-full h-full min-h-[250px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
      
      {/* Center Text Overlay */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[60%] text-center pointer-events-none">
        <p className="text-xs text-slate-400 font-bold">المجموع</p>
        <p className="text-lg font-bold text-slate-700">{total.toLocaleString()}</p>
        <p className="text-[10px] text-slate-400">دونم</p>
      </div>
    </div>
  );
};