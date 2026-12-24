"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import WatchClock from "../components/WatchClock";
import { useProducts } from "../hooks/useProducts";

const categories = [
  { name: "Montres", label: "01 — HORLOGERIE", image: "https://images.unsplash.com/photo-1781942213994-10c1af0dbd49?auto=format&fit=crop&w=1400&q=85", note: "Le temps, avec caractère." },
  { name: "Parfums", label: "02 — FRAGRANCES", image: "https://images.unsplash.com/photo-1774682060959-efe13b7a12b9?auto=format&fit=crop&w=1400&q=85", note: "Une présence qui demeure." }
];

export default function Home() {
  const { products } = useProducts();
  return <>
    <section className="sg-luxe-hero">
      <div className="container sg-luxe-hero-grid">
        <div className="sg-luxe-hero-copy">
          <p className="sg-kicker"><span/> SILVER GENERATION · MAISON DEPUIS 2026</p>
          <p className="sg-hero-index">COLLECTION 01 <i/> L'ART DE VIVRE LE DÉTAIL</p>
          <h1>L’élégance<br/>dans <em>chaque détail.</em></h1>
          <p className="sg-hero-description">Des montres de caractère et des signatures olfactives, imaginées autour d’une même idée : l’élégance n’a pas besoin d’en faire trop.</p>
          <div className="sg-hero-actions"><Link href="/boutique" className="sg-button">Découvrir la collection <ArrowUpRight size={16}/></Link><Link href="/#maison" className="sg-quiet-link">Découvrir la maison <ArrowRight size={15}/></Link></div>
          <div className="sg-hero-foot"><span>01 / 02</span><span>HORLOGERIE — FRAGRANCES</span><span>FRANCE</span></div>
        </div>
        <div className="sg-luxe-hero-visual">
          <img src="https://images.unsplash.com/photo-1781942213994-10c1af0dbd49?auto=format&fit=crop&w=1800&q=90" alt="Montre de caractère, détail du cadran"/>
          <div className="sg-tech-overlay" aria-hidden="true"><span className="sg-tech-cross sg-tech-cross-a">+</span><span className="sg-tech-cross sg-tech-cross-b">+</span><span className="sg-tech-readout">SG / ATELIER 01<br/>PRECISION • FORM • DETAIL</span><span className="sg-tech-ring"><i/><b>SG</b></span><span className="sg-tech-scale">01 — 12 — 24 — 36 — 48</span></div>
          <div className="sg-hero-photo-note"><span>LA MAISON SG</span><b>Le sens du détail.</b></div>
          <span className="sg-hero-side-note">SILVER GENERATION · 2026</span>
        </div>
      </div>
    </section>

    <div className="sg-tech-spec-rail"><div className="container"><div><small>MAISON / REF.</small><b>SG—001</b><span>IDENTITÉ VISUELLE</span></div><div><small>UNIVERS</small><b>HORLOGERIE</b><span>FRAGRANCES</span></div><div><small>ÉDITION</small><b>2026</b><span>COLLECTION FONDATRICE</span></div><div><small>ORIGINE</small><b>FRANCE</b><span>UNIVERS SG</span></div></div></div>
    <div className="sg-service-strip"><div className="container"><span><Truck size={16}/> LIVRAISON OFFERTE DÈS 60 €</span><i/><span><RotateCcw size={16}/> RETOURS SOUS 14 JOURS*</span><i/><span><ShieldCheck size={16}/> EXPÉRIENCE SG</span></div></div>

    <section className="container sg-category-section">
      <div className="sg-section-intro"><div><p className="sg-kicker"><span/> L’UNIVERS SG</p><h2>Deux univers.<br/><em>Une même signature.</em></h2></div><p>Des objets choisis pour leur allure, leur présence et les détails qui les rendent singuliers.</p></div>
      <div className="sg-category-grid">{categories.map((category,index)=><Link href="/boutique" className="sg-category-card" key={category.name}><div className="sg-category-image"><img src={category.image} alt={category.name}/>{category.name === "Montres" && <WatchClock/>}<span>0{index+1}</span><b><ArrowUpRight size={20}/></b></div><div className="sg-category-meta"><span>{category.label}</span><span>{category.note}</span></div><h3>{category.name}</h3></Link>)}</div>
    </section>

    <section className="sg-selection-section" id="selection"><div className="container"><div className="sg-section-intro"><div><p className="sg-kicker"><span/> LA SÉLECTION DE LA MAISON</p><h2>Les pièces <em>à découvrir.</em></h2></div><Link href="/boutique" className="sg-quiet-link">Voir toute la collection <ArrowRight size={15}/></Link></div><div className="product-grid sg-luxe-product-grid">{products.slice(0,4).map(product=><ProductCard key={product.id} product={product}/>)}</div></div></section>

    <section className="sg-maison-section" id="maison"><div className="container sg-maison-grid"><div className="sg-maison-image"><img src="https://images.unsplash.com/photo-1793247804636-4f57bdb02abe?auto=format&fit=crop&w=1400&q=85" alt="Détail d'un mécanisme horloger"/><span>SG — L’EXIGENCE DU DÉTAIL</span></div><div className="sg-maison-copy"><p className="sg-kicker"><span/> NOTRE PHILOSOPHIE</p><p className="sg-maison-number">SG</p><h2>Le beau se cache<br/>dans <em>le détail.</em></h2><p>Silver Generation explore une élégance contemporaine, sobre et expressive. Une montre, un parfum, un objet : chaque pièce doit avoir sa propre présence et trouver naturellement sa place dans votre quotidien.</p><Link href="/boutique" className="sg-button sg-button-outline">Entrer dans l’univers SG <ArrowUpRight size={16}/></Link></div></div></section>

    <section className="container sg-newsletter"><div><p className="sg-kicker"><span/> LE CERCLE SG</p><h2>Une note de <em>raffinement.</em></h2><p>Suivez les nouvelles collections et les actualités de la maison.</p></div><form onSubmit={event=>event.preventDefault()}><label htmlFor="newsletter-email">VOTRE ADRESSE E-MAIL</label><div><input id="newsletter-email" type="email" placeholder="nom@exemple.fr" required/><button type="submit" aria-label="S'inscrire"><ArrowUpRight/></button></div><small>Formulaire de démonstration : l’inscription n’est pas encore connectée.</small></form></section>
  </>;
}
