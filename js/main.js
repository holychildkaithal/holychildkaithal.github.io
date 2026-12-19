/* Holy Child Public School – site script
   All content comes from the files in /data (edited through /admin). */
(function () {
  "use strict";

  /* ---------- Icons (inline SVG) ---------- */
  var P = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    sports: '<circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20M2 12h20"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    teacher: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 21l3-6M17 21l-3-6M8 8h8M8 11h5"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    rupee: '<path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    computer: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".5"/><circle cx="16" cy="14.5" r=".5"/>',
    library: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    flask: '<path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L14 8V2"/><path d="M7 15h10"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.2 7 22l5-3 5 3-1.2-8.8"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-1 .8-1.7 1.7-1.7H17a5 5 0 0 0 5-5C22 6 17.5 2 12 2z"/>'
  };
  var FILL = {
    whatsapp: '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4C18.6 23.7 24 18.4 24 11.9c0-3.2-1.2-6.2-3.6-8.3z"/>',
    facebook: '<path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
    youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>'
  };
  function icon(name) {
    if (FILL[name]) return '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + FILL[name] + '</svg>';
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.star) + '</svg>';
  }

  /* ---------- Helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var COLORS = ["orange", "pink", "green", "blue", "purple", "amber"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function paras(text) {
    return String(text || "").split(/\n\s*\n/).filter(Boolean)
      .map(function (p) { return "<p>" + esc(p.trim()).replace(/\n/g, "<br>") + "</p>"; }).join("");
  }
  // Image paths from the admin panel may start with "/"; make them relative so the
  // site works both on a custom domain and on username.github.io/repo-name/.
  function img(src) {
    if (!src) return "";
    if (/^(https?:)?\/\//.test(src) || src.indexOf("data:") === 0) return src;
    return src.replace(/^\/+/, "");
  }
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ""));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function placeholder(label, ic) {
    return '<div class="placeholder">' + icon(ic || "image") + "<span>" + esc(label) + "</span></div>";
  }
  function initials(name) {
    return String(name || "?").replace(/^(mr|mrs|ms|dr|shri|smt)\.?\s+/i, "")
      .split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase();
  }

  function loadJSON(name) {
    return fetch("data/" + name + ".json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(name + ": " + r.status);
      return r.json();
    });
  }

  /* ---------- Render ---------- */
  function render(d) {
    var site = d.site, s = site.school;
    var tel = "tel:+" + (digits(s.phone).length === 10 ? "91" + digits(s.phone) : digits(s.phone));
    var wa = "https://wa.me/" + digits(s.whatsapp || s.phone);

    document.title = s.name + ", " + s.city;

    // simple text bindings
    $$("[data-bind]").forEach(function (el) {
      var v = get(site, el.getAttribute("data-bind"));
      if (v != null && v !== "") el.textContent = v;
    });
    $$("[data-bind-src]").forEach(function (el) {
      var v = get(site, el.getAttribute("data-bind-src"));
      if (v) el.src = img(v);
    });
    $$("[data-bind-href]").forEach(function (el) {
      var t = el.getAttribute("data-bind-href");
      el.href = t === "tel" ? tel : t === "mailto" ? "mailto:" + s.email : wa;
    });

    // announcement
    if (site.announcement && site.announcement.show && site.announcement.text) {
      $("#announce-text").textContent = site.announcement.text;
      $("#announce").hidden = false;
    }

    // hero
    if (!site.hero.badge || site.hero.showBadge === false) $("#hero-badge").hidden = true;
    if (site.hero.image) {
      var bg = $("#hero-bg");
      bg.style.backgroundImage = "url('" + img(site.hero.image).replace(/'/g, "%27") + "')";
      bg.classList.add("has-img");
    }
    var meta = [];
    if (s.affiliation) meta.push(icon("award") + esc(s.affiliation));
    if (s.established) meta.push(icon("calendar") + "Since " + esc(s.established));
    meta.push(icon("pin") + esc(s.city) + ", Haryana");
    $("#hero-meta").innerHTML = meta.map(function (m) { return "<span>" + m + "</span>"; }).join("");

    // stats
    if (site.stats && site.stats.length) {
      $("#stats-grid").innerHTML = site.stats.map(function (st, i) {
        return '<div class="stat c-' + COLORS[i % COLORS.length] + '"><strong>' + esc(st.number) + "</strong><span>" + esc(st.label) + "</span></div>";
      }).join("");
      $("#stats").hidden = false;
    }

    // about
    $("#about-text").innerHTML = paras(site.about.text);
    $("#about-photo").innerHTML = site.about.image
      ? '<img src="' + esc(img(site.about.image)) + '" alt="' + esc(s.name) + ' campus" loading="lazy">'
      : placeholder("School photo coming soon", "image");
    if (s.established) {
      $("#about-est").innerHTML = "<strong>" + esc(s.established) + "</strong><span>Established</span>";
      $("#about-est").hidden = false;
    }

    // principal
    $("#principal-message").innerHTML = paras(site.principal.message);
    $("#principal-photo").innerHTML = site.principal.photo
      ? '<img src="' + esc(img(site.principal.photo)) + '" alt="' + esc(s.principal) + '" loading="lazy">'
      : placeholder("Principal's photo", "user");

    // highlights
    $("#highlights").innerHTML = (site.highlights || []).map(function (h, i) {
      return '<article class="feature reveal c-' + COLORS[i % COLORS.length] + '"><div class="feature__icon">' + icon(h.icon) +
        "</div><h3>" + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></article>";
    }).join("");

    // academics
    var ac = d.academics;
    $("#academics-intro").textContent = ac.intro || "";
    $("#levels").innerHTML = (ac.levels || []).map(function (l, i) {
      var c = l.color || COLORS[i % COLORS.length];
      return '<article class="level reveal c-' + esc(c) + '"><div class="level__num">' + (i + 1) + "</div><h3>" + esc(l.name) +
        '</h3><span class="level__classes">' + esc(l.classes) + "</span><p>" + esc(l.text) + "</p></article>";
    }).join("");
    if (ac.subjects && ac.subjects.length) {
      $("#subjects").innerHTML = ac.subjects.map(function (sub, i) {
        return '<span class="chip c-' + COLORS[i % COLORS.length] + '">' + esc(sub) + "</span>";
      }).join("");
    } else { $("#subjects-wrap").hidden = true; }

    // class list used by the enquiry and fee forms
    var classes = (ac.classes && ac.classes.length) ? ac.classes :
      ["Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII"];
    $("#enq-class").innerHTML = '<option value="">Select class</option>' +
      classes.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");

    // admissions
    var ad = d.admissions;
    $("#admissions-intro").textContent = ad.intro || "";
    $("#steps").innerHTML = (ad.steps || []).map(function (st, i) {
      return '<li class="step reveal c-' + COLORS[i % COLORS.length] + '"><div class="step__num">' + (i + 1) + "</div><h3>" + esc(st.title) + "</h3><p>" + esc(st.text) + "</p></li>";
    }).join("");
    $("#documents").innerHTML = (ad.documents || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("#fees").innerHTML = (ad.fees || []).map(function (f) {
      return "<tr><td><strong>" + esc(f["class"]) + "</strong></td><td>" + esc(f.admission) + "</td><td>" + esc(f.monthly) + "</td></tr>";
    }).join("");
    $("#fees-note").textContent = ad.feesNote || "";

    // notices
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var notices = (d.notices.items || []).slice().sort(function (a, b) {
      return (parseDate(b.date) || 0) - (parseDate(a.date) || 0);
    });
    var catColor = { admission: "orange", exam: "pink", holiday: "green", event: "purple", news: "blue", result: "amber" };
    $("#notice-list").innerHTML = notices.length ? notices.map(function (n) {
      var dt = parseDate(n.date);
      var c = catColor[String(n.category || "").toLowerCase()] || "blue";
      var isNew = dt && (now - dt) / 864e5 <= 15 && (now - dt) >= 0;
      var tags = (n.category ? '<span class="tag">' + esc(n.category) + "</span>" : "") +
        (n.important ? '<span class="tag" style="--bg:#fee2e2;--c:#b91c1c">Important</span>' : "") +
        (isNew ? '<span class="tag tag--new">New</span>' : "");
      return '<article class="notice reveal c-' + c + '"><div class="notice__date">' +
        (dt ? "<strong>" + dt.getDate() + "</strong><span>" + MONTHS[dt.getMonth()] + " " + String(dt.getFullYear()).slice(2) + "</span>" : icon("calendar")) +
        '</div><div><div class="notice__tags">' + tags + "</div><h3>" + esc(n.title) + "</h3>" +
        (n.text ? "<p>" + esc(n.text) + "</p>" : "") +
        (n.link ? '<a class="more" href="' + esc(img(n.link)) + '" target="_blank" rel="noopener">View details →</a>' : "") +
        "</div></article>";
    }).join("") : '<p class="empty">No notices at the moment. Please check back soon.</p>';

    // gallery
    var photos = (d.gallery.items || []).filter(function (g) { return g.image; });
    if (photos.length) {
      $("#gallery-grid").innerHTML = photos.map(function (g, i) {
        return '<button type="button" class="gallery__item reveal" data-i="' + i + '"><img src="' + esc(img(g.image)) + '" alt="' + esc(g.caption || "School photo") +
          '" loading="lazy">' + (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</button>";
      }).join("");
      setupLightbox(photos);
    } else {
      var labels = ["Classrooms", "Annual Function", "Sports Day", "Celebrations", "Activities", "Campus"];
      var ics = ["book", "star", "sports", "heart", "palette", "image"];
      $("#gallery-grid").innerHTML = labels.map(function (l, i) {
        return '<div class="gallery__ph reveal c-' + COLORS[i % COLORS.length] + '"><div>' + icon(ics[i]) + l + "<small>Photos coming soon</small></div></div>";
      }).join("");
    }

    // faculty
    var fac = d.faculty;
    $("#faculty-intro").textContent = fac.intro || "";
    $("#faculty-grid").innerHTML = (fac.items || []).map(function (m, i) {
      return '<article class="member reveal c-' + COLORS[i % COLORS.length] + '"><div class="member__photo">' +
        (m.photo ? '<img src="' + esc(img(m.photo)) + '" alt="' + esc(m.name) + '" loading="lazy">' : esc(initials(m.name))) +
        "</div><h3>" + esc(m.name) + '</h3><div class="member__role">' + esc(m.role) + "</div>" +
        (m.qualification ? '<p class="member__qual">' + esc(m.qualification) + "</p>" : "") + "</article>";
    }).join("");

    // contact + map
    var q = encodeURIComponent(s.mapQuery || s.address);
    $("#map").src = "https://maps.google.com/maps?q=" + q + "&z=16&output=embed";
    $("#directions").href = "https://www.google.com/maps/dir/?api=1&destination=" + q;

    // social links
    var social = ["facebook", "instagram", "youtube"].filter(function (k) { return s[k]; }).map(function (k) {
      return '<a href="' + esc(s[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + icon(k) + "</a>";
    }).join("");
    $("#footer-social").innerHTML = social;
    $("#topbar-social").innerHTML = social;

    if (s.disclosureLink) {
      $("#disclosure-link").href = img(s.disclosureLink);
      $("#disclosure-li").hidden = false;
    }

    renderSections(d.sections);
    setupEnquiry(s, wa);
    setupGoogleForm(site.enquiryForm);
    setupPayment(site.payment, s, wa);
    observeReveal();
  }

  /* ---------- Extra sections added from the admin panel ---------- */
  function slugify(t, used) {
    var base = "sec-" + (String(t || "section").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section");
    var id = base, n = 2;
    while (used[id] || document.getElementById(id)) id = base + "-" + n++;
    used[id] = true;
    return id;
  }
  function renderSections(data) {
    var items = ((data && data.items) || []).filter(function (x) { return x && x.show !== false && x.title; });
    var slots = ["after-about", "after-academics", "after-notices", "before-contact"];
    var used = {}, menu = [];
    items.forEach(function (x, i) {
      var pos = slots.indexOf(x.position) > -1 ? x.position : "after-notices";
      var bg = { white: "", tint: " section--tint", dark: " section--dark", colourful: " section--pay" }[x.background || "white"] || "";
      var light = bg === " section--dark" || bg === " section--pay";
      var id = slugify(x.title, used);
      var photos = (x.photos || []).filter(function (p) { return p && p.image; });
      var media = x.image ? '<div class="custom__media reveal"><div class="photo-frame"><img src="' + esc(img(x.image)) + '" alt="' + esc(x.title) + '" loading="lazy"></div></div>' : "";
      var btn = x.buttonText && x.buttonLink
        ? '<a class="btn btn--accent" href="' + esc(img(x.buttonLink)) + '"' + (/^https?:/.test(x.buttonLink) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(x.buttonText) + "</a>" : "";
      var html = '<section class="section custom' + bg + '" id="' + id + '"><div class="container">' +
        '<div class="custom__grid' + (media ? " has-media" : "") + (x.imageSide === "right" ? " media-right" : "") + '">' + media +
        '<div class="custom__body reveal">' + (x.eyebrow ? '<span class="eyebrow' + (light ? " eyebrow--light" : "") + '">' + esc(x.eyebrow) + "</span>" : "") +
        "<h2>" + esc(x.title) + '</h2><div class="prose">' + paras(x.text) + "</div>" + btn + "</div></div>" +
        (photos.length ? '<div class="gallery custom__photos">' + photos.map(function (p) {
          return '<a class="gallery__item reveal" href="' + esc(img(p.image)) + '" target="_blank" rel="noopener"><img src="' + esc(img(p.image)) + '" alt="' + esc(p.caption || x.title) + '" loading="lazy">' +
            (p.caption ? "<figcaption>" + esc(p.caption) + "</figcaption>" : "") + "</a>";
        }).join("") + "</div>" : "") +
        "</div></section>";
      $("#extra-" + pos).insertAdjacentHTML("beforeend", html);
      if (x.showInMenu) menu.push('<a href="#' + id + '">' + esc(x.menuLabel || x.title) + "</a>");
    });
    if (menu.length) $("#nav-contact").insertAdjacentHTML("beforebegin", menu.join(""));
  }

  /* ---------- Google Form enquiry (optional) ---------- */
  function formEmbedUrl(u) {
    u = String(u || "").trim();
    var src = /src="([^"]+)"/.exec(u);            // someone pasted the whole <iframe> code
    if (src) u = src[1].replace(/&amp;/g, "&");
    if (!/^https:\/\//.test(u)) return "";
    if (/docs\.google\.com\/forms\//.test(u)) {
      u = u.replace(/\/(edit|viewform|formResponse)([?#].*)?$/, "/viewform");
      if (!/\/viewform$/.test(u)) u = u.replace(/\/?([?#].*)?$/, "/viewform");
      return u + "?embedded=true";
    }
    return u; // e.g. a forms.gle short link – Google redirects it
  }
  function setupGoogleForm(cfg) {
    var url = formEmbedUrl(cfg && cfg.googleFormUrl);
    if (!url) return;
    var tabs = $("#enq-tabs"), gform = $("#gform"), form = $("#enquiry-form");
    $("#gform-frame").src = url;
    $("#gform-link").href = url.replace(/[?&]embedded=true/, "");
    $("#enquiry-help").textContent = "Fill in our online enquiry form and the school office will get back to you. You can also send your enquiry on WhatsApp or by email, or call us directly.";
    tabs.hidden = false;
    function show(which) {
      gform.hidden = which !== "gform";
      form.hidden = which !== "wa";
      $$(".tab", tabs).forEach(function (t) {
        var on = t.dataset.tab === which;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on);
      });
    }
    $$(".tab", tabs).forEach(function (t) { t.addEventListener("click", function () { show(t.dataset.tab); }); });
    show("gform");
  }

  /* ---------- UPI fee payment ---------- */
  function setupPayment(p, s, wa) {
    var upi = String((p && p.upiId) || "").trim();
    if (!p || p.show === false || !/^[\w.\-]{2,256}@[a-zA-Z][\w.\-]{1,64}$/.test(upi)) return;

    var name = (p.payeeName || s.name).trim();
    var form = $("#pay-form"), err = $("#pay-error"), box = $("#qr-box");
    var appBtn = $("#pay-app"), amountEl = $("#pay-amount"), confirm = $("#pay-confirm");
    var isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var last = null;

    $("#pay").hidden = false;
    $("#nav-pay").hidden = false;
    $("#pay-note").textContent = p.note || "";
    $("#pay-name").textContent = name;
    $("#pay-upi").textContent = upi;
    $("#pay-class").innerHTML = $("#enquiry-form").elements.klass.innerHTML;
    if (!isTouch) $$(".pay__mobile-only").forEach(function (e) { e.hidden = true; });

    function upiLink(amount, note) {
      var q = "pa=" + upi + "&pn=" + encodeURIComponent(name) + "&cu=INR";
      if (amount) q += "&am=" + amount + ".00";
      if (note) q += "&tn=" + encodeURIComponent(note.slice(0, 50));
      return "upi://pay?" + q;
    }
    function drawQR(link) {
      if (window.qrcode) {
        var qr = window.qrcode(0, "M");
        qr.addData(link);
        qr.make();
        box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
        box.querySelector("svg").setAttribute("aria-label", "UPI payment QR code");
        return true;
      }
      return false;
    }
    function showDefault() {
      // before the parent enters details: the school's own QR image, or a QR without an amount
      if (p.qrImage) box.innerHTML = '<img src="' + esc(img(p.qrImage)) + '" alt="School UPI QR code">';
      else if (!drawQR(upiLink())) box.innerHTML = '<p class="muted small">Pay to the UPI ID below from any UPI app.</p>';
      if (isTouch) { appBtn.href = upiLink(); appBtn.hidden = false; }
    }
    function confirmLink() {
      var lines = ["Fee Payment Done – " + s.name];
      if (last) {
        lines.push("", "Student: " + last.student, "Class: " + last.klass, "Amount: ₹" + last.amount);
        if (last.period) lines.push("Fee for: " + last.period);
      }
      lines.push("", "Payment screenshot attached.");
      return wa + "?text=" + encodeURIComponent(lines.join("\n"));
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var student = f.student.value.trim(), klass = f.klass.value;
      var amount = parseInt(f.amount.value, 10), period = f.period.value.trim();
      var problem = !student ? "Please enter the student's name." :
        !klass ? "Please select the class." :
        !(amount >= 1 && amount <= 200000) ? "Please enter a valid amount." : "";
      err.textContent = problem; err.hidden = !problem;
      if (problem) return;

      last = { student: student, klass: klass, amount: amount, period: period };
      var note = "Fee " + student + " " + klass + (period ? " " + period : "");
      var link = upiLink(amount, note);
      if (!drawQR(link)) box.innerHTML = '<p class="muted small">Pay ₹' + amount + " to the UPI ID below from any UPI app.</p>";
      amountEl.innerHTML = "Amount: <strong>₹" + amount.toLocaleString("en-IN") + "</strong> · " + esc(student) + " (" + esc(klass) + ")";
      amountEl.hidden = false;
      if (isTouch) { appBtn.href = link; appBtn.hidden = false; }
      confirm.href = confirmLink();
      if (window.innerWidth < 980) $(".pay__card").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("#copy-upi").addEventListener("click", function () {
      var btn = this;
      var done = function () { btn.textContent = "Copied!"; setTimeout(function () { btn.textContent = "Copy"; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(upi).then(done, function () {});
    });

    confirm.href = confirmLink();
    showDefault();
  }

  /* ---------- Enquiry form → WhatsApp / Email ---------- */
  function setupEnquiry(s, wa) {
    var form = $("#enquiry-form"), err = $("#form-error");
    function collect() {
      var f = form.elements;
      var parent = f.parent.value.trim(), phone = f.phone.value.trim();
      if (!parent || digits(phone).length < 10) { err.hidden = false; return null; }
      err.hidden = true;
      var lines = ["Admission Enquiry – " + s.name, "", "Parent's Name: " + parent, "Phone: " + phone];
      if (f.child.value.trim()) lines.push("Child's Name: " + f.child.value.trim());
      if (f.klass.value) lines.push("Class: " + f.klass.value);
      if (f.message.value.trim()) lines.push("Message: " + f.message.value.trim());
      return lines.join("\n");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = collect();
      if (msg) window.open(wa + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
    $("#send-email").addEventListener("click", function () {
      var msg = collect();
      if (msg) location.href = "mailto:" + s.email + "?subject=" + encodeURIComponent("Admission Enquiry") + "&body=" + encodeURIComponent(msg);
    });
  }

  /* ---------- Lightbox ---------- */
  function setupLightbox(photos) {
    var lb = $("#lightbox"), im = $("#lb-img"), cap = $("#lb-cap"), cur = 0;
    function show(i) {
      cur = (i + photos.length) % photos.length;
      im.src = img(photos[cur].image); im.alt = photos[cur].caption || "";
      cap.textContent = photos[cur].caption || "";
      lb.hidden = false; document.body.style.overflow = "hidden";
    }
    function close() { lb.hidden = true; document.body.style.overflow = ""; }
    $$(".gallery__item").forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });
    $("#lb-close").onclick = close;
    $("#lb-prev").onclick = function () { show(cur - 1); };
    $("#lb-next").onclick = function () { show(cur + 1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---------- UI behaviour ---------- */
  function observeReveal() {
    var els = $$(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  function setupUI() {
    $$("[data-icon]").forEach(function (el) { el.outerHTML = icon(el.getAttribute("data-icon")); });
    $("#year").textContent = new Date().getFullYear();

    var toggle = $("#nav-toggle"), nav = $("#nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    $$("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); });
    });

    var header = $("#header"), top = $("#to-top");
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 10);
      top.classList.toggle("is-visible", y > 600);
    }, { passive: true });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    // highlight the current section in the menu
    if ("IntersectionObserver" in window) {
      var links = $$('#nav a[href^="#"]:not(.btn)');
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      links.forEach(function (l) { var sec = $(l.getAttribute("href")); if (sec) spy.observe(sec); });
    }
    observeReveal();
  }

  /* ---------- Start ---------- */
  setupUI();
  Promise.all(["site", "academics", "admissions", "notices", "gallery", "faculty", "sections"].map(loadJSON))
    .then(function (r) {
      render({ site: r[0], academics: r[1], admissions: r[2], notices: r[3], gallery: r[4], faculty: r[5], sections: r[6] });
    })
    .catch(function (e) {
      console.error(e);
      var msg = location.protocol === "file:"
        ? "To preview this website on your computer, run a local server (see GUIDE.md). It works normally once it is online."
        : "Some content could not be loaded. Please refresh the page.";
      var bar = document.createElement("div");
      bar.style.cssText = "background:#fef3c7;color:#92400e;padding:12px;text-align:center;font-weight:500";
      bar.textContent = msg;
      document.body.prepend(bar);
    });
})();
