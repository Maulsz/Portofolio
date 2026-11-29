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

  /* ---------- Experience: render cards from js/experience-data.js + filter ----------
     Runs before "Scroll reveal" so the generated cards get the reveal animation too. */
  const xpSection = $("#experience");
  if (xpSection) {
    const data = window.experienceData || {};
    // placeholders only show on a local preview, never on the live site
    const isLocal =
      location.protocol === "file:" ||
      /^(localhost|127\.0\.0\.1|\[::1\]|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)?$/.test(location.hostname);
    const visible = (list) => (Array.isArray(list) ? list : []).filter((it) => it && (!it.placeholder || isLocal));

    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const fmtDate = (ym) => {
      const [y, m] = String(ym || "").split("-");
      return y ? (MONTHS[+m - 1] ? `${MONTHS[+m - 1]} ${y}` : y) : "";
    };
    // tiny element builder — text always goes in as textContent (no HTML injection)
    const el = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };
    const icon = (cls) => {
      const i = el("i", cls);
      i.setAttribute("aria-hidden", "true");
      return i;
    };
    const linkBtn = (href, iconCls, label) => {
      const a = el("a", "btn btn-sm btn-ghost");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append(icon(iconCls), ` ${label}`);
      return a;
    };
    const card = (item) => {
      const c = el("article", "xp-card spot reveal");
      if (item.placeholder) c.append(el("span", "xp-placeholder", "Placeholder"));
      return c;
    };
    const headRow = (iconCls, imgSrc, title, meta) => {
      const row = el("div", "xp-head");
      const badge = el("span", "xp-icon");
      if (imgSrc) {
        const img = el("img");
        img.src = imgSrc;
        img.alt = "";
        img.loading = "lazy";
        badge.append(img);
      } else badge.append(icon(iconCls));
      const text = el("div");
      text.append(el("h4", "", title), el("p", "xp-meta", meta));
      row.append(badge, text);
      return row;
    };

    const renderers = {
      certifications: (it) => {
        const c = card(it);
        const thumb = el(it.image ? "a" : "div", "xp-thumb");
        if (it.image) {
          thumb.href = it.image;
          thumb.target = "_blank";
          thumb.rel = "noopener noreferrer";
          thumb.setAttribute("aria-label", `Open certificate image: ${it.title}`);
          const img = el("img");
          img.src = it.image;
          img.alt = `${it.title} certificate`;
          img.loading = "lazy";
          thumb.append(img);
        } else thumb.append(icon("fa-solid fa-award"));
        const body = el("div", "xp-card-body");
        body.append(el("p", "xp-meta", [it.issuer, fmtDate(it.date)].filter(Boolean).join(" · ")), el("h4", "", it.title));
        if (it.description) body.append(el("p", "xp-desc", it.description));
        if (it.link) {
          const actions = el("div", "project-actions");
          actions.append(linkBtn(it.link, "fa-solid fa-arrow-up-right-from-square", "View credential"));
          body.append(actions);
        }
        c.append(thumb, body);
        return c;
      },
      organizations: (it) => {
        const c = card(it);
        const body = el("div", "xp-card-body");
        body.append(headRow("fa-solid fa-people-group", it.logo, it.role, it.organization));
        if (it.points?.length) {
          const ul = el("ul", "xp-points");
          it.points.forEach((p) => ul.append(el("li", "", p)));
          body.append(ul);
        }
        body.append(el("p", "xp-meta", `${fmtDate(it.start)} — ${it.end ? fmtDate(it.end) : "Present"}`));
        c.append(body);
        return c;
      },
      competitions: (it) => {
        const c = card(it);
        const body = el("div", "xp-card-body");
        body.append(headRow("fa-solid fa-trophy", "", it.title, [it.organizer, fmtDate(it.date)].filter(Boolean).join(" · ")));
        if (it.result) {
          const award = el("span", "xp-award");
          award.append(icon("fa-solid fa-medal"), ` ${it.result}`);
          body.append(award);
        }
        if (it.description) body.append(el("p", "xp-desc", it.description));
        if (it.photo || it.link) {
          const actions = el("div", "project-actions");
          if (it.photo) actions.append(linkBtn(it.photo, "fa-regular fa-image", "See photo"));
          if (it.link) actions.append(linkBtn(it.link, "fa-solid fa-arrow-up-right-from-square", "Details"));
          body.append(actions);
        }
        c.append(body);
        return c;
      },
    };

    const counts = { projects: $$(".project", xpSection).length };
    Object.entries(renderers).forEach(([key, render]) => {
      const items = visible(data[key]);
      counts[key] = items.length;
      $(`[data-list="${key}"]`, xpSection)?.append(...items.map(render));
    });

    const groupsEls = $$(".xp-group", xpSection);
    const xpChips = $$(".xp-filters .chip", xpSection);
    groupsEls.forEach((g) => {
      const n = counts[g.dataset.group] || 0;
      g.hidden = n === 0;
    });
    // a tab with nothing in it yet shows a short "coming soon" note instead of a blank area
    const EMPTY = {
      certifications: "Certifications will be added here soon.",
      organizations: "Organization experience will be added here soon.",
      competitions: "Competitions will be added here soon.",
      projects: "Projects will be added here soon.",
    };
    const emptyEl = el("p", "xp-empty");
    emptyEl.hidden = true;
    emptyEl.setAttribute("role", "status");
    groupsEls[groupsEls.length - 1]?.after(emptyEl);

    xpChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const f = chip.dataset.filter;
        xpChips.forEach((c) => {
          const on = c === chip;
          c.classList.toggle("active", on);
          c.setAttribute("aria-selected", String(on));
        });
        groupsEls.forEach((g) => {
          g.hidden = (counts[g.dataset.group] || 0) === 0 || (f !== "all" && g.dataset.group !== f);
        });
        const empty = f !== "all" && !(counts[f] > 0);
        emptyEl.hidden = !empty;
        if (empty) {
          emptyEl.replaceChildren(icon("fa-solid fa-hourglass-half"), el("strong", "", "Coming soon"), el("span", "", EMPTY[f] || "Stay tuned."));
        }
      });
    });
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
      // touch: start a bit before the card enters, so it isn't still fading in mid-swipe
      { threshold: 0.12, rootMargin: finePointer ? "0px 0px -40px 0px" : "0px 0px 60px 0px" }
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

  let activeId = null;
  const setActive = (id) => {
    // only touch the DOM when the section actually changes — measuring the
    // indicator every scroll frame forced a layout and made mobile scroll stutter
    if (id === activeId) return;
    activeId = id;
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
  // scoped to #skills: the Experience filter bar reuses the .skill-filters class for its look
  const chips = $$("#skills .skill-filters .chip");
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

  /* ---------- Tech info (shared by the marquee tooltip and the skill modal) ---------- */
  // Title/subtitle come from the matching skill card; `tag` is the label used in project tags
  const techInfo = {
    html: {
      tag: "HTML",
      def: "The markup language that gives every web page its structure: headings, text, images, links.",
      desc: "Semantic markup and accessibility first, styling second.",
    },
    css: {
      tag: "CSS",
      def: "The styling language that controls how a page looks: layout, colors, fonts, animation.",
      desc: "Grid, custom properties and animation — this whole site is built without a CSS framework.",
    },
    js: {
      tag: "JavaScript",
      def: "The programming language of the browser, used to make pages interactive.",
      desc: "Vanilla JS for interaction, modals and fetching data — including the live Proker OSIS app.",
    },
    python: {
      def: "A general-purpose language known for readable code, used for scripting, data and automation.",
      desc: "Small scripts to automate tasks and sharpen my problem-solving.",
    },
    php: {
      def: "A server-side language that generates pages and handles data like forms and databases.",
      desc: "Back-end basics: handling forms and simple CRUD.",
    },
    bootstrap: {
      def: "A CSS framework of ready-made components and a grid for building responsive layouts quickly.",
      desc: "Quick prototyping before writing my own CSS.",
    },
    git: {
      def: "A version control system that tracks every change to code, so you can review history and undo mistakes.",
      desc: "Small, focused commits and a branch per feature.",
    },
    github: {
      def: "A platform for hosting Git repositories online and collaborating on code with others.",
      desc: "Where all my projects live — 20+ public repos, from school tasks to live apps.",
    },
    figma: {
      def: "A browser-based design tool for creating interfaces, wireframes and prototypes.",
      desc: "Wireframes and mockups before code, designed mobile-first.",
    },
  };
  // projects whose tag list includes `tag`
  const projectsUsing = (tag) =>
    tag ? $$(".project").filter((p) => $$(".tags li", p).some((li) => li.textContent.trim() === tag)) : [];

  /* ---------- Tech marquee: slow down, explain, jump to Skills ---------- */
  const marquee = $(".marquee");
  const tip = $("#techTip");
  if (marquee && tip) {
    const track = $(".marquee-track", marquee);
    const tipTitle = $(".tech-tip-head b", tip);
    const tipKind = $(".tech-tip-head span", tip);
    const tipDesc = $(".tech-tip-desc", tip);
    const tipCount = $(".tech-tip-count", tip);
    const tipLink = $(".tech-tip-link", tip);
    const items = $$(".marquee-item", marquee);

    /* --- ease the scroll speed instead of a hard freeze --- */
    let anim = null;
    let rate = 1;
    let target = 1;
    let rampRaf = 0;
    const ramp = () => {
      rate += (target - rate) * 0.12;
      if (Math.abs(target - rate) < 0.01) rate = target;
      anim.playbackRate = rate;
      rampRaf = rate !== target ? requestAnimationFrame(ramp) : 0;
    };
    const setPaused = (paused) => {
      anim = anim || (track.getAnimations ? track.getAnimations()[0] : null);
      if (!anim) {
        marquee.classList.toggle("is-paused", paused); // no WAAPI (or reduced motion)
        return;
      }
      target = paused ? 0 : 1;
      if (!rampRaf) rampRaf = requestAnimationFrame(ramp);
    };

    /* --- tooltip --- */
    let active = null;
    let posRaf = 0;
    let hideTimer = 0;
    let hovering = false;
    let lastPointer = "mouse";

    const position = () => {
      if (!active) return;
      const r = active.getBoundingClientRect();
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      const gap = 14;
      const cx = r.left + r.width / 2;
      const left = Math.min(Math.max(cx - w / 2, 16), innerWidth - w - 16);
      const header = parseFloat(getComputedStyle(root).getPropertyValue("--header-h")) || 72;
      const below = r.top - h - gap < header + 8;
      tip.classList.toggle("is-below", below);
      tip.style.left = `${left}px`;
      tip.style.top = `${below ? r.bottom + gap : r.top - h - gap}px`;
      tip.style.setProperty("--arrow-x", `${Math.min(Math.max(cx - left, 16), w - 16)}px`);
      posRaf = requestAnimationFrame(position); // item keeps drifting while the marquee slows
    };

    const show = (item) => {
      clearTimeout(hideTimer);
      setPaused(true);
      if (active === item) return;
      active?.classList.remove("is-active");
      active?.removeAttribute("aria-describedby");
      active = item;
      item.classList.add("is-active");
      item.setAttribute("aria-describedby", "techTipDesc");
      marquee.classList.add("has-active");

      const key = item.dataset.skill;
      const info = techInfo[key] || {};
      const card = $(`.skill-card[data-skill="${key}"]`);
      tipTitle.textContent = card ? $("b", card).textContent : item.textContent;
      tipKind.textContent = card ? $("small", card).textContent : "";
      tipDesc.textContent = info.desc || "";
      const used = projectsUsing(info.tag).length;
      tipCount.textContent = `▸ Used in ${used} project${used === 1 ? "" : "s"}`;
      tipCount.hidden = used === 0;
      tipLink.hidden = !card;

      tip.hidden = false;
      cancelAnimationFrame(posRaf);
      position();
      requestAnimationFrame(() => tip.classList.add("is-open"));
    };

    const hide = () => {
      clearTimeout(hideTimer);
      cancelAnimationFrame(posRaf);
      tip.classList.remove("is-open");
      marquee.classList.remove("has-active");
      active?.classList.remove("is-active");
      active?.removeAttribute("aria-describedby");
      active = null;
      setPaused(false);
      setTimeout(() => {
        if (!active) tip.hidden = true;
      }, 250);
    };
    const scheduleHide = () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!hovering && !marquee.contains(document.activeElement)) hide();
      }, 160);
    };

    const goTo = (key) => {
      const card = $(`.skill-card[data-skill="${key}"]`);
      if (!card) return;
      hide();
      const all = $('#skills .skill-filters .chip[data-filter="all"]');
      if (all && !all.classList.contains("active")) all.click();
      card.focus({ preventScroll: true });
      card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      // pulse once the card is actually on screen
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          card.classList.remove("is-pinged");
          void card.offsetWidth; // restart the animation if clicked twice
          card.classList.add("is-pinged");
        },
        { threshold: 0.6 }
      );
      io.observe(card);
    };

    // hover (mouse / pen)
    const enterZone = (e) => {
      if (e.pointerType === "touch") return;
      hovering = true;
      clearTimeout(hideTimer);
      setPaused(true);
    };
    const leaveZone = (e) => {
      if (e.pointerType === "touch") return;
      hovering = false;
      scheduleHide();
    };
    marquee.addEventListener("pointerenter", enterZone);
    marquee.addEventListener("pointerleave", leaveZone);
    tip.addEventListener("pointerenter", enterZone);
    tip.addEventListener("pointerleave", leaveZone);

    items.forEach((item) => {
      item.addEventListener("pointerdown", (e) => (lastPointer = e.pointerType));
      item.addEventListener("pointerover", (e) => {
        lastPointer = e.pointerType;
        if (e.pointerType !== "touch") show(item);
      });
      // keyboard focus only — a tap/click also focuses, but is handled by click
      item.addEventListener("focus", () => {
        let kb = true;
        try {
          kb = item.matches(":focus-visible");
        } catch (err) {
          /* old browser: treat as keyboard */
        }
        if (kb) show(item);
      });
      item.addEventListener("click", () => {
        // touch: first tap explains, second tap on the same item jumps
        if (lastPointer === "touch" && active !== item) show(item);
        else goTo(item.dataset.skill);
      });
    });

    marquee.addEventListener("focusout", (e) => {
      if (!marquee.contains(e.relatedTarget) && !tip.contains(e.relatedTarget)) scheduleHide();
    });

    tipLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (active) goTo(active.dataset.skill);
    });

    // tap/click anywhere else closes it
    document.addEventListener("pointerdown", (e) => {
      if (active && !marquee.contains(e.target) && !tip.contains(e.target)) {
        hovering = false;
        hide();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && active) {
        const wasFocused = marquee.contains(document.activeElement);
        hide();
        if (wasFocused) document.activeElement.blur();
      }
    });
  }

  /* ---------- Skill modal ---------- */
  const skillModal = $("#skillModal");
  if (skillModal && typeof skillModal.showModal === "function") {
    const sImg = $(".skill-modal-head img", skillModal);
    const sTitle = $("#skillModalTitle", skillModal);
    const sKind = $(".modal-kind", skillModal);
    const sDef = $(".skill-modal-def", skillModal);
    const sUse = $(".skill-modal-use", skillModal);
    const sProjects = $(".skill-modal-projects", skillModal);
    const sProjLabel = $(".skill-modal-label", sProjects);
    const sList = $("ul", sProjects);
    const catLabel = (cat) => $(`#skills .skill-filters .chip[data-filter="${cat}"]`)?.textContent.trim() || "";

    const openSkill = (card) => {
      const info = techInfo[card.dataset.skill] || {};
      const name = $("b", card).textContent;
      sImg.src = $("img", card).getAttribute("src");
      sTitle.textContent = name;
      sKind.textContent = [$("small", card).textContent, catLabel(card.dataset.cat)].filter(Boolean).join(" · ");
      sDef.textContent = info.def || "";
      sUse.textContent = info.desc || "";

      const used = projectsUsing(info.tag);
      sProjects.hidden = used.length === 0;
      sProjLabel.textContent = `Projects with ${info.tag || name}`;
      sList.replaceChildren(
        ...used.map((p) => {
          const li = document.createElement("li");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "skill-modal-project";
          const title = document.createElement("span");
          title.textContent = $("h3", p).textContent;
          btn.append(title);
          const status = $(".project-kind .status", p);
          if (status) {
            const st = document.createElement("small");
            st.textContent = status.textContent;
            btn.append(st);
          }
          btn.insertAdjacentHTML("beforeend", '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>');
          btn.addEventListener("click", () => {
            skillModal.close();
            const details = $(`[data-open="${p.dataset.project}"]`);
            if (details && !details.hidden) details.click();
            else p.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          });
          li.append(btn);
          return li;
        })
      );

      skillModal.showModal();
      skillModal.scrollTop = 0;
      document.body.style.overflow = "hidden";
    };

    $$(".skill-card").forEach((card) => card.addEventListener("click", () => openSkill(card)));

    skillModal.addEventListener("close", () => {
      // a project modal may have just opened from inside this one — keep the page locked then
      if (!$("dialog[open]")) document.body.style.overflow = "";
    });
    $("[data-close]", skillModal)?.addEventListener("click", () => skillModal.close());
    skillModal.addEventListener("click", (e) => {
      if (e.target === skillModal) skillModal.close();
    });
  } else {
    $$(".skill-card-more").forEach((i) => (i.hidden = true));
  }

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
    earthora: {
      title: "EARTHORA",
      kind: "Environmental education platform · Live",
      img: "assets/projects-img/earthora.webp",
      html: `
        <p>EARTHORA explains five connected environmental challenges — climate change, deforestation, ocean pollution, biodiversity loss and air pollution — with sourced data, then turns them into simple everyday actions.</p>
        <p>It's also a frontend learning project: plain HTML, CSS and vanilla JavaScript (ES modules), no framework, no build tools and no backend, with a "nature journal" look — numbered chapters, captioned photos and field-note annotations.</p>
        <ul>
          <li>Issue tabs with keyboard navigation and links to related articles</li>
          <li>Sourced statistics from the WMO, FAO, OECD, WWF and WHO</li>
          <li>Articles rendered from JS data, with live search and category filters</li>
          <li>Article detail in a <code>&lt;dialog&gt;</code> modal with its sources</li>
          <li>Responsive editorial grid tested from 320 to 1920px, reduced-motion support</li>
        </ul>`,
      demo: "https://earthora-chi.vercel.app",
      code: "https://github.com/Maulsz/earthOra",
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

    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      // mobile fires "resize" whenever the URL bar slides in/out while scrolling;
      // rebuilding the canvas then caused a hitch + reshuffled twinkles
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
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

    // touch screens have no hover glow, only the slow twinkle — ~30fps is plenty
    // and leaves the main thread free while scrolling
    const frameGap = finePointer ? 0 : 33;
    let lastFrame = 0;
    const loop = (now = performance.now()) => {
      if (now - lastFrame >= frameGap) {
        lastFrame = now;
        draw();
      }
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
