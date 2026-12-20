"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

const categories = [{"name":"Mode","label":"01 / VÊTEMENTS","image":"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"},{"name":"Parfums","label":"02 / BEAUTÉ","image":"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"},{"name":"Montres","label":"03 / ACCESSOIRES","image":"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},{"name":"Accessoires","label":"04 / DÉTAILS","image":"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"}];

export default function Home() {
  const { products } = useProducts();
  return (
    <>
      <section className="shop-hero">
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="shop-season">L’UNIVERS NOVERA / SÉLECTION 001</span>
            <h1>LE STYLE<br/><span>AU QUOTIDIEN.</span></h1>
            <p>Mode, parfums, montres et accessoires : découvrez une sélection pensée pour accompagner votre quotidien.</p>
            <div className="shop-hero-actions"><Link href="/boutique" className="shop-primary-btn">ACHETER LA COLLECTION <ArrowUpRight size={16}/></Link><span>MODE · BEAUTÉ · ACCESSOIRES</span></div>
          </div>
          <div className="shop-hero-photo">
            <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1500&q=90" alt="Sélection lifestyle NOVERA"/>
            <div className="hero-photo-tag"><b>NOVERA / 001</b><span>STYLE · BEAUTÉ · ACCESSOIRES</span></div>
            <div className="hero-photo-note">NOUVEAU<br/>DROP</div>
          </div>
        </div>
      </section>

      <div className="shop-benefits"><div className="container benefits-inner"><span><Truck size={17}/> LIVRAISON OFFERTE DÈS 60 €</span><span><RotateCcw size={17}/> RETOURS SOUS 14 JOURS*</span><span><ShieldCheck size={17}/> PAIEMENT SÉCURISÉ À VENIR</span></div></div>

      <section className="container shop-section">
        <div className="shop-section-head"><div><span className="shop-overline">EXPLOREZ NOS UNIVERS</span><h2>NOS UNIVERS<br/><em>À DÉCOUVRIR.</em></h2></div><Link href="/boutique" className="shop-text-link">TOUTE LA BOUTIQUE <ArrowRight size={15}/></Link></div>
        <div className="category-grid lifestyle-category-grid">{categories.map((category)=><Link href="/boutique" className="category-tile" key={category.name}><img src={category.image} alt={category.name}/><span className="category-label">{category.label}</span><div><h3>{category.name}</h3><span className="category-arrow"><ArrowUpRight size={19}/></span></div></Link>)}</div>
      </section>

      <section className="shop-featured">
        <div className="container shop-section">
          <div className="shop-section-head"><div><span className="shop-overline">LA SÉLECTION DU MOMENT</span><h2>À LA UNE<br/><em>CHEZ NOVERA.</em></h2></div><Link href="/boutique" className="shop-text-link">VOIR LES 8 ARTICLES <ArrowRight size={15}/></Link></div>
          <div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="shop-dark-promo"><div className="container dark-promo-inner"><span className="shop-overline">NOVERA / NOTRE VISION</span><h2>BIEN PLUS<br/><i>QU’UNE BOUTIQUE.</i></h2><p>Un univers qui réunit style, soin et accessoires, avec de nouvelles catégories au fil du temps.</p><Link href="/boutique" className="shop-light-btn">DÉCOUVRIR NOVERA <ArrowUpRight size={16}/></Link><span className="promo-index">NVR — EST. 2026</span></div></section>

      <section className="container shop-newsletter"><div><span className="shop-overline">SUIVEZ L’UNIVERS NOVERA</span><h2>LES NOUVEAUTÉS,<br/><em>EN PREMIER.</em></h2><p>Recevez les nouveautés, les sélections et les prochains lancements NOVERA.</p></div><form onSubmit={event=>event.preventDefault()}><label htmlFor="newsletter-email">VOTRE ADRESSE E-MAIL</label><div><input id="newsletter-email" type="email" placeholder="nom@exemple.fr" required/><button type="submit" aria-label="S'inscrire"><ArrowUpRight/></button></div><small>Formulaire de démonstration : l'inscription n'est pas encore connectée.</small></form></section>
    </>
  );
}
