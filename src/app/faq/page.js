export const metadata = { title: "FAQ" };
const questions = [
  ["Quand ma commande sera-t-elle expédiée ?", "Les délais seront précisés ici lorsque les fournisseurs et transporteurs seront sélectionnés."],
  ["Comment choisir ma taille ?", "Un guide des tailles sera ajouté à chaque fiche produit avant l'ouverture de la boutique."],
  ["Puis-je retourner un article ?", "Les conditions de retour et de rétractation seront publiées avant toute vente."],
  ["Le paiement est-il disponible ?", "Non. Cette version est une démonstration et n'accepte aucun paiement."]
];
export default function FAQ() {
  return <section className="sg-faq-page"><div className="container"><p className="eyebrow">SILVER GENERATION · SERVICE CLIENT</p><h1>Questions<br/><em style={{color:"var(--sg-gold-light)"}}>fréquentes.</em></h1><p style={{color:"#aaa398",maxWidth:500,lineHeight:1.9,marginTop:24}}>Toutes les informations utiles pour découvrir la maison et préparer votre expérience SG.</p><div style={{marginTop:60,maxWidth:850}}>{questions.map(([q,a],i)=><details key={q}><summary><span style={{color:"var(--sg-gold)",fontSize:12,marginRight:22}}>0{i+1}</span>{q}</summary><p>{a}</p></details>)}</div></div></section>;
}