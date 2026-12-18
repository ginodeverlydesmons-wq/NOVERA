"use client";
import Link from "next/link";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import { useCart } from "./CartProvider";
import { useState } from "react";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <div className="announcement"><span>UNE NOUVELLE FAÇON DE PORTER LE QUOTIDIEN</span><span>— LIVRAISON OFFERTE DÈS 60 € —</span></div>
    <header className="site-header">
      <div className="container header-inner">
        <button aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
        <Link href="/" className="brand-mark" onClick={close}>NOVERA<span>®</span><small>STREETWEAR / FRANCE</small></Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <Link href="/">Accueil</Link><Link href="/boutique">La boutique</Link><Link href="/#selection">La sélection</Link><Link href="/faq">Aide & contact</Link>
        </nav>
        <Link href="/panier" aria-label={"Panier, " + count + " articles"} className="cart-link"><ShoppingBag size={19}/><span>Panier</span><b>{count}</b></Link>
      </div>
      {open && <nav className="mobile-nav" aria-label="Navigation mobile"><Link onClick={close} href="/">Accueil <ArrowUpRight size={15}/></Link><Link onClick={close} href="/boutique">La boutique <ArrowUpRight size={15}/></Link><Link onClick={close} href="/#selection">La sélection <ArrowUpRight size={15}/></Link><Link onClick={close} href="/faq">Aide & contact <ArrowUpRight size={15}/></Link><p>NOVERA — STREETWEAR / FRANCE</p></nav>}
    </header>
  </>;
}
