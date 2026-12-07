/* ==========================================================================
   DIGITAL SPIRIT — Protótipo · motion & interações
   Dependências: GSAP 3 + ScrollTrigger, Lenis (CDN)
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const page = html.dataset.page || "";
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Símbolo da marca ---------- */
  const SPARK_D = "M98.65,163.87C96.49,107.13-4.13,10.85,5.58.37c6.92-7.47,102.39,100.86,204.91,97.03,67.5-2.52,173.63-74.46,183.17-68.38,9.56,6.07-103.48,122.36-100,213.64,3.13,82.28,98.33,182.45,89.32,185.36-18.36,5.95-140.19-133.51-254.33-129.16-55.03,2.1-122.97,33.27-128.45,25.17C-5.27,315.93,101.91,249.44,98.65,163.87Z";
  const SPARK = `<svg viewBox="0 0 394.24 428.21" aria-hidden="true"><path d="${SPARK_D}"/></svg>`;
  const LOGO_LT = "M192.34,23.33l-4.86-12.1-4.86,12.1H192.34ZM35.72,30.02q4.86,0,7.8-2.750t2.95-7.61-2.95-7.62-7.8-2.75h-6.75v20.73H35.72ZM195.47,31.21h-15.98l-2.97,7.35h-10.91L182.29.76h10.53l16.74,37.8h-11.12L195.47,31.21ZM18.28.76h17.87q6.21,0,11.02,2.32,4.8,2.32,7.450,6.59,2.65,4.26,2.65,9.99,0,5.720-2.65,9.99-2.65,4.26-7.45,6.58-4.81,2.33-11.02,2.33h-17.87V.76ZM146.6,9.23h-11.61V.76h33.86v8.47h-11.56v29.33h-10.69V9.23ZM211.78.76h10.69v29.32h18.04v8.48h-28.730V.76ZM62.07.76h10.69v37.8h-10.69V.76ZM120.34.76h10.69v37.8h-10.69V.76ZM104.89,18.85h9.45v15.66q-3.24,2.32-7.45,3.56-4.21,1.24-8.42,1.24-5.94,0-10.69-2.51-4.76-2.51-7.46-6.99-2.7-4.48-2.7-10.15,0-5.67,2.7-10.16,2.7-4.48,7.51-6.99Q92.64,0,98.68,0q5.3,0,9.51,1.78,4.21,1.78,7.02,5.13l-6.81,6.16q-3.830-4.21-9.18-4.21-4.86,0-7.83,2.94-2.97,2.94-2.97,7.86,0,3.13,1.35,5.58,1.35,2.46,3.78,3.84,2.43,1.38,5.57,1.38,3.07,0,5.77-1.25V18.85ZM175.8,61.02q0-2.65-1.68-4.11-1.67-1.46-4.97-1.46h-5.94v11.07h5.94q3.3,0,4.97-1.43Q175.8,63.66,175.8,61.02ZM112.67,66.52q3.29,0,4.97-1.43,1.67-1.43,1.67-4.07,0-2.65-1.67-4.11-1.68-1.46-4.97-1.46h-5.94v11.07H112.67ZM169.05,74.79h-5.84v10.04h-10.69v-37.8h17.28q5.13,0,8.91,1.7,3.78,1.7,5.83,4.86,2.06,3.16,2.06,7.43,0,4.1-1.92,7.15-1.92,3.05-5.48,4.78l8.15,11.880h-11.45L169.05,74.79ZM113.32,47.03q5.13,0,8.91,1.7,3.78,1.7,5.83,4.86,2.05,3.16,2.05,7.43,0,4.26-2.05,7.39-2.05,3.14-5.83,4.84-3.78,1.7-8.91,1.7h-6.59v9.88h-10.69v-37.8H113.32ZM218.47,55.51h-11.61v-8.48h33.86v8.48h-11.55v29.32h-10.7V55.51ZM191.94,47.03h10.69v37.8h-10.69V47.03ZM134.76,47.03h10.69v37.8h-10.69V47.03ZM74.92,85.59q-4.59,0-8.91-1.14-4.32-1.13-7.02-3.02l3.51-7.89q2.54,1.68,5.89,2.7,3.35,1.03,6.59,1.03,6.15,0,6.15-3.08,0-1.62-1.75-2.4-1.76-.78-5.64-1.65-4.27-.92-7.13-1.97-2.86-1.05-4.92-3.37-2.05-2.33-2.05-6.27,0-3.45,1.89-6.24,1.89-2.78,5.65-4.4,3.75-1.62,9.2-1.62,3.73,0,7.35.84,3.61.84,6.37,2.46l-3.3,7.94q-5.4-2.92-10.47-2.92-3.19,0-4.65.94-1.45.95-1.45,2.46,0,1.51,1.72,2.27,1.73.76,5.57,1.57,4.32.91,7.15,1.97,2.84,1.05,4.92,3.34,2.07,2.3,2.07,6.24,0,3.4-1.89,6.16-1.89,2.75-5.67,4.4Q80.32,85.59,74.92,85.59Z";
  const LOGO_SP = "M14.5,62.64c-.32-8.34-15.11-22.49-13.68-24.030,1.02-1.1,15.05,14.82,30.12,14.26,9.92-.37,25.51-10.94,26.92-10.05,1.4.89-15.21,17.98-14.7,31.4.46,12.09,14.45,26.81,13.13,27.24-2.7.88-20.61-19.62-37.38-18.98-8.09.31-18.08,4.89-18.88,3.7C-.77,84.99,14.98,75.22,14.5,62.64Z";
  const LOGO = `<svg viewBox="0 0 240.72 101.49" aria-hidden="true"><path class="lt" d="${LOGO_LT}"/><path class="sp" d="${LOGO_SP}"/></svg>`;
  const ARROW = `<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 8h12M9 3l5 5-5 5"/></svg>`;
  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.55.45-1 1-1z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1 1"/><path d="M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1-1"/></svg>',
  };
  const SOCIAL = [
    ["instagram", "Instagram", "https://www.instagram.com/digitalspirit_pt/"],
    ["linkedin", "LinkedIn", "https://www.linkedin.com/company/digital-spirit-pt/"],
    ["facebook", "Facebook", "https://www.facebook.com/DigitalSpiritPT/"],
  ];
  const socials = (cls = "") => `<div class="socials ${cls}">${SOCIAL.map(([k, l, h]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${l}">${ICONS[k]}</a>`).join("")}</div>`;
  window.DS = { SPARK, SPARK_D, ARROW, ICONS };

  /* ---------- Chrome partilhado (header, menu, footer, cursor, transição) ---------- */
  const NAV = [
    ["sobre", "Sobre nós", "sobre.html"],
    ["servicos", "Serviços", "servicos.html"],
    ["trabalhos", "Trabalhos", "trabalhos.html"],
    ["clientes", "Clientes", "clientes.html"],
    ["blog", "Blog", "blog.html"],
    ["contactos", "Contactos", "contactos.html"],
  ];
  const activeKey = page === "case" ? "trabalhos" : page;

  function injectChrome() {
    const header = document.createElement("header");
    header.className = "header";
    header.innerHTML = `
      <a href="index.html" class="header__logo" aria-label="Digital Spirit — início">${LOGO}</a>
      <nav class="nav" aria-label="Principal">
        ${NAV.map(([k, l, h]) => `<a href="${h}" class="${k === activeKey ? "is-active" : ""}">${l}</a>`).join("")}
      </nav>
      <div class="header__right">
        ${socials("header__social")}
        <a href="contactos.html" class="btn" data-magnetic>
          <span class="btn__txt"><span>Iniciar projeto</span><span>Iniciar projeto</span></span>${SPARK.replace("<svg", '<svg class="spark-ico"')}
        </a>
        <button class="burger" aria-label="Abrir menu"><span></span><span></span></button>
      </div>`;
    document.body.prepend(header);

    const menu = document.createElement("div");
    menu.className = "menu";
    menu.innerHTML = `
      <ul class="menu__links">
        ${NAV.map(([k, l, h], i) => `<li><a href="${h}">${l}<small>0${i + 1}</small></a></li>`).join("")}
      </ul>
      <div class="menu__foot"><div>ola@digitalspirit.pt<br>Av. Menéres, 640 — Sala 112, Matosinhos</div>${socials("socials--dark")}</div>
      <div class="menu__spark">${SPARK.replace("<svg", '<svg fill="currentColor"')}</div>`;
    header.after(menu);

    const footer = $("[data-footer]");
    if (footer) {
      footer.outerHTML = `
      <footer class="footer" data-theme="dark">
        <div class="footer__top">
          <div class="footer__news">
            <h4>Ideias sobre e-commerce, dados e crescimento. Uma vez por mês.</h4>
            <form class="footer__form" data-newsletter>
              <input type="email" placeholder="O seu email" required aria-label="Email">
              <button type="submit">Subscrever ${ARROW}</button>
            </form>
          </div>
          <div class="footer__col">
            <h5>Navegação</h5>
            ${NAV.map(([, l, h]) => `<a href="${h}">${l}</a>`).join("")}
          </div>
          <div class="footer__col">
            <h5>Estúdio</h5>
            <p>Av. Menéres, 640<br>Sala 112<br>4450-102 Matosinhos</p>
            <p>Seg — Sex<br>9h30 — 18h30</p>
          </div>
          <div class="footer__col">
            <h5>Contacto</h5>
            <a href="mailto:ola@digitalspirit.pt">ola@digitalspirit.pt</a>
            ${socials("socials--dark")}
          </div>
        </div>
        <div class="footer__brand" data-footer-logo>${LOGO}</div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Digital Spirit. Todos os direitos reservados.</span>
          <a href="#">Política de Privacidade e Cookies</a>
          <button class="to-top" data-top>Voltar ao topo ↑</button>
        </div>
      </footer>`;
    }

    const cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.innerHTML = `<div class="cursor__dot"></div><div class="cursor__spark">${SPARK}<span class="cursor__label">Ver</span></div>`;
    document.body.append(cursor);

    const pt = document.createElement("div");
    pt.className = "pt";
    pt.innerHTML = `<div class="pt__spark">${SPARK}</div>`;
    document.body.append(pt);

    if (html.classList.contains("show-preloader")) {
      const pre = document.createElement("div");
      pre.className = "preloader";
      pre.innerHTML = `
        <div class="preloader__words"><span>Estratégia</span><span>E-commerce</span><span>Dados</span></div>
        <div class="preloader__spark">${SPARK}</div>
        <div class="preloader__count"><span data-pc>0</span></div>
        <div class="preloader__meta">Digital Spirit®<br>Agência digital — Matosinhos, PT</div>`;
      document.body.append(pre);
    }

    // redes sociais: <div data-socials></div> · ícones soltos: <i data-icon="linkedin"></i>
    $$("[data-socials]").forEach((el) => (el.outerHTML = socials(el.className)));
    $$("[data-icon]").forEach((el) => (el.outerHTML = ICONS[el.dataset.icon] || ""));
    // ícones spark inline: <i data-spark></i>
    $$("[data-spark]").forEach((el) => (el.outerHTML = SPARK.replace("<svg", `<svg class="spark-ico ${el.className || ""}"`)));
  }

  injectChrome();

  /* ---------- Fallback sem GSAP ---------- */
  if (!window.gsap) {
    html.classList.remove("js", "is-entering", "show-preloader");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  window.DS.lenis = lenis;
  const scrollTo = (t) => (lenis ? lenis.scrollTo(t, { duration: 1.6 }) : window.scrollTo({ top: typeof t === "number" ? t : t.offsetTop, behavior: "smooth" }));

  /* ---------- Relógio (Lisboa) ---------- */
  const clocks = $$("[data-clock]");
  const tick = () => {
    const t = new Intl.DateTimeFormat("pt-PT", { timeZone: "Europe/Lisbon", hour: "2-digit", minute: "2-digit" }).format(new Date());
    clocks.forEach((c) => (c.textContent = t));
  };
  tick();
  setInterval(tick, 10000);

  /* ---------- Header: esconder ao descer, tema por secção ---------- */
  const header = $(".header");
  let lastY = 0;
  const darkSections = () => $$('[data-theme="dark"], .dark');
  function onScroll() {
    const y = window.scrollY;
    if (!html.classList.contains("menu-open")) header.classList.toggle("is-hidden", y > 200 && y > lastY + 2);
    if (y < lastY - 2) header.classList.remove("is-hidden");
    lastY = y;
    document.body.classList.toggle("header-visible", !header.classList.contains("is-hidden"));
    const mid = 40;
    const dark = darkSections().some((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= mid && r.bottom >= mid;
    });
    header.classList.toggle("is-dark", dark);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $(".burger").addEventListener("click", () => {
    html.classList.toggle("menu-open");
    html.classList.contains("menu-open") ? lenis?.stop() : lenis?.start();
  });

  /* ---------- Split de texto ---------- */
  function splitWords(el, masked = true) {
    if (el._words) return el._words;
    const words = [];
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) return frag.appendChild(document.createTextNode(" "));
            const w = document.createElement("span");
            w.className = masked ? "split-word" : "fill-word";
            w.textContent = p;
            if (masked) {
              const m = document.createElement("span");
              m.className = "split-mask";
              m.appendChild(w);
              frag.appendChild(m);
            } else frag.appendChild(w);
            words.push(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          if (n.matches("[data-glyph]")) return; // símbolo animado à parte (não pode ser cortado)
          if (n.matches(".row, em, strong, .t-red, .t-muted, .t-light, a")) wrap(n);
          else if (masked) {
            const m = document.createElement("span");
            m.className = "split-mask";
            n.replaceWith(m);
            m.appendChild(n);
            n.classList.add("split-word");
            words.push(n);
          } else {
            n.classList.add("fill-word");
            words.push(n);
          }
        }
      });
    };
    wrap(el);
    el._words = words;
    return words;
  }
  // estilo das máscaras
  const st = document.createElement("style");
  st.textContent = `.split-mask{display:inline-block;overflow:hidden;vertical-align:top;text-indent:0;padding:.12em .02em .14em;margin:-.12em -.02em -.14em}`;
  document.head.append(st);

  function revealSplit(el, delay = 0) {
    const w = splitWords(el);
    gsap.set(w, { yPercent: 115, rotate: 4 });
    el.style.visibility = "visible";
    return gsap.fromTo(w, { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.045, delay, ease: "expo.out" });
  }

  function initReveals(scope = document) {
    $$("[data-split]", scope).forEach((el) => {
      if (el.closest(".hero") || el.closest(".quote")) return;
      const w = splitWords(el);
      gsap.set(w, { yPercent: 115, rotate: 4 });
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(w, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.04, ease: "expo.out" }) });
    });

    $$("[data-fill]", scope).forEach((el) => {
      const w = splitWords(el, false);
      gsap.to(w, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: 0.6 } });
    });

    ScrollTrigger.batch($$("[data-reveal]", scope), {
      start: "top 90%",
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.3, stagger: 0.08 }),
    });

    $$("[data-img]", scope).forEach((el) => {
      const img = $("img", el);
      gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
      if (img) gsap.set(img, { scale: 1.35 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: () => {
          gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
          if (img) gsap.to(img, { scale: 1, duration: 2, ease: "expo.out", delay: 0.1 });
        },
      });
    });

    $$("[data-parallax]", scope).forEach((el) => {
      const img = $("img", el);
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    $$("[data-speed]", scope).forEach((el) => {
      const s = parseFloat(el.dataset.speed);
      gsap.to(el, { y: () => s * window.innerHeight * -0.3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    });

    $$("[data-spin]", scope).forEach((el) => {
      gsap.to(el, { rotate: parseFloat(el.dataset.spin) || 360, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
    });

    $$("[data-count]", scope).forEach((el) => {
      const end = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.dec || "0", 10);
      const pre = el.dataset.pre || "";
      const o = { v: 0 };
      const fmt = (v) => pre + v.toLocaleString("pt-PT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      const target = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : el.insertBefore(document.createTextNode(""), el.firstChild);
      target.textContent = fmt(0);
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: end, duration: 2.2, ease: "expo.out", onUpdate: () => (target.textContent = fmt(o.v)) }) });
    });
  }

  /* ---------- Cursor ---------- */
  function initCursor() {
    if (!fine) return;
    document.body.classList.add("has-cursor");
    const c = $(".cursor");
    const label = $(".cursor__label", c);
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const xTo = gsap.quickTo(c, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(c, "y", { duration: 0.5, ease: "power3" });
    window.addEventListener("mousemove", (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      xTo(pos.x);
      yTo(pos.y);
    });
    document.addEventListener("mouseover", (e) => {
      const v = e.target.closest("[data-cursor]");
      const l = e.target.closest("a, button, label, input, textarea, [data-hover]");
      c.classList.toggle("is-view", !!v);
      if (v) label.textContent = v.dataset.cursor || "Ver";
      c.classList.toggle("is-link", !v && !!l);
    });
    document.addEventListener("mouseleave", () => c.classList.add("is-hidden"));
    document.addEventListener("mouseenter", () => c.classList.remove("is-hidden"));
  }

  /* ---------- Magnético ---------- */
  function initMagnetic() {
    if (!fine) return;
    $$("[data-magnetic]").forEach((el) => {
      const s = parseFloat(el.dataset.magnetic) || 0.3;
      const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * s);
        yTo((e.clientY - r.top - r.height / 2) * s);
      });
      el.addEventListener("mouseleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  /* ---------- Imagem que segue o rato em listas ---------- */
  function initHoverList() {
    if (!fine) return;
    $$("[data-hover-list]").forEach((list) => {
      const box = document.createElement("div");
      box.className = "hover-img";
      const rows = $$("[data-img-src]", list);
      const imgs = rows.map((r) => {
        const i = new Image();
        i.src = r.dataset.imgSrc;
        i.alt = "";
        box.append(i);
        return i;
      });
      document.body.append(box);
      const xTo = gsap.quickTo(box, "x", { duration: 0.7, ease: "power3" });
      const yTo = gsap.quickTo(box, "y", { duration: 0.7, ease: "power3" });
      let lastX = 0;
      const rTo = gsap.quickTo(box, "rotate", { duration: 0.8, ease: "power3" });
      list.addEventListener("mousemove", (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      });
      rows.forEach((r, i) =>
        r.addEventListener("mouseenter", () => {
          imgs.forEach((im, j) => im.classList.toggle("is-on", i === j));
        })
      );
      list.addEventListener("mouseenter", (e) => {
        gsap.set(box, { x: e.clientX, y: e.clientY });
        gsap.to(box, { opacity: 1, scale: 1, duration: 0.6 });
      });
      list.addEventListener("mouseleave", () => gsap.to(box, { opacity: 0, scale: 0.6, duration: 0.5 }));
    });
  }

  /* ---------- Marquee com direção ligada ao scroll ---------- */
  function initMarquee() {
    $$("[data-marquee]").forEach((m) => {
      const track = $(".marquee__track", m);
      track.innerHTML += track.innerHTML;
      let x = 0;
      let dir = m.dataset.marquee === "right" ? 1 : -1;
      let boost = 0;
      lenis?.on("scroll", (e) => {
        if (e.direction) dir = (m.dataset.marquee === "right" ? -1 : 1) * e.direction * -1;
        boost = Math.min(Math.abs(e.velocity) * 0.06, 2.4);
      });
      gsap.ticker.add(() => {
        const w = track.scrollWidth / 2;
        x += dir * (0.6 + boost);
        boost *= 0.94;
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
      $$(".spark-ico", m).forEach((s) => gsap.to(s, { rotate: 360, repeat: -1, duration: 6, ease: "none" }));
    });
  }

  /* ---------- Máscara spark que expande (showreel / capa do case) ---------- */
  function initSparkMask() {
    $$("[data-spark-expand]").forEach((sec) => {
      const mask = $("[data-mask]", sec);
      const full = $("[data-full]", sec);
      const img = $("img", mask);
      const left = $("[data-w-left]", sec);
      const right = $("[data-w-right]", sec);
      const cap = $("[data-cap]", sec);
      const startS = () => Math.min(innerWidth, innerHeight) * (parseFloat(sec.dataset.start) || 0.28);
      const endS = () => Math.max(innerWidth, innerHeight) * 7.5;
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true } });
      tl.fromTo(mask, { "--s": () => startS() + "px", rotate: 0 }, { "--s": () => endS() + "px", ease: "power2.in", duration: 1 }, 0);
      if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, ease: "none", duration: 1 }, 0);
      if (left) tl.to(left, { xPercent: -140, ease: "power2.in", duration: 0.7 }, 0);
      if (right) tl.to(right, { xPercent: 140, ease: "power2.in", duration: 0.7 }, 0);
      if (full) tl.to(full, { opacity: 1, duration: 0.12, ease: "none" }, 0.82);
      if (cap) tl.to(cap, { opacity: 1, y: 0, duration: 0.15, ease: "none" }, 0.86);
    });
  }

  /* ---------- Campo de sparks (canvas) ---------- */
  function initSparkField() {
    $$("[data-spark-field]").forEach((wrap) => {
      const cv = document.createElement("canvas");
      wrap.prepend(cv);
      const ctx = cv.getContext("2d");
      const path = new Path2D(SPARK_D);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      let W, H, pts = [];
      const gap = parseFloat(wrap.dataset.sparkField) || 52;
      const base = wrap.dataset.base || "rgba(243,241,237,0.16)";
      const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, inside: false };
      let running = false;
      let t0 = 0;
      const build = () => {
        const r = wrap.getBoundingClientRect();
        W = r.width;
        H = r.height;
        cv.width = W * dpr;
        cv.height = H * dpr;
        pts = [];
        for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) pts.push({ x, y, a: 0, s: 1 });
      };
      build();
      new ResizeObserver(build).observe(wrap);
      wrap.addEventListener("mousemove", (e) => {
        const r = wrap.getBoundingClientRect();
        mouse.tx = e.clientX - r.left;
        mouse.ty = e.clientY - r.top;
        mouse.inside = true;
      });
      wrap.addEventListener("mouseleave", () => (mouse.inside = false));
      const draw = (t) => {
        if (!running) return;
        if (!mouse.inside) {
          const k = t * 0.00025;
          mouse.tx = W * (0.5 + 0.32 * Math.sin(k * 1.3));
          mouse.ty = H * (0.5 + 0.3 * Math.cos(k * 1.7));
        }
        if (mouse.x < -999) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const R = Math.max(W, H) * 0.28;
        for (const p of pts) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - d / R);
          p.a = Math.atan2(dy, dx) + Math.PI / 4;
          const size = 7 + near * near * 22;
          const s = size / 428;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.a);
          ctx.scale(s, s);
          ctx.translate(-197, -214);
          ctx.fillStyle = near > 0.55 ? "#ff0000" : base;
          ctx.globalAlpha = near > 0.55 ? 1 : 0.6 + near * 0.8;
          ctx.fill(path);
          ctx.restore();
        }
        requestAnimationFrame(draw);
      };
      new IntersectionObserver(([e]) => {
        const was = running;
        running = e.isIntersecting;
        if (running && !was) requestAnimationFrame(draw);
      }).observe(wrap);
    });
  }

  /* ---------- Scroll horizontal fixo ---------- */
  function initHScroll() {
    $$("[data-hscroll]").forEach((sec) => {
      const track = $(".hscroll__track", sec);
      const bar = $(".hscroll__progress i", sec);
      if (innerWidth < 900) {
        sec.style.height = "auto";
        $(".hscroll__sticky", sec).style.position = "relative";
        $(".hscroll__sticky", sec).style.height = "auto";
        $(".hscroll__sticky", sec).style.padding = "96px 0";
        track.style.overflowX = "auto";
        track.style.width = "100%";
        return;
      }
      const dist = () => track.scrollWidth - innerWidth;
      const setH = () => (sec.style.height = dist() + innerHeight + "px");
      setH();
      ScrollTrigger.addEventListener("refreshInit", setH);
      gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } });
      if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true } });
    });
  }

  /* ---------- Testemunhos ---------- */
  function initQuotes() {
    $$("[data-quotes]").forEach((q) => {
      const items = $$(".quote", q);
      const count = $(".quotes__count", q);
      let i = 0;
      const show = (n, dir = 1) => {
        const prev = items[i];
        i = (n + items.length) % items.length;
        const cur = items[i];
        if (prev !== cur) {
          gsap.to(splitWords($("blockquote", prev)), { yPercent: -115 * dir, duration: 0.6, stagger: 0.01, ease: "expo.in", onComplete: () => prev.classList.remove("is-on") });
          gsap.to($(".quote__who", prev), { opacity: 0, duration: 0.4 });
        }
        cur.classList.add("is-on");
        gsap.fromTo(splitWords($("blockquote", cur)), { yPercent: 115 * dir }, { yPercent: 0, duration: 1.2, stagger: 0.02, delay: prev !== cur ? 0.55 : 0 });
        gsap.fromTo($(".quote__who", cur), { opacity: 0, y: 20 }, { opacity: 1, y: 0, delay: 0.9 });
        if (count) count.textContent = String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
      };
      items.forEach((it) => splitWords($("blockquote", it)));
      ScrollTrigger.create({ trigger: q, start: "top 75%", once: true, onEnter: () => show(0) });
      $("[data-next]", q)?.addEventListener("click", () => show(i + 1, 1));
      $("[data-prev]", q)?.addEventListener("click", () => show(i - 1, -1));
    });
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    $$(".faq__item").forEach((it) => {
      const a = $(".faq__a", it);
      $(".faq__q", it).addEventListener("click", () => {
        const open = !it.classList.contains("is-open");
        $$(".faq__item.is-open").forEach((o) => {
          if (o !== it) {
            o.classList.remove("is-open");
            gsap.to($(".faq__a", o), { height: 0, duration: 0.7, ease: "expo.inOut" });
          }
        });
        it.classList.toggle("is-open", open);
        gsap.to(a, { height: open ? "auto" : 0, duration: 0.8, ease: "expo.inOut", onComplete: () => ScrollTrigger.refresh() });
      });
    });
  }

  /* ---------- Filtros + vista (Trabalhos) ---------- */
  function initArchive() {
    const root = $("[data-archive]");
    if (!root) return;
    const cards = $$("[data-cats]", root);
    const chips = $$("[data-filter]");
    const count = $("[data-archive-count]");
    // contadores por categoria
    chips.forEach((c) => {
      const f = c.dataset.filter;
      const n = f === "all" ? cards.filter((x) => x.closest(".archive-grid")).length : cards.filter((x) => x.closest(".archive-grid") && x.dataset.cats.includes(f)).length;
      c.insertAdjacentHTML("beforeend", `<sup>${String(n).padStart(2, "0")}</sup>`);
    });
    chips.forEach((c) =>
      c.addEventListener("click", () => {
        chips.forEach((x) => x.classList.toggle("is-active", x === c));
        const f = c.dataset.filter;
        const vis = $$(".archive-grid .work-card:not(.is-out), .archive-list .arow:not(.is-out)", root);
        gsap.to(vis, {
          opacity: 0, y: 30, duration: 0.4, stagger: 0.02, ease: "power2.in",
          onComplete: () => {
            cards.forEach((x) => x.classList.toggle("is-out", f !== "all" && !x.dataset.cats.includes(f)));
            const now = $$(".archive-grid .work-card:not(.is-out), .archive-list .arow:not(.is-out)", root);
            ScrollTrigger.refresh();
            gsap.fromTo(now, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, stagger: 0.05 });
            if (count) count.textContent = $$(".archive-grid .work-card:not(.is-out)", root).length;
          },
        });
      })
    );
    $$("[data-view]").forEach((b) =>
      b.addEventListener("click", () => {
        $$("[data-view]").forEach((x) => x.classList.toggle("is-active", x === b));
        root.classList.toggle("is-list", b.dataset.view === "list");
        ScrollTrigger.refresh();
        gsap.fromTo($$(root.classList.contains("is-list") ? ".arow:not(.is-out)" : ".work-card:not(.is-out)", root), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.9 });
      })
    );
  }

  /* ---------- Índice do case (secção ativa) ---------- */
  function initCaseIndex() {
    const links = $$(".case-index a");
    links.forEach((a) => {
      const t = $(a.getAttribute("href"));
      if (!t) return;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        scrollTo(t);
      });
      ScrollTrigger.create({ trigger: t, start: "top 50%", end: "bottom 50%", onToggle: (s) => s.isActive && links.forEach((l) => l.classList.toggle("is-active", l === a)) });
    });
  }

  /* ---------- Cartões empilhados (Serviços) ---------- */
  function initStack() {
    if (innerWidth < 900) return;
    const cards = $$(".svc-card");
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(c, { scale: 0.93, yPercent: -2, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true } });
    });
  }

  /* ---------- Faixa horizontal ligada ao scroll ---------- */
  function initStrip() {
    $$("[data-strip]").forEach((s) => {
      gsap.fromTo(s, { x: () => innerWidth * 0.1 }, { x: () => -(s.scrollWidth - innerWidth * 0.9), ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } });
    });
  }

  /* ---------- Logo do footer: o spark gira com o scroll ---------- */
  function initFooterLogo() {
    const f = $("[data-footer-logo]");
    if (!f) return;
    const sp = $(".sp", f);
    const lt = $(".lt", f);
    gsap.fromTo(sp, { rotate: -180, scale: 0.4 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom bottom", scrub: 1 } });
    gsap.fromTo(lt, { yPercent: 30, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom bottom", scrub: 1 } });
  }

  /* ---------- Formulários (protótipo) ---------- */
  function initForms() {
    $$("[data-newsletter]").forEach((f) =>
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        $("button", f).innerHTML = "Obrigado ✓";
        f.reset();
      })
    );
    const cf = $("[data-contact-form]");
    if (cf)
      cf.addEventListener("submit", (e) => {
        e.preventDefault();
        gsap.to(cf, { opacity: 0, y: -20, duration: 0.5, onComplete: () => { cf.style.display = "none"; const ok = $(".form-ok"); ok.classList.add("is-on"); gsap.from(ok, { opacity: 0, y: 30 }); ScrollTrigger.refresh(); } });
      });
    $$("[data-top]").forEach((b) => b.addEventListener("click", () => scrollTo(0)));
  }

  /* ---------- Hero: glifo spark com slideshow ---------- */
  function initGlyph() {
    $$("[data-glyph]").forEach((g) => {
      const imgs = $$("img", g);
      let i = 0;
      imgs[0]?.classList.add("is-on");
      setInterval(() => {
        imgs[i].classList.remove("is-on");
        i = (i + 1) % imgs.length;
        imgs[i].classList.add("is-on");
      }, 900);
    });
  }

  /* ---------- Entrada de página ---------- */
  function heroIn() {
    const hero = $("[data-hero]");
    if (!hero) return;
    const title = $("[data-split]", hero);
    if (title) revealSplit(title, 0.05);
    gsap.fromTo($$("[data-hero-fade]", hero), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.08, delay: 0.5 });
    const gl = $("[data-glyph]", hero);
    if (gl) gsap.fromTo(gl, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 1.8, ease: "expo.out", delay: 0.45 });
    const sp = $("[data-hero-spark]", hero);
    if (sp) gsap.fromTo(sp, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 2, ease: "expo.out", delay: 0.3 });
  }

  function runPreloader() {
    return new Promise((resolve) => {
      const pre = $(".preloader");
      if (!pre) return resolve();
      lenis?.stop();
      const sp = $(".preloader__spark", pre);
      const pc = $("[data-pc]", pre);
      const o = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          pre.remove();
          sessionStorage.setItem("ds-loaded", "1");
          lenis?.start();
        },
      });
      tl.fromTo(sp, { scale: 0, rotate: -270 }, { scale: 1, rotate: 0, duration: 1.6, ease: "expo.out" })
        .to(o, { v: 100, duration: 2.2, ease: "power2.inOut", onUpdate: () => (pc.textContent = Math.round(o.v)) }, 0)
        .to(sp, { rotate: 180, duration: 1.2, ease: "expo.inOut" }, 1.1)
        .to($$(".preloader__words span", pre), { opacity: 0.25, stagger: { each: 0.25, repeat: 1, yoyo: true }, duration: 0.25 }, 0.3)
        .to([$(".preloader__count", pre), $(".preloader__meta", pre), $(".preloader__words", pre)], { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" }, 2.3)
        .to(sp, { scale: 34, rotate: 360, duration: 1.3, ease: "expo.in" }, 2.35)
        .add(() => { html.classList.remove("show-preloader"); resolve(); }, 3.25)
        .to(pre, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 3.3);
    });
  }

  /* ---------- Transições entre páginas ---------- */
  function initTransitions() {
    const pt = $(".pt");
    const ptSpark = $(".pt__spark", pt);
    if (html.classList.contains("is-entering")) {
      sessionStorage.removeItem("ds-pt");
      gsap.set(pt, { clipPath: "inset(0% 0% 0% 0%)" });
      html.classList.remove("is-entering");
      gsap.timeline()
        .to(ptSpark, { rotate: 180, scale: 0, duration: 0.7, ease: "expo.in" })
        .to(pt, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut" }, 0.35);
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href)) return;
      e.preventDefault();
      html.classList.remove("menu-open");
      sessionStorage.setItem("ds-pt", "1");
      gsap.timeline({ onComplete: () => (location.href = href) })
        .set(ptSpark, { scale: 0, rotate: -180 })
        .fromTo(pt, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
        .to(ptSpark, { scale: 1, rotate: 0, duration: 0.8, ease: "expo.out" }, 0.45);
    });
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) gsap.set(pt, { clipPath: "inset(100% 0% 0% 0%)" });
    });
  }

  /* ---------- Progresso de leitura (artigo) ---------- */
  function initReadProgress() {
    const bar = $("[data-progress]");
    const art = $("[data-article]");
    if (!bar || !art) return;
    gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: art, start: "top 30%", end: "bottom bottom", scrub: true } });
  }

  /* ---------- Boot ---------- */
  async function boot() {
    initTransitions();
    initMagnetic();
    initHoverList();
    initMarquee();
    initSparkMask();
    initSparkField();
    initHScroll();
    initQuotes();
    initFaq();
    initArchive();
    initCaseIndex();
    initReadProgress();
    initStack();
    initStrip();
    initFooterLogo();
    initForms();
    initGlyph();
    initReveals();
    await runPreloader();
    heroIn();
    setTimeout(() => ScrollTrigger.refresh(), 400);
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);
  else window.addEventListener("load", boot);
})();
