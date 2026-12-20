"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

const roleNames = {
  admin: "Administrateur",
  product_manager: "Gestionnaire de produits",
  order_manager: "Gestionnaire de commandes",
  customer_support: "Service client",
};

const roleDescriptions = {
  admin: "Accès complet à la gestion de NOVERA et aux outils du personnel.",
  product_manager: "Gestion du catalogue : articles, photos, descriptions et prix.",
  order_manager: "Espace prévu pour le suivi et la mise à jour des commandes.",
  customer_support: "Espace prévu pour le traitement des demandes des clients.",
};

export default function PersonnelPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState(null);
  const [role, setRole] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);

  async function loadRole(user) {
    if (!supabase || !user) return;
    const { data: adminRow, error: adminError } = await supabase
      .from("store_admins").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!adminError && adminRow) {
      setRole("admin");
      setDisplayName(user.email || "Administrateur");
      return;
    }
    const { data, error } = await supabase
      .from("staff_members").select("display_name, role").eq("user_id", user.id).maybeSingle();
    if (error) {
      setMessage("Impossible de vérifier ton rôle. Réessaie dans quelques instants.");
      setRole("");
      return;
    }
    if (!data) {
      setRole("");
      setMessage("Ce compte n'a pas encore été ajouté à l'équipe NOVERA. Contacte l'administrateur.");
      return;
    }
    setRole(data.role);
    setDisplayName(data.display_name);
    setMessage("");
  }

  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      if (data.session?.user) await loadRole(data.session.user);
      setReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, current) => {
      setSession(current);
      if (current?.user) loadRole(current.user);
      else { setRole(""); setDisplayName(""); }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signIn(e) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage("Connexion impossible : vérifie ton adresse e-mail et ton mot de passe.");
  }

  async function signOut() {
    await supabase.auth.signOut();
    setSession(null); setRole(""); setDisplayName(""); setMessage("");
  }

  if (!ready) return <div className="container admin-shell">Chargement de l'espace personnel…</div>;
  if (!supabase) return <div className="container admin-shell"><h1>Configuration indisponible</h1><p>La connexion sécurisée n'est pas configurée pour le moment.</p></div>;

  if (!session) return (
    <div className="container admin-shell">
      <div className="admin-login">
        <p className="eyebrow">NOVERA / ESPACE ÉQUIPE</p>
        <h1>Bienvenue.</h1>
        <p>Connecte-toi avec les identifiants personnels fournis par l'administrateur.</p>
        <form onSubmit={signIn}>
          <label>Adresse e-mail</label>
          <input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required />
          <label>Mot de passe</label>
          <input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button className="btn" disabled={busy}>{busy ? "Connexion…" : "Accéder à mon espace"}</button>
        </form>
        {message && <p className="admin-message" role="alert">{message}</p>}
      </div>
    </div>
  );

  if (!role) return (
    <div className="container admin-shell">
      <div className="admin-login">
        <p className="eyebrow">NOVERA / ACCÈS ÉQUIPE</p>
        <h1>Accès non attribué.</h1>
        <p>{message || "Ton compte n'a pas encore de rôle."}</p>
        <button className="admin-outline" onClick={signOut}>Déconnexion</button>
      </div>
    </div>
  );

  return (
    <div className="container admin-shell">
      <div className="admin-top">
        <div><p className="eyebrow">NOVERA / ESPACE PERSONNEL</p><h1>Bonjour, {displayName}.</h1><p>{roleNames[role]}</p></div>
        <button className="admin-outline" onClick={signOut}>Déconnexion</button>
      </div>
      <section className="admin-products">
        <h2>Ton espace de travail</h2>
        <p>{roleDescriptions[role]}</p>
        {(role === "admin" || role === "product_manager") && (
          <div className="admin-actions">
            <Link className="btn" href="/admin">{role === "admin" ? "Ouvrir l'administration" : "Gérer les produits"}</Link>
          </div>
        )}
        {role === "order_manager" && <p className="admin-message">Le module de gestion des commandes sera activé lorsque le système de commandes NOVERA sera connecté.</p>}
        {role === "customer_support" && <p className="admin-message">Le module du service client sera activé lorsque la messagerie client NOVERA sera connectée.</p>}
        {role === "admin" && <p className="admin-message">La création des comptes du personnel et l'attribution de leurs rôles doivent être réalisées par l'administrateur dans Supabase pour le moment.</p>}
      </section>
    </div>
  );
}
