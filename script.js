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
