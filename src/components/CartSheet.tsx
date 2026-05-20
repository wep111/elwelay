import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Loader2, AlertCircle, CheckCircle2, UserCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { cn } from "../lib/utils";
import { apiService } from "../services/apiService";
import { firebaseService } from "../services/firebaseService";
import { auth } from "../lib/firebase";

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
}

export default function CartSheet({ isOpen, onClose, whatsappNumber }: CartSheetProps) {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    // Check for min_order_qty violations
    const invalidItems = cart.filter(item => item.min_order_qty && item.quantity < item.min_order_qty);
    if (invalidItems.length > 0) {
      alert(`يرجى مراجعة الكميات، هناك منتجات أقل من الحد الأدنى للطلب (${invalidItems.map(i => i.name).join(", ")})`);
      return;
    }

    if (!formData.name || !formData.phone || !formData.address) {
      alert("يرجى ملء جميع البيانات المطلوبة");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Submit to SDK
      const orderResult = await apiService.createOrder({
        customer_name: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: cart.map(item => ({
          product_name: `${item.name} (${item.selectedType || ''} ${item.selectedRoastLevel ? '- ' + item.selectedRoastLevel : ''})`,
          quantity: item.quantity,
          price: (item.selectedType === "أخضر" 
            ? (item.pricing_tiers_green || item.pricing_tiers)
            : (item.selectedType === "محمص" 
              ? (item.pricing_tiers_roasted || item.pricing_tiers)
              : item.pricing_tiers))[0].price_per_kg 
        })),
        total_price: totalPrice,
        status: "جديد"
      });

      // 2. Sync to Firestore if logged in
      if (auth.currentUser && orderResult) {
        await firebaseService.saveOrderMapping({
          orderNumber: orderResult.order_number || `ORD-${Date.now().toString().slice(-6)}`,
          id: orderResult.id,
          totalPrice: totalPrice,
          items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            type: item.selectedType
          }))
        });
      }

      clearCart();
      setIsSuccess(true);
      setFormData({ name: "", phone: "", address: "" });
    } catch (error) {
      console.error("Order failed:", error);
      alert("عذراً، حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getItemPrice = (item: any) => {
    const rawTiers = item.selectedType === "أخضر" 
      ? (item.pricing_tiers_green || item.pricing_tiers)
      : (item.selectedType === "محمص" 
        ? (item.pricing_tiers_roasted || item.pricing_tiers)
        : item.pricing_tiers);

    const tiers = Array.isArray(rawTiers) ? rawTiers : [];

    if (tiers.length === 0) return 0;

    const matchingTier = tiers.find(
      (tier: any) => item.quantity >= tier.from_qty && (tier.to_qty === undefined || item.quantity <= tier.to_qty)
    ) || tiers[0];
    return (matchingTier?.price_per_kg || 0) * item.quantity;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-coffee-deep/40 backdrop-blur-sm z-[1100]"
          />
          
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-coffee-bg border-l border-coffee-primary/10 z-[1200] shadow-premium flex flex-col"
          >
            {isSuccess ? (
              <div className="flex-grow flex flex-col items-center justify-center p-10 text-center space-y-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200 }}
                  className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                
                <div className="space-y-4">
                  <h2 className="text-4xl font-serif font-black text-coffee-deep">تم استلام طلبكم بنجاح</h2>
                  <p className="text-coffee-brown leading-relaxed text-lg font-medium max-w-sm mx-auto">
                    نشكركم على ثقتكم بمصنع أنجال محمد الوليلي. سيقوم أحد ممثلينا بالتواصل معكم قريباً عبر الهاتف لتأكيد تفاصيل الطلب وتنسيق موعد الاستلام المناسب لكم.
                  </p>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      setIsSuccess(false);
                      setShowCheckoutForm(false);
                    }, 500);
                  }}
                  className="px-12 py-5 rounded-2xl bg-coffee-primary text-white font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95"
                >
                  العودة للتسوق
                </button>
              </div>
            ) : (
              <>
                <div className="p-10 border-b border-coffee-primary/5 flex items-center justify-between bg-white">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-coffee-primary/10 flex items-center justify-center text-coffee-primary shadow-sm">
                  <ShoppingBag size={24} strokeWidth={1.5} />
                </div>
                <div className="text-right">
                  <h2 className="text-3xl font-serif italic text-coffee-deep leading-none font-black tracking-tighter">
                    {showCheckoutForm ? "بيانات الشحن" : "حقيبة الطلبات"}
                  </h2>
                  <p className="text-micro text-coffee-brown opacity-60 mt-2 uppercase tracking-widest">
                    {showCheckoutForm ? "اتمام عملية الشراء" : `Elite Selection (${totalItems})`}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => {
                  if (showCheckoutForm) setShowCheckoutForm(false);
                  else onClose();
                }}
                className="w-12 h-12 rounded-full hover:bg-coffee-primary/5 flex items-center justify-center text-coffee-brown/20 hover:text-coffee-primary transition-all duration-500"
              >
                {showCheckoutForm ? <ArrowRight size={24} /> : <X size={24} strokeWidth={1} />}
              </button>
            </div>

            <div className="flex-grow overflow-y-auto no-scrollbar p-10 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-20">
                  <ShoppingBag size={80} strokeWidth={0.5} className="text-coffee-brown" />
                  <p className="font-serif italic text-3xl text-coffee-deep">الحقيبة بانتظار اختياراتكم الفاخرة</p>
                </div>
              ) : showCheckoutForm ? (
                <form onSubmit={handleCheckout} className="space-y-8 text-right">
                  <div className="space-y-4">
                    <label className="text-xs font-black text-coffee-deep uppercase tracking-widest block">الاسم بالكامل</label>
                    <input 
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-coffee-primary/10 focus:border-coffee-primary outline-none transition-all placeholder:text-coffee-brown/20 text-right"
                      placeholder="أدخل اسمك الكريم..."
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black text-coffee-deep uppercase tracking-widest block">رقم الهاتف (واتساب)</label>
                    <input 
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-coffee-primary/10 focus:border-coffee-primary outline-none transition-all placeholder:text-coffee-brown/20 text-right"
                      placeholder="رقم الجوال لتنسيق الشحن..."
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-black text-coffee-deep uppercase tracking-widest block">عنوان الشحن بالتفصيل</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-coffee-primary/10 focus:border-coffee-primary outline-none transition-all placeholder:text-coffee-brown/20 text-right resize-none"
                      placeholder="المحافظة - المدينة - المنطقة - رقم المبنى..."
                    />
                  </div>
                </form>
              ) : (
                cart.map((item) => (
                  <div key={item.cartItemId} className="flex gap-8 group relative bg-white p-6 rounded-[35px] border border-coffee-primary/5 hover:border-coffee-primary/20 transition-all duration-500 shadow-sm">
                    <div className="w-24 h-24 rounded-[25px] overflow-hidden bg-coffee-bg border border-coffee-primary/5 shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow space-y-4">
                       <div className="flex justify-between items-start">
                         <div className="text-right">
                           <h4 className="font-serif italic text-2xl text-coffee-deep leading-tight font-black group-hover:text-coffee-primary transition-colors duration-500">{item.name}</h4>
                           {(item.selectedType || item.selectedRoastLevel) && (
                             <div className="flex flex-wrap gap-2 justify-end mt-1">
                               {item.selectedType && (
                                 <span className={cn(
                                   "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                                   item.selectedType === "أخضر" ? "bg-emerald-100 text-emerald-700" : "bg-coffee-card text-coffee-secondary"
                                 )}>
                                   {item.selectedType}
                                 </span>
                               )}
                               {item.selectedRoastLevel && (
                                 <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-coffee-primary/5 text-coffee-deep uppercase tracking-widest">
                                   درجة: {item.selectedRoastLevel}
                                 </span>
                               )}
                             </div>
                           )}
                         </div>
                         <button 
                           onClick={() => removeFromCart(item.cartItemId)}
                           className="text-rose-500 opacity-40 hover:opacity-100 transition-all duration-500 -translate-y-2 translate-x-2 p-2"
                         >
                           <Trash2 size={18} strokeWidth={1.5} />
                         </button>
                       </div>
                       
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 bg-coffee-bg px-4 py-2 rounded-xl border border-coffee-primary/10">
                            <span className="text-[8px] font-black text-coffee-primary uppercase tracking-tighter">qty</span>
                            <input 
                              type="number"
                              min="1"
                              value={item.quantity === 0 ? "" : item.quantity}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (val === "") {
                                  updateQuantity(item.cartItemId, 0);
                                } else {
                                  const parsed = parseInt(val);
                                  if (!isNaN(parsed)) {
                                    updateQuantity(item.cartItemId, parsed);
                                  }
                                }
                              }}
                              onBlur={(e) => {
                                const min = (item as any).min_order_qty || 1;
                                if (e.target.value === "" || parseInt(e.target.value) < min) {
                                  updateQuantity(item.cartItemId, min);
                                }
                              }}
                              className="w-16 bg-transparent border-none text-sm font-mono font-black text-coffee-deep outline-none focus:ring-0 text-center"
                            />
                          </div>
                          <span className="text-xl font-mono font-black text-coffee-secondary tracking-tight">{getItemPrice(item)} ج.م</span>
                       </div>
                       
                       {(item as any).min_order_qty && item.quantity < (item as any).min_order_qty && (
                         <div className="flex items-center gap-2 text-[#8B0000] text-[10px] font-bold mt-2 bg-[#8B0000]/5 p-2 rounded-lg">
                           <AlertCircle size={14} />
                           <span>أقل كمية للطلب من هذا المنتج هي {(item as any).min_order_qty} كجم</span>
                         </div>
                       )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-10 border-t border-coffee-primary/10 space-y-10 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-micro text-coffee-brown/40 italic uppercase tracking-widest">Investment Total</span>
                  <span className="text-5xl font-mono font-black text-coffee-secondary tracking-tighter">{totalPrice} <span className="text-lg font-serif italic opacity-40">ج.م</span></span>
                </div>
                <button
                  onClick={() => {
                    if (!auth.currentUser) {
                      onClose();
                      navigate("/account");
                      return;
                    }
                    if (showCheckoutForm) {
                      handleCheckout({ preventDefault: () => {} } as any);
                    } else {
                      setShowCheckoutForm(true);
                    }
                  }}
                  disabled={isSubmitting}
                  className="btn-primary w-full py-8 text-sm group bg-coffee-primary hover:bg-coffee-primary/90"
                >
                  <div className="flex items-center justify-center gap-6">
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" size={22} />
                    ) : !auth.currentUser ? (
                      <div className="flex items-center gap-4">
                        <UserCircle size={22} />
                        <span>يرجى تسجيل الدخول أولاً لإتمام الطلب</span>
                      </div>
                    ) : (
                      <>
                        <span>{showCheckoutForm ? "تأكيد وإرسال الطلب الآن" : "اتمام عملية الشراء"}</span>
                        <ArrowRight size={22} className="group-hover:translate-x-3 transition-transform duration-500" />
                      </>
                    )}
                  </div>
                </button>
              </div>
            )}
          </>
        )}
      </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
