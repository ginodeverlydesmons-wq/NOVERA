"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useProducts } from "../../../hooks/useProducts";
import { useCart } from "../../../components/CartProvider";
import WatchClock from "../../../components/WatchClock";

export default function ProductClient({ slug }) {
  const { products, loading } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const [size, setSize] = useState("M");
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  if (loading && !product) return <div className="container py-24">Chargement du produit…</div>;
  if (!product) return <div className="container py-24"><h1 className="section-title">Produit introuvable</h1></div>;

  const sizes = product.sizes?.length ? product.sizes : ["Unique"];
  const selectedSize = sizes.includes(size) ? size : sizes[0];
  const gallery = product.gallery?.length ? product.gallery : [product.image || product.image_url].filter(Boolean);

  return <div className="sg-product-page">
    <div className="container sg-product-breadcrumb"><Link href="/boutique"><ArrowLeft size={14}/> RETOUR À LA COLLECTION</Link><span>SG / {product.category?.toUpperCase()}</span></div>
    <div className="container product-detail sg-product-layout">
      <div className="sg-product-gallery">
        <div className="sg-product-main-image">
          <img src={gallery[selectedImage] || product.image || product.image_url} alt={product.name + " — visuel " + (selectedImage + 1)}/>
          {product.category === "Montres" && <WatchClock/>}<span className="sg-product-image-mark">SG · SILVER GENERATION</span>
          <span className="sg-product-image-count">{String(selectedImage+1).padStart(2,"0")} / {String(gallery.length).padStart(2,"0")}</span>
        </div>
        {gallery.length > 1 && <div className="sg-product-thumbnails">{gallery.map((src,index)=><button key={src} type="button" onClick={()=>setSelectedImage(index)} aria-label={"Voir le visuel "+(index+1)} className={selectedImage===index?"active":""}><img src={src} alt={product.name+" — miniature "+(index+1)}/></button>)}</div>}
        <p className="sg-product-disclaimer">Visuels d’ambiance et d’inspiration. Ils ne constituent pas une preuve des caractéristiques exactes du produit SG.</p>
      </div>
      <div className="sg-product-info">
        <p className="eyebrow">SILVER GENERATION · {product.category?.toUpperCase()}</p>
        <h1>{product.name}</h1>
        <p className="sg-product-price">{Number(product.price).toFixed(2).replace(".",",")} €</p>
        <div className="sg-product-rule"/>
        <p className="sg-product-description">{product.description}</p>
        {product.details?.length>0 && <div className="sg-product-details"><p className="eyebrow">L’ESPRIT DE LA PIÈCE</p><ul>{product.details.map((item,index)=><li key={index}><Check size={14}/><span>{item}</span></li>)}</ul></div>}
        <div className="sg-product-variant"><span className="eyebrow">VARIANTE</span><strong>{selectedSize}</strong></div>
        {sizes.length>1 && <div className="sg-product-sizes">{sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={selectedSize===s?"active":""}>{s}</button>)}</div>}
        <button className="sg-product-add" onClick={()=>{add(product,selectedSize);setAdded(true);}}>{added?<><Check size={16}/> AJOUTÉ AU PANIER</>:"AJOUTER À MON PANIER"}</button>
        <p className="sg-product-shipping">Livraison offerte dès 60 € d’achat.<br/>Informations de livraison et de retour à confirmer avant ouverture des ventes.</p>
        <div className="sg-product-signature"><span>SG</span><small>THE ART OF TIME · SILVER GENERATION</small></div>
      </div>
    </div>
  </div>;
}
