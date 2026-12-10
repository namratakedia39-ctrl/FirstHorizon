(function () {
  "use strict";

  /* ============ SETTINGS (edit only here) ============ */
  var CONFIG = {
    brand: "First Horizon",
    by: "by The Dnyanoday",
    tagline: "Nurturing Future Leaders",
    legal: "Dnyanoday Educational Forum",
    reg: "Registration is in process. The registration number will be updated on issuance.",
    phone: "++91 75880 91984",
    tel: "+91 75880 91984",
    whatsapp: "917887891059",
    waDisplay: "+91 78878 91059",
    email: "firsthorizon36@gmail.com",
    address: "address: "Dnyanoday Education Forum, Janorkar Mangal Karyalaya, Keshav Nagar, Akola, Maharashtra 444001",",
    hours: "Mon – Sat, 10:00 AM – 3:00 PM",
    classDays: "Mon – Fri",
    session: "2027-28",
    opens: "1 January 2027",
    cutoff: "30 June 2027",
    sheetUrl: ""
  };
  /* ==================================================== */

  var CITIES = [
    { n: "Akola", lo: 77.00, la: 20.71, open: true, p: "b" },
    { n: "Amravati", lo: 77.75, la: 20.93, p: "r" },
    { n: "Nashik", lo: 73.78, la: 19.99, p: "l" },
    { n: "Nanded", lo: 77.32, la: 19.16, p: "r" },
    { n: "Buldhana", lo: 76.18, la: 20.53, p: "l" },
    { n: "Daryapur", lo: 77.33, la: 21.20, p: "l" },
    { n: "Nagpur", lo: 79.09, la: 21.15, p: "r" },
    { n: "Pune", lo: 73.86, la: 18.52, p: "l" },
    { n: "Kolhapur", lo: 74.24, la: 16.70, p: "l" },
    { n: "Latur", lo: 76.58, la: 18.40, p: "r" },
    { n: "Khamgaon", lo: 76.57, la: 20.70, p: "t" },
    { n: "Yavatmal", lo: 78.12, la: 20.39, p: "r" },
    { n: "Achalpur", lo: 77.51, la: 21.26, p: "t" },
    { n: "Bhusawal", lo: 75.84, la: 21.05, p: "r" },
    { n: "Jalgaon", lo: 75.56, la: 21.00, p: "l" },
    { n: "Parbhani", lo: 76.77, la: 19.27, p: "r" }
  ];

  var OUTLINE = [[72.75,20.1],[73.2,20.6],[73.7,21.0],[73.9,21.6],[74.2,21.95],[74.9,21.75],[75.8,21.4],[76.5,21.6],[77.2,21.68],[78.1,21.72],[78.8,21.6],[79.3,21.72],[79.9,21.75],[80.2,21.7],[80.55,21.3],[80.45,20.8],[80.9,20.2],[80.5,19.6],[80.3,19.0],[79.9,18.7],[79.3,19.2],[78.9,19.5],[78.4,19.6],[78.2,19.55],[77.7,18.75],[77.2,18.3],[76.6,17.9],[76.2,17.5],[75.6,17.2],[75.2,16.8],[74.6,16.2],[74.0,15.75],[73.7,15.75],[73.5,16.2],[73.35,16.9],[73.2,17.5],[72.95,18.4],[72.9,18.9],[72.85,19.4]];

  var IC = {
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    video: '<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'
  };

  function ico(n) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.star) + "</svg>";
  }
  function waLink(msg) {
    return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- Header & Footer ---------- */
  var page = document.body.getAttribute("data-page") || "";
  var NAV = [
    ["index.html", "Home", "home"],
    ["about.html", "About Us", "about"],
    ["programmes.html", "Programmes", "programmes"],
    ["admissions.html", "Admissions", "admissions"],
    ["branches.html", "Our Branches", "branches"]
  ];

  function headerHTML() {
    var links = NAV.map(function (l) {
      return '<a href="' + l[0] + '"' + (l[2] === page ? ' class="active" aria-current="page"' : "") + ">" + l[1] + "</a>";
    }).join("");
    return '<header class="site-header"><div class="container hdr">' +
      '<a class="brand" href="index.html" aria-label="' + CONFIG.brand + ' home">' +
      '<img src="logo.png" alt="' + CONFIG.brand + " " + CONFIG.by + ' logo" onerror="this.style.display=\'none\'">' +
      '<span class="brand-t"><b>' + CONFIG.brand + "</b><small>" + CONFIG.by + "</small></span></a>" +
      '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>' +
      '<nav id="nav" class="nav" aria-label="Main">' + links + '<a class="btn btn-sm" href="contact.html">Enquire Now</a></nav>' +
      "</div></header>";
  }

  function footerHTML() {
    return '<footer class="footer"><div class="container"><div class="foot-grid">' +
      '<div class="foot-brand"><b>' + CONFIG.brand + "</b><small>" + CONFIG.by + "</small>" +
      '<p style="margin-top:14px">' + CONFIG.tagline + ". A joyful, NEP 2020-aligned preschool in Akola, Maharashtra.</p></div>" +
      '<div><h4>Explore</h4><ul>' +
      '<li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li><li><a href="programmes.html">Programmes</a></li><li><a href="admissions.html">Admissions</a></li><li><a href="branches.html">Our Branches</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
      '<div><h4>Policies</h4><ul>' +
      '<li><a href="policies.html#child-protection">Child Protection</a></li><li><a href="policies.html#admissions-policy">Admissions Policy</a></li><li><a href="policies.html#refund">Refund Policy</a></li><li><a href="policies.html#privacy">Privacy Notice</a></li><li><a href="policies.html#terms">Terms of Use</a></li></ul></div>' +
      '<div><h4>Visit &amp; Contact</h4><ul>' +
      "<li>" + CONFIG.address + "</li>" +
      '<li><a data-tel href="#"></a></li>' +
      '<li><a data-mail href="#"></a></li>' +
      "<li>Office: " + CONFIG.hours + "</li></ul></div>" +
      "</div>" +
      '<div class="foot-bottom">© ' + new Date().getFullYear() + " " + CONFIG.brand + " " + CONFIG.by + ". Operated by " + CONFIG.legal + ". " + CONFIG.reg + "</div>" +
      "</div></footer>" +
      '<a class="wa-float" data-wa="" href="#" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' + ico("chat") + "</a>";
  }

  var hd = document.getElementById("site-header");
  if (hd) hd.outerHTML = headerHTML();
  var ft = document.getElementById("site-footer");
  if (ft) ft.outerHTML = footerHTML();

  var burger = document.querySelector(".burger");
  var navEl = document.getElementById("nav");
  if (burger && navEl) {
    burger.addEventListener("click", function () {
      var o = navEl.classList.toggle("open");
      burger.setAttribute("aria-expanded", o ? "true" : "false");
    });
  }

  /* ---------- Auto-fill ---------- */
  function fill() {
    [].forEach.call(document.querySelectorAll("[data-c]"), function (e) {
      var k = e.getAttribute("data-c");
      if (CONFIG[k] !== undefined) e.textContent = CONFIG[k];
    });
    [].forEach.call(document.querySelectorAll("[data-tel]"), function (e) {
      e.setAttribute("href", "tel:" + CONFIG.tel);
      if (!e.textContent.trim()) e.textContent = CONFIG.phone;
    });
    [].forEach.call(document.querySelectorAll("[data-mail]"), function (e) {
      e.setAttribute("href", "mailto:" + CONFIG.email);
      if (!e.textContent.trim()) e.textContent = CONFIG.email;
    });
    [].forEach.call(document.querySelectorAll("[data-wa]"), function (e) {
      var m = e.getAttribute("data-wa") || "Hello First Horizon, I would like to know more about admissions.";
      e.setAttribute("href", waLink(m));
      e.setAttribute("target", "_blank");
      e.setAttribute("rel", "noopener");
    });
    [].forEach.call(document.querySelectorAll("[data-icon]"), function (e) {
      e.innerHTML = ico(e.getAttribute("data-icon"));
    });
  }
  fill();

  /* ---------- Enquiry forms ---------- */
  var PROGS = ["Tiny Seed (Playgroup, 2–3 years)", "Little Blossom (Nursery, 3–4 years)", "Rising Stars (Junior KG, 4–5 years)", "Shining Vista (Senior KG, 5–6 years)", "Not sure yet"];

  function buildForm(form, ctx) {
    ctx = ctx || {};
    var id = "f" + Math.random().toString(36).slice(2, 7);
    var opts = PROGS.map(function (p) { return "<option>" + p + "</option>"; }).join("");
    form.innerHTML =
      '<div class="field"><label for="' + id + 'a">Parent / guardian name *</label><input id="' + id + 'a" name="parent" type="text" autocomplete="name" required maxlength="80"></div>' +
      '<div class="field"><label for="' + id + 'b">Mobile number *</label><input id="' + id + 'b" name="phone" type="tel" inputmode="numeric" autocomplete="tel" required maxlength="16" placeholder="10-digit mobile number"></div>' +
      '<div class="field"><label for="' + id + 'c">Programme of interest</label><select id="' + id + 'c" name="programme">' + opts + "</select></div>" +
      '<div class="field"><label for="' + id + 'd">Message (optional)</label><textarea id="' + id + 'd" name="message" maxlength="400"></textarea></div>' +
      '<div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<label class="check"><input type="checkbox" name="consent" required><span>I agree to be contacted by ' + CONFIG.brand + ' on WhatsApp or phone about this enquiry. See the <a href="policies.html#privacy">Privacy Notice</a>.</span></label>' +
      '<button class="btn" type="submit">Send Enquiry on WhatsApp</button>' +
      '<p class="form-status" role="status" aria-live="polite"></p>';

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = form.elements;
      var st = form.querySelector(".form-status");
      st.className = "form-status";
      if (f.website.value) return;
      var name = f.parent.value.trim();
      var raw = f.phone.value.replace(/[^\d+]/g, "");
      var ph = raw.replace(/^\+?91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
      if (name.length < 2) { st.className = "form-status err"; st.textContent = "Please enter the parent or guardian name."; return; }
      if (!/^[6-9]\d{9}$/.test(ph)) { st.className = "form-status err"; st.textContent = "Please enter a valid 10-digit mobile number."; return; }
      if (!f.consent.checked) { st.className = "form-status err"; st.textContent = "Please tick the consent box to continue."; return; }

      var data = {
        type: ctx.type || "Admission enquiry",
        city: ctx.city || "Akola",
        parent: name,
        phone: ph,
        programme: f.programme.value,
        message: f.message.value.trim(),
        page: location.pathname.split("/").pop() + location.search
      };
      var lines = ["*New enquiry – " + CONFIG.brand + "*",
        "Type: " + data.type,
        "City: " + data.city,
        "Name: " + data.parent,
        "Mobile: " + data.phone,
        "Programme: " + data.programme];
      if (data.message) lines.push("Message: " + data.message);
      var url = waLink(lines.join("\n"));

      if (CONFIG.sheetUrl) {
        try {
          fetch(CONFIG.sheetUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) }).catch(function () {});
        } catch (e) {}
      }
      window.open(url, "_blank", "noopener");
      st.className = "form-status ok";
      st.textContent = "Thank you. WhatsApp should open with your message ready to send. If it does not open, ";
      var a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "tap here to open WhatsApp.";
      st.appendChild(a);
      form.reset();
    });
  }

  [].forEach.call(document.querySelectorAll("form[data-enquiry]"), function (f) {
    buildForm(f, { type: f.getAttribute("data-enquiry") || "Admission enquiry" });
  });

  /* ---------- Branch map ---------- */
  var dlg = null;
  function getDialog() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "cityDialog";
    dlg.setAttribute("aria-label", "Branch details");
    dlg.innerHTML = '<div class="dlg-body"><button class="dlg-x" type="button" aria-label="Close">×</button><div class="dlg-content"></div></div>';
    document.body.appendChild(dlg);
    dlg.querySelector(".dlg-x").addEventListener("click", function () { closeDlg(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(); });
    return dlg;
  }
  function closeDlg() {
    if (!dlg) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }

  function openCity(name) {
    var c = CITIES.filter(function (x) { return x.n === name; })[0];
    if (!c) return;
    var d = getDialog();
    var box = d.querySelector(".dlg-content");
    if (c.open) {
      box.innerHTML = '<p class="eyebrow">Our campus</p><h2 style="font-size:1.7rem">' + CONFIG.brand + ", Akola</h2>" +
        "<p>Admissions for session " + CONFIG.session + " open from " + CONFIG.opens + ". Only 20 seats per class.</p>" +
        '<ul class="contact-list"><li><span class="ico" data-icon="pin"></span><span>' + CONFIG.address + "</span></li>" +
        '<li><span class="ico" data-icon="clock"></span><span>Office: ' + CONFIG.hours + "</span></li>" +
        '<li><span class="ico" data-icon="phone"></span><a data-tel href="#"></a></li></ul>' +
        '<div class="btn-row"><a class="btn" href="contact.html">Enquire Now</a><a class="btn btn-outline" data-wa="" href="#">WhatsApp Us</a></div>';
      fill();
    } else {
      box.innerHTML = '<p class="eyebrow">Coming soon</p><h2 style="font-size:1.7rem">' + CONFIG.brand + " is coming soon to " + c.n + "</h2>" +
        "<p>We are planning to bring " + CONFIG.brand + " to " + c.n + ". Share your details and we will be in touch with updates.</p><form></form>";
      buildForm(box.querySelector("form"), { type: "Coming soon – city interest", city: c.n });
    }
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
  }

  function buildMap() {
    var box = document.getElementById("branchMap");
    if (!box) return;
    var W = 113, H = 120, LO = 72.5, LA = 22.1;
    function X(lo) { return +((lo - LO) * W).toFixed(1); }
    function Y(la) { return +((LA - la) * H).toFixed(1); }
    var path = OUTLINE.map(function (p, i) { return (i ? "L" : "M") + X(p[0]) + " " + Y(p[1]); }).join(" ") + " Z";
    var s = '<svg class="mh-svg" viewBox="0 0 960 800" role="group" aria-label="Illustrative map of Maharashtra showing ' + CONFIG.brand + ' locations"><path class="mh-state" d="' + path + '"/>';
    CITIES.forEach(function (c) {
      var x = X(c.lo), y = Y(c.la), tx = x, ty = y, anc = "start";
      if (c.p === "r") { tx = x + 15; ty = y + 5; }
      else if (c.p === "l") { tx = x - 15; ty = y + 5; anc = "end"; }
      else if (c.p === "t") { ty = y - 15; anc = "middle"; }
      else { ty = y + 28; anc = "middle"; }
      s += '<g class="pin' + (c.open ? " open" : "") + '" tabindex="0" role="button" data-city="' + c.n + '" aria-label="' + c.n + (c.open ? " – our campus" : " – coming soon") + '">' +
        (c.open ? '<circle class="pulse" cx="' + x + '" cy="' + y + '" r="8"/>' : "") +
        '<circle class="hit" cx="' + x + '" cy="' + y + '" r="12"/>' +
        '<circle class="dot" cx="' + x + '" cy="' + y + '" r="8"/>' +
        '<text class="lbl" x="' + tx + '" y="' + ty + '" text-anchor="' + anc + '">' + c.n + "</text></g>";
    });
    s += "</svg>";
    box.innerHTML = s +
      '<div class="legend"><span><i class="o"></i>Open – Akola</span><span><i></i>Coming soon</span></div>';

    var chips = document.getElementById("cityChips");
    if (chips) {
      chips.innerHTML = CITIES.map(function (c) {
        return '<button type="button" class="chip' + (c.open ? " open" : "") + '" data-city="' + c.n + '">' + c.n + (c.open ? " · Open" : "") + "</button>";
      }).join("");
    }
  }
  buildMap();

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-city]") : null;
    if (t) openCity(t.getAttribute("data-city"));
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("pin")) {
      e.preventDefault();
      openCity(e.target.getAttribute("data-city"));
    }
  });
})();
