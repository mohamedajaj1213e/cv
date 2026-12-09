(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nav = $("#nav");
  const bar = $("#progressBar");
  const menuBtn = $("#menuBtn");
  const navLinks = $("#navLinks");

  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.width = (p * 100).toFixed(2) + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 30);
    $("#waFloat").classList.toggle("show", h.scrollTop > 400);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const sbLayer = $("#sbLayer");
  const sbScale = $("#sbScale");
  const scales = ["1:25,000", "1:10,000", "1:5,000", "1:2,500", "1:1,000"];
  const sections = $$("section[data-layer]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = sections.indexOf(e.target);
      sbLayer.textContent = e.target.dataset.layer;
      sbScale.textContent = scales[Math.min(i, scales.length - 1)];
      $$("a", navLinks).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  const sbC = $("#sbCoords");
  addEventListener("pointermove", (e) => {
    const lon = (e.clientX / innerWidth) * 5000;
    const lat = ((e.clientY + scrollY) / document.documentElement.scrollHeight) * 5000;
    sbC.textContent = `X ${lon.toFixed(1)} · Y ${lat.toFixed(1)}`;
  }, { passive: true });

  function contours() {
    const svg = $("#contours");
    if (!svg) return;
    const w = svg.clientWidth || innerWidth;
    const h = svg.clientHeight || innerHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    let out = "";
    [[w * 0.78, h * 0.35, 15], [w * 0.12, h * 0.85, 9]].forEach(([cx, cy, n], k) => {
      for (let i = 1; i <= n; i++) {
        const R = i * 38;
        const pts = [];
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          const wob = 1 + Math.sin(t * 3 + i * 0.7 + k) * 0.08 + Math.cos(t * 5 - i * 0.4) * 0.05;
          pts.push(`${(cx + Math.cos(t) * R * wob * 1.25).toFixed(1)},${(cy + Math.sin(t) * R * wob).toFixed(1)}`);
        }
        out += `<path class="${i % 5 === 0 ? "major" : ""}" d="M${pts.join("L")}Z"/>`;
      }
    });
    svg.innerHTML = out;
  }
  contours();
  let ctTimer = 0;
  addEventListener("resize", () => {
    clearTimeout(ctTimer);
    ctTimer = setTimeout(contours, 150);
  });

  const rev = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      rev.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = Math.min(i % 6, 5) * 70 + "ms";
    rev.observe(el);
  });

  const cnt = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      cnt.unobserve(e.target);
      const el = e.target;
      const to = +el.dataset.to;
      const t0 = performance.now();
      const d = reduce ? 0 : 1400;
      const step = (now) => {
        const k = d ? Math.max(0, Math.min(1, (now - t0) / d)) : 1;
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach((c) => cnt.observe(c));

  const fx = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
  $$(".service, .work, .skill-group, .t-card, .mini, .msg-form").forEach((c) => {
    if (!fx) return;
    c.classList.add("fx-card");
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      c.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      c.classList.add("tilting");
    });
    c.addEventListener("pointerleave", () => c.classList.remove("tilting"));
  });

  const cards = $$(".work");
  $("#workFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("#workFilters button").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.f;
    cards.forEach((card) => {
      card.classList.toggle("hide", f !== "all" && card.dataset.cat !== f);
    });
  });

  let topic = "تطبيق موبايل";
  $("#topics").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("#topics button").forEach((b) => b.classList.toggle("active", b === btn));
    topic = btn.dataset.t;
  });

  $("#msgForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const via = e.submitter?.dataset.via || "wa";
    const name = $("#mName").value.trim();
    const text = $("#mText").value.trim();
    const err = $("#mErr");
    if (!text) {
      err.hidden = false;
      $("#mText").focus();
      return;
    }
    err.hidden = true;
    const body = `بخصوص: ${topic}\n${name ? "الاسم: " + name + "\n" : ""}${text}`;
    if (via === "mail") {
      location.href = "mailto:hamodeajaj1002@gmail.com?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(body);
    } else {
      window.open("https://wa.me/963997836973?text=" + encodeURIComponent(body), "_blank", "noopener");
    }
  });

  const print = () => window.print();
  $("#printCv")?.addEventListener("click", print);
  $("#printTop")?.addEventListener("click", print);
})();
