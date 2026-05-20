import { Coffee, Phone, MapPin, Send, MessageCircle, ArrowLeft, Mail, Facebook, Instagram, ShoppingBag } from "lucide-react";
import { CompanySettings } from "../types";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

interface FooterProps {
  settings: CompanySettings;
}

export function Footer({ settings }: FooterProps) {
  // Safely parse website_texts
  let texts = {
    footer_description: "المصدر الرائد لاستيراد وتوريد أرقى سلالات القهوة الخضراء والمختصة للمحامص والمطاحن الكبرى، مع الالتزام بأعلى معايير الجودة العالمية."
  };

  try {
    if (typeof settings.website_texts === 'string' && settings.website_texts.trim().startsWith('{')) {
      const parsed = JSON.parse(settings.website_texts);
      texts = { ...texts, ...parsed };
    }
  } catch (e) {
    console.warn("Failed to parse website_texts in Footer", e);
  }

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/share/1B57wXdtG6/", label: "Facebook" },
    { icon: MessageCircle, href: "https://whatsapp.com/channel/0029VbC5s928qIzzIsLIFq04", label: "WhatsApp Channel" },
    { icon: Send, href: "https://wa.me/201040757347", label: "Direct WhatsApp" }
  ];

  const quickLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "المحاصيل", path: "/products" },
    { name: "العروض", path: "/offers" },
    { name: "المدونة", path: "/blog" },
    { name: "سياسات التعامل", path: "/policies" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  const contacts = [
    { label: "الطلبات والكميات", value: "01040757347", icon: Phone },
    { label: "طلبات أقل من 10 كيلو", value: "01069618173", icon: ShoppingBag },
    { label: "الإدارة والتصدير", value: "01002109191", icon: Phone },
    { label: "خدمة العملاء والشكاوى", value: "01062893494", icon: MessageCircle },
  ];

  const branches = [
    { 
      title: "الإدارة الرئيسية", 
      location: "الأسكندرية، كفر عبده، أبراج الظهران، الدور الأول",
      desc: "ب 8 الدور الاول ابراج الظهران"
    },
    { 
      title: "المصنع والخدمات اللوجستية", 
      location: "طريق دمنهور الزراعي، مصنع أنجال محمد الوليلي",
      desc: "مركز التوريد الرئيسي"
    },
    { 
      title: "الإدارة الفرعية", 
      location: "الأسكندرية، السيوف، ميدان الساعة",
      desc: "فرع ميدان الساعة"
    }
  ];

  return (
    <footer className="bg-white border-t border-coffee-primary/5 pt-10 pb-6 relative overflow-hidden text-right">
      {/* Subtle Background Pattern */}
      <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-[#FAF9F6]/50 to-transparent pointer-events-none" />
      
      <div className="max-w-8xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-bottom border-coffee-primary/5">
          <div className="max-w-xl space-y-2 text-center lg:text-right">
            <Link to="/" className="inline-block">
               {settings.logo_url ? (
                 <img 
                   src={settings.logo_url} 
                   alt={settings.company_name} 
                   className="h-10 w-auto object-contain mx-auto lg:mx-0 lg:ml-auto"
                   referrerPolicy="no-referrer"
                 />
               ) : (
                 <div className="flex flex-col items-center lg:items-end">
                    <span className="text-3xl font-arabic-calligraphy font-bold text-[#800000]">أنجال محمد الوليلي</span>
                 </div>
               )}
            </Link>
            <p className="text-sm text-coffee-brown/90 leading-relaxed font-medium">
              {texts.footer_description}
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center lg:items-end justify-center lg:justify-end">
             <div className="flex gap-2.5">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ y: -2 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-[#FAF9F6] border border-coffee-primary/5 flex items-center justify-center text-coffee-deep hover:bg-coffee-deep hover:text-white transition-all shadow-sm"
                    title={social.label}
                  >
                    <social.icon size={16} strokeWidth={1.5} />
                  </motion.a>
                ))}
             </div>
          </div>
        </div>

        {/* Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-8 py-8 border-t border-coffee-primary/5">
          
          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#8B0000] opacity-80">التنقل</h4>
            <ul className="space-y-2">
              {quickLinks.slice(0, 4).map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-sm font-bold text-coffee-deep hover:text-[#8B0000] transition-colors flex items-center gap-2 justify-end group"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#8B0000] opacity-80">التواصل</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
               {contacts.map((contact, i) => (
                 <div key={i} className="flex items-start gap-2.5 justify-end group">
                    <div className="text-right">
                       <p className="text-[8px] font-black uppercase tracking-widest text-coffee-brown/70 mb-0.5">{contact.label}</p>
                       <a href={`tel:${contact.value}`} className="text-xs font-mono font-black text-coffee-deep group-hover:text-[#8B0000] transition-colors">{contact.value}</a>
                    </div>
                    <div className="mt-1 text-coffee-gold group-hover:scale-110 transition-transform">
                       <contact.icon size={14} strokeWidth={2} />
                    </div>
                 </div>
               ))}
            </div>

            {/* WhatsApp Channel (Compact) */}
            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-coffee-primary/5 flex items-center gap-4 justify-between">
              <div className="text-right">
                  <h5 className="font-bold text-coffee-deep text-xs">قناة الواتساب</h5>
                  <p className="text-[9px] text-coffee-brown/80">أحدث الأسعار والعروض</p>
              </div>
              <a 
                href="https://whatsapp.com/channel/0029VbC5s928qIzzIsLIFq04" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-coffee-deep text-white text-[9px] font-bold hover:bg-black transition-all"
              >
                انضم الآن
              </a>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-4 space-y-6">
             <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[#8B0000] opacity-80">الفروع</h4>
             <div className="space-y-4">
                {branches.map((branch, i) => (
                  <div key={i} className="flex items-start gap-4 justify-end group">
                     <div className="text-right">
                        <h5 className="font-bold text-coffee-deep text-xs mb-0.5">{branch.title}</h5>
                        <p className="text-[10px] text-coffee-brown/60 leading-relaxed">{branch.location}</p>
                     </div>
                     <div className="mt-0.5 w-7 h-7 rounded-lg bg-[#FAF9F6] border border-coffee-primary/5 flex items-center justify-center text-coffee-deep group-hover:bg-coffee-deep group-hover:text-white transition-all shadow-sm">
                        <MapPin size={14} strokeWidth={1.5} />
                     </div>
                  </div>
                ))}
             </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-6 mt-6 border-t border-coffee-primary/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3">
              <p className="text-[10px] font-black text-coffee-brown/60 uppercase tracking-[0.2em]">
                &copy; {new Date().getFullYear()} {settings.company_name}. ALL RIGHTS RESERVED.
              </p>
              <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-[#8B0000]/70">
                 <Link to="/policies" className="hover:text-[#8B0000] transition-colors">سياسة الخصوصية</Link>
                 <Link to="/policies" className="hover:text-[#8B0000] transition-colors">شروط الاستخدام</Link>
                 <Link to="/policies" className="hover:text-[#8B0000] transition-colors">سياسة الشحن</Link>
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="flex flex-col items-center md:items-end">
                  <a 
                    href="https://www.elbadry.pro" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-arabic-calligraphy text-coffee-gold/80 hover:text-coffee-deep transition-all duration-500 mb-0.5"
                  >
                    Made with love by Elbadry Team
                  </a>
                  <div className="flex items-center gap-1.5">
                     <div className="w-1 h-1 rounded-full bg-coffee-gold" />
                     <div className="h-[1px] w-8 bg-coffee-gold/20" />
                     <div className="w-1 h-1 rounded-full bg-coffee-gold" />
                  </div>
               </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
