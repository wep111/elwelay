import { ShieldCheck, Truck, CreditCard, Globe, Info } from "lucide-react";

export default function Policies() {
  return (
    <div className="bg-coffee-bg min-h-screen selection:bg-coffee-secondary selection:text-white">
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-48 mb-10 md:mb-20">
        <div className="space-y-10 text-right">
          <div className="flex items-center gap-4 justify-end">
            <span className="text-micro font-black uppercase tracking-widest text-coffee-secondary">— Governance & Compliance</span>
            <div className="w-16 h-px bg-coffee-secondary/20" />
          </div>
          <h2 className="text-5xl md:text-8xl font-serif font-black text-coffee-deep leading-tight tracking-tight">
            سياسات <br className="md:hidden" /> <span className="text-coffee-primary not-italic border-b-8 border-coffee-primary/5">الحوكمة التجارية</span>
          </h2>
          <p className="text-xl md:text-2xl text-coffee-brown/50 leading-relaxed italic font-medium max-w-3xl ml-auto">
            نلتزم بأعلى معايير الشفافية والاحترافية في كافة مراحل التوريد والخدمات اللوجستية لضمان استدامة شراكتنا.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 lg:space-y-40 pb-32">
        
        {/* Payment Policy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="space-y-10 text-right order-2 lg:order-1">
             <div className="flex items-center gap-4 justify-end text-coffee-secondary">
                <span className="text-micro uppercase font-black tracking-widest text-coffee-secondary/40">Financial Framework</span>
                <CreditCard size={20} />
             </div>
             <h3 className="text-4xl md:text-6xl font-serif font-black text-coffee-deep">سياسة الدفع</h3>
             <div className="space-y-8">
                {[
                   { title: "التحصيل المصرفي", detail: "في حالة الدفع عن طريق حساب بنكي أو إنستا باي (InstaPay)، يتم تحويل المبلغ بالكامل قبل البدء في عملية شحن البضاعة." },
                   { title: "المحافظ الإلكترونية", detail: "تضاف عمولة 1% من إجمالي قيمة الطلب عند الدفع عبر المحافظ الإلكترونية المتنوعة." },
                   { title: "الدفع عند الاستلام", detail: "يتوفر خيار الدفع كاش (COD) لبعض المناطق والكميات المحددة مسبقاً من الإدارة." }
                ].map((item, i) => (
                  <div key={i} className="group flex gap-8 justify-end border-r-2 border-coffee-primary/5 pr-8 hover:border-coffee-secondary transition-colors">
                     <div className="space-y-2">
                        <h4 className="text-lg font-black text-coffee-deep">{item.title}</h4>
                        <p className="text-lg text-coffee-brown/60 leading-relaxed italic">{item.detail}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="rounded-[60px] bg-white p-16 shadow-premium border border-coffee-primary/5 order-1 lg:order-2 flex flex-col items-center justify-center space-y-8 group hover:scale-[1.02] transition-transform duration-700">
             <div className="w-24 h-24 rounded-3xl bg-coffee-bg flex items-center justify-center text-coffee-primary shadow-sm">
                <CreditCard size={32} strokeWidth={1.5} />
             </div>
             <div className="text-center space-y-2">
                <p className="text-coffee-deep font-black text-xl">Secure Transactions</p>
                <p className="text-coffee-brown/30 text-[10px] uppercase font-black tracking-widest">Official Corporate Hub Only</p>
             </div>
          </div>
        </div>

        {/* Shipping Policy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center bg-white rounded-[100px] p-10 md:p-24 shadow-premium border border-coffee-primary/5">
          <div className="rounded-[60px] bg-coffee-bg p-16 flex flex-col items-center justify-center space-y-8 group hover:scale-[0.98] transition-transform duration-700">
             <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center text-coffee-secondary shadow-sm">
                <Truck size={32} strokeWidth={1.5} />
             </div>
             <div className="text-center space-y-2">
                <p className="text-coffee-deep font-black text-xl">Argent Shipping Co.</p>
                <p className="text-coffee-brown/30 text-[10px] uppercase font-black tracking-widest">Primary Logistics Carrier</p>
             </div>
          </div>
          <div className="space-y-10 text-right">
             <div className="flex items-center gap-4 justify-end text-coffee-secondary">
                <span className="text-micro uppercase font-black tracking-widest text-coffee-secondary/40">Global Logistics</span>
                <Truck size={20} />
             </div>
             <h3 className="text-4xl md:text-6xl font-serif font-black text-coffee-deep">سياسة الشحن</h3>
             <div className="space-y-8">
                {[
                   { title: "الناقل الرسمي", detail: "يتم تنفيذ جميع عمليات الشحن عن طريق شركة 'ارجينت' لضمان سرعة وكفاءة التوصيل." },
                   { title: "الشحن المجاني (المناطقي)", detail: "متاح للقاهرة والإسكندرية ودمنهور والجيزة للطلبيات التي تتجاوز حمولتها 1 طن." },
                   { title: "الشحن المجاني (المحافظات)", detail: "متاح لبقية المحافظات للطلبيات التي تتجاوز حمولتها 3 طن." },
                   { title: "المناطق المحظورة", detail: "نعتذر عن عدم وجود عمليات شحن موجهة لمنطقة شمال سيناء في الوقت الحالي." }
                ].map((item, i) => (
                   <div key={i} className="group flex gap-8 justify-end border-r-2 border-coffee-primary/5 pr-8 hover:border-coffee-secondary transition-colors">
                     <div className="space-y-2">
                        <h4 className="text-lg font-black text-coffee-deep">{item.title}</h4>
                        <p className="text-lg text-coffee-brown/60 leading-relaxed italic">{item.detail}</p>
                     </div>
                   </div>
                ))}
             </div>
          </div>
        </div>

        {/* Export Policy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <div className="space-y-10 text-right order-2 lg:order-1">
             <div className="flex items-center gap-4 justify-end text-coffee-gold">
                <span className="text-micro uppercase font-black tracking-widest text-coffee-gold/40">International Trade</span>
                <Globe size={20} />
             </div>
             <h3 className="text-4xl md:text-6xl font-serif font-black text-coffee-deep">سياسة التصدير</h3>
             <div className="space-y-8">
                {[
                   { title: "تأمين الجدية", detail: "لا يتم إصدار أو تجهيز بضاعة للتصدير الخارجي إلا بعد سداد 30% مقدم من إجمالي القيمة." },
                   { title: "المواصفات القياسية", detail: "نلتزم بكافة الشهادات العالمية واختبارات سلامة الغذاء المطلوبة دولياً." },
                   { title: "بورصة الأسعار", detail: "تخضع أسعار التصدير لبورصة البن العالمية لحظة الاتفاق والتعاقد الرسمي." }
                ].map((item, i) => (
                  <div key={i} className="group flex gap-8 justify-end border-r-2 border-coffee-primary/5 pr-8 hover:border-coffee-gold transition-colors">
                     <div className="space-y-2">
                        <h4 className="text-lg font-black text-coffee-deep">{item.title}</h4>
                        <p className="text-lg text-coffee-brown/60 leading-relaxed italic">{item.detail}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="rounded-[60px] bg-coffee-deep p-16 text-white flex flex-col items-center justify-center space-y-8 relative overflow-hidden group shadow-3xl hover:scale-[1.02] transition-transform duration-700">
             <div className="absolute inset-0 bg-gradient-to-br from-coffee-primary/20 to-transparent opacity-50" />
             <div className="relative z-10 w-24 h-24 rounded-3xl bg-white/10 flex items-center justify-center text-coffee-gold backdrop-blur-sm border border-white/10 shadow-2xl">
                <Globe size={32} strokeWidth={1} />
             </div>
             <div className="relative z-10 text-center space-y-2">
                <p className="font-black text-xl">Verified Exporting</p>
                <p className="text-white/30 text-[10px] uppercase font-black tracking-widest">Global Compliance Standard</p>
             </div>
          </div>
        </div>

        {/* Global Alert Notification */}
        <div className="bg-coffee-card/50 border border-coffee-primary/5 rounded-[60px] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center text-right shadow-sm border-dashed">
           <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-coffee-primary shrink-0">
              <Info size={28} />
           </div>
           <div className="space-y-3">
              <h4 className="text-xl font-black text-coffee-deep">ملاحظة تنظيمية هامة</h4>
              <p className="text-base text-coffee-brown/70 leading-relaxed italic font-medium">
                 هذه السياسات تعتبر جزءاً لا يتجزأ من شروط التعاقد الرسمية مع شركة أنجال الوليلي. نحتفظ بالحق في تحديث البنود وفقاً لمتطلبات البورصة العالمية واللوائح المحلية مع إشعار العملاء المباشرين.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}
