/* ==========================================================================
   Master Technology Systems — Scripts du site
   Dépend de assets/js/data.js (MTS_CONFIG, MTS_ICONS, MTS_ART, …)
   ========================================================================== */
(function () {
  "use strict";

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ------------------------------------------------------------------ *
   * Icônes : <i data-icon="phone"></i> → SVG en ligne
   * ------------------------------------------------------------------ */
  function svgIcon(name) {
    const body = MTS_ICONS[name];
    if (!body) return "";
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function svgArt(name) {
    const body = MTS_ART[name] || MTS_ART.bullet;
    return '<svg viewBox="0 0 64 64" aria-hidden="true">' + body + "</svg>";
  }

  function hydrateIcons(root) {
    $$("[data-icon]", root).forEach((el) => {
      const markup = svgIcon(el.dataset.icon);
      if (!markup) return;
      const tpl = document.createElement("span");
      tpl.innerHTML = markup;
      const svg = tpl.firstElementChild;
      if (el.className) svg.setAttribute("class", el.className);
      el.replaceWith(svg);
    });
    $$("[data-art]", root).forEach((el) => {
      el.innerHTML = svgArt(el.dataset.art);
      el.removeAttribute("data-art");
    });
  }

  /* ------------------------------------------------------------------ *
   * Coordonnées : remplissage automatique depuis MTS_CONFIG
   * ------------------------------------------------------------------ */
  function hydrateConfig() {
    const map = {
      tel: MTS_CONFIG.telephone,
      email: MTS_CONFIG.email,
      adresse: MTS_CONFIG.adresse,
      "adresse-complete": MTS_CONFIG.adresseComplete,
      horaires: MTS_CONFIG.horaires,
      annee: String(new Date().getFullYear())
    };
    $$("[data-config]").forEach((el) => {
      const v = map[el.dataset.config];
      if (v) el.textContent = v;
    });
    $$("[data-href='tel']").forEach((a) => {
      a.href = "tel:" + MTS_CONFIG.telephone.replace(/\s/g, "");
    });
    $$("[data-href='email']").forEach((a) => { a.href = "mailto:" + MTS_CONFIG.email; });
    $$("[data-href='whatsapp']").forEach((a) => {
      a.href = "https://wa.me/" + MTS_CONFIG.whatsapp +
               "?text=" + encodeURIComponent("Bonjour Master Technology Systems, je souhaite un renseignement.");
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  /* ------------------------------------------------------------------ *
   * En-tête : ombre au défilement, menu mobile, lien actif
   * ------------------------------------------------------------------ */
  function initHeader() {
    const header = $(".site-header");
    const nav = $("#nav");
    const toggle = $(".nav-toggle");

    if (header) {
      const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Lien de navigation actif
    let page = location.pathname.split("/").pop() || "index.html";
    if (page === "") page = "index.html";
    $$("#nav a[href]").forEach((a) => {
      const href = a.getAttribute("href").split("#")[0];
      if (href && href === page) a.classList.add("is-active");
    });
  }

  /* ------------------------------------------------------------------ *
   * Apparition progressive au défilement
   * ------------------------------------------------------------------ */
  /** Affiche tout le contenu sans dépendre d'une transition CSS : on retire la
   *  classe « js » du <html>, ce qui désactive complètement l'état masqué. */
  function revealAll() {
    document.documentElement.classList.remove("js");
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) { revealAll(); return; }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));

    // Filet de sécurité : si l'observateur n'a rien déclenché au bout d'une seconde
    // (navigateur exotique, onglet en arrière-plan, extension bloquante…), on affiche
    // tout le contenu. Un site vitrine ne doit jamais rester blanc.
    setTimeout(function () {
      if (!$(".reveal.is-in")) revealAll();
    }, 1000);
  }

  /* ================================================================== *
   * PANIER DE DEVIS
   * ================================================================== */
  const STORE_KEY = "mts_devis_v1";

  function readCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY));
      return Array.isArray(raw) ? raw.filter((l) => l && l.id && l.qte > 0) : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(lines) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(lines)); } catch (e) { /* quota */ }
    refreshCartUI();
  }

  function cartCount() {
    return readCart().reduce((n, l) => n + l.qte, 0);
  }

  function addToCart(id, qte) {
    const lines = readCart();
    const found = lines.find((l) => l.id === id);
    if (found) found.qte += (qte || 1);
    else lines.push({ id: id, qte: qte || 1 });
    writeCart(lines);
  }

  function setQty(id, qte) {
    let lines = readCart();
    if (qte <= 0) lines = lines.filter((l) => l.id !== id);
    else {
      const found = lines.find((l) => l.id === id);
      if (found) found.qte = qte;
    }
    writeCart(lines);
  }

  function findProduct(id) {
    return MTS_PRODUITS.find((p) => p.id === id);
  }

  /** Lignes du panier enrichies avec les infos produit. */
  function cartLines() {
    return readCart()
      .map((l) => {
        const p = findProduct(l.id);
        return p ? { produit: p, qte: l.qte } : null;
      })
      .filter(Boolean);
  }

  function refreshCartUI() {
    const n = cartCount();
    const fab = $("#quote-fab");
    if (fab) {
      fab.classList.toggle("is-visible", n > 0);
      const badge = $(".count", fab);
      if (badge) badge.textContent = String(n);
    }
    // Décale le bouton WhatsApp uniquement si le bouton « Mon devis » est visible
    document.body.classList.toggle("has-quote", !!fab && n > 0);
    $$("[data-cart-count]").forEach((el) => { el.textContent = String(n); });
    if ($("#quote-list")) renderQuotePage();
  }

  /* ------------------------------------------------------------------ *
   * Catalogue : rendu, recherche et filtres
   * ------------------------------------------------------------------ */
  function productCard(p) {
    const cat = MTS_CATEGORIES.find((c) => c.slug === p.cat);
    const badge = p.badge
      ? '<span class="product__tag' + (p.badge === "nouveau" ? " product__tag--new" : "") + '">' +
        (p.badge === "nouveau" ? "Nouveau" : "Populaire") + "</span>"
      : "";
    const prix = p.prix
      ? p.prix + "<small>Prix indicatif HT</small>"
      : 'Sur devis<small>Réponse sous 24 h</small>';

    return (
      '<article class="product" data-cat="' + p.cat + '" data-id="' + p.id + '">' +
        '<div class="product__media">' + badge + svgArt(p.art) + "</div>" +
        '<div class="product__body">' +
          '<p class="product__cat">' + (cat ? cat.nom : "") + "</p>" +
          "<h3>" + p.nom + "</h3>" +
          "<p>" + p.desc + "</p>" +
          '<ul class="specs">' + p.specs.map((s) => "<li>" + s + "</li>").join("") + "</ul>" +
          '<div class="product__foot">' +
            '<div class="product__price">' + prix + "</div>" +
            '<button type="button" class="add-btn" data-add="' + p.id + '">' +
              svgIcon("plus") + "<span>Au devis</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function initCatalog() {
    const grid = $("#product-grid");
    if (!grid) return;

    const search = $("#catalog-search");
    const countEl = $("#catalog-count");
    const filters = $$("[data-filter]");

    // Catégorie pré-sélectionnée via l'URL : equipements.html?cat=reseau
    const params = new URLSearchParams(location.search);
    let current = params.get("cat") || "all";
    if (current !== "all" && !MTS_CATEGORIES.some((c) => c.slug === current)) current = "all";

    function normalise(s) {
      // Retire les accents pour que « videosurveillance » trouve « vidéosurveillance »
      return s.toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "");
    }

    function render() {
      const q = normalise(search ? search.value.trim() : "");
      const list = MTS_PRODUITS.filter((p) => {
        if (current !== "all" && p.cat !== current) return false;
        if (!q) return true;
        const hay = normalise(p.nom + " " + p.desc + " " + p.specs.join(" "));
        return q.split(/\s+/).every((word) => hay.indexOf(word) !== -1);
      });

      grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : '<div class="empty-state">' + svgIcon("search") +
          "<p><b>Aucun équipement ne correspond à votre recherche.</b><br>" +
          "Nous sourçons également du matériel sur demande : contactez-nous.</p>" +
          '<a class="btn btn-primary btn-sm" href="contact.html">Nous contacter</a></div>';

      if (countEl) {
        countEl.textContent = list.length + (list.length > 1 ? " équipements" : " équipement");
      }
      $$(".filter", document).forEach((b) => {
        b.classList.toggle("is-active", b.dataset.filter === current);
      });
    }

    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        current = btn.dataset.filter;
        const url = new URL(location.href);
        if (current === "all") url.searchParams.delete("cat");
        else url.searchParams.set("cat", current);
        history.replaceState(null, "", url);
        render();
      });
    });

    if (search) {
      let t;
      search.addEventListener("input", () => {
        clearTimeout(t);
        t = setTimeout(render, 140);
      });
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      addToCart(btn.dataset.add, 1);
      btn.classList.add("is-added");
      const label = $("span", btn);
      if (label) label.textContent = "Ajouté";
      setTimeout(() => {
        btn.classList.remove("is-added");
        if (label) label.textContent = "Au devis";
      }, 1600);
    });

    render();
  }

  /* ------------------------------------------------------------------ *
   * Page devis : liste, quantités, envoi
   * ------------------------------------------------------------------ */
  function renderQuotePage() {
    const list = $("#quote-list");
    if (!list) return;
    const lines = cartLines();
    const empty = $("#quote-empty");

    // Le formulaire reste utilisable même sans produit sélectionné :
    // un client peut décrire son projet en texte libre.
    if (!lines.length) {
      list.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    list.innerHTML = lines.map((l) => {
      const cat = MTS_CATEGORIES.find((c) => c.slug === l.produit.cat);
      return (
        '<div class="quote-item" data-id="' + l.produit.id + '">' +
          '<div class="quote-item__media">' + svgArt(l.produit.art) + "</div>" +
          "<div><h4>" + l.produit.nom + "</h4>" +
          "<small>" + (cat ? cat.nom : "") + " · " + (l.produit.prix || "Sur devis") + "</small></div>" +
          '<div class="quote-item__actions">' +
            '<div class="qty">' +
              '<button type="button" data-qty="-" aria-label="Diminuer la quantité">−</button>' +
              "<span>" + l.qte + "</span>" +
              '<button type="button" data-qty="+" aria-label="Augmenter la quantité">+</button>' +
            "</div>" +
            '<button type="button" class="icon-btn" data-remove aria-label="Retirer du devis">' +
              svgIcon("trash") + "</button>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function quoteSummaryText() {
    return cartLines()
      .map((l, i) => (i + 1) + ". " + l.produit.nom + " — quantité : " + l.qte)
      .join("\n");
  }

  function initQuotePage() {
    const list = $("#quote-list");
    if (!list) return;

    list.addEventListener("click", (e) => {
      const row = e.target.closest(".quote-item");
      if (!row) return;
      const id = row.dataset.id;
      const line = readCart().find((l) => l.id === id);
      if (!line) return;

      if (e.target.closest("[data-remove]")) { setQty(id, 0); return; }
      const q = e.target.closest("[data-qty]");
      if (q) setQty(id, line.qte + (q.dataset.qty === "+" ? 1 : -1));
    });

    const form = $("#quote-form");
    if (!form) return;

    function collect() {
      if (!form.reportValidity()) return null;
      const d = new FormData(form);
      const get = (k) => (d.get(k) || "").toString().trim();
      return {
        nom: get("nom"),
        societe: get("societe"),
        tel: get("tel"),
        email: get("email"),
        ville: get("ville"),
        message: get("message")
      };
    }

    function buildMessage(v) {
      const selection = quoteSummaryText() || "(aucun produit sélectionné — voir les précisions ci-dessous)";
      // Les lignes à null sont retirées ; les chaînes vides restent des sauts de ligne voulus.
      const lines = [
        "DEMANDE DE DEVIS — Master Technology Systems",
        "",
        "Équipements souhaités :",
        selection,
        "",
        "Coordonnées :",
        "• Nom : " + v.nom,
        v.societe ? "• Société : " + v.societe : null,
        "• Téléphone : " + v.tel,
        v.email ? "• E-mail : " + v.email : null,
        v.ville ? "• Ville / site : " + v.ville : null,
        v.message ? "\nPrécisions :\n" + v.message : null
      ];
      return lines.filter((l) => l !== null).join("\n");
    }

    $("#send-whatsapp").addEventListener("click", () => {
      const v = collect();
      if (!v) return;
      window.open(
        "https://wa.me/" + MTS_CONFIG.whatsapp + "?text=" + encodeURIComponent(buildMessage(v)),
        "_blank", "noopener"
      );
      showSent();
    });

    $("#send-email").addEventListener("click", () => {
      const v = collect();
      if (!v) return;
      window.location.href =
        "mailto:" + MTS_CONFIG.email +
        "?subject=" + encodeURIComponent("Demande de devis — " + (v.societe || v.nom)) +
        "&body=" + encodeURIComponent(buildMessage(v));
      showSent();
    });

    function showSent() {
      const alert = $("#quote-sent");
      if (alert) {
        alert.hidden = false;
        alert.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    const clear = $("#quote-clear");
    if (clear) {
      clear.addEventListener("click", () => {
        if (confirm("Vider entièrement votre demande de devis ?")) writeCart([]);
      });
    }

    renderQuotePage();
  }

  /* ------------------------------------------------------------------ *
   * Formulaire de contact (site statique : WhatsApp ou e-mail)
   * ------------------------------------------------------------------ */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    function collect() {
      if (!form.reportValidity()) return null;
      const d = new FormData(form);
      const get = (k) => (d.get(k) || "").toString().trim();
      return {
        nom: get("nom"), societe: get("societe"), tel: get("tel"),
        email: get("email"), sujet: get("sujet"), message: get("message")
      };
    }

    function buildMessage(v) {
      return [
        "DEMANDE D'INFORMATION — Master Technology Systems",
        "",
        "• Nom : " + v.nom,
        v.societe ? "• Société : " + v.societe : null,
        "• Téléphone : " + v.tel,
        v.email ? "• E-mail : " + v.email : null,
        "• Objet : " + v.sujet,
        "",
        v.message
      ].filter((l) => l !== null).join("\n");
    }

    $("#contact-whatsapp").addEventListener("click", () => {
      const v = collect();
      if (!v) return;
      window.open(
        "https://wa.me/" + MTS_CONFIG.whatsapp + "?text=" + encodeURIComponent(buildMessage(v)),
        "_blank", "noopener"
      );
      const a = $("#contact-sent"); if (a) a.hidden = false;
    });

    $("#contact-email").addEventListener("click", () => {
      const v = collect();
      if (!v) return;
      window.location.href =
        "mailto:" + MTS_CONFIG.email +
        "?subject=" + encodeURIComponent(v.sujet + " — " + (v.societe || v.nom)) +
        "&body=" + encodeURIComponent(buildMessage(v));
      const a = $("#contact-sent"); if (a) a.hidden = false;
    });
  }

  /* ------------------------------------------------------------------ *
   * Vignettes de catégories (page d'accueil)
   * ------------------------------------------------------------------ */
  function initCategoryTiles() {
    const host = $("#category-tiles");
    if (!host) return;
    host.innerHTML = MTS_CATEGORIES.map((c, i) =>
      '<a class="cat-tile reveal" data-delay="' + (i % 4) + '" href="equipements.html?cat=' + c.slug + '">' +
        svgArt(c.art) +
        "<b>" + c.nom + "</b>" +
        "<span>" + c.desc + "</span>" +
        "<em>Voir les produits " + svgIcon("arrowRight") + "</em>" +
      "</a>"
    ).join("");
  }

  /* ------------------------------------------------------------------ *
   * Développement d'applications
   * ------------------------------------------------------------------ */
  function appCard(app) {
    // Application publique → lien direct ; sinon → demande de démonstration
    const enLigne = !!app.url;
    const lienPrincipal = enLigne
      ? '<a class="btn btn-navy" href="' + app.url + '" target="_blank" rel="noopener">' +
        app.libelle + " " + svgIcon("arrowRight") + "</a>"
      : '<a class="btn btn-navy" href="contact.html?sujet=' + app.id + '">' +
        "Demander une démonstration</a>";

    const etat = enLigne
      ? '<span class="app-card__state">' + svgIcon("sparkles") + " En ligne</span>"
      : '<span class="app-card__state">' + svgIcon("code") + " Sur demande</span>";

    return (
      '<article class="app-card app-card--' + app.couleur + ' reveal">' +
        '<div class="app-card__head">' +
          '<div class="app-card__icon">' + svgIcon(app.icone) + "</div>" +
          etat +
        "</div>" +
        '<div class="app-card__body">' +
          "<h3>" + app.nom + "</h3>" +
          '<p class="app-card__cat">' + app.categorie + "</p>" +
          "<p>" + app.desc + "</p>" +
          '<p class="app-card__label">Pour qui ?</p>' +
          '<ul class="tags">' + app.pourQui.map((t) => "<li>" + t + "</li>").join("") + "</ul>" +
          '<ul class="check-list">' +
            app.atouts.map((a) => "<li>" + svgIcon("check") + "<span>" + a + "</span></li>").join("") +
          "</ul>" +
          '<div class="app-card__foot">' + lienPrincipal +
            '<a class="btn btn-outline" href="contact.html?sujet=' + app.id + '">Nous écrire</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function initApplications() {
    const host = $("#app-sectors");
    if (!host) return;

    host.innerHTML = MTS_SECTEURS_APPS.map(function (sec, i) {
      const corps = sec.apps && sec.apps.length
        ? '<div class="app-grid">' + sec.apps.map(appCard).join("") + "</div>"
        : "";

      const expertise = sec.expertise && sec.expertise.length
        ? '<div class="expertise-grid">' + sec.expertise.map((e) =>
            '<div class="expertise reveal">' +
              '<div class="expertise__icon">' + svgIcon(e.icone) + "</div>" +
              "<div><b>" + e.titre + "</b><span>" + e.desc + "</span></div>" +
            "</div>").join("") + "</div>" +
          '<div class="btn-group" style="margin-top:28px">' +
            '<a class="btn btn-primary" href="contact.html?sujet=' + sec.slug + '">' +
              "Décrire mon projet " + svgIcon("arrowRight") + "</a>" +
          "</div>"
        : "";

      return (
        '<section class="section' + (i % 2 ? " section--tint" : "") + '" id="' + sec.slug + '">' +
          '<div class="wrap">' +
            '<div class="sector-head reveal">' +
              '<div class="sector-head__icon">' + svgIcon(sec.icone) + "</div>" +
              "<div><span class=\"eyebrow\">" + sec.nom + "</span>" +
              "<h2>" + sec.titre + "</h2>" +
              "<p>" + sec.accroche + "</p></div>" +
            "</div>" +
            corps + expertise +
          "</div>" +
        "</section>"
      );
    }).join("");
  }

  /** Pré-sélectionne l'objet du formulaire de contact via contact.html?sujet=… */
  function initSujetContact() {
    const select = $("#c-sujet");
    if (!select) return;
    const sujet = new URLSearchParams(location.search).get("sujet");
    if (!sujet) return;

    // Sujet générique utilisé par les boutons « Décrire mon projet »
    let libelle = sujet === "developpement" ? "Développement d'applications" : null;

    MTS_SECTEURS_APPS.forEach(function (sec) {
      if (sec.slug === sujet) libelle = "Développement d'applications — " + sec.nom;
      (sec.apps || []).forEach(function (a) {
        if (a.id === sujet) libelle = "Application " + a.nom;
      });
    });
    if (!libelle) return;

    // Ajoute l'option si elle n'existe pas déjà, puis la sélectionne
    let option = Array.from(select.options).find((o) => o.value === libelle);
    if (!option) {
      option = new Option(libelle, libelle);
      select.insertBefore(option, select.firstChild);
    }
    select.value = libelle;
  }

  /* ------------------------------------------------------------------ *
   * Démarrage
   * ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initCategoryTiles();
    initApplications();
    hydrateIcons(document);
    hydrateConfig();
    initHeader();
    initCatalog();
    initQuotePage();
    initContactForm();
    initSujetContact();
    refreshCartUI();
    initReveal();
  });
})();
