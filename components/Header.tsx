import React from 'react';
import { Building2, Printer } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200 py-6 px-4 sm:px-8 mt-4 rounded-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 print:shadow-none print:border-none print:mt-0 print:pt-0">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 print:border-slate-300">
             <Building2 className="w-8 h-8 text-blue-800" />
        </div>
        <div className="text-right">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                ملخص مناطق الانزلاقات
            </h1>
            <p className="text-slate-500 font-medium text-lg mt-1 print:text-slate-700">
                قرية الطيبة
            </p>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="hidden md:block text-left opacity-70 print:block print:opacity-100 print:text-left">
           <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1 print:text-slate-500">المصدر</div>
           <div className="text-sm font-bold text-slate-700">وزارة الإدارة المحلية</div>
           <div className="text-xs text-slate-500 print:text-slate-600">دراسة 2024</div>
        </div>

        <button 
          onClick={() => window.print()} 
          className="print:hidden flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-sm font-semibold text-sm"
        >
          <Printer className="w-4 h-4" />
          <span>طباعة التقرير</span>
        </button>
      </div>
    </header>
  );
};