/* ============================================================
   BOUTON WHATSAPP FLOTTANT (chaîne) — sur toutes les pages
   ============================================================ */
(function () {
  var css = document.createElement("style");
  css.textContent =
    ".wa-flottant{position:fixed;right:16px;bottom:18px;z-index:45;display:flex;align-items:center;gap:8px;" +
    "background:#25D366;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:12px 16px;" +
    "border-radius:40px;box-shadow:0 6px 18px rgba(0,0,0,.25)}" +
    ".wa-flottant svg{width:24px;height:24px;flex:none}" +
    ".wa-flottant:hover{filter:brightness(.95)}" +
    "body.avec-collante .wa-flottant{bottom:100px}" +
    "@media(max-width:420px){.wa-flottant span{display:none}.wa-flottant{padding:13px}}";
  document.head.appendChild(css);

  var a = document.createElement("a");
  a.className = "wa-flottant";
  a.href = LIENS.whatsapp;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("data-lien", "whatsapp");
  a.setAttribute("data-emplacement", "bouton-flottant");
  a.setAttribute("aria-label", "Rejoindre la chaîne WhatsApp : pronos gratuits");
  a.innerHTML =
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8C29 8.7 23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.6l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 10 5 16 5s11 4.9 11 10.8-5 10.6-11 10.6zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z"/></svg>' +
    "<span>Pronos gratuits</span>";
  document.body.appendChild(a);
})();
