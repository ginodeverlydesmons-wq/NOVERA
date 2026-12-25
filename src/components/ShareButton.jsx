"use client";
import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";

export default function ShareButton({ product, compact = false, className = "" }) {
  const [message, setMessage] = useState("");
  async function handleShare() {
    const isProduct = Boolean(product);
    const base = window.location.origin + "/NOVERA";
    const url = isProduct
      ? base + "/produit/" + encodeURIComponent(product.slug)
      : base + "/";
    const title = isProduct ? product.name + " | SG — Silver Generation" : "SG — Silver Generation";
    const text = isProduct
      ? (product.description || "Découvre cette pièce de la collection SG.") + " — " + title
      : "Découvre l’univers SG — Silver Generation : horlogerie, fragrances et élégance.";
    const payload = { title, text, url };
    try {
      if (navigator.share) {
        await navigator.share(payload);
        setMessage("Partage prêt");
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Lien copié");
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setMessage("Lien copié");
      } catch {
        window.prompt("Copie ce lien pour le partager :", url);
      }
    }
    window.setTimeout(() => setMessage(""), 2600);
  }
  return <span className={"sg-share-wrap " + className}>
    <button type="button" className={"sg-share-button" + (compact ? " sg-share-compact" : "")} onClick={handleShare} aria-label={product ? "Partager " + product.name : "Partager l’application SG"}>
      {message ? <Check size={15}/> : <Share2 size={15}/>}
      <span>{message || (compact ? "Partager" : product ? "Partager ce produit" : "Partager SG")}</span>
    </button>
  </span>;
}
