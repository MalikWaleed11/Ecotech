/* =========================================================
   Mohamed Morshed — language, reveals, active nav
   ========================================================= */
(() => {
  "use strict";

  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  /* ---------- Language (EN / AR with RTL), switched in place ---------- */
  const AR = (window.I18N && window.I18N.ar) || {};
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || store.get("mm-lang") || "en";
  if (lang !== "ar") lang = "en";

  // Keep the English copy from the HTML so the page can switch back without reloading.
  const slots = [
    ["data-i18n", (el) => el.textContent, (el, v) => { el.textContent = v; }],
    ["data-i18n-html", (el) => el.innerHTML, (el, v) => { el.innerHTML = v; }],
    ["data-i18n-aria", (el) => el.getAttribute("aria-label"), (el, v) => el.setAttribute("aria-label", v)],
    ["data-i18n-alt", (el) => el.getAttribute("alt"), (el, v) => el.setAttribute("alt", v)],
    ["data-i18n-content", (el) => el.getAttribute("content"), (el, v) => el.setAttribute("content", v)],
  ].map(([attr, get, set]) => ({ set, items: $$(`[${attr}]`).map((el) => ({ el, key: el.getAttribute(attr), en: get(el) })) }));
  const enTitle = document.title;

  const applyLang = (l) => {
    lang = l;
    html.lang = l;
    html.dir = l === "ar" ? "rtl" : "ltr";
    document.title = l === "ar" && AR["meta.title"] ? AR["meta.title"] : enTitle;
    slots.forEach(({ set, items }) => items.forEach(({ el, key, en }) => {
      const v = l === "ar" && AR[key] != null ? AR[key] : en;
      if (v != null) set(el, v);
    }));
    $$("[data-lang-toggle] [data-i18n='lang.switch']").forEach((el) => el.setAttribute("lang", l === "ar" ? "en" : "ar"));
  };
  if (lang === "ar") applyLang("ar");

  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
    const next = lang === "ar" ? "en" : "ar";
    applyLang(next);
    store.set("mm-lang", next);
    if (params.has("lang")) {
      try {
        const url = new URL(location.href);
        url.searchParams.set("lang", next);
        history.replaceState(null, "", url);
      } catch (e) { /* ignore */ }
    }
  }));

  /* ---------- Scroll reveals + active nav link ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    reveals.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      const i = sibs.indexOf(el);
      if (sibs.length > 1 && i > 0) el.style.setProperty("--d", `${Math.min(i, 5) * 0.08}s`);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));

    const links = $$(".nav-link");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.map((a) => $(a.getAttribute("href"))).filter(Boolean).forEach((s) => spy.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Menu button (tablets and phones) ---------- */
  const header = $("[data-header]");
  const menuBtn = $("[data-menu-toggle]");
  if (header && menuBtn) {
    const isOpen = () => header.classList.contains("is-open");
    const setMenu = (open) => {
      header.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", () => setMenu(!isOpen()));
    $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("click", (e) => { if (isOpen() && !header.contains(e.target)) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setMenu(false); menuBtn.focus(); } });
    const wide = matchMedia("(min-width: 901px)");
    const onWide = () => { if (wide.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide); else if (wide.addListener) wide.addListener(onWide);
  }

  /* ---------- Value chain: the lines draw as you scroll (the words stay still) ---------- */
  const chain = $(".vc");
  if (chain && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let queued = false;
    const draw = () => {
      queued = false;
      const r = chain.getBoundingClientRect(), vh = innerHeight;
      // 0 when the chain's top reaches 90% down the screen, 1 when its bottom reaches 75%
      const p = (vh * 0.9 - r.top) / (r.height + vh * 0.15);
      chain.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    draw();
  }

  /* ---------- Footer year ---------- */
  const year = $("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
