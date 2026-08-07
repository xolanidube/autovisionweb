(function () {
  "use strict";
  var root = document.documentElement;

  /* theme toggle */
  var themeBtn = document.getElementById("theme");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var cur = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
    root.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
    if (window.__drawHero) window.__drawHero();
  });

  /* mobile menu */
  var menuBtn = document.getElementById("menu"), nav = document.getElementById("nav");
  if (menuBtn && nav) menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* scroll reveal */
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    var items = document.querySelectorAll(".card,.feature-row,.tier,.stat,.section-head,.demo-feature");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = "none"; io.unobserve(e.target); } });
    }, { threshold: .12 });
    items.forEach(function (el, i) {
      el.style.opacity = 0; el.style.transform = "translateY(14px)";
      el.style.transition = "opacity .5s ease " + Math.min(i * 40, 240) + "ms,transform .5s ease " + Math.min(i * 40, 240) + "ms";
      io.observe(el);
    });
  }

  /* hero canvas — only present on the home page */
  var canvas = document.getElementById("hero-canvas");
  if (canvas) {
    var ctx = canvas.getContext("2d");
    var boxes = [], reticle = { x: 0, y: 0, tx: 0, ty: 0 }, target = 0, hold = 0, raf = null, W = 0, H = 0, dpr = 1;
    function cssvar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
    var C = {};
    function palette() { C = { line: cssvar("--line"), accent: cssvar("--accent"), muted: cssvar("--muted"), panel: cssvar("--panel-2") }; }
    function layout() {
      var r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      boxes = [];
      var pad = W * 0.09;
      boxes.push({ x: pad, y: H * 0.12, w: W - pad * 2, h: H * 0.11, label: "titlebar" });
      boxes.push({ x: pad, y: H * 0.30, w: (W - pad * 2) * 0.46, h: H * 0.10, label: "field.name" });
      boxes.push({ x: pad + (W - pad * 2) * 0.54, y: H * 0.30, w: (W - pad * 2) * 0.46, h: H * 0.10, label: "field.date" });
      boxes.push({ x: pad, y: H * 0.46, w: W - pad * 2, h: H * 0.20, label: "grid.rows" });
      boxes.push({ x: pad, y: H * 0.74, w: (W - pad * 2) * 0.30, h: H * 0.12, label: "btn.cancel" });
      boxes.push({ x: pad + (W - pad * 2) * 0.66, y: H * 0.74, w: (W - pad * 2) * 0.34, h: H * 0.12, label: "btn.submit" });
      target = 0; var t = boxes[0]; reticle.x = reticle.tx = t.x + t.w / 2; reticle.y = reticle.ty = t.y + t.h / 2;
    }
    function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function corners(x, y, w, h, len) {
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
      ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
      ctx.moveTo(x + w, y + h - len); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - len, y + h);
      ctx.moveTo(x + len, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + h - len);
      ctx.stroke();
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      boxes.forEach(function (b) { ctx.strokeStyle = C.line; ctx.lineWidth = 1; roundRect(b.x, b.y, b.w, b.h, 5); ctx.stroke(); });
      var t = boxes[target]; reticle.tx = t.x + t.w / 2; reticle.ty = t.y + t.h / 2;
      reticle.x += (reticle.tx - reticle.x) * 0.08; reticle.y += (reticle.ty - reticle.y) * 0.08;
      var locked = Math.abs(reticle.x - reticle.tx) < 1.2 && Math.abs(reticle.y - reticle.ty) < 1.2;
      if (locked) {
        ctx.save(); ctx.globalAlpha = 0.10; ctx.fillStyle = C.accent; roundRect(t.x - 3, t.y - 3, t.w + 6, t.h + 6, 6); ctx.fill(); ctx.restore();
        corners(t.x - 3, t.y - 3, t.w + 6, t.h + 6, 12);
        ctx.font = "600 10px ui-monospace,Consolas,monospace";
        var lbl = "[" + t.label + "] " + Math.round(t.w) + "×" + Math.round(t.h);
        var tw = ctx.measureText(lbl).width + 10;
        ctx.globalAlpha = 1; ctx.fillStyle = C.accent; ctx.fillRect(t.x - 3, t.y - 18, tw, 14);
        ctx.fillStyle = cssvar("--ink"); ctx.fillText(lbl, t.x + 2, t.y - 7);
        hold++; if (hold > 62) { hold = 0; target = (target + 1) % boxes.length; }
      }
      ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.globalAlpha = .9; ctx.beginPath();
      ctx.moveTo(reticle.x - 14, reticle.y); ctx.lineTo(reticle.x - 4, reticle.y);
      ctx.moveTo(reticle.x + 4, reticle.y); ctx.lineTo(reticle.x + 14, reticle.y);
      ctx.moveTo(reticle.x, reticle.y - 14); ctx.lineTo(reticle.x, reticle.y - 4);
      ctx.moveTo(reticle.x, reticle.y + 4); ctx.lineTo(reticle.x, reticle.y + 14);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 4, 0, Math.PI * 2); ctx.strokeStyle = C.accent; ctx.stroke();
      ctx.globalAlpha = 1;
    }
    function loop() { frame(); raf = requestAnimationFrame(loop); }
    function drawHero() {
      palette();
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
        if (raf) cancelAnimationFrame(raf);
        target = 5; if (boxes[5]) { reticle.x = reticle.tx = boxes[5].x + boxes[5].w / 2; reticle.y = reticle.ty = boxes[5].y + boxes[5].h / 2; } hold = 63; frame(); return;
      }
      if (raf) cancelAnimationFrame(raf); loop();
    }
    window.__drawHero = drawHero;
    palette(); layout(); drawHero();
    window.addEventListener("resize", function () { layout(); drawHero(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (raf) cancelAnimationFrame(raf); }
      else if (!matchMedia("(prefers-reduced-motion:reduce)").matches) { if (raf) cancelAnimationFrame(raf); loop(); }
    });
  }
})();
