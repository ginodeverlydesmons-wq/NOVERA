"use client";
import { useState } from "react";
import { useProducts } from "../../../hooks/useProducts";
import { useCart } from "../../../components/CartProvider";

export default function ProductClient({ slug }) {
  const { products, loading } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  if (loading && !product) return <div className="container py-16">Chargement du produit…</div>;
  if (!product) return <div className="container py-16"><h1 className="section-title">Produit introuvable</h1></div>;

  const sizes = product.sizes?.length ? product.sizes : ["Unique"];
  const selectedSize = sizes.includes(size) ? size : sizes[0];

  return (
    <div className="container product-detail grid md:grid-cols-2 gap-12">
      <div className="bg-[#e9e9e6]">
        <img src={product.image || product.image_url} alt={product.name} className="w-full h-full max-h-[720px] object-cover" />
      </div>
      <div className="py-5 md:py-12">
        <p className="eyebrow text-muted">{product.category} / NOVERA</p>
        <h1 className="section-title mt-5">{product.name}</h1>
        <p className="text-lg mt-5">{Number(product.price).toFixed(2).replace(".", ",")} €</p>
        <p className="text-sm text-muted leading-7 mt-8">{product.description}</p>
        {sizes.length > 1 || sizes[0] !== "Unique" ? <>
          <p className="eyebrow mt-10 mb-4">Variante — {selectedSize}</p>
          <div className="flex gap-2 flex-wrap">{sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={"min-w-12 h-12 px-3 border text-xs " + (selectedSize === s ? "bg-ink text-white border-ink" : "border-line")}>{s}</button>)}</div>
        </> : <p className="eyebrow mt-10">Modèle unique</p>}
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
