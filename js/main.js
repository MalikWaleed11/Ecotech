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

  /* ---------- Language (EN / AR with RTL) ---------- */
  let lang = new URLSearchParams(location.search).get("lang") || store.get("mm-lang") || "en";
  if (lang !== "ar") lang = "en";
  const dict = (window.I18N && window.I18N[lang]) || {};

  if (lang === "ar") {
    html.lang = "ar";
    html.dir = "rtl";
    if (dict["meta.title"]) document.title = dict["meta.title"];
    $$("[data-i18n]").forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = dict[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    $$("[data-i18n-aria]").forEach((el) => { const v = dict[el.dataset.i18nAria]; if (v != null) el.setAttribute("aria-label", v); });
    $$("[data-i18n-alt]").forEach((el) => { const v = dict[el.dataset.i18nAlt]; if (v != null) el.setAttribute("alt", v); });
    $$("[data-i18n-content]").forEach((el) => { const v = dict[el.dataset.i18nContent]; if (v != null) el.setAttribute("content", v); });
    $$("[data-lang-toggle] [data-i18n='lang.switch']").forEach((el) => el.setAttribute("lang", "en"));
  }

  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
    const next = lang === "ar" ? "en" : "ar";
    store.set("mm-lang", next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    location.href = url.toString();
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

  /* ---------- Footer year ---------- */
  const year = $("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
