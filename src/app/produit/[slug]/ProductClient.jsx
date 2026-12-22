"use client";
import { useState } from "react";
import { useProducts } from "../../../hooks/useProducts";
import { useCart } from "../../../components/CartProvider";

export default function ProductClient({ slug }) {
  const { products, loading } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const [size, setSize] = useState("M");
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  if (loading && !product) return <div className="container py-16">Chargement du produit…</div>;
  if (!product) return <div className="container py-16"><h1 className="section-title">Produit introuvable</h1></div>;

  const sizes = product.sizes?.length ? product.sizes : ["Unique"];
  const selectedSize = sizes.includes(size) ? size : sizes[0];
  const gallery = product.gallery?.length ? product.gallery : [product.image || product.image_url].filter(Boolean);

  return (
    <div className="container product-detail grid md:grid-cols-2 gap-10 md:gap-12">
      <div>
        <div className="relative overflow-hidden bg-[#111]">
          <img src={gallery[selectedImage] || product.image || product.image_url} alt={product.name + " — visuel " + (selectedImage + 1)} className="w-full aspect-[4/5] max-h-[720px] object-cover" />
          <span className="absolute top-4 left-4 bg-black/80 text-[#d7bd8a] border border-[#b18a4d]/60 px-3 py-2 text-[9px] uppercase tracking-widest">SG · SILVER GENERATION</span>
        </div>
        {gallery.length > 1 && <div className="grid grid-cols-3 gap-3 mt-3">{gallery.map((src, index) => <button key={src} type="button" onClick={() => setSelectedImage(index)} aria-label={"Voir le visuel " + (index + 1)} className={"overflow-hidden border-2 " + (selectedImage === index ? "border-[#b18a4d]" : "border-transparent")}><img src={src} alt={product.name + " — miniature " + (index + 1)} className="w-full aspect-square object-cover"/></button>)}</div>}
        <p className="text-[10px] text-muted mt-3">Visuels d'ambiance et d'inspiration. Ils ne constituent pas une preuve des caractéristiques exactes du produit SG.</p>
      </div>
      <div className="py-2 md:py-8">
        <p className="eyebrow text-muted">{product.category} / SG</p>
        <h1 className="section-title mt-5">{product.name}</h1>
        <p className="text-lg mt-5">{Number(product.price).toFixed(2).replace(".", ",")} €</p>
        <p className="text-sm text-muted leading-7 mt-7">{product.description}</p>
        {product.details?.length > 0 && <div className="border-t border-line mt-7 pt-6"><h2 className="eyebrow mb-4">DÉTAILS & STYLE</h2><ul className="space-y-3">{product.details.map((item, index) => <li key={index} className="text-sm text-muted flex gap-3"><span className="text-[#b18a4d]">—</span><span>{item}</span></li>)}</ul></div>}
        {sizes.length > 1 || sizes[0] !== "Unique" ? <>
          <p className="eyebrow mt-10 mb-4">Variante — {selectedSize}</p>
          <div className="flex gap-2 flex-wrap">{sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={"min-w-12 h-12 px-3 border text-xs " + (selectedSize === s ? "bg-ink text-white border-ink" : "border-line")}>{s}</button>)}</div>
        </> : <p className="eyebrow mt-8">Modèle unique</p>}
        <button className="btn w-full mt-8" onClick={() => { add(product, selectedSize); setAdded(true); }}>
          {added ? "Ajouté au panier" : "Ajouter au panier"}
        </button>
        <div className="border-t border-line mt-10 pt-6 text-xs text-muted leading-6">
          Livraison offerte dès 60 € d'achat.<br />
          Informations de livraison et de retour à confirmer avant ouverture des ventes.
        </div>
      </div>
    </div>
  );
}
