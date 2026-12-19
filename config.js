/* ====== COMPLETEAZĂ AICI (singurul fișier pe care îl editezi) ====== */
var CONFIG = {
  STRIPE_LINK: "https://buy.stripe.com/test_6oU9ALcGq1u50f9agqc7u00",         // linkul de plată LIVE din Stripe, nu cel de test
  DOWNLOAD_URL: "https://github.com/tempopro2026-source/tp-dl-7f3k2q9x/releases/download/v1.4/TempoPro_Setup.exe", // installerul COMPLET (build full), doar pe pagina de mulțumire
  TRIAL_URL: "https://github.com/tempopro2026-source/tp-dl-7f3k2q9x/releases/download/proba-v1.4/TempoPro_Proba.exe",      // installerul de PROBĂ (build trial), public; folosit doar în proba.html
  PRICE: "98 RON",
  VAT_NOTE: "",                                            // ex: "TVA inclus" sau "PFA neplătitor de TVA"; lasă gol dacă nu e cazul
  TRIAL_DAYS: 5,
  EMAIL: "tempo.pro.2026@gmail.com",
  SELLER: ""                                               // ex: "Nume Prenume PFA · CUI 12345678 · Localitate, județ"
};
/* =================================================================== */

(function () {
  function $(id) { return document.getElementById(id); }
  function set(id, fn) { var e = $(id); if (e) fn(e); }

  set("price", function (e) { e.textContent = CONFIG.PRICE; });
  set("vat", function (e) { e.textContent = CONFIG.VAT_NOTE; e.hidden = !CONFIG.VAT_NOTE; });
  set("buyBtn", function (e) { e.href = CONFIG.STRIPE_LINK; });
  set("dlBtn", function (e) { e.href = CONFIG.DOWNLOAD_URL; });
  set("trialExe", function (e) { e.href = CONFIG.TRIAL_URL; });
  document.querySelectorAll(".trialdays").forEach(function (e) { e.textContent = CONFIG.TRIAL_DAYS; });
  ["mail", "mail2"].forEach(function (id) {
    set(id, function (a) { a.href = "mailto:" + CONFIG.EMAIL; a.textContent = CONFIG.EMAIL; });
  });
  set("yr", function (e) { e.textContent = new Date().getFullYear(); });
  set("seller", function (e) { e.textContent = CONFIG.SELLER; e.hidden = !CONFIG.SELLER; });
})();
