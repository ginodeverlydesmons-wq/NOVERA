"use client";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useCart } from "./CartProvider";
export default function ProductCard({product}) {
 const {add}=useCart();
 return <article className="product-card sg-product-card"><Link href={"/produit/"+encodeURIComponent(product.slug)} className="sg-product-card-link"><div className="card-image sg-card-image"><img src={product.image||product.image_url} alt={product.name} loading="lazy"/><span className="sg-card-brand">SILVER GENERATION</span><span className="sg-card-open"><ArrowUpRight size={19}/></span></div><div className="sg-card-copy"><div><p className="eyebrow">{product.category} {product.color?"· "+product.color:""}</p><h3>{product.name}</h3></div><strong>{Number(product.price).toFixed(2).replace(".",",")} €</strong></div><p className="sg-card-description">{product.description}</p></Link><button onClick={()=>add(product,(product.sizes||[]).includes("M")?"M":(product.sizes||["Unique"])[0])} className="sg-card-add"><span>Ajouter au panier</span><Plus size={15}/></button></article>;
}
