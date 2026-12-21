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
        // Keep the SG catalogue visible until real products have been published from the admin area.
        if (!error && Array.isArray(data) && data.length > 0) {
          setProducts(data.map((p) => ({
            ...p,
            image: p.image_url,
            sizes: p.sizes || [],
            price: Number(p.price),
          })));
        } else {
          setProducts(demoProducts);
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { products, loading };
}
