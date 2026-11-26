/* =========================================================
   MaulVerse — interactions
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Year ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Makassar local time (WITA, UTC+8) ---------- */
  const timeEl = $("#localTime");
  if (timeEl) {
    let fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      fmt = null; // very old browser: hide the clock
    }
    if (fmt) {
      const tickClock = () => {
        timeEl.textContent = fmt.format(new Date());
        timeEl.dateTime = new Date().toISOString();
      };
      tickClock();
      setInterval(tickClock, 15000);
    } else {
      timeEl.parentElement.hidden = true;
    }
  }

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");
  const metaTheme = $('meta[name="theme-color"]');

  const applyThemeMeta = () => {
    if (metaTheme) metaTheme.content = root.dataset.theme === "light" ? "#f5f8f7" : "#07090a";
  };
  applyThemeMeta();

  themeBtn?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const swap = () => {
      root.dataset.theme = next;
      applyThemeMeta();
    };
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(swap);
    else swap();
    try {
      localStorage.setItem("mv-theme", next);
    } catch (e) {
      /* storage unavailable — theme just won't persist */
    }
  });

  /* ---------- Split hero name into letters ---------- */
  $$(".split").forEach((el) => {
    const text = el.dataset.text || "";
    let i = 0;
    el.innerHTML = "";
    text.split(" ").forEach((word, wi, arr) => {
      const w = document.createElement("span");
      w.style.display = "inline-block";
      w.style.whiteSpace = "nowrap";
      [...word].forEach((ch) => {
        const c = document.createElement("span");
        c.className = "char";
        c.textContent = ch;
        c.style.setProperty("--i", i++);
        c.setAttribute("aria-hidden", "true");
        w.appendChild(c);
      });
      el.appendChild(w);
      if (wi < arr.length - 1) el.appendChild(document.createTextNode(" "));
    });
  });

  /* ---------- Typing effect ---------- */
  const typingEl = $("#typing");
  const words = ["Frontend Developer", "UI Designer", "Web Programmer", "Backend Developer", "Human"];

  if (typingEl) {
    if (reduceMotion) {
      typingEl.textContent = words[0];
    } else {
      let w = 0;
      let c = 0;
      let deleting = false;
      const tick = () => {
        const word = words[w];
        c += deleting ? -1 : 1;
        typingEl.textContent = word.slice(0, c);
        let delay = deleting ? 45 : 95;
        if (!deleting && c === word.length) {
          deleting = true;
          delay = 1600;
        } else if (deleting && c === 0) {
          deleting = false;
          w = (w + 1) % words.length;
          delay = 350;
        }
        setTimeout(tick, delay);
      };
      setTimeout(tick, 900);
    }
  }

  /* ---------- Scroll reveal (with stagger) ---------- */
  const revealEls = $$(".reveal");
  // stagger siblings that share a parent
  const groups = new Map();
  revealEls.forEach((el) => {
    const p = el.parentElement;
    const n = groups.get(p) || 0;
    el.style.setProperty("--d", `${Math.min(n, 8) * 70}ms`);
    groups.set(p, n + 1);
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("show"));
  }

  /* ---------- Count up ---------- */
  const counters = $$(".count");
  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const to = +el.dataset.to;
        countIO.unobserve(el);
        if (reduceMotion) {
          el.textContent = to;
          return;
        }
        const start = performance.now();
        const dur = 1400;
        const step = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = Math.round(eased * to);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => countIO.observe(c));

  /* ---------- Header state, progress, active nav ---------- */
  const header = $("#siteHeader");
  const progress = $(".scroll-progress");
  const nav = $(".nav");
  const indicator = $(".nav-indicator");
  const links = $$(".nav-link");
  const sections = links.map((l) => document.getElementById(l.dataset.section)).filter(Boolean);

  const moveIndicator = (link) => {
    if (!link || !indicator || !nav) return;
    const navBox = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    indicator.style.width = `${box.width}px`;
    indicator.style.transform = `translateX(${box.left - navBox.left}px)`;
    indicator.style.opacity = "1";
  };

  const setActive = (id) => {
    links.forEach((l) => {
      const on = l.dataset.section === id;
      l.classList.toggle("active", on);
      if (on) {
        l.setAttribute("aria-current", "true");
        moveIndicator(l);
      } else {
        l.removeAttribute("aria-current");
      }
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle("scrolled", y > 20);
      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

      // active section = last section whose top passed 40% of viewport
      const line = window.innerHeight * 0.4;
      let current = sections[0]?.id;
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      });
      if (max - y < 4) current = sections[sections.length - 1]?.id;
      setActive(current);
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    moveIndicator($(".nav-link.active"));
    onScroll();
  });
  document.fonts?.ready.then(() => moveIndicator($(".nav-link.active")));
  onScroll();

  /* ---------- Cursor glow ---------- */
  const glow = $(".cursor-glow");
  if (glow && finePointer && !reduceMotion) {
    let gx = innerWidth / 2;
    let gy = innerHeight / 2;
    let tx = gx;
    let ty = gy;
    let running = false;
    const loop = () => {
      gx += (tx - gx) * 0.15;
      gy += (ty - gy) * 0.15;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      if (Math.abs(tx - gx) > 0.3 || Math.abs(ty - gy) > 0.3) requestAnimationFrame(loop);
      else running = false;
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        document.body.classList.add("has-cursor");
        if (!running) {
          running = true;
          requestAnimationFrame(loop);
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => document.body.classList.remove("has-cursor"));
  }

  /* ---------- Spotlight cards ---------- */
  if (finePointer) {
    $$(".spot").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- 3D tilt ---------- */
  if (finePointer && !reduceMotion) {
    $$("[data-tilt]").forEach((el) => {
      const max = el.classList.contains("portrait") ? 10 : 7;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        // keep the glow/border fading smoothly while the tilt follows the cursor
        el.style.transition = "transform 0.15s ease-out, box-shadow 0.5s ease, border-color 0.5s ease";
        el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "";
        el.style.transform = "";
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Skill filter ---------- */
  const chips = $$(".skill-filters .chip");
  const skills = $$(".skill-card");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-selected", String(on));
      });
      skills.forEach((s) => s.classList.toggle("dim", f !== "all" && s.dataset.cat !== f));
    });
  });

  /* ---------- Project modal ---------- */
  const projects = {
    "proker-osis": {
      title: "Jadwal Proker OSIS",
      kind: "Scheduling web app for my school's OSIS · Live",
      img: "assets/projects-img/proker-osis.webp",
      html: `
        <p>A real web app built for the OSIS (student council) of SMKIT Ibnul Qayyim Makassar to plan and track their work programs (proker) in one shared calendar.</p>
        <p>The frontend is plain HTML, CSS and vanilla JavaScript — no framework, no build tools. The backend is a Google Apps Script web app with Google Sheets as the database, and the site is deployed on Vercel.</p>
        <ul>
          <li>Interactive monthly calendar with a daily agenda panel and event detail modal</li>
          <li>Filter by unit (Ikhwan, Akhwat, Bersama) and colour-coded divisions</li>
          <li>Password-protected admin mode (HMAC tokens) to add, edit and delete activities</li>
          <li>Automatic Telegram reminders, sent separately to Ikhwan and Akhwat</li>
          <li>Auto-archive with post-event evaluation, dark / light mode and live WITA clock</li>
        </ul>`,
      demo: "https://proker-osis-iqis.vercel.app",
      code: "https://github.com/Maulsz/proker-osis-iqis",
      codeLabel: '<i class="fa-brands fa-github"></i> GitHub',
    },
    mangkasara: {
      title: "Mangkasara",
      kind: "Culinary encyclopedia · In progress",
      img: "assets/projects-img/mangkasara.webp",
      html: `
        <p>Mangkasara is a culinary exploration and encyclopedia website focused on traditional food from Makassar, South Sulawesi. It's built to inform and educate — not a food-ordering service or marketplace.</p>
        <p>The current version is a frontend MVP that runs on local JavaScript data. The next stage adds a PHP &amp; MySQL backend with dynamic data, admin CRUD and working favorites.</p>
        <ul>
          <li>Catalog with search, category filters and a random dish picker</li>
          <li>Detail pages: ingredients, preparation steps, characteristics and cultural story</li>
          <li>Responsive multi-page site — HTML, CSS &amp; vanilla JavaScript</li>
        </ul>`,
      demo: "https://maulsz.github.io/Mangkasara/",
      code: "https://github.com/Maulsz/Mangkasara",
      codeLabel: '<i class="fa-brands fa-github"></i> GitHub',
    },
    "jejak-nusa": {
      title: "Jejak Nusa",
      kind: "Cultural exploration site · Dummy project",
      img: "assets/projects-img/jejak-nusa.webp",
      html: `
        <p>JejakNusa showcases Indonesia's cultural heritage — traditional architecture, local cuisine, arts and iconic destinations — and the stories behind each place.</p>
        <p>It's a dummy project made to learn JavaScript by building a real website: managing data, manipulating the DOM, handling user interaction and connecting the pieces together.</p>
        <ul>
          <li>Auto-playing hero slideshow</li>
          <li>Category modals that list places, with a detail view inside</li>
          <li>Featured destinations, active navbar on scroll, open/close animations</li>
          <li>Data and logic split into ES modules (<code>data.js</code> + <code>main.js</code>)</li>
        </ul>`,
      demo: "https://maulsz.github.io/Jejak-Nusa/",
      code: "https://github.com/Maulsz/Jejak-Nusa",
      codeLabel: '<i class="fa-brands fa-github"></i> GitHub',
    },
    fazzilet: {
      title: "Fazzilet",
      kind: "Cosmetic e-commerce landing page",
      img: "assets/projects-img/fazzilet.webp",
      html: `
        <p>Cosmetic Fazzilet is a minimalist e-commerce platform offering premium beauty brands like Wardah, Kahf and Emina, with a seamless direct ordering system.</p>
        <p>The focus was a clean, distraction-free storefront that makes browsing products and placing an order feel quick and effortless.</p>
        <ul>
          <li>Minimal, product-first layout</li>
          <li>Direct ordering flow</li>
          <li>Responsive across devices — built with HTML &amp; CSS</li>
        </ul>`,
      demo: "https://student-arc.github.io/Fazzilet-Landing-Page/",
      code: "https://github.com/Student-arc/Fazzilet-Landing-Page.git",
      codeLabel: '<i class="fa-solid fa-code"></i> Source',
    },
    sici: {
      title: "Sici",
      kind: "Educational web platform · Collaborative school project",
      img: "assets/projects-img/sici.webp",
      html: `
        <p>Sici is a collaborative school web project designed as an educational platform to support Islamic learning.</p>
        <p>The website provides dedicated digital tools to help Hafidz effectively track and maintain their Murojaah (Quran memorization revision) routines. Sici also serves as a welcoming, accessible resource hub for beginners who are just starting their journey to learn how to read the Quran.</p>
        <ul>
          <li>Murottal audio, Hijaiyah letters &amp; Tajwid books</li>
          <li>Daily Quran verse highlight</li>
          <li>Built as a team with HTML, CSS &amp; JavaScript</li>
        </ul>`,
      demo: "https://sici-dev.github.io/Sici/",
      code: "https://github.com/sici-dev/Sici.git",
      codeLabel: '<i class="fa-brands fa-github"></i> GitHub',
    },
  };

  const modal = $("#projectModal");
  if (modal && typeof modal.showModal === "function") {
    const mImg = $(".modal-img", modal);
    const mTitle = $("#modalTitle", modal);
    const mKind = $(".modal-kind", modal);
    const mText = $(".modal-text", modal);
    const mActions = $(".modal-actions", modal);

    $$("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = projects[btn.dataset.open];
        if (!p) return;
        mImg.src = p.img;
        mImg.alt = `${p.title} preview`;
        mTitle.textContent = p.title;
        mKind.textContent = p.kind;
        mText.innerHTML = p.html;
        const demoBtn = p.demo
          ? `<a class="btn btn-sm btn-primary" href="${p.demo}" target="_blank" rel="noopener noreferrer"><i class="fa-regular fa-eye"></i> Live demo</a>`
          : "";
        const codeCls = p.demo ? "btn-ghost" : "btn-primary";
        mActions.innerHTML = `${demoBtn}
          <a class="btn btn-sm ${codeCls}" href="${p.code}" target="_blank" rel="noopener noreferrer">${p.codeLabel}</a>`;
        modal.showModal();
        modal.scrollTop = 0;
        document.body.style.overflow = "hidden";
      });
    });

    modal.addEventListener("close", () => {
      document.body.style.overflow = "";
    });
    $("[data-close]", modal)?.addEventListener("click", () => modal.close());
    // click on backdrop closes
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  } else {
    // very old browsers: hide detail buttons
    $$("[data-open]").forEach((b) => (b.hidden = true));
  }

  /* ---------- Pixel field (hero background) ---------- */
  const canvas = $("#pixelField");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const hero = canvas.parentElement;
    const CELL = 34;
    const GAP = 4;
    let cols = 0;
    let rows = 0;
    let cells = [];
    let dpr = 1;
    let mouse = { x: -9999, y: -9999 };
    let visible = true;
    let raf = 0;
    let rgb = "20,184,166";

    const readColor = () => {
      rgb = root.dataset.theme === "light" ? "13,148,136" : "45,212,191";
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      cells = new Array(cols * rows).fill(0).map(() => ({ v: 0, t: Math.random() < 0.06 ? Math.random() : 0 }));
    };

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      const light = root.dataset.theme === "light";
      const base = light ? 0.05 : 0.035;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const cell = cells[y * cols + x];
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          const d = Math.hypot(cx - mouse.x, cy - mouse.y);
          const target = Math.max(0, 1 - d / 180);
          cell.v += (target - cell.v) * 0.12;

          // gentle random twinkle
          if (!reduceMotion && Math.random() < 0.0008) cell.t = 1;
          cell.t *= 0.975;

          const a = base + cell.v * 0.45 + cell.t * 0.22;
          ctx.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
          ctx.fillRect(x * CELL + GAP / 2, y * CELL + GAP / 2, CELL - GAP, CELL - GAP);
        }
      }
    };

    const loop = () => {
      draw();
      if (visible && !reduceMotion) raf = requestAnimationFrame(loop);
    };

    readColor();
    resize();
    draw();
    if (!reduceMotion) loop();

    window.addEventListener("resize", () => {
      resize();
      draw();
    });

    hero.addEventListener(
      "pointermove",
      (e) => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      },
      { passive: true }
    );
    hero.addEventListener("pointerleave", () => {
      mouse.x = mouse.y = -9999;
    });

    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduceMotion) loop();
    }).observe(hero);

    new MutationObserver(() => {
      readColor();
      if (reduceMotion) draw();
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  }
})();
