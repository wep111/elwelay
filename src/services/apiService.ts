import { Product, DailyOffer, CompanySettings, Order, Customer, DailyPriceList, Blend, Partner, BlogPost } from "../types";

// Mock Data for Fallback
const MOCK_BLENDS: Blend[] = [
  {
    id: "b1",
    name: "توليفة أنجال الخاصة - إسبريسو",
    description: "توليفة متوازنة مصممة خصيصاً للمحامص التي تبحث عن قوام ثقيل وإيحاءات شوكولاتة كلاسيكية.",
    total_weight_grams: 1000,
    selling_price_per_kg: 450,
    components: [
      { product_name: "برازيلي سانتوس", type: "محمص", quantity_grams: 600 },
      { product_name: "روبيستا فيتنام", type: "محمص", quantity_grams: 400 }
    ]
  },
  {
    id: "b2",
    name: "توليفة التجارة العربية",
    description: "مزيج فاخر من البن الأخضر مخصص للتوريد بالجملة للمحامص التقليدية.",
    total_weight_grams: 1000,
    selling_price_per_kg: 520,
    components: [
      { product_name: "إثيوبي ييرجاشيف", type: "أخضر", quantity_grams: 700 },
      { product_name: "كولومبي سوبريمو", type: "أخضر", quantity_grams: 300 }
    ]
  }
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "إسبريسو بليند الفاخر",
    short_description: "توليفة فريدة من أفضل أنواع البن الأرابيكا المختارة.",
    images: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop"],
    main_category: "توليفات اسبريسو",
    sub_category: "محمص",
    origin_country: "البرازيل / إثيوبيا",
    roast_level: "وسط - غامق",
    flavor_notes: "شوكولاتة داكنة، كراميل، مكسرات محمصة",
    availability: "متوفر",
    min_order_qty: 12,
    pricing_tiers: [
      { from_qty: 1, to_qty: 10, price_per_kg: 450 },
      { from_qty: 11, to_qty: 50, price_per_kg: 420 }
    ],
    pricing_tiers_green: [
      { from_qty: 1, to_qty: 60, price_per_kg: 380 }
    ],
    pricing_tiers_roasted: [
      { from_qty: 1, to_qty: 10, price_per_kg: 450 }
    ]
  },
  {
    id: "p2",
    name: "سيدامو إثيوبي - حصاد 2026",
    short_description: "بن أرابيكا أصيل يتميز بإيحاءات الفواكه والحمضية المتزنة.",
    images: ["https://images.unsplash.com/photo-1501339817302-ae446d73bb5b?q=80&w=800&auto=format&fit=crop"],
    main_category: "البن الأرابيكا",
    sub_category: "أخضر",
    origin_country: "إثيوبيا",
    roast_level: "أخضر (للمحامص)",
    flavor_notes: "ياسمين، فواكه استوائية، ليمون",
    availability: "متوفر",
    min_order_qty: 60,
    pricing_tiers: [
      { from_qty: 1, to_qty: 60, price_per_kg: 280 },
      { from_qty: 60, to_qty: 1000, price_per_kg: 260 }
    ],
    pricing_tiers_green: [
      { from_qty: 1, to_qty: 60, price_per_kg: 280 }
    ]
  }
];

const MOCK_OFFERS: DailyOffer[] = [
  {
    id: "o1",
    offer_name: "خصم الموسم على البن الكولومبي",
    product_name: "كولومبيا اسبيشيالتي",
    old_price: 600,
    new_price: 499,
    discount_percent: 17,
    offer_image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    offer_duration: "24 ساعة",
    is_active: true
  }
];

const MOCK_PRICE_LIST: DailyPriceList[] = [
  {
    id: "dp1",
    title: "قائمة أسعار التوريد اليومية",
    price_image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    date: new Date().toLocaleDateString('ar-EG'),
    is_active: true
  }
];

const MOCK_SETTINGS: CompanySettings = {
  id: "default",
  company_name: "أنجال محمد الوليلي",
  logo_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=200",
  whatsapp: "+201040757347",
  phone_numbers: ["+201040757347"],
  website_texts: JSON.stringify({
    hero_title: "أنجال الوليلي تجارة واستيراد البن",
    hero_subtitle: "نربطكم بأجود مزارع القهوة العالمية.. مباشرة من الحصاد إليكم.",
    about_us_brief: "خبرة عقود في اختيار أفضل أنواع البن الأخضر والمحمص. نحن نؤمن بأن الجودة تبدأ من المزرعة ولذلك نشرف على كل مراحل التوريد."
  }),
  banners: [
    "https://images.unsplash.com/photo-1501339817302-ae446d73bb5b?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2000&auto=format&fit=crop"
  ]
};

const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "post1",
    title: "أسرار تحميص البن الأخضر: رحلة من المزرعة إلى الكوب",
    content: "تحميص البن هو فن وعلم يتطلب دقة عالية...",
    summary: "استكشف العمليات الكيميائية والفيزيائية التي تحدث لحبوب البن أثناء عملية التحميص وكيف تؤثر على النكهة النهائية.",
    cover_image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070",
    author: "يوسف البدري",
    category: "تعليم",
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
    is_published: true
  },
  {
    id: "post2",
    title: "مقارنة بين البن الأرابيكا والروبيستا: أيهما الأفضل لك؟",
    content: "يعد البن الأرابيكا والروبيستا هما النوعان الأكثر انتشاراً...",
    summary: "تعرف على الاختلافات الجوهرية في الطعم، نسبة الكافيين، وظروف الزراعة بين أشهر نوعين من البن في العالم.",
    cover_image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2000",
    author: "يوسف البدري",
    category: "ثقافة القهوة",
    created_date: new Date(Date.now() - 86400000).toISOString(),
    updated_date: new Date(Date.now() - 86400000).toISOString(),
    is_published: true
  }
];

// Configuration loaded from Environment Variables matching user specifications
const getBaseUrl = () => {
  let url = (import.meta.env.VITE_BASE44_BASE_URL || "https://base44.app").replace(/\/$/, "");
  if (url.includes("api.base44.com")) {
    url = url.replace("api.base44.com", "base44.app");
  }
  return url;
};
const BASE_URL = getBaseUrl();
const APP_ID = import.meta.env.VITE_BASE44_APP_ID || "69f47c46716034047de2670d";
const API_KEY = import.meta.env.VITE_BASE44_API_KEY || "2ac50036ce9f4dc7aaa121db575491a9";

const getApiUrl = (entity: string, subPath: string = "") => {
  let baseUrlPath = BASE_URL;
  if (!baseUrlPath.includes("/api/apps")) {
    baseUrlPath = `${baseUrlPath}/api/apps`;
  }
  const base = `${baseUrlPath}/${APP_ID}/entities/${entity}`;
  return subPath ? `${base}/${subPath}` : base;
};

// Generic Client-side Direct API Fetcher
async function directFetch(entity: string, subPath: string = "", options: RequestInit = {}, query: Record<string, any> = {}) {
  let url = getApiUrl(entity, subPath);
  
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null) {
      if (key === "q" && typeof value === "object") {
        params.append(key, JSON.stringify(value));
      } else if (typeof value === "object") {
        params.append(key, JSON.stringify(value));
      } else {
        params.append(key, String(value));
      }
    }
  }

  const queryString = params.toString();
  if (queryString) {
    url += `?${queryString}`;
  }

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    "api_key": API_KEY,
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Base44 API error: ${response.status} - ${response.statusText}`);
  }

  const result = await response.json();
  
  // Unwrap Base44 standard arrays/paged lists if fields are nested in .data
  return Array.isArray(result) ? result : (result && result.data ? result.data : result);
}

export const apiService = {
  async getProducts(): Promise<Product[]> {
    try {
      const records = await directFetch("Product");
      return Array.isArray(records) && records.length > 0 ? (records as any) : MOCK_PRODUCTS;
    } catch (error) {
      console.warn("Direct API Error (Products), using fallback:", error);
      return MOCK_PRODUCTS;
    }
  },

  async getActiveOffers(): Promise<DailyOffer[]> {
    try {
      const records = await directFetch("DailyOffer");
      const recordsArray = Array.isArray(records) ? records : [];
      const active = recordsArray.filter((offer) => offer.is_active);
      return active.length > 0 ? (active as any) : MOCK_OFFERS;
    } catch (error) {
      console.warn("Direct API Error (Offers), using fallback:", error);
      return MOCK_OFFERS;
    }
  },

  async getSettings(): Promise<CompanySettings> {
    try {
      const records = await directFetch("CompanySettings");
      const recordsArray = Array.isArray(records) ? records : [];
      return recordsArray[0] || MOCK_SETTINGS;
    } catch (error) {
      console.warn("Direct API Error (Settings), using fallback:", error);
      return MOCK_SETTINGS;
    }
  },

  async getProductById(id: string): Promise<Product | null> {
    try {
      const record = await directFetch("Product", id);
      return (record as any) || MOCK_PRODUCTS.find(p => p.id === id) || null;
    } catch (error) {
      console.warn(`Direct API Error (Product ${id}), using fallback:`, error);
      return MOCK_PRODUCTS.find(p => p.id === id) || null;
    }
  },

  async createOrder(order: Order): Promise<any> {
    try {
      return await directFetch("Order", "", {
        method: "POST",
        body: JSON.stringify(order),
      });
    } catch (error) {
      console.error("Direct API Error (CreateOrder):", error);
      throw error;
    }
  },

  async registerCustomer(customer: Customer): Promise<any> {
    try {
      return await directFetch("Customer", "", {
        method: "POST",
        body: JSON.stringify(customer),
      });
    } catch (error) {
      console.error("Direct API Error (RegisterCustomer):", error);
      throw error;
    }
  },

  async getDailyPriceList(): Promise<DailyPriceList | null> {
    try {
      const records = await directFetch("DailyPriceList");
      const recordsArray = Array.isArray(records) ? records : [];
      const active = recordsArray.find((list) => list.is_active);
      return active || recordsArray[0] || MOCK_PRICE_LIST[0];
    } catch (error) {
      console.warn("Direct API Error (DailyPriceList), using fallback:", error);
      return MOCK_PRICE_LIST[0];
    }
  },

  async getBlends(): Promise<Blend[]> {
    try {
      const records = await directFetch("Blend");
      return Array.isArray(records) && records.length > 0 ? (records as any) : MOCK_BLENDS;
    } catch (error) {
      console.warn("Direct API Error (Blends), using fallback:", error);
      return MOCK_BLENDS;
    }
  },

  async getPartners(): Promise<Partner[]> {
    try {
      const records = await directFetch("Partner");
      const partnersList = Array.isArray(records) ? records : [];
      
      if (partnersList.length > 0) {
        return partnersList.sort((a, b) => (a.order || 0) - (b.order || 0));
      }
      
      return [
        { id: "1", name: "Google", logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", order: 1 },
        { id: "2", name: "IBM", logo_url: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", order: 2 },
        { id: "3", name: "Netflix", logo_url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg", order: 3 },
        { id: "4", name: "Microsoft", logo_url: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", order: 4 },
        { id: "5", name: "Amazon", logo_url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg", order: 5 },
      ];
    } catch (error) {
      console.warn("Direct API Error (Partners), using fallback:", error);
      return [
        { id: "1", name: "Google", logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", order: 1 },
        { id: "2", name: "IBM", logo_url: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", order: 2 },
        { id: "3", name: "Netflix", logo_url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg", order: 3 },
      ];
    }
  },

  async getBlogPosts(): Promise<BlogPost[]> {
    try {
      const records = await directFetch("BlogPost");
      return Array.isArray(records) && records.length > 0 ? (records as any) : MOCK_BLOG_POSTS;
    } catch (error) {
      console.warn("Direct API Error (Blog List), using fallback:", error);
      return MOCK_BLOG_POSTS;
    }
  },

  async getBlogPost(id: string): Promise<BlogPost | null> {
    try {
      const record = await directFetch("BlogPost", id);
      return (record as any) || MOCK_BLOG_POSTS.find(p => p.id === id) || null;
    } catch (error) {
      console.warn("Direct API Error (Single Blog), using fallback:", error);
      return MOCK_BLOG_POSTS.find(p => p.id === id) || null;
    }
  },

  async getOrders(phone?: string): Promise<Order[]> {
    try {
      const query = phone ? { q: { phone } } : {};
      const records = await directFetch("Order", "", {}, query);
      let orders = Array.isArray(records) ? (records as Order[]) : [];
      if (phone) {
        orders = orders.filter(o => o.phone === phone);
      }
      return orders;
    } catch (error) {
      console.warn("Direct API Error (GetOrders), using fallback:", error);
      return [];
    }
  },

  async getOrder(id: string): Promise<Order | null> {
    try {
      const record = await directFetch("Order", id);
      return record as Order;
    } catch (error) {
      console.warn(`Direct API Error (GetOrder ${id}), using fallback:`, error);
      return null;
    }
  }
};
