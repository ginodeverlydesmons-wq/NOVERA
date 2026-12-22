"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownUp, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../../components/ProductCard";

export default function Boutique() {
  const { products, loading } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => products
    .filter((p) => (category === "Toutes" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0), [products, query, category, sort]);

  return <div className="sg-boutique-page">
    <section className="sg-boutique-hero">
      <div className="container">
        <p className="eyebrow">SILVER GENERATION · COLLECTION 01</p>
        <p className="sg-boutique-mark">SG</p>
        <h1>La collection.<br/><em>Le sens du détail.</em></h1>
        <p className="sg-boutique-intro">Des pièces choisies pour leur caractère. Explorez l’univers horloger et les signatures olfactives de la maison.</p>
        <div className="sg-boutique-meta"><span>HORLOGERIE & FRAGRANCES</span><span>—</span><span>{loading ? "COLLECTION EN COURS" : String(filtered.length).padStart(2,"0") + " PIÈCES"}</span></div>
      </div>
    </section>
    <section className="container sg-catalogue">
      <div className="sg-catalogue-heading">
        <div><p className="eyebrow">EXPLORER</p><h2>Les pièces <em>SG.</em></h2></div>
        <p>Chaque création raconte une facette de la maison.</p>
      </div>
      <div className="sg-catalogue-tools">
        <label className="sg-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher une pièce…" aria-label="Rechercher un produit"/></label>
        <label className="sg-filter"><SlidersHorizontal size={15}/><select aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)}><option>Toutes</option><option>Montres</option><option>Parfums</option><option>Accessoires</option></select></label>
        <label className="sg-filter"><ArrowDownUp size={15}/><select aria-label="Trier les produits" value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">À la une</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option></select></label>
      </div>
      <div className="sg-results-line"><span>{loading ? "Mise à jour de la collection…" : filtered.length + " pièce(s) à découvrir"}</span><Link href="/">RETOUR À LA MAISON <ArrowRight size={13}/></Link></div>
      {filtered.length ? <div className="boutique-grid sg-boutique-grid">{filtered.map((p,index)=><div className="sg-catalogue-item" key={p.id}><span className="sg-catalogue-index">SG — {String(index+1).padStart(2,"0")}</span><ProductCard product={p}/></div>)}</div> : <div className="sg-empty-results"><p>Aucune pièce ne correspond à votre recherche.</p><button onClick={()=>{setQuery("");setCategory("Toutes");}}>Réinitialiser les filtres</button></div>}
    </section>
  </div>;
}
