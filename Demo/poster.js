/* Demo Care Clinic - poster page. QR content comes from data.js siteUrl. */
(function () {
  "use strict";

  var DATA = window.CLINIC_DATA;
  var LANGS = ["en", "mr", "hi"];
  var STORAGE_KEY = "demo-care-clinic-lang";

  function pickLang() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (fromUrl && LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* ignore */ }
    return "en";
  }

  function t(field, lang) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.en || "";
  }

  function el(id) { return document.getElementById(id); }

  var lang = pickLang();
  var dict = DATA.i18n[lang];
  document.documentElement.lang = lang;

  /* QR target: the site URL from data.js, kept in the chosen language */
  var qrUrl = DATA.siteUrl;
  if (lang !== "en") {
    qrUrl += (qrUrl.indexOf("?") === -1 ? "?" : "&") + "lang=" + lang;
  }

  el("demoBanner").textContent = dict.demoBanner;
  el("demoBannerSub").textContent = dict.demoBannerSub;
  el("posterDemoNote").textContent = dict.demoBanner;
  el("clinicName").textContent = t(DATA.clinicName, lang);
  el("clinicTagline").textContent = t(DATA.tagline, lang);
  el("posterTitle").textContent = dict.posterTitle;
  el("posterSub").textContent = dict.posterSub;
  el("posterOrVisitLabel").textContent = dict.posterOrVisit;
  el("posterUrl").textContent = DATA.siteUrl;
  el("posterAddressLabel").textContent = dict.addressLabel;
  el("posterAddress").textContent = t(DATA.address, lang).join(" ");
  el("posterTimingsLabel").textContent = dict.timingsLabel;
  el("posterTimings").textContent = t(DATA.timings, lang);
  el("posterPhone").textContent = DATA.phoneDisplay;
  el("btnPrintPoster").textContent = dict.printPosterButton;
  el("backLink").textContent = dict.backToRateList;
  el("backLink").href = "index.html?lang=" + lang;
  el("printHint").textContent = dict.printHint;

  /* Local QR library (vendor/qrcode.min.js). If it fails to load, the
     printed URL below still lets patients type the address manually. */
  var qrBox = el("qrBox");
  try {
    if (window.QRCode) {
      new window.QRCode(qrBox, {
        text: qrUrl,
        width: 392,
        height: 392,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    }
  } catch (e) { /* fall through to the text fallback */ }

  if (!qrBox.querySelector("img") && !qrBox.querySelector("canvas")) {
    var fb = el("qrFallback");
    fb.hidden = false;
    fb.textContent = qrUrl;
  }

  el("btnPrintPoster").addEventListener("click", function () { window.print(); });
})();
