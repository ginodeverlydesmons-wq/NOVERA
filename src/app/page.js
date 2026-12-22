"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

const categories = [
  { name: "Montres", label: "01 / HAUTE HORLOGERIE", image: "https://images.unsplash.com/photo-1781942213994-10c1af0dbd49?auto=format&fit=crop&w=1400&q=85", note: "L’art du mécanisme" },
  { name: "Parfums", label: "02 / SIGNATURES OLFACTIVES", image: "https://images.unsplash.com/photo-1774682060959-efe13b7a12b9?auto=format&fit=crop&w=1400&q=85", note: "L’empreinte invisible" },
  { name: "Détails SG", label: "03 / L’EXIGENCE DU DÉTAIL", image: "https://images.unsplash.com/photo-1793247804636-4f57bdb02abe?auto=format&fit=crop&w=1400&q=85", note: "La signature de la maison" }
];

export default function Home() {
  const { products } = useProducts();
  return (
    <>
      <section className="shop-hero sg-home-hero">
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="shop-season">SILVER GENERATION · MAISON DEPUIS 2026</span>
            <div className="sg-hero-monogram" aria-label="SG">SG</div>
            <h1>L’ART DU TEMPS.<br/><span>L’ART DU DÉTAIL.</span></h1>
            <p>Des montres au caractère affirmé, des mécanismes qui se dévoilent et des signatures olfactives. Découvrez l’univers Silver Generation.</p>
            <div className="shop-hero-actions"><Link href="/boutique" className="shop-primary-btn">DÉCOUVRIR LA COLLECTION <ArrowUpRight size={16}/></Link><span>HORLOGERIE · FRAGRANCES</span></div>
            <div className="sg-hero-edition"><span>COLLECTION</span><b>01 — SIGNATURE</b><span>LE TEMPS, EN SIGNATURE.</span></div>
          </div>
          <div className="shop-hero-photo sg-hero-image">
            <img src="https://images.unsplash.com/photo-1781942213994-10c1af0dbd49?auto=format&fit=crop&w=1600&q=85" alt="Détail d’une montre squelette dorée" />
            <div className="sg-image-corner"><b>SG</b><span>SILVER GENERATION</span></div>
            <div className="hero-photo-tag"><b>SG / 001</b><span>THE ART OF TIME</span></div>
          </div>
        </div>
      </section>

      <div className="shop-benefits"><div className="container benefits-inner"><span><Truck size={17}/> LIVRAISON OFFERTE DÈS 60 €</span><span><RotateCcw size={17}/> RETOURS SOUS 14 JOURS*</span><span><ShieldCheck size={17}/> PAIEMENT SÉCURISÉ À VENIR</span></div></div>

      <section className="container shop-section sg-collections">
        <div className="shop-section-head"><div><span className="shop-overline">L’UNIVERS SILVER GENERATION</span><h2>UNE SIGNATURE.<br/><em>PLUSIEURS EXPRESSIONS.</em></h2></div><Link href="/boutique" className="shop-text-link">EXPLORER LA MAISON <ArrowRight size={15}/></Link></div>
        <div className="category-grid lifestyle-category-grid">{categories.map((category)=><Link href="/boutique" className="category-tile sg-category-tile" key={category.name}><img src={category.image} alt={category.name}/><div className="sg-image-corner"><b>SG</b><span>SILVER GENERATION</span></div><span className="category-label">{category.label}</span><div><h3>{category.name}</h3><span className="category-arrow"><ArrowUpRight size={19}/></span></div><p>{category.note}</p></Link>)}</div>
      </section>

      <section className="shop-featured sg-featured" id="selection">
        <div className="container shop-section">
          <div className="shop-section-head"><div><span className="shop-overline">LA SÉLECTION DE LA MAISON</span><h2>LES PIÈCES<br/><em>SIGNATURES.</em></h2></div><Link href="/boutique" className="shop-text-link">TOUTE LA COLLECTION <ArrowRight size={15}/></Link></div>
          <div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="shop-dark-promo sg-manifesto"><div className="container dark-promo-inner"><span className="shop-overline">L’ESPRIT SG · 001</span><div className="sg-manifesto-mark">SG</div><h2>LE MÉCANISME<br/><i>AU PREMIER PLAN.</i></h2><p>Un cadran ouvert. Des rouages révélés. Des matières choisies pour leur présence. Chez SG, le détail n’est jamais secondaire.</p><Link href="/boutique" className="shop-light-btn">EXPLORER LES MONTRES <ArrowUpRight size={16}/></Link><span className="promo-index">SILVER GENERATION — THE ART OF TIME</span></div></section>

      <section className="container shop-newsletter sg-newsletter"><div><span className="shop-overline">LE CERCLE SG</span><h2>LES PROCHAINES ÉDITIONS,<br/><em>EN AVANT-PREMIÈRE.</em></h2><p>Suivez les nouvelles collections et les créations de la maison.</p></div><form onSubmit={event=>event.preventDefault()}><label htmlFor="newsletter-email">VOTRE ADRESSE E-MAIL</label><div><input id="newsletter-email" type="email" placeholder="nom@exemple.fr" required/><button type="submit" aria-label="S'inscrire"><ArrowUpRight/></button></div><small>Formulaire de démonstration : l'inscription n'est pas encore connectée.</small></form></section>
    </>
  );
}
