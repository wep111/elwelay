import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Coffee } from "lucide-react";
import { apiService } from "./services/apiService";
import { CompanySettings } from "./types";
import { Layout } from "./components/Layout";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Blog from "./pages/Blog";
import BlogPostDetails from "./pages/BlogPostDetails";
import Policies from "./pages/Policies";
import Account from "./pages/Account";
import DailyPrices from "./pages/DailyPrices";

export default function App() {
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await apiService.getSettings();
        setSettings(data);
      } catch (err) {
        console.error("Error loading settings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-coffee-bg text-coffee-primary">
        <div className="relative">
          <div className="absolute inset-0 bg-coffee-primary/10 blur-3xl rounded-full scale-150 animate-pulse" />
          <Coffee size={80} strokeWidth={1} className="relative z-10 animate-pulse" />
        </div>
        <div className="mt-16 space-y-6 text-center px-6">
           <h2 className="text-4xl md:text-6xl font-serif text-coffee-deep font-black">أنجال الوليلي</h2>
           <div className="h-px w-24 bg-coffee-primary/30 mx-auto" />
           <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] md:tracking-[0.8em] text-coffee-primary font-bold">Elite Coffee Imports</p>
        </div>
      </div>
    );
  }

  if (!settings) return null;

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Layout settings={settings}>
          <Routes>
            <Route path="/" element={<Home settings={settings} />} />
            <Route path="/products" element={<Products settings={settings} />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/offers" element={<Offers settings={settings} />} />
            <Route path="/contact" element={<Contact settings={settings} />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPostDetails />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/account" element={<Account />} />
            <Route path="/daily-prices" element={<DailyPrices />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  );
}
