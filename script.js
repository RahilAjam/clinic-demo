(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var b = data.business || {};
  var l = data.labels || {};
  var app = document.getElementById("app");
  var bar = document.getElementById("action-bar");
  if (!app || !bar) return;

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function httpUrl(value) {
    try {
      var u = new URL(String(value || ""), window.location.href);
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : "";
    } catch (e) {
      return "";
    }
  }

  function telUrl(phone) {
    var clean = String(phone || "").replace(/[^\d+]/g, "");
    return clean ? "tel:" + clean : "";
  }

  function waUrl(message) {
    var num = String(b.whatsapp || "").replace(/\D/g, "");
    if (!num) return "";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message || b.whatsappMessage || "");
  }

  function linkOrInert(href, className, inner, inertTitle) {
    if (href) {
      var external = href.indexOf("http") === 0;
      return '<a class="' + className + '" href="' + esc(href) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + inner + "</a>";
    }
    return '<a class="' + className + '" href="#" data-inert="true" aria-disabled="true" title="' +
      esc(inertTitle || l.sampleNote || "") + '">' + inner + "</a>";
  }

  function icon(name) {
    var body = {
      phone: '<path d="M6.6 3h3l1.2 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/>',
      whatsapp: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/><path d="M9.4 9.2c.3 3 2.6 5.3 5.6 5.6l1-1.6-2.1-1-1 1c-1.2-.5-2.1-1.4-2.6-2.6l1-1-1-2.1-1.9.7Z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
      check: '<path d="m5 12 4 4 10-10"/>',
      tooth: '<path d="M8 4c-2 0-3.5 1.6-3.5 3.6 0 2.4 1.2 3.5 1.8 6.1.4 1.7.7 5.3 2.4 5.3 1.5 0 1.5-3.6 2.8-3.6s1.3 3.6 2.8 3.6c1.7 0 2-3.6 2.4-5.3.6-2.6 1.8-3.7 1.8-6.1C17.5 5.6 16 4 14 4c-1.6 0-2.3 1-4 1S9.6 4 8 4Z"/>',
      sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M18 16l.7 2.1L21 19l-2.3.8L18 22l-.8-2.2L15 19l2.2-.9L18 16Z"/>',
      align: '<path d="M7 4v16M17 4v16M7 8h10M7 16h10"/>',
      crown: '<path d="M4 19h16M5 16l2-9 5 4 5-4 2 9H5Z"/>',
      child: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/>'
    }[name] || '<circle cx="12" cy="12" r="8"/>';

    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function toMinutes(value) {
    var parts = String(value || "0:0").split(":");
    return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
  }

  function fmtTime(value) {
    var parts = String(value || "0:0").split(":");
    var h = parseInt(parts[0], 10) || 0;
    var m = parseInt(parts[1], 10) || 0;
    var suffix = h >= 12 ? "PM" : "AM";
    var hour = h % 12 || 12;
    return hour + ":" + String(m).padStart(2, "0") + " " + suffix;
  }

  function slotsText(day, closedText) {
    if (!day || !day.slots || !day.slots.length) return closedText || l.closedToday || "";
    return day.slots.map(function (s) {
      return '<span class="slot">' + fmtTime(s.start) + "&nbsp;–&nbsp;" + fmtTime(s.end) + "</span>";
    }).join('<span class="slot-sep"> &nbsp;' + esc(l.slotSeparator || "·") + "&nbsp; </span>");
  }

  /* current day + time in the business's own timezone (default India) */
  function nowInZone() {
    var d = new Date();
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: b.timezone || "Asia/Kolkata", weekday: "short",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(d);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      var idx = order.indexOf(map.weekday);
      if (idx > -1) return { day: idx, mins: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
    } catch (e) { /* fall through to device time */ }
    return { day: (d.getDay() + 6) % 7, mins: d.getHours() * 60 + d.getMinutes() };
  }

  function isOpen(day, dayIdx) {
    if (!day || !day.slots || !day.slots.length) return false;
    var now = nowInZone();
    if (dayIdx !== now.day) return false;
    var mins = now.mins;
    return day.slots.some(function (s) {
      return mins >= toMinutes(s.start) && mins < toMinutes(s.end);
    });
  }

  function head(eyebrowKey, titleKey, subKey) {
    return '<div class="section__head reveal">' +
      (l[eyebrowKey] ? '<div class="section__eyebrow">' + esc(l[eyebrowKey]) + "</div>" : "") +
      "<h2>" + esc(l[titleKey]) + "</h2>" +
      (l[subKey] ? "<p>" + esc(l[subKey]) + "</p>" : "") + "</div>";
  }

  var isSample = !!(data.meta && data.meta.isFictionalSample);

  var hours = Array.isArray(data.hours) ? data.hours : [];
  var dayIndex = nowInZone().day; // Monday = 0
  var today = hours[dayIndex] || { slots: [] };
  var todayLabel = slotsText(today);
  var phoneHref = telUrl(b.phone);
  var waHref = waUrl(b.whatsappMessage);
  var mapHref = httpUrl(b.mapLink);

  function actionButton(href, className, label, iconName) {
    return linkOrInert(href, className, icon(iconName) + "<span>" + esc(label) + "</span>", l.sampleNote);
  }

  /* ---------- page ---------- */
  var html = "";

  html += '<a class="skip-link" href="#main">' + esc(l.skipToContent) + "</a>";

  /* top bar + hero */
  var langToggle = "";
  if (data.languages && Array.isArray(data.languages.available)) {
    var verifiedLang = data.languages.available.some(function (l) { return l.verified === true; });
    if (verifiedLang) {
      langToggle = '<button class="lang-toggle" type="button" aria-label="' +
        esc(l.languageLabel || "Language") + '">' +
        esc(l.languageLabel || "Language") + " ▾</button>";
    }
  }

  html += '<header class="topbar"><div class="wrap topbar__inner">' +
    '<div class="brand"><div class="brand__mark">' + esc((b.name || "").split(" ").map(function (w) { return w.charAt(0); }).slice(0, 2).join("")) + "</div>" +
    '<div class="brand__name">' + esc(b.name) + "</div></div>" +
    langToggle +
    '<span class="status" data-status-day="' + dayIndex + '"></span>' +
    "</div></header>";

  html += '<section class="hero" id="main"><div class="wrap hero__inner">' +
    '<div class="hero__copy">' +
    '<span class="eyebrow">' + esc(l.heroEyebrow) + "</span>" +
    "<h1>" + esc(b.name) + "</h1>" +
    '<p class="hero__tagline">' + esc(b.tagline) + "</p>" +
    '<div class="hero__today"><div class="hero__today-icon">' + icon("clock") + "</div><div>" +
    '<div class="hero__today-label">' + esc(l.today) + "</div>" +
    '<div class="hero__today-value">' + todayLabel + "</div></div></div>" +
    '<div class="hero__actions">' +
    actionButton(waHref, "btn btn--primary", l.heroCta, "whatsapp") +
    actionButton(phoneHref, "btn btn--ghost", l.heroSecondary, "phone") +
    "</div>";

  if (b.rating) {
    html += '<div class="hero__rating"><strong>' + esc(b.rating) + "</strong><span>" +
      esc(l.ratingLabel) + "</span>" +
      (b.reviewCount ? "<span>· " + esc(b.reviewCount) + " " + esc(l.reviewsSuffix) + "</span>" : "") +
      "</div>";
  }

  html += "</div>" +
    '<div class="hero__art" aria-hidden="true">' + icon("tooth") + "</div>" +
    "</div></section>";

  /* trust strip */
  html += '<section class="trust"><div class="wrap trust__grid reveal">' +
    '<div class="trust__item"><div class="trust__value">' + esc(b.rating) + "</div>" +
    '<div class="trust__label">' + esc(l.ratingLabel) + "</div>" +
    (b.reviewCount ? '<div class="trust__sub">' + esc(b.reviewCount) + " " + esc(l.reviewsSuffix) + "</div>" : "") + "</div>" +
    '<div class="trust__item"><div class="trust__value">' + esc(b.yearsOfPractice) + "</div>" +
    '<div class="trust__label">' + esc(l.yearsLabel) + "</div></div>" +
    '<div class="trust__item"><div class="trust__value">' + esc(b.patientsServed) + "</div>" +
    '<div class="trust__label">' + esc(l.patientsLabel) + "</div></div>" +
    "</div></section>";

  /* treatments */
  html += '<section class="section"><div class="wrap">' +
    head("treatmentsEyebrow", "treatmentsTitle", "treatmentsSubtitle") +
    '<div class="treatments">';

  (data.treatments || []).forEach(function (t) {
    var msg = (b.whatsappMessage || "") + " " + (t.title || "");
    html += '<article class="card card--treatment reveal">' +
      '<div class="card__icon">' + icon(t.icon) + "</div>" +
      "<h3>" + esc(t.title) + "</h3>" +
      "<p>" + esc(t.description) + "</p>" +
      linkOrInert(waUrl(msg), "card__link", esc(l.enquire), l.sampleNote) +
      "</article>";
  });

  html += "</div></div></section>";

  /* doctor */
  var doc = data.doctor || {};
  html += '<section class="section section--tint"><div class="wrap doctor">' +
    '<div class="avatar reveal" aria-hidden="true"><span class="avatar__initials">' + esc(doc.initials) + "</span></div>" +
    '<div class="reveal"><span class="doctor__badge">' + esc(l.doctorBadge) + "</span>" +
    "<h2>" + esc(l.doctorTitle) + "</h2>" +
    "<h3>" + esc(doc.name) + "</h3>" +
    '<p class="doctor__qual">' + esc(doc.qualification) + "</p>" +
    '<p class="doctor__bio">' + esc(doc.bio) + "</p>" +
    '<p class="doctor__focus">' + esc(doc.focus) + "</p></div>" +
    "</div></section>";

  /* booking steps */
  html += '<section class="section"><div class="wrap">' +
    head("bookingEyebrow", "bookingTitle", "bookingSubtitle") +
    '<div class="steps">';

  (data.bookingSteps || []).forEach(function (s) {
    html += '<article class="card step reveal"><h3>' + esc(s.title) + "</h3>" +
      "<p>" + esc(s.description) + "</p></article>";
  });

  html += "</div></div></section>";

  /* timings */
  html += '<section class="section section--tint"><div class="wrap">' +
    head("timingsEyebrow", "timingsTitle", "timingsSubtitle") +
    '<div class="card timings-card reveal"><table class="timings-table">' +
    "<thead><tr><th>" + esc(l.dayColumn) + "</th><th>" + esc(l.timingsColumn) +
    "</th><th>" + esc(l.statusColumn) + "</th></tr></thead><tbody>";

  hours.forEach(function (day, idx) {
    var emptyDay = !(day.slots && day.slots.length);
    html += "<tr" + (idx === dayIndex ? ' class="is-today"' : "") + ">" +
      '<th scope="row" class="day">' + esc(day.day) + "</th>" +
      '<td class="slots' + (emptyDay ? " slots--empty" : "") + '" data-label="' + esc(l.timingsColumn) + '">' + slotsText(day, "\u2014") + "</td>" +
      '<td class="state" data-label="' + esc(l.statusColumn) + '">' +
      '<span class="status" data-status-day="' + idx + '"></span></td>' +
      "</tr>";
  });

  html += "</tbody></table></div></div></section>";

  /* reviews */
  html += '<section class="section"><div class="wrap">' +
    head("reviewsEyebrow", "reviewsTitle", "reviewsSubtitle") +
    '<div class="reviews">';

  (data.reviews || []).forEach(function (r) {
    html += '<article class="card review reveal"><div class="review__quote" aria-hidden="true">' + esc(l.quoteMark) + "</div>" +
      "<p>" + esc(r.text) + "</p>" +
      '<div class="review__author">' + esc(r.author) + "</div></article>";
  });

  html += "</div></div></section>";

  /* FAQ — native details/summary accordion, no JS needed */
  html += '<section class="section"><div class="wrap">' +
    head("faqEyebrow", "faqTitle", "faqSubtitle") +
    '<div class="faqs">';

  (data.faq || []).forEach(function (q) {
    html += '<details class="faq-item">' +
      '<summary>' + esc(q.q) + '</summary>' +
      '<p>' + esc(q.a) + '</p>' +
      '</details>';
  });

  html += '</div></div></section>';

  /* emergency */
  html += '<section class="section"><div class="wrap">' +
    '<div class="emergency reveal">' +
    "<h2>" + esc(l.emergencyTitle) + "</h2>" +
    "<p>" + esc(l.emergencyText) + "</p>" +
    '<a class="emergency__phone" href="' + esc(phoneHref) + '">' + esc(b.phone) + "</a>" +
    actionButton(phoneHref, "btn", l.emergencyCta, "phone") +
    "</div></div></section>";

  /* visit / map */
  html += '<section class="section section--tint"><div class="wrap visit">' +
    '<div class="visit__info reveal"><div class="section__head">' +
    (l.visitEyebrow ? '<div class="section__eyebrow">' + esc(l.visitEyebrow) + "</div>" : "") +
    "<h2>" + esc(l.visitTitle) + "</h2><p>" + esc(l.visitSubtitle) + "</p></div>" +
    '<div class="visit__row">' + icon("pin") + "<div><div class=\"visit__label\">" + esc(l.addressTitle) +
    "</div><div class=\"visit__value\">" + esc(b.address) + "</div></div></div>" +
    '<div class="visit__row">' + icon("clock") + "<div><div class=\"visit__label\">" + esc(l.today) +
    "</div><div class=\"visit__value\">" + todayLabel + "</div></div></div>" +
    linkOrInert(mapHref, "btn btn--primary", icon("pin") + "<span>" + esc(l.directions) + "</span>", l.sampleNote) +
    "</div>" +
    (b.mapQuery
      ? '<div class="map-card map-card--embed reveal"><iframe title="' + esc(l.mapTitle || "Map") + '" loading="lazy" ' +
        'referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(b.mapQuery) + '&output=embed"></iframe></div>'
      : '<div class="map-card reveal" aria-hidden="true"><div class="map-card__pin">' + icon("pin") + "</div>" +
        '<div class="map-card__hint">' + esc(b.locality) + "</div></div>") +
    "</div></section>";

  /* footer */
  html += '<footer class="footer"><div class="wrap">' +
    '<div class="footer__note">' + esc(l.footerNote) + "</div>" +
    '<p class="footer__sample">' + esc(isSample ? l.sampleNote : (l.demoNote || "")) + "</p>" +
    "</div></footer>";

  app.innerHTML = html;

  /* stagger the reveal items so they fade in one after another */
  Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) {
    var idx = 0;
    var s = el.previousElementSibling;
    while (s) { if (s.classList.contains("reveal")) idx++; s = s.previousElementSibling; }
    el.style.transitionDelay = (Math.min(idx, 5) * 80) + "ms";
  });

  /* sticky mobile action bar */
  bar.innerHTML =
    actionButton(phoneHref, "btn btn--primary btn--block", l.call, "phone") +
    actionButton(waHref, "btn btn--ghost btn--block", l.whatsapp, "whatsapp");

  /* document metadata */
  document.title = l.pageTitle || b.name || "";
  var meta = document.querySelector('meta[name="description"]');
  if (meta && b.tagline) meta.setAttribute("content", b.tagline);

  /* structured data so Google can read the business details */
  (function addSchema() {
    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    var spec = [];
    hours.forEach(function (d, i) {
      (d.slots || []).forEach(function (s) {
        spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: days[i], opens: s.start, closes: s.end });
      });
    });
    var ld = {
      "@context": "https://schema.org",
      "@type": b.schemaType || "LocalBusiness",
      name: b.name, description: b.tagline, telephone: b.phone, address: b.address
    };
    if (mapHref) ld.hasMap = mapHref;
    if (spec.length) ld.openingHoursSpecification = spec;
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  })();

  /* ---------- behaviour ---------- */
  function applyStatuses() {
    var todayIdx = nowInZone().day;
    var nodes = document.querySelectorAll("[data-status-day]");
    Array.prototype.forEach.call(nodes, function (node) {
      var idx = parseInt(node.getAttribute("data-status-day"), 10);
      var row = node.closest && node.closest("tr");
      if (row) row.classList.toggle("is-today", idx === todayIdx);
      if (idx !== todayIdx) {
        var hasSlots = !!(hours[idx] && hours[idx].slots && hours[idx].slots.length);
        node.textContent = hasSlots ? (l.openDay || "Open") : (l.closedDay || "Closed");
        node.className = "status " + (hasSlots ? "status--day" : "status--closed");
        return;
      }
      var open = isOpen(hours[idx], idx);
      node.textContent = open ? l.openNow : l.closedNow;
      node.className = "status " + (open ? "status--open" : "status--closed");
    });
  }

  applyStatuses();
  window.setInterval(applyStatuses, 60000);

  document.addEventListener("click", function (event) {
    var inert = event.target.closest && event.target.closest('[data-inert="true"]');
    if (inert) event.preventDefault();
  });

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);
          /* once faded in, drop the reveal classes so card hover effects work normally */
          el.addEventListener("transitionend", function done(ev) {
            if (ev.target !== el || ev.propertyName !== "opacity") return;
            el.removeEventListener("transitionend", done);
            el.classList.remove("reveal", "is-visible");
            el.style.transitionDelay = "";
          });
        }
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { observer.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-visible"); });
  }
})();
