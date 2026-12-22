"use client";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useProducts } from "../../hooks/useProducts";
import { useCart } from "../../components/CartProvider";
import ProductCard from "../../components/ProductCard";
export default function FavoritesPage(){
 const {products,loading}=useProducts();const {favorites}=useCart();
 const saved=products.filter(product=>favorites.includes(String(product.id)));
 return <div className="sg-favorites-page">
  <section className="sg-favorites-hero"><div className="container"><p className="sg-kicker"><span/> VOTRE SÉLECTION PERSONNELLE</p><h1>Vos <em>favoris.</em></h1><p>Les pièces que vous souhaitez retrouver, réunies au même endroit.</p><span className="sg-favorites-count">{String(saved.length).padStart(2,"0")} PIÈCE(S) ENREGISTRÉE(S)</span></div></section>
  <section className="container sg-favorites-content">
   {loading?<p className="sg-favorites-empty">Chargement de votre sélection…</p>:saved.length?<div className="sg-favorites-grid">{saved.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="sg-favorites-empty"><Heart size={30}/><h2>Votre sélection est encore vide.</h2><p>Ajoutez un cœur aux pièces qui attirent votre attention pour les retrouver ici.</p><Link href="/boutique" className="sg-button">Explorer la collection <ArrowRight size={15}/></Link></div>}
  </section>
 </div>;
}
