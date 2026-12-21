"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

const categories = [
  { name: "Montres", label: "01 / HAUTE HORLOGERIE", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=90" },
  { name: "Parfums", label: "02 / SIGNATURES OLFACTIVES", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=90" },
  { name: "Éditions SG", label: "03 / PIÈCES SIGNATURE", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1000&q=90" }
];

export default function Home() {
  const { products } = useProducts();
  return (
    <>
      <section className="shop-hero">
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="shop-season">SG — SWISS GENESIS / MAISON DEPUIS 2026</span>
            <h1>L’ART DU TEMPS.<br/><span>L’ART DU DÉTAIL.</span></h1>
            <p>Montres mécaniques au mouvement apparent, détails précieux et parfums de caractère. Entrez dans l’univers SG.</p>
            <div className="shop-hero-actions"><Link href="/boutique" className="shop-primary-btn">DÉCOUVRIR LA COLLECTION <ArrowUpRight size={16}/></Link><span>HORLOGERIE · PARFUMS</span></div>
          </div>
          <div className="shop-hero-photo">
            <img src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1500&q=90" alt="Montre de prestige SG, inspiration horlogère"/>
            <div className="hero-photo-tag"><b>SG / 001</b><span>SWISS GENESIS</span></div>
            <div className="hero-photo-note">THE ART<br/>OF TIME</div>
          </div>
        </div>
      </section>

      <div className="shop-benefits"><div className="container benefits-inner"><span><Truck size={17}/> LIVRAISON OFFERTE DÈS 60 €</span><span><RotateCcw size={17}/> RETOURS SOUS 14 JOURS*</span><span><ShieldCheck size={17}/> PAIEMENT SÉCURISÉ À VENIR</span></div></div>

      <section className="container shop-section">
        <div className="shop-section-head"><div><span className="shop-overline">L’UNIVERS SWISS GENESIS</span><h2>LE GOÛT DU<br/><em>DÉTAIL.</em></h2></div><Link href="/boutique" className="shop-text-link">TOUTE LA COLLECTION <ArrowRight size={15}/></Link></div>
        <div className="category-grid lifestyle-category-grid">{categories.map((category)=><Link href="/boutique" className="category-tile" key={category.name}><img src={category.image} alt={category.name}/><span className="category-label">{category.label}</span><div><h3>{category.name}</h3><span className="category-arrow"><ArrowUpRight size={19}/></span></div></Link>)}</div>
      </section>

      <section className="shop-featured" id="selection">
        <div className="container shop-section">
          <div className="shop-section-head"><div><span className="shop-overline">SÉLECTION SG</span><h2>LES PIÈCES<br/><em>À DÉCOUVRIR.</em></h2></div><Link href="/boutique" className="shop-text-link">VOIR TOUT <ArrowRight size={15}/></Link></div>
          <div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="shop-dark-promo"><div className="container dark-promo-inner"><span className="shop-overline">SG / SWISS GENESIS</span><h2>LE MÉCANISME<br/><i>AU PREMIER PLAN.</i></h2><p>Des cadrans ajourés, des rouages visibles et des finitions pensées pour attirer le regard.</p><Link href="/boutique" className="shop-light-btn">EXPLORER LES MONTRES <ArrowUpRight size={16}/></Link><span className="promo-index">SG — SWISS GENESIS</span></div></section>

      <section className="container shop-newsletter"><div><span className="shop-overline">ENTREZ DANS L’UNIVERS SG</span><h2>LES NOUVELLES ÉDITIONS,<br/><em>EN AVANT-PREMIÈRE.</em></h2><p>Découvrez les prochaines montres, fragrances et éditions limitées.</p></div><form onSubmit={event=>event.preventDefault()}><label htmlFor="newsletter-email">VOTRE ADRESSE E-MAIL</label><div><input id="newsletter-email" type="email" placeholder="nom@exemple.fr" required/><button type="submit" aria-label="S'inscrire"><ArrowUpRight/></button></div><small>Formulaire de démonstration : l'inscription n'est pas encore connectée.</small></form></section>
    </>
  );
}
