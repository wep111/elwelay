import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Globe, Coffee, ShoppingBag, ArrowLeft } from "lucide-react";
import { apiService } from "../services/apiService";
import { useCart } from "../context/CartContext";
import { Product, CompanySettings } from "../types";
import { cn } from "../lib/utils";
import { ProductCard } from "../components/ProductCard";

export default function Products({ settings }: { settings: CompanySettings }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [selectedRoast, setSelectedRoast] = useState<string>("الكل");
  const [selectedOrigin, setSelectedOrigin] = useState<string>("الكل");
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  const categories = ["الكل", "البن الروبيستا", "البن الأرابيكا", "البن الاسبشيالتي", "توليفات اسبريسو", "كبسولات", "ماكينات القهوة", "خامات ومستلزمات"];

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam && categories.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    }
  }, [searchParams, categories]);
  const roastLevels = ["الكل", ...new Set(products.map(p => p.roast_level).filter(Boolean) as string[])];
  const origins = ["الكل", ...new Set(products.map(p => p.origin_country).filter(Boolean) as string[])];
  const [selectedFlavor, setSelectedFlavor] = useState<string>("الكل");
  const flavors = ["الكل", "شوكولاتة", "مكسرات", "فواكه", "زهور", "عسل", "كراميل", "حمضية"];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await apiService.getProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error("Failed to load products", error);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (activeCategory !== "الكل") {
      result = result.filter(p => p.main_category === activeCategory);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.origin_country?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.flavor_notes?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedRoast !== "الكل") {
      result = result.filter(p => p.roast_level === selectedRoast);
    }

    if (selectedOrigin !== "الكل") {
      result = result.filter(p => p.origin_country === selectedOrigin);
    }

    if (selectedFlavor !== "الكل") {
      result = result.filter(p => p.flavor_notes?.toLowerCase().includes(selectedFlavor.toLowerCase()));
    }

    setFilteredProducts(result);
  }, [searchQuery, activeCategory, products, selectedRoast, selectedOrigin, selectedFlavor]);

  return (
    <div className="bg-coffee-bg min-h-screen selection:bg-coffee-secondary selection:text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 md:pt-32 pb-16 space-y-12 md:space-y-20">
        <header className="space-y-4 text-right">
          <div className="flex items-center gap-3 text-coffee-secondary justify-end">
             <span className="text-micro">— B2B Global Trade Portfolio</span>
             <div className="w-12 h-px bg-coffee-secondary/20" />
          </div>
          <h1 className="text-4xl md:text-7xl font-serif font-black text-coffee-deep leading-tight tracking-tight">قائمتنا <br/> <span className="text-coffee-primary not-italic border-b-[8px] border-coffee-primary/5">للمحاصيل النادرة</span></h1>
          <p className="text-lg md:text-xl text-coffee-brown/50 max-w-2xl ml-auto leading-relaxed italic font-medium">
             نقدم لشركائنا وصولاً حصرياً لأجود سلالات البن المختارة بعناية من منشأها الأصلي.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 lg:sticky lg:top-24 space-y-6 order-2 lg:order-1">
             <div className="bg-white rounded-[32px] p-6 shadow-premium border border-coffee-primary/5 space-y-8 text-right">
                <div className="space-y-4">
                   <h3 className="text-[11px] font-black text-coffee-deep uppercase tracking-widest border-b border-coffee-primary/5 pb-3">الأقسام</h3>
                   <div className="flex flex-col gap-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setActiveCategory(cat);
                            setSelectedRoast("الكل");
                            setSelectedOrigin("الكل");
                            setSelectedFlavor("الكل");
                          }}
                          className={cn(
                            "px-3 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all text-right",
                            activeCategory === cat 
                              ? "bg-coffee-deep text-white shadow-md" 
                              : "text-coffee-brown hover:bg-coffee-bg"
                          )}
                        >
                          {cat}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[11px] font-black text-coffee-deep uppercase tracking-widest border-b border-coffee-primary/5 pb-3">بلد المنشأ</h3>
                   <div className="flex flex-wrap gap-1.5 justify-end">
                      {origins.map(origin => (
                        <button
                          key={origin}
                          onClick={() => setSelectedOrigin(origin)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-[8px] font-black transition-all",
                            selectedOrigin === origin 
                              ? "bg-coffee-secondary text-white shadow-lg" 
                              : "bg-coffee-card/50 text-coffee-primary/60 hover:border-coffee-secondary/30 border border-transparent"
                          )}
                        >
                          {origin}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[11px] font-black text-coffee-deep uppercase tracking-widest border-b border-coffee-primary/5 pb-3">الإيحاءات والنكهات</h3>
                   <div className="flex flex-wrap gap-1.5 justify-end">
                      {flavors.map(flavor => (
                        <button
                          key={flavor}
                          onClick={() => setSelectedFlavor(flavor)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-[8px] font-black transition-all",
                            selectedFlavor === flavor 
                              ? "bg-emerald-600 text-white shadow-lg" 
                              : "bg-coffee-card/50 text-coffee-primary/60 hover:border-emerald-600/30 border border-transparent"
                          )}
                        >
                          {flavor}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-[11px] font-black text-coffee-deep uppercase tracking-widest border-b border-coffee-primary/5 pb-3">درجة التحميص</h3>
                   <div className="flex flex-wrap gap-1.5 justify-end">
                      {roastLevels.map(roast => (
                        <button
                          key={roast}
                          onClick={() => setSelectedRoast(roast)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-[8px] font-black transition-all",
                            selectedRoast === roast 
                              ? "bg-coffee-primary text-white shadow-lg" 
                              : "bg-coffee-card/50 text-coffee-primary/60 hover:border-coffee-primary/30 border border-transparent"
                          )}
                        >
                          {roast}
                        </button>
                      ))}
                   </div>
                </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-grow space-y-10 order-1 lg:order-2 w-full">
            <div className="relative group">
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-coffee-primary/20 group-focus-within:text-coffee-secondary transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="ابحث عن المنشأ، السلالة، أو اسم المحصول..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-coffee-primary/5 rounded-2xl py-4 pr-14 pl-6 focus:border-coffee-secondary shadow-premium outline-none text-lg text-coffee-deep transition-all placeholder:text-coffee-deep/20 font-medium"
                />
            </div>
           
            <div className="flex items-center justify-between px-5 text-[9px] uppercase font-black tracking-widest text-coffee-brown/40">
              <div className="flex items-center gap-2">
                 <span className="w-1.5 h-1.5 rounded-full bg-coffee-secondary animate-pulse" />
                 <span>Found {filteredProducts.length} unique harvests</span>
              </div>
              <span className="hidden md:block">Filter by Origin / Process</span>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, i) => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    index={i}
                    addToCart={addToCart}
                    variant="catalog"
                  />
                ))}
              </AnimatePresence>
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-40 space-y-10">
                <div className="w-24 h-24 rounded-full bg-coffee-card flex items-center justify-center mx-auto border border-coffee-primary/5">
                  <Coffee size={32} className="text-coffee-primary/20" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif text-coffee-deep italic font-black">Archive Result: Empty</h3>
                  <p className="text-coffee-brown/40 text-[10px] uppercase tracking-[0.3em]">Try adjusting your search or category filters.</p>
                </div>
                <button 
                  onClick={() => {
                    setSearchQuery(""); 
                    setActiveCategory("الكل");
                    setSelectedRoast("الكل");
                    setSelectedOrigin("الكل");
                    setSelectedFlavor("الكل");
                  }} 
                  className="px-8 py-3 bg-white border border-coffee-primary/10 rounded-xl text-coffee-secondary text-[10px] font-black uppercase tracking-widest hover:bg-coffee-secondary hover:text-white transition-all"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
