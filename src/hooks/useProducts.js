"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { products as demoProducts } from "../data/products";

export function useProducts() {
  const [products, setProducts] = useState(demoProducts);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.from("products").select("*").eq("published", true).order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && Array.isArray(data) && data.length > 0) {
          setProducts(data.map((p) => {
            const fallback = demoProducts.find((item) => item.slug === p.slug);
            return {
              ...p,
              image: fallback?.image || p.image_url,
              gallery: fallback?.gallery || [p.image_url].filter(Boolean),
              details: fallback?.details || [],
              sizes: p.sizes || [],
              price: Number(p.price),
            };
          }));
        } else {
          setProducts(demoProducts);
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { products, loading };
}
