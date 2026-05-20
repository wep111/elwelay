import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Download, Coffee, ShoppingBag, ArrowRight } from "lucide-react";
import { apiService } from "../services/apiService";
import { Product } from "../types";
import { Link } from "react-router-dom";

export function InteractivePriceTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const data = await apiService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching prices:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, []);

  if (loading) return null;

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-right">
            <div className="space-y-4">
              <div className="flex items-center gap-3 justify-end text-coffee-secondary">
                 <span className="text-[10px] font-black uppercase tracking-widest">Real-time Trading Matrix</span>
                 <div className="w-12 h-px bg-coffee-secondary/30" />
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-black text-coffee-deep">قائمة الأسعار <span className="text-coffee-primary">اليومية</span></h2>
              <p className="text-coffee-brown/50 font-medium italic">يتم تحديث الأسعار تلقائياً بناءً على تقلبات السوق العالمية وجلسات تذوقنا.</p>
            </div>
            
            <button className="flex items-center gap-3 bg-coffee-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-coffee-primary/10">
              <Download size={18} />
              تحميل القائمة PDF
            </button>
          </div>

          <div className="space-y-4">
            {/* Table Header - Desktop Only */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-6 bg-coffee-primary/5 rounded-2xl border border-coffee-primary/5 text-right">
              <div className="col-span-1 text-[11px] font-black uppercase tracking-widest text-coffee-primary/40">المنشأ</div>
              <div className="col-span-2 text-[11px] font-black uppercase tracking-widest text-coffee-primary/40">التحميص</div>
              <div className="col-span-3 text-[11px] font-black uppercase tracking-widest text-coffee-primary/40">السعر (محمص)</div>
              <div className="col-span-3 text-[11px] font-black uppercase tracking-widest text-coffee-primary/40">السعر (خام)</div>
              <div className="col-span-3 text-[11px] font-black uppercase tracking-widest text-coffee-primary/40">اسم الصنف</div>
            </div>

            {/* Price Rows */}
            <div className="grid gap-4">
              {products.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                >
                  <Link 
                    to={`/product/${p.id}`}
                    className="bg-coffee-card/30 hover:bg-white p-6 md:px-8 md:py-6 rounded-[24px] md:rounded-full border border-coffee-primary/5 hover:border-coffee-secondary/30 transition-all duration-300 hover:shadow-xl group block"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 items-center">
                      {/* Item Info - Mobile Priority */}
                      <div className="md:col-span-3 md:order-5 flex flex-col items-end text-right">
                        <span className="text-xl font-serif font-black text-coffee-deep group-hover:text-coffee-secondary transition-colors line-clamp-1">{p.name}</span>
                        <span className="text-[10px] font-black text-coffee-primary/30 uppercase tracking-widest">{p.main_category}</span>
                      </div>

                      {/* Price Tiers */}
                      <div className="md:col-span-3 md:order-4 flex justify-between md:justify-end items-center gap-4">
                        <div className="flex flex-col items-start md:items-end md:hidden">
                          <span className="text-[9px] font-black text-coffee-primary/30 uppercase">خام / كجم</span>
                          <div className="w-8 h-px bg-coffee-primary/10 mt-1" />
                        </div>
                        {p.pricing_tiers_green && p.pricing_tiers_green.length > 0 ? (
                          <div className="flex flex-col items-end">
                            <span className="text-xl font-display font-black text-emerald-600">
                              {p.pricing_tiers_green[0].price_per_kg} 
                              <span className="text-[10px] text-coffee-brown/30 italic mr-1">LE</span>
                            </span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-coffee-brown/20 italic">غير متوفر</span>
                        )}
                      </div>

                      <div className="md:col-span-3 md:order-3 flex justify-between md:justify-end items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0 border-coffee-primary/5">
                        <div className="flex flex-col items-start md:items-end md:hidden">
                           <span className="text-[9px] font-black text-coffee-primary/30 uppercase">محمص / كجم</span>
                           <div className="w-8 h-px bg-coffee-primary/10 mt-1" />
                        </div>
                        {p.pricing_tiers_roasted && p.pricing_tiers_roasted.length > 0 ? (
                          <div className="flex flex-col items-end">
                            <span className="text-xl font-display font-black text-coffee-secondary">
                              {p.pricing_tiers_roasted[0].price_per_kg} 
                              <span className="text-[10px] text-coffee-brown/30 italic mr-1">LE</span>
                            </span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-coffee-brown/20 italic">غير متوفر</span>
                        )}
                      </div>

                      {/* Meta Info */}
                      <div className="md:col-span-2 md:order-2 flex justify-between md:justify-end items-center gap-3 md:border-r border-coffee-primary/5 md:pr-4">
                        <div className="md:hidden flex flex-col items-start">
                          <span className="text-[9px] font-black text-coffee-primary/30 uppercase">التحميص</span>
                        </div>
                        <span className="text-sm font-bold text-coffee-primary/70">{p.roast_level || "—"}</span>
                      </div>

                      <div className="md:col-span-1 md:order-1 flex justify-between md:justify-end items-center gap-3">
                        <div className="md:hidden flex flex-col items-start">
                          <span className="text-[9px] font-black text-coffee-primary/30 uppercase">المنشأ</span>
                        </div>
                        <span className="text-sm font-bold text-coffee-brown/60 uppercase">{p.origin_country || "—"}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="p-10 rounded-[36px] bg-[#1A2F2B] text-white flex flex-col md:flex-row items-center justify-between gap-10">
             <div className="space-y-2 text-right">
                <h3 className="text-2xl font-serif font-black">هل تحتاج لأسعار الجملة؟</h3>
                <p className="text-white/60 font-medium italic">تواصل مع قسم المبيعات لدينا للحصول على عروض أسعار مخصصة للكميات الكبيرة.</p>
             </div>
             <Link to="/contact" className="px-10 py-5 rounded-2xl bg-coffee-secondary text-white font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-coffee-secondary/20 flex items-center gap-3">
                طلب تسعير خاص
                <ArrowRight size={20} />
             </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
