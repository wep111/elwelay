export interface PricingTier {
  from_qty: number;
  to_qty: number;
  price_per_kg: number;
}

export interface Product {
  id: string;
  name: string;
  short_description?: string;
  detailed_description?: string;
  images: string[];
  main_category: "البن الروبيستا" | "البن الأرابيكا" | "البن الاسبشيالتي" | "توليفات اسبريسو" | "كبسولات" | "ماكينات القهوة" | "خامات ومستلزمات";
  sub_category?: "أخضر" | "محمص";
  origin_country?: string;
  roast_level?: string;
  flavor_notes?: string;
  min_order_qty?: number;
  availability?: "متوفر" | "غير متوفر" | "قريباً";
  pricing_tiers: PricingTier[];
  pricing_tiers_green?: PricingTier[];
  pricing_tiers_roasted?: PricingTier[];
  stock_quantity?: number;
  low_stock_threshold?: number;
}

export interface DailyOffer {
  id: string;
  offer_name: string;
  product_id?: string;
  product_name: string;
  old_price: number;
  new_price: number;
  discount_percent: number;
  offer_image: string;
  offer_duration: string;
  is_active: boolean;
}

export interface OrderItem {
  product_name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id?: string;
  customer_name: string;
  phone: string;
  address?: string;
  items: OrderItem[];
  total_price: number;
  payment_method?: string;
  status?: "جديد" | "جاري التجهيز" | "تم الشحن" | "مكتمل";
}

export interface Customer {
  id?: string;
  name: string;
  phone: string;
}

export interface Blend {
  id: string;
  name: string;
  description?: string;
  selling_price_per_kg?: number;
  total_weight_grams: number;
  availability?: "متوفر" | "غير متوفر";
  components: {
    product_name: string;
    type: 'أخضر' | 'محمص';
    quantity_grams: number;
  }[];
}

export interface DailyPriceList {
  id: string;
  title: string;
  price_image: string;
  date: string;
  is_active: boolean;
  notes?: string;
}

export interface CompanySettings {
  id: string;
  company_name: string;
  logo_url?: string;
  whatsapp: string;
  phone_numbers: string[];
  website_texts?: string; 
  banners: string[];
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug?: string;
  content: string;
  summary?: string;
  cover_image?: string;
  author?: string;
  category?: "أخبار" | "تعليم" | "وصفات" | "نصائح" | "عروض" | "ثقافة القهوة" | "دليل الشراء";
  is_published?: boolean;
  tags?: string;
  created_date: string;
  updated_date: string;
}
