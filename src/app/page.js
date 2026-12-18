"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const categories = [
  { name: "Hoodies & sweats", label: "01 / LES HAUTS", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", href: "/boutique" },
  { name: "T-shirts", label: "02 / LES ESSENTIELS", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", href: "/boutique" },
  { name: "Pantalons", label: "03 / LES BAS", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85", href: "/boutique" }
];

export default function Home() {
  return (
    <>
      <section className="shop-hero">
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="shop-season">NOUVELLE SAISON / DROP 001</span>
            <h1>LE STREETWEAR<br/><span>À VOTRE RYTHME.</span></h1>
            <p>Des essentiels aux coupes décontractées. Composez votre uniforme, affirmez votre style.</p>
            <div className="shop-hero-actions"><Link href="/boutique" className="shop-primary-btn">ACHETER LA COLLECTION <ArrowUpRight size={16}/></Link><span>20 — 80 € <i>·</i> SÉLECTION NOVERA</span></div>
          </div>
          <div className="shop-hero-photo">
            <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1500&q=90" alt="Collection streetwear NOVERA"/>
            <div className="hero-photo-tag"><b>NOVERA / 001</b><span>EVERYDAY STREET UNIFORM</span></div>
            <div className="hero-photo-note">NOUVEAU<br/>DROP</div>
          </div>
        </div>
      </section>

      <div className="shop-benefits"><div className="container benefits-inner"><span><Truck size={17}/> LIVRAISON OFFERTE DÈS 60 €</span><span><RotateCcw size={17}/> RETOURS SOUS 14 JOURS*</span><span><ShieldCheck size={17}/> PAIEMENT SÉCURISÉ À VENIR</span></div></div>

      <section className="container shop-section">
        <div className="shop-section-head"><div><span className="shop-overline">TROUVEZ VOTRE STYLE</span><h2>SHOP PAR<br/><em>CATÉGORIE.</em></h2></div><Link href="/boutique" className="shop-text-link">TOUTE LA BOUTIQUE <ArrowRight size={15}/></Link></div>
        <div className="category-grid">{categories.map((category,index)=><Link href={category.href} className="category-tile" key={category.name}><img src={category.image} alt={category.name}/><span className="category-label">{category.label}</span><div><h3>{category.name}</h3><span className="category-arrow"><ArrowUpRight size={19}/></span></div></Link>)}</div>
      </section>

      <section className="shop-featured">
        <div className="container shop-section">
          <div className="shop-section-head"><div><span className="shop-overline">LES INCONTOURNABLES</span><h2>LES PLUS<br/><em>REPÉRÉS.</em></h2></div><Link href="/boutique" className="shop-text-link">VOIR LES 8 ARTICLES <ArrowRight size={15}/></Link></div>
          <div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="shop-dark-promo"><div className="container dark-promo-inner"><span className="shop-overline">NOVERA / NOTRE VISION</span><h2>MOINS DE BRUIT.<br/><i>PLUS DE STYLE.</i></h2><p>Un vestiaire simple, des volumes confortables et des pièces faciles à associer.</p><Link href="/boutique" className="shop-light-btn">DÉCOUVRIR NOVERA <ArrowUpRight size={16}/></Link><span className="promo-index">NVR — EST. 2026</span></div></section>

      <section className="container shop-newsletter"><div><span className="shop-overline">RESTEZ DANS LE MOUVEMENT</span><h2>LES NOUVEAUTÉS,<br/><em>EN PREMIER.</em></h2><p>Recevez les actualités et les prochaines collections NOVERA.</p></div><form onSubmit={event=>event.preventDefault()}><label htmlFor="newsletter-email">VOTRE ADRESSE E-MAIL</label><div><input id="newsletter-email" type="email" placeholder="nom@exemple.fr" required/><button type="submit" aria-label="S'inscrire"><ArrowUpRight/></button></div><small>Formulaire de démonstration : l'inscription n'est pas encore connectée.</small></form></section>
    </>
  );
}
