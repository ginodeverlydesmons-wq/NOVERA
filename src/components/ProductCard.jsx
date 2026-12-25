"use client";
import Link from "next/link";
import { ArrowUpRight, Plus, Heart } from "lucide-react";
import { useCart } from "./CartProvider";
import ShareButton from "./ShareButton";
export default function ProductCard({product}) {
 const {add,toggleFavorite,isFavorite}=useCart();
 const favorite=isFavorite(product);
 const href = "/produit/" + encodeURIComponent(product.slug);
 return <article className="product-card sg-product-card">
  <div className="card-image sg-card-image">
   <Link href={href} className="sg-card-image-link" aria-label={"Découvrir "+product.name}>
    <img src={product.image||product.image_url} alt={product.name} loading="lazy"/>
    <span className="sg-card-brand">SILVER GENERATION</span><span className="sg-card-open"><ArrowUpRight size={19}/></span>
   </Link>
   <button type="button" className={"sg-card-favorite"+(favorite?" is-active":"")} aria-label={favorite?"Retirer des favoris":"Ajouter aux favoris"} aria-pressed={favorite} onClick={()=>toggleFavorite(product)}><Heart size={17} fill={favorite?"currentColor":"none"}/></button>
  </div>
  <Link href={href} className="sg-product-card-link"><div className="sg-card-copy"><div><p className="eyebrow">{product.category} {product.color?"· "+product.color:""}</p><h3>{product.name}</h3></div><strong>{Number(product.price).toFixed(2).replace(".",",")} €</strong></div><p className="sg-card-description">{product.description}</p></Link>
  <div className="sg-card-actions"><button onClick={()=>add(product,(product.sizes||[]).includes("M")?"M":(product.sizes||["Unique"])[0])} className="sg-card-add"><span>Ajouter au panier</span><Plus size={15}/></button><ShareButton product={product} compact/></div>
 </article>;
}
