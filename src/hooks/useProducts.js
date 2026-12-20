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
        if (!error && data) setProducts(data.map((p) => ({
          ...p,
          image: p.image_url,
          sizes: p.sizes || [],
          price: Number(p.price),
        })));
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { products, loading };
}
