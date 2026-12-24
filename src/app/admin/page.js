"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const emptyProduct = { name:"", slug:"", category:"Mode", price:"", color:"", description:"", sizes:"", image_url:"", published:true };

export default function AdminPage() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editing, setEditing] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, current) => { setSession(current); if (!current) { setAuthorized(false); setItems([]); } });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function verifyAdminAccess() {
    if (!supabase || !session?.user) { setAuthorized(false); return false; }
    const { data: adminRow, error: adminError } = await supabase
      .from("store_admins").select("user_id").eq("user_id", session.user.id).maybeSingle();
    if (!adminError && adminRow) { setAuthorized(true); return true; }
    const { data: staffRow, error: staffError } = await supabase
      .from("staff_members").select("role").eq("user_id", session.user.id).maybeSingle();
    const allowed = !staffError && ["admin", "product_manager"].includes(staffRow?.role);
    setAuthorized(allowed);
    return allowed;
  }

  async function loadProducts() {
    if (!supabase) return;
    const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending:false });
    if (error) setMessage(error.message); else setItems(data || []);
  }
  useEffect(() => {
    let active = true;
    if (!session) { setAuthorized(false); setItems([]); return () => { active = false; }; }
    (async () => {
      const allowed = await verifyAdminAccess();
      if (active && allowed) await loadProducts();
    })();
    return () => { active = false; };
  }, [session]);

  async function signIn(e) {
    e.preventDefault(); setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false); if (error) setMessage("Connexion impossible : vérifie tes identifiants.");
  }
  async function signOut() { await supabase.auth.signOut(); setItems([]); }

  function edit(item) {
    setEditing(item.id);
    setForm({ name:item.name, slug:item.slug, category:item.category, price:String(item.price), color:item.color || "", description:item.description || "", sizes:(item.sizes || []).join(", "), image_url:item.image_url || "", published:item.published });
    setPhoto(null);
    window.scrollTo({ top:0, behavior:"smooth" });
  }
  function updateField(key, value) { setForm((old) => ({ ...old, [key]:value })); }

  async function save(e) {
    e.preventDefault(); setBusy(true); setMessage("");
    if (!(await verifyAdminAccess())) { setBusy(false); setMessage("Accès refusé : rôle administrateur ou gestionnaire de produits requis."); return; }
    if (photo && (!/^image\/(png|jpeg|webp|gif)$/.test(photo.type) || photo.size > 5 * 1024 * 1024)) {
      setBusy(false); setMessage("Image refusée : formats PNG, JPEG, WebP ou GIF, 5 Mo maximum."); return;
    }
    let imageUrl = form.image_url;
    if (photo) {
      const ext = photo.name.split(".").pop();
      const path = Date.now() + "-" + Math.random().toString(36).slice(2) + "." + ext;
      const { error: uploadError } = await supabase.storage.from("product-images").upload(path, photo, { upsert:false });
      if (uploadError) { setMessage(uploadError.message); setBusy(false); return; }
      imageUrl = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    }
    const payload = {
      name:form.name.trim(), slug:form.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g,"-"),
      category:form.category, price:Number(form.price), color:form.color.trim(),
      description:form.description.trim(), sizes:form.sizes.split(",").map(x=>x.trim()).filter(Boolean),
      image_url:imageUrl, published:form.published
    };
    const result = editing
      ? await supabase.from("products").update(payload).eq("id",editing)
      : await supabase.from("products").insert(payload);
    setBusy(false);
    if (result.error) { setMessage(result.error.message); return; }
    setMessage("Produit enregistré.");
    setForm(emptyProduct); setEditing(null); setPhoto(null); await loadProducts();
  }

  async function remove(item) {
    if (!(await verifyAdminAccess())) { setMessage("Accès refusé."); return; }
    if (!window.confirm("Supprimer « " + item.name + " » ?")) return;
    const { error } = await supabase.from("products").delete().eq("id",item.id);
    if (error) setMessage(error.message); else { setMessage("Produit supprimé."); await loadProducts(); }
  }

  if (!ready) return <div className="container admin-shell">Chargement…</div>;
  if (!supabase) return <div className="container admin-shell"><h1>Configuration nécessaire</h1><p>Ajoute l’URL et la clé publique Supabase dans les variables d’environnement de ton hébergement.</p></div>;
  if (!session) return <div className="container admin-shell"><div className="admin-login"><p className="eyebrow">ESPACE PRIVÉ SG</p><h1>Administration.</h1><p>Connecte-toi avec le compte administrateur créé dans Supabase.</p><form onSubmit={signIn}><label>E-mail</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Mot de passe</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/><button className="btn" disabled={busy}>{busy ? "Connexion…" : "Se connecter"}</button></form>{message && <p className="admin-message">{message}</p>}</div></div>;

  if (!authorized) return <div className="container admin-shell"><div className="admin-login"><p className="eyebrow">SG / ACCÈS RESTREINT</p><h1>Zone privée.</h1><p>Ce compte n’a pas le rôle nécessaire pour gérer le catalogue.</p><button className="admin-outline" onClick={signOut}>Déconnexion</button></div></div>;

  return <div className="container admin-shell">
    <div className="admin-top"><div><p className="eyebrow">SG / BACK OFFICE</p><h1>Administration.</h1><p>Gère les produits visibles dans la boutique.</p></div><button className="admin-outline" onClick={signOut}>Déconnexion</button></div>
    {message && <p className="admin-message">{message}</p>}
    <div className="admin-layout">
      <form className="admin-form" onSubmit={save}>
        <h2>{editing ? "Modifier le produit" : "Ajouter un article"}</h2>
        <label>Nom du produit</label><input value={form.name} onChange={e=>updateField("name",e.target.value)} required/>
        <label>Adresse courte (slug)</label><input value={form.slug} onChange={e=>updateField("slug",e.target.value)} placeholder="ex : montre-classique" required/>
        <label>Catégorie</label><select value={form.category} onChange={e=>updateField("category",e.target.value)}>{["Mode","Vêtements","Sweats","T-shirts","Pantalons","Parfums","Montres","Accessoires","Beauté"].map(x=><option key={x}>{x}</option>)}</select>
        <label>Prix (€)</label><input type="number" min="0.01" step="0.01" value={form.price} onChange={e=>updateField("price",e.target.value)} required/>
        <label>Couleur / variante</label><input value={form.color} onChange={e=>updateField("color",e.target.value)}/>
        <label>Description</label><textarea rows="4" value={form.description} onChange={e=>updateField("description",e.target.value)}/>
        <label>Tailles ou variantes (séparées par des virgules)</label><input value={form.sizes} onChange={e=>updateField("sizes",e.target.value)} placeholder="Unique, Noir, 40 mm"/>
        <label>Photo du produit</label><input type="file" accept="image/*" onChange={e=>setPhoto(e.target.files?.[0] || null)}/>
        <label>Ou URL de l’image</label><input value={form.image_url} onChange={e=>updateField("image_url",e.target.value)} placeholder="https://…"/>
        <label className="admin-check"><input type="checkbox" checked={form.published} onChange={e=>updateField("published",e.target.checked)}/> Publier sur la boutique</label>
        <div className="admin-actions"><button className="btn" disabled={busy}>{busy ? "Enregistrement…" : editing ? "Enregistrer les changements" : "Ajouter le produit"}</button>{editing && <button type="button" className="admin-outline" onClick={()=>{setEditing(null);setForm(emptyProduct);setPhoto(null);}}>Annuler</button>}</div>
      </form>
      <section className="admin-products"><h2>Catalogue ({items.length})</h2>{items.map(item=><article className="admin-product" key={item.id}><img src={item.image_url || "https://placehold.co/100x120?text=SG"} alt=""/><div><b>{item.name}</b><span>{item.category} · {Number(item.price).toFixed(2)} €</span><small>{item.published ? "Publié" : "Brouillon"}</small></div><button onClick={()=>edit(item)}>Modifier</button><button onClick={()=>remove(item)}>Supprimer</button></article>)}</section>
    </div>
  </div>;
}
