import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { apiService } from "../services/apiService";
import { Partner } from "../types";

export function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      const data = await apiService.getPartners();
      console.log("PartnersSection: Loaded partners", data.length);
      setPartners(data);
      setLoading(false);
    }
    loadPartners();
  }, []);

  if (loading) return null;
  if (partners.length === 0) return null;

  // Duplicate for infinite scroll - exactly twice for perfect loop with -50%
  const displayPartners = [...partners, ...partners];

  return (
    <section id="partners-section" className="py-24 bg-white border-y border-coffee-primary/5 overflow-hidden relative z-30">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-coffee-deep mb-4">شركاء النجاح</h2>
        <div className="h-1.5 w-16 bg-coffee-secondary mx-auto mb-6 rounded-full" />
        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-coffee-brown/40">Trusted Partners / Premium Brand Network</p>
      </div>

      {/* Fade edges effect */}
      <div className="relative flex whitespace-nowrap overflow-hidden py-10 [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
        <motion.div 
          className="flex gap-16 md:gap-32 items-center shrink-0 pr-16 md:pr-32"
          animate={{
            x: ["0%", "-50%"]
          }}
          transition={{
            duration: Math.max(partners.length * 8, 30), // Slightly slower for more elegance
            ease: "linear",
            repeat: Infinity
          }}
        >
          {displayPartners.map((partner, index) => (
            <div 
              key={`${partner.id}-${index}`} 
              className="group flex flex-col items-center justify-center shrink-0"
            >
              <div className="w-28 md:w-44 h-16 md:h-28 flex items-center justify-center transition-all duration-700 hover:scale-105">
                <img 
                  src={partner.logo_url} 
                  alt={partner.name} 
                  className="max-w-full max-h-full object-contain opacity-95 hover:opacity-100 transition-all duration-500 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
