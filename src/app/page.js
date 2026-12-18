"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <section className="hero-shell">
        <div className="container hero-grid">
          <div className="hero-copy fade-up">
            <p className="eyebrow hero-kicker"><span className="kicker-line" /> Nouvelle collection — 01 / 26</p>
            <h1 className="hero-title">L'ALLURE<br />EN <span>MOUVEMENT.</span></h1>
            <p className="hero-description">Des essentiels streetwear. Des coupes libres. Une identité qui ne suit personne.</p>
            <div className="hero-actions">
              <Link href="/boutique" className="btn">Explorer la collection <ArrowUpRight size={15}/></Link>
              <a href="#selection" className="text-link">Découvrir NOVERA <ArrowDownRight size={15}/></a>
            </div>
            <div className="hero-index"><span>01</span><span className="index-rule"/><span>04</span><span className="index-caption">L'ÉDITION ESSENTIELLE</span></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1400&q=90" alt="Look streetwear contemporain" />
            <div className="hero-image-label"><span>NVR / STUDIO</span><span>COLLECTION 001</span></div>
            <div className="hero-stamp">N°<br/>001</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>CONÇU POUR LE QUOTIDIEN</span><span>PARIS — FRANCE</span><span>STYLE SANS FRONTIÈRES ↘</span></div>
      </section>

      <section className="ticker" aria-label="Univers NOVERA">
        <div className="ticker-track"><span>MOVE DIFFERENT</span><i>✳</i><span>OWN YOUR SPACE</span><i>✳</i><span>EVERYDAY UNIFORM</span><i>✳</i><span>MOVE DIFFERENT</span><i>✳</i><span>OWN YOUR SPACE</span></div>
      </section>

      <section id="selection" className="container section-block">
        <div className="section-heading">
          <div><p className="eyebrow muted-kicker">01 — LA SÉLECTION</p><h2 className="section-title">Les pièces<br/><span>essentielles.</span></h2></div>
          <div className="heading-side"><p>Une sélection de silhouettes pensées pour composer votre propre uniforme.</p><Link href="/boutique" className="text-link">Tout découvrir <MoveRight size={15}/></Link></div>
        </div>
        <div className="product-grid">{products.slice(0,4).map((product,index)=><div className="product-reveal" key={product.id}><ProductCard product={product}/><span className="product-number">0{index+1} / NVR</span></div>)}</div>
      </section>

      <section className="manifesto">
        <div className="container manifesto-grid">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=90" alt="Silhouette mode urbaine" /><span>STREET CULTURE / 001</span></div>
          <div className="manifesto-copy"><p className="eyebrow">02 — NOTRE ÉTAT D'ESPRIT</p><h2>Pas besoin<br/>d'en faire <em>trop.</em></h2><p>NOVERA imagine un vestiaire urbain aux lignes nettes et aux volumes confortables. Des pièces faciles à associer, faites pour suivre votre rythme et laisser votre style parler.</p><Link href="/boutique" className="btn btn-inverted">Trouver votre essentiel <ArrowUpRight size={15}/></Link><div className="manifesto-foot"><span>LESS NOISE.</span><span>MORE YOU.</span></div></div>
        </div>
      </section>

      <section className="container values-section">
        <div className="values-intro"><p className="eyebrow muted-kicker">03 — L'EXPÉRIENCE NOVERA</p><h2 className="section-title">Le style,<br/>sans détour.</h2></div>
        <div className="value-list"><div><span>01</span><h3>Des essentiels faciles à porter</h3><p>Des pièces polyvalentes pour construire votre vestiaire.</p></div><div><span>02</span><h3>Une sélection pensée avec soin</h3><p>Des formes et des couleurs qui traversent les tendances.</p></div><div><span>03</span><h3>Une expérience simple</h3><p>Une boutique claire, intuitive et agréable sur mobile.</p></div></div>
      </section>

      <section className="newsletter">
        <div className="container newsletter-inner"><p className="eyebrow">NVR — THE INNER CIRCLE</p><h2>Entrez dans<br/><span>le mouvement.</span></h2><p>Recevez les nouvelles collections et les actualités NOVERA.</p><form className="newsletter-form" onSubmit={e=>e.preventDefault()}><label className="sr-only" htmlFor="newsletter">Votre adresse e-mail</label><input id="newsletter" type="email" required placeholder="Votre adresse e-mail"/><button type="submit" aria-label="S'inscrire à la newsletter"><ArrowUpRight/></button></form><small>Inscription de démonstration — aucun e-mail n'est envoyé pour le moment.</small></div>
      </section>
    </>
  );
}
