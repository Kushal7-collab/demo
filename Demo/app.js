/* Demo Care Clinic - page logic. All text comes from data.js (no fetch). */
(function () {
  "use strict";

  var DATA = window.CLINIC_DATA;
  var STORAGE_KEY = "demo-care-clinic-lang";
  var LANGS = ["en", "mr", "hi"];
  var currentLang = "en";
  var searchText = "";

  function pickLang() {
    /* A remembered choice wins over the URL, so reloading a page opened
       with ?lang=... does not undo a language the visitor tapped.
       The URL is still honoured on a first visit (e.g. from the QR code). */
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* localStorage can be unavailable on some file:// setups */ }
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get("lang");
    if (fromUrl && LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    return "en";
  }

  function t(field) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[currentLang] || field.en || "";
  }

  function formatPrice(price) {
    return "\u20B9" + Number(price).toLocaleString("en-IN");
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso + "T00:00:00");
      if (isNaN(d.getTime())) return iso;
      return new Intl.DateTimeFormat(currentLang === "en" ? "en-IN" : currentLang + "-IN", {
        day: "numeric", month: "short", year: "numeric"
      }).format(d);
    } catch (e) { return iso; }
  }

  function el(id) { return document.getElementById(id); }

  function renderRates() {
    var dict = DATA.i18n[currentLang];
    var container = el("ratesContainer");
    container.innerHTML = "";
    var anyVisible = false;

    DATA.categories.forEach(function (cat) {
      var rows = DATA.rates.filter(function (r) {
        if (r.category !== cat) return false;
        if (!searchText) return true;
        var haystack = (r.name.en + " " + r.name.mr + " " + r.name.hi).toLowerCase();
        return haystack.indexOf(searchText) !== -1;
      });
      if (!rows.length) return;
      anyVisible = true;

      var group = document.createElement("div");
      group.className = "rate-group";

      var h = document.createElement("h3");
      h.textContent = dict.categoryNames[cat] || cat;
      group.appendChild(h);

      var table = document.createElement("table");
      var thead = document.createElement("thead");
      var headRow = document.createElement("tr");
      var th1 = document.createElement("th"); th1.textContent = dict.service;
      var th2 = document.createElement("th"); th2.className = "price"; th2.textContent = dict.price + " (\u20B9)";
      headRow.appendChild(th1); headRow.appendChild(th2);
      thead.appendChild(headRow);
      table.appendChild(thead);

      var tbody = document.createElement("tbody");
      rows.forEach(function (r) {
        var tr = document.createElement("tr");
        var td1 = document.createElement("td"); td1.textContent = t(r.name);
        var td2 = document.createElement("td"); td2.className = "price"; td2.textContent = formatPrice(r.price);
        tr.appendChild(td1); tr.appendChild(td2);
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      group.appendChild(table);
      container.appendChild(group);
    });

    el("noResults").hidden = anyVisible;
  }

  function renderDoctors() {
    var dict = DATA.i18n[currentLang];
    var list = el("doctorsList");
    list.innerHTML = "";
    DATA.doctors.forEach(function (doc) {
      var card = document.createElement("article");
      card.className = "doctor-card";

      var name = document.createElement("p");
      name.className = "doctor-name";
      name.textContent = t(doc.name);
      card.appendChild(name);

      var qual = document.createElement("p");
      var qualLabel = document.createElement("strong"); qualLabel.textContent = dict.qualification + ": ";
      qual.appendChild(qualLabel);
      qual.appendChild(document.createTextNode(doc.qualification));
      card.appendChild(qual);

      var reg = document.createElement("p");
      var regLabel = document.createElement("strong"); regLabel.textContent = dict.regNo + ": ";
      reg.appendChild(regLabel);
      reg.appendChild(document.createTextNode(doc.regNo));
      card.appendChild(reg);

      list.appendChild(card);
    });
  }

  function render(lang) {
    currentLang = lang;
    var dict = DATA.i18n[lang];
    document.documentElement.lang = lang;

    /* Language buttons */
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    /* Demo banner */
    el("demoBanner").textContent = dict.demoBanner;
    el("demoBannerSub").textContent = dict.demoBannerSub;

    /* Header */
    el("clinicName").textContent = t(DATA.clinicName);
    el("clinicTagline").textContent = t(DATA.tagline);
    el("addressLabel").textContent = dict.addressLabel;
    el("clinicAddress").textContent = t(DATA.address).join(" ");
    el("timingsLabel").textContent = dict.timingsLabel;
    el("clinicTimings").textContent = t(DATA.timings);
    /* Phone number is plain text, never a tel: link */
    el("phoneDisplay").textContent = DATA.phoneDisplay;

    var btnCall = el("btnCall");
    btnCall.textContent = dict.call;

    var btnWa = el("btnWhatsapp");
    btnWa.textContent = dict.whatsapp;

    /* In demo mode Call/WhatsApp are inert: clicking shows the
       "disabled in demo" message instead of dialling (see handler below). */
    el("demoDisabledNote").textContent = dict.demoDisabledMessage;
    el("demoDisabledNote").hidden = true;
    if (DATA.demoMode) {
      [btnCall, btnWa].forEach(function (b) {
        b.href = "#";
        b.setAttribute("aria-disabled", "true");
        b.classList.add("is-disabled");
      });
    } else {
      btnCall.href = "tel:" + DATA.phoneTel;
      btnCall.removeAttribute("aria-disabled");
      btnCall.classList.remove("is-disabled");
      btnWa.href = "https://wa.me/" + DATA.whatsappNumber + "?text=" + encodeURIComponent(dict.whatsappMessage);
      btnWa.removeAttribute("aria-disabled");
      btnWa.classList.remove("is-disabled");
    }

    var btnDir = el("btnDirections");
    btnDir.textContent = dict.directions;
    btnDir.href = DATA.mapsUrl;

    /* Rate list heading, search, buttons (screen + print copies) */
    el("rateTitle").textContent = dict.rateListTitle;
    el("lastUpdatedLabel").textContent = dict.lastUpdated;
    el("lastUpdatedDate").textContent = formatDate(DATA.ratesLastUpdated);
    el("searchLabel").textContent = dict.searchLabel;
    el("searchInput").placeholder = dict.searchPlaceholder;
    el("btnPrintRates").textContent = dict.printRateList;
    el("posterLink").textContent = dict.printPoster;
    el("posterLink").href = "poster.html?lang=" + lang;
    el("posterHint").textContent = dict.posterHint;
    el("pClinicName").textContent = t(DATA.clinicName);
    el("pClinicMeta").textContent = t(DATA.address).map(function (line) { return line.replace(/,\s*$/, ""); }).join(", ") + "  |  " + DATA.phoneDisplay + "  |  " + t(DATA.timings);
    el("pRateTitle").textContent = dict.rateListTitle + " (\u20B9)";
    el("pLastUpdated").textContent = dict.lastUpdated + ": " + formatDate(DATA.ratesLastUpdated);

    el("noResults").textContent = dict.noResults;

    /* Doctors */
    el("doctorsTitle").textContent = dict.doctorsTitle;
    renderDoctors();

    /* Patient information (short sample text labelled "Sample" in data.js) */
    el("patientInfoTitle").textContent = dict.patientInfoTitle;
    el("patientRightsTitle").textContent = dict.patientRightsTitle;
    el("rightsBadge").textContent = dict.sampleBadge;
    el("rightsText").textContent = dict.rightsSample;
    el("requestRecordsTitle").textContent = dict.requestRecordsTitle;
    el("billBadge").textContent = dict.sampleBadge;
    el("billText").textContent = dict.billSample;

    el("footerNote").textContent = dict.footerNote;

    renderRates();
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      try { window.history.replaceState(null, "", window.location.pathname + "?lang=" + lang); } catch (e) { /* ignore */ }
      render(lang);
    });
  });

  el("searchInput").addEventListener("input", function (e) {
    searchText = e.target.value.trim().toLowerCase();
    renderRates();
  });

  /* Demo mode: Call/WhatsApp must not dial - show the message instead */
  ["btnCall", "btnWhatsapp"].forEach(function (id) {
    el(id).addEventListener("click", function (e) {
      if (DATA.demoMode) {
        e.preventDefault();
        el("demoDisabledNote").hidden = false;
      }
    });
  });

  el("btnPrintRates").addEventListener("click", function () { window.print(); });

  render(pickLang());
})();
