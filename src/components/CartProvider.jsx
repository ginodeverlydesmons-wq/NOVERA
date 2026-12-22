"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";

const CartContext = createContext(null);
export function useCart() { return useContext(CartContext); }

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("novera-cart") || "[]")); } catch { setItems([]); }
    try { setFavorites(JSON.parse(localStorage.getItem("sg-favorites") || "[]").map(String)); } catch { setFavorites([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("novera-cart", JSON.stringify(items)); }, [items, ready]);
  useEffect(() => { if (ready) localStorage.setItem("sg-favorites", JSON.stringify(favorites)); }, [favorites, ready]);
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
    setToast({ id: Date.now(), name: product.name, type: "cart" });
  };
  const toggleFavorite = product => {
    const id = String(product.id);
    const exists = favorites.includes(id);
    setFavorites(old => exists ? old.filter(item => item !== id) : [...old, id]);
    setToast({ id: Date.now(), name: product.name, type: exists ? "favorite-remove" : "favorite-add" });
  };
  const isFavorite = product => favorites.includes(String(product.id));
  const remove = key => setItems(old => old.filter(item => item.key !== key));
  const change = (key, quantity) => setItems(old => old.map(item => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const value = useMemo(() => ({ items, add, remove, change, count, subtotal, favorites, toggleFavorite, isFavorite }), [items, count, subtotal, favorites]);

  return <CartContext.Provider value={value}>
    {children}
    {toast && <div className="sg-cart-toast" role="status" aria-live="polite">
      <span className="sg-cart-toast-check" aria-hidden="true">✓</span>
      <span className="sg-cart-toast-copy"><strong>{toast.type === "favorite-add" ? "Ajouté aux favoris" : toast.type === "favorite-remove" ? "Retiré des favoris" : "Ajouté au panier"}</strong><small>{toast.name}</small></span>
      {toast.type === "cart" ? <Link href="/panier" onClick={() => setToast(null)}>Voir le panier</Link> : <Link href="/boutique" onClick={() => setToast(null)}>Continuer</Link>}
      <button type="button" aria-label="Fermer la notification" onClick={() => setToast(null)}>×</button>
    </div>}
  </CartContext.Provider>;
}
