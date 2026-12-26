// Rewind — what I did each day, one line per year.
// Sections: 1 Outils  2 Données + synchro  3 Calendrier  4 Couches  5 Bulle  6 À dater  7 Recherche + ensemble
//           8 Médiathèque  9 Réglages  10 Excel  11 Démo  12 Démarrage  13 Événements
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, onSnapshot, setDoc, deleteDoc, deleteField, arrayUnion, arrayRemove
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { EVENEMENTS } from "./evenements.js";
import { chargerExcelJS, ajouterFeuille, telechargerClasseur, lireClasseur } from "./excel-style.js";

const VERSION = "0.1.3", NOM_APPLI = "app-rewind";
const MODE_DEMO = new URLSearchParams(location.search).has("demo");

// ---------- 1. Outils ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const simple = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, "0");
const elem = (cls, html = "", tag = "div") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const maj1 = s => s[0].toUpperCase() + s.slice(1);
const NB = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const JOURS = NB.flatMap((n, m) => Array.from({ length: n }, (_, i) => [m + 1, i + 1]));   // 366 days, months 1-12
const cle = (a, m, j) => `${a}-${pad(m)}-${pad(j)}`;
const decoupe = k => k.split("-").map(Number);
const existe = (a, m, j) => m >= 1 && m <= 12 && j >= 1 && j <= new Date(a, m, 0).getDate();
const semaine = k => { const [a, m, j] = decoupe(k); return new Date(a, m - 1, j).getDay(); };
const dateLongue = k => { const [a, m, j] = decoupe(k); return `${JS[semaine(k)]} ${j} ${MOIS[m - 1]} ${a}`; };
const dateCourte = k => { const [a, m, j] = decoupe(k); return `${j} ${MC[m - 1]} ${a}`; };
const SVG = {
  globe: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M4 12h16M12 4c5 5 5 11 0 16M12 4c-5 5-5 11 0 16",
  fermer: "M6 6l12 12M18 6L6 18", droite: "M5 12h14M13 6l6 6-6 6", bas: "M12 5v14M6 13l6 6 6-6", haut: "M12 19V5M6 11l6-6 6 6", retour: "M5 12h14M5 12l6 6M5 12l6-6",
  gomme: "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5", details: "M5 7h14M5 12h14M5 17h8", plus: "M12 5v14M5 12h14", chevron: "M9 6l6 6-6 6", film: "M4 5h16v14H4zM10 9l5 3-5 3z"
};
const ic = (n, cls = "") => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path d="${SVG[n]}"/></svg>`;
const btnX = `<button class="ic x" type="button" data-a="fermer" aria-label="Fermer">${ic("fermer")}</button>`;

// Device settings (not synced)
let R = { theme: "auto", animations: "completes", vibration: true, pos: "", evenements: true };
try { R = { ...R, ...(JSON.parse(localStorage.getItem("rewind-reglages")) || {}) }; } catch (e) {}
function regler(k, v) { R[k] = v; try { localStorage.setItem("rewind-reglages", JSON.stringify(R)); } catch (e) {} }
const vibre = m => { if (R.vibration && navigator.vibrate) try { navigator.vibrate(m); } catch (e) {} };

// name, light bg, dark bg, vivid light, vivid dark
const PALETTE = {
  jaune: ["Jaune", "#fbe2a0", "#5d4c20", "#efb93a", "#d9b04f"], corail: ["Corail", "#f7bda3", "#683c2c", "#e87b50", "#dd8763"],
  vert: ["Vert", "#b9dfb0", "#2f5638", "#58ab4c", "#74b56c"], gris: ["Gris", "#d5d8dd", "#394150", "#9aa1ac", "#7b8597"],
  bleu: ["Bleu", "#b5d3f0", "#27486b", "#4b8fd0", "#74a9da"], turquoise: ["Turquoise", "#a9e0d6", "#1f544e", "#2fa594", "#5bbcae"],
  violet: ["Violet", "#d2c6f0", "#463a6d", "#8a6fd0", "#a48fdc"], rose: ["Rose", "#f6c1d6", "#653450", "#dc6699", "#dd85ab"],
  rouge: ["Rouge", "#f2aaa8", "#6b2d31", "#cf4545", "#d96a6a"], brun: ["Brun", "#dfc9ae", "#54422e", "#a57c4c", "#b8946a"]
};
document.head.append(elem("", Object.entries(PALETTE).map(([k, [, a, b, c, d]]) =>
  `.c-${k}{--b:${a};--v:${c}}[data-theme="sombre"] .c-${k}{--b:${b};--v:${d}}`).join(""), "style"));

// ---------- 2. Données + synchro ----------
// users/{uid}/app-rewind/donnees            : config { etats[], de, a, tags{nom:emoji}, media, ignores[], idees }
// …/donnees/mois/{AAAA-MM}                  : { jours: { "12": case } }  one doc per month; days merged one by one so devices don't overwrite each other
// …/donnees/adater/{id}                     : { t, d, g, an, mois, jour (0 = unknown), auto, src, m }
// case = { t: title, d: details, g: tags[], s: state id, auto: filled by Médiathèque and untouched, src: Médiathèque event ids, m: modified }
const ETATS_DEF = [{ id: "p", nom: "Provisoire", coul: "jaune" }, { id: "c", nom: "À compléter", coul: "corail" }, { id: "d", nom: "Définitif", coul: "vert" }, { id: "x", nom: "Introuvable", coul: "gris" }];
const texte = v => typeof v === "string" ? v : "";
const listeT = v => Array.isArray(v) ? [...new Set(v.map(x => String(x).trim()).filter(Boolean))] : [];
const annee = (v, d) => Number.isInteger(v) && v > 1900 && v < 2200 ? v : d;
function normConfig(o = {}) {
  const etats = (Array.isArray(o.etats) ? o.etats : []).filter(e => e && e.id && e.nom).map(e => ({ id: String(e.id), nom: String(e.nom), coul: PALETTE[e.coul] ? e.coul : "gris" }));
  const de = annee(o.de, 2021), a = annee(o.a, 2025);
  return { etats: etats.length ? etats : structuredClone(ETATS_DEF), de: Math.min(de, a), a: Math.max(de, a),
    tags: o.tags && typeof o.tags === "object" ? { ...o.tags } : {}, media: o.media !== false, ignores: listeT(o.ignores), idees: texte(o.idees) };
}
// Always every field: with merge, a missing field would keep its old value
const normCase = o => ({ t: texte(o.t), d: texte(o.d), g: listeT(o.g), s: texte(o.s) || C.etats[0].id, auto: !!o.auto, src: listeT(o.src), m: +o.m || Date.now() });
const normDater = o => ({ t: texte(o.t), d: texte(o.d), g: listeT(o.g), an: +o.an || 0, mois: +o.mois || 0, jour: +o.jour || 0, auto: !!o.auto, src: listeT(o.src), m: +o.m || Date.now() });
let C = normConfig();
const J = new Map(), D = new Map();
const ETAT = id => C.etats.find(e => e.id === id);
const coul = s => "c-" + (ETAT(s)?.coul || "gris");
// Untouched Médiathèque entries: shown as a pseudo-state (not in C.etats); choosing a state or typing turns them into normal cases
const AUTO = { id: "auto", nom: "Ajouté automatiquement", coul: "violet" };
const etatDe = o => o.auto ? AUTO.id : o.s;
const coulDe = o => o.auto ? "c-" + AUTO.coul : coul(o.s);
const aAuto = () => [...J.values()].some(o => o.auto);
const vide = o => !o.t.trim() && !o.d.trim() && !o.g.length;

let auth, db, refDonnees, refMois, refDater, uid = "", meta = {}, compteInfo = "";
const recu = { config: false, mois: false, dater: false }, serveur = { config: false, mois: false, dater: false };
const tousVrais = o => Object.values(o).every(Boolean);
function peutEcrire() {
  if (MODE_DEMO || tousVrais(recu)) return true;
  toast(navigator.onLine ? "Chargement : réessaie dans un instant" : "Hors ligne : attends le réseau pour modifier");
  return false;
}
const erreur = e => { console.error(e); toast("Échec de l'enregistrement"); };
function sauverDemo() { try { localStorage.setItem("rewind-demo", JSON.stringify({ C, J: [...J], D: [...D] })); } catch (e) {} }

// objs: { key: case | null (delete) } ; memory + base
function ecrireJours(objs) {
  const parMois = {};
  for (let [k, o] of Object.entries(objs)) {
    o ? J.set(k, o = normCase(o)) : J.delete(k);
    ((parMois[k.slice(0, 7)] ??= {}))[k.slice(8)] = o || (MODE_DEMO ? 0 : deleteField());
  }
  if (MODE_DEMO) return sauverDemo();
  for (const [m, jours] of Object.entries(parMois)) setDoc(doc(refMois, m), { jours }, { merge: true }).catch(erreur);
}
function ecrireDater(id, o) {
  o ? D.set(id, o = normDater(o)) : D.delete(id);
  if (MODE_DEMO) return sauverDemo();
  (o ? setDoc(doc(refDater, id), o) : deleteDoc(doc(refDater, id))).catch(erreur);
}
function sauverConfig(champs) {   // never pass an empty map: Firestore would wipe the stored one
  if (!peutEcrire()) return;
  Object.assign(C, champs);
  MODE_DEMO ? sauverDemo() : setDoc(refDonnees, champs, { merge: true }).catch(erreur);
}
function sauverTags(ch) {   // { nom: emoji | null }
  if (!Object.keys(ch).length) return;
  for (const [n, e] of Object.entries(ch)) e == null ? delete C.tags[n] : C.tags[n] = e;
  if (MODE_DEMO) return sauverDemo();
  setDoc(refDonnees, { tags: Object.fromEntries(Object.entries(ch).map(([n, e]) => [n, e ?? deleteField()])) }, { merge: true }).catch(erreur);
}
function ignorer(ids, oui = true) {
  if (!ids?.length) return;
  C.ignores = oui ? [...new Set([...C.ignores, ...ids])] : C.ignores.filter(x => !ids.includes(x));
  if (MODE_DEMO) return sauverDemo();
  setDoc(refDonnees, { ignores: oui ? arrayUnion(...ids) : arrayRemove(...ids) }, { merge: true }).catch(erreur);
}

function demarrerFirebase() {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  onAuthStateChanged(auth, user => {
    $("connexion").hidden = !!user; $("appli").hidden = !user;
    if (!user || uid) return;
    reprendrePos();   // measurable only once shown
    uid = user.uid; compteInfo = `Connecté : ${user.displayName || user.email}`;
    refDonnees = doc(db, "users", uid, NOM_APPLI, "donnees");
    refMois = collection(refDonnees, "mois"); refDater = collection(refDonnees, "adater");
    // The Firestore cache is shared by all my apps: an empty cached answer only counts if this device already got the real one once
    let deja = false; try { deja = localStorage.getItem("rewind-recu") === uid; } catch (e) {}
    const arrive = (quoi, snap, plein) => {
      meta[quoi] = snap.metadata;
      if (!snap.metadata.fromCache) serveur[quoi] = true;
      if (serveur[quoi] || plein || deja) recu[quoi] = true;
      if (tousVrais(serveur) && !deja) { deja = true; try { localStorage.setItem("rewind-recu", uid); } catch (e) {} }
      GardeFiche.horsLigne(!tousVrais(recu) && !navigator.onLine);
      majSynchro();
      if (tousVrais(serveur)) lancerMedia();
    };
    const opt = { includeMetadataChanges: true };
    let avant = "";
    onSnapshot(refDonnees, opt, snap => {
      const t = JSON.stringify(snap.data() || null);
      if (t !== avant) { avant = t; C = normConfig(snap.data()); NotesIdees.maj(C.idees); dessinerTout(); }
      arrive("config", snap, snap.exists());
    }, erreur);
    onSnapshot(refMois, opt, snap => {
      const changes = [];
      snap.docChanges().forEach(({ doc: d }) => {
        const jours = d.data().jours || {};
        for (let j = 1; j <= 31; j++) {
          const k = `${d.id}-${pad(j)}`, n = jours[pad(j)], a = J.get(k);
          if (attente === k || (!n && !a)) continue;   // being typed here: local text wins
          const o = n ? normCase({ ...n, m: n.m || 1 }) : null;
          if (JSON.stringify(o) === JSON.stringify(a || null)) continue;
          o ? J.set(k, o) : J.delete(k);
          changes.push(k);
        }
      });
      changes.length > 60 ? dessiner() : changes.forEach(k => majCase(k));
      if (bulle && changes.includes(bulle.k)) remplirBulle();
      arrive("mois", snap, snap.size > 0);
    }, erreur);
    onSnapshot(refDater, opt, snap => {
      if (snap.docChanges().length) {
        D.clear(); snap.docs.forEach(d => D.set(d.id, normDater({ m: 1, ...d.data() })));
        majDater();
      }
      arrive("dater", snap, snap.size > 0);
    }, erreur);
  });
}
async function seConnecter() {
  const f = new GoogleAuthProvider(), err = $("connexion-erreur");
  err.hidden = true;
  try { await signInWithPopup(auth, f); }
  catch (e) {
    if (["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"].includes(e.code)) signInWithRedirect(auth, f);
    else if (!["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(e.code)) { err.textContent = "Connexion impossible : " + e.message; err.hidden = false; }
  }
}
const blocSynchro = elem("rc-ligne", `<span class="rc-nom">Synchro</span><span class="rc-valeur"></span>`);
function majSynchro() {
  blocSynchro.lastElementChild.textContent = MODE_DEMO ? "Aucune (démo)" : !navigator.onLine ? "Hors ligne"
    : Object.values(meta).some(m => m?.hasPendingWrites) ? "En attente" : tousVrais(serveur) ? "Synchronisé" : "Chargement…";
}
addEventListener("online", majSynchro); addEventListener("offline", majSynchro);

// ---------- 13. Événements (world + France, grey, read only; fixed list in evenements.js, never stored with my entries) ----------
const evts = k => R.evenements && EVENEMENTS[k] || [];
const htmlEvts = l => l.length ? `<div class="evl">${l.map(t => `<a target="_blank" rel="noopener" href="https://fr.wikipedia.org/w/index.php?search=${encodeURIComponent(t.slice(2))}"><i>${t[0] === "F" ? "France" : "Monde"}</i><span>${esc(t.slice(2))}</span></a>`).join("")}</div>` : "";
const majBoutonEvts = () => document.querySelector('[data-a="evenements"]').setAttribute("aria-pressed", !!R.evenements);

// ---------- 3. Calendrier ----------
// Phone = A (one block per day), PC = B (days × years table). Same cells, only CSS and the header differ.
const large = () => innerWidth > 700;
const annees = () => Array.from({ length: C.a - C.de + 1 }, (_, i) => C.de + i);
let filtre = null, legendeAuto = false;
const casePresente = k => document.querySelector(`.cell[data-k="${k}"]`);
const elJour = (m, j) => $(`j${m}-${j}`);
const emojis = g => g.map(n => C.tags[n]).filter(Boolean);
function htmlCase(a, m, j) {
  const an = `<span class="an">${pad(a % 100)}</span>`;
  if (!existe(a, m, j)) return `<span class="cell off">${an}</span>`;
  const k = cle(a, m, j), o = J.get(k), w = semaine(k), ev = evts(k);
  return `<button type="button" class="cell${w % 6 ? "" : " we"}${o ? " " + coulDe(o) : ""}${filtre && o && etatDe(o) === filtre ? " garde" : ""}" data-k="${k}" aria-label="${dateLongue(k)}${o ? " : " + esc(o.t || ETAT(o.s)?.nom) + (o.auto ? ", ajouté automatiquement" : "") : ""}${ev.length ? `, événements : ${esc(ev.map(t => t.slice(2)).join(", "))}` : ""}">${an}<span class="js">${JS[w]}</span><span class="tx${o ? "" : " evt"}">${esc(o ? o.t || o.d : (ev[0] || "").slice(2))}</span>${!o && ev.length > 1 ? `<span class="evn">+${ev.length - 1}</span>` : ""}${o ? `${o.g.length ? `<span class="em">${esc(emojis(o.g).slice(0, 2).join(""))}</span>` : ""}${o.d && o.t ? ic("details", "det") : ""}${ev.length ? ic("globe", "det") : ""}` : ""}</button>`;
}
const plein = (m, j) => { const l = annees().filter(a => existe(a, m, j)); return l.length > 0 && l.every(a => J.has(cle(a, m, j))); };
function dessiner() {
  const z = $("m"), h = z.scrollTop, l = annees();
  document.body.className = (large() ? "B" : "A") + (filtre ? " filtre" : "");
  document.body.style.setProperty("--n", l.length);
  let o = `<div class="tete"><span></span>${l.map(a => `<span>${a}</span>`).join("")}</div>`;
  for (const [m, j] of JOURS) {
    if (j === 1) o += `<div class="sep">${maj1(MOIS[m - 1])}</div>`;
    o += `<div class="jour${plein(m, j) ? " plein" : ""}" id="j${m}-${j}"><div class="num"><b>${j}</b><small>${MC[m - 1]}</small></div><div class="lignes">${l.map(a => htmlCase(a, m, j)).join("")}</div></div>`;
  }
  z.innerHTML = o; z.scrollTop = h;
  if (bulle) casePresente(bulle.k)?.classList.add("sel");
  majJauges();
}
function dessinerLegende() {
  legendeAuto = aAuto();
  const l = legendeAuto ? [...C.etats, AUTO] : C.etats;
  if (filtre && !l.some(e => e.id === filtre)) { filtre = null; document.body.classList.remove("filtre"); }
  $("leg").innerHTML = l.map(e => `<button type="button" data-f="${esc(e.id)}" aria-pressed="${filtre === e.id}"><i class="pt c-${e.coul}"></i>${esc(e.nom)}</button>`).join("");
}
function dessinerTout() { dessinerLegende(); dessiner(); }
function majCase(k, anime) {
  const [a, m, j] = decoupe(k), el = casePresente(k);
  if (!el) return;
  const n = elem("", htmlCase(a, m, j)).firstChild;
  if (bulle?.k === k) n.classList.add("sel");
  if (anime) n.classList.add("rempli");
  el.replaceWith(n);
  const jour = elJour(m, j), p = plein(m, j);
  if (p && anime && !jour.classList.contains("plein")) { jour.classList.add("gagne"); setTimeout(() => jour.classList.remove("gagne"), 700); vibre([12, 40, 25]); }
  jour.classList.toggle("plein", p);
  majJauges();
}
function taux(l, mois) {
  let n = 0, t = 0;
  for (const a of l) for (const [m, j] of JOURS) if ((!mois || m === mois) && existe(a, m, j)) { t++; if (J.has(cle(a, m, j))) n++; }
  return t ? n / t : 0;
}
let jaugesPrevues = 0;
function majJauges() {
  cancelAnimationFrame(jaugesPrevues);
  if (aAuto() !== legendeAuto) dessinerLegende();
  jaugesPrevues = requestAnimationFrame(() => document.querySelectorAll("#mois i").forEach((e, i) => { e.style.transform = `scaleX(${taux(annees(), i + 1)})`; }));
}
function allerA(m, j, centre) {
  const z = $("m"), e = elJour(m, j)?.querySelector(".num");
  if (!e) return;
  const b = z.getBoundingClientRect();
  z.scrollTop += e.getBoundingClientRect().top - b.top - (centre ? b.height * .25 : large() ? (j === 1 ? 62 : 28) : 7);
}
let posPrevue = 0;
function majMois() {
  const b = $("m").getBoundingClientRect(), lim = b.top + (large() ? 64 : 20);
  let i = 1;
  for (let m = 1; m <= 12; m++) if (elJour(m, 1)?.querySelector(".num").getBoundingClientRect().top <= lim) i = m;
  document.querySelectorAll("#mois button").forEach((e, n) => e.classList.toggle("ici", n + 1 === i));
  clearTimeout(posPrevue);
  posPrevue = setTimeout(() => {   // reopen where I left off
    const p = JOURS.find(([m, j]) => elJour(m, j)?.querySelector(".num").getBoundingClientRect().bottom > lim);
    if (p) regler("pos", p.join("-"));
  }, 400);
}
$("mois").innerHTML = MOIS.map((x, i) => `<button type="button" data-m="${i + 1}" aria-label="${x}"><span class="court">${x[0].toUpperCase()}</span><span class="long">${maj1(x)}</span><span class="jauge"><i style="transform:scaleX(0)"></i></span></button>`).join("");
$("mois").onclick = e => { const b = e.target.closest("button"); if (b) allerA(+b.dataset.m, 1); };
$("m").addEventListener("scroll", () => requestAnimationFrame(majMois), { passive: true });
$("m").onclick = e => { const c = e.target.closest("button.cell"); if (c) ouvrirBulle(c.dataset.k); };
$("leg").onclick = e => { const b = e.target.closest("button"); if (!b) return; filtre = filtre === b.dataset.f ? null : b.dataset.f; dessinerTout(); };
let etaitLarge = large();
addEventListener("resize", () => { if (large() !== etaitLarge) { etaitLarge = large(); const p = R.pos; dessiner(); if (p) allerA(...p.split("-").map(Number)); } });

// ---------- 4. Couches (windows, back button, toast) ----------
let couches = [];
function couche(contenu, { fonce = true, avant } = {}) {
  const el = elem("couche" + (fonce ? " fonce" : ""));
  el.style.zIndex = 20 + couches.length;
  el.append(contenu);
  const c = { el, contenu, fermer() { if (!couches.includes(c)) return; couches = couches.filter(x => x !== c); avant?.(); el.remove(); GardeFiche.fermer(c.jeton); if (!couches.length && rechargerApres) location.reload(); } };
  couches.push(c);
  c.jeton = GardeFiche.ouvrir(() => { c.fermer(); return true; });
  el.addEventListener("click", e => {
    if (e.target === el) c.fermer();
    else if (e.target.closest('[data-a="fermer"]')) c.fermer();
  });
  document.body.append(el);
  return c;
}
addEventListener("keydown", e => { if (e.key === "Escape" && couches.length && !document.querySelector(".pm-voile:not(.gf-bandeau), .ni-ecran, .rc-ecran")) { e.preventDefault(); couches.at(-1).fermer(); } });
function demander(question, boutons) {   // [[label, value, class]] → value | null
  return new Promise(ok => {
    let r = null;
    const p = elem("pop dialogue", `<p>${esc(question)}</p>${boutons.map(([t, , cl], i) => `<button type="button" class="btn ${cl || ""}" data-i="${i}">${esc(t)}</button>`).join("")}<button type="button" class="btn" data-a="fermer">Annuler</button>`);
    const c = couche(p, { avant: () => ok(r) });
    p.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) { r = boutons[b.dataset.i][1]; c.fermer(); } });
  });
}
let toastFin = 0;
function toast(t, bouton, action) {
  const el = $("toast"), b = el.lastElementChild;
  el.firstElementChild.textContent = t; b.textContent = bouton || ""; b.hidden = !bouton;
  b.onclick = () => { el.hidden = true; action(); };
  el.hidden = false; clearTimeout(toastFin);
  toastFin = setTimeout(() => { el.hidden = true; }, bouton ? 6000 : 2600);
}
function ecran(titre, rendu, cls = "") {
  const el = elem("ecran " + cls, `<div class="haut"><button type="button" class="ic" data-a="fermer" aria-label="Retour">${ic("retour")}</button><h2>${esc(titre)}</h2></div><div class="dedans"></div>`);
  const c = couche(el, { fonce: false }), dedans = el.lastElementChild;
  c.redessiner = () => rendu(dedans, c);
  c.redessiner();
  return c;
}
function majVue() {
  const v = window.visualViewport, s = document.documentElement.style;
  s.setProperty("--vvh", (v ? v.height : innerHeight) + "px"); s.setProperty("--vvt", (v ? v.offsetTop : 0) + "px");
  if (bulle) placerBulle();
}
window.visualViewport?.addEventListener("resize", majVue); window.visualViewport?.addEventListener("scroll", majVue); addEventListener("resize", majVue);

// ---------- Tags (free text, emoji guessed at creation) ----------
const DEVINE = [["resto|restau|diner|brunch|dejeuner|repas", "🍽️"], ["voyage|vacance|week|trip", "✈️"], ["ami|pote|copain|copine", "👥"], ["famille|parent|maman|papa|frere|soeur|cousin|mamie|papi", "🏠"],
  ["couple|amour|date|rdv amour", "❤️"], ["travail|boulot|taf|bureau|reunion|pro", "💼"], ["sante|medecin|docteur|dentiste|hopital|malade", "🩺"], ["sport|gym|muscu|foot|tennis|course|running", "🏃"], ["piscine|natation|nage", "🏊"], ["velo", "🚲"],
  ["rando|montagne|foret|balade|nature", "🥾"], ["ski|neige", "⛷️"], ["plage|mer|ete", "🏖️"], ["cine|film", "🎬"], ["serie|tele", "📺"], ["concert|musique|festival", "🎵"], ["expo|musee|art|culture", "🖼️"], ["theatre|spectacle", "🎭"], ["livre|lecture|bd|manga", "📚"], ["jeu", "🎮"],
  ["anniv", "🎂"], ["fete|soiree|nouvel an", "🎉"], ["bar|apero|biere|verre", "🍻"], ["mariage", "💍"], ["noel", "🎄"], ["naissance|bebe|enfant", "👶"], ["shopping|achat|courses", "🛍️"], ["maison|menage|appart|bricolage", "🧹"], ["demenagement|carton", "📦"], ["train|gare", "🚆"], ["voiture|route", "🚗"],
  ["chat", "🐈"], ["chien", "🐕"], ["ecole|etude|cours|examen|formation", "🎓"], ["photo", "📷"], ["cuisine|recette", "🍳"], ["coiffeur", "💇"], ["admin|papier|impot", "📄"], ["sortie", "🌆"], ["repos|dodo|canape", "🛋️"], ["jardin|plante", "🌱"]];
const devinerEmoji = n => DEVINE.find(([r]) => new RegExp(`(^|[^a-z])(${r})`).test(simple(n)))?.[1] || "🏷️";
const premierEmoji = s => [...new Intl.Segmenter("fr", { granularity: "grapheme" }).segment(s.trim())][0]?.segment || "";
const sing = n => simple(n).replace(/[sx]\b/g, "");   // "resto" = "Restos"
const memeTag = n => n in C.tags ? n : Object.keys(C.tags).find(t => sing(t) === sing(n));
function creerTag(n) {
  n = n.replace(/[,;]/g, " ").replace(/\s+/g, " ").trim().slice(0, 30);
  if (!n) return "";
  const v = memeTag(n);
  if (!v) sauverTags({ [n]: devinerEmoji(n) });
  return v || n;
}
function usagesTags() { const u = {}; for (const o of [...J.values(), ...D.values()]) o.g.forEach(n => { u[n] = (u[n] || 0) + 1; }); return u; }
// Tag editor used by the bubble and the À dater form. lire() → string[], ecrire(string[])
function brancherTags(z, lire, ecrire) {
  z.className = "tags";
  z.innerHTML = `<span class="l" style="display:contents"></span><input placeholder="Tags" aria-label="Ajouter un tag" maxlength="30" enterkeyhint="done"><div class="sugg" hidden></div>`;
  const [l, i, s] = z.children, u = usagesTags();
  const puces = () => { l.innerHTML = lire().map(n => `<button type="button" class="tag" data-ot="${esc(n)}" aria-label="Enlever ${esc(n)}">${esc(C.tags[n] || "")} ${esc(n)}</button>`).join(""); };
  const proposer = () => {
    const q = simple(i.value), p = Object.keys(C.tags).filter(n => !lire().includes(n) && simple(n).includes(q)).sort((a, b) => (simple(b).startsWith(q) - simple(a).startsWith(q)) || (u[b] || 0) - (u[a] || 0)).slice(0, 6);
    s.innerHTML = p.map(n => `<button type="button" class="tag" data-pt="${esc(n)}" style="padding:0 9px">${esc(C.tags[n])} ${esc(n)}</button>`).join("");
    s.querySelectorAll("button").forEach(b => b.classList.add("prop"));
    s.hidden = !p.length || document.activeElement !== i;
  };
  const ajouter = n => { n = creerTag(n); i.value = ""; if (n && !lire().includes(n)) ecrire([...lire(), n]); puces(); proposer(); };
  i.onfocus = proposer;
  i.oninput = () => { if (/[,;]$/.test(i.value)) ajouter(i.value); else proposer(); };
  i.onkeydown = e => {
    if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); if (i.value.trim()) ajouter(i.value); }
    if (e.key === "Backspace" && !i.value && lire().length) { ecrire(lire().slice(0, -1)); puces(); proposer(); }
  };
  i.onblur = () => { if (i.value.trim()) ajouter(i.value); s.hidden = true; };
  s.onpointerdown = e => { e.preventDefault(); const b = e.target.closest("[data-pt]"); if (b) { i.value = ""; ajouter(b.dataset.pt); } };   // before blur
  l.onclick = e => { const b = e.target.closest("[data-ot]"); if (b) { ecrire(lire().filter(n => n !== b.dataset.ot)); puces(); } };
  puces();
}

// ---------- 5. Bulle d'une case ----------
let bulle = null;        // { k, el, c, src }
let attente = "", minuterie = 0;   // key typed but not written yet
function envoyer() { clearTimeout(minuterie); if (!attente) return; const k = attente; attente = ""; ecrireJours({ [k]: J.get(k) || null }); }
document.addEventListener("visibilitychange", () => { if (document.hidden) envoyer(); });
function modifier(k, champs, anime) {
  const av = J.get(k), o = normCase({ ...(av || {}), ...champs, auto: false, m: Date.now() });
  // Emptied: gone, unless a state was chosen on an empty cell
  vide(o) && !("s" in champs) ? J.delete(k) : J.set(k, o);
  if (attente && attente !== k) envoyer();
  attente = k; clearTimeout(minuterie); minuterie = setTimeout(envoyer, 700);
  majCase(k, anime ?? (!av && J.has(k)));
  colorerBulle();
}
function quitterCase() {
  if (!bulle) return;
  envoyer();
  if (!J.has(bulle.k) && bulle.src.length) ignorer(bulle.src);   // erased by hand: Médiathèque must not put it back
  casePresente(bulle.k)?.classList.remove("sel");
}
function voisin(k, sens) {   // +1 / -1 = day (same year, then next/previous year), "an" = next year
  let [a, m, j] = decoupe(k);
  if (sens === "an") { do a++; while (a <= C.a && !existe(a, m, j)); return a <= C.a ? cle(a, m, j) : null; }
  const d = new Date(a, m - 1, j + sens);
  return d.getFullYear() >= C.de && d.getFullYear() <= C.a ? cle(d.getFullYear(), d.getMonth() + 1, d.getDate()) : null;
}
function ouvrirBulle(k, clavier) {
  if (!k || !peutEcrire()) return;
  if (bulle) quitterCase();
  else {
    const el = elem("bulle");
    const c = couche(el, { fonce: false, avant: () => { quitterCase(); bulle = null; } });   // outside tap only closes (user choice): no jump to the cell underneath
    bulle = { el, c };
  }
  bulle.k = k; bulle.src = [...(J.get(k)?.src || [])];
  const [, m, j] = decoupe(k), z = $("m").getBoundingClientRect(), r = casePresente(k)?.getBoundingClientRect();
  if (!r || r.top < z.top + 30 || r.bottom > z.top + z.height * .55) allerA(m, j, true);
  casePresente(k)?.classList.add("sel");
  remplirBulle();
  // Phone: a filled cell is mostly opened to read, so no keyboard
  if (clavier || !J.get(k)?.t || matchMedia("(pointer:fine)").matches) { const t = bulle.el.querySelector(".t"); t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); }
}
function remplirBulle() {
  const { k, el } = bulle, o = () => J.get(k) || { t: "", d: "", g: [], s: "" }, dem = voisin(k, 1);
  const prop = proposes(k);
  el.innerHTML = `<div class="bt"><span>${dateLongue(k)}</span><button class="ic" type="button" data-b="effacer" aria-label="Effacer">${ic("gomme")}</button>${btnX}</div>
    ${htmlEvts(evts(k))}<div class="champs"><textarea class="t" rows="1" placeholder="Ce jour-là…" aria-label="Titre" enterkeyhint="next"></textarea><textarea class="d" rows="1" placeholder="Détails" aria-label="Détails"></textarea></div>
    ${prop.length ? `<div class="media">${prop.map((e, i) => `<button type="button" data-ev="${i}">${ic("film")}<span class="tx">${esc(e.texte)}</span>${ic("plus")}</button>`).join("")}</div>` : ""}
    <div class="z"></div>
    <div class="etats">${C.etats.map(e => `<button type="button" class="c-${e.coul}" data-s="${esc(e.id)}">${esc(e.nom)}</button>`).join("")}</div>
    <div class="act"><button type="button" class="large" data-b="recopier">Recopier au lendemain</button><button type="button" data-b="haut" aria-label="Jour précédent">${ic("haut")}</button><button type="button" data-b="bas" aria-label="Jour suivant">${ic("bas")}</button><button type="button" data-b="an" aria-label="Année suivante">Année${ic("droite")}</button></div>`;
  const t = el.querySelector(".t"), d = el.querySelector(".d");
  t.value = o().t; d.value = o().d;
  t.oninput = () => { if (t.value.includes("\n")) t.value = t.value.replace(/\n+/g, " "); modifier(k, { t: t.value }); placerBulle(); };
  d.oninput = () => { modifier(k, { d: d.value }); placerBulle(); };
  t.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); if (dem) ouvrirBulle(dem, true); else bulle.c.fermer(); } };
  brancherTags(el.querySelector(".z"), () => o().g, g => modifier(k, { g }));
  el.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.s) {
      const av = J.get(k);
      if (av && av.s === b.dataset.s && vide(av)) { modifier(k, { s: "" }); J.delete(k); majCase(k); colorerBulle(); }   // same state again on an empty cell = undo
      else { modifier(k, { s: b.dataset.s }, true); vibre(8); }
    }
    if (b.dataset.ev) {
      const ev = prop[b.dataset.ev], av = J.get(k);
      modifier(k, { t: av?.t ? `${av.t} · ${ev.texte}` : ev.texte, src: [...(av?.src || []), ev.id] });
      bulle.src = []; remplirBulle();
    }
    const q = b.dataset.b;
    if (q === "haut") ouvrirBulle(voisin(k, -1)); if (q === "bas") ouvrirBulle(dem); if (q === "an") ouvrirBulle(voisin(k, "an"));
    if (q === "effacer") effacer(k);
    if (q === "recopier") recopier(k, dem);
  };
  colorerBulle(); placerBulle();
}
function colorerBulle() {
  if (!bulle) return;
  const { el, k } = bulle, o = J.get(k), dem = voisin(k, 1), od = dem && J.get(dem), f = n => el.querySelector(`[data-b="${n}"]`);
  el.querySelector(".champs").className = "champs" + (o ? " " + coulDe(o) : "");
  el.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", !!o && b.dataset.s === etatDe(o)));
  f("effacer").style.visibility = o ? "" : "hidden";
  f("recopier").disabled = !o || !dem || (!!od && !od.auto);
  f("haut").disabled = !voisin(k, -1); f("bas").disabled = !dem; f("an").disabled = !voisin(k, "an");
}
function placerBulle() {
  if (!bulle) return;
  const s = bulle.el.style, r = casePresente(bulle.k)?.getBoundingClientRect(), v = window.visualViewport, haut = v ? v.offsetTop : 0, bas = haut + (v ? v.height : innerHeight);
  const w = Math.min(innerWidth - 12, 390);
  s.width = w + "px";
  s.left = Math.max(6, Math.min(r ? r.left : 6, innerWidth - w - 6)) + "px";
  const h = bulle.el.offsetHeight, y = !r ? haut + 40 : r.bottom + 4 + h <= bas - 4 ? r.bottom + 4 : r.top - h - 4 >= haut + 4 ? r.top - h - 4 : bas - h - 4;
  s.top = Math.max(haut + 4, y) + "px";
}
function effacer(k) {
  envoyer();
  const av = J.get(k); if (!av) return;
  ecrireJours({ [k]: null }); ignorer(av.src);
  if (bulle) { bulle.src = []; bulle.c.fermer(); }
  majCase(k);
  toast("Case effacée", "Annuler", () => { if (!J.has(k)) { ecrireJours({ [k]: av }); ignorer(av.src, false); majCase(k, true); } });
}
function recopier(k, dem) {
  envoyer();
  const o = J.get(k), od = J.get(dem);
  // Next day filled only by Médiathèque: both texts are kept
  ecrireJours({ [dem]: { t: od ? [o.t, od.t].filter(Boolean).join(" · ") : o.t, d: "", g: o.g, s: o.s, src: od?.src || [] } });
  ouvrirBulle(dem); majCase(dem, true);
}

// ---------- 6. À dater ----------
let ecranDater = null;
const quandTexte = o => [o.jour || "", o.mois ? (o.jour ? MC : MOIS)[o.mois - 1] : "", o.an || ""].filter(Boolean).join(" ") || "Sans date";
const trisDater = () => [...D].sort(([, a], [, b]) => (a.an || 9999) - (b.an || 9999) || (a.mois || 13) - (b.mois || 13) || (a.jour || 32) - (b.jour || 32) || a.m - b.m);
function majDater() { ecranDater?.redessiner(); }
function ouvrirDater() {
  const p = elem("pop", `<div class="bt"><span>À dater</span><button class="ic" type="button" data-b="plus" aria-label="Ajouter">${ic("plus")}</button>${btnX}</div><div style="padding:0 8px 6px"><input class="btn" style="width:100%;cursor:text" type="search" placeholder="Chercher" aria-label="Chercher dans À dater"></div><div class="corps"></div>`);
  const q = p.querySelector("input");
  const c = couche(p, { avant: () => { ecranDater = null; } });
  c.redessiner = () => {
    const s = simple(q.value), l = trisDater().filter(([, o]) => simple(`${o.t} ${o.d} ${o.g.join(" ")} ${quandTexte(o)}`).includes(s));
    q.parentElement.hidden = D.size < 9;
    p.lastElementChild.innerHTML = l.map(([id, o]) => `<button type="button" class="ligne" data-id="${esc(id)}"><span class="q">${esc(quandTexte(o))}</span>${o.auto ? `<i class="pt c-${AUTO.coul}"></i>` : ""}<span class="tx">${esc(o.t || o.d)}</span><span class="em">${esc(emojis(o.g).slice(0, 2).join(""))}</span></button>`).join("") || `<div class="rien">${D.size ? "Rien trouvé" : "Rien à dater"}</div>`;
  };
  q.oninput = c.redessiner;
  p.onclick = e => { const b = e.target.closest("[data-id]"); if (b) formDater(b.dataset.id); if (e.target.closest('[data-b="plus"]')) formDater(null); };
  ecranDater = c; c.redessiner();
}
function formDater(id) {
  if (!peutEcrire()) return;
  const neuf = !id; id ||= nouvelId();
  let o = normDater(D.get(id) || {}), touche = false;
  const p = elem("pop form", `<div class="bt"><span>${neuf ? "Nouvel événement" : "À dater"}</span>${neuf ? "" : `<button class="ic" type="button" data-b="suppr" aria-label="Supprimer">${ic("gomme")}</button>`}${btnX}</div>
    <div class="corps"><div class="champs"><textarea class="t" rows="1" placeholder="Quoi ?" aria-label="Titre" enterkeyhint="done"></textarea><textarea class="d" rows="2" placeholder="Détails, indices…" aria-label="Détails"></textarea></div>
    <div class="quand"><input class="j" inputmode="numeric" maxlength="2" placeholder="Jour" aria-label="Jour"><select class="mo" aria-label="Mois"><option value="0">Mois ?</option>${MOIS.map((m, i) => `<option value="${i + 1}">${maj1(m)}</option>`).join("")}</select><input class="an" inputmode="numeric" maxlength="4" placeholder="Année" aria-label="Année"></div>
    <div class="z"></div><div class="pied"><button type="button" class="btn plein" data-b="placer"></button></div></div>`);
  const f = s => p.querySelector(s), t = f(".t"), d = f(".d"), jo = f(".j"), mo = f(".mo"), an = f(".an"), placer = f('[data-b="placer"]');
  const garder = () => { if (!touche) return; touche = false; vide(o) ? D.has(id) && ecrireDater(id, null) : ecrireDater(id, { ...o, auto: false, m: Date.now() }); majDater(); };
  const c = couche(p, { avant: garder });
  t.value = o.t; d.value = o.d; jo.value = o.jour || ""; mo.value = o.mois; an.value = o.an || "";
  const k = () => o.an > 1900 && o.an < 2200 && existe(o.an, o.mois, o.jour) ? cle(o.an, o.mois, o.jour) : null;
  const lire = () => { touche = true; o = { ...o, t: t.value.replace(/\n+/g, " "), d: d.value, jour: Math.min(31, +jo.value || 0), mois: +mo.value, an: +an.value || 0 }; voir(); };
  const voir = () => { placer.disabled = !k() || vide(o); placer.textContent = k() ? `Placer : ${dateLongue(k())}` : "Placer (date complète)"; };
  [t, d, jo, an].forEach(x => { x.oninput = lire; }); mo.onchange = lire;
  t.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); c.fermer(); } };
  brancherTags(f(".z"), () => o.g, g => { o = { ...o, g }; touche = true; });
  f('[data-b="suppr"]')?.addEventListener("click", () => {
    touche = false; const av = D.get(id); c.fermer(); if (!av) return;
    ecrireDater(id, null); ignorer(av.src); majDater();
    toast("Événement supprimé", "Annuler", () => { ecrireDater(id, av); ignorer(av.src, false); majDater(); });
  });
  placer.onclick = async () => {
    const key = k(), av = J.get(key), [a, m, j] = decoupe(key);
    if (av && !av.auto && await demander(`${dateLongue(key)} contient déjà « ${av.t || ETAT(av.s)?.nom || ""} ».`, [["Ajouter à la suite", "oui", "plein"]]) !== "oui") return;
    if ((a < C.de || a > C.a) && await demander(`${a} n'est pas affichée.`, [[`Afficher ${Math.min(a, C.de)} à ${Math.max(a, C.a)}`, "oui", "plein"]]) !== "oui") return;
    touche = false;
    const avantD = D.get(id), de = C.de, fin = C.a;
    c.fermer(); ecranDater?.fermer();
    if (a < C.de || a > C.a) { sauverConfig({ de: Math.min(a, C.de), a: Math.max(a, C.a) }); dessiner(); }
    const lie = av && !vide(av);
    ecrireJours({ [key]: { t: [av?.t, o.t].filter(Boolean).join(" · "), d: [av?.d, o.d].filter(Boolean).join("\n"), g: [...(av?.g || []), ...o.g], s: lie && !av.auto ? av.s : (ETAT("d") || C.etats[0]).id, src: [...(av?.src || []), ...o.src] } });
    if (avantD) ecrireDater(id, null);
    allerA(m, j, true); majCase(key, true);
    toast("Placé", "Annuler", () => { ecrireJours({ [key]: av || null }); ecrireDater(id, avantD || o); if (de !== C.de || fin !== C.a) { sauverConfig({ de, a: fin }); dessiner(); } else majCase(key); });
  };
  voir(); if (neuf) t.focus();
}

// ---------- 7. Recherche + vue d'ensemble ----------
let coucheRes = null;
function chercher() {
  const q = simple($("q").value);
  if (q.length < 2) { coucheRes?.fermer(); return; }
  const mots = q.split(/\s+/), ok = o => { const s = simple(`${o.t} ${o.d} ${o.g.join(" ")}`); return mots.every(m => s.includes(m)); };
  const l = [...J].filter(([, o]) => ok(o)).sort(([a], [b]) => b.localeCompare(a)), n = l.length, dd = trisDater().filter(([, o]) => ok(o));
  const html = dd.map(([id, o]) => `<button type="button" class="ligne" data-id="${esc(id)}"><span class="q">À dater</span><span class="tx">${esc(o.t || o.d)}</span></button>`).join("")
    + l.slice(0, 150).map(([k, o]) => `<button type="button" class="ligne" data-k="${k}"><i class="pt ${coulDe(o)}"></i><span class="q">${dateCourte(k)}</span><span class="tx">${esc(o.t || o.d || o.g.join(", "))}</span><span class="em">${esc(emojis(o.g).slice(0, 2).join(""))}</span></button>`).join("")
    + (n > 150 ? `<div class="rien">150 premiers sur ${n}</div>` : "") || `<div class="rien">Rien trouvé</div>`;
  if (!coucheRes) {
    const p = elem("pop res");
    coucheRes = couche(p, { fonce: false, avant: () => { coucheRes = null; $("q").value = ""; } });
    coucheRes.el.style.top = document.querySelector(".l1").getBoundingClientRect().bottom + "px"; p.style.position = "absolute"; p.style.top = "2px";   // search box stays reachable
    p.onclick = e => { const b = e.target.closest("button"); if (!b) return; const { k, id } = b.dataset; coucheRes.fermer(); if (id) return formDater(id); montrer(k); };
  }
  coucheRes.contenu.innerHTML = html;
}
$("q").oninput = chercher;
function montrer(k) {
  const [a, m, j] = decoupe(k);
  if (a < C.de || a > C.a) return toast(`Année ${a} : à ajouter dans Réglages`);
  allerA(m, j, true); ouvrirBulle(k);
}
function ouvrirEnsemble() {
  ecran("Vue d'ensemble", (z, c) => {
    z.innerHTML = annees().reverse().map(a => `<section><h3>${a}<span>${Math.round(taux([a]) * 100)} %</span></h3><div class="mg">${MOIS.map((x, i) => `<small>${x[0].toUpperCase()}</small>` + Array.from({ length: 31 }, (_, n) => {
      const k = cle(a, i + 1, n + 1); return existe(a, i + 1, n + 1) ? `<button type="button" data-k="${k}" class="${J.has(k) ? coulDe(J.get(k)) : ""}" title="${dateCourte(k)}" aria-label="${dateCourte(k)}"></button>` : "<i></i>"; }).join("")).join("")}</div></section>`).join("");
    z.onclick = e => { const b = e.target.closest("[data-k]"); if (b) { c.fermer(); montrer(b.dataset.k); } };
  }, "ens");
}

// ---------- 8. Médiathèque (read only) ----------
// Events: { id, k: "AAAA-MM-JJ" | mois: "AAAA-MM", texte }. Exact day → empty cell filled (auto) or offered in the bubble; month → À dater.
let EV = [];
try { EV = JSON.parse(localStorage.getItem(MODE_DEMO ? "rewind-demo-media" : "rewind-media")) || []; } catch (e) {}
const VERBES = { film: "Vu", court: "Vu", serie: "Vu", jeu: "Joué", livre: "Lu" };
const bout = s => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s); return m && existe(+m[1], +m[2], +(m[3] || 1)) ? (m[3] ? { k: s } : { mois: s }) : null; };   // year only, childhood: ignored
// Médiathèque stores a season (« été 2024 ») as a 3-month range starting Mar/Jun/Sep/Dec: too vague
const estSaison = (x, y) => { const p = /^(\d{4})-(03|06|09|12)$/.exec(x), q = /^(\d{4})-(\d{2})$/.exec(y); return !!p && !!q && (+q[1] * 12 + +q[2]) - (+p[1] * 12 + +p[2]) === 2; };
function evenements(medias) {
  const l = [];
  for (const x of medias) {
    if (x.aVerifier || !x.titre || !VERBES[x.type]) continue;
    const suivi = x.type === "serie" && x.saisons?.actif && Array.isArray(x.saisons.liste);
    const lots = [[x.titre, "", x.passages, x.statut], ...(suivi ? x.saisons.liste.map(s => [`${x.titre} S${s.n}`, `-s${s.n}`, s.passages, s.statut]) : [])];
    for (const [titre, suf, passages, statut] of lots) for (const p of new Set(Array.isArray(passages) ? passages.map(String) : [])) {
      const pose = (b, role, verbe) => b && l.push({ id: `${x.id}${suf}_${b.k || b.mois}_${role}`.replace(/\//g, "-"), ...b, verbe, titre, texte: `${verbe} : ${titre}` });
      const fini = statut === "abandon" || statut === "arrete" ? "Arrêté" : "Fini";
      if (!p.includes("/")) { pose(bout(p), "f", VERBES[x.type]); continue; }
      const [de, a] = p.split("/");
      if (a && estSaison(de, a)) continue;
      if (de === a) { pose(bout(a), "f", fini === "Fini" ? VERBES[x.type] : fini); continue; }
      pose(bout(de), "d", "Commencé"); if (a) pose(bout(a), "f", fini);
    }
  }
  return l;
}
const texteAuto = l => { const v = {}; l.forEach(e => (v[e.verbe] ??= []).push(e.titre)); return Object.entries(v).map(([x, t]) => `${x} : ${t.join(", ")}`).join(" · "); };
const prisAilleurs = () => new Set([...C.ignores, ...[...J.values(), ...D.values()].filter(o => !o.auto).flatMap(o => o.src)]);
function proposes(k) {
  if (!C.media) return [];
  const o = J.get(k); if (!o || o.auto) return [];
  const p = prisAilleurs(); return EV.filter(e => e.k === k && !p.has(e.id));
}
function appliquerMedia() {
  if (!C.media) return 0;
  const pris = prisAilleurs(), parJour = {}, voulusD = new Map(), jours = {};
  for (const e of EV) {
    if (pris.has(e.id)) continue;
    if (e.k) (parJour[e.k] ??= []).push(e);
    else { const a = +e.mois.slice(0, 4); if (a >= C.de && a <= C.a) voulusD.set("m_" + e.id, e); }
  }
  const memes = (o, l) => o.src.length === l.length && l.every(e => o.src.includes(e.id)) && o.t === texteAuto(l);
  for (const [k, o] of J) if (o.auto && k !== bulle?.k) { const l = parJour[k]; if (!l) jours[k] = null; else if (!memes(o, l)) jours[k] = { ...o, t: texteAuto(l), src: l.map(e => e.id), m: Date.now() }; }
  for (const [k, l] of Object.entries(parJour)) { const a = +k.slice(0, 4); if (!J.has(k) && k !== bulle?.k && a >= C.de && a <= C.a) jours[k] = { t: texteAuto(l), auto: true, src: l.map(e => e.id), s: (ETAT("p") || C.etats[0]).id }; }
  const ks = Object.keys(jours);
  if (ks.length) { ecrireJours(jours); ks.length > 60 ? dessiner() : ks.forEach(k => majCase(k, true)); }
  let n = 0;
  for (const [id, o] of [...D]) if (o.auto && !voulusD.has(id)) { ecrireDater(id, null); n++; }
  for (const [id, e] of voulusD) if (D.get(id)?.t !== e.texte && (!D.has(id) || D.get(id).auto)) { ecrireDater(id, { t: e.texte, an: +e.mois.slice(0, 4), mois: +e.mois.slice(5), auto: true, src: [e.id] }); n++; }
  if (n) majDater();
  return ks.length + n;
}
// REST value → JS
const val = v => "arrayValue" in v ? (v.arrayValue.values || []).map(val) : "mapValue" in v ? champs(v.mapValue.fields) : "integerValue" in v || "doubleValue" in v ? +(v.integerValue ?? v.doubleValue) : Object.values(v)[0];
const champs = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
let mediaLu = 0, mediaEnCours = false;
// REST rather than the SDK: Médiathèque docs embed poster images; only REST can ask for a few fields
async function lireMedia() {
  const jeton = await auth.currentUser.getIdToken(), l = [];
  let page = "";
  do {
    const u = new URL(`https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/users/${uid}/app-mediatheque/donnees/medias`);
    ["titre", "type", "statut", "passages", "aVerifier", "saisons.actif", "saisons.liste"].forEach(c => u.searchParams.append("mask.fieldPaths", c));
    u.searchParams.set("pageSize", "300"); if (page) u.searchParams.set("pageToken", page);
    const r = await fetch(u, { headers: { Authorization: "Bearer " + jeton } });
    if (!r.ok) throw new Error("Médiathèque " + r.status);
    const d = await r.json();
    (d.documents || []).forEach(x => l.push({ ...champs(x.fields), id: x.name.split("/").pop() }));
    page = d.nextPageToken || "";
  } while (page);
  return l;
}
async function lancerMedia(force) {
  if (MODE_DEMO) { if (force) toast(appliquerMedia() ? "Médiathèque à jour" : "Rien de nouveau"); return; }
  if (!C.media || mediaEnCours || !tousVrais(serveur) || !navigator.onLine) { if (force) toast("Pas de réseau"); return; }
  if (!force && Date.now() - mediaLu < 36e5) return;
  mediaEnCours = true; mediaLu = Date.now();
  try {
    const l = await lireMedia();
    if (l.length) {   // empty answer = suspicious: never clean up from it
      EV = evenements(l);
      try { localStorage.setItem("rewind-media", JSON.stringify(EV)); } catch (e) {}
      const n = appliquerMedia();
      if (force) toast(n ? "Médiathèque à jour" : "Rien de nouveau");
    } else if (force) toast("Médiathèque vide");
  } catch (e) { console.error(e); mediaLu = 0; if (force) toast("Médiathèque injoignable"); }
  mediaEnCours = false;
}

// ---------- 9. Réglages ----------
ReglagesCommuns.init({
  appli: NOM_APPLI, nom: "Rewind", version: VERSION,
  theme: { lire: () => R.theme, changer: v => { regler("theme", v); window.appliquerTheme(v); } },
  notes: () => { if (peutEcrire()) NotesIdees.ouvrir(C.idees, t => sauverConfig({ idees: t })); },
  excel: { exporter, importer: () => { if (peutEcrire()) choisirFichier(importer); } },
  compte: { info: () => compteInfo, synchro: blocSynchro, deconnecter: MODE_DEMO ? null : async () => { envoyer(); await signOut(auth); location.reload(); } },
  reinit: { cles: ["rewind-reglages"] }, apres: majSynchro, pret: () => MODE_DEMO || tousVrais(recu)
});
let ecranReg = null;
function ouvrirReglages() {
  const borne = (de, a) => () => { if (!peutEcrire()) return; sauverConfig({ de, a }); dessiner(); appliquerMedia(); ecranReg.redessiner(); };
  ecranReg = ecran("Réglages", z => ReglagesCommuns.dessiner(z, {
    avant: [
      { titre: "Années", note: `${C.de} à ${C.a}`, lignes: [{ boutons: [[`+ ${C.de - 1}`, borne(C.de - 1, C.a)], ...(C.a > C.de ? [[`− ${C.de}`, borne(C.de + 1, C.a)], [`− ${C.a}`, borne(C.de, C.a - 1)]] : []), [`+ ${C.a + 1}`, borne(C.de, C.a + 1)]] }] },
      { titre: "Cases", lignes: [{ nom: "États", valeur: String(C.etats.length), ouvrir: ouvrirEtats }, { nom: "Tags", valeur: String(Object.keys(C.tags).length), ouvrir: ouvrirTags }] },
      { titre: "Médiathèque", lignes: [
        { nom: "Reprendre films, séries, jeux, livres", interrupteur: true, lire: () => C.media, changer: v => { sauverConfig({ media: v }); if (v) lancerMedia(true); } },
        { cache: !C.media, boutons: [["Actualiser", () => lancerMedia(true)]] }] }
    ],
    affichage: [
      { nom: "Animations", choix: [["completes", "Complètes"], ["simples", "Simples"]], lire: () => R.animations, changer: v => { regler("animations", v); document.documentElement.classList.toggle("anim-simples", v === "simples"); } },
      navigator.vibrate ? { nom: "Vibration", interrupteur: true, lire: () => R.vibration, changer: v => regler("vibration", v) } : null
    ]
  }));
}
const compter = f => [...J.values()].filter(f).length;
function ouvrirEtats() {
  const e = ecran("États", (z, c) => {
    z.innerHTML = C.etats.map(x => `<button type="button" class="ligne" data-id="${esc(x.id)}"><i class="pt c-${x.coul}"></i><span class="tx">${esc(x.nom)}</span><span class="n">${compter(o => o.s === x.id) || ""}</span>${ic("chevron")}</button>`).join("")
      + (C.etats.length < 8 ? `<button type="button" class="ligne" data-id="">${ic("plus")}<span class="tx">Ajouter</span></button>` : "");
    z.onclick = ev => { const b = ev.target.closest("[data-id]"); if (b) formEtat(b.dataset.id, () => { c.redessiner(); dessinerTout(); ecranReg?.redessiner(); }); };
  });
  return e;
}
function formEtat(id, apres) {
  if (!peutEcrire()) return;
  const x = ETAT(id) || { nom: "", coul: Object.keys(PALETTE).find(k => !C.etats.some(e => e.coul === k)) || "bleu" };
  let co = x.coul;
  const p = elem("pop form", `<div class="bt"><span>${id ? "État" : "Nouvel état"}</span>${id && C.etats.length > 1 ? `<button type="button" class="ic" data-b="suppr" aria-label="Supprimer">${ic("gomme")}</button>` : ""}${btnX}</div><div class="corps"><input class="nom" maxlength="16" placeholder="Nom" aria-label="Nom" value="${esc(x.nom)}"><div class="pal">${Object.entries(PALETTE).map(([k, [n]]) => `<button type="button" class="c-${k}" data-c="${k}" aria-label="${n}" aria-pressed="${k === co}"></button>`).join("")}</div><div class="pied"><button type="button" class="btn plein" data-b="ok">Enregistrer</button></div></div>`);
  const c = couche(p), nom = p.querySelector("input");
  p.onclick = async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.c) { co = b.dataset.c; p.querySelectorAll("[data-c]").forEach(y => y.setAttribute("aria-pressed", y === b)); }
    if (b.dataset.b === "ok") {
      const n = nom.value.trim(); if (!n) return nom.focus();
      sauverConfig({ etats: id ? C.etats.map(y => y.id === id ? { id, nom: n, coul: co } : y) : [...C.etats, { id: nouvelId(), nom: n, coul: co }] });
      c.fermer(); apres();
    }
    if (b.dataset.b === "suppr") {
      const ks = [...J].filter(([, o]) => o.s === id);
      let vers = "";
      if (ks.length) { vers = await demander(`« ${x.nom} » est utilisé ${ks.length} fois. Le remplacer par :`, C.etats.filter(y => y.id !== id).map(y => [y.nom, y.id, "c-" + y.coul])); if (!vers) return; }
      ecrireJours(Object.fromEntries(ks.map(([k, o]) => [k, { ...o, s: vers }])));
      sauverConfig({ etats: C.etats.filter(y => y.id !== id) });
      c.fermer(); apres();
    }
  };
  if (!id) nom.focus();
}
function ouvrirTags() {
  ecran("Tags", (z, c) => {
    const u = usagesTags(), l = Object.keys(C.tags).sort((a, b) => (u[b] || 0) - (u[a] || 0) || a.localeCompare(b, "fr"));
    z.innerHTML = l.map(n => `<button type="button" class="ligne" data-n="${esc(n)}"><span>${esc(C.tags[n])}</span><span class="tx">${esc(n)}</span><span class="n">${u[n] || ""}</span>${ic("chevron")}</button>`).join("") || `<div class="rien">Les tags créés dans les cases apparaîtront ici</div>`;
    z.onclick = e => { const b = e.target.closest("[data-n]"); if (b) formTag(b.dataset.n, () => { c.redessiner(); dessiner(); ecranReg?.redessiner(); }); };
  });
}
function changerTag(n, vers) {   // rename, merge into an existing one, or remove (vers = "")
  const g = o => listeT(o.g.map(x => x === n ? vers : x));
  ecrireJours(Object.fromEntries([...J].filter(([, o]) => o.g.includes(n)).map(([k, o]) => [k, { ...o, g: g(o) }]).map(([k, o]) => [k, vide(o) ? null : o])));
  [...D].filter(([, o]) => o.g.includes(n)).forEach(([id, o]) => ecrireDater(id, { ...o, g: g(o) }));
}
function formTag(n, apres) {
  if (!peutEcrire()) return;
  const p = elem("pop form", `<div class="bt"><span>Tag</span><button type="button" class="ic" data-b="suppr" aria-label="Supprimer">${ic("gomme")}</button>${btnX}</div><div class="corps"><div style="display:grid;grid-template-columns:56px 1fr;gap:6px"><input class="nom e" aria-label="Emoji" style="text-align:center" value="${esc(C.tags[n])}"><input class="nom n" aria-label="Nom" maxlength="30" value="${esc(n)}"></div><div class="pied"><button type="button" class="btn plein" data-b="ok">Enregistrer</button></div></div>`);
  const c = couche(p), em = p.querySelector(".e");
  em.onfocus = () => em.select();
  p.onclick = async e => {
    const q = e.target.closest("[data-b]")?.dataset.b;
    if (q === "ok") {
      const nv = p.querySelector("input.n").value.replace(/[,;]/g, " ").trim(), e2 = premierEmoji(em.value) || devinerEmoji(nv); if (!nv) return;
      const autre = Object.keys(C.tags).find(t => t !== n && simple(t) === simple(nv)), vers = autre || nv;
      if (autre && await demander(`« ${autre} » existe déjà.`, [["Fusionner les deux", "oui", "plein"]]) !== "oui") return;
      if (vers !== n) changerTag(n, vers);
      sauverTags({ ...(vers !== n ? { [n]: null } : {}), [vers]: autre ? C.tags[autre] : e2 });
      c.fermer(); apres();
    }
    if (q === "suppr") {
      if (usagesTags()[n] && await demander(`Enlever « ${n} » de toutes les cases ?`, [["Enlever", "oui", "danger"]]) !== "oui") return;
      changerTag(n, ""); sauverTags({ [n]: null }); c.fermer(); apres();
    }
  };
}

// ---------- 10. Excel ----------
// Calendrier + (years as columns) = for reading ; Jours, À dater, États, Tags = what the import reads. Import merges, never erases.
async function exporter() {
  try {
    envoyer();
    const X = await chargerExcelJS(), cl = new X.Workbook(), l = annees();
    const cal = ajouterFeuille(cl, "Calendrier", [{ header: "Jour", key: "j", width: 14 }, ...l.map(a => ({ header: String(a), key: "a" + a, width: 34 }))],
      JOURS.map(([m, j]) => Object.fromEntries([["j", `${j} ${MOIS[m - 1]}`], ...l.map(a => ["a" + a, J.get(cle(a, m, j))?.t || ""])])));
    cal.views = [{ state: "frozen", xSplit: 1, ySplit: 1 }];
    JOURS.forEach(([m, j], i) => l.forEach((a, c) => { const o = J.get(cle(a, m, j)); if (o) cal.getCell(i + 2, c + 2).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + PALETTE[coulDe(o).slice(2)][1].slice(1).toUpperCase() } }; }));
    const js = ajouterFeuille(cl, "Jours", [["Date", 12], ["Jour", 7], ["Titre", 44], ["Détails", 50], ["Tags", 24], ["État", 14], ["Auto", 7], ["Médiathèque", 16]].map(([h, w]) => ({ header: h, key: h, width: w })),
      [...J].sort(([a], [b]) => a.localeCompare(b)).map(([k, o]) => { const [a, m, j] = decoupe(k); return { Date: new Date(Date.UTC(a, m - 1, j)), Jour: JS[semaine(k)], Titre: o.t, "Détails": o.d, Tags: o.g.join(" ; "), "État": ETAT(o.s)?.nom || "", Auto: o.auto ? "Oui" : "", "Médiathèque": o.src.join(" ; ") }; }));
    js.getColumn("Date").numFmt = "dd/mm/yyyy";
    ajouterFeuille(cl, "À dater", [["Titre", 44], ["Détails", 50], ["Jour", 8], ["Mois", 8], ["Année", 8], ["Tags", 24], ["Auto", 7], ["Médiathèque", 16], ["Id", 16]].map(([h, w]) => ({ header: h, key: h, width: w })),
      trisDater().map(([id, o]) => ({ Titre: o.t, "Détails": o.d, Jour: o.jour || "", Mois: o.mois || "", "Année": o.an || "", Tags: o.g.join(" ; "), Auto: o.auto ? "Oui" : "", "Médiathèque": o.src.join(" ; "), Id: id })));
    ajouterFeuille(cl, "États", [["Nom", 18], ["Couleur", 12], ["Id", 14]].map(([h, w]) => ({ header: h, key: h, width: w })), C.etats.map(e => ({ Nom: e.nom, Couleur: PALETTE[e.coul][0], Id: e.id })));
    ajouterFeuille(cl, "Tags", [["Emoji", 8], ["Tag", 26]].map(([h, w]) => ({ header: h, key: h, width: w })), Object.entries(C.tags).map(([n, e]) => ({ Emoji: e, Tag: n })));
    await telechargerClasseur(cl, NOM_APPLI);
    return true;
  } catch (e) { console.error(e); toast("Export impossible (réseau ?)"); return false; }
}
function choisirFichier(suite) {
  const i = document.createElement("input"); i.type = "file"; i.accept = ".xlsx"; i.hidden = true;
  i.onchange = () => { const f = i.files[0]; i.remove(); if (f) suite(f); };
  document.body.append(i); i.click();
}
function lignesDe(cl, nom) {
  const ws = cl.worksheets.find(w => simple(w.name) === simple(nom)), h = [], l = [];
  if (!ws) return l;
  const txt = v => v == null ? "" : v instanceof Date ? cle(v.getUTCFullYear(), v.getUTCMonth() + 1, v.getUTCDate()) : typeof v === "object" ? String(v.text ?? v.richText?.map(r => r.text).join("") ?? v.result ?? "") : String(v);
  ws.getRow(1).eachCell((c, i) => { h[i] = simple(c.text); });
  ws.eachRow((r, n) => { if (n > 1) { const o = {}; h.forEach((x, i) => { if (x) o[x] = txt(r.getCell(i).value).trim(); }); l.push(o); } });
  return l;
}
const dateLue = t => { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(t), k; if (m) k = [+m[1], +m[2], +m[3]]; else if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t))) k = [+m[3], +m[2], +m[1]]; return k && existe(...k) ? cle(...k) : ""; };
const morceaux = t => (t || "").split(/\s*;\s*/).filter(Boolean);
async function importer(fichier) {
  try {
    const cl = await lireClasseur(fichier), jours = {}, etats = [...C.etats], tags = {};
    const oui = t => simple(t) === "oui";
    for (const o of lignesDe(cl, "États")) if (o.nom) {
      const coulE = Object.keys(PALETTE).find(k => simple(PALETTE[k][0]) === simple(o.couleur)) || "gris", i = etats.findIndex(e => e.id === o.id || simple(e.nom) === simple(o.nom));
      i >= 0 ? etats[i] = { id: etats[i].id, nom: o.nom, coul: coulE } : etats.push({ id: o.id || nouvelId(), nom: o.nom, coul: coulE });
    }
    for (const o of lignesDe(cl, "Tags")) if (o.tag) tags[memeTag(o.tag) || o.tag] = premierEmoji(o.emoji || "") || devinerEmoji(o.tag);
    const lireTags = t => morceaux(t).map(n => { const v = memeTag(n) || Object.keys(tags).find(x => simple(x) === simple(n)); if (!v) tags[n] = devinerEmoji(n); return v || n; });
    let refus = 0;
    for (const o of lignesDe(cl, "Jours")) {
      const k = dateLue(o.date || "");
      if (!k) { if (o.titre || o.details) refus++; continue; }
      let s = etats.find(e => simple(e.nom) === simple(o.etat))?.id;
      if (!s && o.etat) etats.push({ id: s = nouvelId(), nom: o.etat, coul: "gris" });
      jours[k] = { t: o.titre, d: o.details, g: lireTags(o.tags), s: s || etats[0].id, auto: oui(o.auto), src: morceaux(o.mediatheque) };
    }
    const dd = lignesDe(cl, "À dater").filter(o => o.titre || o.details), n = Object.keys(jours).length;
    if (!n && !dd.length) return toast("Aucune ligne reconnue dans ce fichier");
    const ecrases = Object.entries(jours).filter(([k, o]) => J.has(k) && (J.get(k).t !== o.t || J.get(k).d !== o.d)).length;
    if (await demander(`Importer ${n} jours et ${dd.length} événements à dater ?${ecrases ? ` ${ecrases} cases différentes seront remplacées.` : ""}${refus ? ` ${refus} lignes sans date valide ignorées.` : ""}`, [["Importer", "oui", "plein"]]) !== "oui") return;
    const ans = Object.keys(jours).map(k => +k.slice(0, 4));
    sauverConfig({ etats, de: ans.reduce((a, b) => Math.min(a, b), C.de), a: ans.reduce((a, b) => Math.max(a, b), C.a) });
    sauverTags(tags); ecrireJours(jours);
    dd.forEach(o => ecrireDater(o.id || nouvelId(), { t: o.titre, d: o.details, jour: o.jour, mois: o.mois, an: o.annee, g: lireTags(o.tags), auto: oui(o.auto), src: morceaux(o.mediatheque) }));
    dessinerTout(); ecranReg?.redessiner(); toast("Import terminé");
  } catch (e) { console.error(e); toast("Import impossible : fichier illisible"); }
}

// ---------- 11. Démo (?demo : invented data, kept on this device) ----------
function demarrerDemo() {
  compteInfo = "Mode démo : données gardées sur cet appareil.";
  let d = null; try { d = JSON.parse(localStorage.getItem("rewind-demo")); } catch (e) {}
  if (d) { C = normConfig(d.C); d.J.forEach(([k, o]) => J.set(k, normCase(o))); d.D.forEach(([k, o]) => D.set(k, normDater(o))); }
  else {
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, un = l => l[r() * l.length | 0];
    C.tags = { Travail: "💼", Amis: "👥", Voyage: "✈️", Resto: "🍽️", Famille: "🏠", Culture: "🖼️" };
    const T = [["Boulot, puis courses", "Travail"], ["Télétravail", "Travail"], ["Resto japonais", "Resto", "Amis"], ["Dentiste 9 h"], ["Apéro chez Sam", "Amis"], ["Expo au Grand Palais", "Culture"], ["Repas de famille", "Famille"], ["Balade à vélo"], ["Déménagement de Léa", "Amis"]];
    for (let a = 2021; a <= 2025; a++) for (const [m, j] of JOURS) if (existe(a, m, j) && r() < .2 + (a - 2021) * .15) { const [t, ...g] = un(T), q = r(); J.set(cle(a, m, j), normCase({ t, g, s: q < .6 ? "d" : q < .8 ? "p" : "c", d: r() < .15 ? "Avec Nico et Julie, retour vers minuit." : "" })); }
    for (let j = 9; j <= 16; j++) J.set(cle(2024, 3, j), normCase({ t: "Semaine à Copenhague", g: ["Voyage"], s: "d" }));
    J.delete("2025-03-10"); J.delete("2023-03-10");
    D.set("a", normDater({ t: "Concert de jazz avec Léa", d: "C'était avant le déménagement", an: 2023, mois: 5, g: ["Culture"] })); D.set("b", normDater({ t: "Vide-grenier", an: 2022 })); D.set("c", normDater({ t: "Pique-nique au lac" }));
    EV = evenements([{ id: "f1", type: "film", titre: "Dune", passages: ["2025-03-10", "2024-03-10"] }, { id: "f2", type: "film", titre: "Alien", passages: ["2025-03-10", "2023"] }, { id: "s1", type: "serie", titre: "Severance", passages: [], saisons: { actif: true, liste: [{ n: 2, statut: "fini", passages: ["2025-02/2025-03"] }] } },
      { id: "j1", type: "jeu", titre: "Zelda", statut: "fini", passages: ["2023-03-10/2023-04-20"] }, { id: "l1", type: "livre", titre: "Le Petit Prince", passages: ["2024-06/2024-08", "enfance"] }]);
    try { localStorage.setItem("rewind-demo-media", JSON.stringify(EV)); } catch (e) {}
  }
  $("appli").hidden = false; majSynchro(); dessinerTout(); appliquerMedia();
}

// ---------- 12. Démarrage ----------
let rechargerApres = false;
$("btn-connexion").onclick = seConnecter;
document.querySelector(".l1").onclick = e => {
  const a = e.target.closest("[data-a]")?.dataset.a;
  if (a === "evenements") { regler("evenements", !R.evenements); majBoutonEvts(); dessiner(); }
  if (a === "dater") ouvrirDater(); if (a === "ensemble") ouvrirEnsemble(); if (a === "reglages") ouvrirReglages();
  if (a === "aujourdhui") { const d = new Date(); allerA(d.getMonth() + 1, d.getDate(), true); }
};
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && uid) lancerMedia(); });
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {});
  const avaitVersion = !!navigator.serviceWorker.controller; let fait = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!avaitVersion || fait) return; fait = true;
    if (couches.length) rechargerApres = true; else location.reload();
  });
}
majVue(); majBoutonEvts();
const posDepart = R.pos;
function reprendrePos() { if (posDepart) allerA(...posDepart.split("-").map(Number)); majMois(); }
if (MODE_DEMO) demarrerDemo(); else { demarrerFirebase(); dessinerTout(); }
if (MODE_DEMO) reprendrePos();
