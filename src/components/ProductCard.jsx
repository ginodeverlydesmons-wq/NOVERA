"use client";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useCart } from "./CartProvider";
export default function ProductCard({ product }) {
  const { add } = useCart();
  return <article className="product-card sg-product-card">
    <Link href={"/produit/?slug=" + encodeURIComponent(product.slug)} className="sg-product-card-link">
      <div className="card-image sg-card-image">
        <img src={product.image || product.image_url} alt={product.name} loading="lazy"/>
        <span className="sg-card-brand">SG · SILVER GENERATION</span>
        <span className="sg-card-gallery">{product.gallery?.length || 1} VISUELS</span>
        <span className="sg-card-open"><ArrowUpRight size={19}/></span>
      </div>
      <div className="sg-card-copy"><div><p className="eyebrow">{product.category} · {product.color}</p><h3>{product.name}</h3><p className="sg-card-description">{product.description}</p></div><strong>{Number(product.price).toFixed(2).replace(".",",")} €</strong></div>
    </Link>
    <button onClick={() => add(product, (product.sizes || []).includes("M") ? "M" : (product.sizes || ["Unique"])[0])} className="sg-card-add"><span>AJOUTER AU PANIER</span><Plus size={15}/></button>
  </article>;
}
