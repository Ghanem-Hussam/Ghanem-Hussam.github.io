// Site behaviour: reveal on scroll, counters, publication chart & filters, site search, figure lightbox.
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- reveal + counters + bars
  function countUp(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target) || reduce) { el.textContent = el.dataset.target; return; }
    const from = parseInt(el.dataset.from || "0", 10);
    const t0 = performance.now(), dur = 1100;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (target - from) * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains("reveal")) el.classList.add("visible");
      if (el.classList.contains("count")) countUp(el);
      if (el.classList.contains("ychart")) el.querySelectorAll(".bar").forEach((b) => (b.style.height = b.dataset.h));
      io.unobserve(el);
    });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal, .count, .ychart").forEach((el) => {
    if (io) io.observe(el);
    else { el.classList.add("visible"); if (el.classList.contains("ychart")) el.querySelectorAll(".bar").forEach((b) => (b.style.height = b.dataset.h)); }
  });

  // ---------- publication filters
  const filt = document.querySelector(".pub-filters");
  if (filt) {
    const input = filt.querySelector("input");
    const chips = filt.querySelectorAll(".chip");
    const list = document.querySelector("#all-pubs");
    const counter = document.querySelector(".pub-count");
    let type = "all";
    function apply() {
      const q = (input.value || "").toLowerCase().trim();
      let n = 0;
      list.querySelectorAll(".pub").forEach((li) => {
        const ok = (type === "all" || li.dataset.type === type) && (!q || li.dataset.search.includes(q));
        li.style.display = ok ? "" : "none";
        if (ok) { n++; li.classList.add("visible"); }
      });
      list.querySelectorAll(".pub-year").forEach((y) => {
        let s = y.nextElementSibling, any = false;
        while (s && !s.classList.contains("pub-year")) { if (s.style.display !== "none") any = true; s = s.nextElementSibling; }
        y.style.display = any ? "" : "none";
      });
      if (counter) counter.textContent = counter.dataset.tpl.replace("{n}", n);
    }
    chips.forEach((c) => c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("on")); c.classList.add("on"); type = c.dataset.type; apply();
    }));
    input.addEventListener("input", apply);
    apply();
  }

  // ---------- site search
  const box = document.getElementById("site-search");
  const res = document.getElementById("search-results");
  if (box && res) {
    const lang = box.dataset.lang || "en";
    const KIND = lang === "fr"
      ? { page: "Page", project: "Projet", news: "Actualité", pub: "Publication" }
      : { page: "Page", project: "Project", news: "News", pub: "Publication" };
    let index = null, sel = -1;
    const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    function load() {
      if (index) return Promise.resolve(index);
      return fetch("/search.json").then((r) => r.json()).then((d) => {
        index = d.filter((x) => x.l === lang || x.l === "*").map((x) => ({ ...x, nt: norm(x.t), nx: norm(x.x) }));
        return index;
      });
    }
    function snippet(x, terms) {
      const nx = x.nx; let i = -1;
      for (const t of terms) { i = nx.indexOf(t); if (i >= 0) break; }
      if (i < 0) return esc(x.x.slice(0, 120)) + "…";
      const a = Math.max(0, i - 50), raw = x.x.slice(a, a + 150);
      let out = esc(raw);
      terms.forEach((t) => {
        const j = norm(raw).indexOf(t);
        if (j >= 0) { const w = esc(raw.slice(j, j + t.length)); out = out.replace(w, "<mark>" + w + "</mark>"); }
      });
      return (a > 0 ? "…" : "") + out + "…";
    }
    function render(q) {
      const terms = norm(q).split(/\s+/).filter((t) => t.length > 1);
      if (!terms.length) { res.classList.remove("open"); return; }
      const hits = index.map((x) => {
        let s = 0;
        for (const t of terms) {
          if (x.nt.includes(t)) s += 5; else if (x.nx.includes(t)) s += 1; else return null;
        }
        if (x.k === "page" || x.k === "project") s += 1;
        return { x, s };
      }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 9);
      sel = -1;
      res.innerHTML = hits.length
        ? hits.map((h) => `<a href="${h.x.u}"${h.x.k === "pub" ? ' target="_blank" rel="noopener"' : ""}><span class="sr-kind">${KIND[h.x.k]}</span><span class="sr-title">${esc(h.x.t)}</span><span class="sr-snip">${snippet(h.x, terms)}</span></a>`).join("")
        : `<div class="sr-empty">${lang === "fr" ? "Aucun résultat" : "No results"}</div>`;
      res.classList.add("open");
    }
    box.addEventListener("focus", load);
    box.addEventListener("input", () => load().then(() => render(box.value)));
    box.addEventListener("keydown", (e) => {
      const items = res.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!items.length) return;
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.classList.toggle("sel", i === sel));
      } else if (e.key === "Enter") {
        const a = items[sel >= 0 ? sel : 0]; if (a) { e.preventDefault(); a.click(); }
      } else if (e.key === "Escape") { res.classList.remove("open"); box.blur(); }
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".search-box")) res.classList.remove("open"); });
  }

  // ---------- figure lightbox
  document.querySelectorAll("article figure img, .fig img").forEach((img) => {
    img.addEventListener("click", () => {
      const lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = `<img src="${img.currentSrc || img.src}" alt="">`;
      lb.addEventListener("click", () => lb.remove());
      document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { lb.remove(); document.removeEventListener("keydown", k); } });
      document.body.appendChild(lb);
    });
  });
})();
