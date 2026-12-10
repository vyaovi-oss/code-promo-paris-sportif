/* ============================================================
   GOOGLE (statistiques des visiteurs) — chargé sur toutes les pages
   ============================================================ */
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(function () {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=GTM-PDXKSCQW";
  document.head.appendChild(s);
})();

/* ============================================================
   RÉGLAGES — c'est le SEUL endroit à modifier pour les liens.
   Remplace les liens 1xBet et Melbet par tes liens affiliés.
   ============================================================ */
const LIENS = {
  "1xbet":  "https://reffpa.com/L?tag=d_6453418m_97c_&site=6453418&ad=97",
  "melbet": "https://refpa3665.com/L?tag=d_6453433m_59775c_&site=6453433&ad=59775",
  "1win":   "https://lkdd.cc/543b26",
  "whatsapp": "https://whatsapp.com/channel/0029Vb8ndj9GufIrQJ6QW42e"
};

// Met les bons liens sur tous les boutons qui ont data-lien="..."
document.querySelectorAll("[data-lien]").forEach(function (a) {
  const cle = a.getAttribute("data-lien");
  if (LIENS[cle]) {
    a.href = LIENS[cle];
    a.target = "_blank";
    a.rel = "sponsored nofollow noopener";
  }
});

// Bouton "Copier le code"
function afficherMessage(texte) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = texte;
  t.classList.add("visible");
  setTimeout(function () { t.classList.remove("visible"); }, 2200);
}

document.querySelectorAll("[data-copier]").forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const code = bouton.getAttribute("data-copier");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(function () {
        afficherMessage("✅ Code " + code + " copié !");
      });
    } else {
      afficherMessage("Ton code : " + code);
    }
  });
});

// Année automatique dans le pied de page
document.querySelectorAll(".annee").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* ============================================================
   BANNIÈRES — rotation automatique sur toutes les pages
   Pour ajouter une bannière : mets l'image dans /images
   et ajoute une ligne dans la bonne liste ci-dessous.
   ============================================================ */
var BANNIERES = {
  // ---------- 1XBET (pages 1xBet + pages générales) ----------
  "1xbet": {
    large: [
      { img: "1xbet-750x100.gif",   l: 750, h: 100, nom: "1xbet-100e-a" },
      { img: "1xbet-750x100-b.gif", l: 750, h: 100, nom: "1xbet-100e-b" }
    ],
    carre: [
      { img: "1xbet-300x250.gif", l: 300, h: 250, nom: "1xbet-inscription" }
    ],
    petite: [
      { img: "1xbet-300x50.gif", l: 300, h: 50, nom: "1xbet-cotes" }
    ]
  },
  // ---------- MELBET (uniquement sur les pages Melbet) ----------
  "melbet": {
    large: [
      { img: "melbet-728x90.jpg", l: 728, h: 90, nom: "melbet-bonus-large" }
    ],
    carre: [
      { img: "melbet-300x250.jpg", l: 300, h: 250, nom: "melbet-bonus-carre" }
    ],
    petite: [
      // Ajouter ici une petite bannière Melbet en français (320x50 ou 300x50)
    ]
  }
};

// Quel bookmaker pour cette page ?
// Page Melbet = adresse contient "melbet" (mais pas "1xbet", pour le comparatif) → Melbet
// Toutes les autres pages → 1xBet
var BK_PAGE = (function () {
  var p = location.pathname.toLowerCase();
  if (p.indexOf("melbet") !== -1 && p.indexOf("1xbet") === -1) return "melbet";
  return "1xbet";
})();

(function () {
  var base = "/images/";

  var css = document.createElement("style");
  css.textContent =
    ".banniere{display:flex;justify-content:center;margin:22px auto}" +
    ".banniere a{display:block;line-height:0}" +
    ".banniere img{max-width:100%;height:auto;border-radius:6px}" +
    ".ban-pc{display:none}" +
    "@media(min-width:760px){.ban-pc{display:flex}.ban-mobile{display:none}}" +
    ".ban-collante{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#101513;padding:6px 0;display:flex;justify-content:center;box-shadow:0 -4px 12px rgba(0,0,0,.25)}" +
    ".ban-collante .fermer{position:absolute;right:6px;top:-26px;background:#101513;color:#fff;border:0;border-radius:6px 6px 0 0;padding:4px 10px;font-size:14px;cursor:pointer}" +
    "@media(min-width:760px){.ban-collante{display:none}}" +
    "body.avec-collante{padding-bottom:64px}";
  document.head.appendChild(css);

  // Mélange une liste pour que chaque emplacement montre une bannière différente
  function melange(liste) {
    var copie = liste.slice();
    for (var i = copie.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = copie[i]; copie[i] = copie[j]; copie[j] = t;
    }
    return copie;
  }
  var pool = BANNIERES[BK_PAGE];
  var tirage = { large: melange(pool.large || []), carre: melange(pool.carre || []), petite: melange(pool.petite || []) };
  var compteur = { large: 0, carre: 0, petite: 0 };
  function suivante(type) {
    var liste = tirage[type];
    var b = liste[compteur[type] % liste.length];
    compteur[type]++;
    return b;
  }

  function banniere(type, position, classe) {
    var b = suivante(type);
    if (!b) return document.createComment("pas de bannière " + type);
    var lien = LIENS[BK_PAGE] || LIENS["1xbet"];
    var div = document.createElement("div");
    div.className = "banniere " + (classe || "");
    div.innerHTML =
      '<a href="' + lien + '" data-suivi="' + BK_PAGE + '" data-emplacement="' + position + ' | ' + b.nom + '" target="_blank" rel="sponsored nofollow noopener">' +
      '<img src="' + base + b.img + '" width="' + b.l + '" height="' + b.h + '" alt="' + BK_PAGE + ' : inscris-toi avec le code promo FAPRONO" loading="lazy"></a>';
    return div;
  }

  var article = document.querySelector(".article");
  if (article) {
    // 1. Haut de l'article : bannière large (ordinateur)
    var h1 = article.querySelector("h1");
    if (h1) h1.parentNode.insertBefore(banniere("large", "haut", "ban-pc"), h1);
    // 2. Milieu de l'article : carré 300x250
    var titres = article.querySelectorAll("h2");
    var milieu = titres[2] || titres[1] || titres[0];
    if (milieu) milieu.parentNode.insertBefore(banniere("carre", "milieu"), milieu);
    // 3. Fin de l'article (avant la FAQ) : bannière large, sur téléphone et ordinateur
    var fin = null;
    for (var k = 0; k < titres.length; k++) {
      if (/Questions fréquentes/i.test(titres[k].textContent)) { fin = titres[k]; break; }
    }
    if (fin) fin.parentNode.insertBefore(banniere("large", "fin"), fin);
    else article.appendChild(banniere("large", "fin"));
  } else {
    // Page d'accueil : sous le bandeau principal
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.parentNode.insertBefore(banniere("carre", "accueil", "ban-mobile"), hero.nextSibling);
      hero.parentNode.insertBefore(banniere("large", "accueil", "ban-pc"), hero.nextSibling);
    }
  }

  // Petite bannière collée en bas de l'écran sur téléphone (avec bouton fermer)
  if (window.innerWidth < 760 && tirage.petite.length) {
    var bas = banniere("petite", "collante", "");
    bas.className = "ban-collante";
    var x = document.createElement("button");
    x.className = "fermer"; x.textContent = "✕"; x.setAttribute("aria-label", "Fermer la bannière");
    x.addEventListener("click", function () { bas.remove(); document.body.classList.remove("avec-collante"); });
    bas.appendChild(x);
    document.body.appendChild(bas);
    document.body.classList.add("avec-collante");
  }
})();


/* ============================================================
   SUIVI DES CLICS (Google Analytics)
   Événement "clic_affilie" : bookmaker + emplacement + page
   Événement "copie_code" : quand quelqu'un copie FAPRONO
   ============================================================ */
document.addEventListener("click", function (e) {
  var a = e.target.closest ? e.target.closest("a[data-lien], a[data-suivi]") : null;
  if (a) {
    var bk = a.getAttribute("data-lien") || a.getAttribute("data-suivi");
    var emplacement = a.getAttribute("data-emplacement") ||
      (a.closest(".carte") ? "carte-bookmaker" : a.closest(".whatsapp, .encadre") ? "encadre" : "bouton");
    gtag("event", bk === "whatsapp" ? "clic_whatsapp" : "clic_affilie", {
      Bookmaker: bk,
      Emplacement: emplacement,
      Page: location.pathname
    });
    return;
  }
  var c = e.target.closest ? e.target.closest("[data-copier]") : null;
  if (c) gtag("event", "copie_code", { code: c.getAttribute("data-copier"), Page: location.pathname });
}, true);
