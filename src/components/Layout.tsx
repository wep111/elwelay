import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { CompanySettings } from "../types";

interface LayoutProps {
  children: ReactNode;
  settings: CompanySettings;
}

export function Layout({ children, settings }: LayoutProps) {
  return (
    <div className="min-h-screen bg-coffee-bg text-coffee-deep relative overflow-x-hidden selection:bg-coffee-primary selection:text-white">
      {/* Radial Dot Pattern */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(var(--color-coffee-primary) 0.5px, transparent 0.5px)', 
          backgroundSize: '40px 40px' 
        }} 
      />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar logo={settings.logo_url} name={settings.company_name} whatsapp={settings.whatsapp} />
        <main className="flex-grow">
          {children}
        </main>
        <Footer settings={settings} />
        <WhatsAppButton phoneNumber={settings.whatsapp} />
      </div>
    </div>
  );
}
