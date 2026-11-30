/* =========================================================
   Amin Dehnavi — Hero + Smooth Scroll + Trendy About JS
   Pure Vanilla JS (No Node.js, ready for regular hosting)
   ========================================================= */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("amin_v3_lang") || "fa",
    theme: localStorage.getItem("amin_v3_theme") || "dark",
    activePillar: "ui",
    activeService: "fullstack",
    projectCat: "all",
    activeProject: "dehyar",
    activeLayer: "ui-layer"
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const els = {
    html: document.documentElement,
    langToggle: $("#langToggle"),
    langLabel: $("#langLabel"),
    themeToggle: $("#themeToggle"),
    floatingCodeLayer: $("#floatingCodeLayer"),
    microFlyField: $("#microFlyField"),
    heroSection: $("#hero"),
    heroStage: $("#heroStage"),
    heroTypedText: $("#heroTypedText"),
    typeCursor: $("#typeCursor"),
    heroNameReveal: document.querySelector(".name-reveal"),
    heroSub: document.querySelector(".hero-sub"),
    heroCtaWrap: document.querySelector(".hero-cta-wrap"),
    scrollCue: $("#scrollCue"),
    aboutSection: $("#about"),
    servicesSection: $("#services"),
    projectsSection: $("#projects"),
    experienceSection: $("#experience"),
    archSelector: $("#archSelector"),
    archCanvas: $("#archCanvas"),
    projFilters: $("#projFilters"),
    projSelector: $("#projSelector"),
    projMonitor: $("#projMonitor"),
    stackLayers: $("#stackLayers"),
    journeyWrap: $("#journeyWrap"),
    journeyRailFill: $("#journeyRailFill"),
    journeyList: $("#journeyList"),
    eduItems: $("#eduItems"),
    certItems: $("#certItems"),
    contactSection: $("#contact"),
    contactChannels: $("#contactChannels"),
    serviceSelect: $("#serviceSelect"),
    contactForm: $("#contactForm"),
    formFeedback: $("#formFeedback"),
    mobileMenuBtn: $("#mobileMenuBtn"),
    mobileDrawer: $("#mobileDrawer"),
    cmdTrigger: $("#cmdTrigger"),
    footerCmdBtn: $("#footerCmdBtn"),
    cmdModal: $("#cmdModal"),
    cmdInput: $("#cmdInput"),
    cmdList: $("#cmdList"),
    cmdClose: $("#cmdClose"),
    toastMsg: $("#toastMsg"),
    focusTabs: $("#focusTabs"),
    focusPanel: $("#focusPanel"),
    profileTiltCard: $("#profileTiltCard"),
    navLinks: $$("[data-section-link]")
  };

  let typeTimer = null;

  /* ---------------------------------------------------------
     Hero Typewriter Animation -> Followed by Name Reveal
     --------------------------------------------------------- */
  function runHeroTypewriter(text) {
    if (!els.heroTypedText) return;
    clearTimeout(typeTimer);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealRest = () => {
      els.heroNameReveal?.classList.add("is-visible");
      els.heroSub?.classList.add("is-visible");
      els.heroCtaWrap?.classList.add("is-visible");
      if (els.typeCursor) {
        setTimeout(() => els.typeCursor?.classList.add("idle"), 900);
      }
    };

    if (prefersReduced) {
      els.heroTypedText.textContent = text;
      revealRest();
      return;
    }

    els.heroTypedText.textContent = "";
    els.heroTypedText.setAttribute("aria-label", text);
    els.typeCursor?.classList.remove("idle");
    els.heroNameReveal?.classList.remove("is-visible");
    els.heroSub?.classList.remove("is-visible");
    els.heroCtaWrap?.classList.remove("is-visible");

    let idx = 0;
    const typeNext = () => {
      idx += 1;
      els.heroTypedText.textContent = text.slice(0, idx);
      if (idx < text.length) {
        const ch = text[idx - 1];
        const delay = ch === " " ? 42 : 68;
        typeTimer = setTimeout(typeNext, delay);
      } else {
        typeTimer = setTimeout(revealRest, 220);
      }
    };

    typeTimer = setTimeout(typeNext, 260);
  }

  /* ---------------------------------------------------------
     Theme & Language Switching
     --------------------------------------------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    localStorage.setItem("amin_v3_theme", theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#050507" : "#ffffff");
    }

    const themeText = els.themeToggle?.querySelector(".theme-text");
    if (themeText) {
      const key = theme === "dark" ? "nav.themeLight" : "nav.themeDark";
      themeText.textContent = DATA.i18n[state.lang][key];
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("amin_v3_lang", lang);

    const isFa = lang === "fa";
    els.html.setAttribute("lang", lang);
    els.html.setAttribute("dir", isFa ? "rtl" : "ltr");
    document.title = isFa
      ? "امین دهنوی | سازنده دنیای دیجیتال"
      : "Amin Dehnavi | Builder of Digital Worlds";

    if (els.langLabel) els.langLabel.textContent = isFa ? "EN" : "FA";

    const dict = DATA.i18n[lang];
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    // Preserve highlighted "امین دهنوی" / "Amin Dehnavi" inside About lead when switching
    const leadEl = document.querySelector('[data-i18n="about.lead"]');
    if (leadEl) {
      leadEl.innerHTML = isFa
        ? `من <mark class="hl-soft">امین دهنوی</mark> هستم؛ یک <strong>سازنده دیجیتال</strong> که محصولات وب و اپلیکیشن را به‌صورت <strong>فول‌استک</strong> — از معماری رابط کاربری مدرن با React و Next.js تا منطق سرور، دیتابیس و ادغام هوش مصنوعی (LLM) — خلق می‌کنم.`
        : `I'm <mark class="hl-soft">Amin Dehnavi</mark> — a <strong>Digital Builder</strong> crafting end-to-end <strong>Full-Stack</strong> web products and apps, from sleek React &amp; Next.js interfaces to back-end APIs, databases, and real AI / LLM integration.`;
    }

    // Preserve accented span in About title & Services title
    const titleEl = document.querySelector('[data-i18n="about.heading"]');
    if (titleEl) {
      titleEl.innerHTML = isFa
        ? `ایده‌ها را به تجربه‌های <span class="title-highlight">زنده و هوشمند</span> تبدیل می‌کنم`
        : `Turning bold ideas into <span class="title-highlight">living, intelligent</span> digital products`;
    }

    const srvTitleEl = document.querySelector('[data-i18n="services.heading"]');
    if (srvTitleEl) {
      srvTitleEl.innerHTML = isFa
        ? `چطور ایده شما را <span class="title-highlight">مهندسی و پیاده‌سازی</span> می‌کنم؟`
        : `How I <span class="title-highlight">architect &amp; build</span> your digital product`;
    }

    const projTitleEl = document.querySelector('[data-i18n="projects.heading"]');
    if (projTitleEl) {
      projTitleEl.innerHTML = isFa
        ? `محصولاتی که در <span class="title-highlight">دنیای واقعی</span> اجرا شده‌اند`
        : `Digital products built for <span class="title-highlight">real-world</span> scale`;
    }

    const expTitleEl = document.querySelector('[data-i18n="exp.heading"]');
    if (expTitleEl) {
      expTitleEl.innerHTML = isFa
        ? `اکوسیستم فنی و <span class="title-highlight">مسیر رشد</span> من`
        : `Technical stack &amp; <span class="title-highlight">career journey</span>`;
    }

    const contactTitleEl = document.querySelector('[data-i18n="contact.heading"]');
    if (contactTitleEl) {
      contactTitleEl.innerHTML = isFa
        ? `بیایید پروژه بعدی را <span class="title-highlight">با هم بسازیم</span>`
        : `Let's build your next project <span class="title-highlight">together</span>`;
    }

    applyTheme(state.theme);
    renderFocusPillar();
    renderServicesBlueprint();
    renderProjectsSpotlight();
    renderExperienceSection();
    renderContactSection();
    runHeroTypewriter(dict["hero.title"]);
  }

  /* ---------------------------------------------------------
     Floating Sparse Code Snippets + Hero Micro Icons
     --------------------------------------------------------- */
  function renderBackgroundCode() {
    if (!els.floatingCodeLayer || !DATA.bgCodeSnippets) return;
    els.floatingCodeLayer.innerHTML = DATA.bgCodeSnippets
      .map(
        (sn) => `
          <div class="bg-code-snippet"
               data-mobile-hide="${sn.mobileHide}"
               style="top:${sn.top};left:${sn.left};--cdur:${sn.dur};--cdelay:${sn.delay};--cx:${sn.cx};--cy:${sn.cy};">
            ${sn.html}
          </div>
        `
      )
      .join("");
  }

  function renderMicroIcons() {
    if (!els.microFlyField) return;
    els.microFlyField.innerHTML = DATA.microIcons
      .map(
        (ic) => `
          <div class="micro-icon-wrap"
               data-depth="${ic.depth}"
               data-mobile-hide="${ic.mobileHide}"
               style="top:${ic.top};left:${ic.left};">
            <div class="micro-icon"
                 style="--sz:${ic.size}px;--brand:${ic.color};--dur:${ic.dur};--delay:${ic.delay};--tx1:${ic.tx1};--ty1:${ic.ty1};--tx2:${ic.tx2};--ty2:${ic.ty2};">
              ${ic.svg}
              <span class="micro-tip">${ic.name}</span>
            </div>
          </div>
        `
      )
      .join("");
  }

  function setupHeroParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !els.microFlyField) return;

    let tx = 0;
    let ty = 0;
    let rafId = null;

    const renderFrame = () => {
      els.microFlyField.querySelectorAll(".micro-icon-wrap").forEach((wrap) => {
        const depth = Number(wrap.getAttribute("data-depth")) || 16;
        wrap.style.transform = `translate3d(${(tx * depth).toFixed(1)}px, ${(ty * depth).toFixed(1)}px, 0)`;
      });
      rafId = null;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (window.innerWidth < 768) return;
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!rafId) rafId = requestAnimationFrame(renderFrame);
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------
     Smooth Scroll-Linked Transition: Hero -> About
     --------------------------------------------------------- */
  function setupScrollChoreography() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scrollRaf = null;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight || 800;
        const progress = Math.min(Math.max(y / (vh * 0.85), 0), 1);

        if (!prefersReduced && els.heroStage && els.scrollCue) {
          const scale = 1 - progress * 0.06;
          const opacity = 1 - progress * 0.85;
          const shift = progress * -28;
          els.heroStage.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          els.heroStage.style.opacity = String(Math.max(opacity, 0.15));
          els.scrollCue.style.opacity = String(Math.max(1 - progress * 2.5, 0));
        }

        // Update active header nav pill & scroll-drawn journey line
        const aboutTop = els.aboutSection ? els.aboutSection.offsetTop - vh * 0.42 : vh;
        const servicesTop = els.servicesSection ? els.servicesSection.offsetTop - vh * 0.42 : vh * 2;
        const projectsTop = els.projectsSection ? els.projectsSection.offsetTop - vh * 0.42 : vh * 3;
        const expTop = els.experienceSection ? els.experienceSection.offsetTop - vh * 0.42 : vh * 4;
        const contactTop = els.contactSection ? els.contactSection.offsetTop - vh * 0.48 : vh * 5;
        let current = "hero";
        if (y >= contactTop) current = "contact";
        else if (y >= expTop) current = "experience";
        else if (y >= projectsTop) current = "projects";
        else if (y >= servicesTop) current = "services";
        else if (y >= aboutTop) current = "about";

        els.navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("data-section-link") === current);
        });

        updateJourneyScrollLine(vh);

        scrollRaf = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------
     About Section: Reveal + Animated Counters + Interactive Tabs
     --------------------------------------------------------- */
  function animateCounters() {
    $$(".counter").forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = Number(el.getAttribute("data-target")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      const start = performance.now();
      const duration = 900;

      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function setupAboutObservers() {
    const items = $$(".reveal-item");
    if (!items.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            if (entry.target.closest("#about")) {
              animateCounters();
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    items.forEach((el) => io.observe(el));
  }

  function renderFocusPillar() {
    if (!els.focusTabs || !els.focusPanel) return;
    const lang = state.lang;

    els.focusTabs.innerHTML = DATA.aboutPillars
      .map(
        (p) => `
          <button type="button"
                  class="focus-tab-btn ${state.activePillar === p.id ? "active" : ""}"
                  data-pillar-id="${p.id}"
                  role="tab"
                  aria-selected="${state.activePillar === p.id}">
            ${p[lang].tab}
          </button>
        `
      )
      .join("");

    const active = DATA.aboutPillars.find((p) => p.id === state.activePillar) || DATA.aboutPillars[0];
    const info = active[lang];
    els.focusPanel.innerHTML = `
      <h4>${info.title}</h4>
      <p>${info.desc}</p>
      <div class="focus-tags">
        ${info.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
    `;
  }

  function setupProfileTilt() {
    const card = els.profileTiltCard;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    card.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 960) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 9;
      const rotX = (0.5 - y) * 9;

      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ---------------------------------------------------------
     Section 3: Interactive Architecture Builder
     --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    if (!els.toastMsg) return;
    els.toastMsg.textContent = msg;
    els.toastMsg.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toastMsg.classList.remove("show"), 2600);
  }

  function scrollPreviewIntoViewMobile(el) {
    if (!el || window.innerWidth > 960) return;
    const headerOffset = 84;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function renderServicesBlueprint() {
    if (!els.archSelector || !els.archCanvas || !DATA.servicesBlueprint) return;
    const lang = state.lang;
    const isFa = lang === "fa";

    els.archSelector.innerHTML = DATA.servicesBlueprint
      .map((srv) => {
        const info = srv[lang];
        const active = state.activeService === srv.id;
        return `
          <button type="button"
                  class="arch-item ${active ? "active" : ""}"
                  data-arch-id="${srv.id}"
                  role="tab"
                  aria-selected="${active}">
            <div class="arch-item-main">
              <span class="arch-num">${srv.num}</span>
              <div>
                <h3>${info.title}</h3>
                <p>${info.short}</p>
              </div>
            </div>
            <span class="arch-arrow">${isFa ? "←" : "→"}</span>
          </button>
        `;
      })
      .join("");

    const selected =
      DATA.servicesBlueprint.find((s) => s.id === state.activeService) ||
      DATA.servicesBlueprint[0];
    const data = selected[lang];

    const flowHtml = data.layers
      .map(
        (layer, idx) => `
          <div class="bp-node" style="--nd-delay:${(idx * 0.09).toFixed(2)}s">
            <div class="bp-node-head">
              <span class="bp-dot"></span>
              <span class="bp-layer-title">${layer.label}</span>
            </div>
            <div class="bp-techs">
              ${layer.techs.map((t) => `<span>${t}</span>`).join("")}
            </div>
          </div>
          ${
            idx < data.layers.length - 1
              ? `<div class="bp-connector" aria-hidden="true"><div class="bp-line"></div></div>`
              : ""
          }
        `
      )
      .join("");

    els.archCanvas.innerHTML = `
      <div class="arch-canvas-inner">
        <div class="canvas-topbar">
          <span class="canvas-code">${data.code}</span>
          <span class="canvas-badge">${data.badge}</span>
        </div>

        <p class="canvas-summary">${data.summary}</p>

        <div class="blueprint-flow">
          ${flowHtml}
        </div>

        <div class="canvas-footer">
          <div class="canvas-outcomes">
            ${data.outcomes.map((o) => `<span>✓ ${o}</span>`).join("")}
          </div>
          <button type="button" class="canvas-cta" data-request-arch="${selected.id}">
            <span>${data.cta}</span>
            <span>${isFa ? "←" : "→"}</span>
          </button>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Section 4: Featured Projects Interactive Spotlight Stage
     --------------------------------------------------------- */
  function renderProjectsSpotlight() {
    if (!els.projFilters || !els.projSelector || !els.projMonitor || !DATA.projectsList) return;
    const lang = state.lang;
    const isFa = lang === "fa";

    els.projFilters.innerHTML = DATA.projectFilters[lang]
      .map(
        (f) => `
          <button type="button"
                  class="proj-filter-btn ${state.projectCat === f.id ? "active" : ""}"
                  data-proj-cat="${f.id}">
            ${f.label}
          </button>
        `
      )
      .join("");

    const filtered =
      state.projectCat === "all"
        ? DATA.projectsList
        : DATA.projectsList.filter((p) => p.cat === state.projectCat);

    if (!filtered.some((p) => p.id === state.activeProject) && filtered.length) {
      state.activeProject = filtered[0].id;
    }

    els.projSelector.innerHTML = filtered
      .map((proj) => {
        const info = proj[lang];
        const active = state.activeProject === proj.id;
        return `
          <button type="button"
                  class="proj-item ${active ? "active" : ""}"
                  data-proj-id="${proj.id}"
                  role="tab"
                  aria-selected="${active}">
            <div class="proj-item-left">
              <span class="proj-num">${proj.num}</span>
              <div>
                <h3>${info.title}</h3>
                <div class="proj-org-line">${info.org}</div>
              </div>
            </div>
            <span class="proj-year-pill">${proj.year[lang]}</span>
          </button>
        `;
      })
      .join("");

    renderProjectMonitor();
  }

  function renderProjectMonitor() {
    if (!els.projMonitor || !DATA.projectsList) return;
    const lang = state.lang;
    const isFa = lang === "fa";
    const selected =
      DATA.projectsList.find((p) => p.id === state.activeProject) || DATA.projectsList[0];
    const info = selected[lang];

    els.projMonitor.innerHTML = `
      <div class="monitor-inner">
        <div class="monitor-window">
          <div class="monitor-chrome">
            <div class="chrome-dots"><span></span><span></span><span></span></div>
            <span class="chrome-url">${selected.slug}</span>
          </div>
          <div class="monitor-mockup">
            <div class="mock-head-bar">
              <span class="mock-title-pill">${info.catLabel}</span>
              <span class="mock-status-tag">${selected.year[lang]}</span>
            </div>
            <div class="mock-grid">
              ${info.mockCards
                .map(
                  (c) => `
                    <div class="mock-card">
                      <small>${c.k}</small>
                      <strong>${c.v}</strong>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="monitor-meta-row">
          <h3 class="monitor-title">${info.title}</h3>
          <span class="monitor-cat">${info.org}</span>
        </div>

        <p class="monitor-desc">${info.desc}</p>

        <ul class="monitor-highlights">
          ${info.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>

        <div class="monitor-footer">
          <div class="monitor-tags">
            ${(lang === "en" && selected.stackEn ? selected.stackEn : selected.stack).map((t) => `<span>${t}</span>`).join("")}
          </div>
          ${
            selected.link
              ? `<a href="${selected.link}" target="_blank" rel="noopener noreferrer" class="monitor-link">
                   <span>${
                     selected.link.includes("github.com")
                       ? isFa
                         ? "مشاهده در GitHub"
                         : "View on GitHub"
                       : selected.link.includes("instagram.com")
                       ? isFa
                         ? "مشاهده در اینستاگرام"
                         : "View on Instagram"
                       : isFa
                       ? "مشاهده وب‌سایت"
                       : "Visit Live Site"
                   }</span>
                   <span>↗</span>
                 </a>`
              : `<span class="mock-status-tag">${isFa ? "پروژه اختصاصی / لینک به‌زودی" : "Custom Build / Link Soon"}</span>`
          }
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     Section 5: Full-Stack Layers & Scroll-Drawn Journey
     --------------------------------------------------------- */
  function renderExperienceSection() {
    const lang = state.lang;

    if (els.stackLayers && DATA.stackLayers) {
      els.stackLayers.innerHTML = DATA.stackLayers
        .map((layer) => {
          const info = layer[lang];
          const active = state.activeLayer === layer.id;
          return `
            <article class="layer-card ${active ? "active" : ""}" data-layer-id="${layer.id}" tabindex="0" role="button">
              <div class="layer-top">
                <span class="layer-num">${layer.num}</span>
                <span class="layer-tag">${layer.tag}</span>
              </div>
              <h3>${info.title}</h3>
              <p>${info.desc}</p>
              <div class="layer-pills">
                ${(lang === "en" && layer.skillsEn ? layer.skillsEn : layer.skills).map((s) => `<span>${s}</span>`).join("")}
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (els.journeyList && DATA.experiences) {
      els.journeyList.innerHTML = DATA.experiences
        .map((exp, idx) => {
          const d = exp[lang];
          return `
            <article class="journey-item ${idx === 0 ? "is-lit" : ""}">
              <div class="journey-top">
                <h3>${d.role}</h3>
                <span class="journey-period">${d.period}</span>
              </div>
              <div class="journey-company">${d.company}</div>
              <ul class="journey-bullets">
                ${d.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </article>
          `;
        })
        .join("");
    }

    if (els.eduItems && DATA.education) {
      els.eduItems.innerHTML = DATA.education
        .map((ed) => {
          const d = ed[lang];
          return `
            <div class="aside-entry">
              <strong>${d.degree}</strong>
              <span>${d.school}</span>
              <small>${d.period}</small>
            </div>
          `;
        })
        .join("");
    }

    if (els.certItems && DATA.certificates) {
      els.certItems.innerHTML = DATA.certificates
        .map((c) => {
          const d = c[lang];
          return `
            <div class="aside-entry">
              <strong>${d.title}</strong>
              <span>${d.org}</span>
              <small>${d.year}</small>
            </div>
          `;
        })
        .join("");
    }

    updateJourneyScrollLine(window.innerHeight || 800);
  }

  function updateJourneyScrollLine(vh) {
    if (!els.journeyWrap || !els.journeyRailFill) return;
    const rect = els.journeyWrap.getBoundingClientRect();
    const triggerY = vh * 0.68;
    const total = Math.max(rect.height, 1);
    const covered = Math.min(Math.max(triggerY - rect.top, 0), total);
    const pct = (covered / total) * 100;
    els.journeyRailFill.style.height = `${pct.toFixed(1)}%`;

    els.journeyList?.querySelectorAll(".journey-item").forEach((item, idx) => {
      const itemTop = item.getBoundingClientRect().top;
      item.classList.toggle("is-lit", idx === 0 || itemTop <= triggerY);
    });
  }

  /* ---------------------------------------------------------
     Bind Events & Boot
     --------------------------------------------------------- */
  function bindEvents() {
    els.themeToggle?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.langToggle?.addEventListener("click", () => {
      applyLanguage(state.lang === "fa" ? "en" : "fa");
    });

    els.focusTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pillar-id]");
      if (!btn) return;
      state.activePillar = btn.getAttribute("data-pillar-id");
      renderFocusPillar();
    });

    els.archSelector?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-arch-id]");
      if (!btn) return;
      state.activeService = btn.getAttribute("data-arch-id");
      renderServicesBlueprint();
      scrollPreviewIntoViewMobile(els.archCanvas);
    });

    els.archCanvas?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-request-arch]");
      if (!btn) return;
      const archId = btn.getAttribute("data-request-arch");
      const srv = DATA.servicesBlueprint.find((s) => s.id === archId);
      const title = srv ? srv[state.lang].title : "";

      if (els.serviceSelect && archId) {
        els.serviceSelect.value = archId;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      showToast(
        state.lang === "fa"
          ? `انتخاب شد: ${title} — جزئیات پروژه را بنویسید.`
          : `Selected: ${title} — Share your project brief below.`
      );
    });

    els.projFilters?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-cat]");
      if (!btn) return;
      state.projectCat = btn.getAttribute("data-proj-cat");
      renderProjectsSpotlight();
    });

    els.projSelector?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-id]");
      if (!btn) return;
      state.activeProject = btn.getAttribute("data-proj-id");
      renderProjectsSpotlight();
      scrollPreviewIntoViewMobile(els.projMonitor);
    });

    els.projSelector?.addEventListener("pointerenter", (e) => {
      if (window.innerWidth <= 960) return;
      const btn = e.target.closest("[data-proj-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-proj-id");
      if (id && id !== state.activeProject) {
        state.activeProject = id;
        els.projSelector.querySelectorAll(".proj-item").forEach((el) => {
          const isMatch = el.getAttribute("data-proj-id") === id;
          el.classList.toggle("active", isMatch);
          el.setAttribute("aria-selected", String(isMatch));
        });
        renderProjectMonitor();
      }
    }, true);

    els.stackLayers?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-layer-id]");
      if (!card) return;
      state.activeLayer = card.getAttribute("data-layer-id");
      els.stackLayers.querySelectorAll(".layer-card").forEach((el) => {
        el.classList.toggle("active", el.getAttribute("data-layer-id") === state.activeLayer);
      });
    });

    // Mobile Navigation Drawer
    els.mobileMenuBtn?.addEventListener("click", () => {
      const open = els.mobileDrawer.classList.toggle("open");
      els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
      els.mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    els.mobileDrawer?.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        els.mobileDrawer.classList.remove("open");
        els.mobileMenuBtn?.setAttribute("aria-expanded", "false");
        els.mobileDrawer.setAttribute("aria-hidden", "true");
      }
    });

    // Direct Contact Cards (Copy / External Link)
    els.contactChannels?.addEventListener("click", async (e) => {
      const card = e.target.closest(".channel-card");
      if (!card) return;
      const copyVal = card.getAttribute("data-copy");
      const hrefVal = card.getAttribute("data-href");

      if (copyVal) {
        try {
          await navigator.clipboard.writeText(copyVal);
          showToast(state.lang === "fa" ? `کپی شد: ${copyVal}` : `Copied: ${copyVal}`);
        } catch {
          showToast(copyVal);
        }
      } else if (hrefVal) {
        window.open(hrefVal, "_blank", "noopener,noreferrer");
      }
    });

    // Contact Form Submit
    els.contactForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const contact = $("#senderContact").value.trim();
      const service = els.serviceSelect?.selectedOptions[0]?.textContent || "";
      const message = $("#senderMessage").value.trim();

      if (!name || !contact || !message) {
        if (els.formFeedback) {
          els.formFeedback.textContent =
            state.lang === "fa"
              ? "لطفاً نام، راه ارتباطی و پیام خود را وارد کنید."
              : "Please fill in your name, contact info, and message.";
        }
        return;
      }

      const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nContact: ${contact}\nService: ${service}\n\n${message}`
      );

      if (els.formFeedback) {
        els.formFeedback.textContent =
          state.lang === "fa"
            ? "در حال باز کردن اپلیکیشن ایمیل شما..."
            : "Opening your email client...";
      }
      window.location.href = `mailto:amin1384dehnavi@gmail.com?subject=${subject}&body=${body}`;
    });

    // Command Palette (Ctrl + K / Cmd + K)
    els.cmdTrigger?.addEventListener("click", openCommandPalette);
    els.footerCmdBtn?.addEventListener("click", openCommandPalette);
    els.cmdClose?.addEventListener("click", closeCommandPalette);
    els.cmdModal?.addEventListener("click", (e) => {
      if (e.target === els.cmdModal) closeCommandPalette();
    });

    els.cmdInput?.addEventListener("input", () => {
      renderCommandList(els.cmdInput.value);
    });

    els.cmdList?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd-idx]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-cmd-idx"));
      runCommandAction(idx);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.cmdModal?.classList.contains("open")) closeCommandPalette();
        else openCommandPalette();
      } else if (e.key === "Escape") {
        closeCommandPalette();
      }
    });
  }

  /* ---------------------------------------------------------
     Section 6: Contact Section & Command Palette
     --------------------------------------------------------- */
  function renderContactSection() {
    const lang = state.lang;
    const isFa = lang === "fa";

    if (els.contactChannels && DATA.contactChannels) {
      els.contactChannels.innerHTML = DATA.contactChannels
        .map((c) => {
          const label = isFa ? c.faLabel : c.enLabel;
          const val = isFa && c.faValue ? c.faValue : c.value;
          const isRtlVal = Boolean(isFa && c.faValue);
          const hint = c.copy
            ? isFa
              ? "کلیک برای کپی"
              : "Click to copy"
            : c.href
            ? isFa
              ? "باز کردن ↗"
              : "Open ↗"
            : "";

          return `
            <button type="button"
                    class="channel-card ${c.span2 ? "span-2" : ""}"
                    data-copy="${c.copy ? c.value : ""}"
                    data-href="${!c.copy && c.href ? c.href : ""}">
              <span class="channel-label">${label}</span>
              <strong class="channel-val ${isRtlVal ? "rtl-val" : ""}">${val}</strong>
              ${hint ? `<span class="channel-hint">${hint}</span>` : ""}
            </button>
          `;
        })
        .join("");
    }

    if (els.serviceSelect && DATA.servicesBlueprint) {
      const options = DATA.servicesBlueprint.map(
        (srv) => `<option value="${srv.id}">${srv[lang].title}</option>`
      );
      options.push(
        `<option value="content">${
          isFa ? "تولید محتوای تصویری و ویدیویی" : "Visual & Video Content Production"
        }</option>`
      );
      els.serviceSelect.innerHTML = options.join("");
    }
  }

  let filteredCmds = [];
  function getCommandItems() {
    const isFa = state.lang === "fa";
    return [
      { label: isFa ? "پرش به بخش شروع" : "Go to Hero", hint: "#hero", run: () => location.assign("#hero") },
      { label: isFa ? "پرش به درباره من" : "Go to About", hint: "#about", run: () => location.assign("#about") },
      { label: isFa ? "پرش به خدمات و معماری" : "Go to Services", hint: "#services", run: () => location.assign("#services") },
      { label: isFa ? "پرش به پروژه‌ها و تولید محتوا" : "Go to Projects & Content", hint: "#projects", run: () => location.assign("#projects") },
      { label: isFa ? "پرش به مسیر و مهارت‌ها" : "Go to Journey & Stack", hint: "#experience", run: () => location.assign("#experience") },
      { label: isFa ? "پرش به تماس و سفارش" : "Go to Contact", hint: "#contact", run: () => location.assign("#contact") },
      {
        label: isFa ? "تغییر تم (دارک / لایت)" : "Toggle Dark / Light Theme",
        hint: "THEME",
        run: () => applyTheme(state.theme === "dark" ? "light" : "dark")
      },
      {
        label: isFa ? "تغییر زبان به انگلیسی (EN)" : "Switch Language to Persian (FA)",
        hint: "LANG",
        run: () => applyLanguage(state.lang === "fa" ? "en" : "fa")
      },
      {
        label: isFa ? "کپی ایمیل: amin1384dehnavi@gmail.com" : "Copy Email",
        hint: "COPY",
        run: async () => {
          try {
            await navigator.clipboard.writeText("amin1384dehnavi@gmail.com");
          } catch {}
          showToast(isFa ? "ایمیل کپی شد!" : "Email copied!");
        }
      },
      {
        label: isFa ? "باز کردن تلگرام (@amindehnavi1384)" : "Open Telegram",
        hint: "↗",
        run: () => window.open("https://t.me/amindehnavi1384", "_blank", "noopener,noreferrer")
      }
    ];
  }

  function renderCommandList(query = "") {
    if (!els.cmdList) return;
    const q = query.trim().toLowerCase();
    filteredCmds = getCommandItems().filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
    els.cmdList.innerHTML = filteredCmds
      .map(
        (item, idx) => `
          <button type="button" class="cmd-item" data-cmd-idx="${idx}">
            <span>${item.label}</span>
            <small>${item.hint}</small>
          </button>
        `
      )
      .join("");
  }

  function openCommandPalette() {
    if (!els.cmdModal) return;
    els.cmdModal.classList.add("open");
    els.cmdModal.setAttribute("aria-hidden", "false");
    if (els.cmdInput) {
      els.cmdInput.value = "";
      renderCommandList("");
      setTimeout(() => els.cmdInput?.focus(), 40);
    }
  }

  function closeCommandPalette() {
    if (!els.cmdModal) return;
    els.cmdModal.classList.remove("open");
    els.cmdModal.setAttribute("aria-hidden", "true");
  }

  function runCommandAction(idx) {
    const cmd = filteredCmds[idx];
    closeCommandPalette();
    if (cmd && typeof cmd.run === "function") cmd.run();
  }

  renderBackgroundCode();
  renderMicroIcons();
  applyLanguage(state.lang);
  setupHeroParallax();
  setupScrollChoreography();
  setupAboutObservers();
  setupProfileTilt();
  bindEvents();
})();
