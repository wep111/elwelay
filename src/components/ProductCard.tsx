import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Globe, ShoppingBag, Coffee } from "lucide-react";
import { Product } from "../types";
import { cn } from "../lib/utils";

interface ProductCardProps {
  product: Product;
  index: number;
  addToCart: (product: Product, selectedType?: "أخضر" | "محمص", selectedRoastLevel?: string) => void;
  className?: string;
  variant?: "home" | "catalog";
}

export function ProductCard({ product, index, addToCart, className, variant = "home" }: ProductCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (product.images && product.images.length > 1) {
      const interval = setInterval(() => {
        setActiveImageIndex((prev) => (prev + 1) % product.images.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [product.images]);

  const currentImage = (Array.isArray(product.images) && product.images.length > 0)
    ? (typeof product.images[activeImageIndex] === 'string' && product.images[activeImageIndex].trim() !== "" && product.images[activeImageIndex] !== "null" 
        ? product.images[activeImageIndex] 
        : "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop")
    : "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop";

  const isCoffee = ["البن الروبيستا", "البن الأرابيكا", "البن الاسبشيالتي"].includes(product.main_category || "");

  if (variant === "catalog") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -8, scale: 1.01 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 25,
          delay: index * 0.05 
        }}
        className={cn(
          "group flex flex-col h-full bg-coffee-card rounded-[24px] p-3 md:p-4 border border-coffee-primary/5 hover:border-coffee-secondary/30 transition-shadow duration-500 shadow-sm hover:shadow-2xl",
          className
        )}
      >
        <Link to={`/product/${product.id}`} className="relative aspect-square rounded-[20px] overflow-hidden mb-4 shadow-md bg-white block">
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeImageIndex}
              src={currentImage} 
              alt={product.name} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
              referrerPolicy="no-referrer" 
            />
          </AnimatePresence>
          
          {product.images && product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              {product.images.map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-1 rounded-full transition-all duration-300", 
                    activeImageIndex === i ? "w-4 bg-white" : "w-1 bg-white/40"
                  )} 
                />
              ))}
            </div>
          )}
        </Link>

        <div className="flex-grow space-y-3 text-right px-1">
           <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[7px] font-black text-coffee-secondary uppercase tracking-[0.1em] justify-end">
                 <span>Origin: {product.origin_country}</span>
                 <Globe size={10} strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-serif text-coffee-deep font-black leading-tight group-hover:text-coffee-secondary transition-colors">{product.name}</h3>
           </div>

           <p className="text-[11px] text-coffee-brown/80 leading-relaxed font-medium line-clamp-2 italic">
              {product.short_description || product.flavor_notes || "A premium selection."}
           </p>

           <div className="space-y-2 pt-3 border-t border-coffee-primary/5">
              <div className="grid grid-cols-2 gap-2">
                 {product.pricing_tiers_green && product.pricing_tiers_green.length > 0 ? (
                  <div className="bg-white/50 p-2 rounded-lg border border-coffee-primary/5 text-right">
                     <span className="text-[6px] font-black text-emerald-600 uppercase tracking-widest block mb-0.5">Raw</span>
                     <span className="text-base font-display font-black text-coffee-deep">{product.pricing_tiers_green[0]?.price_per_kg} <span className="text-[8px] text-coffee-brown/70">LE</span></span>
                  </div>
                ) : <div className="h-full border border-dashed border-coffee-primary/10 rounded-lg flex items-center justify-center grayscale opacity-20"><Coffee size={12} /></div>}

                {product.pricing_tiers_roasted && product.pricing_tiers_roasted.length > 0 ? (
                  <div className="bg-white/50 p-2 rounded-lg border border-coffee-primary/5 text-right">
                     <span className="text-[6px] font-black text-coffee-secondary uppercase tracking-widest block mb-0.5">Roasted</span>
                     <span className="text-base font-display font-black text-coffee-deep">{product.pricing_tiers_roasted[0]?.price_per_kg} <span className="text-[8px] text-coffee-brown/70">LE</span></span>
                  </div>
                ) : <div className="h-full border border-dashed border-coffee-primary/10 rounded-lg flex items-center justify-center grayscale opacity-20"><Coffee size={12} /></div>}
              </div>

              <div className="flex gap-1.5 pt-1">
                 <Link 
                    to={`/product/${product.id}`}
                    className="flex-1 h-10 rounded-lg bg-white text-coffee-primary border border-coffee-primary/5 flex items-center justify-center hover:bg-coffee-primary hover:text-white transition-all duration-500 text-[8px] font-black uppercase tracking-widest"
                 >
                    Details
                 </Link>
                 <button
                    onClick={() => {
                      if (isCoffee) {
                        window.location.href = `/product/${product.id}`;
                        return;
                      }
                      const defaultType = (product.pricing_tiers_roasted && product.pricing_tiers_roasted.length > 0) ? "محمص" : ((product.pricing_tiers_green && product.pricing_tiers_green.length > 0) ? "أخضر" : undefined);
                      addToCart(product, defaultType);
                    }}
                    className="w-10 h-10 rounded-lg bg-coffee-secondary text-white flex items-center justify-center hover:scale-105 transition-all shadow-lg shadow-coffee-secondary/20"
                 >
                    <ShoppingBag size={16} />
                 </button>
              </div>
           </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ 
        delay: index * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      viewport={{ once: true }}
      className={cn(
        "group flex flex-col h-full bg-white rounded-[24px] p-3 md:p-4 hover:shadow-2xl transition-shadow duration-500 border border-coffee-primary/5 shadow-premium",
        className
      )}
    >
      <Link to={`/product/${product.id}`} className="relative aspect-square rounded-[20px] overflow-hidden mb-4 block">
        <AnimatePresence mode="wait">
          <motion.img 
            key={activeImageIndex}
            src={currentImage} 
            alt={product.name} 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
            referrerPolicy="no-referrer" 
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-primary/40 to-transparent opacity-40" />
        {product.images && product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {product.images.map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "h-1 rounded-full transition-all duration-300", 
                  activeImageIndex === i ? "w-3 bg-white" : "w-1 bg-white/40"
                )} 
              />
            ))}
          </div>
        )}
      </Link>

      <div className="flex-grow space-y-3 px-1 pb-4">
        <Link to={`/product/${product.id}`} className="block space-y-3">
          <div className="space-y-1">
            <h3 className="text-2xl font-serif text-coffee-deep font-black group-hover:text-coffee-secondary transition-colors leading-tight text-right">{product.name}</h3>
            <div className="flex justify-between items-center text-[9px] font-black text-coffee-brown/80 uppercase tracking-widest">
              <span>{product.origin_country}</span>
              <span>{product.sub_category}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 pt-3 border-t border-coffee-primary/5">
            <div className="space-y-2">
              {product.pricing_tiers_green && product.pricing_tiers_green.length > 0 && (
                <div className="flex justify-between items-center text-right">
                  <span className="flex flex-col">
                    <span className="text-[7px] font-black text-emerald-600 uppercase tracking-widest">Green / خام</span>
                    <span className="text-xl font-display font-black text-coffee-deep">{product.pricing_tiers_green[0]?.price_per_kg} <span className="text-[10px] italic font-serif">LE</span></span>
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
              )}

              {product.pricing_tiers_roasted && product.pricing_tiers_roasted.length > 0 && (
                <div className="flex justify-between items-center text-right">
                  <span className="flex flex-col">
                    <span className="text-[7px] font-black text-coffee-secondary uppercase tracking-widest">Roasted / محمص</span>
                    <span className="text-xl font-display font-black text-coffee-deep">{product.pricing_tiers_roasted[0]?.price_per_kg} <span className="text-[10px] italic font-serif">LE</span></span>
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-coffee-secondary" />
                </div>
              )}
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 pt-4 border-t border-coffee-primary/5">
          <Link 
            to={`/product/${product.id}`} 
            className="flex-grow py-3 rounded-xl bg-[#1A2F2B] text-white text-center text-[9px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-md active:scale-95"
          >
            تفاصيل المنتج
          </Link>
          <button 
            onClick={(e) => {
              e.preventDefault();
              if (isCoffee) {
                window.location.href = `/product/${product.id}`;
                return;
              }
              const defaultType = (product.pricing_tiers_roasted && product.pricing_tiers_roasted.length > 0) ? "محمص" : ((product.pricing_tiers_green && product.pricing_tiers_green.length > 0) ? "أخضر" : undefined);
              addToCart(product, defaultType);
            }}
            className="w-12 h-12 rounded-xl bg-coffee-card border border-coffee-primary/10 flex items-center justify-center text-coffee-primary hover:bg-coffee-primary hover:text-white transition-all shadow-sm"
            title="أضف إلى السلة"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
