import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand"><Link href="/" className="footer-wordmark">SG<span>®</span></Link><p>Une maison dédiée à l’art du temps, aux détails mécaniques et aux signatures olfactives.<br/>L’élégance comme signature.</p><span className="footer-location">HORLOGERIE · FRAGRANCES · SIGNATURES</span></div>
      <div className="footer-column"><p className="eyebrow">DÉCOUVRIR</p><Link href="/boutique">La boutique <ArrowUpRight size={13}/></Link><Link href="/#selection">La sélection <ArrowUpRight size={13}/></Link><Link href="/faq">FAQ <ArrowUpRight size={13}/></Link></div>
      <div className="footer-column"><p className="eyebrow">BESOIN D'AIDE ?</p><Link href="/contact">Nous contacter <ArrowUpRight size={13}/></Link><Link href="/livraison">Livraison & retours <ArrowUpRight size={13}/></Link><Link href="/cgv">Conditions de vente <ArrowUpRight size={13}/></Link><Link href="/confidentialite">Confidentialité <ArrowUpRight size={13}/></Link><Link href="/legal">Mentions légales <ArrowUpRight size={13}/></Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} SG. TOUS DROITS RÉSERVÉS.</span><span>DESIGN INDÉPENDANT — FRANCE</span><Link href="/">RETOUR EN HAUT ↑</Link></div>
  </footer>;
}
