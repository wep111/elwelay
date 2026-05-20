import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, Download, Loader2, ArrowLeft, TrendingUp, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { apiService } from "../services/apiService";
import { DailyPriceList } from "../types";
import { InteractivePriceTable } from "../components/InteractivePriceTable";

export default function DailyPrices() {
  const [dailyPrice, setDailyPrice] = useState<DailyPriceList | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const price = await apiService.getDailyPriceList();
        setDailyPrice(price);
      } catch (error) {
        console.error("Error fetching daily prices:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-coffee-bg flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-coffee-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-coffee-bg selection:bg-coffee-secondary selection:text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="space-y-8 text-right">
          <div className="flex items-center gap-4 text-coffee-secondary justify-end">
             <span className="text-micro">— Real-time Market Intelligence</span>
             <div className="w-16 h-px bg-coffee-secondary/20" />
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-black text-coffee-deep leading-tight tracking-tight">
             نشرة الأسعار <br/> <span className="text-coffee-primary not-italic">الرسمية لليوم</span>
          </h1>
          <p className="text-xl md:text-2xl text-coffee-brown/50 max-w-2xl ml-auto leading-relaxed italic font-medium">
             نلتزم بالشفافية المطلقة مع شركائنا، نوفر لكم تحديثات يومية لأسعار البن الأخضر والمحمص بناءً على مؤشرات البورصة العالمية.
          </p>
        </div>
      </section>

      {dailyPrice ? (
        <section className="max-w-7xl mx-auto px-4 md:px-12 pb-32">
          {/* Main Display Container */}
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* Control Panel (Sticky on Desktop) */}
            <div className="w-full lg:w-1/3 lg:sticky lg:top-32 space-y-8 order-2 lg:order-1">
              <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-premium border border-coffee-primary/5 space-y-8 text-right">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 justify-end text-coffee-secondary">
                    <span className="text-xs font-black uppercase tracking-widest">{dailyPrice.date}</span>
                    <Calendar size={18} />
                  </div>
                  <h2 className="text-4xl font-serif font-black text-coffee-deep leading-tight">
                    {dailyPrice.title}
                  </h2>
                </div>

                <div className="p-6 bg-coffee-card rounded-3xl border border-coffee-primary/5 flex items-center justify-between">
                   <div className="flex flex-col items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[8px] font-black text-emerald-600 uppercase">Live Index</span>
                   </div>
                   <div className="w-px h-8 bg-coffee-primary/10" />
                   <div className="text-right">
                      <span className="text-[10px] font-black text-coffee-brown/40 block mb-1">حالة القائمة</span>
                      <span className="text-sm font-bold text-coffee-deep">نشط ومعتمد</span>
                   </div>
                </div>

                <p className="text-coffee-brown/60 leading-relaxed">
                  {dailyPrice.notes || "هذه هي قائمة الأسعار الرسمية والنهائية المعتمدة للتوريد اليوم. تشمل المواليد الخام والعينات المحمصة المتاحة في مخازننا."}
                </p>

                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => window.open(dailyPrice.price_image, '_blank')}
                    className="btn-primary w-full !py-6 bg-coffee-deep text-white shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3 group"
                  >
                    <span>فتح القائمة كاملة</span>
                    <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                  </button>
                  
                  <Link 
                    to="/products"
                    className="btn-primary w-full !py-6 bg-white border-2 border-coffee-primary/10 text-coffee-deep hover:bg-coffee-card transition-all flex items-center justify-center gap-3"
                  >
                    <span>تصفح المنتجات بالتفصيل</span>
                    <ArrowLeft size={20} />
                  </Link>
                </div>

                <div className="pt-4 border-t border-coffee-primary/5 flex items-center justify-end gap-3 text-coffee-brown/40">
                   <span className="text-xs font-medium">نوصي بتحميل النسخة للأرشيف</span>
                   <Info size={16} />
                </div>
              </div>

              {/* Quick WhatsApp Support */}
              <a 
                href={`https://wa.me/201040757347?text=استفسار بخصوص قائمة أسعار: ${dailyPrice.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-emerald-500 hover:bg-emerald-600 text-white rounded-[32px] p-8 text-center transition-all shadow-xl group"
              >
                 <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-[0.2em] opacity-60">WhatsApp Support</span>
                    <span className="text-xl font-bold">اطلب توريد فوراً من هنا</span>
                 </div>
              </a>
            </div>

            {/* Price List Image Content */}
            <div className="w-full lg:w-2/3 order-1 lg:order-2">
               <div className="bg-white rounded-[40px] p-4 md:p-8 shadow-premium border border-coffee-primary/5 min-h-auto lg:min-h-[600px] flex items-start justify-center">
                  <div 
                    className="relative w-full rounded-2xl overflow-hidden shadow-2xl cursor-zoom-in group"
                    onClick={() => window.open(dailyPrice.price_image, '_blank')}
                  >
                    <img 
                      src={dailyPrice.price_image} 
                      className="w-full h-auto block" 
                      alt={dailyPrice.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1200&auto=format&fit=crop";
                      }}
                      style={{ 
                        backgroundColor: '#f8f5f2'
                      }}
                    />
                    
                    {/* Hover Visual Guide */}
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                       <div className="bg-white/90 backdrop-blur px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 text-coffee-deep font-black uppercase text-xs tracking-widest border border-white">
                          <Download size={18} />
                          <span>اضغط للمشاهدة بحجم كبير</span>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Detailed Technical Table Container */}
          <div className="mt-32 space-y-16">
            <div className="flex flex-col items-center gap-4 text-center max-w-2xl mx-auto">
               <div className="w-16 h-1.5 bg-coffee-primary/20 rounded-full" />
               <h3 className="text-4xl md:text-5xl font-serif font-black text-coffee-deep leading-tight">
                  تحليل <span className="text-coffee-primary">الأصناف</span> والمواصفات
               </h3>
               <p className="text-coffee-brown/50 text-lg">
                  نقدم لك شفافية كاملة في بيانات المحاصيل المتاحة ودرجات الرطوبة والكثافة والتقييم الحسي
               </p>
            </div>

            <div className="bg-white rounded-[50px] shadow-2xl border border-coffee-primary/5 overflow-hidden">
               <div className="overflow-x-auto">
                  <InteractivePriceTable />
               </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="py-40 text-center max-w-xl mx-auto space-y-8 px-6">
           <div className="w-20 h-20 bg-coffee-card rounded-full flex items-center justify-center text-coffee-primary/20 mx-auto">
              <TrendingUp size={40} />
           </div>
           <h2 className="text-3xl font-serif font-black text-coffee-deep">لا تتوفر قائمة أسعار حالياً</h2>
           <p className="text-coffee-brown/50">يرجى مراجعة الموقع لاحقاً أو التواصل معنا مباشرة عبر الواتساب للاستفسار عن أسعار اليوم.</p>
           <Link to="/" className="inline-flex items-center gap-2 text-coffee-secondary font-black uppercase tracking-widest hover:translate-x-[-10px] transition-all">
              <ArrowLeft size={18} />
              العودة للرئيسية
           </Link>
        </div>
      )}
    </div>
  );
}
