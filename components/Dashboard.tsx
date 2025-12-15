import React from 'react';
import { Header } from './Header';
import { AreaCard } from './AreaCard';
import { LandslideLevelCard } from './LandslideLevelCard';
import { SummaryChart } from './SummaryChart';
import { MapPin, AlertTriangle, AlertOctagon, PieChart } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0 print:w-full">
      <Header />
      
      <main className="space-y-8 mt-8 print:mt-4 print:space-y-6">
        {/* Section 1: Total Village Area */}
        <section aria-label="المساحة الكلية" className="print:break-inside-avoid">
            <AreaCard 
                title="المساحة الإجمالية لقرية الطيبة"
                value="3,939"
                unit="دونم"
                subValue="(3,938,982.86 م²)"
                icon={<MapPin className="w-8 h-8 text-blue-600" />}
                borderColor="border-blue-500"
            />
        </section>

        {/* Section 2: Landslide Classifications */}
        <section aria-label="تصنيف الانزلاقات" className="print:break-inside-avoid">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2 print:text-xl">
                <AlertTriangle className="w-6 h-6 text-slate-600" />
                <span>تصنيف مناطق الانزلاقات (دراسة 2024)</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
                {/* Level 3 */}
                <LandslideLevelCard 
                    level={3}
                    title="انزلاقات شديدة"
                    area="712.37"
                    status="يمنع البناء والإفراز والإشغال كلياً"
                    colorClass="bg-red-50 text-red-900 border-red-200"
                    iconColor="text-red-600"
                    icon={<AlertOctagon className="w-10 h-10" />}
                    badge="خطر مرتفع"
                />

                {/* Level 2 */}
                <LandslideLevelCard 
                    level={2}
                    title="انزلاقات متوسطة"
                    area="884.24"
                    status="يسمح البناء بشروط فنية مستقبلية من الوزارة"
                    colorClass="bg-orange-50 text-orange-900 border-orange-200"
                    iconColor="text-orange-600"
                    icon={<AlertTriangle className="w-10 h-10" />}
                    badge="خطر متوسط"
                />
            </div>
        </section>

        {/* Section 3: Summary & Visualization */}
        <section aria-label="الملخص البياني" className="print:break-inside-avoid">
             <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2 print:text-xl">
                <PieChart className="w-6 h-6 text-slate-600" />
                <span>التحليل الإجمالي للمساحات</span>
            </h2>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 print:border-slate-300 print:p-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center print:gap-4">
                    
                    {/* Text Summary */}
                    <div className="lg:col-span-1 space-y-6 print:space-y-4">
                        <div className="p-4 bg-slate-50 rounded-xl border-r-4 border-slate-400 print:bg-slate-50 print:border-slate-500">
                            <p className="text-sm text-slate-500 font-semibold mb-1">مجموع مساحات الانزلاقات</p>
                            <p className="text-3xl font-extrabold text-slate-800">1,596.61 <span className="text-lg font-medium text-slate-500">دونم</span></p>
                            <p className="text-xs text-slate-400 mt-1">(شديدة + متوسطة)</p>
                        </div>

                        <div className="p-4 bg-slate-50 rounded-xl border-r-4 border-slate-600 print:bg-slate-50 print:border-slate-700">
                            <p className="text-sm text-slate-500 font-semibold mb-1">نسبة المنطقة المتضررة</p>
                            <div className="flex items-end gap-2">
                                <p className="text-4xl font-extrabold text-indigo-700 print:text-indigo-900">41%</p>
                                <p className="text-sm text-slate-400 mb-1 font-medium">من مساحة القرية</p>
                            </div>
                             <p className="text-xs text-slate-400 mt-1">(≈ 40.5%)</p>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="lg:col-span-2 h-64 md:h-80 w-full print:h-64">
                        <SummaryChart 
                            severe={712.37}
                            moderate={884.24}
                            total={3939}
                        />
                    </div>
                </div>
            </div>
        </section>
        
        <footer className="text-center text-slate-400 text-sm mt-12 mb-4 print:mt-8 print:text-slate-500">
             بيانات رسمية بناءً على دراسة وزارة الإدارة المحلية - 2024
        </footer>
      </main>
    </div>
  );
};