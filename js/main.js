/* =========================================================
   EcoTech MENA — interactions & GSAP animation
   ========================================================= */
(() => {
  "use strict";

  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  // Storage can be blocked (private browsing, sandboxed previews): it must never break the page
  const store = (kind) => ({
    get: (k) => { try { return window[kind].getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { window[kind].setItem(k, v); } catch (e) { /* ignore */ } },
    del: (k) => { try { window[kind].removeItem(k); } catch (e) { /* ignore */ } },
  });
  const local = store("localStorage");
  const session = store("sessionStorage");
  // The hosted concept preview (<html data-concept>) only passes a plain #name, never ?lang=
  const concept = html.hasAttribute("data-concept");

  /* ---------------------------------------------------------
     1. Language (EN / AR with RTL)
     --------------------------------------------------------- */
  const params = new URLSearchParams(location.search);
  const hashLang = location.hash === "#ar" || location.hash === "#en" ? location.hash.slice(1) : null;
  let lang = hashLang || params.get("lang") || local.get("ecotech-lang") || "en";
  if (lang !== "ar") lang = "en";
  const I18N = window.I18N || { en: {}, ar: {} };
  const dict = I18N[lang] || {};
  const t = (key) => (dict[key] != null ? dict[key] : (I18N.en && I18N.en[key]) || "");
  const isRTL = lang === "ar";

  if (isRTL) {
    html.lang = "ar";
    html.dir = "rtl";
    $$("[data-i18n]").forEach((el) => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = dict[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    $$("[data-i18n-ph]").forEach((el) => { const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    $$("[data-i18n-aria]").forEach((el) => { const v = dict[el.dataset.i18nAria]; if (v != null) el.setAttribute("aria-label", v); });
    $$("[data-i18n-content]").forEach((el) => { const v = dict[el.dataset.i18nContent]; if (v != null) el.setAttribute("content", v); });
  }

  /* ---------------------------------------------------------
     1b. Service catalogue (js/catalogue.js), merged for the current language,
         then rendered into the value chain, lifecycle, Data & AI and Industries sections
     --------------------------------------------------------- */
  const CAT = buildCatalog();
  if (CAT) {
    $$("[data-cat]").forEach((el) => { const v = pick(CAT, el.dataset.cat); if (typeof v === "string") el.textContent = v; });
    renderCatalog();
  }

  const switchLanguage = () => {
    const next = lang === "ar" ? "en" : "ar";
    local.set("ecotech-lang", next);
    session.set("ecotech-seen", "1");
    session.set("ecotech-curtain", "1");
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    url.hash = "";
    let left = false;
    const go = () => {
      if (left) return;
      left = true;
      if (concept) { location.hash = next; location.reload(); }
      else location.href = url.toString();
    };
    if (window.gsap && !reduce) {
      gsap.fromTo(".curtain", { y: 0, yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", onComplete: go });
      setTimeout(go, 1100); // never let the switch depend on animation frames
    } else go();
  };

  /* ---------------------------------------------------------
     2. Environment
     --------------------------------------------------------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = matchMedia("(hover: none), (pointer: coarse)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const preloader = $(".preloader");
  let closeMenuIfOpen = () => {};

  $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", switchLanguage));
  initForm();
  initOfficeLinks();
  initDrawer();
  initIndustries();
  initPricing();

  if (!hasGSAP) {
    // Graceful fallback: page stays fully usable without animation.
    html.classList.add("no-gsap");
    preloader && preloader.remove();
    initBasicMenu();
    return;
  }

  gsap.registerPlugin(...[ScrollTrigger, window.ScrollSmoother, window.ScrollToPlugin, window.DrawSVGPlugin, window.MotionPathPlugin].filter(Boolean));
  const hasDraw = !!window.DrawSVGPlugin;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  if (reduce) {
    preloader && preloader.remove();
    initMenu(null);
    initAnchors(null);
    initHeader();
    buildMapDots();
    return;
  }

  html.classList.add("anim"); // enables the "not yet reached" states of the step trackers

  /* ---------------------------------------------------------
     3. Smooth scrolling (GSAP ScrollSmoother)
     --------------------------------------------------------- */
  let smoother = null;
  if (window.ScrollSmoother && !isTouch) {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.15,
      effects: false,
      normalizeScroll: false,
    });
  }

  /* ---------------------------------------------------------
     4. Word splitter (RTL-safe: splits on words, never letters)
     --------------------------------------------------------- */
  function splitWords(el) {
    if (!el) return [];
    if (el._words) return el._words;
    const words = [];
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            const wi = document.createElement("span");
            wi.className = "wi";
            wi.textContent = part;
            w.appendChild(wi);
            frag.appendChild(w);
            words.push(wi);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") {
          walk(child);
        }
      });
    };
    walk(el);
    el._words = words;
    return words;
  }

  /* ---------------------------------------------------------
     5. Hero — initial states, perpetual motion, intro timeline
     --------------------------------------------------------- */
  const heroWords = splitWords($(".hero-title"));
  gsap.set(heroWords, { yPercent: 115 });
  gsap.set("[data-hero]", { autoAlpha: 0, y: 28 });
  gsap.set(".header", { autoAlpha: 0, y: -24 });
  gsap.set(".orbit-wrap", { autoAlpha: 0, scale: 0.72, rotation: -30 });
  gsap.set(".node-inner", { scale: 0 });
  gsap.set(".float-card", { autoAlpha: 0, yPercent: 30 });
  gsap.set(".scroll-hint", { autoAlpha: 0 });
  if (hasDraw) gsap.set(".fc-line", { drawSVG: "0%" });
  gsap.set(".fc-area", { opacity: 0 });
  gsap.set(".fc-bars i", { scaleX: 0 });

  // orbit rings rotate forever; labels counter-rotate to stay upright
  [[".ring-1", 70, 1], [".ring-2", 46, -1]].forEach(([sel, dur, dir]) => {
    const ring = $(sel);
    gsap.to(ring, { rotation: 360 * dir, duration: dur, repeat: -1, ease: "none" });
    gsap.to($$(".node-inner", ring), { rotation: -360 * dir, duration: dur, repeat: -1, ease: "none" });
  });
  gsap.to(".ring-3", { rotation: 360, duration: 30, repeat: -1, ease: "none" });
  gsap.fromTo(".core-pulse", { scale: 1, opacity: 0.8 }, { scale: 2.6, opacity: 0, duration: 3, repeat: -1, ease: "power2.out", stagger: 1.5 });
  gsap.to(".card-dash", { rotation: -1.5, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".card-live", { rotation: 2, duration: 3.4, yoyo: true, repeat: -1, ease: "sine.inOut" });

  // drifting glow blobs
  gsap.to(".blob-1", { x: -80, y: 60, duration: 9, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".blob-2", { x: 90, y: -50, duration: 11, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".blob-3", { x: 60, y: 70, duration: 10, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".blob-c1", { x: -70, y: 50, duration: 10, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".blob-c2", { x: 80, y: -40, duration: 12, yoyo: true, repeat: -1, ease: "sine.inOut" });

  const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  intro
    .to(".header", { autoAlpha: 1, y: 0, duration: 1.1 }, 0)
    .to(".hero-badges", { autoAlpha: 1, y: 0, duration: 1 }, 0.1)
    .to(heroWords, { yPercent: 0, duration: 1.35, stagger: 0.065 }, 0.15)
    .to(".hero-sub", { autoAlpha: 1, y: 0, duration: 1.1 }, 0.6)
    .to(".hero-ctas", { autoAlpha: 1, y: 0, duration: 1.1 }, 0.7)
    .to(".hero-stats", { autoAlpha: 1, y: 0, duration: 1.1 }, 0.8)
    .to(".orbit-wrap", { autoAlpha: 1, scale: 1, rotation: 0, duration: 2 }, 0.2)
    .to(".node-inner", { scale: 1, duration: 0.8, ease: "back.out(2.2)", stagger: 0.07 }, 0.75)
    .to(".float-card", { autoAlpha: 1, yPercent: 0, duration: 1.3, stagger: 0.15 }, 0.95)
    .to(".fc-bars i", { scaleX: 1, duration: 1.3, stagger: 0.12, ease: "power3.out" }, 1.25)
    .to(".fc-area", { opacity: 1, duration: 1 }, 1.7)
    .to(".scroll-hint", { autoAlpha: 1, duration: 1 }, 1.5);
  if (hasDraw) intro.to(".fc-line", { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, 1.15);

  /* ---------------------------------------------------------
     6. Preloader / curtain
     --------------------------------------------------------- */
  if (preloader) preloader.style.animation = "none";
  const seen = session.get("ecotech-seen") === "1";
  const fromCurtain = session.get("ecotech-curtain") === "1";
  session.del("ecotech-curtain");
  if (smoother) smoother.paused(true);
  const release = () => { if (smoother) smoother.paused(false); };

  if (fromCurtain) {
    preloader && preloader.remove();
    gsap.set(".curtain", { y: 0, yPercent: 0 });
    gsap.to(".curtain", { yPercent: -100, duration: 0.9, ease: "expo.inOut", delay: 0.1 });
    gsap.delayedCall(0.45, () => { intro.play(); release(); });
  } else if (seen || !preloader) {
    gsap.to(preloader, { autoAlpha: 0, duration: 0.5, onComplete: () => preloader && preloader.remove() });
    gsap.delayedCall(0.15, () => { intro.play(); release(); });
  } else {
    session.set("ecotech-seen", "1");
    const num = $(".pl-num");
    const counter = { v: 0 };
    const pl = gsap.timeline();
    if (hasDraw) {
      pl.fromTo(".pl-path", { drawSVG: "0%", opacity: 0 }, { drawSVG: "100%", duration: 1.4, ease: "power2.inOut" }, 0)
        .to(".pl-path", { opacity: 1, duration: 0.15 }, 0.05);
    }
    pl.from(".pl-dot", { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 1.05)
      .from(".pl-word", { autoAlpha: 0, y: 18, duration: 0.9, ease: "expo.out" }, 0.3)
      .to(counter, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => { num.textContent = Math.round(counter.v); } }, 0)
      .to(".pl-bar span", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
      .to(".pl-inner", { autoAlpha: 0, y: -30, duration: 0.55, ease: "power3.in" }, 1.95)
      .to(".pl-count", { autoAlpha: 0, duration: 0.4 }, 1.95)
      .to(preloader, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, 2.3)
      .add(() => { intro.play(); release(); }, 2.65)
      .add(() => preloader.remove());
  }

  /* ---------------------------------------------------------
     7. Global UI: header, progress, nav, anchors, menu, cursor
     --------------------------------------------------------- */
  initHeader();
  initAnchors(smoother);
  initMenu(smoother);

  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // section id → the nav link it lights up (null = none of the desktop links)
  [["about", null], ["approach", "#approach"], ["solutions", "#solutions"], ["cloud", "#solutions"], ["pricing", "#solutions"],
   ["lifecycle", "#solutions"], ["data", "#data"], ["industries", "#industries"], ["services", "#services"],
   ["insights", null], ["faq", null], ["offices", null], ["contact", "#contact"]].forEach(([id, href]) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: "top 45%", end: "bottom 45%",
      onToggle: (self) => {
        if (!self.isActive) return;
        $$(".nav-link").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === href));
      },
    });
  });
  ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom 45%", onEnterBack: () => $$(".nav-link").forEach((a) => a.classList.remove("is-active")) });

  if (!isTouch) {
    initCursor();
    initMagnetic();
    initHeroParallax();
    initTilt();
  }

  /* ---------------------------------------------------------
     8. Hero scroll-out
     --------------------------------------------------------- */
  gsap.to(".hero-visual", { yPercent: 14, scale: 0.94, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-copy", { yPercent: -10, opacity: 0.35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* ---------------------------------------------------------
     9. Marquee with scroll-velocity boost + skew
     --------------------------------------------------------- */
  const marqueeTweens = $$(".marquee-row").map((row, i) => {
    const track = $(".marquee-track", row);
    const original = track.innerHTML;
    while (track.scrollWidth < window.innerWidth * 1.1) track.insertAdjacentHTML("beforeend", original);
    track.insertAdjacentHTML("beforeend", track.innerHTML); // two identical halves → seamless loop
    const reverse = i % 2 === 1;
    return gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration: 42, ease: "none", repeat: -1 });
  });
  const skewers = $$(".marquee-track").map((tr) => gsap.quickTo(tr, "skewX", { duration: 0.5, ease: "power3" }));
  ScrollTrigger.create({
    trigger: ".marquee", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const v = self.getVelocity();
      skewers.forEach((s) => s(gsap.utils.clamp(-10, 10, v / -180)));
      const boost = 1 + Math.min(5, Math.abs(v) / 350);
      marqueeTweens.forEach((tw) => gsap.to(tw, { timeScale: boost, duration: 0.3, overwrite: true }));
    },
  });
  ScrollTrigger.addEventListener("scrollEnd", () => {
    skewers.forEach((s) => s(0));
    marqueeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1, duration: 1, overwrite: true }));
  });

  /* ---------------------------------------------------------
     10. Generic reveals
     --------------------------------------------------------- */
  $$("[data-split]").forEach((el) => {
    if (el.classList.contains("hero-title")) return;
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 115, duration: 1.25, ease: "expo.out", stagger: 0.055,
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
  });

  gsap.set("[data-reveal]", { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%", once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, overwrite: true }),
  });

  /* ---------------------------------------------------------
     11. About — pillars + scrubbed statement
     --------------------------------------------------------- */
  gsap.from(".pillar", {
    y: "+=90", autoAlpha: 0, rotationX: -18, transformPerspective: 900, transformOrigin: "50% 100%",
    duration: 1.2, ease: "expo.out", stagger: 0.12,
    scrollTrigger: { trigger: ".pillars", start: "top 82%", once: true },
  });
  gsap.from(".pillar-ico", {
    scale: 0, rotation: -90, duration: 1, ease: "back.out(2)", stagger: 0.12, delay: 0.25,
    scrollTrigger: { trigger: ".pillars", start: "top 82%", once: true },
  });

  const statementWords = splitWords($("[data-statement]"));
  gsap.fromTo(statementWords, { opacity: 0.12 }, {
    opacity: 1, ease: "none", stagger: 0.1,
    scrollTrigger: { trigger: "[data-statement]", start: "top 82%", end: "bottom 45%", scrub: true },
  });

  /* ---------------------------------------------------------
     12. Solutions — content reveals + stacked pinned cards
     --------------------------------------------------------- */
  $$(".sol-card").forEach((card) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 72%", once: true }, defaults: { ease: "expo.out" } });
    // only animate the parts each card actually has (avoids "target not found" noise)
    const step = (sel, vars, pos) => { const els = $$(sel, card); if (els.length) tl.from(els, vars, pos); };
    step(".sol-tag, .sol-name, .sol-info p, .sol-info .btn", { y: 46, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0);
    step(".tile, .app", { y: 34, autoAlpha: 0, scale: 0.92, duration: 0.9, stagger: 0.045, clearProps: "transform" }, 0.15);
    step(".eco-window", { y: 60, autoAlpha: 0, rotationX: 12, transformPerspective: 1000, duration: 1.3 }, 0.15);
    step(".eco-cols i", { scaleY: 0, duration: 1, stagger: 0.06, ease: "power3.out" }, 0.55);
    step(".eco-badge", { scale: 0, rotation: -40, duration: 1, ease: "back.out(2)" }, 0.8);
  });

  const mm = gsap.matchMedia();

  mm.add("(min-width: 1025px)", () => {
    const cards = $$(".sol-card");
    const last = cards[cards.length - 1];
    const topFor = (i) => 96 + i * 22;
    cards.forEach((card, i) => {
      if (card === last) return;
      ScrollTrigger.create({
        trigger: card, start: () => `top ${topFor(i)}px`,
        endTrigger: last, end: () => `top ${topFor(cards.length - 1)}px`,
        pin: true, pinSpacing: false,
      });
      gsap.fromTo($(".sol-inner", card), { scale: 1, filter: "brightness(1)" }, {
        scale: 0.9 + i * 0.03, filter: "brightness(0.55)", ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: () => `top ${topFor(i + 1)}px`, scrub: true },
      });
    });
  });

  /* ---------------------------------------------------------
     12b. Catalogue sections
     --------------------------------------------------------- */
  const once = (trigger, start = "top 85%") => ({ trigger, start, once: true });

  // more platforms
  gsap.from(".more-card", {
    y: 70, autoAlpha: 0, rotationX: 10, transformPerspective: 1000, transformOrigin: "50% 100%",
    duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: once(".more-grid"),
  });

  // value chain — cards rise, nodes pop, the connecting line fills as you scroll
  const vcStages = $$(".vc-stage");
  if (vcStages.length) {
    gsap.from(".vc-card", { y: 70, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: once(".vc-flow", "top 82%") });
    gsap.from(".vc-node", { scale: 0, rotation: -90, duration: 0.9, ease: "back.out(2)", stagger: 0.1, scrollTrigger: once(".vc-flow", "top 82%") });
    gsap.from(".vc-flow .leaf", { y: 16, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.02, delay: 0.35, scrollTrigger: once(".vc-flow", "top 82%") });
    gsap.from(".vc-band", { y: 50, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: once(".vc-band", "top 92%") });
    gsap.from(".vc-band .leaf", { x: () => (isRTL ? -30 : 30), autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.08, delay: 0.25, scrollTrigger: once(".vc-band", "top 92%") });

    mm.add({ wide: "(min-width: 1181px)", narrow: "(max-width: 1180px)" }, (ctx) => {
      if (ctx.conditions.wide) {
        // one scrubbed timeline across the row: segment by segment, lighting each stage as the line reaches it
        const segs = $$(".vc-stage .seg span");
        gsap.set(segs, { scaleX: 0, scaleY: 1 });
        const last = vcStages.length - 1;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".vc-flow", start: "top 70%", end: "bottom 80%", scrub: 0.6,
            onUpdate: (self) => vcStages.forEach((s, i) => s.classList.toggle("is-on", self.progress > 0.001 && self.progress >= i / last - 0.02)),
          },
        });
        segs.forEach((sg) => tl.to(sg, { scaleX: 1, ease: "none", duration: 1 }));
      } else {
        // stacked layout: each stage lights when it reaches the line, each segment fills on its own
        vcStages.forEach((s) => {
          ScrollTrigger.create({ trigger: s, start: "top 72%", onEnter: () => s.classList.add("is-on"), onLeaveBack: () => s.classList.remove("is-on") });
          const sg = $(".seg span", s);
          if (sg) gsap.fromTo(sg, { scaleX: 1, scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: sg.parentNode, start: "top 72%", end: "bottom 72%", scrub: 0.4 } });
        });
      }
      return () => vcStages.forEach((s) => s.classList.remove("is-on"));
    });
  }

  // ERP lifecycle — steps light up along a filling rail; the intro column stays pinned on desktop
  const lcSteps = $$(".lc-step");
  if (lcSteps.length) {
    lcSteps.forEach((st) => {
      gsap.from(st, { x: () => (isRTL ? 50 : -50), autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: once(st, "top 90%") });
      ScrollTrigger.create({ trigger: st, start: "top 62%", onEnter: () => st.classList.add("is-on"), onLeaveBack: () => st.classList.remove("is-on") });
      const sg = $(".seg span", st);
      if (sg) gsap.fromTo(sg, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: sg.parentNode, start: "top 62%", end: "bottom 62%", scrub: 0.4 } });
    });
    gsap.from(".pchip", { y: 20, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, scrollTrigger: once(".lc-platforms", "top 92%") });
    mm.add("(min-width: 1025px) and (min-height: 760px)", () => {
      const head = $(".lc-head");
      const top = () => ($(".header").offsetHeight || 76) + 28;
      ScrollTrigger.create({
        trigger: head, start: () => `top ${top()}px`,
        endTrigger: ".lc-list", end: () => `bottom ${top() + head.offsetHeight}px`,
        pin: true, pinSpacing: false, invalidateOnRefresh: true,
      });
    });
  }

  // master data — scattered, colourful records snap into one clean grid while you scroll
  const mdDots = $$(".mdm-dots circle");
  if (mdDots.length) {
    gsap.timeline({ scrollTrigger: { trigger: ".mdm-visual", start: "top 82%", end: "bottom 55%", scrub: 0.8 } })
      .from(mdDots, {
        attr: { cx: (i, el) => +el.dataset.sx, cy: (i, el) => +el.dataset.sy, r: (i, el) => +el.dataset.sr },
        fill: (i, el) => el.dataset.sc,
        duration: 1, ease: "power2.inOut", stagger: { each: 0.012, from: "random" },
      }, 0)
      .from(".mdm-frame", { opacity: 0, scale: 0.86, transformOrigin: "50% 50%", duration: 0.45 }, 0.5)
      .from(".mdm-tagline", { opacity: 0, y: 18, duration: 0.4 }, 0.75);
  }
  gsap.from(".md-row", { x: () => (isRTL ? -40 : 40), autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: once(".md-list") });

  // analytics value ladder — bars grow, the rising line is revealed with scroll
  if ($(".ladder")) {
    gsap.from(".rung-txt", { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: once(".ladder", "top 80%") });
    mm.add({ bars: "(min-width: 641px)", line: "(max-width: 640px)" }, (ctx) => {
      const prop = ctx.conditions.bars ? "scaleY" : "scaleX";
      gsap.from(".rung-bar", { [prop]: 0, duration: 1.3, ease: "expo.out", stagger: 0.14, scrollTrigger: once(".ladder", "top 80%") });
    });
    gsap.fromTo(".ladder-arrow", { clipPath: "inset(0% 100% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", ease: "none",
      scrollTrigger: { trigger: ".ladder", start: "top 72%", end: "bottom 60%", scrub: 0.6 },
    });
  }
  gsap.from(".kv-item", { y: 50, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: once(".kv") });
  gsap.from(".kv-item .ico", { scale: 0, rotation: -90, duration: 0.9, ease: "back.out(2)", stagger: 0.1, delay: 0.2, scrollTrigger: once(".kv") });
  const closeWords = splitWords($(".ai-close"));
  if (closeWords.length) {
    gsap.fromTo(closeWords, { opacity: 0.15 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".ai-close", start: "top 85%", end: "bottom 50%", scrub: true } });
  }
  gsap.from(".tool", {
    y: 80, autoAlpha: 0, rotationX: 14, transformPerspective: 1000, transformOrigin: "50% 100%",
    duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: once(".ai-tools"),
  });

  // industries
  gsap.from(".ind-tab", { y: 24, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: once(".ind-tabs", "top 90%") });
  const firstPanel = $(".ind-panel.is-active");
  if (firstPanel) {
    gsap.from($$(".ind-intro > *, .ind-col h4, .ind-col li, .ind-rec > *", firstPanel), {
      y: 24, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.03, scrollTrigger: once(".ind-stage", "top 82%"),
    });
  }

  // SAP cloud paths, EcoPro plans, insight cards
  gsap.from(".path", {
    y: 80, autoAlpha: 0, rotationX: 10, transformPerspective: 1000, transformOrigin: "50% 100%",
    duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: once(".path-grid"),
  });
  gsap.from(".path-word", { yPercent: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.2, scrollTrigger: once(".path-grid") });
  gsap.from(".path-list li", { x: () => (isRTL ? 24 : -24), autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.05, delay: 0.35, scrollTrigger: once(".path-grid") });
  gsap.from(".plan", { y: 70, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: once(".plans") });
  gsap.from(".post", { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: once(".posts") });
  // opening an answer changes the page height: re-measure the pinned sections below
  $$(".faq-item").forEach((d) => d.addEventListener("toggle", () => ScrollTrigger.refresh()));

  /* ---------------------------------------------------------
     13. Services — pinned horizontal scroll (desktop)
     --------------------------------------------------------- */
  mm.add("(min-width: 900px)", () => {
    const section = $(".services");
    const track = $(".h-track");
    const steps = $$(".svc-steps span");
    const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    const dir = isRTL ? 1 : -1;

    gsap.to(track, {
      x: () => dir * dist(), ease: "none",
      scrollTrigger: {
        trigger: section, start: "top top", end: () => "+=" + dist(),
        pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          steps.forEach((s, i) => s.classList.toggle("is-active", i <= idx));
        },
      },
    });
    gsap.to(".svc-progress span", {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => "+=" + dist(), scrub: 1, invalidateOnRefresh: true },
    });
    gsap.from(".svc-panel", {
      x: () => -dir * 160, autoAlpha: 0, duration: 1.3, ease: "expo.out", stagger: 0.09,
      scrollTrigger: { trigger: section, start: "top 65%", once: true },
    });
    gsap.from(".svc-ico", {
      scale: 0, rotation: -120, duration: 1, ease: "back.out(2)", stagger: 0.09, delay: 0.3,
      scrollTrigger: { trigger: section, start: "top 65%", once: true },
    });
  });

  mm.add("(max-width: 899px)", () => {
    $$(".svc-panel").forEach((p) => {
      gsap.from(p, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: p, start: "top 88%", once: true } });
    });
  });

  /* ---------------------------------------------------------
     14. Stats — counters
     --------------------------------------------------------- */
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    const o = { v: 0 };
    el.textContent = "0";
    gsap.to(o, {
      v: end, duration: 2.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => { el.textContent = Math.round(o.v); },
    });
  });
  gsap.from(".stat", { y: 50, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });

  /* ---------------------------------------------------------
     15. Offices — dotted map, arcs, travelling dots
     --------------------------------------------------------- */
  const dots = buildMapDots();
  gsap.set(".pin circle", { transformOrigin: "50% 50%" });
  gsap.from(".office", { x: () => (isRTL ? 60 : -60), autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".office-list", start: "top 85%", once: true } });

  const mapTl = gsap.timeline({ scrollTrigger: { trigger: ".map-wrap", start: "top 78%", once: true } });
  mapTl
    .from(dots, { opacity: 0, duration: 0.5, ease: "power1.out", stagger: (i, el) => el._d }, 0)
    .from(".pin-core, .pin-ring", { scale: 0, duration: 0.9, ease: "back.out(3)", stagger: 0.12 }, 0.5)
    .from(".pin-glow", { scale: 0, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 }, 0.5)
    .from(".pin text", { opacity: 0, y: 8, duration: 0.8, ease: "expo.out", stagger: 0.12 }, 0.8);
  if (hasDraw) mapTl.from(".arc", { drawSVG: "0%", duration: 1.4, ease: "power2.inOut", stagger: 0.25 }, 0.9);
  mapTl.add(() => {
    gsap.to(".pin-ring", { scale: 2.8, opacity: 0, duration: 2.2, ease: "power2.out", repeat: -1, stagger: { each: 0.5, repeat: -1 } });
    if (window.MotionPathPlugin) {
      $$(".traveler").forEach((dot, i) => {
        gsap.set(dot, { opacity: 0 });
        gsap.timeline({ repeat: -1, repeatDelay: 1.4, delay: i * 0.9 })
          .to(dot, { opacity: 1, duration: 0.3 }, 0)
          .to(dot, { motionPath: { path: `#arc${i + 1}` }, duration: 2.6, ease: "power1.inOut" }, 0)
          .to(dot, { opacity: 0, duration: 0.3 }, 2.3);
      });
    }
  }, "-=0.4");
  gsap.to(".map", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".offices", start: "top bottom", end: "bottom top", scrub: true } });

  // card ↔ pin highlighting
  const pins = $$(".pin");
  const offices = $$(".office");
  const highlight = (codes, on) => {
    pins.forEach((p) => {
      if (!codes.includes(p.dataset.office)) return;
      gsap.to($(".pin-core", p), { scale: on ? 1.7 : 1, duration: 0.5, ease: "back.out(3)", overwrite: "auto" });
      gsap.to($(".pin-glow", p), { scale: on ? 1.6 : 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
    });
  };
  offices.forEach((o) => {
    const codes = o.dataset.office.split(" ");
    o.addEventListener("mouseenter", () => highlight(codes, true));
    o.addEventListener("mouseleave", () => highlight(codes, false));
  });
  pins.forEach((p) => {
    const code = p.dataset.office;
    const card = offices.find((o) => o.dataset.office.split(" ").includes(code));
    p.addEventListener("mouseenter", () => { card && card.classList.add("is-active"); highlight([code], true); });
    p.addEventListener("mouseleave", () => { card && card.classList.remove("is-active"); highlight([code], false); });
  });

  /* ---------------------------------------------------------
     16. Contact + footer
     --------------------------------------------------------- */
  gsap.from(".contact-points li", { x: () => (isRTL ? 40 : -40), autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".contact-points", start: "top 90%", once: true } });
  gsap.from(".footer-giant span", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".footer-giant", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.from(".footer-col, .footer-brand", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".footer", start: "top 85%", once: true } });

  /* refresh once fonts/images settle so pin distances are right */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());

  /* =========================================================
     Helpers
     ========================================================= */

  function initHeader() {
    const header = $(".header");
    let hidden = false;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        header.classList.toggle("is-scrolled", y > 40);
        const hide = self.direction === 1 && y > 600 && !html.classList.contains("menu-open");
        if (hide !== hidden) {
          hidden = hide;
          gsap.to(header, { yPercent: hide ? -100 : 0, duration: 0.55, ease: "power3.out", overwrite: "auto" });
        }
      },
    });
  }

  function initAnchors(sm) {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        closeMenuIfOpen();
        if (sm) sm.scrollTo(target, true, "top top");
        else if (window.ScrollToPlugin && !reduce) gsap.to(window, { scrollTo: { y: target, autoKill: true }, duration: 1.2, ease: "expo.inOut" });
        else target.scrollIntoView();
      });
    });
  }

  function initMenu(sm) {
    const burger = $(".burger");
    const menu = $(".menu");
    const origin = isRTL ? "0% 0%" : "100% 0%";
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(".menu-bg", { clipPath: `circle(0% at ${origin})` }, { clipPath: `circle(150% at ${origin})`, duration: 0.85, ease: "expo.inOut" })
      .fromTo(".menu-link", { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out", stagger: 0.06 }, 0.35)
      .fromTo(".menu-foot", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, 0.55);

    let open = false;
    const set = (state) => {
      open = state;
      html.classList.toggle("menu-open", state);
      burger.classList.toggle("is-open", state);
      burger.setAttribute("aria-expanded", String(state));
      menu.setAttribute("aria-hidden", String(!state));
      if (state) {
        menu.classList.add("is-open");
        gsap.to(".header", { yPercent: 0, duration: 0.4 });
        tl.timeScale(1).play();
        sm && sm.paused(true);
      } else {
        tl.timeScale(1.7).reverse();
        tl.eventCallback("onReverseComplete", () => menu.classList.remove("is-open"));
        sm && sm.paused(false);
      }
    };
    burger.addEventListener("click", () => set(!open));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) set(false); });
    closeMenuIfOpen = () => { if (open) set(false); };
  }

  function initBasicMenu() {
    const burger = $(".burger");
    const menu = $(".menu");
    burger.addEventListener("click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    $$(".menu-link").forEach((a) => a.addEventListener("click", () => { menu.classList.remove("is-open"); burger.classList.remove("is-open"); }));
  }

  function initCursor() {
    html.classList.add("has-cursor");
    const dot = $(".cursor-dot");
    const ring = $(".cursor-ring");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    gsap.set(".cursor", { autoAlpha: 0 }); // stay hidden until the mouse actually moves
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    let shown = false;
    window.addEventListener("mousemove", (e) => {
      if (!shown) {
        shown = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to(".cursor", { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    });
    // delegated, so content rendered later (drawer, tabs) gets the hover state too
    const HOVER = "a, button, .tile, .app, .office, .pin, input, select, textarea, .chip, .tool, .more-card";
    let hovering = null;
    document.addEventListener("mouseover", (e) => {
      const hit = e.target.closest ? e.target.closest(HOVER) : null;
      if (hit === hovering) return;
      hovering = hit;
      gsap.to(ring, { scale: hit ? 1.9 : 1, duration: 0.45, ease: "expo.out", overwrite: "auto" });
    });
    document.addEventListener("mouseleave", () => gsap.to(".cursor", { autoAlpha: 0, duration: 0.3 }));
    document.addEventListener("mouseenter", () => shown && gsap.to(".cursor", { autoAlpha: 1, duration: 0.3 }));
  }

  function initMagnetic() {
    $$(".magnetic").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.28);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });
  }

  function initHeroParallax() {
    const hero = $(".hero");
    const layers = $$("[data-depth]", hero).map((el) => ({
      d: +el.dataset.depth,
      x: gsap.quickTo(el, "x", { duration: 1.3, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 1.3, ease: "power3" }),
    }));
    const gx = gsap.quickTo(".hero-grid", "x", { duration: 1.6, ease: "power3" });
    const gy = gsap.quickTo(".hero-grid", "y", { duration: 1.6, ease: "power3" });
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => { l.x(nx * 34 * l.d); l.y(ny * 34 * l.d); });
      gx(nx * -18); gy(ny * -18);
    });
    hero.addEventListener("mouseleave", () => { layers.forEach((l) => { l.x(0); l.y(0); }); gx(0); gy(0); });
  }

  function initTilt() {
    $$(".pillar").forEach((card) => {
      gsap.set(card, { transformPerspective: 900 });
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 10);
        rx((0.5 - py) * 10);
        card.style.setProperty("--mx", px * 100 + "%");
        card.style.setProperty("--my", py * 100 + "%");
      });
      card.addEventListener("mouseleave", () => { rx(0); ry(0); });
    });
  }

  function buildMapDots() {
    const g = $(".map-dots");
    if (!g || g.childElementCount) return $$("circle", g || document.createElement("g"));
    const W = 600, H = 400, LON0 = 28, LON1 = 52, LAT0 = 18, LAT1 = 34;
    const proj = ([lon, lat]) => [((lon - LON0) / (LON1 - LON0)) * W, ((LAT1 - lat) / (LAT1 - LAT0)) * H];
    // rough water bodies (lon, lat): Mediterranean, Red Sea + gulfs of Suez/Aqaba, Arabian Gulf
    const water = [
      [[28, 34], [35.6, 34], [35.1, 33], [34.7, 32.2], [34.3, 31.3], [32.3, 31.3], [31, 31.6], [29.5, 31.1], [28, 31]],
      [[32.55, 29.95], [32.7, 29.2], [33.6, 27.3], [34.6, 25.8], [35.6, 23.8], [36.9, 22], [37.3, 20], [38.4, 18], [41.8, 18], [40.6, 19.6], [39.2, 21.5], [38.9, 22.4], [38.1, 24.1], [37.2, 25.5], [36.5, 26.8], [35.6, 28], [34.95, 29.5], [34.6, 28.8], [34.25, 27.75], [33.6, 28.4], [32.7, 29.6]],
      [[47.7, 30], [48.6, 30.1], [49.4, 30.05], [50.2, 29.6], [50.7, 28.9], [51.2, 28.1], [52, 27.5], [52, 24.2], [51.6, 24.3], [51.6, 25.9], [51.2, 26.15], [50.85, 25.6], [50.8, 24.8], [50.4, 25.5], [50.1, 26.2], [49.6, 26.9], [49.1, 27.4], [48.6, 28.1], [48.4, 28.6], [48.1, 29.2], [47.9, 29.5]],
    ].map((poly) => poly.map(proj));
    const inPoly = (x, y, poly) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    };
    const NS = "http://www.w3.org/2000/svg";
    const step = 13;
    const cx0 = 499.5, cy0 = 115.75; // ripple out from Kuwait
    const frag = document.createDocumentFragment();
    const list = [];
    for (let y = step / 2; y < H; y += step) {
      for (let x = step / 2; x < W; x += step) {
        const sea = water.some((p) => inPoly(x, y, p));
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", x.toFixed(1));
        c.setAttribute("cy", y.toFixed(1));
        c.setAttribute("r", sea ? 1.1 : 2);
        if (sea) c.setAttribute("class", "sea");
        c._d = (Math.hypot(x - cx0, y - cy0) / 650) * 1.4;
        frag.appendChild(c);
        list.push(c);
      }
    }
    g.appendChild(frag);
    return list;
  }

  /* ---------------- catalogue: data ---------------- */

  function buildCatalog() {
    const C = window.CATALOG;
    if (!C || !C.en) return null;
    // Arabic only carries text: lay it over the English structure (arrays of objects merge by index)
    const merge = (a, b) => {
      if (b === undefined) return a;
      if (Array.isArray(b)) {
        if (Array.isArray(a) && a.length && a[0] && typeof a[0] === "object" && !Array.isArray(a[0])) return a.map((x, i) => merge(x, b[i]));
        return b;
      }
      if (b && typeof b === "object") {
        const out = Object.assign({}, a);
        Object.keys(b).forEach((k) => { out[k] = merge(a ? a[k] : undefined, b[k]); });
        return out;
      }
      return b;
    };
    return lang === "ar" && C.ar ? merge(C.en, C.ar) : C.en;
  }

  function pick(obj, path) {
    return String(path).split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function icon(id, cls) {
    return `<svg class="ico${cls ? " " + cls : ""}" aria-hidden="true"><use href="#${id}"/></svg>`;
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function itemName(id) { return CAT && CAT.items[id] ? CAT.items[id].n : id; }
  // "A. B. C." → "A. B. <em>C.</em>" (last sentence gets the gradient)
  function lineHTML(line) {
    const parts = (String(line).match(/[^.!?؟]+[.!?؟]*/g) || [line]).map((s) => s.trim()).filter(Boolean);
    if (parts.length < 2) return esc(line);
    const last = parts.pop();
    return `${esc(parts.join(" "))} <em>${esc(last)}</em>`;
  }

  /* ---------------- catalogue: markup ---------------- */

  function renderCatalog() {
    const ui = CAT.ui;
    const st = CAT.stages;
    const mount = (name, markup) => { const el = $(`[data-render="${name}"]`); if (el) el.innerHTML = markup; };
    const seg = '<span class="seg" aria-hidden="true"><span></span></span>';
    const leaf = (id) => `<button type="button" class="leaf" data-item="${id}"><span>${esc(itemName(id))}</span>${icon("i-arrow", "flip")}</button>`;
    const rchip = (id) => `<button type="button" class="rchip" data-item="${id}">${esc(itemName(id))}</button>`;
    const pchip = (id) => `<button type="button" class="pchip" data-item="${id}" style="--c:${CAT.items[id].c || "#0065ff"}"><i></i>${esc(itemName(id))}</button>`;
    const heroLines = (it) => it.hero.h.map((l) => `<span>${esc(l)}</span>`).join(" ");

    // value chain
    mount("approach", `
      <div class="vc-wrap">
        <ol class="vc-flow">${CAT.order.map((k, i) => {
          const s = st[k];
          return `
          <li class="vc-stage" data-stage="${k}">
            ${i < CAT.order.length - 1 ? seg : ""}
            <div class="vc-node">${icon(s.ico)}<span class="vc-num">${pad2(i + 1)}</span></div>
            <div class="vc-card">
              <span class="vc-tag">${esc(ui.stage)} ${i + 1}</span>
              <h3>${esc(s.name)}</h3>
              ${s.line ? `<p class="vc-line">${esc(s.line)}</p>` : ""}
              <p class="vc-sum">${esc(s.sum)}</p>
              <div class="vc-leaves">${s.items.map(leaf).join("")}</div>
            </div>
          </li>`;
        }).join("")}
        </ol>
        <div class="vc-band">
          <span class="vc-band-ico">${icon(st.change.ico)}</span>
          <div><small>${esc(ui.runsAcross)}</small><h3>${esc(st.change.name)}</h3><p>${esc(st.change.sum)}</p></div>
          <div class="vc-band-leaves">${st.change.items.map(leaf).join("")}</div>
        </div>
      </div>`);

    // more platforms (next to the SAP / Odoo / EcoPro cards)
    mount("more", ["d365", "maximo"].filter((id) => CAT.items[id]).map((id) => {
      const it = CAT.items[id];
      return `
      <article class="more-card" style="--c:${it.c}">
        <span class="sol-tag">${esc(it.t)}</span>
        <span class="more-name">${esc(it.n)}</span>
        <h4 class="more-hero">${heroLines(it)}</h4>
        <p>${esc(it.hero.body)}</p>
        <div class="more-foot">
          <small><b>${esc(ui.bestFor)}</b>${esc(it.b)}</small>
          <button type="button" class="btn btn-light btn-sm magnetic" data-item="${id}"><span>${esc(ui.details)}</span>${icon("i-arrow", "flip")}</button>
        </div>
      </article>`;
    }).join(""));

    // ERP lifecycle
    const pf = st.platforms;
    mount("lc-intro", `
      <p class="lc-line" data-reveal>${esc(pf.line)}</p>
      <p class="lead" data-reveal>${esc(pf.sum)}</p>
      <p class="lead" data-reveal>${esc(pf.sum2)}</p>
      <div class="lc-platforms" data-reveal><h4>${esc(ui.platforms)}</h4><div class="pchips">${pf.items.map(pchip).join("")}</div></div>`);
    mount("lc-steps", `<ol>${pf.svc.map(([n, d], i) => `
      <li class="lc-step">
        ${i < pf.svc.length - 1 ? seg : ""}
        <span class="lc-dot">${pad2(i + 1)}</span>
        <div class="lc-body"><h3>${esc(n)}</h3><p>${esc(d)}</p></div>
      </li>`).join("")}</ol>`);

    // master data
    const md = st.mdm;
    const mIds = md.items.filter((id) => /^m\d/.test(id));
    const mExtra = md.items.filter((id) => !/^m\d/.test(id));
    mount("mdm", `
      <div class="mdm-visual" aria-hidden="true">
        <svg class="mdm-svg" viewBox="0 0 400 330">
          <rect class="mdm-frame" x="86" y="56" width="228" height="188" rx="18"/>
          <g class="mdm-dots"></g>
          <g class="mdm-tagline"><rect class="mdm-badge" x="90" y="266" width="220" height="40" rx="20"/><text class="mdm-label" x="200" y="291" text-anchor="middle">${esc(ui.golden)}</text></g>
        </svg>
      </div>
      <div class="mdm-copy">
        <span class="tag-pill tag-pill--dark" data-reveal>${esc(ui.stage)} 3 · ${esc(md.name)}</span>
        <h3 class="mdm-line" data-reveal>${lineHTML(md.line)}</h3>
        <p class="lead" data-reveal>${esc(md.sum)}</p>
        <div class="md-list">${mIds.map((id, i) => `
          <button type="button" class="md-row" data-item="${id}">
            <span class="md-n">${pad2(i + 1)}</span>
            <span class="md-txt"><b>${esc(CAT.items[id].n)}</b><small>${icon("i-check")}<span>${esc(CAT.items[id].o)}</span></small></span>
            ${icon("i-arrow", "flip")}
          </button>`).join("")}</div>
        ${mExtra.length ? `<div class="md-also"><span>${esc(ui.related)}</span>${mExtra.map(rchip).join("")}</div>` : ""}
      </div>`);
    // 35 records: drawn in their final grid; the scattered start values live in data-* for the scroll animation
    const dotsG = $(".mdm-dots");
    if (dotsG) {
      const NS = "http://www.w3.org/2000/svg";
      const palette = ["#3BADFF", "#7C5CFF", "#12B886", "#FFB020", "#FF5C8A", "#00D1C1"];
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          const dot = document.createElementNS(NS, "circle");
          dot.setAttribute("cx", 110 + c * 30);
          dot.setAttribute("cy", 82 + r * 34);
          dot.setAttribute("r", 5);
          dot.dataset.sx = (16 + rnd() * 368).toFixed(1);
          dot.dataset.sy = (16 + rnd() * 296).toFixed(1);
          dot.dataset.sr = (2.5 + rnd() * 6).toFixed(1);
          dot.dataset.sc = palette[Math.floor(rnd() * palette.length)];
          dotsG.appendChild(dot);
        }
      }
    }

    // AI & data-driven decisions
    const ai = st.ai;
    const kvIco = ["i-chart", "i-pulse", "i-gear", "i-users"];
    mount("ai", `
      <div class="ai-head">
        <span class="tag-pill tag-pill--dark" data-reveal>${esc(ui.stage)} 5 · ${esc(ai.name)}</span>
        <h3 class="ai-line" data-reveal>${lineHTML(ai.line)}</h3>
        <p class="lead" data-reveal>${esc(ai.sum)}</p>
      </div>
      <div class="ladder">
        <svg class="ladder-arrow" viewBox="0 0 100 330" preserveAspectRatio="none" aria-hidden="true"><path d="M12.5 210 L87.5 30"/></svg>
        ${CAT.val.map(([name, q, what, tech], i) => `
        <div class="rung" style="--h:${i + 1}">
          <div class="rung-txt"><h4>${esc(name)}</h4><p class="rung-q">${esc(q)}</p><p>${esc(what)}</p><small>${esc(tech)}</small></div>
          <div class="rung-bar"><b>${pad2(i + 1)}</b></div>
        </div>`).join("")}
      </div>
      <div class="ai-detail">
        <div class="ai-paras">${ai.paras.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}</div>
        <div class="kv">${ai.kv.map(([h, p], i) => `<div class="kv-item">${icon(kvIco[i % kvIco.length])}<h4>${esc(h)}</h4><p>${esc(p)}</p></div>`).join("")}</div>
      </div>
      <p class="ai-close">${esc(ai.close)}</p>
      <p class="ai-tools-title" data-reveal>${esc(ui.tools)}</p>
      <div class="ai-tools">${ai.items.filter((id) => CAT.items[id]).map((id) => {
        const it = CAT.items[id];
        return `
        <article class="tool" style="--c:${it.c}">
          <small>${esc(it.t)}</small>
          <h3>${esc(it.n)}</h3>
          <div class="tool-hero">${heroLines(it)}</div>
          <p>${esc(it.hero.sub)}</p>
          <button type="button" class="tool-more" data-item="${id}">${esc(ui.details)} ${icon("i-arrow", "flip")}</button>
        </article>`;
      }).join("")}</div>`);

    // industries
    const indLabel = $('[data-i18n="ind.eyebrow"]');
    mount("industries", `
      <div class="ind-tabs" role="tablist" aria-label="${esc(indLabel ? indLabel.textContent : "Industries")}">
        ${CAT.ind.map((d, i) => `<button type="button" class="ind-tab" role="tab" id="tab-${d.k}" aria-controls="panel-${d.k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon("ind-" + d.k)}<span>${esc(d.n)}</span></button>`).join("")}
      </div>
      <div class="ind-stage">${CAT.ind.map((d, i) => `
        <div class="ind-panel${i === 0 ? " is-active" : ""}" role="tabpanel" id="panel-${d.k}" aria-labelledby="tab-${d.k}"${i ? ' aria-hidden="true"' : ""}>
          <div class="ind-intro"><span class="ind-ico">${icon("ind-" + d.k)}</span><h3>${esc(d.n)}</h3><p>${esc(d.line)}</p></div>
          <div class="ind-col ind-col--p"><h4>${esc(ui.challenges)}</h4><ul>${d.p.map((x) => `<li>${icon("i-x")}<span>${esc(x)}</span></li>`).join("")}</ul></div>
          <div class="ind-col ind-col--s"><h4>${esc(ui.solve)}</h4><ul>${d.s.map((x) => `<li>${icon("i-check")}<span>${esc(x)}</span></li>`).join("")}</ul></div>
          <div class="ind-rec"><h4>${esc(ui.recommended)}</h4>${d.r.filter((id) => CAT.items[id]).map(rchip).join("")}</div>
        </div>`).join("")}
      </div>`);
  }

  /* ---------------- catalogue: industries tabs ---------------- */

  function initIndustries() {
    const tabs = $$(".ind-tab");
    if (!tabs.length) return;
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const anim = hasGSAP && !reduce;
    let current = 0;

    const select = (i, focus) => {
      if (i === current) return;
      const prev = panels[current];
      const next = panels[i];
      current = i;
      tabs.forEach((tab, j) => { tab.setAttribute("aria-selected", String(j === i)); tab.tabIndex = j === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      prev.setAttribute("aria-hidden", "true");
      next.removeAttribute("aria-hidden");
      if (!anim) { prev.classList.remove("is-active"); next.classList.add("is-active"); return; }

      const parts = $$(".ind-intro > *, .ind-col h4, .ind-col li, .ind-rec > *", next);
      gsap.killTweensOf([prev, next, ...parts]);
      next.classList.add("is-active");
      gsap.to(prev, { autoAlpha: 0, y: -14, duration: 0.25, ease: "power2.in", onComplete: () => { if (panels[current] !== prev) prev.classList.remove("is-active"); } });
      gsap.fromTo(next, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", delay: 0.12 });
      gsap.fromTo(parts, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out", stagger: 0.025, delay: 0.18 });
      gsap.fromTo($(".ind-ico", next), { rotation: -60, scale: 0.4 }, { rotation: 0, scale: 1, duration: 0.9, ease: "back.out(2)", delay: 0.18 });
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", (e) => {
        const fwd = isRTL ? "ArrowLeft" : "ArrowRight";
        const bwd = isRTL ? "ArrowRight" : "ArrowLeft";
        let n = null;
        if (e.key === fwd) n = (i + 1) % tabs.length;
        else if (e.key === bwd) n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
  }

  /* ---------------- catalogue: details drawer ---------------- */

  function initDrawer() {
    const root = $(".drawer");
    if (!root || !CAT) return;
    const panel = $(".drawer-panel", root);
    const body = $(".drawer-body", root);
    const tag = $(".drawer-tag", root);
    const backBtn = $("[data-drawer-back]", root);
    const backdrop = $(".drawer-backdrop", root);
    const closeBtn = $(".drawer-close", root);
    const ui = CAT.ui;
    const anim = hasGSAP && !reduce;
    const off = isRTL ? -100 : 100;
    const interestFor = (id) =>
      ({ sap: "SAP", d365: "Dynamics 365", odoo: "Odoo", ecopro: "EcoPro", maximo: "IBM", watsonx: "IBM", cognos: "IBM", powerbi: "Data & AI" }[id] ||
      (/^m\d/.test(id) ? "Data & AI" : "Consulting"));

    $(".drawer-back-label", root).textContent = ui.back;
    closeBtn.setAttribute("aria-label", ui.close);
    if (anim) { gsap.set(panel, { xPercent: off }); gsap.set(backdrop, { autoAlpha: 0 }); }

    let stack = [];
    let isOpen = false;
    let lastFocus = null;

    const list = (arr, numbered) => `<ul class="dr-list">${arr.map((x, i) => `<li>${numbered ? `<b>${pad2(i + 1)}</b>` : icon("i-check")}<span>${esc(x)}</span></li>`).join("")}</ul>`;

    const render = (id) => {
      const it = CAT.items[id];
      let h = "";
      if (it.hero) {
        h += `<header class="dr-hero" style="--c:${it.c || "#3badff"}">
          <span class="tag-pill">${esc(it.n)}</span>${it.own ? ` <span class="tag-pill">${esc(ui.ownProduct)}</span>` : ""}
          <h2 id="drawer-title">${it.hero.h.map((l) => `<span>${esc(l)}</span>`).join(" ")}</h2>
          <p class="dr-sub">${esc(it.hero.sub)}</p>
          <p class="dr-body">${esc(it.hero.body)}</p>
        </header>`;
        if (it.s) h += `<p class="dr-sum">${esc(it.s)}</p>`;
      } else {
        h += `<h2 class="dr-title" id="drawer-title">${esc(it.n)}</h2><p class="dr-sum">${esc(it.s)}</p>`;
      }
      if (it.ben) h += `<section class="dr-sec"><h3>${esc(it.benH || ui.whatYouGet)}</h3><div class="dr-ben">${it.ben.map(([ic, ttl, txt]) => `<div>${icon("i-" + ic)}<h4>${esc(ttl)}</h4><p>${esc(txt)}</p></div>`).join("")}</div></section>`;
      if (it.g) h += `<section class="dr-sec"><h3>${esc(it.h || ui.whatYouGet)}</h3>${list(it.g, it.num)}</section>`;
      if (it.o) h += `<div class="dr-box dr-box--out"><small>${esc(ui.outcome)}</small><p>${esc(it.o)}</p></div>`;
      if (it.b) h += `<div class="dr-box"><small>${esc(ui.bestFor)}</small><p>${esc(it.b)}</p></div>`;
      const rel = (it.r || []).filter((r) => CAT.items[r]);
      if (rel.length) h += `<section class="dr-sec"><h3>${esc(ui.related)}</h3><div class="dr-rel">${rel.map((r) => `<button type="button" class="rchip" data-item="${r}">${esc(itemName(r))}</button>`).join("")}</div></section>`;
      h += `<div class="dr-cta">
        <button type="button" class="btn btn-primary" data-drawer-contact="${id}"><span>${esc(ui.cta)}</span>${icon("i-arrow", "flip")}</button>
        ${it.url ? `<a class="btn btn-light" href="${it.url}" target="_blank" rel="noopener"><span>${esc(ui.visit)}</span>${icon("i-arrow-ur")}</a>` : ""}
      </div>`;
      body.innerHTML = h;
      body.scrollTop = 0;
      tag.textContent = it.t || "";
      backBtn.hidden = stack.length < 2;
    };

    const enter = (fromX) => {
      if (!anim) return;
      gsap.fromTo([...body.children], fromX ? { x: fromX, autoAlpha: 0 } : { y: 24, autoAlpha: 0 },
        { x: 0, y: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out", stagger: 0.045, delay: fromX ? 0.12 : 0, overwrite: true });
    };

    // swap the content inside an open drawer (related links, back)
    const show = (id) => {
      if (!anim) { render(id); return; }
      gsap.to([...body.children], { autoAlpha: 0, y: -12, duration: 0.2, ease: "power2.in", overwrite: true, onComplete: () => { render(id); enter(); } });
    };

    const open = (id) => {
      if (!CAT.items[id]) return;
      if (isOpen) { stack.push(id); show(id); return; }
      isOpen = true;
      stack = [id];
      lastFocus = document.activeElement;
      render(id);
      root.classList.add("is-open");
      root.setAttribute("aria-hidden", "false");
      const sm = window.ScrollSmoother && ScrollSmoother.get();
      if (sm) sm.paused(true); else html.classList.add("drawer-lock");
      if (anim) {
        gsap.to(backdrop, { autoAlpha: 1, duration: 0.5, ease: "power2.out", overwrite: true });
        gsap.to(panel, { xPercent: 0, duration: 0.85, ease: "expo.out", overwrite: true });
        enter(isRTL ? -60 : 60);
      }
      closeBtn.focus({ preventScroll: true });
    };

    const close = (after) => {
      if (!isOpen) return;
      isOpen = false;
      root.setAttribute("aria-hidden", "true");
      const sm = window.ScrollSmoother && ScrollSmoother.get();
      if (sm) sm.paused(false);
      html.classList.remove("drawer-lock");
      const done = () => root.classList.remove("is-open");
      if (anim) {
        gsap.to(backdrop, { autoAlpha: 0, duration: 0.45, ease: "power2.inOut", overwrite: true });
        gsap.to(panel, { xPercent: off, duration: 0.6, ease: "expo.inOut", overwrite: true, onComplete: done });
      } else done();
      if (typeof after === "function") after();
      else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    // "Discuss this with an expert": pre-fill the form, then glide to it
    const toContact = (id) => {
      const form = $(".contact-form");
      const it = CAT.items[id];
      if (form && it) {
        const radio = form.querySelector(`input[name="interest"][value="${interestFor(id)}"]`);
        if (radio) radio.checked = true;
        const msg = form.elements.message;
        if (msg && !msg.value.trim()) { msg.value = ui.interestMsg + it.n; msg.classList.remove("is-invalid"); }
      }
      close(() => {
        const target = $("#contact");
        const sm = window.ScrollSmoother && ScrollSmoother.get();
        if (sm) sm.scrollTo(target, true, "top top");
        else if (anim && window.ScrollToPlugin) gsap.to(window, { scrollTo: { y: target, autoKill: true }, duration: 1.2, ease: "expo.inOut" });
        else target.scrollIntoView();
        const first = form && form.elements.name;
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 1300);
      });
    };

    document.addEventListener("click", (e) => {
      const t = e.target;
      if (!t.closest) return;
      const contact = t.closest("[data-drawer-contact]");
      if (contact) { e.preventDefault(); toContact(contact.dataset.drawerContact); return; }
      if (t.closest("[data-drawer-close]")) { close(); return; }
      if (t.closest("[data-drawer-back]")) {
        if (stack.length > 1) { stack.pop(); show(stack[stack.length - 1]); }
        return;
      }
      const trigger = t.closest("[data-item]");
      if (trigger) { e.preventDefault(); open(trigger.dataset.item); }
    });

    // keep wheel / touch scrolling inside the drawer
    const guard = (e) => { if (isOpen && !e.target.closest(".drawer-body")) e.preventDefault(); };
    root.addEventListener("wheel", guard, { passive: false });
    root.addEventListener("touchmove", guard, { passive: false });

    document.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      const focusables = $$("button, a[href]", panel).filter((el) => !el.hidden && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* EcoPro pricing: monthly / annual switch (works with or without GSAP) */
  function initPricing() {
    const opts = $$(".billing-opt");
    if (!opts.length) return;
    const set = (period) => {
      opts.forEach((b) => {
        const on = b.dataset.billing === period;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      $$(".plan-price b").forEach((el) => { el.textContent = el.dataset[period]; });
      $$(".plan-was").forEach((el) => { el.hidden = period !== "year"; });
      $$(".plan-billed").forEach((el) => { el.textContent = t(period === "year" ? "price.billedYear" : "price.billedMonth"); });
    };
    opts.forEach((b) => b.addEventListener("click", () => set(b.dataset.billing)));
  }

  function initOfficeLinks() {
    // keep phone numbers readable LTR inside RTL layout
    $$('.office-links a[href^="tel:"]').forEach((a) => a.setAttribute("dir", "ltr"));
  }

  function initForm() {
    const form = $(".contact-form");
    if (!form) return;
    const status = $(".form-status", form);
    const label = (key) => { const el = $(`[data-i18n="${key}"]`, form); return el ? el.textContent.trim() : key; };
    form.addEventListener("input", (e) => e.target.classList && e.target.classList.remove("is-invalid"));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const company = form.elements.company.value.trim();
      const email = form.elements.email.value.trim();
      const phone = form.elements.phone.value.trim();
      const message = form.elements.message.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      form.elements.name.classList.toggle("is-invalid", !name);
      form.elements.email.classList.toggle("is-invalid", !emailOk);
      form.elements.message.classList.toggle("is-invalid", !message);

      if (!name || !emailOk || !message) {
        status.textContent = t("f.err");
        status.className = "form-status is-error";
        if (window.gsap && !reduce) gsap.fromTo(form, { x: -10 }, { x: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        return;
      }

      const checked = form.querySelector('input[name="interest"]:checked');
      const interest = checked ? checked.nextElementSibling.textContent.trim() : "";
      const officeSel = form.elements.office;
      const office = officeSel.options[officeSel.selectedIndex].textContent.trim();
      const to = officeSel.value === "sa" ? "info@ecotech-efad.com" : "info@ecotechq8.com";
      const subject = `${t("mail.subject")} — ${interest} — ${company || name}`;
      const lines = [`${label("f.name")}: ${name}`];
      if (company) lines.push(`${label("f.company")}: ${company}`);
      lines.push(`${label("f.email")}: ${email}`);
      if (phone) lines.push(`${label("f.phone")}: ${phone}`);
      lines.push(`${t("mail.interest")}: ${interest}`, `${t("mail.office")}: ${office}`, "", message);
      const body = lines.join("\n");

      if (concept) { // the concept preview never sends anything: point to the real address instead
        status.textContent = t("f.demo").replace("{to}", to);
        status.className = "form-status is-ok";
        return;
      }
      status.textContent = t("f.ok");
      status.className = "form-status is-ok";
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
