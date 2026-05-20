import { useState, FormEvent } from "react";
import { Send, Phone, MessageSquare, MapPin, Instagram, Facebook, Globe, MessageCircle, ShoppingBag } from "lucide-react";
import { CompanySettings } from "../types";

export default function Contact({ settings }: { settings: CompanySettings }) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
    setFormState({ name: "", email: "", message: "" });
  };

  const contactMethods = [
    { label: "للكميات الكبيرة والطلبات الخاصة", value: "01040757347", type: "tel", icon: Phone, color: "coffee-primary" },
    { label: "للطلبات أقل من 10 كيلو", value: "01069618173", type: "tel", icon: ShoppingBag, color: "coffee-secondary" },
    { label: "الإدارة والتصدير", value: "01002109191", type: "tel", icon: Globe, color: "coffee-deep" },
    { label: "الإدارة والتصدير (إضافي)", value: "01003533135", type: "tel", icon: Phone, color: "coffee-deep" },
    { label: "للشكاوى وخدمة العملاء", value: "01062893494", type: "tel", icon: MessageSquare, color: "coffee-gold" },
    { label: "خدمة العملاء (إضافي)", value: "01018516175", type: "tel", icon: MessageCircle, color: "coffee-gold" }
  ];

  return (
    <div className="bg-coffee-bg min-h-screen selection:bg-coffee-secondary selection:text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-48 space-y-20 lg:space-y-32 text-right">
        <header className="space-y-8 max-w-4xl mr-0 ml-auto">
          <div className="flex items-center gap-4 text-coffee-secondary justify-end">
            <span className="text-micro">— Institutional Trade Hub</span>
            <div className="w-16 h-px bg-coffee-secondary/20" />
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-black text-coffee-deep leading-tight tracking-tight">نبني معكم <br/> <span className="text-coffee-primary not-italic border-b-[8px] border-coffee-primary/5">شراكات استراتيجية</span></h1>
          <p className="text-xl md:text-2xl text-coffee-brown/50 leading-relaxed italic font-medium max-w-3xl ml-auto">
             نحن هنا لتأمين احتياجاتكم اللوجستية وتوريد أرقى محاصيل البن العالمي مباشرة لمحامصكم ومنشآتكم التجارية بأسعار تنافسية.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          {/* Form column */}
          <div className="bg-white p-10 md:p-16 rounded-[60px] border border-coffee-primary/5 shadow-premium text-right order-2 lg:order-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-coffee-primary/5 rounded-bl-[100px] -z-0" />
            <form onSubmit={handleSubmit} className="relative z-10 space-y-10">
               <div className="space-y-8">
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase tracking-widest text-coffee-primary/60">الاسم الكامل للمنشأة / المسؤول</label>
                     <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-coffee-bg/50 border border-coffee-primary/5 rounded-2xl py-4 px-6 outline-none focus:border-coffee-secondary/20 transition-all text-coffee-deep text-lg font-medium text-right"
                      placeholder="اسمك الكريم..."
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase tracking-widest text-coffee-primary/60">بوابة التواصل (البريد الإلكتروني)</label>
                     <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-coffee-bg/50 border border-coffee-primary/5 rounded-2xl py-4 px-6 outline-none focus:border-coffee-secondary/20 transition-all text-coffee-deep text-lg font-mono text-right"
                      placeholder="email@domain.com"
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black uppercase tracking-widest text-coffee-primary/60">توصيف الطلب أو الشراكة</label>
                     <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-coffee-bg/50 border border-coffee-primary/5 rounded-3xl py-4 px-6 outline-none focus:border-coffee-secondary/20 transition-all text-coffee-deep text-lg font-medium resize-none text-right"
                      placeholder="شاركنا تفاصيل المشروع أو الحصة المطلوبة..."
                     />
                  </div>
               </div>

               <button
                type="submit"
                disabled={isSent}
                className="btn-primary w-full py-6 text-base group shadow-xl shadow-coffee-primary/10"
               >
                 <span className="flex items-center justify-center gap-4">
                    {isSent ? "تم إرسال طلبكم بنجاح" : "إرسال البيانات للمراجعة التجارية"}
                    {!isSent && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                 </span>
               </button>
            </form>
          </div>

          {/* Contact info column */}
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-8">
              <div className="flex items-center gap-3 justify-end text-coffee-secondary">
                 <h2 className="text-3xl font-serif font-black">قنوات الاتصال المباشرة</h2>
                 <Globe size={20} />
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {contactMethods.map((method, idx) => (
                  <a 
                    key={idx} 
                    href={`tel:${method.value}`} 
                    className="group bg-coffee-card p-8 rounded-[36px] flex items-center justify-between gap-6 border border-coffee-primary/5 hover:border-coffee-secondary/20 transition-all shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-coffee-primary group-hover:bg-coffee-primary group-hover:text-white transition-all shadow-sm shrink-0">
                      <method.icon size={20} />
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-coffee-brown/30 uppercase tracking-widest mb-1">{method.label}</p>
                      <p className="text-2xl md:text-3xl font-mono text-coffee-deep font-black tracking-tight">{method.value}</p>
                    </div>
                  </a>
                ))}

                <a href="https://wa.me/201040757347" target="_blank" rel="noopener noreferrer" className="group bg-emerald-500/5 p-8 rounded-[36px] flex items-center justify-between gap-6 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 shrink-0">
                    <MessageCircle size={20} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-emerald-600/60 uppercase tracking-widest mb-1">Direct B2B WhatsApp</p>
                    <p className="text-2xl md:text-3xl font-mono text-coffee-deep font-black tracking-tight">01040757347</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-8">
               <div className="flex items-center gap-3 justify-end text-coffee-primary">
                  <h2 className="text-3xl font-serif font-black">المقرات والمخازن</h2>
                  <MapPin size={20} />
               </div>
               
               <div className="space-y-6">
                  <div className="bg-white p-8 rounded-[36px] border border-coffee-primary/5 text-right shadow-sm flex items-center justify-between gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-coffee-primary/5 flex items-center justify-center text-coffee-primary shrink-0 group-hover:bg-coffee-primary group-hover:text-white transition-all">
                       <MapPin size={20} />
                    </div>
                    <div className="flex-grow">
                      <p className="text-[10px] font-black text-coffee-primary/40 uppercase tracking-widest mb-1">الإدارة العامة</p>
                      <p className="text-lg md:text-xl text-coffee-deep font-serif font-black leading-snug">ب 8 الدور الاول ابراج الظهران، كفر عبده، الاسكندريه</p>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[36px] border border-coffee-primary/5 text-right shadow-sm flex items-center justify-between gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-coffee-primary/5 flex items-center justify-center text-coffee-primary shrink-0 group-hover:bg-coffee-primary group-hover:text-white transition-all">
                       <MapPin size={20} />
                    </div>
                    <div className="flex-grow">
                      <p className="text-[10px] font-black text-coffee-primary/40 uppercase tracking-widest mb-1">المخازن والمصنع</p>
                      <p className="text-lg md:text-xl text-coffee-deep font-serif font-black leading-snug">طريق دمنهور الزراعي، مصنع انجال محمد الوليلي</p>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[36px] border border-coffee-primary/5 text-right shadow-sm flex items-center justify-between gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-coffee-primary/5 flex items-center justify-center text-coffee-primary shrink-0 group-hover:bg-coffee-primary group-hover:text-white transition-all">
                       <MapPin size={20} />
                    </div>
                    <div className="flex-grow">
                      <p className="text-[10px] font-black text-coffee-primary/40 uppercase tracking-widest mb-1">الإدارة الفرعيه</p>
                      <p className="text-lg md:text-xl text-coffee-deep font-serif font-black leading-snug">ميدان الساعه ، السيوف ،الاسكندريه</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* Social Links Block */}
            <div className="space-y-8 text-right bg-coffee-deep p-12 rounded-[60px] text-white relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-coffee-primary/20 to-transparent opacity-50" />
               <div className="relative z-10 flex items-center gap-4 justify-end">
                  <h3 className="text-[10px] font-black text-coffee-gold/60 uppercase tracking-[0.2em]">Official Social Channels</h3>
                  <div className="w-8 h-px bg-white/10" />
               </div>
               <div className="relative z-10 flex gap-6 justify-end">
                  <a href="https://www.facebook.com/share/1B57wXdtG6/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-coffee-primary hover:text-white transition-all shadow-sm">
                    <Facebook size={24} strokeWidth={1.5} />
                  </a>
                  <a href="https://whatsapp.com/channel/0029VbC5s928qIzzIsLIFq04" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
                    <MessageCircle size={24} strokeWidth={1.5} />
                  </a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
