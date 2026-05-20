import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Globe, 
  Coffee, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  ShieldCheck,
  Truck,
  ShoppingBag,
  Zap,
  Info
} from "lucide-react";
import { apiService } from "../services/apiService";
import { useCart } from "../context/CartContext";
import { Product } from "../types";
import { cn } from "../lib/utils";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedType, setSelectedType] = useState<"أخضر" | "محمص" | undefined>();

  useEffect(() => {
    if (product?.images && product.images.length > 1) {
      const interval = setInterval(() => {
        setActiveImage((current) => (current + 1) % product.images.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [product?.images]);

  const [selectedRoastLevel, setSelectedRoastLevel] = useState<string | undefined>();
  const [showSuccess, setShowSuccess] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();

  const isCoffee = ["البن الروبيستا", "البن الأرابيكا", "البن الاسبشيالتي"].includes(product?.main_category || "");
  // Removed hasMultipleTypes as we want choice for these categories regardless of tiers presence if possible, or just follow isCoffee
  const showSelections = isCoffee;

  useEffect(() => {
    if (product && isCoffee) {
       // Auto select type if only one exists, but user wants CHOICE
       if (product.pricing_tiers_green?.length && !product.pricing_tiers_roasted?.length) {
         setSelectedType("أخضر");
       } else if (!product.pricing_tiers_green?.length && product.pricing_tiers_roasted?.length) {
         setSelectedType("محمص");
       }
    }
  }, [product, isCoffee]);

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleAddToCart = () => {
    if (!product) return;
    setValidationError(null);
    
    if (isCoffee) {
      if (!selectedType && (product.pricing_tiers_green?.length || product.pricing_tiers_roasted?.length)) {
        setValidationError("يرجى اختيار نوع البن (أخضر أو محمص) قبل الإضافة");
        // Scroll to selections
        const element = document.getElementById('selections-section');
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (selectedType === "محمص" && !selectedRoastLevel) {
        setValidationError("يرجى اختيار درجة التحميص المفضلة");
        return;
      }
    }

    addToCart(product, selectedType, selectedRoastLevel);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await apiService.getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-coffee-bg">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-20 h-20 bg-coffee-primary rounded-3xl flex items-center justify-center shadow-3xl">
             <Coffee className="text-white" size={40} />
          </div>
          <span className="text-micro text-coffee-primary">Synchronizing Global Inventory...</span>
        </motion.div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-coffee-bg space-y-12">
        <div className="w-32 h-32 rounded-full bg-coffee-secondary/10 flex items-center justify-center text-coffee-secondary">
           <Info size={64} strokeWidth={1} />
        </div>
        <h2 className="text-5xl font-serif text-coffee-deep font-black">Asset Not Found</h2>
        <Link to="/products" className="btn-primary">
          العودة للمجموعة الكاملة
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-coffee-bg min-h-screen pb-32 md:pb-60 selection:bg-coffee-secondary selection:text-white pt-20 md:pt-24">
      {/* Navigation Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 md:py-10 flex justify-between items-center">
         <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-coffee-secondary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-coffee-brown/40">Asset Registry: {product.id?.slice(0, 8)}</span>
         </div>
         <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-3 text-coffee-deep hover:text-coffee-secondary transition-all group font-black text-[10px] uppercase tracking-widest"
        >
          <span>العودة للمجموعة</span>
          <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32">
        {/* Gallery Section */}
        <div className="lg:col-span-6 space-y-10">
          <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden bg-white shadow-3xl border border-coffee-primary/5 group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={(typeof product.images?.[activeImage] === 'string' && product.images[activeImage].trim() !== "" && product.images[activeImage] !== "null") 
                  ? product.images[activeImage] 
                  : "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop"}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full object-cover"
                alt={product.name}
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all">
              <button 
                onClick={() => setActiveImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1))}
                className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-coffee-deep shadow-xl hover:bg-coffee-secondary hover:text-white transition-all"
              >
                <ChevronRight size={24} />
              </button>
              <button 
                onClick={() => setActiveImage((prev) => (prev === product.images.length - 1 ? 0 : prev + 1))}
                className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-coffee-deep shadow-xl hover:bg-coffee-secondary hover:text-white transition-all"
              >
                <ChevronLeft size={24} />
              </button>
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-white/20">
               {product.images?.map((_, i) => (
                 <div key={i} className={cn("h-1 rounded-full transition-all duration-300", activeImage === i ? "w-8 bg-coffee-secondary" : "w-1.5 bg-coffee-secondary/20")} />
               ))}
            </div>
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto no-scrollbar justify-center">
              {product.images?.map((img, i) => {
                const getSafeImg = (src: any) => {
                  if (typeof src === 'string' && src.trim() !== "" && src !== "null") return src;
                  return "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop";
                };
                return (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0",
                      activeImage === i ? "border-coffee-secondary scale-105 shadow-lg" : "border-transparent opacity-40 hover:opacity-100"
                    )}
                  >
                    <img src={getSafeImg(img)} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="lg:col-span-6 space-y-12">
          <div className="space-y-8 text-right">
            <div className="flex justify-between items-center">
               <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-coffee-secondary">Detailed Spec Sheet</span>
                  <div className="w-8 h-px bg-coffee-secondary/20" />
               </div>
               <div className={cn(
                "px-4 py-1.5 rounded-xl text-[9px] font-black border tracking-widest uppercase shadow-sm",
                product.availability === "متوفر" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-rose-50 text-rose-600 border-rose-100"
              )}>
                {product.availability}
              </div>
            </div>

            <div className="space-y-4">
               <h1 className="text-5xl md:text-7xl font-serif font-black text-coffee-deep leading-tight tracking-tight">
                 {product.name}
               </h1>
               <div className="flex items-center gap-3 text-[10px] font-black text-coffee-brown/40 justify-end uppercase tracking-[0.2em]">
                  <span>Sourced Origin: {product.origin_country}</span>
                  <Globe size={14} strokeWidth={2} className="text-coffee-secondary" />
               </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
               <div className="p-8 rounded-[36px] bg-coffee-card border border-coffee-primary/5 shadow-sm space-y-3 text-right">
                  <div className="flex items-center gap-2 justify-end text-coffee-brown/30">
                     <span className="text-[8px] font-black uppercase tracking-widest">Main Category</span>
                     <Coffee size={14} strokeWidth={2} />
                  </div>
                  <p className="text-xl font-serif font-black text-coffee-deep">{product.main_category}</p>
               </div>
               <div className="p-8 rounded-[36px] bg-coffee-card border border-coffee-primary/5 shadow-sm space-y-3 text-right">
                  <div className="flex items-center gap-2 justify-end text-coffee-brown/30">
                     <span className="text-[8px] font-black uppercase tracking-widest">Minimum Order</span>
                     <ShoppingBag size={14} strokeWidth={2} />
                  </div>
                  <p className="text-xl font-serif font-black text-coffee-deep">{product.min_order_qty || 1} <span className="text-xs font-sans text-coffee-brown/40">KG</span></p>
               </div>
            </div>

            <div className="space-y-8 text-right bg-white p-10 md:p-12 rounded-[50px] border border-coffee-primary/5 shadow-premium relative overflow-hidden">
               <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3 justify-end">
                    <span className="text-micro text-coffee-secondary">Flavor Architecture</span>
                    <Zap size={16} className="text-coffee-secondary" />
                  </div>
                  <p className="text-2xl md:text-3xl font-serif font-black leading-snug text-coffee-deep">
                    {product.flavor_notes || "Complex sensory profile with balanced acidity and deep aromatic structural integrity."}
                  </p>
                  <p className="text-coffee-brown/60 text-lg font-medium leading-relaxed italic border-r-2 border-coffee-secondary/10 pr-6">
                    {product.detailed_description || product.short_description || "Verified sourcing protocols ensure supreme quality across all batches."}
                  </p>
               </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="space-y-10 text-right">
             <div className="flex items-center justify-between border-b border-coffee-primary/5 pb-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-coffee-brown/30">B2B Institutional schedule</span>
                <h3 className="text-lg font-serif font-black text-coffee-deep leading-none">شرائح التوريد المؤسسي</h3>
             </div>
             
             <div className="space-y-10">
               {product.pricing_tiers_green && product.pricing_tiers_green.length > 0 && (
                 <div className="space-y-5">
                   <h4 className="text-right text-emerald-600 font-black text-[9px] uppercase tracking-[0.3em] flex items-center justify-end gap-2">
                      Green Coffee / البن الأخضر
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                   </h4>
                   <div className="space-y-3">
                      {product.pricing_tiers_green.map((tier, idx) => (
                        <div key={`green-tier-${idx}`} className="bg-white hover:bg-emerald-50/30 p-5 rounded-2xl flex justify-between items-center border border-coffee-primary/5 transition-all group">
                          <div className="flex items-center gap-4">
                             <div className="w-3 h-3 rounded-full border-2 border-emerald-200 group-hover:bg-emerald-500 transition-all" />
                             <span className="text-lg font-serif font-black text-coffee-deep">
                               {tier.from_qty === tier.to_qty ? `${tier.from_qty} KG` : `${tier.from_qty} - ${tier.to_qty} KG`}
                             </span>
                          </div>
                          <div className="text-right">
                             <span className="text-[8px] font-black text-emerald-700 tracking-widest block mb-0.5 uppercase opacity-40">Price / KG</span>
                             <div className="flex items-baseline gap-1.5">
                                <span className="text-2xl font-display font-black text-coffee-deep">{tier.price_per_kg}</span>
                                <span className="text-[10px] italic font-serif text-coffee-brown/30">L.E</span>
                             </div>
                          </div>
                        </div>
                      ))}
                   </div>
                 </div>
               )}

               {product.pricing_tiers_roasted && product.pricing_tiers_roasted.length > 0 && (
                 <div className="space-y-5">
                   <h4 className="text-right text-coffee-secondary font-black text-[9px] uppercase tracking-[0.3em] flex items-center justify-end gap-2">
                      Roasted Coffee / البن المحمص
                      <div className="w-1.5 h-1.5 rounded-full bg-coffee-secondary" />
                   </h4>
                   <div className="space-y-3">
                      {product.pricing_tiers_roasted.map((tier, idx) => (
                        <div key={`roasted-tier-${idx}`} className="bg-white hover:bg-coffee-card p-5 rounded-2xl flex justify-between items-center border border-coffee-primary/5 transition-all group">
                          <div className="flex items-center gap-4">
                             <div className="w-3 h-3 rounded-full border-2 border-coffee-secondary/20 group-hover:bg-coffee-secondary transition-all" />
                             <span className="text-lg font-serif font-black text-coffee-deep">
                               {tier.from_qty === tier.to_qty ? `${tier.from_qty} KG` : `${tier.from_qty} - ${tier.to_qty} KG`}
                             </span>
                          </div>
                          <div className="text-right">
                             <span className="text-[8px] font-black text-coffee-secondary tracking-widest block mb-0.5 uppercase opacity-40">Price / KG</span>
                             <div className="flex items-baseline gap-1.5">
                                <span className="text-2xl font-display font-black text-coffee-deep">{tier.price_per_kg}</span>
                                <span className="text-[10px] italic font-serif text-coffee-brown/30">L.E</span>
                             </div>
                          </div>
                        </div>
                      ))}
                   </div>
                 </div>
               )}
             </div>
          </div>

          <div className="pt-8 space-y-10">
            {/* Selection UI for Coffee Variations */}
            {showSelections && (
              <div id="selections-section" className="space-y-8 bg-white p-8 rounded-[40px] border border-coffee-primary/5 shadow-sm relative">
                <AnimatePresence>
                  {validationError && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap bg-red-500 text-white text-[10px] font-black px-4 py-2 rounded-full shadow-lg"
                    >
                      {validationError}
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* Type Selection */}
                {((product.pricing_tiers_green?.length ?? 0) > 0 || (product.pricing_tiers_roasted?.length ?? 0) > 0) && (
                  <div className="space-y-4 text-right">
                    <label className="text-[10px] font-black uppercase tracking-widest text-coffee-brown/40">اختر نوع الصنف</label>
                    <div className="grid grid-cols-2 gap-4">
                      {product.pricing_tiers_green?.length ? (
                        <button
                          onClick={() => setSelectedType("أخضر")}
                          className={cn(
                            "py-4 rounded-2xl border-2 transition-all font-bold",
                            selectedType === "أخضر" 
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-lg" 
                              : "border-coffee-primary/5 bg-[#FAF9F6] text-coffee-deep"
                          )}
                        >
                          أخضر
                        </button>
                      ) : <div className="py-4 rounded-2xl border-2 border-dashed border-coffee-primary/5 bg-[#FAF9F6] opacity-30 text-center text-xs">غير متوفر أخضر</div>}
                      
                      {product.pricing_tiers_roasted?.length ? (
                        <button
                          onClick={() => setSelectedType("محمص")}
                          className={cn(
                            "py-4 rounded-2xl border-2 transition-all font-bold",
                            selectedType === "محمص" 
                              ? "border-coffee-secondary bg-coffee-card text-coffee-secondary shadow-lg" 
                              : "border-coffee-primary/5 bg-[#FAF9F6] text-coffee-deep"
                          )}
                        >
                          محمص
                        </button>
                      ) : <div className="py-4 rounded-2xl border-2 border-dashed border-coffee-primary/5 bg-[#FAF9F6] opacity-30 text-center text-xs">غير متوفر محمص</div>}
                    </div>
                  </div>
                )}

                {/* Roast Level Selection - Only if Roasted is selected or implied */}
                {selectedType === "محمص" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 text-right"
                  >
                    <label className="text-[10px] font-black uppercase tracking-widest text-coffee-brown/40">اختر درجة التحميص</label>
                    <div className="grid grid-cols-3 gap-3">
                      {["فاتح", "وسط", "غامق"].map((level) => (
                        <button
                          key={level}
                          onClick={() => setSelectedRoastLevel(level)}
                          className={cn(
                            "py-3 rounded-xl border-2 transition-all text-xs font-bold",
                            selectedRoastLevel === level 
                              ? "border-coffee-secondary bg-coffee-secondary text-white shadow-md scale-105" 
                              : "border-coffee-primary/5 bg-[#FAF9F6] text-coffee-deep hover:border-coffee-secondary/20"
                          )}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            <button
              onClick={handleAddToCart}
              className={cn(
                "btn-primary w-full !py-8 text-xl shadow-premium hover:shadow-3xl hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-4 group bg-coffee-primary",
                validationError && "ring-4 ring-red-500/20"
              )}
            >
              <ShoppingBag size={24} className="group-hover:rotate-6 transition-transform" />
              <span>إضافة لطلبية الجملة</span>
            </button>

            {/* Success Message Toast */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md"
                >
                  <div className="bg-white border border-coffee-primary/10 shadow-3xl rounded-3xl p-4 md:p-6 flex items-center justify-between gap-4 backdrop-blur-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                        <ShieldCheck size={24} />
                      </div>
                      <div className="text-right">
                        <p className="text-coffee-deep font-bold">تم الإضافة بنجاح</p>
                        <p className="text-coffee-brown/40 text-xs">المنتج الآن في سلة تسوقك</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsCartOpen(true)}
                      className="whitespace-nowrap px-6 py-3 rounded-xl bg-coffee-primary text-white text-sm font-bold shadow-lg hover:bg-black transition-all"
                    >
                      إتمام الشراء
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Award, label: "Quality Verified" },
                { icon: ShieldCheck, label: "Secure Logistics" },
                { icon: Truck, label: "Direct Sourcing" }
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-3 group">
                  <div className="w-12 h-12 rounded-xl bg-white border border-coffee-primary/5 flex items-center justify-center text-coffee-primary group-hover:bg-coffee-primary group-hover:text-white transition-all shadow-sm">
                    <badge.icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="text-[8px] font-black text-coffee-brown/30 uppercase tracking-widest font-display">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
