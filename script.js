/* Wstawia treść z content.js do strony i rysuje mapę w górnej części.
   Zwykle nie musisz tu nic zmieniać. */
(function () {
  "use strict";

  const C = CONTENT;
  const $ = (id) => document.getElementById(id);

  function el(tag, props, kids) {
    const n = document.createElement(tag);
    Object.keys(props || {}).forEach((k) => {
      if (k === "text") n.textContent = props[k];
      else n.setAttribute(k, props[k]);
    });
    (kids || []).forEach((c) => n.appendChild(c));
    return n;
  }

  function linkEl(label, url, cls) {
    const a = el("a", { href: url, text: label });
    if (cls) a.className = cls;
    if (/^https?:/i.test(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  /* ---------- Treść ---------- */
  document.title = C.meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", C.meta.description);
  const setMeta = (selector, attribute, value) => {
    const meta = document.querySelector(selector);
    if (meta) meta.setAttribute(attribute, value);
  };
  setMeta('meta[property="og:title"]', "content", C.meta.title);
  setMeta('meta[property="og:description"]', "content", C.meta.description);
  setMeta('meta[name="twitter:title"]', "content", C.meta.title);
  setMeta('meta[name="twitter:description"]', "content", C.meta.description);

  $("brand").textContent = C.name;
  C.nav.forEach((n) => $("nav").appendChild(linkEl(n.label, n.href)));

  $("hero-title").textContent = C.hero.headline;
  $("hero-line").textContent = C.hero.line;
  $("hero-lead").textContent = C.hero.lead;
  C.hero.actions.forEach((a) =>
    $("hero-actions").appendChild(linkEl(a.label, a.href, a.style === "primary" ? "btn" : ""))
  );

  $("about-title").textContent = C.about.title;
  C.about.paragraphs.forEach((p) => $("about-text").appendChild(el("p", { text: p })));
  C.about.facts.forEach((f) =>
    $("facts").appendChild(el("div", {}, [el("dt", { text: f.label }), el("dd", { text: f.text })]))
  );

  $("projects-title").textContent = C.projects.title;
  $("projects-intro").textContent = C.projects.intro;
  $("project-list").className = "project-grid";
  C.projects.items.forEach((p) => {
    const card = el("a", {
      class: "project-card project-card--" + (p.theme || "default"),
      href: "project.html?project=" + encodeURIComponent(p.slug),
      "aria-label": C.projects.cardAriaLabel + " " + p.title
    });
    card.appendChild(el("span", { class: "project-card__year", text: p.year }));
    card.appendChild(el("span", { class: "project-card__title", text: p.title }));
    card.appendChild(el("span", { class: "project-card__arrow", text: C.projects.cardLinkLabel }));
    $("project-list").appendChild(
      el("article", { class: "project-card-wrap" }, [card])
    );
  });

  $("contact-title").textContent = C.contact.title;
  $("contact-text").textContent = C.contact.text;
  C.contact.links.forEach((l) =>
    $("contact-links").appendChild(el("li", {}, [linkEl(l.label, l.url)]))
  );
  $("footer").textContent = C.footer;

  /* ---------- Mapa warstwicowa z grafem ---------- */
  const hero = $("top");
  const canvas = $("map");
  const probe = $("probe");
  const probeLabel = $("probe-label");

  // Wysokość terenu w punkcie (u, v). Funkcja jest stała, więc mapa wygląda tak samo przy każdym wejściu.
  function height(u, v) {
    return (
      0.5 +
      0.28 * Math.sin(u * 3.1 + 1.2) * Math.cos(v * 2.3) +
      0.2 * Math.sin(u * 6.7 - v * 4.1 + 2.0) +
      0.12 * Math.cos(u * 11.3 + v * 9.7) +
      0.06 * Math.sin(u * 21 - v * 17)
    );
  }

  function rng(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let nodes = [];
  let size = { w: 0, h: 0, s: 1 };

  // Segmenty dla każdego układu narożników (T, R, B, L to boki komórki)
  const SEGMENTS = {
    1: [["L", "B"]], 2: [["B", "R"]], 3: [["L", "R"]], 4: [["T", "R"]],
    5: [["T", "L"], ["B", "R"]], 6: [["T", "B"]], 7: [["T", "L"]], 8: [["T", "L"]],
    9: [["T", "B"]], 10: [["T", "R"], ["L", "B"]], 11: [["T", "R"]], 12: [["L", "R"]],
    13: [["B", "R"]], 14: [["L", "B"]]
  };

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = hero.clientWidth;
    const H = hero.clientHeight;
    const S = Math.max(W, H);
    size = { w: W, h: H, s: S };

    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Warstwice (algorytm marching squares)
    const cell = W < 600 ? 12 : 9;
    const cols = Math.ceil(W / cell);
    const rows = Math.ceil(H / cell);
    const stride = cols + 1;
    const grid = new Float32Array(stride * (rows + 1));
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) grid[j * stride + i] = height((i * cell) / S, (j * cell) / S);
    }

    for (let li = 0, lvl = 0; lvl < 1.15; li++, lvl = 0.02 + li * 0.05) {
      const isIndex = li % 5 === 0;
      ctx.beginPath();
      ctx.lineWidth = isIndex ? 1.3 : 0.7;
      ctx.strokeStyle = isIndex ? "rgba(159,208,214,0.38)" : "rgba(159,208,214,0.17)";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const a = grid[j * stride + i];
          const b = grid[j * stride + i + 1];
          const c = grid[(j + 1) * stride + i + 1];
          const d = grid[(j + 1) * stride + i];
          const idx = (a > lvl ? 8 : 0) | (b > lvl ? 4 : 0) | (c > lvl ? 2 : 0) | (d > lvl ? 1 : 0);
          const segs = SEGMENTS[idx];
          if (!segs) continue;
          const x0 = i * cell;
          const y0 = j * cell;
          const pt = {
            T: [x0 + ((lvl - a) / (b - a)) * cell, y0],
            R: [x0 + cell, y0 + ((lvl - b) / (c - b)) * cell],
            B: [x0 + ((lvl - d) / (c - d)) * cell, y0 + cell],
            L: [x0, y0 + ((lvl - a) / (d - a)) * cell]
          };
          segs.forEach((s) => {
            ctx.moveTo(pt[s[0]][0], pt[s[0]][1]);
            ctx.lineTo(pt[s[1]][0], pt[s[1]][1]);
          });
        }
      }
      ctx.stroke();
    }

    // Graf: ten sam układ punktów i połączeń czytasz jako sieć dróg albo sieć neuronową
    const rand = rng(2026);
    const count = Math.round(Math.min(80, Math.max(28, (W * H) / 16000)));
    nodes = [];
    for (let k = 0; k < count; k++) nodes.push({ x: rand() * W, y: rand() * H, deg: 0 });

    const edges = new Set();
    nodes.forEach((n, i) => {
      nodes
        .map((m, j) => ({ j, d: Math.hypot(n.x - m.x, n.y - m.y) }))
        .filter((o) => o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2)
        .forEach((o) => edges.add(Math.min(i, o.j) + "-" + Math.max(i, o.j)));
    });

    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(240,167,59,0.5)";
    edges.forEach((key) => {
      const [p, q] = key.split("-").map(Number);
      nodes[p].deg++;
      nodes[q].deg++;
      ctx.moveTo(nodes[p].x, nodes[p].y);
      ctx.lineTo(nodes[q].x, nodes[q].y);
    });
    ctx.stroke();

    ctx.fillStyle = "#f0a73b";
    nodes.forEach((n, i) => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, i % 7 === 0 ? 4 : 2.4, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(() => canvas.classList.add("ready"));
  }

  // Kursor: pokazuje wysokość terenu, a przy węźle przyciąga się do niego
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    let x = e.clientX - r.left;
    let y = e.clientY - r.top;
    let snapped = -1;
    let best = 48;
    nodes.forEach((n, i) => {
      const d = Math.hypot(n.x - x, n.y - y);
      if (d < best) { best = d; snapped = i; }
    });
    if (snapped >= 0) { x = nodes[snapped].x; y = nodes[snapped].y; }

    const m = C.map;
    const elev = Math.max(0, Math.round(100 + height(x / size.s, y / size.s) * 260));
    probeLabel.textContent =
      snapped >= 0
        ? m.node + " " + (snapped + 1) + ", " + m.links + ": " + nodes[snapped].deg + ", " + m.elevation + " " + elev + " " + m.unit
        : m.elevation + " " + elev + " " + m.unit;

    probe.style.transform = "translate(" + x + "px," + y + "px)";
    probe.classList.toggle("flip", x > size.w - 300);
    probe.classList.add("on");
  });
  hero.addEventListener("pointerleave", () => probe.classList.remove("on"));

  let timer;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(draw, 120);
  }).observe(hero);
  draw();
})();
