(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dict = {
    ar: {
      title: "محمد مصطفى عجاج · مهندس معلوماتية ومختص Flutter",
      description: "محمد مصطفى عجاج — مهندس معلوماتية ومختص Flutter. تطوير تطبيقات الموبايل والمواقع والمنصات، وحلول تعتمد على الذكاء الاصطناعي.",
      homeAria: "الصفحة الرئيسية",
      brandName: "محمد مصطفى عجاج",
      navServices: "ماذا أقدّم",
      navWork: "أعمالي",
      navExperience: "الخبرة",
      navSkills: "المهارات",
      navContact: "تواصل",
      printTop: "طباعة السيرة",
      menuAria: "القائمة",
      layerHero: "الواجهة",
      layerServices: "ماذا أقدّم",
      layerWork: "أعمالي",
      layerExperience: "الخبرة",
      layerSkills: "المهارات",
      layerContact: "تواصل",
      eyebrow: "متاح للمشاريع",
      h1: "محمد مصطفى <span class=\"hl\">عجاج</span>",
      role: "مهندس معلوماتية · مختص Flutter",
      lead: "أطوّر <b>تطبيقات الموبايل</b> والمواقع والمنصات المتكاملة، وأبني حلولاً تعتمد على <b>الذكاء الاصطناعي</b> لتلبية احتياجات الأعمال بكفاءة عالية.",
      ctaWork: "شاهد أعمالي <span class=\"arr\">←</span>",
      ctaContact: "تواصل معي",
      statFields: "مجالات عمل",
      statDegrees: "شهادتان جامعيتان",
      statYear: "سنة في الأنظمة المحاسبية",
      photoAlt: "محمد مصطفى عجاج",
      scrollAria: "انزل للأسفل",
      secServices: "ماذا أقدّم",
      secServicesP: "ثلاثة مجالات أعمل بها، من التطبيق حتى إطلاق المنصة.",
      svc1t: "تطبيقات Flutter",
      svc1p: "تطبيقات هواتف متعددة المنصات بأداء عالٍ وتجربة استخدام سلسة، من التخطيط حتى الإطلاق.",
      svc1a: "موبايل متعدد المنصات",
      svc1b: "واجهات سريعة وواضحة",
      svc2t: "الذكاء الاصطناعي",
      svc2p: "برامج ومواقع مدعومة بتقنيات الذكاء الاصطناعي، وحلول تقنية مخصصة حسب حاجة العمل.",
      svc2a: "حلول مخصصة للأعمال",
      svc2b: "مواقع ومنصات ذكية",
      svc3t: "المنصات والأنظمة",
      svc3p: "إدارة المشاريع الرقمية من التخطيط حتى الإطلاق، مع فهم عملي للبرامج المحاسبية ومتطلبات الأعمال.",
      svc3a: "منصات رقمية متكاملة",
      svc3b: "خبرة سنة في البرامج المحاسبية",
      secWork: "أعمالي",
      secWorkP: "ما أبنيه عملياً، حسب نوع العمل.",
      fAll: "الكل",
      fApp: "تطبيقات",
      fAi: "ذكاء اصطناعي",
      fSys: "أنظمة",
      w1c: "تطبيقات",
      w1t: "تطبيقات Flutter متعددة المنصات",
      w1p: "تصميم وتطوير تطبيقات الهواتف من الفكرة حتى تجربة استخدام سلسة.",
      w2c: "ذكاء اصطناعي",
      w2t: "مواقع وحلول مدعومة بالذكاء الاصطناعي",
      w2p: "بناء برامج ومواقع تقدّم حلولاً تقنية مخصصة لاحتياج العمل.",
      w3c: "أنظمة",
      w3t: "منصات رقمية وبرامج أعمال",
      w3p: "إدارة التنفيذ التقني وجودة المخرجات، مع خلفية عملية في الأنظمة المحاسبية.",
      secExp: "الخبرة العملية",
      secExpP: "المسار المهني باختصار.",
      exp1date: "حالياً",
      exp1badge: "المجال الأساسي",
      exp1t: "مطور تطبيقات Flutter ومهندس برمجيات",
      exp1org: "تطوير المشاريع والمنصات الرقمية",
      exp1a: "تصميم وتطوير تطبيقات الهواتف الذكية متعددة المنصات باستخدام Flutter بأداء عالٍ وتجربة مستخدم سلسة.",
      exp1b: "تطوير البرامج والمواقع الإلكترونية وبناء المنصات الرقمية المتكاملة من التخطيط حتى الإطلاق.",
      exp1c: "إنشاء برامج ومواقع مدعومة بالذكاء الاصطناعي وتقديم حلول تقنية مخصصة.",
      exp1d: "إدارة المشاريع الرقمية والإشراف على التنفيذ وضمان جودة المخرجات البرمجية.",
      exp2date: "سنة واحدة",
      exp2t: "العمل على البرامج المحاسبية",
      exp2org: "الأنظمة المالية والإدارية",
      exp2a: "إدارة وتنظيم العمليات المالية والبيانات اليومية باستخدام الأنظمة والبرامج المحاسبية بدقة وكفاءة.",
      exp2b: "فهم متطلبات الأنظمة المحاسبية والإدارية، لتصميم حلول برمجية تخدم قطاع الأعمال.",
      secSkills: "المهارات",
      secSkillsP: "ما أستخدمه في بناء التطبيقات والمنصات.",
      sk1: "تطوير التطبيقات والويب",
      sk1a: "تطبيقات الموبايل",
      sk1b: "المواقع الإلكترونية",
      sk1c: "المنصات الرقمية",
      sk2: "الذكاء الاصطناعي والحلول",
      sk2a: "حلول الذكاء الاصطناعي",
      sk2b: "برامج ومواقع ذكية",
      sk2c: "حلول تقنية متكاملة",
      sk3: "الإدارة والأنظمة",
      sk3a: "إدارة المشاريع الرقمية",
      sk3b: "البرامج المحاسبية",
      sk3c: "جودة المخرجات البرمجية",
      edu: "التعليم",
      edu1t: "ماجستير في علوم الحاسوب",
      edu1s: "الجامعة الافتراضية السورية · طالب حالياً",
      edu2t: "إجازة في الهندسة المعلوماتية",
      edu2s: "جامعة الشام الخاصة · 2026",
      langs: "اللغات",
      langAr: "العربية",
      langArL: "اللغة الأم",
      langEn: "الإنكليزية",
      langEnL: "جيد · استخدام تقني ومهني",
      method: "طريقة العمل",
      methodP: "من التخطيط حتى الإطلاق، مع الإشراف على التنفيذ وضمان جودة المخرجات البرمجية.",
      secContact: "لنعمل معاً",
      secContactP: "اكتب رسالتك وأرسلها على واتساب أو بالبريد بضغطة واحدة.",
      about: "بخصوص",
      topicApp: "تطبيق موبايل",
      topicWeb: "موقع أو منصة",
      topicJob: "فرصة عمل",
      topicAsk: "استفسار",
      nameLbl: "اسمك",
      namePh: "مثال: أحمد",
      textLbl: "رسالتك",
      textPh: "اكتب باختصار ما تحتاجه…",
      err: "اكتب رسالتك أولاً.",
      sendWa: "أرسل عبر واتساب",
      sendMail: "أرسل بالإيميل",
      cvTitle: "السيرة الذاتية",
      cvP: "احفظ الصفحة كملف PDF من نافذة الطباعة، أو نزّل ملف السيرة.",
      printCv: "طباعة / PDF",
      download: "تحميل PDF",
      wa: "واتساب",
      call: "اتصال",
      email: "البريد الإلكتروني",
      waFloat: "راسلني",
      waAria: "راسلني على واتساب",
      footCopy: "© 2026 محمد مصطفى عجاج",
      footNote: "صُمّم كخريطة: كل قسم طبقة.",
      sbLayerLbl: "الطبقة",
      sbCoords: "الإحداثيات",
      sbScale: "المقياس",
      msgAbout: "بخصوص",
      msgName: "الاسم",
      langBtn: "EN",
      langAria: "التبديل إلى الإنكليزية",
      themeDay: "الوضع النهاري",
      themeNight: "الوضع الليلي",
      shareTitle: "مشاركة السيرة",
      shareP: "انسخ الرابط أو أرسله. رابط الإنكليزية يفتح الصفحة مباشرة بالإنكليزية.",
      shareBtn: "مشاركة",
      copyAr: "نسخ الرابط العربي",
      copyEn: "نسخ الرابط الإنكليزي",
      copied: "تم نسخ الرابط",
      emailShort: "بريد",
      shareText: "سيرة محمد مصطفى عجاج",
      contactBar: "تواصل سريع"
    },
    en: {
      title: "Muhammad Mustafa Ajaj · Informatics Engineer and Flutter Specialist",
      description: "Muhammad Mustafa Ajaj — Informatics engineer and Flutter specialist. Mobile apps, websites, platforms, and solutions that use artificial intelligence.",
      homeAria: "Home",
      brandName: "Muhammad Mustafa Ajaj",
      navServices: "What I offer",
      navWork: "Work",
      navExperience: "Experience",
      navSkills: "Skills",
      navContact: "Contact",
      printTop: "Print CV",
      menuAria: "Menu",
      layerHero: "Overview",
      layerServices: "What I offer",
      layerWork: "Work",
      layerExperience: "Experience",
      layerSkills: "Skills",
      layerContact: "Contact",
      eyebrow: "Open to projects",
      h1: "Muhammad Mustafa <span class=\"hl\">Ajaj</span>",
      role: "Informatics Engineer · Flutter Specialist",
      lead: "I build <b>mobile apps</b>, websites, and integrated platforms, and I create solutions based on <b>artificial intelligence</b> to meet business needs efficiently.",
      ctaWork: "See my work <span class=\"arr\">→</span>",
      ctaContact: "Contact me",
      statFields: "Fields of work",
      statDegrees: "University degrees",
      statYear: "Year in accounting systems",
      photoAlt: "Muhammad Mustafa Ajaj",
      scrollAria: "Scroll down",
      secServices: "What I offer",
      secServicesP: "Three areas I work in, from the app through to launch.",
      svc1t: "Flutter apps",
      svc1p: "Multiplatform phone apps with high performance and a smooth experience, from planning through launch.",
      svc1a: "Multiplatform mobile",
      svc1b: "Fast, clear interfaces",
      svc2t: "Artificial intelligence",
      svc2p: "Software and websites powered by artificial intelligence, and custom technical solutions for the business.",
      svc2a: "Custom business solutions",
      svc2b: "Smart sites and platforms",
      svc3t: "Platforms and systems",
      svc3p: "Managing digital projects from planning to launch, with practical experience in accounting software and business requirements.",
      svc3a: "Integrated digital platforms",
      svc3b: "One year with accounting software",
      secWork: "Work",
      secWorkP: "What I build in practice, by type of work.",
      fAll: "All",
      fApp: "Apps",
      fAi: "AI",
      fSys: "Systems",
      w1c: "Apps",
      w1t: "Multiplatform Flutter apps",
      w1p: "Designing and developing phone apps from the idea to a smooth user experience.",
      w2c: "Artificial intelligence",
      w2t: "AI-powered websites and solutions",
      w2p: "Building software and websites that deliver custom technical solutions for the business.",
      w3c: "Systems",
      w3t: "Digital platforms and business software",
      w3p: "Managing technical delivery and output quality, with a practical background in accounting systems.",
      secExp: "Experience",
      secExpP: "The career path, briefly.",
      exp1date: "Current",
      exp1badge: "Primary field",
      exp1t: "Flutter App Developer and Software Engineer",
      exp1org: "Digital projects and platforms",
      exp1a: "Designing and developing multiplatform smartphone apps with Flutter, with high performance and a smooth user experience.",
      exp1b: "Developing software and websites, and building integrated digital platforms from planning through launch.",
      exp1c: "Creating AI-powered software and websites, and delivering custom technical solutions.",
      exp1d: "Managing digital projects, overseeing delivery, and ensuring the quality of the software output.",
      exp2date: "One year",
      exp2t: "Working on accounting software",
      exp2org: "Financial and administrative systems",
      exp2a: "Managing and organizing daily financial operations and data with accounting systems and software, accurately and efficiently.",
      exp2b: "Understanding accounting and administrative requirements, in order to design software solutions that serve business.",
      secSkills: "Skills",
      secSkillsP: "What I use to build apps and platforms.",
      sk1: "App and web development",
      sk1a: "Mobile apps",
      sk1b: "Websites",
      sk1c: "Digital platforms",
      sk2: "AI and solutions",
      sk2a: "AI solutions",
      sk2b: "Smart software and websites",
      sk2c: "Integrated technical solutions",
      sk3: "Management and systems",
      sk3a: "Digital project management",
      sk3b: "Accounting software",
      sk3c: "Software output quality",
      edu: "Education",
      edu1t: "Master's in Computer Science",
      edu1s: "Syrian Virtual University · Current student",
      edu2t: "Bachelor's in Informatics Engineering",
      edu2s: "Al-Sham Private University · 2026",
      langs: "Languages",
      langAr: "Arabic",
      langArL: "Native",
      langEn: "English",
      langEnL: "Good · technical and professional use",
      method: "How I work",
      methodP: "From planning through launch, overseeing delivery and the quality of the software output.",
      secContact: "Let's work together",
      secContactP: "Write your message and send it on WhatsApp or by email in one tap.",
      about: "Regarding",
      topicApp: "Mobile app",
      topicWeb: "Website or platform",
      topicJob: "Job opportunity",
      topicAsk: "Inquiry",
      nameLbl: "Your name",
      namePh: "e.g. Ahmad",
      textLbl: "Your message",
      textPh: "Briefly describe what you need…",
      err: "Write your message first.",
      sendWa: "Send via WhatsApp",
      sendMail: "Send by email",
      cvTitle: "Curriculum vitae",
      cvP: "Save the page as a PDF from the print dialog, or download the CV file.",
      printCv: "Print / PDF",
      download: "Download PDF",
      wa: "WhatsApp",
      call: "Call",
      email: "Email",
      waFloat: "Message me",
      waAria: "Message me on WhatsApp",
      footCopy: "© 2026 Muhammad Mustafa Ajaj",
      footNote: "Designed as a map: each section is a layer.",
      sbLayerLbl: "Layer",
      sbCoords: "Coordinates",
      sbScale: "Scale",
      msgAbout: "Subject",
      msgName: "Name",
      langBtn: "عربي",
      langAria: "Switch to Arabic",
      themeDay: "Day mode",
      themeNight: "Night mode",
      shareTitle: "Share this CV",
      shareP: "Copy the link or send it. The English link opens the page in English.",
      shareBtn: "Share",
      copyAr: "Copy Arabic link",
      copyEn: "Copy English link",
      copied: "Link copied",
      emailShort: "Email",
      shareText: "CV of Muhammad Mustafa Ajaj",
      contactBar: "Quick contact"
    }
  };

  const qLang = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("cv-lang"); } catch (e) { /* private mode */ }
  let currentLang = qLang === "en" || (qLang !== "ar" && saved === "en") ? "en" : "ar";
  const text = (key) => dict[currentLang][key];

  function refreshLayer() {
    const active = $("#navLinks a.active");
    const id = active && active.getAttribute("href").slice(1);
    const sec = (id && document.getElementById(id)) || document.querySelector(".hero");
    if (sec) $("#sbLayer").textContent = text(sec.dataset.layer);
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const root = document.documentElement;
    root.lang = currentLang === "en" ? "en" : "ar";
    root.dir = currentLang === "en" ? "ltr" : "rtl";
    const pack = dict[currentLang];
    document.title = pack.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = pack.description;
    $$("[data-i18n]").forEach((el) => {
      const v = pack[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    $$("[data-i18n-html]").forEach((el) => {
      const v = pack[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v;
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const v = pack[el.dataset.i18nPh];
      if (v != null) el.placeholder = v;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const v = pack[el.dataset.i18nAria];
      if (v != null) el.setAttribute("aria-label", v);
    });
    $$("[data-i18n-alt]").forEach((el) => {
      const v = pack[el.dataset.i18nAlt];
      if (v != null) el.alt = v;
    });
    const langBtn = $("#langBtn");
    langBtn.textContent = pack.langBtn;
    langBtn.setAttribute("aria-label", pack.langAria);
    langBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    refreshLayer();
    updateThemeBtn();
    try { localStorage.setItem("cv-lang", currentLang); } catch (e) { /* ignore */ }
    const url = new URL(location.href);
    if (currentLang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }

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
      sbLayer.textContent = text(e.target.dataset.layer);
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

  let topicKey = "app";
  $("#topics").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("#topics button").forEach((b) => b.classList.toggle("active", b === btn));
    topicKey = btn.dataset.k;
  });

  $("#msgForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const via = e.submitter?.dataset.via || "wa";
    const name = $("#mName").value.trim();
    const msg = $("#mText").value.trim();
    const err = $("#mErr");
    if (!msg) {
      err.hidden = false;
      $("#mText").focus();
      return;
    }
    err.hidden = true;
    const topics = { app: "topicApp", web: "topicWeb", job: "topicJob", ask: "topicAsk" };
    const topic = text(topics[topicKey]);
    const body = `${text("msgAbout")}: ${topic}\n${name ? text("msgName") + ": " + name + "\n" : ""}${msg}`;
    if (via === "mail") {
      location.href = "mailto:hamodeajaj1002@gmail.com?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(body);
    } else {
      window.open("https://wa.me/963997836973?text=" + encodeURIComponent(body), "_blank", "noopener");
    }
  });

  const print = () => window.print();
  $("#printCv")?.addEventListener("click", print);
  $("#printTop")?.addEventListener("click", print);

  let theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  function updateThemeBtn() {
    const btn = $("#themeBtn");
    if (!btn) return;
    btn.setAttribute("aria-label", theme === "dark" ? text("themeDay") : text("themeNight"));
    btn.setAttribute("aria-pressed", String(theme === "light"));
  }
  function applyTheme(next) {
    theme = next === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f4f7fb" : "#0a1220";
    updateThemeBtn();
    try { localStorage.setItem("cv-theme", theme); } catch (e) { /* ignore */ }
  }

  $("#langBtn").addEventListener("click", () => applyLang(currentLang === "en" ? "ar" : "en"));
  $("#themeBtn").addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
  applyLang(currentLang);
  applyTheme(theme);

  const site = "https://ajaj-cv.onrender.com/";
  const pageUrl = (lang) => lang === "en" ? site + "?lang=en" : site;
  $("#enUrl").textContent = pageUrl("en");

  const toast = $("#toast");
  let toastTimer = 0;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  };
  const copyLink = async (lang) => {
    const value = pageUrl(lang);
    try {
      await navigator.clipboard.writeText(value);
    } catch (e) {
      const box = document.createElement("textarea");
      box.value = value;
      document.body.appendChild(box);
      box.select();
      document.execCommand("copy");
      box.remove();
    }
    showToast(text("copied"));
  };
  $("#copyAr").addEventListener("click", () => copyLink("ar"));
  $("#copyEn").addEventListener("click", () => copyLink("en"));
  $("#shareBtn").addEventListener("click", async () => {
    const url = pageUrl(currentLang);
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: text("shareText"), url });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    copyLink(currentLang);
  });
})();
