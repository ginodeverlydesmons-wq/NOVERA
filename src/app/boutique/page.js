"use client";
import { useMemo, useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../../components/ProductCard";

export default function Boutique() {
  const { products, loading } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => products
    .filter((p) => (category === "Toutes" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0), [query, category, sort]);

  return (
    <div className="container boutique-page">
      <p className="eyebrow text-muted mb-4">SILVER GENERATION — LA BOUTIQUE</p>
      <h1 className="section-title text-5xl">La boutique.</h1>
      <p className="text-sm text-muted mt-4">Mode, beauté, montres et accessoires : découvrez notre sélection.</p>
      <div className="boutique-toolbar">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un produit..." aria-label="Rechercher un produit" />
        <select aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Toutes</option><option>Mode</option><option>Vêtements</option><option>Sweats</option><option>T-shirts</option><option>Pantalons</option><option>Parfums</option><option>Montres</option><option>Accessoires</option><option>Beauté</option>
        </select>
        <select aria-label="Trier les produits" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">À la une</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option>
        </select>
      </div>
      <p className="text-xs text-muted my-6">{loading ? "Mise à jour du catalogue…" : `${filtered.length} produit(s)`}</p>
      <div className="boutique-grid">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}
