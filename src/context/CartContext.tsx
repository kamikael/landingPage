import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// Type du plan sélectionné
interface PricingPlan {
  id: number;
  name: string;
  badge: string;
  tagline: string;
  forWho: string;
  result30Days: string;
  icon: React.ReactNode;
  gradient: string;
  cta: string;
  ctaLink: string;
  highlighted: boolean;
}

// Type du contexte
interface CartContextType {
  addCartPlan: (plan: PricingPlan) => void;
  getCartPlan: () => PricingPlan | null;
}

// Création du contexte
const CartContext = createContext<CartContextType | undefined>(undefined);

// Provider du contexte
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartPlan, setCartPlan] = useState<PricingPlan | null>(null);

  // Ajouter ou remplacer un plan
  const addCartPlan = (plan: PricingPlan) => {
    setCartPlan(plan);
  };

  // Récupérer le plan actuel
  const getCartPlan = () => {
    return cartPlan;
  };

  return (
    <CartContext.Provider value={{ addCartPlan, getCartPlan }}>
      {children}
    </CartContext.Provider>
  );
}

// Hook personnalisé
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
