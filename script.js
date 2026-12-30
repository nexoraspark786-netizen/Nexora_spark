/* ==========================================================================
   NEXORA SPARK — MASTER APPLICATION & MOTION SCRIPT (SINGLE JS FILE)
   Zero build step · CDN-ready (GSAP, ScrollTrigger, Lenis) · Full Cleanup
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. PROJECT SHOWCASE DATA STORE (Original Concept Builds)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "kinetik-os",
      title: "Kinetik OS",
      category: "web-apps",
      categoryLabel: "Web Apps",
      year: "2026",
      badge: "Concept Build",
      serviceMatch: "Web Engineering",
      subtitle:
        "Modular operations & telemetry interface concept crafted for high-clarity engineering workflows.",
      role: "Product Strategy · UI Architecture · Frontend Prototype",
      overview:
        "Kinetik OS explores how dense operational interfaces can stay calm, scannable, and responsive without overwhelming users with competing colors or cluttered navigation chrome.",
      brief:
        "The design direction centers on high-contrast typography, strict 8px spacing rhythm, hairline panel framing, and focused ember accents reserved exclusively for active status and primary actions.",
      approach:
        "Structured around reusable layout primitives, fluid CSS Grid modules, keyboard-friendly controls, and lightweight state updates designed for smooth frame pacing across desktop and tablet screens.",
      deliverables: [
        "Modular layout & token system",
        "Responsive dashboard view concepts",
        "Keyboard-accessible control patterns",
        "Interactive state & filter prototypes"
      ],
      stack: ["HTML5", "CSS Grid", "JavaScript", "GSAP", "Accessibility"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
          alt: "Kinetik OS analytics interface overview visual"
        },
        {
          src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
          alt: "Developer engineering setup representing Kinetik OS architecture"
        }
      ]
    },
    {
      id: "atelier-vora",
      title: "Atelier Vora",
      category: "brand-marketing",
      categoryLabel: "Brand & Marketing",
      year: "2026",
      badge: "Concept Build",
      serviceMatch: "UI/UX & Design Systems",
      subtitle:
        "Architectural studio web flagship pairing calm negative space with scroll-paced image masks.",
      role: "Art Direction · Editorial Layout · Motion Choreography",
      overview:
        "Atelier Vora translates the restraint of contemporary brutalist architecture into an editorial digital monograph where scale, light, and pacing tell the story.",
      brief:
        "Create a timeless dark showcase platform that lets visual imagery breathe while preserving effortless navigation between projects, studio manifesto, and partner inquiries.",
      approach:
        "Built with asymmetric 12-column pacing, serif-display typographic tension, GPU-composited mask reveals, and smooth ScrollTrigger parallax transitions that deactivate cleanly for reduced motion.",
      deliverables: [
        "Editorial grid & typography system",
        "Scroll-paced image reveal choreography",
        "Project monograph layout template",
        "Mobile-first responsive adaptation"
      ],
      stack: ["Semantic HTML", "CSS3", "GSAP", "ScrollTrigger", "Lenis"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1724156042356-43773ad5f8ce?auto=format&fit=crop&w=1400&q=80",
          alt: "Dark minimalist architecture visual for Atelier Vora"
        },
        {
          src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
          alt: "Modern glass architectural tower facade study"
        }
      ]
    },
    {
      id: "obsidian-time",
      title: "Obsidian Timepieces",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      year: "2025",
      badge: "Concept Build",
      serviceMatch: "E-Commerce",
      subtitle:
        "Direct-to-consumer product showcase balancing macro imagery with crisp variant inspection.",
      role: "Commerce UX · Visual Design · Interaction Build",
      overview:
        "Obsidian Timepieces demonstrates a quiet luxury storefront language where product photography leads, specifications stay scannable, and purchase flows feel unhurried yet crisp.",
      brief:
        "Move away from noisy promotional pop-ups toward gallery-grade merchandising with clean variant switching, clear hierarchy, and tactile product detail views.",
      approach:
        "Engineered around lightweight image galleries, accessible modal quick-views, instant category filtering, and predictable focus states across touch and desktop inputs.",
      deliverables: [
        "Editorial storefront homepage",
        "Interactive gallery & quick-view UX",
        "Structured product spec cards",
        "Responsive merchandising grid"
      ],
      stack: ["HTML5", "CSS Custom Props", "JavaScript", "Headless UX", "Responsive"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80",
          alt: "Minimalist watch product shot for Obsidian Timepieces concept"
        },
        {
          src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=80",
          alt: "Minimal design layout composition representing product presentation"
        }
      ]
    },
    {
      id: "helio-lab",
      title: "Helio Motion Lab",
      category: "creative-dev",
      categoryLabel: "Creative Dev",
      year: "2025",
      badge: "Concept Build",
      serviceMatch: "Motion & Creative Dev",
      subtitle:
        "Interactive motion language exploration focused on easing systems, pointer parallax, and kinetic type.",
      role: "Creative Direction · Motion Engineering · Prototyping",
      overview:
        "Helio Motion Lab serves as an internal sandbox for testing magnetic controls, scroll-scrubbed timelines, ambient grain textures, and micro-interaction timing.",
      brief:
        "Craft expressive, responsive motion signatures that feel tactile and intentional without compromising readability, frame stability, or battery life.",
      approach:
        "Restricted animation properties to GPU-friendly transforms and opacity, paired with a unified easing curve library, GSAP contexts for clean teardown, and automatic reduced-motion fallbacks.",
      deliverables: [
        "Motion curve & timing specification",
        "Magnetic button interaction module",
        "Custom desktop cursor system",
        "Kinetic marquee & reveal patterns"
      ],
      stack: ["GSAP 3", "ScrollTrigger", "Lenis", "SVG", "CSS Keyframes"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
          alt: "Abstract sculptural motion artwork for Helio Motion Lab"
        },
        {
          src: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80",
          alt: "Dynamic 3D geometric form visual exploration"
        }
      ]
    },
    {
      id: "pulse-commerce",
      title: "Pulse Commerce Engine",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      year: "2025",
      badge: "Concept Build",
      serviceMatch: "E-Commerce",
      subtitle:
        "Headless storefront architecture blueprint emphasizing instant filter response and clean checkout hierarchy.",
      role: "Frontend Architecture · UI System · Performance Design",
      overview:
        "Pulse Commerce Engine imagines a scalable multi-device catalog system engineered to load quickly, filter effortlessly, and guide shoppers cleanly from discovery to checkout.",
      brief:
        "Unify flexible merchandising content with lean frontend engineering so pages stay responsive even across dense product collections and mobile networks.",
      approach:
        "Designed with modular CSS variables, semantic landmark regions, lazy-loaded responsive visuals, and predictable ARIA-pressed filter states for inclusive navigation.",
      deliverables: [
        "Headless storefront blueprint",
        "Filter & live-count interaction pattern",
        "Mobile-optimized card layout",
        "Performance budget checklist"
      ],
      stack: ["HTML5", "CSS3", "ES2024", "Headless Ready", "WCAG"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=80",
          alt: "Interface wireframes and screens for Pulse Commerce Engine"
        },
        {
          src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
          alt: "Abstract data structure representing headless commerce flow"
        }
      ]
    },
    {
      id: "strata-monograph",
      title: "Strata Monograph",
      category: "brand-marketing",
      categoryLabel: "Brand & Marketing",
      year: "2025",
      badge: "Concept Build",
      serviceMatch: "Strategy & Architecture",
      subtitle:
        "Minimalist creative portfolio & design documentation portal built around typographic discipline.",
      role: "Information Architecture · Design Tokens · Build",
      overview:
        "Strata Monograph combines portfolio storytelling with living system documentation so brand teams can inspect layout rhythm, spacing rules, and interactive components in one place.",
      brief:
        "Organize rich case narratives and technical specifications clearly without creating deep, confusing menu hierarchies.",
      approach:
        "Implemented as a crisp single-page architecture with sticky section indicators, accessible disclosure accordions, tokenized spacing clamps, and keyboard-first dialog browsing.",
      deliverables: [
        "Single-page IA & section pacing",
        "Design token documentation layout",
        "Accessible accordion & dialog specs",
        "Cross-viewport typographic scale"
      ],
      stack: ["HTML5", "clamp() Type", "CSS Tokens", "JavaScript", "ARIA"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1726910133626-9b573eca70ff?auto=format&fit=crop&w=1400&q=80",
          alt: "Dark minimalist geometric structure for Strata Monograph"
        },
        {
          src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
          alt: "Creative collaboration workspace representing design documentation"
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITIES & CLEANUP REGISTRY
     ------------------------------------------------------------------------ */
  const docEl = document.documentElement;
  const body = document.body;
  docEl.classList.remove("no-js");

  const qs = (sel, scope = document) => scope.querySelector(sel);
  const qsa = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

  const prefersReducedMotion = () => reducedMotionQuery.matches;
  const isFinePointer = () => finePointerQuery.matches;

  const state = {
    lenis: null,
    gsapCtx: null,
    rafIds: new Set(),
    intervals: new Set(),
    timeouts: new Set(),
    listeners: [],
    activeProjectIndex: -1,
    lastFocusedEl: null,
    toastTimer: null,
    modalTrapHandler: null
  };

  function on(target, event, handler, options) {
    if (!target) return;
    target.addEventListener(event, handler, options);
    state.listeners.push({ target, event, handler, options });
  }

  function addTimeout(fn, delay) {
    const id = window.setTimeout(() => {
      state.timeouts.delete(id);
      fn();
    }, delay);
    state.timeouts.add(id);
    return id;
  }

  function addInterval(fn, delay) {
    const id = window.setInterval(fn, delay);
    state.intervals.add(id);
    return id;
  }

  function showToast(message) {
    const toast = qs("#toast");
    const toastMsg = qs("#toast-message");
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add("is-visible");
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function copyToClipboard(text, successLabel = "Copied to clipboard") {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successLabel))
        .catch(() => fallbackCopy(text, successLabel));
    } else {
      fallbackCopy(text, successLabel);
    }
  }

  function fallbackCopy(text, successLabel) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successLabel);
    } catch {
      showToast("Copy unavailable — please copy manually");
    }
    ta.remove();
  }

  /* ------------------------------------------------------------------------
     3. SMOOTH SCROLLING (LENIS) & ANCHOR NAVIGATION
     ------------------------------------------------------------------------ */
  let lenisRafCallback = null;

  function initSmoothScroll() {
    if (prefersReducedMotion() || typeof window.Lenis !== "function") return;

    try {
      state.lenis = new window.Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5
      });

      if (window.gsap && window.ScrollTrigger) {
        state.lenis.on("scroll", window.ScrollTrigger.update);
        lenisRafCallback = (time) => {
          if (state.lenis) state.lenis.raf(time * 1000);
        };
        window.gsap.ticker.add(lenisRafCallback);
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const tick = (time) => {
          if (!state.lenis) return;
          state.lenis.raf(time);
          const id = requestAnimationFrame(tick);
          state.rafIds.add(id);
        };
        const id = requestAnimationFrame(tick);
        state.rafIds.add(id);
      }
    } catch {
      state.lenis = null;
    }
  }

  function scrollToTarget(target, offset = -64) {
    const el = typeof target === "string" ? qs(target) : target;
    if (!el) return;

    if (state.lenis && !prefersReducedMotion()) {
      state.lenis.scrollTo(el, { offset, duration: 1.05 });
    } else {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  function initAnchorLinks() {
    qsa('a[href^="#"]').forEach((link) => {
      on(link, "click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = qs(href);
        if (!targetEl) return;

        e.preventDefault();
        closeMobileMenu();
        scrollToTarget(targetEl, href === "#hero" ? 0 : -68);
        if (history.pushState) history.pushState(null, "", href);
      });
    });

    const backToTopBtn = qs("#back-to-top");
    if (backToTopBtn) {
      on(backToTopBtn, "click", () => {
        if (state.lenis && !prefersReducedMotion()) {
          state.lenis.scrollTo(0, { duration: 1.15 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. HEADER SCROLL STATE, PROGRESS BAR & ACTIVE NAVIGATION
     ------------------------------------------------------------------------ */
  function initHeaderAndNavTracking() {
    const header = qs("#site-header");
    const progressBar = qs("#scroll-progress");
    const navLinks = qsa("[data-nav-link]");
    const sections = navLinks
      .map((link) => qs(link.getAttribute("href")))
      .filter(Boolean);

    const updateScrollUI = () => {
      const scrollTop = window.scrollY || docEl.scrollTop;
      if (header) header.classList.toggle("is-scrolled", scrollTop > 40);

      if (progressBar) {
        const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    on(window, "scroll", updateScrollUI, { passive: true });
    on(window, "resize", updateScrollUI, { passive: true });
    updateScrollUI();

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === activeId);
            });
          });
        },
        { rootMargin: "-32% 0px -56% 0px", threshold: 0.01 }
      );
      sections.forEach((section) => observer.observe(section));
      state.navObserver = observer;
    }
  }

  /* ------------------------------------------------------------------------
     5. MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  let isMobileMenuOpen = false;
  let lastMenuToggleFocus = null;

  function openMobileMenu() {
    const menu = qs("#mobile-menu");
    const toggle = qs("#menu-toggle");
    if (!menu || !toggle || isMobileMenuOpen) return;

    isMobileMenuOpen = true;
    lastMenuToggleFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation menu");
    body.classList.add("is-locked");
    if (state.lenis) state.lenis.stop();

    const firstLink = qs(".mobile-nav-link", menu);
    if (firstLink) addTimeout(() => firstLink.focus(), 80);
  }

  function closeMobileMenu() {
    const menu = qs("#mobile-menu");
    const toggle = qs("#menu-toggle");
    if (!menu || !toggle || !isMobileMenuOpen) return;

    isMobileMenuOpen = false;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    if (!isModalOpen()) {
      body.classList.remove("is-locked");
      if (state.lenis) state.lenis.start();
    }
    if (lastMenuToggleFocus && typeof lastMenuToggleFocus.focus === "function") {
      lastMenuToggleFocus.focus();
    }
  }

  function initMobileMenu() {
    const toggle = qs("#menu-toggle");
    if (!toggle) return;

    on(toggle, "click", () => {
      if (isMobileMenuOpen) closeMobileMenu();
      else openMobileMenu();
    });

    on(window, "resize", () => {
      if (window.innerWidth > 980 && isMobileMenuOpen) closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------------
     6. DESKTOP CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (!isFinePointer() || prefersReducedMotion()) return;

    const dot = qs("#cursor-dot");
    const ring = qs("#cursor-ring");
    const label = qs("#cursor-label");
    if (!dot || !ring || !label) return;

    body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorRaf = null;

    const interactiveSel = "a, button, [role='button'], input, textarea, select, .project-card-trigger";

    on(window, "pointermove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const labeledEl = e.target.closest("[data-cursor]");
      const interactiveEl = e.target.closest(interactiveSel);

      if (labeledEl) {
        const text = labeledEl.getAttribute("data-cursor");
        label.textContent = text || "";
        body.classList.add("cursor-labeled");
        body.classList.remove("cursor-active");
      } else if (interactiveEl) {
        body.classList.add("cursor-active");
        body.classList.remove("cursor-labeled");
      } else {
        body.classList.remove("cursor-active", "cursor-labeled");
      }
    }, { passive: true });

    on(document, "pointerleave", () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    on(document, "pointerenter", () => {
      dot.style.opacity = "";
      ring.style.opacity = "";
    });

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      cursorRaf = requestAnimationFrame(render);
    };
    cursorRaf = requestAnimationFrame(render);
    state.rafIds.add(cursorRaf);
    state.cursorStop = () => cancelAnimationFrame(cursorRaf);
  }

  /* ------------------------------------------------------------------------
     7. MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (!isFinePointer() || prefersReducedMotion()) return;

    const magneticEls = qsa("[data-magnetic]");
    magneticEls.forEach((el) => {
      const strength = 0.22;

      on(el, "pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);

        if (window.gsap) {
          window.gsap.to(el, {
            x: relX * strength,
            y: relY * strength,
            duration: 0.35,
            ease: "power3.out"
          });
        } else {
          el.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;
        }
      });

      on(el, "pointerleave", () => {
        if (window.gsap) {
          window.gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.45)"
          });
        } else {
          el.style.transform = "";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. MANIFESTO WORD SPLIT HELPER
     ------------------------------------------------------------------------ */
  function prepareManifestoWords() {
    const manifesto = qs("#manifesto-text");
    if (!manifesto || manifesto.dataset.splitDone) return [];

    const text = manifesto.textContent.trim();
    const words = text.split(/\s+/);
    manifesto.innerHTML = "";
    const spans = words.map((word) => {
      const span = document.createElement("span");
      span.className = "manifesto-word";
      span.textContent = word;
      manifesto.appendChild(span);
      return span;
    });
    manifesto.dataset.splitDone = "true";
    return spans;
  }

  /* ------------------------------------------------------------------------
     9. INTRO VEIL & GSAP / SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function dismissIntroVeil() {
    const veil = qs("#intro-veil");
    if (!veil) return;
    veil.classList.add("is-done");
    addTimeout(() => {
      veil.setAttribute("hidden", "");
    }, 700);
  }

  function initHeroPointerParallax() {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const hero = qs("#hero");
    const frame = qs(".hero-visual-frame");
    if (!hero || !frame) return;

    on(hero, "pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (window.gsap) {
        window.gsap.to(frame, {
          x: nx * -18,
          y: ny * -14,
          duration: 0.8,
          ease: "power2.out"
        });
      }
    }, { passive: true });
  }

  function initAnimations() {
    const manifestoWords = prepareManifestoWords();

    // Respect reduced motion or missing GSAP: reveal everything cleanly
    if (prefersReducedMotion() || !window.gsap) {
      dismissIntroVeil();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Clear previous context if re-initializing
    if (state.gsapCtx) state.gsapCtx.revert();

    state.gsapCtx = gsap.context(() => {
      // Hero cinematic entrance timeline
      const heroTl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => {
          gsap.set([".hero-line", ".hero-reveal"], { clearProps: "transform" });
        }
      });

      heroTl
        .from(".hero-line", {
          yPercent: 110,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          delay: 0.18
        })
        .from(
          ".hero-reveal",
          {
            y: 26,
            opacity: 0,
            duration: 0.82,
            stagger: 0.08
          },
          "-=0.55"
        );

      if (!ScrollTrigger) return;

      // Manifesto scroll-scrubbed word illumination
      if (manifestoWords.length) {
        gsap.set(manifestoWords, { opacity: 0.24 });
        gsap.to(manifestoWords, {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: "#manifesto-text",
            start: "top 84%",
            end: "bottom 46%",
            scrub: 0.65
          }
        });
      }

      // Section reveal-up elements (with safe clearProps so nothing stays hidden)
      const revealEls = qsa(".reveal-up");
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      // Subtle scroll parallax frames
      qsa("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-parallax")) || 0.05;
        gsap.to(el, {
          y: () => -window.innerHeight * speed,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      // Process timeline spine fill
      const railFill = qs("#timeline-rail-fill");
      const timeline = qs("#process-timeline");
      if (railFill && timeline) {
        gsap.fromTo(
          railFill,
          { scaleY: 0.06 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timeline,
              start: "top 72%",
              end: "bottom 65%",
              scrub: 0.45
            }
          }
        );
      }

      // Studio commitment counters
      qsa("[data-count-target]").forEach((el) => {
        const targetVal = Number(el.getAttribute("data-count-target")) || 0;
        const suffix = el.getAttribute("data-count-suffix") || "";
        const pad = Number(el.getAttribute("data-count-pad")) || 0;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: targetVal,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true
          },
          onUpdate: () => {
            const rounded = Math.round(obj.val);
            const display = pad > 0 ? String(rounded).padStart(pad, "0") : String(rounded);
            el.textContent = `${display}${suffix}`;
          }
        });
      });
    });

    // Dismiss intro veil swiftly after first paint
    addTimeout(dismissIntroVeil, 360);
    initHeroPointerParallax();
  }

  /* ------------------------------------------------------------------------
     10. SERVICES ACCORDION & INQUIRY PRE-SELECTION
     ------------------------------------------------------------------------ */
  function selectServiceInContact(serviceName) {
    const pills = qsa("#service-pills .select-pill");
    const hiddenInput = qs("#field-service");
    if (!pills.length) return;

    let matched = false;
    pills.forEach((pill) => {
      const isMatch = pill.getAttribute("data-value") === serviceName;
      pill.classList.toggle("is-selected", isMatch);
      pill.setAttribute("aria-pressed", String(isMatch));
      if (isMatch) matched = true;
    });

    if (hiddenInput && matched) hiddenInput.value = serviceName;
  }

  function initServicesAccordion() {
    const items = qsa("[data-service-item]");
    items.forEach((item) => {
      const trigger = qs(".service-trigger", item);
      if (!trigger) return;

      on(trigger, "click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = qs(".service-trigger", other);
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        if (willOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    qsa("[data-select-service]").forEach((btn) => {
      on(btn, "click", () => {
        const svc = btn.getAttribute("data-select-service");
        selectServiceInContact(svc);
        scrollToTarget("#contact", -68);
        showToast(`Selected focus: ${svc}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. PORTFOLIO FILTERING
     ------------------------------------------------------------------------ */
  function initPortfolioFilters() {
    const buttons = qsa("#project-filters .filter-btn");
    const cards = qsa("#projects-grid .project-card");
    const countEl = qs("#filter-count");
    if (!buttons.length || !cards.length) return;

    const total = cards.length;

    buttons.forEach((btn) => {
      on(btn, "click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            visibleCount++;
            if (window.gsap && !prefersReducedMotion()) {
              window.gsap.fromTo(
                card,
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform,opacity" }
              );
            }
          }
        });

        if (countEl) countEl.textContent = `Showing ${visibleCount} of ${total}`;
        if (window.ScrollTrigger) {
          addTimeout(() => window.ScrollTrigger.refresh(), 120);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. PROJECT DETAIL MODAL (ACCESSIBLE + KEYBOARD + GALLERY)
     ------------------------------------------------------------------------ */
  function isModalOpen() {
    const modal = qs("#project-modal");
    return Boolean(modal && modal.classList.contains("is-open"));
  }

  function renderProjectModal(index) {
    const project = PROJECTS[index];
    if (!project) return;
    state.activeProjectIndex = index;

    qs("#modal-badge").textContent = project.badge;
    qs("#modal-index").textContent = `${String(index + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;
    qs("#modal-title").textContent = project.title;
    qs("#modal-subtitle").textContent = project.subtitle;
    qs("#modal-overview").textContent = project.overview;
    qs("#modal-brief").textContent = project.brief;
    qs("#modal-approach").textContent = project.approach;
    qs("#modal-role").textContent = project.role;

    const metaRow = qs("#modal-meta-row");
    metaRow.innerHTML = `<span>${project.categoryLabel}</span><span>•</span><span>${project.year}</span>`;

    const deliverablesEl = qs("#modal-deliverables");
    deliverablesEl.innerHTML = project.deliverables.map((item) => `<li>${item}</li>`).join("");

    const stackEl = qs("#modal-stack");
    stackEl.innerHTML = project.stack.map((tech) => `<li>${tech}</li>`).join("");

    // Gallery
    const mainImg = qs("#modal-main-image");
    const thumbsWrap = qs("#modal-gallery-thumbs");
    mainImg.src = project.images[0].src;
    mainImg.alt = project.images[0].alt;

    thumbsWrap.innerHTML = "";
    project.images.forEach((imgData, idx) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = `modal-thumb${idx === 0 ? " is-active" : ""}`;
      thumbBtn.setAttribute("aria-label", `View image ${idx + 1} for ${project.title}`);
      thumbBtn.innerHTML = `<img src="${imgData.src}" alt="" loading="lazy" decoding="async">`;

      thumbBtn.addEventListener("click", () => {
        qsa(".modal-thumb", thumbsWrap).forEach((t) => t.classList.remove("is-active"));
        thumbBtn.classList.add("is-active");
        mainImg.style.opacity = "0";
        window.setTimeout(() => {
          mainImg.src = imgData.src;
          mainImg.alt = imgData.alt;
          mainImg.style.opacity = "1";
        }, 160);
      });
      thumbsWrap.appendChild(thumbBtn);
    });

    const scrollContainer = qs("#modal-scroll");
    if (scrollContainer) scrollContainer.scrollTop = 0;

    const inquireBtn = qs("#modal-inquire-btn");
    inquireBtn.setAttribute("data-project-service", project.serviceMatch);
  }

  function openProjectModal(projectId) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    const modal = qs("#project-modal");
    if (!modal) return;

    state.lastFocusedEl = document.activeElement;
    renderProjectModal(idx);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
    if (state.lenis) state.lenis.stop();

    const closeBtn = qs("#modal-close", modal);
    if (closeBtn) addTimeout(() => closeBtn.focus(), 60);
  }

  function closeProjectModal() {
    const modal = qs("#project-modal");
    if (!modal || !isModalOpen()) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!isMobileMenuOpen) {
      body.classList.remove("is-locked");
      if (state.lenis) state.lenis.start();
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function stepModalProject(delta) {
    if (!isModalOpen()) return;
    const total = PROJECTS.length;
    const next = (state.activeProjectIndex + delta + total) % total;
    renderProjectModal(next);
  }

  function initProjectModal() {
    qsa(".project-card").forEach((card) => {
      const id = card.getAttribute("data-project-id");
      const trigger = qs(".project-card-trigger", card);
      if (!trigger || !id) return;
      on(trigger, "click", () => openProjectModal(id));
    });

    on(qs("#modal-close"), "click", closeProjectModal);
    on(qs("#modal-backdrop"), "click", closeProjectModal);
    on(qs("#modal-prev"), "click", () => stepModalProject(-1));
    on(qs("#modal-next"), "click", () => stepModalProject(1));

    const inquireBtn = qs("#modal-inquire-btn");
    if (inquireBtn) {
      on(inquireBtn, "click", () => {
        const svc = inquireBtn.getAttribute("data-project-service") || "Web Engineering";
        closeProjectModal();
        selectServiceInContact(svc);
        addTimeout(() => scrollToTarget("#contact", -68), 160);
        showToast(`Ready to inquire about ${svc}`);
      });
    }

    // Global keyboard handling for Modal & Mobile Menu
    on(document, "keydown", (e) => {
      if (e.key === "Escape") {
        if (isModalOpen()) closeProjectModal();
        else if (isMobileMenuOpen) closeMobileMenu();
        return;
      }

      if (isModalOpen()) {
        if (e.key === "ArrowRight") stepModalProject(1);
        else if (e.key === "ArrowLeft") stepModalProject(-1);
        else if (e.key === "Tab") {
          const modal = qs("#project-modal");
          const focusables = qsa(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
            modal
          ).filter((el) => el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. TECHNOLOGY STACK FILTER TABS
     ------------------------------------------------------------------------ */
  function initStackTabs() {
    const tabs = qsa(".stack-tab");
    const cards = qsa("#stack-grid .stack-card");
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      on(tab, "click", () => {
        const cat = tab.getAttribute("data-stack-filter") || "all";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        cards.forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-stack-cat") === cat;
          card.classList.toggle("is-dimmed", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     14. COPY BUTTONS
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    qsa("[data-copy]").forEach((btn) => {
      on(btn, "click", () => {
        const val = btn.getAttribute("data-copy");
        if (!val) return;
        copyToClipboard(val, `Copied ${val}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     15. CONTACT FORM VALIDATION & HONEST BRIEF GENERATOR
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = qs("#contact-form");
    const successBox = qs("#form-success");
    if (!form || !successBox) return;

    const nameInput = qs("#field-name");
    const emailInput = qs("#field-email");
    const companyInput = qs("#field-company");
    const serviceInput = qs("#field-service");
    const budgetInput = qs("#field-budget");
    const timelineInput = qs("#field-timeline");
    const messageInput = qs("#field-message");
    const charCounter = qs("#char-counter");
    const briefPreview = qs("#brief-preview");
    const copyBriefBtn = qs("#copy-brief-btn");
    const mailtoBriefBtn = qs("#mailto-brief-btn");
    const resetFormBtn = qs("#reset-form-btn");

    const errorMap = {
      name: qs("#error-name"),
      email: qs("#error-email"),
      message: qs("#error-message")
    };

    let lastBriefText = "";

    // Selectable project focus pills
    const pills = qsa("#service-pills .select-pill");
    pills.forEach((pill) => {
      on(pill, "click", () => {
        const val = pill.getAttribute("data-value");
        selectServiceInContact(val);
      });
    });

    // Live character counter
    const updateCounter = () => {
      if (!charCounter || !messageInput) return;
      charCounter.textContent = `${messageInput.value.length} / ${messageInput.maxLength || 1200}`;
    };
    on(messageInput, "input", updateCounter);
    updateCounter();

    const validators = {
      name: () => {
        const v = nameInput.value.trim();
        if (!v) return "Please enter your name.";
        if (v.length < 2) return "Name should be at least 2 characters.";
        return "";
      },
      email: () => {
        const v = emailInput.value.trim();
        if (!v) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email address.";
        return "";
      },
      message: () => {
        const v = messageInput.value.trim();
        if (!v) return "Please share a short project brief.";
        if (v.length < 15) return "Add a little more context (at least 15 characters).";
        return "";
      }
    };

    const setFieldState = (fieldName, inputEl) => {
      const msg = validators[fieldName]();
      const errEl = errorMap[fieldName];
      if (errEl) errEl.textContent = msg;
      inputEl.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    };

    [
      ["name", nameInput],
      ["email", emailInput],
      ["message", messageInput]
    ].forEach(([key, input]) => {
      on(input, "blur", () => setFieldState(key, input));
      on(input, "input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          setFieldState(key, input);
        }
      });
    });

    on(form, "submit", (e) => {
      e.preventDefault();

      const okName = setFieldState("name", nameInput);
      const okEmail = setFieldState("email", emailInput);
      const okMessage = setFieldState("message", messageInput);

      if (!okName || !okEmail || !okMessage) {
        const firstInvalid = [!okName && nameInput, !okEmail && emailInput, !okMessage && messageInput].find(Boolean);
        if (firstInvalid) firstInvalid.focus();
        showToast("Please review the highlighted fields");
        return;
      }

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        company: companyInput.value.trim() || "Not specified",
        service: serviceInput.value || "Web Engineering",
        budget: budgetInput.value || "To be discussed",
        timeline: timelineInput.value || "Flexible",
        message: messageInput.value.trim()
      };

      lastBriefText = [
        `NEXORA SPARK — PROJECT INQUIRY BRIEF`,
        `------------------------------------`,
        `Name:     ${payload.name}`,
        `Email:    ${payload.email}`,
        `Company:  ${payload.company}`,
        `Focus:    ${payload.service}`,
        `Budget:   ${payload.budget}`,
        `Timeline: ${payload.timeline}`,
        ``,
        `Brief:`,
        payload.message
      ].join("\n");

      briefPreview.textContent = lastBriefText;

      const subject = encodeURIComponent(`Project Inquiry: ${payload.service} — ${payload.name}`);
      const mailBody = encodeURIComponent(lastBriefText);
      mailtoBriefBtn.setAttribute("href", `mailto:hello@nexoraspark.studio?subject=${subject}&body=${mailBody}`);

      form.hidden = true;
      successBox.hidden = false;
      showToast("Brief validated & prepared locally");
    });

    on(copyBriefBtn, "click", () => {
      if (lastBriefText) copyToClipboard(lastBriefText, "Inquiry brief copied");
    });

    on(resetFormBtn, "click", () => {
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }

  /* ------------------------------------------------------------------------
     16. STUDIO LIVE CLOCK & FOOTER YEAR
     ------------------------------------------------------------------------ */
  function initFooterMeta() {
    const yearEl = qs("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const clockEl = qs("#studio-clock-text");
    if (!clockEl) return;

    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "UTC"
        }).format(now);
        clockEl.textContent = `${formatted} UTC — Online`;
      } catch {
        clockEl.textContent = "Remote Studio — Worldwide";
      }
    };

    updateClock();
    addInterval(updateClock, 1000);
  }

  /* ------------------------------------------------------------------------
     17. CLEANUP REGISTRY
     ------------------------------------------------------------------------ */
  function cleanup() {
    state.listeners.forEach(({ target, event, handler, options }) => {
      target.removeEventListener(event, handler, options);
    });
    state.listeners = [];

    state.timeouts.forEach((id) => window.clearTimeout(id));
    state.timeouts.clear();

    state.intervals.forEach((id) => window.clearInterval(id));
    state.intervals.clear();

    state.rafIds.forEach((id) => cancelAnimationFrame(id));
    state.rafIds.clear();

    if (typeof state.cursorStop === "function") state.cursorStop();
    if (state.navObserver) state.navObserver.disconnect();
    if (state.gsapCtx) state.gsapCtx.revert();

    if (lenisRafCallback && window.gsap) {
      window.gsap.ticker.remove(lenisRafCallback);
      lenisRafCallback = null;
    }

    if (state.lenis) {
      state.lenis.destroy();
      state.lenis = null;
    }

    if (state.toastTimer) window.clearTimeout(state.toastTimer);
  }

  /* ------------------------------------------------------------------------
     18. APPLICATION BOOTSTRAP
     ------------------------------------------------------------------------ */
  function init() {
    initSmoothScroll();
    initAnchorLinks();
    initHeaderAndNavTracking();
    initMobileMenu();
    initCustomCursor();
    initMagneticButtons();
    initServicesAccordion();
    initPortfolioFilters();
    initProjectModal();
    initStackTabs();
    initCopyButtons();
    initContactForm();
    initFooterMeta();
    initAnimations();

    // Clean up resources on page unload
    on(window, "pagehide", cleanup);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
