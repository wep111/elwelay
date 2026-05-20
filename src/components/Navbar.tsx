import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Coffee, ShoppingBag, Phone, Mail, MessageCircle, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useCart } from "../context/CartContext";
import CartSheet from "./CartSheet";

interface NavbarProps {
  logo?: string;
  name: string;
  whatsapp: string;
}

export function Navbar({ logo, name, whatsapp }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems, isCartOpen, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "المنتجات", path: "/products" },
    { name: "نشرة الأسعار", path: "/daily-prices" },
    { name: "العروض", path: "/offers" },
    { name: "المدونة", path: "/blog" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[1000] transition-all duration-700",
          isScrolled
            ? "h-16 md:h-20 bg-white/80 backdrop-blur-2xl border-b border-coffee-primary/10 shadow-premium"
            : "h-20 md:h-32 bg-transparent"
        )}
      >
        <div className="max-w-8xl mx-auto h-full px-6 md:px-12 lg:px-24 flex items-center justify-between relative">
          
          {/* Left Side: Shopping Cart & Account */}
          <div className="flex items-center w-1/4 sm:w-1/3 justify-start gap-1 md:gap-2">
            <button 
              onClick={() => setIsCartOpen(true)}
              className={cn(
                "group relative p-2.5 sm:p-3 rounded-2xl transition-all duration-500 hover:scale-105 active:scale-90",
                isScrolled ? "bg-coffee-deep text-white shadow-lg" : "bg-white/10 backdrop-blur-md text-coffee-deep border border-coffee-primary/10"
              )}
            >
              <ShoppingBag size={20} strokeWidth={2} className="relative z-10" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#8B0000] text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-lg ring-2 ring-white z-20">
                  {totalItems}
                </span>
              )}
            </button>

            <Link 
              to="/account"
              className={cn(
                "group relative p-2.5 sm:p-3 rounded-2xl transition-all duration-500 hover:scale-105 active:scale-90 flex",
                isScrolled ? "bg-coffee-primary/5 text-coffee-deep" : "bg-white/10 backdrop-blur-md text-coffee-deep border border-coffee-primary/10"
              )}
            >
              <User size={20} strokeWidth={2} className="relative z-10" />
            </Link>
          </div>

          {/* Center Side: Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10">
            <Link to="/" className="group flex flex-col items-center transition-all duration-700">
              {logo ? (
                <img 
                  src={logo} 
                  alt={name} 
                  className={cn(
                    "h-12 md:h-16 w-auto object-contain transition-all duration-700 group-hover:scale-105",
                    isScrolled ? "h-8 md:h-12" : "h-12 md:h-16"
                  )}
                  referrerPolicy="no-referrer" 
                />
              ) : (
                <div className={cn(
                  "flex flex-col items-center transition-all duration-700",
                  isScrolled ? "scale-90" : "scale-100"
                )}>
                   <span className="text-[10px] md:text-sm font-black text-coffee-deep leading-none opacity-40 mb-0.5 tracking-[0.3em] uppercase transition-all">THE LEGACY</span>
                   <h1 className="text-3xl md:text-5xl font-arabic-calligraphy font-black text-[#800000] leading-none transition-all hover:scale-105">الوليلي</h1>
                </div>
              )}
            </Link>
          </div>

          {/* Right Side: Navigation & Hamburger */}
          <div className="flex items-center w-1/4 sm:w-1/3 justify-end gap-2 md:gap-4 lg:gap-6">
            {/* Desktop Navigation Labels */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
               {navLinks.slice(0, 4).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-[9px] xl:text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:text-[#8B0000] relative group/link whitespace-nowrap",
                      location.pathname === link.path ? "text-[#8B0000]" : "text-coffee-deep/50"
                    )}
                  >
                    {link.name}
                    <span className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-[#8B0000] transition-all duration-300",
                      location.pathname === link.path ? "w-full" : "w-0 group-hover/link:w-full"
                    )} />
                  </Link>
               ))}
            </nav>

            {/* Desktop Quick Actions */}
            <div className="hidden 2xl:flex items-center gap-3">
               <a href={`tel:01040757347`} className="w-8 h-8 rounded-full bg-coffee-primary/5 flex items-center justify-center text-coffee-deep hover:bg-[#8B0000] hover:text-white transition-all shadow-sm" title="اتصل بنا">
                  <Phone size={14} strokeWidth={1.5} />
               </a>
               <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-coffee-primary/5 flex items-center justify-center text-coffee-deep hover:bg-[#25D366] hover:text-white transition-all shadow-sm" title="واتساب">
                  <MessageCircle size={14} strokeWidth={1.5} />
               </a>
            </div>

            {/* Hamburger Menu Icon - Custom Animated Design */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="group relative h-10 px-4 rounded-full transition-all duration-500 hover:bg-coffee-primary/5 active:scale-95 text-coffee-deep flex items-center gap-2 overflow-hidden"
              aria-label="Menu"
            >
              <span className={cn(
                "hidden sm:block text-[10px] font-black uppercase tracking-[0.2em] relative z-10 transition-colors duration-500",
                isMobileMenuOpen ? "text-[#8B0000]" : "opacity-60"
              )}>
                {isMobileMenuOpen ? "إغلاق" : "المنيو"}
              </span>
              <div className="relative w-6 h-5 z-20 flex flex-col justify-between items-end">
                <motion.span 
                  animate={{ 
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 9 : 0,
                    width: isMobileMenuOpen ? "100%" : "100%"
                  }}
                  className="block h-[2px] bg-coffee-deep rounded-full origin-right transition-colors"
                  style={{ backgroundColor: isMobileMenuOpen ? "#8B0000" : "currentColor" }}
                />
                <motion.span 
                  animate={{ 
                    opacity: isMobileMenuOpen ? 0 : 1,
                    x: isMobileMenuOpen ? 10 : 0
                  }}
                  className="block h-[2px] bg-coffee-deep rounded-full transition-colors w-2/3"
                  style={{ backgroundColor: isMobileMenuOpen ? "#8B0000" : "currentColor" }}
                />
                <motion.span 
                  animate={{ 
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -9 : 0,
                    width: isMobileMenuOpen ? "100%" : "100%"
                  }}
                  className="block h-[2px] bg-coffee-deep rounded-full origin-right transition-colors"
                  style={{ backgroundColor: isMobileMenuOpen ? "#8B0000" : "currentColor" }}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay - Moved outside header */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9998]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 h-screen w-full sm:w-[480px] bg-white z-[9999] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)] flex flex-col"
          >
            {/* Menu Header Area */}
            <div className="p-5 md:p-8 pb-4 flex items-center justify-between border-b border-coffee-primary/5">
               <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-coffee-primary/5 flex items-center justify-center">
                     <Coffee size={14} className="text-coffee-primary" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-coffee-deep/40">الملاحة</span>
               </div>
               <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 rounded-2xl bg-coffee-bg hover:bg-coffee-card transition-colors shadow-sm"
               >
                  <X size={20} className="text-coffee-deep" />
               </button>
            </div>

            {/* Scrollable Navigation Area */}
            <div className="flex-grow overflow-y-auto px-5 sm:px-8 py-6 sm:py-12 flex flex-col gap-1 sm:gap-2 custom-scrollbar border-b border-coffee-primary/5">
               <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 }}
               >
                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-center justify-between py-4 px-5 sm:px-6 rounded-3xl bg-coffee-deep text-white mb-4 shadow-xl hover:bg-black transition-all"
                  >
                    <div className="flex items-center gap-4">
                       <User size={18} />
                       <span className="text-lg sm:text-xl font-serif font-black">حسابي / تسجيل الدخول</span>
                    </div>
                  </Link>
               </motion.div>
               {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "group flex items-center justify-between py-3.5 sm:py-5 px-5 sm:px-6 rounded-3xl transition-all duration-300",
                        location.pathname === link.path 
                          ? "bg-[#8B0000]/5 text-[#8B0000]" 
                          : "hover:bg-coffee-bg text-coffee-deep"
                      )}
                    >
                      <div className="flex items-center gap-4">
                         <span className={cn(
                           "w-1.5 h-1.5 rounded-full transition-all duration-300",
                           location.pathname === link.path ? "bg-[#8B0000] scale-100" : "bg-coffee-primary/20 scale-0 group-hover:scale-100"
                         )} />
                         <span className={cn(
                           "text-xl sm:text-3xl font-serif font-black transition-all",
                           location.pathname === link.path ? "translate-x-1" : "group-hover:translate-x-1"
                         )}>
                           {link.name}
                         </span>
                      </div>
                      <X className="rotate-45 opacity-0 group-hover:opacity-20 transition-all" size={14} />
                    </Link>
                  </motion.div>
               ))}
            </div>

            {/* Bottom Information Card */}
            <div className="p-5 md:p-8 bg-coffee-card/50">
               <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white p-6 rounded-3xl border border-coffee-primary/5 shadow-sm space-y-2 text-right"
                  >
                     <Phone size={16} className="text-[#8B0000] mb-2 mr-auto" />
                     <h4 className="text-[9px] font-black uppercase tracking-widest text-coffee-deep/40">اتصل بنا</h4>
                     <p className="text-sm font-bold text-coffee-deep leading-none">01040757347</p>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white p-6 rounded-3xl border border-coffee-primary/5 shadow-sm space-y-2 text-right"
                  >
                     <MessageCircle size={16} className="text-[#25D366] mb-2 mr-auto" />
                     <h4 className="text-[9px] font-black uppercase tracking-widest text-[#25D366]/40">واتساب</h4>
                     <p className="text-sm font-bold text-coffee-deep leading-none">{whatsapp}</p>
                  </motion.div>
               </div>
               
               <div className="mt-8 flex items-center justify-between text-[10px] font-black uppercase tracking-widest opacity-20 px-2">
                  <span>v1.2.0</span>
                  <span>El Welely Coffee © 2026</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartSheet 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        whatsappNumber={whatsapp}
      />
    </>
  );
}
