/* =========================================================
   EcoTech — language, menu, reveals, contact form
   ========================================================= */
(() => {
  "use strict";

  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  // Storage can be blocked (private browsing): it must never break the page
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };

  /* ---------- 1. Language (EN / AR with RTL) ---------- */
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || store.get("ecotech-lang") || "en";
  if (lang !== "ar") lang = "en";
  const I18N = window.I18N || { en: {}, ar: {} };
  const dict = I18N[lang] || {};
  const t = (key) => (dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : ""));

  if (lang === "ar") {
    html.lang = "ar";
    html.dir = "rtl";
    if (dict["meta.title"]) document.title = dict["meta.title"];
    $$("[data-i18n]").forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = dict[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    $$("[data-i18n-ph]").forEach((el) => { const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    $$("[data-i18n-aria]").forEach((el) => { const v = dict[el.dataset.i18nAria]; if (v != null) el.setAttribute("aria-label", v); });
    $$("[data-i18n-alt]").forEach((el) => { const v = dict[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
    $$("[data-i18n-content]").forEach((el) => { const v = dict[el.dataset.i18nContent]; if (v != null) el.setAttribute("content", v); });
    // The switch button now offers English
    $$("[data-lang-toggle] [data-i18n='lang.switch']").forEach((el) => el.setAttribute("lang", "en"));
  }

  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
    const next = lang === "ar" ? "en" : "ar";
    store.set("ecotech-lang", next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    location.href = url.toString();
  }));

  /* ---------- 2. Header ---------- */
  const header = $("[data-header]");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 3. Mobile menu ---------- */
  const burger = $("[data-burger]");
  const menu = $("[data-menu]");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? t("nav.close") : t("nav.menu"));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
    } else {
      menu.classList.remove("is-open");
      menu.hidden = true;
    }
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
  });
  matchMedia("(min-width: 1001px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------- 4. Scroll reveals + active nav link ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    // Stagger items that sit side by side in the same grid
    reveals.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      const i = sibs.indexOf(el);
      if (sibs.length > 1 && i > 0) el.style.setProperty("--d", `${Math.min(i, 5) * 0.08}s`);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));

    const links = $$(".nav-link");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- 5. Contact form (opens the visitor's email app) ---------- */
  const TO = "info@ecotech-mena.com";
  const form = $("[data-form]");
  const status = $("[data-form-status]");
  const setStatus = (msg, kind) => {
    status.className = `form-status${kind ? ` is-${kind}` : ""}`;
    status.innerHTML = msg;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const checks = [
      [f.name, f.name.value.trim().length > 1],
      [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())],
      [f.message, f.message.value.trim().length > 2],
    ];
    let first = null;
    checks.forEach(([el, ok]) => {
      el.setAttribute("aria-invalid", String(!ok));
      if (!ok && !first) first = el;
    });
    if (first) { setStatus(t("f.err"), "error"); first.focus(); return; }

    const lines = [
      `${t("f.name")}: ${f.name.value.trim()}`,
      `${t("f.company")}: ${f.company.value.trim() || "-"}`,
      `${t("f.email")}: ${f.email.value.trim()}`,
      `${t("f.phone")}: ${f.phone.value.trim() || "-"}`,
      `${t("f.interest")}: ${f.interest.options[f.interest.selectedIndex].text}`,
      "",
      f.message.value.trim(),
    ];
    const subject = `${t("mail.subject")} — ${f.company.value.trim() || f.name.value.trim()}`;
    const href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus(t("f.ok").replace("{to}", `<a href="mailto:${TO}">${TO}</a>`), "ok");
    window.location.href = href;
  });
  $$("input, textarea", form).forEach((el) => el.addEventListener("input", () => el.removeAttribute("aria-invalid")));

  /* ---------- 6. Footer year ---------- */
  const year = $("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
