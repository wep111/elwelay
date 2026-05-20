import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Timer, Zap, ArrowLeft, Globe, ShoppingBag } from "lucide-react";
import { apiService } from "../services/apiService";
import { DailyOffer, CompanySettings, Product } from "../types";
import { useCart } from "../context/CartContext";

export default function Offers({ settings }: { settings: CompanySettings }) {
  const [offers, setOffers] = useState<DailyOffer[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadOffers = async () => {
      try {
        const data = await apiService.getActiveOffers();
        setOffers(data);
      } catch (error) {
        console.error("Failed to load offers", error);
      }
    };
    loadOffers();
  }, []);

  const handleOrderOffer = (offer: DailyOffer) => {
    // Construct a mock product for the cart with the offer details
    const offerProduct: Product = {
      id: `offer_${offer.product_id || offer.id}`,
      name: offer.offer_name,
      images: [offer.offer_image],
      main_category: "البن الاسبشيالتي", // Fallback category
      pricing_tiers: [
        { from_qty: 1, to_qty: 999999, price_per_kg: offer.new_price }
      ],
      availability: "متوفر"
    };
    
    addToCart(offerProduct);
    // Alert or feedback could be added here if desired, 
    // but the cart usually opens or shows a counter update.
  };

  return (
    <div className="bg-coffee-bg min-h-screen selection:bg-coffee-secondary selection:text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-48 space-y-20 lg:space-y-32">
        <header className="space-y-10 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 text-coffee-secondary">
            <div className="w-12 h-px bg-coffee-secondary/20" />
            <span className="text-micro font-black uppercase tracking-widest">— Institutional Trading Floor</span>
            <div className="w-12 h-px bg-coffee-secondary/20" />
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-black text-coffee-deep leading-tight tracking-tight">عروض التوريد <br/> <span className="text-coffee-primary not-italic border-b-8 border-coffee-primary/5">الحصرية</span></h1>
          <p className="text-xl md:text-2xl text-coffee-brown/80 leading-relaxed italic font-medium max-w-3xl mx-auto">
             فرص استراتيجية لتأمين أرقى محاصيل البن العالمي بأسعار المحطة الأولى وتسهيلات لوجستية متكاملة.
          </p>
        </header>

        {offers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {offers.map((offer, idx) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="group relative bg-white rounded-[48px] overflow-hidden border border-coffee-primary/5 hover:shadow-3xl transition-all duration-700 p-6 md:p-10 flex flex-col lg:flex-row gap-10"
              >
                {/* Image Section with a "Exclusive" Seal */}
                <div className="lg:w-[45%] relative aspect-square lg:aspect-auto lg:h-[450px] rounded-[36px] overflow-hidden shadow-2xl">
                  <img
                    src={offer.offer_image || "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop"}
                    alt={offer.offer_name}
                    className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-deep/40 to-transparent opacity-60" />
                  
                  {/* Floating Discount Tag - More polished */}
                  <div className="absolute top-6 right-6 flex flex-col items-center">
                    <div className="bg-coffee-secondary text-white w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-white/20 backdrop-blur-sm transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                      <span className="text-[10px] font-black uppercase leading-none opacity-60">Save</span>
                      <span className="text-2xl font-display font-black leading-none">{offer.discount_percent}%</span>
                    </div>
                  </div>

                  {/* Corner Badge */}
                  <div className="absolute bottom-8 left-8 flex items-center gap-3 bg-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/20">
                     <div className="w-2 h-2 rounded-full bg-coffee-gold animate-ping" />
                     <span className="text-[9px] font-black text-white uppercase tracking-[0.2em]">Institutional Tier</span>
                  </div>
                </div>

                {/* Content Section - Refined for clarity and urgency */}
                <div className="lg:w-[55%] flex flex-col justify-between py-2 text-right">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 justify-end text-[10px] font-black text-coffee-secondary uppercase tracking-[0.3em]">
                         <span>SKU: {offer.product_name}</span>
                         <div className="w-1.5 h-1.5 rounded-full bg-coffee-secondary/30" />
                         <span className="text-coffee-brown/70">Exclusive Batch</span>
                      </div>
                      <h3 className="text-4xl md:text-5xl font-serif font-black text-coffee-deep leading-tight">
                         {offer.offer_name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-8 py-8 border-y border-coffee-primary/5">
                        <div className="space-y-1">
                          <p className="text-[9px] font-black uppercase tracking-widest text-coffee-brown/60 italic">Standard Listing</p>
                          <div className="flex items-baseline justify-end gap-1 opacity-50">
                             <span className="text-xl font-display font-black text-coffee-brown line-through">{offer.old_price}</span>
                             <span className="text-[8px] uppercase font-black">LE</span>
                          </div>
                       </div>
                       <div className="space-y-1 border-r border-coffee-primary/10">
                          <p className="text-[9px] font-black uppercase tracking-widest text-coffee-secondary">Reserved Price</p>
                          <div className="flex items-baseline justify-end gap-2">
                             <span className="text-5xl font-display font-black text-coffee-secondary leading-none">{offer.new_price}</span>
                             <span className="text-[10px] italic font-black text-coffee-brown/70 uppercase">le / kg</span>
                          </div>
                       </div>
                    </div>

                    {/* Fictional Scarcity Indicator - Adds real weight to the offer */}
                    <div className="space-y-3">
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                          <span className="text-coffee-secondary">85% Reserved</span>
                          <span className="text-coffee-brown/60">Allocation Status</span>
                       </div>
                       <div className="h-1.5 w-full bg-coffee-primary/5 rounded-full overflow-hidden">
                          <motion.div 
                             initial={{ width: 0 }}
                             whileInView={{ width: "85%" }}
                             transition={{ duration: 1.5, delay: 0.5 }}
                             className="h-full bg-coffee-secondary rounded-full"
                          />
                       </div>
                    </div>
                  </div>

                  <div className="space-y-6 pt-10">
                    <div className="flex items-center justify-end gap-4">
                       <div className="flex -space-x-3 overflow-hidden">
                          {[1,2,3].map(i => (
                             <img key={i} className="inline-block h-8 w-8 rounded-full ring-4 ring-white border border-coffee-primary/10 opacity-40" src={`https://i.pravatar.cc/100?u=roastery${i}`} alt="" />
                          ))}
                       </div>
                       <p className="text-[10px] font-black text-coffee-brown/70 uppercase tracking-widest">
                          Recently reserved by 4 roasteries
                       </p>
                    </div>

                    <button
                      onClick={() => handleOrderOffer(offer)}
                      className="w-full bg-coffee-deep hover:bg-coffee-primary text-white py-6 rounded-3xl group transition-all duration-500 shadow-2xl flex items-center justify-center gap-4 border border-white/5 active:scale-95"
                    >
                       <ShoppingBag size={20} className="group-hover:scale-125 transition-transform duration-500" />
                       <span className="text-lg font-bold tracking-tight">إحجز حصتك الآن</span>
                       <div className="h-6 w-px bg-white/10" />
                       <span className="text-xs font-black uppercase tracking-widest opacity-60">Add to cart</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-40 space-y-8">
             <div className="w-24 h-24 bg-coffee-card rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Zap size={32} className="text-coffee-secondary opacity-30" />
             </div>
             <div className="space-y-2">
                <p className="text-3xl font-serif italic text-coffee-deep opacity-30 font-black">Archive Status: Monitoring</p>
                <p className="text-micro text-coffee-brown/30 uppercase tracking-[0.2em]">Monitoring global markets for the next yield opportunity.</p>
             </div>
          </div>
        )}

        {/* Corporate Inlay */}
        <div className="relative rounded-[80px] bg-coffee-deep py-24 px-10 md:px-20 text-center overflow-hidden shadow-3xl">
           <div className="absolute inset-0 bg-gradient-to-br from-coffee-primary/20 via-transparent to-coffee-secondary/10 opacity-30" />
           <div className="relative z-10 space-y-10">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-coffee-gold/60">— Global Sourcing Support</span>
              <h2 className="text-4xl md:text-7xl font-serif font-black text-white leading-tight tracking-tight">تسهيلات لطلبيات <br className="hidden md:block"/> <span className="text-coffee-gold italic border-b-4 border-white/10 px-4">الحاويات الكبرى</span></h2>
              <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
                نقدم برامج توريد مخصصة للموزعين والمحامص الكبرى مع ميزات لوجستية وتسهيلات ائتمانية لدعم استدامة سلاسل الإمداد وتنمية أعمالكم.
              </p>
              
              <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center opacity-40">
                 {[
                   { val: "200+", label: "Tons Per Year" },
                   { val: "12", label: "Source Origins" },
                   { val: "O-G", label: "Grading Std" },
                   { val: "B2B", label: "Direct Access" }
                 ].map((stat, i) => (
                   <div key={i} className="space-y-1">
                      <p className="text-3xl font-display font-black text-white">{stat.val}</p>
                      <p className="text-[8px] font-black uppercase text-coffee-gold/50 tracking-[0.2em]">{stat.label}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
