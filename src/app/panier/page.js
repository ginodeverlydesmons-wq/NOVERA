"use client";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../components/CartProvider";
export default function Panier() {
  const {items,remove,change,subtotal}=useCart();
  const shipping = subtotal>=60 || subtotal===0 ? 0 : 4.90;
  return <div className="sg-cart-page">
    <section className="sg-cart-heading"><div className="container"><p className="eyebrow">SILVER GENERATION · VOTRE SÉLECTION</p><h1>Votre panier<span>.</span></h1><p>Les pièces que vous avez choisies.</p></div></section>
    <div className="container sg-cart-content">
      {items.length===0 ? <div className="sg-empty-cart"><ShoppingBag size={35}/><h2>Votre sélection est encore vide.</h2><p>Découvrez les pièces de la maison et trouvez votre signature.</p><Link className="sg-cart-continue" href="/boutique">DÉCOUVRIR LA COLLECTION <ArrowRight size={15}/></Link></div> :
      <div className="sg-cart-layout">
        <div className="sg-cart-items"><div className="sg-cart-items-head"><span>VOTRE SÉLECTION</span><span>{items.length} RÉFÉRENCE(S)</span></div>
          {items.map(item=><article key={item.key} className="sg-cart-item"><Link href={"/produit/?slug="+encodeURIComponent(item.product.slug)} className="sg-cart-image"><img src={item.product.image||item.product.image_url} alt={item.product.name}/></Link><div className="sg-cart-item-info"><p className="eyebrow">SG · {item.product.category}</p><h2>{item.product.name}</h2><p className="sg-cart-variant">Variante : {item.size}</p><div className="sg-cart-quantity"><button aria-label="Diminuer la quantité" onClick={()=>change(item.key,item.quantity-1)}><Minus size={13}/></button><span>{item.quantity}</span><button aria-label="Augmenter la quantité" onClick={()=>change(item.key,item.quantity+1)}><Plus size={13}/></button></div></div><div className="sg-cart-item-price"><strong>{(item.product.price*item.quantity).toFixed(2).replace(".",",")} €</strong><button onClick={()=>remove(item.key)}><Trash2 size={14}/> RETIRER</button></div></article>)}
          <Link href="/boutique" className="sg-cart-back"><ArrowLeftIcon/> Continuer mes découvertes</Link>
        </div>
        <aside className="sg-cart-summary"><p className="eyebrow">RÉCAPITULATIF</p><h2>Votre commande.</h2><div><span>Sous-total</span><strong>{subtotal.toFixed(2).replace(".",",")} €</strong></div><div><span>Livraison</span><strong>{shipping===0?"Offerte":shipping.toFixed(2).replace(".",",")+" €"}</strong></div><p className="sg-cart-threshold">{subtotal>=60?"Vous bénéficiez de la livraison offerte.":"Livraison offerte dès 60 € d’achat."}</p><div className="sg-cart-total"><span>Total estimé</span><strong>{(subtotal+shipping).toFixed(2).replace(".",",")} €</strong></div><button disabled>PAIEMENT BIENTÔT DISPONIBLE</button><small>Boutique en démonstration. Le paiement réel n’est pas activé.</small></aside>
      </div>}
    </div>
  </div>;
}
function ArrowLeftIcon(){return <span aria-hidden="true">←</span>;}
