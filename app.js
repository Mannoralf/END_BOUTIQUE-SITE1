/* Devise affichée sur le site : à adapter */
const DEVISE = "$";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function chargerDonnees() {
  try {
    const r = await fetch("data.json?v=" + Date.now());
    if (!r.ok) throw new Error();
    return await r.json();
  } catch (e) {
    return { annonce: { texte: "", fin: "" }, produits: [], erreur: true };
  }
}
function annonceActive(a) {
  return a && a.texte && (!a.fin || new Date(a.fin + "T23:59:59") >= new Date());
}
function afficherBandeau(a) {
  if (!annonceActive(a)) return;
  const d = document.createElement("div");
  d.className = "bandeau";
  d.textContent = a.texte;
  document.body.prepend(d);
}
function carte(p) {
  const visuel = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.nom)}" loading="lazy">`
    : `<div class="visuel" style="background:${esc(p.couleur || "#BFD7EA")}" aria-hidden="true">${esc(p.emoji || "🛍️")}</div>`;
  const promo = p.special && p.prixSpecial;
  const prix = promo
    ? `<span class="ancien">${esc(p.prix)} ${DEVISE}</span> <strong>${esc(p.prixSpecial)} ${DEVISE}</strong>`
    : `${esc(p.prix)} ${DEVISE}`;
  return `<article class="produit">${p.special ? '<span class="badge">Spécial</span>' : ""}${visuel}` +
         `<div class="infos"><h3>${esc(p.nom)}</h3><div class="cat">${esc(p.cat)}</div><div class="prix">${prix}</div></div></article>`;
}
const an = document.getElementById("annee");
if (an) an.textContent = new Date().getFullYear();
