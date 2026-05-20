import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "../types";

interface CartItem extends Product {
  quantity: number;
  selectedType?: "أخضر" | "محمص";
  selectedRoastLevel?: string;
  cartItemId: string; // Unique ID for cart entries with variations
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, selectedType?: "أخضر" | "محمص", selectedRoastLevel?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("anjal_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("anjal_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, selectedType?: "أخضر" | "محمص", selectedRoastLevel?: string) => {
    setCart((prev) => {
      const cartItemId = `${product.id}-${selectedType || 'default'}-${selectedRoastLevel || 'default'}`;
      const existingItem = prev.find((item) => item.cartItemId === cartItemId);
      
      if (existingItem) {
        return prev.map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      const initialQty = product.min_order_qty && product.min_order_qty > 0 ? product.min_order_qty : 1;
      return [...prev, { 
        ...product, 
        quantity: initialQty, 
        selectedType, 
        selectedRoastLevel,
        cartItemId 
      }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity < 0) return;
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => {
    // Select the correct tiers based on type, with fallbacks
    let rawTiers = item.pricing_tiers || [];
    
    if (item.selectedType === "أخضر") {
      rawTiers = item.pricing_tiers_green || item.pricing_tiers || [];
    } else if (item.selectedType === "محمص") {
      rawTiers = item.pricing_tiers_roasted || item.pricing_tiers || [];
    } else {
      // Default fallback if no type is selected (e.g. added from grid)
      rawTiers = (item.pricing_tiers_roasted && item.pricing_tiers_roasted.length > 0) 
        ? item.pricing_tiers_roasted 
        : ((item.pricing_tiers_green && item.pricing_tiers_green.length > 0) 
          ? item.pricing_tiers_green 
          : (item.pricing_tiers || []));
    }

    const tiers = Array.isArray(rawTiers) ? rawTiers : [];

    if (tiers.length === 0) return acc;

    const matchingTier = tiers.find(
      tier => item.quantity >= tier.from_qty && (tier.to_qty === undefined || item.quantity <= tier.to_qty)
    ) || tiers[0];
    
    const price = matchingTier?.price_per_kg || 0;
    return acc + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
