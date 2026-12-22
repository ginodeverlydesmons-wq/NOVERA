"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";

const CartContext = createContext(null);
export function useCart() { return useContext(CartContext); }

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("novera-cart") || "[]")); } catch { setItems([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("novera-cart", JSON.stringify(items)); }, [items, ready]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const add = (product, size = "M") => {
    setItems(old => {
      const key = product.id + "-" + size;
      const found = old.find(item => item.key === key);
      return found
        ? old.map(item => item.key === key ? { ...item, quantity: item.quantity + 1 } : item)
        : [...old, { key, product, size, quantity: 1 }];
    });
    setToast({ id: Date.now(), name: product.name });
  };
  const remove = key => setItems(old => old.filter(item => item.key !== key));
  const change = (key, quantity) => setItems(old => old.map(item => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const value = useMemo(() => ({ items, add, remove, change, count, subtotal }), [items, count, subtotal]);

  return <CartContext.Provider value={value}>
    {children}
    {toast && <div className="sg-cart-toast" role="status" aria-live="polite">
      <span className="sg-cart-toast-check" aria-hidden="true">✓</span>
      <span className="sg-cart-toast-copy"><strong>Ajouté au panier</strong><small>{toast.name}</small></span>
      <Link href="/panier" onClick={() => setToast(null)}>Voir le panier</Link>
      <button type="button" aria-label="Fermer la notification" onClick={() => setToast(null)}>×</button>
    </div>}
  </CartContext.Provider>;
}
