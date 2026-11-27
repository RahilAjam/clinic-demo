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

  function isPlaceholder(value) {
    return /^\s*\[[^\]]+\]\s*$/.test(String(value == null ? "" : value));
  }

  function hasValue(value) {
    var v = String(value == null ? "" : value).trim();
    return !!v && !isPlaceholder(v);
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
    return clean && clean.replace(/\D/g, "") ? "tel:" + clean : "";
  }

  function mailUrl(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim()) ? "mailto:" + String(email).trim() : "";
  }

  function waUrlTo(number, message) {
    var num = String(number || "").replace(/\D/g, "");
    if (!num) return "";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message || "");
  }

  function waUrl(message) {
    return waUrlTo(b.whatsapp, message || b.whatsappMessage);
  }

  function actionLink(href, className, inner, label) {
    if (!href) return "";
    var external = /^https?:\/\//i.test(href);
    return '<a class="' + className + '" href="' + esc(href) + '"' +
      (external ? ' target="_blank" rel="noopener noreferrer"' : "") +
      (label ? ' aria-label="' + esc(label) + '"' : "") + ">" + inner + "</a>";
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
      child: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/>',
      calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',
      shield: '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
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

  function nowInZone() {
    var d = new Date();
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: b.timezone, weekday: "short",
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

  function businessISODate() {
    var d = new Date();
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: b.timezone, year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(d);
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      if (m.year && m.month && m.day) return m.year + "-" + m.month + "-" + m.day;
    } catch (e) { /* fall through */ }
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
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

  var hours = Array.isArray(data.hours) ? data.hours : [];
  var dayIndex = nowInZone().day;
  var today = hours[dayIndex] || { slots: [] };
  var todayLabel = slotsText(today);
  var phoneHref = telUrl(b.phone);
  var waHref = waUrl(b.whatsappMessage);
  var mapHref = httpUrl(b.mapLink);
  var emailHref = mailUrl(b.email);
  var dev = data.developer || {};
  var devLabels = dev.labels || {};
  var sellerWaHref = waUrlTo(dev.whatsapp || dev.number, dev.message);
  var imageNote = data.meta && data.meta.imageNote ? data.meta.imageNote : "";
  var media = data.media || {};
  var displayName = hasValue(b.name) ? b.name : (l.demoName || "Clinic Demo");
  var initialMark = displayName.split(" ").map(function (w) { return w.charAt(0); }).slice(0, 2).join("");

  /* ---------- page ---------- */
  var html = "";

  html += '<a class="skip-link" href="#main">' + esc(l.skipToContent || "Skip to content") + "</a>";

  if (sellerWaHref) {
    html += '<div class="seller-banner" role="region" aria-label="' + esc(devLabels.bannerAria || devLabels.bannerPrefix || "") + '">' +
      '<div class="wrap seller-banner__inner">' +
      '<span class="seller-banner__text">' + esc(devLabels.bannerPrefix) +
      ' <span aria-hidden="true">·</span> ' + esc(devLabels.bannerPrompt) + "</span>" +
      actionLink(sellerWaHref, "seller-banner__link", esc(devLabels.bannerAction), devLabels.bannerAria) +
      "</div></div>";
  }

  var navItems = [
    ["#treatments", l.navServices],
    ["#team", l.navTeam],
    ["#about", l.navAbout],
    ["#booking", l.navBooking],
    ["#reviews", l.navReviews],
    ["#location", l.navContact]
  ];
  var navLinks = navItems.map(function (item) {
    return '<a href="' + item[0] + '">' + esc(item[1]) + "</a>";
  }).join("");

  html += '<header class="site-header" id="top"><div class="wrap site-header__inner">' +
    '<a class="brand" href="#top">' +
    '<span class="brand__mark" aria-hidden="true">' + esc(initialMark) + "</span>" +
    '<span class="brand__name">' + esc(displayName) + "</span></a>" +
    '<nav class="site-nav" id="site-nav" aria-label="' + esc(l.navPrimary || "Primary navigation") + '">' + navLinks + "</nav>" +
    '<div class="site-header__actions">' +
    actionLink("#booking", "btn btn--sm btn--primary", icon("calendar") + "<span>" + esc(l.navBook) + "</span>", l.navBook) +
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="' + esc(l.menuOpen) + '">' +
    '<span class="nav-toggle__bars" aria-hidden="true">' + icon("menu") + "</span></button>" +
    "</div></div></header>";

  html += '<main id="main">';

  /* hero */
  html += '<section class="hero" aria-labelledby="hero-title"><div class="wrap hero__inner">' +
    '<div class="hero__copy">' +
    '<span class="eyebrow">' + esc(hasValue(l.heroEyebrow) ? l.heroEyebrow : "Welcome") + "</span>" +
    '<h1 id="hero-title">' + esc(l.heroHeadline || b.name) + "</h1>" +
    '<p class="hero__tagline">' + esc(hasValue(b.tagline) ? b.tagline : l.heroDescription) + "</p>" +
    '<div class="hero__today"><div class="hero__today-icon">' + icon("clock") + "</div><div>" +
    '<div class="hero__today-label">' + esc(l.today) + "</div>" +
    '<div class="hero__today-value">' + todayLabel + "</div></div></div>" +
    '<div class="hero__actions">' +
    actionLink("#booking", "btn btn--primary", icon("calendar") + "<span>" + esc(l.heroCta) + "</span>") +
    (phoneHref
      ? actionLink(phoneHref, "btn btn--ghost", icon("phone") + "<span>" + esc(l.heroSecondary) + "</span>")
      : actionLink("#location", "btn btn--ghost", icon("pin") + "<span>" + esc(l.heroSecondaryAlt) + "</span>")) +
    "</div>" +
    "</div>" +
    '<figure class="hero__media reveal">' +
    (media.hero ? '<img src="' + esc(media.hero) + '" alt="' + esc(media.heroAlt || "") + '" width="1200" height="1500" loading="eager" fetchpriority="high" decoding="async">' : "") +
    (imageNote ? '<figcaption class="sr-only">' + esc(imageNote) + "</figcaption>" : "") +
    "</figure></div></section>";

  /* trust / approach */
  var trustItems = [];
  if (hasValue(b.rating) || hasValue(b.reviewCount)) {
    trustItems.push({
      value: hasValue(b.rating) ? b.rating : "—",
      label: l.ratingLabel,
      sub: hasValue(b.reviewCount) ? b.reviewCount + " " + l.reviewsSuffix : ""
    });
  }
  if (hasValue(b.yearsOfPractice)) trustItems.push({ value: b.yearsOfPractice, label: l.yearsLabel, sub: "" });
  if (hasValue(b.patientsServed)) trustItems.push({ value: b.patientsServed, label: l.patientsLabel, sub: "" });
  if (!trustItems.length) {
    trustItems = (data.approach || []).map(function (a) {
      return { title: a.title, description: a.description, approach: true };
    });
  }
  html += '<section class="trust" aria-label="' + esc(l.approachEyebrow || "Our approach") + '"><div class="wrap">' +
    (l.sampleFigures ? '<p class="trust__note">' + esc(l.sampleFigures) + "</p>" : "") +
    '<div class="trust__grid reveal">' +
    trustItems.map(function (item) {
      if (item.approach) {
        return '<div class="trust__item trust__item--approach"><span class="trust__dot" aria-hidden="true"></span>' +
          '<div><div class="trust__title">' + esc(item.title) + "</div>" +
          '<p class="trust__sub">' + esc(item.description) + "</p></div></div>";
      }
      return '<div class="trust__item"><div class="trust__value">' + esc(item.value) + "</div>" +
        '<div class="trust__label">' + esc(item.label) + "</div>" +
        (item.sub ? '<div class="trust__sub">' + esc(item.sub) + "</div>" : "") + "</div>";
    }).join("") + "</div></div></section>";

  /* treatments */
  html += '<section class="section" id="treatments">' + "<div class=\"wrap\">" +
    head("treatmentsEyebrow", "treatmentsTitle", "treatmentsSubtitle") +
    '<div class="treatments">';

  var treatments = (data.treatments || []).filter(function (t) { return hasValue(t.title); });
  if (!treatments.length) {
    html += '<article class="card card--treatment reveal">' +
      '<div class="card__icon">' + icon("sparkle") + "</div>" +
      "<h3>" + esc(l.treatmentsEmptyTitle || l.detailsPending) + "</h3>" +
      "<p>" + esc(l.treatmentsEmpty || l.detailsPending) + "</p>" +
      actionLink("#booking", "card__link", esc(l.enquire), l.enquire + " " + displayName) +
      "</article>";
  } else {
    treatments.forEach(function (t) {
      var label = l.enquire + " " + (t.title || "");
      html += '<article class="card card--treatment reveal">' +
        '<div class="card__icon">' + icon(t.icon) + "</div>" +
        "<h3>" + esc(t.title) + "</h3>" +
        "<p>" + esc(hasValue(t.description) ? t.description : l.detailsPending) + "</p>" +
        actionLink("#booking", "card__link", esc(l.enquire), label) +
        "</article>";
    });
  }

  html += "</div></div></section>";

  /* care team */
  var doc = data.doctor || {};
  var docPhoto = hasValue(doc.photo) ? doc.photo : media.portrait;
  html += '<section class="section section--tint" id="team"><div class="wrap doctor">' +
    '<figure class="doctor__media reveal">' +
    (docPhoto ? '<img src="' + esc(docPhoto) + '" alt="' + esc(media.portraitAlt || "") + '" width="800" height="1000" loading="lazy" decoding="async">' : "") +
    (imageNote ? '<figcaption class="sr-only">' + esc(imageNote) + "</figcaption>" : "") +
    "</figure>" +
    '<div class="doctor__copy reveal"><span class="doctor__badge">' + esc(l.doctorBadge) + "</span>" +
    "<h2>" + esc(l.doctorTitle) + "</h2>" +
    (hasValue(doc.name) ? "<h3>" + esc(doc.name) + "</h3>" : "") +
    (hasValue(doc.qualification) ? '<p class="doctor__qual">' + esc(doc.qualification) + "</p>" : "") +
    (hasValue(doc.bio)
      ? '<p class="doctor__bio">' + esc(doc.bio) + "</p>"
      : '<p class="doctor__bio">' + esc(l.teamPending || l.detailsPending) + "</p>") +
    (hasValue(doc.focus) ? '<p class="doctor__focus">' + esc(doc.focus) + "</p>" : "") +
    "</div>" +
    "</div></section>";

  /* about */
  var about = data.about || {};
  html += '<section class="section" id="about"><div class="wrap about">' +
    '<div class="about__copy reveal">' +
    (about.eyebrow ? '<div class="section__eyebrow">' + esc(about.eyebrow) + "</div>" : "") +
    "<h2>" + esc(about.title) + "</h2>" +
    (about.paragraphs || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    '<ul class="about__points">' + (about.points || []).map(function (p) {
      return "<li>" + icon("check") + "<span>" + esc(p) + "</span></li>";
    }).join("") + "</ul>" +
    actionLink("#booking", "text-link", esc(l.navBook) + " " + icon("arrow")) +
    "</div>" +
    '<figure class="about__media reveal">' +
    (media.care ? '<img src="' + esc(media.care) + '" alt="' + esc(media.careAlt || "") + '" width="1100" height="1300" loading="lazy" decoding="async">' : "") +
    (imageNote ? '<figcaption class="sr-only">' + esc(imageNote) + "</figcaption>" : "") +
    "</figure></div></section>";

  /* appointment */
  var serviceTitles = (data.treatments || []).map(function (t) { return t.title; }).filter(hasValue);
  if (!serviceTitles.length) serviceTitles = [l.generalEnquiry];
  var serviceOptions = '<option value="">' + esc(l.chooseService) + "</option>" +
    serviceTitles.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + "</option>"; }).join("");
  var timeOptions = [["", l.chooseTime], ["morning", l.timeMorning], ["afternoon", l.timeAfternoon], ["evening", l.timeEvening]]
    .map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; }).join("");

  html += '<section class="section section--tint" id="booking"><div class="wrap">' +
    head("bookingEyebrow", "bookingTitle", "bookingSubtitle") +
    '<div class="booking-grid">' +
    '<form class="booking-form reveal" id="booking-form" novalidate>' +
    '<div class="form__grid">' +
    '<div class="field"><label for="appt-name">' + esc(l.fieldName) + '</label>' +
    '<input id="appt-name" name="name" type="text" autocomplete="name" required aria-describedby="appt-name-error">' +
    '<span class="field__error" id="appt-name-error" hidden></span></div>' +
    '<div class="field"><label for="appt-phone">' + esc(l.fieldPhone) + '</label>' +
    '<input id="appt-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-describedby="appt-phone-error">' +
    '<span class="field__error" id="appt-phone-error" hidden></span></div>' +
    '<div class="field"><label for="appt-service">' + esc(l.fieldService) + '</label>' +
    '<select id="appt-service" name="service" required aria-describedby="appt-service-error">' + serviceOptions + "</select>" +
    '<span class="field__error" id="appt-service-error" hidden></span></div>' +
    '<div class="field"><label for="appt-date">' + esc(l.fieldDate) + '</label>' +
    '<input id="appt-date" name="date" type="date" min="' + esc(businessISODate()) + '" required aria-describedby="appt-date-error">' +
    '<span class="field__error" id="appt-date-error" hidden></span></div>' +
    '<div class="field field--wide"><label for="appt-time">' + esc(l.fieldTime) + '</label>' +
    '<select id="appt-time" name="time" required aria-describedby="appt-time-error">' + timeOptions + "</select>" +
    '<span class="field__error" id="appt-time-error" hidden></span></div>' +
    '<div class="field field--wide"><label for="appt-message">' + esc(l.fieldMessage) + '</label>' +
    '<textarea id="appt-message" name="message" rows="3" maxlength="500"></textarea></div>' +
    "</div>" +
    '<button class="btn btn--primary btn--block" type="submit">' + icon("calendar") + "<span>" + esc(l.formSubmit) + "</span></button>" +
    '<p class="form__note">' + esc(l.formNote) + "</p>" +
    (l.formWhatsAppNote ? '<p class="form__note form__note--whatsapp">' + esc(l.formWhatsAppNote) + "</p>" : "") +
    '<div class="booking-form__result" id="booking-result" role="status" aria-live="polite" hidden></div>' +
    "</form>" +
    '<div class="booking-aside reveal"><h3>' + esc(l.bookingAsideTitle) + "</h3>" +
    '<ol class="booking-steps">' + (function () {
      var steps = (data.bookingSteps || []).filter(function (s) { return hasValue(s.title); });
      if (!steps.length) steps = l.bookingStepsFallback || [];
      return steps.map(function (s) {
        return "<li><strong>" + esc(s.title) + "</strong><span>" + esc(s.description) + "</span></li>";
      }).join("");
    })() + "</ol>" +
    '<p class="booking-aside__note">' + esc(l.bookingAsideNote) + "</p></div>" +
    "</div></div></section>";

  /* timings */
  html += '<section class="section" id="timings"><div class="wrap">' +
    head("timingsEyebrow", "timingsTitle", "timingsSubtitle") +
    '<div class="card timings-card reveal"><table class="timings-table">' +
    "<thead><tr><th>" + esc(l.dayColumn) + "</th><th>" + esc(l.timingsColumn) +
    "</th><th>" + esc(l.statusColumn) + "</th></tr></thead><tbody>";

  hours.forEach(function (day, idx) {
    var emptyDay = !(day.slots && day.slots.length);
    html += "<tr" + (idx === dayIndex ? ' class="is-today"' : "") + ">" +
      '<th scope="row" class="day">' + esc(day.day) + "</th>" +
      '<td class="slots' + (emptyDay ? " slots--empty" : "") + '" data-label="' + esc(l.timingsColumn) + '">' + slotsText(day, "—") + "</td>" +
      '<td class="state" data-label="' + esc(l.statusColumn) + '">' +
      '<span class="status" data-status-day="' + idx + '"></span></td></tr>';
  });

  html += "</tbody></table></div></div></section>";

  /* reviews — only real, supplied testimonials are rendered */
  var realReviews = (data.reviews || []).filter(function (r) { return hasValue(r.text) && hasValue(r.author); });
  html += '<section class="section" id="reviews"><div class="wrap">' +
    head("reviewsEyebrow", "reviewsTitle", "reviewsSubtitle");
  if (realReviews.length) {
    html += '<div class="reviews">' + realReviews.map(function (r) {
      return '<article class="card review reveal"><div class="review__quote" aria-hidden="true">' + esc(l.quoteMark) + "</div>" +
        "<p>" + esc(r.text) + "</p>" +
        '<div class="review__foot">' +
        (r.sample && l.reviewsSampleBadge ? '<span class="review__badge">' + esc(l.reviewsSampleBadge) + "</span>" : "") +
        '<span class="review__author">' + esc(r.author) + "</span></div></article>";
    }).join("") + "</div>";
  } else {
    html += '<div class="reviews__empty reveal"><p>' + esc(l.reviewsEmpty) + "</p></div>";
  }
  html += "</div></section>";

  /* FAQ */
  html += '<section class="section" id="faq"><div class="wrap">' +
    head("faqEyebrow", "faqTitle", "faqSubtitle") +
    '<div class="faqs">' + (function () {
      var faqs = (data.faq || []).filter(function (q) { return hasValue(q.q) && hasValue(q.a); });
      if (!faqs.length) faqs = [{ q: l.faqEmptyQuestion, a: l.faqEmpty }];
      return faqs.map(function (q) {
        return '<details class="faq-item"><summary>' + esc(q.q) + "</summary><p>" + esc(q.a) + "</p></details>";
      }).join("");
    })() + "</div></div></section>";

  /* urgent care */
  html += '<section class="section"><div class="wrap">' +
    '<div class="emergency reveal">' +
    '<span class="emergency__eyebrow">' + esc(l.emergencyEyebrow || "Quick contact") + "</span>" +
    "<h2>" + esc(l.emergencyTitle) + "</h2>" +
    "<p>" + esc(l.emergencyText) + "</p>" +
    (hasValue(b.phone) ? '<a class="emergency__phone" href="' + esc(phoneHref) + '">' + esc(b.phone) + "</a>" : "") +
    (phoneHref
      ? actionLink(phoneHref, "btn btn--light", icon("phone") + "<span>" + esc(l.emergencyCta) + "</span>")
      : actionLink("#booking", "btn btn--light", icon("calendar") + "<span>" + esc(l.emergencyAltCta) + "</span>")) +
    "</div></div></section>";

  /* contact / map */
  html += '<section class="section section--tint" id="location"><div class="wrap visit">' +
    '<div class="visit__info reveal">' +
    (l.visitEyebrow ? '<div class="section__eyebrow">' + esc(l.visitEyebrow) + "</div>" : "") +
    "<h2>" + esc(l.visitTitle) + "</h2><p>" + esc(l.visitSubtitle) + "</p>" +
    '<div class="visit__rows">' +
    '<div class="visit__row">' + icon("pin") + '<div><div class="visit__label">' + esc(l.addressTitle) +
    '</div><div class="visit__value">' + esc(hasValue(b.address) ? b.address : (l.detailsPending || "")) + "</div></div></div>" +
    '<div class="visit__row">' + icon("clock") + '<div><div class="visit__label">' + esc(l.today) +
    '</div><div class="visit__value">' + todayLabel + "</div></div></div>" +
    (hasValue(b.phone) ? '<div class="visit__row">' + icon("phone") + '<div><div class="visit__label">' + esc(l.phoneTitle) +
      '</div><div class="visit__value"><a href="' + esc(phoneHref) + '">' + esc(b.phone) + "</a></div></div></div>" : "") +
    (emailHref ? '<div class="visit__row">' + icon("mail") + '<div><div class="visit__label">' + esc(l.emailTitle) +
      '</div><div class="visit__value"><a href="' + esc(emailHref) + '">' + esc(b.email) + "</a></div></div></div>" : "") +
    "</div>" +
    (mapHref
      ? actionLink(mapHref, "btn btn--primary", icon("pin") + "<span>" + esc(l.directions) + "</span>")
      : "") +
    "</div>" +
    (hasValue(b.mapQuery)
      ? '<div class="map-card map-card--embed reveal"><iframe title="' + esc(l.mapTitle || "Map") + '" loading="lazy" ' +
        'referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(b.mapQuery) + '&output=embed"></iframe></div>'
      : '<div class="map-card reveal" role="img" aria-label="' + esc(l.mapEmpty) + '"><div class="map-card__pin">' + icon("pin") +
        '</div><p class="map-card__hint">' + esc(l.mapEmpty) + "</p></div>") +
    "</div></section>";

  if (sellerWaHref) {
    html += '<section class="section seller-cta" id="work-with-me"><div class="wrap">' +
      '<div class="seller-cta__inner reveal">' +
      (devLabels.ctaEyebrow ? '<div class="section__eyebrow">' + esc(devLabels.ctaEyebrow) + "</div>" : "") +
      "<h2>" + esc(devLabels.ctaTitle) + "</h2>" +
      actionLink(sellerWaHref, "btn btn--light", icon("whatsapp") + "<span>" + esc(devLabels.ctaButton) + "</span>", devLabels.bannerAria) +
      "</div></div></section>";
  }

  html += "</main>";

  /* footer */
  var year = new Date().getFullYear();
  var social = (b.social || []).map(function (s) {
    var href = httpUrl(s.url);
    return href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label || "Social") + "</a>" : "";
  }).filter(Boolean).join("");

  html += '<footer class="footer"><div class="wrap footer__grid">' +
    '<div class="footer__brand"><div class="brand"><span class="brand__mark" aria-hidden="true">' +
    esc(initialMark) + "</span>" +
    '<span class="brand__name">' + esc(displayName) + "</span></div>" +
    "<p>" + esc(hasValue(b.tagline) ? b.tagline : l.heroDescription) + "</p></div>" +
    '<nav class="footer__col" aria-label="' + esc(l.footerExplore) + '"><h3>' + esc(l.footerExplore) + "</h3>" +
    navLinks + "</nav>" +
    '<div class="footer__col"><h3>' + esc(l.footerServices) + "</h3>" +
    serviceTitles.map(function (s) { return '<a href="#booking">' + esc(s) + "</a>"; }).join("") + "</div>" +
    '<div class="footer__col"><h3>' + esc(l.footerContact) + "</h3>" +
    (hasValue(b.address) ? "<span>" + esc(b.address) + "</span>" : "") +
    (phoneHref ? '<a href="' + esc(phoneHref) + '">' + esc(b.phone) + "</a>" : "") +
    (emailHref ? '<a href="' + esc(emailHref) + '">' + esc(b.email) + "</a>" : "") +
    (waHref ? '<a href="' + esc(waHref) + '" target="_blank" rel="noopener noreferrer">' + esc(l.whatsapp) + "</a>" : "") +
    social + "</div></div>" +
    '<div class="wrap footer__bottom"><p>© ' + year + " " + esc(displayName) + " · " + esc(l.footerCopyright) +
    (devLabels.footerCredit ? " " + esc(devLabels.footerCredit) : "") + "</p></div></footer>";

  app.innerHTML = html;

  /* stagger reveals */
  Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) {
    var idx = 0;
    var s = el.previousElementSibling;
    while (s) { if (s.classList.contains("reveal")) idx++; s = s.previousElementSibling; }
    el.style.setProperty("--reveal-delay", Math.min(idx, 5) * 70 + "ms");
  });

  /* sticky action bar — always points to a working action */
  bar.innerHTML =
    (phoneHref
      ? actionLink(phoneHref, "btn btn--primary btn--block", icon("phone") + "<span>" + esc(l.call) + "</span>")
      : actionLink("#booking", "btn btn--primary btn--block", icon("calendar") + "<span>" + esc(l.navBook) + "</span>")) +
    (waHref
      ? actionLink(waHref, "btn btn--ghost btn--block", icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>")
      : actionLink("#location", "btn btn--ghost btn--block", icon("pin") + "<span>" + esc(l.navContact) + "</span>"));

  /* head metadata is static in index.html — never overwritten here */

  /* structured data — only verified values are emitted */
  (function addSchema() {
    if (data.meta && data.meta.isFictionalSample) return;
    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    var spec = [];
    hours.forEach(function (d, i) {
      (d.slots || []).forEach(function (s) {
        spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: days[i], opens: s.start, closes: s.end });
      });
    });
    var ld = { "@context": "https://schema.org", "@type": b.schemaType || "LocalBusiness" };
    if (hasValue(b.name)) ld.name = b.name;
    if (hasValue(b.tagline)) ld.description = b.tagline;
    if (hasValue(b.phone)) ld.telephone = b.phone;
    if (hasValue(b.address)) ld.address = b.address;
    if (mapHref) ld.hasMap = mapHref;
    if (spec.length) ld.openingHoursSpecification = spec;
    if (Object.keys(ld).length <= 4) return;
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  })();

  /* ---------- behaviour ---------- */
  function applyStatuses() {
    var todayIdx = nowInZone().day;
    Array.prototype.forEach.call(document.querySelectorAll("[data-status-day]"), function (node) {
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

  /* responsive navigation */
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", !!open);
    document.body.classList.toggle("nav-open", !!open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? l.menuClose : l.menuOpen);
    toggle.querySelector(".nav-toggle__bars").innerHTML = icon(open ? "close" : "menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".site-header")) setNav(false);
    });
  }

  /* highlight the section currently in view */
  if ("IntersectionObserver" in window && nav) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
          link.classList.toggle("is-current", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("main section[id]"), function (s) {
      sectionObserver.observe(s);
    });
  }

  /* appointment request — validates, prepares and never claims a booking */
  var form = document.getElementById("booking-form");
  var result = document.getElementById("booking-result");
  if (form && result) {
    function fieldError(id, message) {
      var field = document.getElementById(id);
      var error = document.getElementById(id + "-error");
      if (!field || !error) return;
      if (message) {
        field.setAttribute("aria-invalid", "true");
        error.textContent = message;
        error.hidden = false;
      } else {
        field.removeAttribute("aria-invalid");
        error.textContent = "";
        error.hidden = true;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      result.hidden = true;
      result.innerHTML = "";
      result.className = "booking-form__result";

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var service = form.elements.service.value;
      var date = form.elements.date.value;
      var time = form.elements.time.value;
      var message = form.elements.message.value.trim();
      var firstInvalid = null;

      fieldError("appt-name", name ? "" : l.formNameError);
      if (!name) firstInvalid = firstInvalid || form.elements.name;

      var digits = phone.replace(/\D/g, "");
      var phoneError = digits.length >= 7 ? "" : l.formPhoneError;
      fieldError("appt-phone", phoneError);
      if (phoneError) firstInvalid = firstInvalid || form.elements.phone;

      fieldError("appt-service", service ? "" : l.formServiceError);
      if (!service) firstInvalid = firstInvalid || form.elements.service;

      var dateError = (!date || date < businessISODate()) ? l.formDateError : "";
      fieldError("appt-date", dateError);
      if (dateError) firstInvalid = firstInvalid || form.elements.date;

      fieldError("appt-time", time ? "" : l.formTimeError);
      if (!time) firstInvalid = firstInvalid || form.elements.time;

      if (firstInvalid) {
        result.className = "booking-form__result is-error";
        result.textContent = l.formError;
        result.hidden = false;
        firstInvalid.focus();
        return;
      }

      var timeLabel = time === "morning" ? l.timeMorning : (time === "afternoon" ? l.timeAfternoon : l.timeEvening);
      var request = [
        l.fieldName + ": " + name,
        l.fieldPhone + ": " + phone,
        l.fieldService + ": " + service,
        l.fieldDate + ": " + date,
        l.fieldTime + ": " + timeLabel,
        message ? l.fieldMessage + ": " + message : ""
      ].filter(Boolean).join("\n");

      var requestWa = waUrl(request);
      result.className = "booking-form__result is-ready";
      if (requestWa) {
        result.innerHTML = "<strong>" + esc(l.formReadyTitle) + "</strong>" +
          "<p>" + esc(l.formReadyText) + "</p>" +
          '<a class="btn btn--primary" href="' + esc(requestWa) + '" target="_blank" rel="noopener noreferrer">' +
          icon("whatsapp") + "<span>" + esc(l.formOpenWhatsApp) + "</span></a>";
      } else {
        result.innerHTML = "<strong>" + esc(l.formDemoTitle) + "</strong>" +
          "<p>" + esc(l.formDemoText) + "</p>" +
          '<label class="sr-only" for="request-text">' + esc(l.formCopy) + "</label>" +
          '<textarea id="request-text" class="request-text" rows="6" readonly>' + esc(request) + "</textarea>" +
          '<button class="btn btn--ghost" type="button" id="copy-request">' + esc(l.formCopy) + "</button>";

        var copyButton = document.getElementById("copy-request");
        var requestText = document.getElementById("request-text");
        function copyFallback() {
          requestText.focus();
          requestText.select();
          try {
            document.execCommand("copy");
            copyButton.textContent = l.formCopied;
          } catch (e) {
            copyButton.textContent = l.formCopyError;
          }
        }
        copyButton.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(request).then(function () {
              copyButton.textContent = l.formCopied;
            }, copyFallback);
          } else {
            copyFallback();
          }
        });
      }
      result.hidden = false;
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* scroll reveals */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { observer.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-visible"); });
  }
})();
