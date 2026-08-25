# Site web — Master Technology Systems

Site vitrine statique (HTML / CSS / JavaScript, sans dépendance ni étape de compilation)
présentant les services de MTS et son catalogue d'équipements, avec un panier de demande
de devis envoyée par WhatsApp ou par e-mail.

---

## 1. Ouvrir le site

Double-cliquez sur `index.html`. C'est tout — aucun serveur n'est nécessaire.

> Une seule fonction dépend d'un vrai serveur : le pré-filtrage du catalogue par
> l'URL (`equipements.html?cat=reseau`) fonctionne aussi en local, mais si vous voulez
> tester dans des conditions réelles, lancez depuis ce dossier :
>
> ```bash
> python -m http.server 8000
> ```
>
> puis ouvrez `http://localhost:8000`.

---

## 2. Arborescence

```
site/
├── index.html          Accueil
├── services.html       Détail des 3 pôles + FAQ
├── equipements.html    Catalogue filtrable
├── devis.html          Panier de devis + formulaire
├── a-propos.html       Présentation de l'entreprise
├── contact.html        Coordonnées, formulaire, carte
├── README.md
└── assets/
    ├── css/style.css   Toute la mise en forme
    ├── js/data.js      ← LE FICHIER À MODIFIER (coordonnées + catalogue)
    ├── js/main.js      Comportements (menu, filtres, panier de devis)
    └── img/            logo.png, favicon.svg, flyer.jpeg
```

---

## 3. Modifier vos coordonnées

Tout est regroupé en haut de **`assets/js/data.js`**, dans `MTS_CONFIG`.
Elles se propagent automatiquement sur les 6 pages (en-tête, pied de page, liens
`tel:`, `mailto:` et WhatsApp).

```js
const MTS_CONFIG = {
  telephone: "+225 07 48 01 12 47",
  whatsapp:  "2250748011247",   // format international, sans + ni espace
  email:     "contact@mastertechnologysystems.ci",
  adresse:   "Abidjan, Plateau",
  horaires:  "Lundi – Vendredi : 8h00 – 18h00 · Samedi : 9h00 – 13h00",
  ...
};
```

> ⚠️ **À faire en priorité :** l'adresse e-mail est un **exemple**. Remplacez-la par votre
> adresse professionnelle réelle, sinon les demandes envoyées par e-mail se perdront.

### Réseaux sociaux

Dans le pied de page de chaque `.html`, un bloc `<!-- ... -->` contient les liens Facebook
et LinkedIn. Retirez les balises de commentaire et mettez vos URL pour les afficher.

---

## 4. Modifier le catalogue d'équipements

Toujours dans `assets/js/data.js`, tableau `MTS_PRODUITS`. Chaque produit est un bloc :

```js
{
  id: "cam-bullet-4mp",              // identifiant unique, sans espace ni accent
  cat: "videosurveillance",          // voir la liste des catégories ci-dessous
  art: "bullet",                     // illustration (voir MTS_ART)
  badge: "populaire",                // "populaire", "nouveau" ou à supprimer
  prix: null,                        // null → « Sur devis »
  nom: "Caméra IP bullet 4 MP",
  desc: "Caméra extérieure haute définition, vision nocturne jusqu'à 30 m.",
  specs: ["4 MP", "IR 30 m", "IP67", "PoE"]
},
```

**Catégories disponibles** (champ `cat`) : `videosurveillance`, `controle-acces`,
`alarme`, `reseau`, `interphonie`, `energie`.

### Afficher des prix

Par défaut tous les produits affichent **« Sur devis »** — c'est volontaire, aucun prix
n'a été inventé. Pour afficher un tarif réel :

```js
prix: "185 000 FCFA",
```

Le libellé « Prix indicatif HT » s'ajoute automatiquement en dessous.

### Illustrations produits

Les visuels sont des dessins vectoriels intégrés (pas de photos), listés dans `MTS_ART` :
`bullet`, `dome`, `ptz`, `solar`, `nvr`, `kit`, `monitor`, `biometric`, `badge`, `maglock`,
`barrier`, `alarm`, `pir`, `smoke`, `siren`, `fence`, `switch`, `router`, `ap`, `rack`,
`patch`, `cable`, `fiber`, `rj45`, `intercom`, `ups`, `psu`, `tester`, `panel`.

**Pour utiliser de vraies photos produits** à la place, remplacez dans `assets/js/main.js`,
fonction `productCard()`, la ligne `svgArt(p.art)` par :

```js
'<img src="assets/img/produits/' + p.id + '.jpg" alt="' + p.nom + '" loading="lazy">'
```

puis déposez vos photos dans `assets/img/produits/` en les nommant d'après l'`id` du produit
(ex. `cam-bullet-4mp.jpg`). Format conseillé : 800 × 550 px, fond blanc, moins de 150 Ko.

---

## 4 bis. Modifier le pôle « Développement d'applications »

La page [applications.html](applications.html) est entièrement générée à partir de la
constante `MTS_SECTEURS_APPS`, en bas de `assets/js/data.js`. Trois secteurs y sont
définis : **Éducation**, **Santé** et **Finances**.

### Rendre une application accessible en ligne

Une seule ligne à changer, le champ `url` :

```js
url: null                                    // bouton « Demander une démonstration »
url: "https://pedagogie.pouls-scolaire.net/" // bouton d'accès direct, ouvre un nouvel onglet
```

L'étiquette en haut de la carte suit automatiquement : **En ligne** si l'adresse est
renseignée, **Sur demande** sinon.

### Ajouter une application

Copiez un bloc existant dans le tableau `apps` du secteur concerné et adaptez-le :

```js
{
  id: "mon-application",            // identifiant unique, sans espace ni accent
  nom: "Mon Application",
  categorie: "Gestion commerciale", // sous-titre orange
  couleur: "bleu",                  // bleu | violet | vert | orange | rose | sante
  icone: "briefcase",               // voir la liste MTS_ICONS
  desc: "Une phrase qui explique à quoi elle sert.",
  pourQui: ["Commerçants", "Grossistes"],
  atouts: ["Premier atout", "Deuxième atout", "Troisième atout"],
  libelle: "Accéder",               // texte du bouton principal
  url: null
}
```

### Le secteur Finances

Il ne présente pour l'instant **aucune application nommée** : son tableau `apps` est vide
et le site affiche à la place six domaines d'expertise (`expertise`). Dès que vous
disposez d'une application financière à mettre en avant, ajoutez-la dans `apps` comme
ci-dessus — le bloc d'expertise et les cartes cohabitent sans conflit.

### Le formulaire de contact pré-rempli

Les boutons « Nous écrire » des cartes pointent vers `contact.html?sujet=<id>`. L'objet
du formulaire est alors pré-sélectionné avec le nom de l'application. Le sujet générique
`contact.html?sujet=developpement` sélectionne « Développement d'applications ».

---

## 5. Comment fonctionne la demande de devis

1. Le visiteur clique sur **« Au devis »** sur les fiches produits.
2. La sélection est mémorisée dans son navigateur (`localStorage`) — il peut fermer la page
   et revenir plus tard.
3. Sur `devis.html`, il ajuste les quantités, remplit ses coordonnées, puis choisit
   **WhatsApp** ou **e-mail**.
4. Un message pré-rempli s'ouvre, listant les produits et ses coordonnées. **Il doit encore
   appuyer sur « Envoyer »** dans l'application.

Ce fonctionnement ne nécessite ni serveur ni base de données — mais il implique que
**rien n'est enregistré de votre côté** tant que le client n'a pas envoyé son message.

### Passer à un vrai formulaire par e-mail (optionnel)

Si vous préférez recevoir les demandes directement dans votre boîte mail sans que le client
ait à confirmer, créez un compte gratuit sur [Formspree](https://formspree.io) ou
[Web3Forms](https://web3forms.com), puis dans `devis.html` et `contact.html` remplacez :

```html
<form id="quote-form" novalidate>
```

par :

```html
<form id="quote-form" action="https://formspree.io/f/VOTRE_ID" method="POST">
```

et ajoutez un bouton `<button type="submit" class="btn btn-primary btn-block">Envoyer</button>`.

---

## 6. Mise en ligne — GitHub Pages

Le site est publié automatiquement sur **GitHub Pages** à partir du dépôt
[github.com/soumsmith/MTS](https://github.com/soumsmith/MTS).

**Adresse du site : https://mastertechnologysystems.com**

L'ancienne adresse `https://soumsmith.github.io/MTS/` redirige automatiquement vers le
domaine. Le fichier `site/CNAME` déclare ce domaine à GitHub : ne le supprimez pas.

### Comment ça marche

Le fichier `.github/workflows/deploy.yml` (à la racine du dépôt) met en ligne le contenu du
dossier `site/` à **chaque `git push` sur la branche `main`**. Aucune manipulation n'est
nécessaire : modifiez un fichier, poussez, le site est à jour en une à deux minutes.

```bash
git add . && git commit -m "Mise à jour des tarifs" && git push
```

L'avancement de chaque publication est visible dans l'onglet **Actions** du dépôt.
En cas de besoin, on peut aussi relancer la publication à la main depuis cet onglet
(bouton « Run workflow »).

### Réglage à faire une seule fois

Dans le dépôt GitHub : **Settings → Pages → Build and deployment → Source : `GitHub Actions`**.
Sans ce réglage, le workflow échoue et le site ne se publie pas.

### Le nom de domaine

Le domaine `mastertechnologysystems.com` est géré chez **OVH**. Sa zone DNS doit contenir :

| Type  | Sous-domaine | Cible                 |
|-------|--------------|-----------------------|
| A     | `@`          | `185.199.108.153`     |
| A     | `@`          | `185.199.109.153`     |
| A     | `@`          | `185.199.110.153`     |
| A     | `@`          | `185.199.111.153`     |
| CNAME | `www`        | `soumsmith.github.io.`|

Les enregistrements **MX** d'OVH doivent rester en place : ce sont eux qui gèrent la
messagerie du domaine. Les supprimer couperait la réception des e-mails.

Le certificat HTTPS est généré automatiquement par GitHub dans les minutes qui suivent
la mise en place du DNS. Cochez ensuite **Settings → Pages → Enforce HTTPS**.

### Autres hébergements possibles

Le site étant 100 % statique, il fonctionne aussi tel quel sur **Netlify** ou **Vercel**
(connectez le dépôt, dossier de publication : `site`), ou sur un hébergement classique en
envoyant le contenu de `site/` dans `public_html/` par FTP.

### Avant la mise en ligne — liste de contrôle

- [ ] Remplacer l'adresse e-mail dans `data.js`
- [ ] Vérifier le numéro WhatsApp (`2250748011247`)
- [ ] Préciser l'adresse exacte au Plateau (`data.js` + repère de carte dans `contact.html`)
- [ ] Compléter ou retirer les liens réseaux sociaux dans les pieds de page
- [ ] Ajuster les chiffres de la page d'accueil (section bleu marine) selon votre réalité
- [ ] Ajouter vos vraies références clients / réalisations si vous le souhaitez
- [ ] Renseigner les prix des produits que vous voulez afficher publiquement
- [ ] Ajouter les mentions légales et le RCCM si vous y êtes tenu

---

## 7. Personnaliser les couleurs

En haut de `assets/css/style.css`, section `:root` :

```css
--navy:   #14406b;   /* bleu du logo   */
--orange: #f7941e;   /* orange du logo */
--red:    #ee4b1e;   /* rouge-orangé   */
```

Une seule modification suffit, la couleur se propage à tout le site.

---

## 8. Compatibilité

Testé sur les versions récentes de Chrome, Edge, Firefox et Safari, sur ordinateur,
tablette et mobile. Les polices sont chargées depuis Google Fonts ; sans connexion,
le site reste parfaitement lisible avec les polices du système.
