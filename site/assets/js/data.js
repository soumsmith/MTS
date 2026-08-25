/* ==========================================================================
   Master Technology Systems — Données du site
   --------------------------------------------------------------------------
   Ce fichier centralise TOUT ce qui change souvent :
     • MTS_CONFIG  : coordonnées de l'entreprise (téléphone, e-mail, adresse…)
     • MTS_PRODUITS: le catalogue d'équipements
   Aucune connaissance technique n'est nécessaire pour le modifier : il suffit
   de respecter les guillemets et les virgules. Voir README.md.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Coordonnées de l'entreprise
   -------------------------------------------------------------------------- */
const MTS_CONFIG = {
  nom: "Master Technology Systems",
  sigle: "MTS",
  slogan: "Sécurisez vos locaux. Connectez votre activité. Digitalisez vos métiers.",

  telephone: "+225 07 48 01 12 47",
  // Numéro WhatsApp au format international, sans espace ni « + ».
  whatsapp: "2250748011247",

  // ⚠️ À REMPLACER par votre adresse e-mail professionnelle réelle.
  email: "contact@mastertechnologysystems.ci",

  adresse: "Abidjan, Plateau",
  adresseComplete: "Abidjan — Plateau, Côte d'Ivoire",
  horaires: "Lundi – Vendredi : 8h00 – 18h00 · Samedi : 9h00 – 13h00",

  // Laissez la chaîne vide ("") pour masquer une icône réseau social.
  reseaux: {
    facebook: "",
    linkedin: "",
    instagram: ""
  }
};

/* --------------------------------------------------------------------------
   2. Icônes d'interface (trait, viewBox 24×24)
   -------------------------------------------------------------------------- */
const MTS_ICONS = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M6 6 18 18M18 6 6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  cart: '<path d="M2 3h2.5l2.2 11.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L20.5 7H6"/><circle cx="9.5" cy="20" r="1.5"/><circle cx="17.5" cy="20" r="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9.5 4.6-1.2 8-4.5 8-9.5V6l-8-3Z"/>',
  shieldCheck: '<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9.5 4.6-1.2 8-4.5 8-9.5V6l-8-3Z"/><path d="m9 12 2 2 4-4.5"/>',
  camera: '<path d="M3 8h12l4 3v3l-4 3H3z"/><path d="M9 17v3M5 20h8"/>',
  network: '<rect x="3" y="14" width="6" height="6" rx="1"/><rect x="15" y="14" width="6" height="6" rx="1"/><rect x="9" y="3" width="6" height="6" rx="1"/><path d="M12 9v3M6 14v-2h12v2"/>',
  wifi: '<path d="M2.5 9a16 16 0 0 1 19 0"/><path d="M6 12.5a11 11 0 0 1 12 0"/><path d="M9.5 16a6 6 0 0 1 5 0"/><circle cx="12" cy="19.5" r="1"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="13" width="4" height="7" rx="1.5"/><rect x="18" y="13" width="4" height="7" rx="1.5"/><path d="M20 20a3 3 0 0 1-3 3h-3"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l7.3-11.3a4 4 0 0 0 4.4-3.4Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14a2 2 0 1 1 0-4 1.6 1.6 0 0 0 1.7-2.6l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3a2 2 0 1 1 4 0 1.6 1.6 0 0 0 2.6 1.7l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 21 10a2 2 0 1 1 0 4Z"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 11h6M9 15h4"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4l4 3.5V16h-8"/><circle cx="7" cy="18.5" r="1.8"/><circle cx="17" cy="18.5" r="1.8"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M14 10h4a2 2 0 0 1 2 2v9"/><path d="M8 7h2M8 11h2M8 15h2M17 14h1M17 18h1M2 21h20"/>',
  store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11v9h14v-9"/><path d="M9 20v-5h6v5"/>',
  bank: '<path d="m3 10 9-6 9 6"/><path d="M5 10v9M10 10v9M14 10v9M19 10v9M3 21h18"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 21v-7h6v7"/>',
  school: '<path d="m12 3 10 5-10 5L2 8Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6h6v15Z"/><path d="M7 21v-4M13 21v-4M18 21v-4"/>',
  hospital: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M12 8v7M8.5 11.5h7"/>',
  fire: '<path d="M12 22c4 0 6.5-2.7 6.5-6 0-4.5-4.5-5.5-4-11-3 1.5-5 4.5-5 7.5 0 1-1 1.5-1.5.5-.4-.8-.5-1.7-.5-2.5C6 12.5 5.5 14.3 5.5 16c0 3.3 2.5 6 6.5 6Z"/>',
  fingerprint: '<path d="M12 11v3a8 8 0 0 1-1 4"/><path d="M8 10a4 4 0 0 1 8 0v4c0 1-.2 2-.5 3"/><path d="M5 12a7 7 0 0 1 3-5.8"/><path d="M16 6.2A7 7 0 0 1 19 12v2"/><path d="M5 16.5c.6-1.2 1-2.5 1-4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.5a3.5 3.5 0 0 1 0 7M18 20a6.4 6.4 0 0 0-2-4.7"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
  whatsapp: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.6-4.4A8.4 8.4 0 1 1 20.5 11.6Z"/><path d="M9 9.2c.3-.6.6-.6.9-.6h.6c.2 0 .5 0 .7.6l.7 1.7c.1.3 0 .5-.1.7l-.4.5c-.1.2-.3.4-.1.7a6 6 0 0 0 2.8 2.4c.3.1.5 0 .7-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.4.4.6a1.9 1.9 0 0 1-1.3 1.5c-.5.2-1.2.2-3.3-.7a10 10 0 0 1-4.2-4c-.6-1-.8-1.8-.8-2.4A2.4 2.4 0 0 1 9 9.2Z"/>',
  facebook: '<path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.5A4.5 4.5 0 0 0 10 7v1.5H7.5V12H10v9.5h4V12h2.5l.5-3.5Z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  send: '<path d="M21 3 3 10.5l7 3 3 7Z"/><path d="m10 13.5 11-10.5"/>',
  download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  inbox: '<path d="M3 12h5l2 3h4l2-3h5"/><path d="M5 5h14l2 7v7H3v-7Z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};

/* --------------------------------------------------------------------------
   3. Illustrations produits (deux tons, viewBox 64×64)
   -------------------------------------------------------------------------- */
const N = "#14406b";  // bleu marine
const L = "#c9dbec";  // bleu clair
const O = "#f7941e";  // orange
const R = "#ee4b1e";  // rouge-orangé
const W = "#ffffff";

const MTS_ART = {
  bullet: `<path d="M30 44h4v12h-4z" fill="${N}"/><path d="M20 54h24v4H20z" fill="${N}"/>
    <rect x="8" y="18" width="38" height="16" rx="5" fill="${N}"/>
    <rect x="12" y="14" width="30" height="6" rx="3" fill="${L}"/>
    <rect x="42" y="20" width="12" height="12" rx="4" fill="${O}"/>
    <circle cx="48" cy="26" r="3.6" fill="${N}"/><circle cx="49.4" cy="24.6" r="1.2" fill="${W}"/>`,

  dome: `<path d="M12 36a20 20 0 0 1 40 0Z" fill="${N}"/>
    <rect x="8" y="36" width="48" height="7" rx="3.5" fill="${L}"/>
    <circle cx="32" cy="27" r="8" fill="${L}"/><circle cx="32" cy="27" r="5" fill="${O}"/>
    <circle cx="32" cy="27" r="2.4" fill="${N}"/><circle cx="34" cy="25" r="1.1" fill="${W}"/>`,

  ptz: `<rect x="18" y="10" width="28" height="8" rx="4" fill="${L}"/>
    <circle cx="32" cy="36" r="17" fill="${N}"/>
    <path d="M32 19a17 17 0 0 1 17 17H15a17 17 0 0 1 17-17Z" fill="${N}" opacity=".55"/>
    <circle cx="32" cy="36" r="8.5" fill="${O}"/><circle cx="32" cy="36" r="4.2" fill="${N}"/>
    <circle cx="34.4" cy="33.6" r="1.5" fill="${W}"/>`,

  solar: `<path d="M6 12h30l-4 12H10z" fill="${N}"/><path d="M14 12 12 24M24 12l-2 12M18 16h20" stroke="${L}" stroke-width="1.6"/>
    <rect x="24" y="24" width="4" height="10" fill="${N}"/>
    <rect x="30" y="32" width="26" height="12" rx="4" fill="${N}"/>
    <rect x="52" y="34" width="8" height="8" rx="3" fill="${O}"/>
    <circle cx="56" cy="38" r="2.3" fill="${N}"/>
    <path d="M34 50h16M42 44v6" stroke="${N}" stroke-width="3.4" stroke-linecap="round"/>`,

  nvr: `<rect x="6" y="20" width="52" height="24" rx="4" fill="${N}"/>
    <rect x="6" y="20" width="52" height="6" rx="3" fill="${L}"/>
    <rect x="12" y="32" width="20" height="7" rx="2" fill="${L}" opacity=".5"/>
    <circle cx="42" cy="35.5" r="2.4" fill="${O}"/><circle cx="49" cy="35.5" r="2.4" fill="${O}" opacity=".55"/>
    <path d="M14 44v6M50 44v6" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`,

  kit: `<path d="M10 22h44v30H10z" fill="${N}"/><path d="M10 22 32 12l22 10-22 8z" fill="${L}"/>
    <rect x="17" y="34" width="13" height="9" rx="3" fill="${O}"/><circle cx="27" cy="38.5" r="2.2" fill="${N}"/>
    <rect x="34" y="34" width="13" height="9" rx="3" fill="${O}" opacity=".6"/><circle cx="44" cy="38.5" r="2.2" fill="${N}"/>`,

  monitor: `<rect x="4" y="12" width="56" height="34" rx="4" fill="${N}"/>
    <rect x="9" y="17" width="46" height="24" rx="2" fill="${L}"/>
    <rect x="12" y="20" width="19" height="8.5" rx="1.5" fill="${N}" opacity=".35"/>
    <rect x="33" y="20" width="19" height="8.5" rx="1.5" fill="${O}" opacity=".8"/>
    <rect x="12" y="30.5" width="19" height="8.5" rx="1.5" fill="${N}" opacity=".2"/>
    <rect x="33" y="30.5" width="19" height="8.5" rx="1.5" fill="${N}" opacity=".35"/>
    <path d="M26 46h12l2 8H24z" fill="${N}"/><rect x="18" y="53" width="28" height="4" rx="2" fill="${N}"/>`,

  biometric: `<rect x="16" y="6" width="32" height="52" rx="6" fill="${N}"/>
    <rect x="21" y="11" width="22" height="15" rx="2.5" fill="${L}"/>
    <path d="M28 20v-2a4 4 0 0 1 8 0v3M31 15v6" stroke="${N}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <rect x="24" y="31" width="16" height="20" rx="4" fill="${O}"/>
    <path d="M32 36c-3 0-4.5 2-4.5 4.5v4M32 36c3 0 4.5 2 4.5 4.5M32 40v6" stroke="${W}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,

  badge: `<rect x="10" y="8" width="30" height="48" rx="6" fill="${N}"/>
    <circle cx="25" cy="24" r="8" fill="${L}"/><circle cx="25" cy="24" r="3.4" fill="${O}"/>
    <rect x="17" y="40" width="16" height="4" rx="2" fill="${L}" opacity=".55"/>
    <rect x="36" y="26" width="20" height="14" rx="3" fill="${O}" transform="rotate(-12 46 33)"/>
    <rect x="40" y="30" width="9" height="2.4" rx="1.2" fill="${W}" transform="rotate(-12 46 33)"/>`,

  maglock: `<rect x="8" y="14" width="48" height="12" rx="3" fill="${N}"/>
    <rect x="14" y="30" width="36" height="16" rx="3" fill="${L}"/>
    <rect x="20" y="34" width="24" height="8" rx="2" fill="${N}" opacity=".35"/>
    <path d="M22 26v4M42 26v4" stroke="${O}" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="8" y="50" width="48" height="5" rx="2.5" fill="${N}" opacity=".35"/>`,

  barrier: `<rect x="6" y="26" width="14" height="30" rx="4" fill="${N}"/>
    <circle cx="13" cy="34" r="3" fill="${O}"/>
    <rect x="18" y="20" width="42" height="7" rx="3.5" fill="${O}"/>
    <path d="M24 20v7M34 20v7M44 20v7M54 20v7" stroke="${W}" stroke-width="3"/>
    <rect x="4" y="55" width="20" height="4" rx="2" fill="${N}"/>`,

  alarm: `<rect x="12" y="6" width="40" height="52" rx="6" fill="${N}"/>
    <rect x="18" y="12" width="28" height="12" rx="2.5" fill="${L}"/>
    <circle cx="23" cy="33" r="3.6" fill="${L}" opacity=".6"/><circle cx="32" cy="33" r="3.6" fill="${L}" opacity=".6"/><circle cx="41" cy="33" r="3.6" fill="${L}" opacity=".6"/>
    <circle cx="23" cy="43" r="3.6" fill="${L}" opacity=".6"/><circle cx="32" cy="43" r="3.6" fill="${L}" opacity=".6"/><circle cx="41" cy="43" r="3.6" fill="${O}"/>
    <circle cx="32" cy="51" r="3.6" fill="${R}"/>`,

  pir: `<path d="M20 10h24l6 22H14z" fill="${N}"/>
    <rect x="14" y="32" width="36" height="9" rx="4" fill="${L}"/>
    <ellipse cx="32" cy="36.5" rx="7" ry="3" fill="${N}" opacity=".45"/>
    <path d="M20 48a17 17 0 0 0 24 0" stroke="${O}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M25 55a10 10 0 0 0 14 0" stroke="${R}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,

  smoke: `<circle cx="32" cy="30" r="22" fill="${N}"/><circle cx="32" cy="30" r="15" fill="${L}"/>
    <circle cx="32" cy="30" r="4.5" fill="${R}"/>
    <circle cx="24" cy="24" r="1.7" fill="${N}" opacity=".4"/><circle cx="40" cy="24" r="1.7" fill="${N}" opacity=".4"/>
    <circle cx="24" cy="36" r="1.7" fill="${N}" opacity=".4"/><circle cx="40" cy="36" r="1.7" fill="${N}" opacity=".4"/>
    <path d="M14 56a18 18 0 0 1 36 0" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>`,

  siren: `<path d="M10 22h14l18-12v44L24 42H10z" fill="${N}"/>
    <rect x="6" y="22" width="8" height="20" rx="3" fill="${L}"/>
    <path d="M48 20a17 17 0 0 1 0 24" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M54 13a27 27 0 0 1 0 38" stroke="${R}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,

  fence: `<rect x="10" y="10" width="5" height="46" rx="2" fill="${N}"/>
    <rect x="49" y="10" width="5" height="46" rx="2" fill="${N}"/>
    <path d="M15 18h34M15 28h34M15 38h34M15 48h34" stroke="${L}" stroke-width="2.6"/>
    <path d="m34 20-7 12h6l-5 11 12-14h-6l6-9z" fill="${O}"/>`,

  switch: `<rect x="4" y="22" width="56" height="20" rx="4" fill="${N}"/>
    <rect x="9" y="30" width="6" height="7" rx="1.2" fill="${L}"/><rect x="17" y="30" width="6" height="7" rx="1.2" fill="${L}"/>
    <rect x="25" y="30" width="6" height="7" rx="1.2" fill="${L}"/><rect x="33" y="30" width="6" height="7" rx="1.2" fill="${L}"/>
    <rect x="41" y="30" width="6" height="7" rx="1.2" fill="${L}"/><rect x="49" y="30" width="6" height="7" rx="1.2" fill="${O}"/>
    <circle cx="12" cy="26" r="1.6" fill="${O}"/><circle cx="18" cy="26" r="1.6" fill="${O}" opacity=".5"/>`,

  router: `<path d="M16 12v10M32 8v14M48 12v10" stroke="${N}" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="16" cy="11" r="2.6" fill="${O}"/><circle cx="32" cy="7" r="2.6" fill="${O}"/><circle cx="48" cy="11" r="2.6" fill="${O}"/>
    <rect x="6" y="24" width="52" height="18" rx="5" fill="${N}"/>
    <rect x="12" y="32" width="24" height="4" rx="2" fill="${L}" opacity=".5"/>
    <circle cx="46" cy="34" r="2.4" fill="${O}"/><circle cx="53" cy="34" r="2.4" fill="${L}" opacity=".6"/>
    <path d="M14 42v6M50 42v6" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`,

  ap: `<ellipse cx="32" cy="42" rx="24" ry="9" fill="${N}"/>
    <ellipse cx="32" cy="39" rx="24" ry="9" fill="${L}"/>
    <circle cx="32" cy="39" r="4" fill="${O}"/>
    <path d="M18 22a20 20 0 0 1 28 0" stroke="${O}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M23 29a13 13 0 0 1 18 0" stroke="${R}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,

  rack: `<rect x="12" y="4" width="40" height="56" rx="4" fill="${N}"/>
    <rect x="17" y="10" width="30" height="40" rx="2" fill="${L}" opacity=".35"/>
    <rect x="20" y="14" width="24" height="6" rx="1.5" fill="${L}"/>
    <rect x="20" y="23" width="24" height="6" rx="1.5" fill="${L}" opacity=".7"/>
    <rect x="20" y="32" width="24" height="6" rx="1.5" fill="${O}"/>
    <rect x="20" y="41" width="24" height="6" rx="1.5" fill="${L}" opacity=".5"/>
    <path d="M16 60v-4M48 60v-4" stroke="${N}" stroke-width="3.4" stroke-linecap="round"/>`,

  patch: `<rect x="4" y="24" width="56" height="18" rx="3" fill="${N}"/>
    <rect x="9" y="29" width="5" height="8" rx="1" fill="${L}"/><rect x="16" y="29" width="5" height="8" rx="1" fill="${L}"/>
    <rect x="23" y="29" width="5" height="8" rx="1" fill="${L}"/><rect x="30" y="29" width="5" height="8" rx="1" fill="${O}"/>
    <rect x="37" y="29" width="5" height="8" rx="1" fill="${L}"/><rect x="44" y="29" width="5" height="8" rx="1" fill="${L}"/>
    <rect x="51" y="29" width="5" height="8" rx="1" fill="${L}"/>
    <path d="M4 20h56M4 46h56" stroke="${L}" stroke-width="2.4" opacity=".5"/>`,

  cable: `<path d="M14 50c0-18 36-18 36-36" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M22 54c0-14 30-16 30-30" stroke="${N}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>
    <rect x="42" y="6" width="14" height="12" rx="3" fill="${N}"/>
    <rect x="8" y="46" width="14" height="12" rx="3" fill="${N}"/>`,

  fiber: `<rect x="4" y="26" width="18" height="12" rx="4" fill="${N}"/>
    <path d="M22 32c10 0 12-14 22-16M22 32c10 0 12-4 22-5M22 32c10 0 12 4 22 5M22 32c10 0 12 14 22 16"
      stroke="${O}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="46" cy="16" r="3.4" fill="${R}"/><circle cx="46" cy="27" r="3.4" fill="${R}"/>
    <circle cx="46" cy="37" r="3.4" fill="${R}"/><circle cx="46" cy="48" r="3.4" fill="${R}"/>`,

  rj45: `<path d="M18 12h28v22l-6 6v12H24V40l-6-6z" fill="${N}"/>
    <rect x="23" y="16" width="3.5" height="12" rx="1" fill="${L}"/><rect x="29" y="16" width="3.5" height="12" rx="1" fill="${L}"/>
    <rect x="35" y="16" width="3.5" height="12" rx="1" fill="${L}"/><rect x="41" y="16" width="3.5" height="12" rx="1" fill="${O}"/>
    <rect x="26" y="48" width="12" height="10" rx="2" fill="${O}"/>`,

  intercom: `<rect x="14" y="4" width="36" height="56" rx="6" fill="${N}"/>
    <rect x="19" y="10" width="26" height="20" rx="3" fill="${L}"/>
    <circle cx="32" cy="20" r="5.5" fill="${N}" opacity=".4"/><circle cx="32" cy="20" r="2.6" fill="${O}"/>
    <rect x="22" y="35" width="8" height="8" rx="2" fill="${L}" opacity=".6"/>
    <rect x="34" y="35" width="8" height="8" rx="2" fill="${L}" opacity=".6"/>
    <rect x="22" y="47" width="20" height="8" rx="4" fill="${O}"/>`,

  ups: `<rect x="8" y="16" width="48" height="34" rx="5" fill="${N}"/>
    <rect x="14" y="22" width="20" height="12" rx="2" fill="${L}"/>
    <path d="m24 24-4 6h4l-3 5 7-7h-4l3-4z" fill="${O}"/>
    <rect x="14" y="38" width="8" height="6" rx="1.5" fill="${L}" opacity=".55"/>
    <rect x="25" y="38" width="8" height="6" rx="1.5" fill="${L}" opacity=".55"/>
    <circle cx="45" cy="30" r="6" fill="${L}" opacity=".4"/><circle cx="45" cy="30" r="2.6" fill="${O}"/>
    <path d="M14 50v5M50 50v5" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`,

  psu: `<rect x="10" y="18" width="44" height="28" rx="4" fill="${N}"/>
    <rect x="16" y="24" width="18" height="9" rx="2" fill="${L}"/>
    <path d="M40 22v20M46 22v20" stroke="${L}" stroke-width="2.4" opacity=".55"/>
    <rect x="16" y="37" width="7" height="5" rx="1.5" fill="${O}"/>
    <rect x="26" y="37" width="7" height="5" rx="1.5" fill="${O}" opacity=".5"/>
    <path d="M20 46v8h24v-8" stroke="${N}" stroke-width="3" fill="none"/>`,

  tester: `<rect x="8" y="10" width="22" height="44" rx="5" fill="${N}"/>
    <rect x="13" y="16" width="12" height="9" rx="2" fill="${L}"/>
    <circle cx="16.5" cy="33" r="2.4" fill="${O}"/><circle cx="24" cy="33" r="2.4" fill="${L}" opacity=".6"/>
    <circle cx="16.5" cy="41" r="2.4" fill="${L}" opacity=".6"/><circle cx="24" cy="41" r="2.4" fill="${O}"/>
    <rect x="42" y="20" width="16" height="26" rx="4" fill="${N}" opacity=".8"/>
    <path d="M30 26c8 0 6 12 12 12" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  panel: `<rect x="6" y="10" width="52" height="40" rx="4" fill="${N}"/>
    <rect x="11" y="15" width="42" height="30" rx="2" fill="${L}"/>
    <path d="M11 25h42M11 35h42M25 15v30M39 15v30" stroke="${N}" stroke-width="1.6" opacity=".35"/>
    <rect x="12" y="16" width="12" height="8" rx="1" fill="${O}" opacity=".85"/>
    <path d="M20 50v6h24v-6" stroke="${N}" stroke-width="3" fill="none"/>`,

  appli: `<rect x="2" y="8" width="42" height="32" rx="4" fill="${N}"/>
    <rect x="2" y="8" width="42" height="7" rx="3.5" fill="${L}"/>
    <circle cx="7.5" cy="11.5" r="1.3" fill="${N}"/><circle cx="12" cy="11.5" r="1.3" fill="${N}"/>
    <path d="m16 22-5 5 5 5M28 22l5 5-5 5M25 21l-6 12" stroke="${O}" stroke-width="2.4"
      fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="38" y="24" width="22" height="34" rx="5" fill="${N}"/>
    <rect x="41.5" y="29" width="15" height="21" rx="2" fill="${L}"/>
    <circle cx="49" cy="54" r="2" fill="${L}"/>
    <path d="M45 34h7M45 39h9M45 44h5" stroke="${N}" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>`,

  conseil: `<path d="M32 6a15 15 0 0 0-9 27v6h18v-6a15 15 0 0 0-9-27Z" fill="${O}"/>
    <path d="M23 43h18v5H23z" fill="${N}"/><path d="M26 51h12v4H26z" fill="${N}"/>
    <path d="M32 33V22m0 0-4 4m4-4 4 4" stroke="${W}" stroke-width="2.4"
      fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 12l4 4M56 12l-4 4M4 33h5M55 33h5" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`
};

/* --------------------------------------------------------------------------
   4. Catégories du catalogue
   -------------------------------------------------------------------------- */
const MTS_CATEGORIES = [
  { slug: "videosurveillance", nom: "Vidéosurveillance",     icone: "camera",      art: "dome",       desc: "Caméras IP et analogiques, enregistreurs, kits complets et supervision à distance." },
  { slug: "controle-acces",    nom: "Contrôle d'accès",      icone: "fingerprint", art: "biometric",  desc: "Pointeuses biométriques, lecteurs de badges, ventouses et gestion des portes." },
  { slug: "alarme",            nom: "Alarme & incendie",     icone: "shield",      art: "alarm",      desc: "Centrales anti-intrusion, détecteurs, sirènes, clôtures électriques et sécurité incendie." },
  { slug: "reseau",            nom: "Réseaux & connectivité",icone: "network",     art: "switch",     desc: "Switchs PoE, routeurs, bornes Wi-Fi, baies de brassage, cuivre et fibre optique." },
  { slug: "interphonie",       nom: "Interphonie",           icone: "users",       art: "intercom",   desc: "Visiophones, interphones audio et platines de rue pour résidences et immeubles." },
  { slug: "energie",           nom: "Énergie & accessoires", icone: "tools",       art: "ups",        desc: "Onduleurs, alimentations sécurisées, connectique et outillage d'installation." }
];

/* --------------------------------------------------------------------------
   5. Catalogue d'équipements
   --------------------------------------------------------------------------
   Champ « prix » :
     null            → affiche « Sur devis » (valeur par défaut)
     "185 000 FCFA"  → affiche le prix tel quel
   Champ « badge » (facultatif) : "nouveau" | "populaire" | ""
   -------------------------------------------------------------------------- */
const MTS_PRODUITS = [
  /* ---------------- Vidéosurveillance ---------------- */
  {
    id: "cam-bullet-4mp", cat: "videosurveillance", art: "bullet", badge: "populaire", prix: null,
    nom: "Caméra IP bullet 4 MP",
    desc: "Caméra extérieure haute définition, vision nocturne infrarouge jusqu'à 30 m.",
    specs: ["4 MP", "IR 30 m", "IP67", "PoE"]
  },
  {
    id: "cam-dome-5mp", cat: "videosurveillance", art: "dome", prix: null,
    nom: "Caméra IP dôme 5 MP",
    desc: "Format discret pour l'intérieur, boîtier anti-vandale et objectif grand angle.",
    specs: ["5 MP", "Anti-vandale", "Grand angle", "PoE"]
  },
  {
    id: "cam-ptz", cat: "videosurveillance", art: "ptz", prix: null,
    nom: "Caméra PTZ motorisée 25×",
    desc: "Rotation 360°, zoom optique 25× et suivi automatique des intrusions.",
    specs: ["Zoom 25×", "360°", "Auto-tracking", "IR 100 m"]
  },
  {
    id: "cam-solaire-4g", cat: "videosurveillance", art: "solar", badge: "nouveau", prix: null,
    nom: "Caméra solaire 4G autonome",
    desc: "Idéale pour les sites isolés : panneau solaire, batterie et carte SIM, sans câblage.",
    specs: ["4G / SIM", "Solaire", "Batterie", "Alerte mobile"]
  },
  {
    id: "nvr-8", cat: "videosurveillance", art: "nvr", prix: null,
    nom: "Enregistreur NVR 8 canaux PoE",
    desc: "Enregistrement continu, accès à distance depuis smartphone et sauvegarde locale.",
    specs: ["8 canaux", "PoE intégré", "Jusqu'à 8 To", "Accès mobile"]
  },
  {
    id: "nvr-16", cat: "videosurveillance", art: "nvr", prix: null,
    nom: "Enregistreur NVR 16 canaux",
    desc: "Pour les sites étendus : gestion multi-caméras et détection intelligente.",
    specs: ["16 canaux", "Détection IA", "RAID", "Double disque"]
  },
  {
    id: "kit-4cam", cat: "videosurveillance", art: "kit", badge: "populaire", prix: null,
    nom: "Kit vidéosurveillance 4 caméras",
    desc: "Ensemble prêt à poser : 4 caméras, enregistreur, disque dur et câblage complet.",
    specs: ["4 caméras", "NVR + 1 To", "Câblage inclus", "Installation"]
  },
  {
    id: "ecran-mur", cat: "videosurveillance", art: "monitor", prix: null,
    nom: "Écran de supervision 24″",
    desc: "Moniteur professionnel conçu pour un affichage continu 24h/24 en poste de garde.",
    specs: ["24 pouces", "Full HD", "24/7", "HDMI / VGA"]
  },

  /* ---------------- Contrôle d'accès ---------------- */
  {
    id: "pointeuse-bio", cat: "controle-acces", art: "biometric", badge: "populaire", prix: null,
    nom: "Pointeuse biométrique & badge",
    desc: "Gestion des présences par empreinte, badge ou code, avec export des rapports.",
    specs: ["Empreinte", "Badge RFID", "Code PIN", "Export Excel"]
  },
  {
    id: "lecteur-rfid", cat: "controle-acces", art: "badge", prix: null,
    nom: "Lecteur de badges RFID",
    desc: "Contrôle d'ouverture de porte par badge sans contact, montage mural étanche.",
    specs: ["125 kHz / 13,56 MHz", "IP66", "Wiegand", "Autonome"]
  },
  {
    id: "ventouse", cat: "controle-acces", art: "maglock", prix: null,
    nom: "Ventouse électromagnétique 280 kg",
    desc: "Verrouillage de porte à force de maintien élevée, avec équerre de fixation.",
    specs: ["280 kg", "12 V DC", "Équerre incluse", "Anti-arrachement"]
  },
  {
    id: "gache", cat: "controle-acces", art: "maglock", prix: null,
    nom: "Gâche électrique à rupture",
    desc: "Solution économique pour portes intérieures et portails piétons.",
    specs: ["12 V", "À rupture", "Réversible", "Acier"]
  },
  {
    id: "barriere", cat: "controle-acces", art: "barrier", prix: null,
    nom: "Barrière automatique de parking",
    desc: "Contrôle des véhicules à l'entrée de vos sites, lisse jusqu'à 6 m.",
    specs: ["Lisse 3–6 m", "Télécommande", "Boucle magnétique", "Anti-écrasement"]
  },
  {
    id: "badges", cat: "controle-acces", art: "badge", prix: null,
    nom: "Badges & porte-clés RFID (lot de 100)",
    desc: "Consommables compatibles avec l'ensemble de nos lecteurs de contrôle d'accès.",
    specs: ["Lot de 100", "13,56 MHz", "Personnalisables", "Format carte / clé"]
  },

  /* ---------------- Alarme & incendie ---------------- */
  {
    id: "centrale-alarme", cat: "alarme", art: "alarm", badge: "populaire", prix: null,
    nom: "Centrale d'alarme sans fil GSM",
    desc: "Pilotage par application mobile, appel et SMS automatiques en cas d'intrusion.",
    specs: ["GSM + Wi-Fi", "Appli mobile", "Multi-zones", "Batterie de secours"]
  },
  {
    id: "detecteur-pir", cat: "alarme", art: "pir", prix: null,
    nom: "Détecteur de mouvement PIR",
    desc: "Détection infrarouge avec immunité aux animaux domestiques jusqu'à 25 kg.",
    specs: ["Portée 12 m", "Anti-animaux", "Sans fil", "Anti-sabotage"]
  },
  {
    id: "detecteur-fumee", cat: "alarme", art: "smoke", prix: null,
    nom: "Détecteur de fumée autonome",
    desc: "Alerte sonore immédiate en cas de départ de feu, conforme aux normes en vigueur.",
    specs: ["85 dB", "Test intégré", "Pile 10 ans", "Certifié EN 14604"]
  },
  {
    id: "sirene", cat: "alarme", art: "siren", prix: null,
    nom: "Sirène extérieure autoalimentée",
    desc: "Signal sonore et flash lumineux, boîtier autoprotégé résistant aux intempéries.",
    specs: ["110 dB", "Flash", "Autoalimentée", "IP65"]
  },
  {
    id: "cloture", cat: "alarme", art: "fence", prix: null,
    nom: "Kit clôture électrique périmétrique",
    desc: "Dissuasion et détection sur mur de clôture : électrificateur, fils et isolateurs.",
    specs: ["Jusqu'à 500 m", "Électrificateur", "Alarme intégrée", "Homologué"]
  },
  {
    id: "extincteur", cat: "alarme", art: "smoke", prix: null,
    nom: "Extincteur poudre polyvalente 6 kg",
    desc: "Protection incendie des bureaux, ateliers et locaux techniques, avec support mural.",
    specs: ["6 kg", "ABC", "Support inclus", "Vérification annuelle"]
  },

  /* ---------------- Réseaux & connectivité ---------------- */
  {
    id: "switch-24-poe", cat: "reseau", art: "switch", badge: "populaire", prix: null,
    nom: "Switch 24 ports Gigabit PoE+",
    desc: "Alimente et interconnecte caméras, bornes Wi-Fi et téléphones IP sur un seul câble.",
    specs: ["24 ports", "PoE+ 370 W", "Gigabit", "Rackable 19″"]
  },
  {
    id: "switch-8", cat: "reseau", art: "switch", prix: null,
    nom: "Switch 8 ports Gigabit",
    desc: "Extension réseau compacte pour petits bureaux et armoires de répartition.",
    specs: ["8 ports", "Gigabit", "Plug & play", "Boîtier métal"]
  },
  {
    id: "routeur-pro", cat: "reseau", art: "router", prix: null,
    nom: "Routeur pare-feu professionnel",
    desc: "Passerelle Internet sécurisée avec VPN, filtrage et gestion de plusieurs liens.",
    specs: ["Multi-WAN", "VPN", "Pare-feu", "QoS"]
  },
  {
    id: "borne-wifi", cat: "reseau", art: "ap", badge: "nouveau", prix: null,
    nom: "Borne Wi-Fi 6 plafonnier",
    desc: "Couverture Wi-Fi haute densité pour bureaux, hôtels, écoles et salles de réunion.",
    specs: ["Wi-Fi 6", "PoE", "Portail captif", "Roaming"]
  },
  {
    id: "baie-19", cat: "reseau", art: "rack", prix: null,
    nom: "Baie de brassage 19″ 12U",
    desc: "Coffret mural vitré pour regrouper proprement switchs, panneaux et enregistreurs.",
    specs: ["12U", "Mural", "Porte vitrée", "Ventilation"]
  },
  {
    id: "patch-panel", cat: "reseau", art: "patch", prix: null,
    nom: "Panneau de brassage 24 ports Cat.6",
    desc: "Organisation et repérage des liaisons cuivre dans la baie de brassage.",
    specs: ["24 ports", "Cat.6", "1U", "Étiquetage"]
  },
  {
    id: "cable-utp", cat: "reseau", art: "cable", prix: null,
    nom: "Câble réseau UTP Cat.6 (touret 305 m)",
    desc: "Câble cuivre pour câblage informatique et vidéosurveillance IP, intérieur ou extérieur.",
    specs: ["305 m", "Cat.6", "Cuivre pur", "Intérieur / extérieur"]
  },
  {
    id: "fibre", cat: "reseau", art: "fiber", prix: null,
    nom: "Kit fibre optique & soudure",
    desc: "Liaison très haut débit entre bâtiments : câble, tiroir optique, pigtails et raccordement.",
    specs: ["Monomode", "Tiroir optique", "Soudure incluse", "Certification"]
  },
  {
    id: "rj45", cat: "reseau", art: "rj45", prix: null,
    nom: "Connecteurs & prises RJ45 (lot)",
    desc: "Connectique de terminaison pour prises murales et cordons de brassage.",
    specs: ["Cat.6", "Lot de 100", "Blindé / non blindé", "Outil compatible"]
  },
  {
    id: "testeur", cat: "reseau", art: "tester", prix: null,
    nom: "Testeur & certificateur de câbles",
    desc: "Vérification et certification des liaisons cuivre après installation.",
    specs: ["Cat.5e–6A", "Rapport PDF", "Détection de défaut", "Portable"]
  },

  /* ---------------- Interphonie ---------------- */
  {
    id: "visiophone", cat: "interphonie", art: "intercom", badge: "populaire", prix: null,
    nom: "Visiophone 7″ avec platine de rue",
    desc: "Voir et parler à vos visiteurs avant d'ouvrir, ouverture du portail à distance.",
    specs: ["Écran 7″", "Vision nocturne", "Commande portail", "Mémoire photo"]
  },
  {
    id: "interphone-audio", cat: "interphonie", art: "intercom", prix: null,
    nom: "Interphone audio multi-postes",
    desc: "Communication interne entre bureaux, entrepôts et poste de sécurité.",
    specs: ["Multi-postes", "Audio HD", "Appel sélectif", "Filaire"]
  },
  {
    id: "platine-immeuble", cat: "interphonie", art: "panel", prix: null,
    nom: "Platine de rue immeuble (multi-logements)",
    desc: "Façade en inox anti-vandale avec appel par bouton ou code pour résidences collectives.",
    specs: ["Inox", "Anti-vandale", "Code d'accès", "Jusqu'à 32 logements"]
  },

  /* ---------------- Énergie & accessoires ---------------- */
  {
    id: "onduleur", cat: "energie", art: "ups", prix: null,
    nom: "Onduleur 1500 VA line-interactive",
    desc: "Protège vos enregistreurs, serveurs et équipements réseau contre les coupures.",
    specs: ["1500 VA", "Régulation AVR", "Autonomie 20 min", "Écran LCD"]
  },
  {
    id: "alim-12v", cat: "energie", art: "psu", prix: null,
    nom: "Alimentation sécurisée 12 V / 10 A",
    desc: "Coffret d'alimentation avec batterie de secours pour caméras et contrôle d'accès.",
    specs: ["12 V / 10 A", "Batterie secours", "Coffret métal", "Multi-sorties"]
  },
  {
    id: "coffret-outils", cat: "energie", art: "tester", prix: null,
    nom: "Mallette d'outillage réseau",
    desc: "Pince à sertir, outil d'insertion, dénudeur et testeur pour les équipes terrain.",
    specs: ["Pince à sertir", "Outil LSA", "Testeur", "Mallette rigide"]
  }
];

/* --------------------------------------------------------------------------
   6. Icônes supplémentaires (pôle développement d'applications)
   -------------------------------------------------------------------------- */
Object.assign(MTS_ICONS, {
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 12h18"/>',
  graduation: '<path d="m12 4 10 4-10 4-10-4Z"/><path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5"/><path d="M22 8v6"/>',
  fileCheck: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="m9 15 2 2 4-4"/>',
  bookOpen: '<path d="M12 6.5C10.5 5 8.5 4.5 3 4.5v13c5.5 0 7.5.5 9 2 1.5-1.5 3.5-2 9-2v-13c-5.5 0-7.5.5-9 2Z"/><path d="M12 6.5v13"/>',
  userRound: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  heartPulse: '<path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.3a5 5 0 0 0 0-7.1Z"/><path d="M3.5 12.5H8l1.5-3 2 5 1.5-2.5h5"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v3"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13h3"/>',
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3"/><path d="M3 11v4c0 1.7 2.7 3 6 3"/><ellipse cx="15" cy="14" rx="6" ry="3"/><path d="M9 14v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/>',
  code: '<path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/><path d="m14 4-4 16"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18.5h2"/>',
  cloud: '<path d="M7 19a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.4 9.5Z"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/><path d="M12 3c-2.5 2.4-3.8 5.4-3.8 9s1.3 6.6 3.8 9c2.5-2.4 3.8-5.4 3.8-9S14.5 5.4 12 3Z"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M3 21v-5h5M21 3v5h-5"/>',
  lock2: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>'
});

/* --------------------------------------------------------------------------
   7. Pôle « Développement d'applications »
   --------------------------------------------------------------------------
   Chaque application possède un champ « url » :
     url: null                          → bouton « Demander une démonstration »
                                          (renvoie vers le formulaire de contact)
     url: "https://mon-application.ci"  → bouton d'accès qui ouvre le site
   C'est la seule ligne à changer quand une application devient publique.
   -------------------------------------------------------------------------- */
const MTS_SECTEURS_APPS = [
  {
    slug: "education",
    nom: "Éducation",
    icone: "graduation",
    titre: "Toute la chaîne éducative, de l'école à l'université",
    accroche: "La suite Pouls Scolaire couvre l'établissement, l'enseignant, l'élève " +
      "et sa famille — de la saisie des notes au premier emploi. Chaque application " +
      "fonctionne seule, mais toutes parlent le même langage.",
    apps: [
      {
        id: "pouls-pedagogie",
        nom: "Pouls Pédagogie",
        categorie: "Gestion pédagogique",
        couleur: "bleu",
        icone: "fileCheck",
        desc: "Le cœur pédagogique de la suite Pouls Scolaire : saisie des notes par les " +
              "enseignants et suivi des résultats de l'établissement, classe par classe.",
        pourQui: ["Établissements scolaires", "Enseignants", "Directeurs des études"],
        atouts: ["Saisie des notes en ligne par les enseignants",
                 "Suivi des résultats par classe et par matière",
                 "Accès distinct enseignants / administration"],
        libelle: "Accéder",
        url: "https://pedagogie.pouls-scolaire.net/"
      },
      {
        id: "pouls-emploi",
        nom: "Pouls Emploi",
        categorie: "Emploi & carrières",
        couleur: "bleu",
        icone: "briefcase",
        desc: "Plateforme de recherche d'emploi dédiée au secteur éducatif : offres, " +
              "candidatures et mise en relation avec les établissements recruteurs.",
        pourQui: ["Enseignants", "Personnel administratif", "Établissements recruteurs"],
        atouts: ["Offres ciblées dans l'éducation", "Profils et CV valorisés",
                 "Mise en relation directe recruteurs / candidats"],
        libelle: "Voir les offres",
        url: "https://emploi.pouls-scolaire.net/"
      },
      {
        id: "pouls-lmd",
        nom: "Pouls LMD",
        categorie: "Enseignement supérieur",
        couleur: "violet",
        icone: "graduation",
        desc: "Solution complète de gestion du système Licence-Master-Doctorat pour les " +
              "universités et grandes écoles.",
        pourQui: ["Universités", "Grandes écoles", "Étudiants", "Enseignants"],
        atouts: ["Gestion des parcours LMD", "Suivi des crédits et des semestres",
                 "Tableaux de bord pédagogiques"],
        libelle: "Accéder",
        url: "https://lmd.pouls-scolaire.net/"
      },
      {
        id: "pouls-exam",
        nom: "Pouls Exam",
        categorie: "Examens & évaluations",
        couleur: "vert",
        icone: "fileCheck",
        desc: "Solution de gestion des examens scolaires : planification, centres d'examen, " +
              "copies et résultats centralisés.",
        pourQui: ["Établissements scolaires", "Administrations", "Centres d'examen"],
        atouts: ["Planification des sessions", "Gestion des centres et des copies",
                 "Publication sécurisée des résultats"],
        libelle: "Accéder",
        url: "https://exam.pouls-scolaire.net/"
      },
      {
        id: "parent-responsable",
        nom: "Parent Responsable",
        categorie: "Suivi parental",
        couleur: "orange",
        icone: "userRound",
        desc: "Application mobile permettant aux parents de suivre l'actualité des écoles, " +
              "les résultats scolaires et les informations liées à leurs enfants.",
        pourQui: ["Parents d'élèves", "Écoles"],
        atouts: ["Actualités de l'école en temps réel", "Suivi des résultats scolaires",
                 "Communication école / famille"],
        libelle: "Télécharger",
        url: null
      },
      {
        id: "tuteur-adom",
        nom: "Tuteur Adom",
        categorie: "Soutien scolaire",
        couleur: "rose",
        icone: "bookOpen",
        desc: "Plateforme de soutien scolaire et de cours à domicile mettant en relation " +
              "élèves, parents, enseignants et tuteurs qualifiés.",
        pourQui: ["Parents", "Élèves", "Enseignants", "Tuteurs"],
        atouts: ["Tuteurs vérifiés et qualifiés", "Cours à domicile ou en ligne",
                 "Suivi de la progression"],
        libelle: "Trouver un tuteur",
        url: "https://tuteur-adom.pouls-scolaire.net/"
      }
    ]
  },

  {
    slug: "sante",
    nom: "Santé",
    icone: "heartPulse",
    titre: "Le terrain d'abord : des outils qui tiennent sans Internet",
    accroche: "Un centre de santé rural n'a ni connexion stable ni informaticien. " +
      "Nos applications de santé sont conçues pour cette réalité : elles fonctionnent " +
      "hors ligne, en français, sur le matériel déjà présent.",
    apps: [
      {
        id: "suivi-vaccination",
        nom: "Suivi Vaccination",
        categorie: "Registre PEV numérique",
        couleur: "sante",
        icone: "heartPulse",
        desc: "Le registre du Programme Élargi de Vaccination, mais qui calcule tout seul : " +
              "le carnet de chaque enfant se tient à jour, la liste des retardataires s'écrit " +
              "d'elle-même et le rapport mensuel du district se prépare en un clic.",
        pourQui: ["Centres de santé", "Districts sanitaires", "Agents PEV"],
        atouts: ["Calendrier vaccinal national appliqué automatiquement",
                 "Liste des retardataires avec le contact de la mère",
                 "Rapport mensuel PEV exporté en Excel",
                 "Fonctionne entièrement sans connexion Internet"],
        libelle: "Voir l'application",
        url: "https://suivi-vaccination.netlify.app/"
      }
    ]
  },

  {
    slug: "finance",
    nom: "Finances",
    icone: "wallet",
    titre: "Des outils de gestion financière conçus sur mesure",
    accroche: "Nous développons pour les structures ivoiriennes les applications de gestion " +
      "financière que les logiciels génériques ne couvrent pas : contraintes locales, " +
      "Mobile Money et états attendus par vos tutelles.",
    // Domaine d'expertise : projets menés sur cahier des charges.
    // Pour présenter une application financière nommée, ajoutez-la dans « apps »
    // exactement comme dans les secteurs Éducation et Santé ci-dessus.
    apps: [],
    expertise: [
      { icone: "coins",      titre: "Caisse & trésorerie",      desc: "Encaissements, décaissements, arrêtés de caisse et suivi des soldes en temps réel." },
      { icone: "wallet",     titre: "Microfinance",             desc: "Épargne, crédit, échéanciers de remboursement, relances et suivi du portefeuille." },
      { icone: "fileCheck",  titre: "Facturation & règlements", desc: "Devis, factures, relances automatiques et suivi des impayés." },
      { icone: "smartphone", titre: "Mobile Money",             desc: "Intégration des paiements Orange Money, MTN, Moov et Wave dans vos processus." },
      { icone: "chart",      titre: "Pilotage & reporting",     desc: "Tableaux de bord et états financiers adaptés à vos obligations de reporting." },
      { icone: "lock2",      titre: "Traçabilité",              desc: "Journal des opérations, droits par utilisateur et pistes d'audit complètes." }
    ]
  }
];
