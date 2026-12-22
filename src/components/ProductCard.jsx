"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
export default function ProductCard({ product }) {
  const { add } = useCart();
  return <article className="product-card group">
    <Link href={"/produit/?slug=" + encodeURIComponent(product.slug)} className="block">
      <div className="card-image relative overflow-hidden">
        <img src={product.image || product.image_url} alt={product.name} loading="lazy"/>
        <span className="absolute top-3 left-3 bg-black/80 text-[#d7bd8a] border border-[#b18a4d]/60 px-3 py-2 text-[9px] uppercase tracking-widest">SG · SILVER GENERATION</span>
        <span className="absolute bottom-3 right-3 bg-black/75 text-white px-2 py-1 text-[9px] tracking-widest">{product.gallery?.length || 1} VISUELS</span>
      </div>
      <div className="pt-4 flex justify-between gap-3"><div><h3 className="font-semibold text-sm">{product.name}</h3><p className="text-xs text-muted mt-1">{product.category} · {product.color}</p><p className="text-xs text-muted mt-2 line-clamp-2">{product.description}</p></div><p className="text-sm font-semibold whitespace-nowrap">{Number(product.price).toFixed(2).replace(".", ",")} €</p></div>
    </Link>
    <button onClick={() => add(product, (product.sizes || []).includes("M") ? "M" : (product.sizes || ["Unique"])[0])} className="mt-3 w-full border border-ink py-3 text-[9px] uppercase tracking-[.16em] font-bold hover:bg-ink hover:text-white transition">Ajouter au panier</button>
  </article>;
}
