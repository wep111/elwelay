import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Award, 
  Calendar, 
  Coffee as CoffeeIcon, 
  Download, 
  MessageCircle, 
  Plus, 
  X, 
  ShieldCheck, 
  Truck, 
  Trophy,
  Globe,
  ShoppingBag
} from "lucide-react";
import { Link } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useCart } from "../context/CartContext";
import { Product, DailyOffer, CompanySettings, DailyPriceList, Blend } from "../types";
import { BlogSection } from "../components/BlogSection";
import { PartnersSection } from "../components/PartnersSection";
import { ProductCard } from "../components/ProductCard";
import { InteractivePriceTable } from "../components/InteractivePriceTable";

export default function Home({ settings }: { settings: CompanySettings }) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("الكل");
  const [offers, setOffers] = useState<DailyOffer[]>([]);
  const [dailyPrice, setDailyPrice] = useState<DailyPriceList | null>(null);
  const [blends, setBlends] = useState<Blend[]>([]);
  const [currentService, setCurrentService] = useState(0);
  const [showPromo, setShowPromo] = useState(true);
  const { addToCart } = useCart();

  const activeOffer = offers.find(o => o.is_active) || offers[0];

  const services = [
    {
      title: "استيراد البن الأخضر",
      caption: "متخصصون في جلب أرقى سلالات البن الأخضر من مزارع عالمية معتمدة مباشرة.",
    },
    {
      title: "البن الإسبشيالتي",
      caption: "نوفر محاصيل القهوة المختصة بأعلى معايير التقييم والجودة لمحبي التميز.",
    },
    {
      title: "تحميص احترافي",
      caption: "خبرة واسعة في تحميص البن بمواصفات دقيقة تبرز أفضل النكهات والحمضية.",
    },
    {
      title: "توريد للمحامص والمطاحن",
      caption: "المصدر الاستراتيجي لتوفير الخامات والمستلزمات المطلوبة بأعلى مواصفات الصناعة.",
    },
  ];

  const websiteTexts = settings.website_texts ? JSON.parse(settings.website_texts) : {};
  
  const texts = {
    hero_title: settings.company_name || "أنجال محمد الوليلي",
    hero_subtitle: websiteTexts.hero_subtitle || "نستورد لكم أرقى أنواع القهوة الخضراء والمختصة من مزارعنا العالمية مباشرة إلى محامصكم ومطاحنكم.",
    about_us_brief: websiteTexts.about_us_brief || "نحن في أنجال الوليلي نفخر بكوننا الشريك الاستراتيجي الأول للمحامص والمطاحن في مصر."
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const rawBanners = settings.banners;
  const validBanners = Array.isArray(rawBanners) ? rawBanners.filter(b => typeof b === 'string' && b.trim() !== "" && b !== "null" && b !== "undefined") : [];
  
  const banners = validBanners.length >= 1 
    ? [
        validBanners[0],
        validBanners[1] || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000"
      ]
    : [
        "https://images.unsplash.com/photo-1544433330-948a37cfc3f3?auto=format&fit=crop&q=80&w=2000",
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000"
      ];

  const sourcingImages = {
    greenBeans: "https://images.unsplash.com/photo-1544433330-948a37cfc3f3?auto=format&fit=crop&q=80&w=1200",
    harvest: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1200",
    sorting: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=1200",
    warehouse: "https://images.unsplash.com/photo-1586528116311-ad8618f4a7c1?auto=format&fit=crop&q=80&w=1200"
  };

  const getProductImage = (p: Product) => {
    if (Array.isArray(p.images) && p.images.length > 0) {
      const img = p.images[0];
      if (typeof img === 'string' && img.trim() !== "" && img !== "null") {
        return img;
      }
    }
    return sourcingImages.greenBeans;
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, offersData, priceData, blendsData] = await Promise.all([
          apiService.getProducts(),
          apiService.getActiveOffers(),
          apiService.getDailyPriceList(),
          apiService.getBlends()
        ]);
        console.log("Home data loaded:", { products: productsData.length, offers: offersData.length, settingsBanners: settings.banners });
        // Get all products initially
        setFeaturedProducts(productsData);
        setOffers(offersData);
        setDailyPrice(priceData);
        setBlends(blendsData);
      } catch (error) {
        console.error("Error loading home data:", error);
      }
    };
    loadData();
  }, []);

  return (
    <div className="bg-[#FAF9F6] selection:bg-coffee-gold selection:text-coffee-primary pb-20">
      {/* Hero Section - Premium Split Layout */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex flex-col justify-between overflow-hidden bg-[#FAF9F6] border-b border-coffee-primary/5">
        <div className="flex-grow flex items-center px-6 md:px-12 lg:px-24 pt-20 md:pt-28 pb-12">
          <div className="max-w-8xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center relative z-20">
            
            {/* Left Column: Services & Navigation */}
            <div className="flex flex-col items-start text-right lg:text-right space-y-6 order-2 lg:order-1">
              <div className="space-y-4 w-full">
                {/* Subtitle with line */}
                <div className="flex items-center gap-3 justify-end">
                   <div className="h-px w-8 bg-coffee-gold" />
                   <span className="text-coffee-brown/50 text-sm md:text-base font-medium">خبرة عالمية في استيراد وتحميص البن الأخضر</span>
                </div>

                {/* Main Rotating Content */}
                <div className="relative min-h-[140px] md:min-h-[180px] flex flex-col items-end">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentService}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                      className="space-y-3 w-full"
                    >
                      <h2 className="text-3xl md:text-6xl lg:text-6xl font-serif font-black text-[#8B0000] leading-none">
                        {services[currentService].title}
                      </h2>
                      <p className="text-base md:text-lg text-coffee-brown/60 max-w-lg italic font-medium leading-relaxed">
                        {services[currentService].caption}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Indicators & Navigation Arrows */}
                <div className="flex items-center justify-end gap-8 mt-4">
                   {/* Arrows */}
                   <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setCurrentService((prev) => (prev + 1) % services.length)}
                        className="w-10 h-10 rounded-full border border-coffee-primary/10 flex items-center justify-center text-coffee-primary hover:bg-coffee-primary hover:text-white transition-all duration-500"
                      >
                         <ArrowLeft size={18} className="rotate-180" />
                      </button>
                      <button 
                        onClick={() => setCurrentService((prev) => (prev - 1 + services.length) % services.length)}
                        className="w-10 h-10 rounded-full border border-coffee-primary/10 flex items-center justify-center text-coffee-primary hover:bg-coffee-primary hover:text-white transition-all duration-500"
                      >
                         <ArrowLeft size={18} />
                      </button>
                   </div>

                   {/* Dash Indicators */}
                   <div className="flex items-center gap-1.5">
                      {services.map((_, i) => (
                        <div 
                          key={i}
                          className={`h-1 transition-all duration-1000 ${currentService === i ? 'w-8 bg-[#8B0000]' : 'w-4 bg-coffee-primary/10'}`}
                        />
                      ))}
                   </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 w-full">
                <Link to="/contact" className="px-8 py-3.5 rounded-xl border border-coffee-primary/10 text-coffee-primary font-bold hover:bg-coffee-primary/5 transition-all text-sm flex items-center gap-2.5 order-2 sm:order-1">
                   <ArrowLeft size={16} />
                   <span>تواصل معنا</span>
                </Link>
                <Link to="/products" className="px-8 py-3.5 rounded-xl bg-[#1A2F2B] text-white font-bold hover:bg-[#122421] shadow-xl hover:shadow-2xl transition-all text-sm flex items-center gap-2.5 order-1 sm:order-2">
                   <ArrowLeft size={16} className="stroke-[3]" />
                   <span>استعرض منتجاتنا</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Branding Logo */}
            <div className="flex justify-center items-center h-full order-1 lg:order-2 py-4 lg:py-0">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 1.2 }}
                 className="relative flex flex-col items-center w-full"
               >
                 {settings.logo_url ? (
                   <div className="flex flex-col items-center">
                     <img 
                       src={settings.logo_url} 
                       alt={settings.company_name} 
                       className="w-full max-w-[350px] md:max-w-[550px] h-auto object-contain"
                       referrerPolicy="no-referrer"
                     />
                   </div>
                 ) : (
                   <div className="flex flex-col items-center text-center">
                      <span className="text-3xl md:text-4xl font-serif text-coffee-deep leading-none mb-1 md:mb-2 lg:self-end lg:-mr-8">أنجال</span>
                      <div className="flex items-baseline gap-3 md:gap-6">
                         <span className="text-3xl md:text-5xl font-serif text-coffee-deep font-medium">محمد</span>
                         <h1 className="text-7xl md:text-[10rem] lg:text-[clamp(6rem,12vw,14rem)] font-arabic-calligraphy font-bold text-[#800000] leading-none tracking-tighter">
                           الوليلي
                         </h1>
                      </div>
                      
                      <div className="w-full flex flex-col items-center mt-6 space-y-3">
                         <div className="h-px w-full bg-gradient-to-r from-transparent via-coffee-gold to-transparent" />
                         <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.8em] text-coffee-brown/50 pr-4">INSTITUTIONAL IMPORTS</span>
                         <div className="flex items-center gap-1.5 mt-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-coffee-gold" />
                            <div className="h-[1px] w-16 bg-coffee-gold/20" />
                            <div className="w-1.5 h-1.5 rounded-full bg-coffee-gold" />
                         </div>
                      </div>
                   </div>
                 )}
               </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Features Row - Global Quality Assurance */}
        <div className="px-6 md:px-12 lg:px-24 pb-6 relative z-20">
           <div className="max-w-8xl mx-auto flex flex-row flex-wrap lg:flex-nowrap justify-center lg:justify-end items-center gap-x-6 md:gap-x-12 gap-y-3 py-4 border-t border-coffee-primary/5">
              
              {[
                { title: "جودة عالمية", desc: "معايير دقيقة", icon: ShieldCheck, delay: 0 },
                { title: "توريد مستمر", desc: "إمداد موثوق", icon: Truck, delay: 0.1 },
                { title: "خبرة طويلة", desc: "سنوات تميز", icon: Trophy, delay: 0.2 }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: feature.delay }}
                  className="flex items-center gap-2.5 group"
                >
                   <div className="text-right">
                      <h4 className="text-[11px] md:text-xs font-black text-coffee-deep whitespace-nowrap">{feature.title}</h4>
                      <p className="text-[8px] md:text-[9px] text-coffee-brown/40 font-bold uppercase tracking-wider whitespace-nowrap">{feature.desc}</p>
                   </div>
                   <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg bg-white flex items-center justify-center text-[#800000] border border-coffee-primary/5 transition-all duration-500 group-hover:bg-[#800000] group-hover:text-white shadow-sm">
                      <feature.icon size={14} strokeWidth={1.5} />
                   </div>
                </motion.div>
              ))}

           </div>
        </div>
      </section>

      {/* Premium Floating Promotional Highlight (The "Surprise Card") - Redesigned for elegance */}
      <AnimatePresence>
        {showPromo && activeOffer && (
          <motion.div
            initial={{ opacity: 0, x: 100, y: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              x: 0, 
              y: 0, 
              scale: 1,
              transition: { 
                delay: 2, // Wait 2 seconds before appearing so it's not "sudden"
                duration: 1.2,
                type: "spring",
                stiffness: 100,
                damping: 20
              } 
            }}
            exit={{ opacity: 0, x: 100, scale: 0.8, transition: { duration: 0.5 } }}
            className="fixed bottom-8 sm:bottom-12 right-6 sm:right-12 z-[100] w-[calc(100%-3rem)] sm:w-[420px] group"
          >
            <div className="relative bg-white rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden border border-coffee-primary/5 flex flex-col">
              {/* Header with gradient */}
              <div className="h-24 bg-[#1A2F2B] relative flex items-center justify-between px-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-coffee-gold animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-coffee-gold/60">Flash Allocation</span>
                </div>
                <button 
                  onClick={() => setShowPromo(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white/40 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Content Section */}
              <div className="p-8 space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="relative w-24 h-24 rounded-3xl overflow-hidden shrink-0 shadow-xl border border-coffee-primary/5 -mt-16 bg-white">
                    {activeOffer.offer_image ? (
                      <img 
                        src={activeOffer.offer_image} 
                        alt={activeOffer.offer_name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-coffee-card flex items-center justify-center">
                         <Award size={32} className="text-coffee-secondary" />
                      </div>
                    )}
                  </div>
                  <div className="flex-grow pt-2 text-right">
                    <div className="bg-coffee-secondary/10 inline-block px-3 py-1 rounded-lg text-coffee-secondary text-[8px] font-black uppercase tracking-widest mb-2">
                       Special Opportunity
                    </div>
                    <h3 className="text-2xl font-serif font-black text-coffee-deep leading-tight">
                      {activeOffer.offer_name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-coffee-card p-4 rounded-2xl border border-coffee-primary/5">
                   <div className="flex flex-col">
                      <span className="text-[8px] font-black text-coffee-brown/30 uppercase tracking-widest">Savings</span>
                      <span className="text-xl font-display font-black text-emerald-600">-{activeOffer.discount_percent}%</span>
                   </div>
                   <div className="w-px h-8 bg-coffee-primary/10" />
                   <div className="flex flex-col items-end">
                      <span className="text-[8px] font-black text-coffee-brown/30 uppercase tracking-widest">Limited Price</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-coffee-brown/40 line-through">{activeOffer.old_price}</span>
                        <span className="text-2xl font-display font-black text-coffee-deep">{activeOffer.new_price} <span className="text-[10px] opacity-40 italic">LE</span></span>
                      </div>
                   </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                       addToCart({
                          id: `offer_${activeOffer.product_id || activeOffer.id}`,
                          name: activeOffer.offer_name,
                          main_category: "عرض",
                          images: activeOffer.offer_image ? [activeOffer.offer_image] : [],
                          pricing_tiers: [
                             { from_qty: 1, to_qty: 999999, price_per_kg: activeOffer.new_price }
                          ]
                       } as any);
                       setShowPromo(false);
                    }}
                    className="flex-grow bg-[#1A2F2B] hover:bg-black text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <span>إحجز حصتك الآن</span>
                    <ShoppingBag size={14} />
                  </button>
                  <Link 
                    to="/offers" 
                    className="w-14 h-14 rounded-2xl bg-white border border-coffee-primary/5 flex items-center justify-center text-coffee-primary hover:bg-coffee-card transition-all"
                  >
                    <ArrowLeft size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Items Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 section-padding overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 text-right">
           <div className="space-y-4">
              <div className="flex items-center gap-3 justify-end">
                <span className="text-micro text-coffee-secondary">Elite Selection</span>
                <div className="w-8 h-px bg-coffee-secondary/30" />
              </div>
              <h2 className="heading-display text-coffee-deep">كتالوج <br/> <span className="text-coffee-primary not-italic font-black">الاستيراد الأساسي</span></h2>
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 mb-12">
          {(() => {
            // Show up to 6 featured products since filters are removed
            const displayed = featuredProducts.slice(0, 6);

            return displayed.length > 0 ? (
               displayed.map((p, i) => (
                 <ProductCard 
                   key={p.id} 
                   product={p} 
                   index={i} 
                   addToCart={addToCart} 
                 />
               ))
            ) : (
              <div className="col-span-full py-20 text-center opacity-30 italic font-medium font-serif text-3xl">قريباً.. خيارات إضافية من هذا القسم</div>
            );
          })()}
        </div>

        {/* View All Store Button */}
        <div className="flex justify-center pt-8">
           <Link to="/products" className="group flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white border border-coffee-primary/10 flex items-center justify-center text-coffee-primary hover:bg-coffee-primary hover:text-white transition-all duration-500 shadow-premium group-hover:scale-110">
                 <ArrowLeft size={32} className="rotate-[135deg]" />
              </div>
              <span className="text-micro font-black uppercase tracking-[0.3em] text-coffee-brown/40">استعراض كافة المحاصيل التجارية</span>
           </Link>
        </div>
      </section>

      {/* Vision & Philosophy Section (Light Theme) */}
      <section className="bg-coffee-card py-12 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.05]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
           <div className="relative order-2 lg:order-1 flex justify-center">
              <div className="relative z-10 w-full max-w-md aspect-[4/5] overflow-hidden rounded-[60px] shadow-3xl border border-coffee-primary/5 p-3 bg-white group">
                <img src={sourcingImages.sorting} className="w-full h-full object-cover rounded-[48px]" alt="Coffee Analysis" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-coffee-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="absolute -top-8 -left-8 w-36 h-36 bg-coffee-primary rounded-full flex flex-col items-center justify-center text-white border-[10px] border-coffee-bg shadow-3xl z-20">
                <span className="text-3xl font-serif font-black italic text-coffee-secondary">SCA</span>
                <span className="text-[7px] font-black uppercase tracking-widest">CERTIFIED QUALITY</span>
              </div>
           </div>
           
           <div className="space-y-8 md:space-y-12 text-right order-1 lg:order-2">
              <div className="space-y-4">
                <div className="flex items-center gap-3 justify-end">
                  <span className="text-micro text-coffee-secondary">Corporate Strategy</span>
                  <div className="w-8 h-px bg-coffee-secondary/30" />
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-black text-coffee-deep leading-[1.1]">الاستيراد المباشر من <br/> <span className="text-coffee-primary not-italic font-black">أرقى المناشئ</span></h2>
              </div>
              
              <p className="text-lg md:text-xl text-coffee-brown/60 leading-relaxed italic font-medium">
                 {texts.about_us_brief}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                 <div className="space-y-4 group text-right">
                    <div className="w-14 h-14 rounded-xl bg-white border border-coffee-primary/5 flex items-center justify-center text-coffee-primary ml-auto shadow-premium group-hover:bg-coffee-primary group-hover:text-white transition-all duration-500">
                       <Award size={24} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-black text-coffee-deep">سيادة الجودة</h4>
                      <p className="text-coffee-brown/50 text-sm leading-relaxed">نطبق معايير تقييم صارمة لنضمن أعلى مستويات الجودة في كل شحنة نستوردها.</p>
                    </div>
                 </div>
                 
                 <div className="space-y-4 group text-right">
                    <div className="w-14 h-14 rounded-xl bg-white border border-coffee-primary/5 flex items-center justify-center text-coffee-primary ml-auto shadow-premium group-hover:bg-coffee-primary group-hover:text-white transition-all duration-500">
                       <CoffeeIcon size={24} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-black text-coffee-deep">تنوع استراتيجي</h4>
                      <p className="text-coffee-brown/50 text-sm leading-relaxed">شبكة توريد عالمية تمتد عبر القارات لتلبية تطلوات السوق المصري بدقة.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Offers Section - Redesigned as Premium Bento Grid */}
      {offers.length > 0 && (
        <section className="section-padding bg-white relative overflow-hidden">
           {/* Decorative elements */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-coffee-primary/5 rounded-full blur-[100px] -mr-48 -mt-48" />
           
           <div className="max-w-7xl mx-auto px-6 md:px-12">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16 text-right">
                <Link to="/offers" className="hidden md:flex items-center gap-3 text-coffee-secondary hover:text-coffee-primary transition-colors group">
                   <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform duration-500" />
                   <span className="text-xs font-black uppercase tracking-[0.2em]">View All Opportunities</span>
                </Link>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 justify-end">
                    <span className="text-micro text-coffee-secondary">Time-Sensitive Allocations</span>
                    <div className="w-12 h-px bg-coffee-secondary/30" />
                  </div>
                  <h2 className="text-4xl md:text-7xl font-serif font-black text-coffee-deep tracking-tighter leading-none italic">صفقات <br/><span className="text-coffee-primary not-italic font-black">المستورد الذكي</span></h2>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
               {/* Featured Offer Card */}
               <div className="md:col-span-12 lg:col-span-8 group">
                  {offers[0] && (
                    <Link to="/offers" className="relative block h-[450px] md:h-[500px] rounded-[50px] overflow-hidden shadow-2xl border border-coffee-primary/5">
                       <img 
                          src={offers[0].offer_image || sourcingImages.warehouse} 
                          className="absolute inset-0 w-full h-full object-cover transition-all duration-[3s] group-hover:scale-105" 
                          alt={offers[0].offer_name} 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-coffee-deep via-black/20 to-transparent" />
                       
                       <div className="absolute bottom-10 right-10 left-10 text-right space-y-4">
                          <div className="flex items-center gap-4 justify-end">
                             <div className="bg-coffee-gold text-coffee-deep px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest">Featured Allocation</div>
                             <div className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest border border-white/10">Batch 2026</div>
                          </div>
                          <h3 className="text-4xl md:text-6xl font-serif font-black text-white leading-tight">{offers[0].offer_name}</h3>
                          <div className="flex items-center justify-end gap-6 pt-2">
                             <div className="flex flex-col items-end">
                                <span className="text-coffee-gold text-sm font-black uppercase tracking-widest opacity-60">Reserved Price</span>
                                <span className="text-4xl font-display font-black text-white">{offers[0].new_price} <span className="text-xs opacity-40">LE</span></span>
                             </div>
                             <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-coffee-gold group-hover:text-coffee-deep transition-all duration-500">
                                <ArrowLeft size={32} />
                             </div>
                          </div>
                       </div>
                       
                       <div className="absolute top-10 right-10">
                          <div className="w-24 h-24 rounded-full bg-coffee-secondary/90 backdrop-blur-lg flex flex-col items-center justify-center text-white border-4 border-white/20 shadow-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                             <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Off</span>
                             <span className="text-3xl font-display font-black leading-none">{offers[0].discount_percent}%</span>
                          </div>
                       </div>
                    </Link>
                  )}
               </div>

               {/* Secondary Offers Stack */}
               <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-6 md:gap-8">
                  {offers.slice(1, 3).map((offer, idx) => (
                    <Link key={offer.id} to="/offers" className="flex-1 min-h-[120px] bg-coffee-card rounded-[40px] p-8 border border-coffee-primary/5 hover:border-coffee-secondary/40 transition-all duration-500 group shadow-premium hover:shadow-2xl overflow-hidden relative">
                       <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-coffee-primary/5 rounded-full blur-[40px] group-hover:bg-coffee-secondary/10 transition-colors" />
                       
                       <div className="relative z-10 flex flex-col justify-between h-full text-right">
                          <div className="space-y-1">
                             <span className="text-[9px] font-black uppercase tracking-[0.2em] text-coffee-secondary">Institutional Deal</span>
                             <h4 className="font-serif text-2xl font-black text-coffee-deep leading-tight group-hover:text-coffee-secondary transition-colors line-clamp-1">{offer.offer_name}</h4>
                          </div>
                          <div className="flex items-end justify-between mt-6">
                             <div className="w-10 h-10 rounded-full border border-coffee-primary/10 flex items-center justify-center text-coffee-primary group-hover:bg-coffee-secondary group-hover:text-white group-hover:border-coffee-secondary transition-all">
                                <ArrowLeft size={20} />
                             </div>
                             <div className="text-right">
                                <span className="text-[9px] font-black text-coffee-brown/30 uppercase tracking-widest block mb-1">Impact Rate</span>
                                <span className="text-2xl font-display font-black text-coffee-deep leading-none">-{offer.discount_percent}%</span>
                             </div>
                          </div>
                       </div>
                    </Link>
                  ))}
               </div>
             </div>
           </div>
        </section>
      )}

      {/* Compact Daily Price Teaser */}
      <section className="bg-white pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-coffee-card rounded-[40px] p-8 md:p-12 border border-coffee-primary/5 flex flex-col lg:flex-row items-center justify-between gap-8 text-right relative overflow-hidden group">
             {/* Decorative Background Elements */}
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(197,160,89,0.03)_0%,transparent_50%)]" />
             
             <div className="relative z-10 space-y-4 lg:max-w-2xl">
                <div className="flex items-center gap-3 justify-end text-coffee-secondary">
                   <span className="text-[10px] font-black uppercase tracking-[0.4em]">Market Updates</span>
                   <div className="w-12 h-px bg-coffee-secondary/20" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-black text-coffee-deep leading-tight">
                   نشرة أسعار <span className="text-coffee-primary italic font-black">البورصة اليومية</span>
                </h2>
                <p className="text-base text-coffee-brown/60 font-medium">
                   تابع تحديثات أسعار البن العالمية والعروض الخاصة بالتوريدات الكبيرة المخصصة للمحامص والمقاهي بشكل لحظي.
                </p>
             </div>

             <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
                {dailyPrice && (
                  <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-coffee-primary/5 shadow-premium text-right">
                     <span className="text-[9px] font-black text-coffee-brown/30 uppercase tracking-widest block mb-1">آخر تحديث</span>
                     <div className="flex items-center gap-2 font-display font-black text-coffee-deep">
                        <Calendar size={14} className="text-coffee-gold" />
                        <span>{dailyPrice.date}</span>
                     </div>
                  </div>
                )}
                <Link to="/daily-prices" className="btn-primary bg-[#1A2F2B] text-white px-10 py-5 group shadow-2xl hover:shadow-black/20">
                   <span>عرض نشرة الأسعار</span>
                   <ArrowLeft size={18} className="mr-3 group-hover:-translate-x-1 transition-transform" />
                </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Institutional Coffee Blends Section - Light Theme */}
      {blends.length > 0 && (
        <section className="bg-white section-padding">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 lg:space-y-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-right">
               <div className="order-2 md:order-1 flex flex-wrap justify-end gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest border border-emerald-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Raw / الأخضر</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-coffee-secondary/5 text-coffee-secondary text-[9px] font-black uppercase tracking-widest border border-coffee-secondary/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-coffee-secondary animate-pulse" />
                    <span>Roasted / المحمص</span>
                  </div>
               </div>
               <div className="space-y-3 order-1 md:order-2">
                  <span className="text-micro text-coffee-secondary">Signature Formulation</span>
                  <h2 className="heading-display text-coffee-deep">توليفات <br className="hidden md:block" /> <span className="text-coffee-primary not-italic font-black">المؤسسية</span></h2>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
              {blends.map((blend) => (
                <div key={blend.id} className="group bg-coffee-card rounded-[40px] p-6 md:p-10 border border-coffee-primary/5 hover:border-coffee-secondary/30 transition-all duration-500 text-right space-y-6 shadow-sm hover:shadow-3xl">
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-serif font-black text-coffee-deep group-hover:text-coffee-secondary transition-colors leading-tight">{blend.name}</h3>
                    {blend.description && (
                      <p className="text-coffee-brown/50 text-base italic font-medium leading-relaxed">{blend.description}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    {blend.components.map((c, i) => {
                      const isGreen = c.type === 'أخضر';
                      return (
                        <div key={i} className="flex justify-between items-center text-sm border-r-2 border-coffee-primary/5 pr-3">
                           <div className="flex items-center gap-2">
                             <span className="text-coffee-deep font-bold">{c.product_name}</span>
                             <span className={`text-[7px] px-1.5 py-0.5 rounded-md font-black uppercase tracking-tighter ${isGreen ? 'bg-emerald-100 text-emerald-600' : 'bg-coffee-secondary/10 text-coffee-secondary'}`}>
                               {c.type}
                             </span>
                           </div>
                           <div className={`w-1.5 h-1.5 rounded-full ${isGreen ? 'bg-emerald-500' : 'bg-coffee-secondary'}`} />
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-coffee-primary/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                     <div className="text-right w-full sm:w-auto">
                        <span className="text-[9px] font-black text-coffee-brown/30 uppercase tracking-widest block mb-1">Unit Selling Price</span>
                        <span className="text-2xl font-display font-black text-coffee-deep">{blend.selling_price_per_kg} <span className="text-xs text-coffee-brown/40">EGP / KG</span></span>
                     </div>
                     <Link 
                       to="/products?category=توليفات اسبريسو"
                       className="w-full sm:w-auto bg-[#1A2F2B] hover:bg-coffee-secondary text-white px-6 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 group/order"
                     >
                        <span>اطلب الآن</span>
                        <ArrowLeft size={16} className="group-hover/order:-translate-x-1 transition-transform" />
                     </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <PartnersSection />
      <BlogSection />
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 pb-24">
         <div className="relative rounded-[60px] overflow-hidden bg-coffee-primary py-16 md:py-24 px-8 md:px-16 border border-coffee-primary/10 shadow-3xl group">
            <div className="absolute inset-0 z-0">
               <img src={sourcingImages.warehouse} className="w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-[6s]" alt="Warehouse" />
               <div className="absolute inset-0 bg-gradient-to-l from-coffee-primary via-coffee-primary/90 to-transparent" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="space-y-8 text-right">
                  <div className="space-y-4">
                    <span className="text-micro text-coffee-gold opacity-60 tracking-[0.4em]">ESTABLISH AUTHORITY</span>
                    <h2 className="text-4xl md:text-7xl font-serif font-black text-white leading-tight tracking-tight">نصحبـك فـي <br /> <span className="text-coffee-gold opacity-90 italic">رحلة الحصاد</span></h2>
                  </div>
                  
                  <p className="text-white/40 text-lg md:text-xl leading-relaxed italic font-medium max-w-xl ml-auto border-r-4 border-coffee-secondary/20 pr-6">
                     انضم إلى نخبة المحامص ورواد الأعمال الذين يعتمدون على <span className="text-white border-b border-coffee-gold/40">{texts.hero_title}</span> كمصدر استراتيجي لاستدامة أعمالهم.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
                     <Link to="/contact" className="btn-primary bg-coffee-gold text-coffee-primary hover:bg-white hover:text-coffee-primary px-10 py-3.5 group transition-all text-sm">
                        <ArrowLeft className="group-hover:-translate-x-2 transition-transform duration-500 mr-3" size={20} />
                        بدء الشراكة التجارية
                     </Link>
                  </div>
               </div>
               
               <div className="hidden lg:block relative group">
                  <div className="aspect-square rounded-[48px] border border-white/10 p-5 rotate-2 group-hover:rotate-0 transition-transform duration-1000 bg-white/5 backdrop-blur-xl shadow-3xl">
                     <img src={sourcingImages.warehouse} className="w-full h-full rounded-[36px] object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" alt="Supply chain" />
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
