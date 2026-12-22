export const metadata={title:"Aide & contact"};
const questions=[
["Quand ma commande sera-t-elle expédiée ?","Les délais seront précisés ici lorsque les fournisseurs et transporteurs auront été sélectionnés."],
["Comment choisir ma taille ?","Un guide des tailles sera ajouté à chaque fiche produit avant l’ouverture de la boutique."],
["Puis-je retourner un article ?","Les conditions de retour et de rétractation seront publiées avant toute vente."],
["Le paiement est-il disponible ?","Non. Cette version est une démonstration et n’accepte aucun paiement."]
];
export default function FAQ(){return <section className="sg-faq-page"><div className="container"><p className="sg-kicker"><span/> SERVICE CLIENT SG</p><h1>Comment pouvons-nous<br/><em>vous aider ?</em></h1><p className="sg-faq-intro">Les réponses aux questions les plus fréquentes sur l’univers et les services de la maison.</p><div className="sg-faq-list">{questions.map(([q,a],i)=><details key={q}><summary><span>0{i+1}</span>{q}</summary><p>{a}</p></details>)}</div></div></section>}
