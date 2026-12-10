(function () {
  const SITE = window.SITE;
  if (!SITE) return;

  const root = document.documentElement;
  const reduce = root.classList.contains("reduce-motion")
    || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (id) => document.getElementById(id);

  initReveals();
  initTypewriter();
  initHeader();
  initNav();
  initSpy();
  initProjects();
  initPopup();
  initProgress();
  initYear();

  function initReveals() {
    const nodes = document.querySelectorAll(".reveal");
    if (reduce) {
      nodes.forEach((node) => node.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach((node) => io.observe(node));
  }

  function initTypewriter() {
    const tw = $("typewriter");
    const roles = (SITE.hero && SITE.hero.roles) || [];
    if (!tw || !roles.length) return;
    if (reduce) {
      tw.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function paint(text, showCursor) {
      tw.textContent = "";
      tw.append(document.createTextNode(text));
      if (showCursor) {
        const cursor = document.createElement("span");
        cursor.className = "cursor";
        cursor.setAttribute("aria-hidden", "true");
        tw.append(cursor);
      }
    }

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        paint(current.slice(0, ++charIdx), true);
        if (charIdx === current.length) {
          deleting = true;
          tw.setAttribute("aria-label", current);
          window.setTimeout(tick, 2200);
          return;
        }
        window.setTimeout(tick, 55);
        return;
      }
      paint(current.slice(0, --charIdx), true);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        window.setTimeout(tick, 400);
        return;
      }
      window.setTimeout(tick, 30);
    }

    tick();
  }

  function initHeader() {
    const header = $("header");
    const sentinel = $("scroll-sentinel");
    if (!header || !sentinel) return;
    const io = new IntersectionObserver(([entry]) => {
      header.classList.toggle("scrolled", !entry.isIntersecting);
    });
    io.observe(sentinel);
  }

  function initNav() {
    const toggle = $("navToggle");
    const links = $("navLinks");
    if (!toggle || !links) return;

    function close() {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
    const desktop = window.matchMedia("(min-width: 901px)");
    const onChange = () => { if (desktop.matches) close(); };
    if (desktop.addEventListener) desktop.addEventListener("change", onChange);
  }

  function initSpy() {
    const sections = [...document.querySelectorAll("[data-spy]")];
    if (!sections.length) return;
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) seen.add(entry.target.id);
        else seen.delete(entry.target.id);
      });
      const current = sections.filter((section) => seen.has(section.id)).pop();
      if (!current) return;
      document.querySelectorAll("[data-nav]").forEach((link) => {
        if (link.getAttribute("data-nav") === current.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((section) => io.observe(section));
  }

  function initProjects() {
    const stage = $("project-stage");
    const pin = $("project-pin");
    const filters = $("project-filters");
    const card = $("project-card");
    const list = $("project-list");
    const stack = $("project-stack");
    const sentinels = $("project-sentinels");
    const dots = $("story-dots");
    const count = $("story-count");
    const next = $("story-next");
    const empty = $("project-empty");
    const bar = $("story-bar");
    if (!stage || !card || !filters) return;

    const filtersData = SITE.projectFilters || [{ id: "all", label: "All" }];
    const allProjects = SITE.projects || [];
    let category = readCategory();
    let projects = [];
    let active = -1;
    let fadeTimer = 0;
    let stepIO = null;

    buildCard(card);
    filtersData.forEach((filter) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-btn";
      button.dataset.filter = filter.id;
      button.textContent = filter.label;
      filters.append(button);
    });
    filters.addEventListener("click", (event) => {
      const button = event.target.closest(".filter-btn");
      if (!button) return;
      applyCategory(button.dataset.filter, true);
    });
    if (list) {
      list.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const delta = event.key === "ArrowDown" ? 1 : -1;
        const target = active + delta;
        if (target < 0 || target >= projects.length) return;
        scrollToStep(target);
        const button = list.querySelector('[data-index="' + target + '"]');
        if (button) button.focus();
      });
    }

    applyCategory(category, false);

    function readCategory() {
      try {
        const saved = localStorage.getItem("ashgupta-proj-category");
        if (saved && filtersData.some((filter) => filter.id === saved)) return saved;
      } catch (_) { /* storage can be blocked */ }
      return "all";
    }

    function catLabel(id) {
      const found = filtersData.find((filter) => filter.id === id);
      return found ? found.label : id;
    }

    function statusClass(status) {
      const value = (status || "").toLowerCase();
      if (value.includes("live")) return "live";
      if (value.includes("progress") || value.includes("pre-launch")) return "progress";
      return "";
    }

    function projectHref(project) {
      if (project.url) return project.url;
      const email = (SITE.contact && SITE.contact.email) || "iam.ash@hotmail.com";
      const subject = encodeURIComponent("Project: " + project.title);
      const body = encodeURIComponent("Hi Ash,\n\nI'd love to learn more about: " + project.title + ".\n\nThanks!");
      return "mailto:" + email + "?subject=" + subject + "&body=" + body;
    }

    function buildCard(anchor) {
      anchor.classList.add("proj-spot-card");
      const swap = document.createElement("div");
      swap.className = "swap";
      const top = document.createElement("div");
      top.className = "proj-card-top";
      const status = document.createElement("span");
      status.dataset.field = "status";
      const cat = document.createElement("span");
      cat.className = "proj-status cat";
      cat.dataset.field = "cat";
      top.append(status, cat);
      const title = document.createElement("h3");
      title.className = "proj-title";
      title.dataset.field = "title";
      const desc = document.createElement("p");
      desc.className = "proj-desc";
      desc.dataset.field = "desc";
      const tags = document.createElement("div");
      tags.className = "proj-tags";
      tags.dataset.field = "tags";
      const open = document.createElement("span");
      open.className = "proj-open";
      open.textContent = "Open";
      swap.append(top, title, desc, tags, open);
      anchor.append(swap);
    }

    function writeProject(anchor, project) {
      const status = anchor.querySelector('[data-field="status"]');
      status.textContent = project.status || "";
      status.className = "proj-status" + (statusClass(project.status) ? " " + statusClass(project.status) : "");
      anchor.querySelector('[data-field="cat"]').textContent = catLabel(project.cat);
      anchor.querySelector('[data-field="title"]').textContent = project.title || "";
      anchor.querySelector('[data-field="desc"]').textContent = project.desc || "";
      const tags = anchor.querySelector('[data-field="tags"]');
      tags.replaceChildren(...(project.tags || []).map((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        return span;
      }));
      const href = projectHref(project);
      anchor.href = href;
      if (href.startsWith("mailto:")) {
        anchor.removeAttribute("target");
        anchor.removeAttribute("rel");
      } else {
        anchor.target = "_blank";
        anchor.rel = "noopener";
      }
    }

    function applyCategory(name, shouldScroll) {
      category = filtersData.some((filter) => filter.id === name) ? name : "all";
      try { localStorage.setItem("ashgupta-proj-category", category); } catch (_) {}
      filters.querySelectorAll(".filter-btn").forEach((button) => {
        button.classList.toggle("active", button.dataset.filter === category);
      });
      projects = allProjects.filter((project) => category === "all" || project.cat === category);
      window.clearTimeout(fadeTimer);
      active = -1;
      stage.classList.toggle("is-empty", projects.length === 0);
      stage.style.setProperty("--steps", String(Math.max(projects.length, 1)));
      if (empty) {
        empty.hidden = projects.length !== 0;
        empty.textContent = "No projects match this filter.";
      }
      card.hidden = projects.length === 0;
      rebuildSentinels();
      rebuildList();
      rebuildStack();
      rebuildDots();
      if (projects.length) setActive(0, true);
      else if (pin) pin.dataset.index = "0";
      watchSteps();
      if (shouldScroll) {
        const section = $("projects");
        const top = section.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
      }
    }

    function rebuildSentinels() {
      if (!sentinels) return;
      sentinels.replaceChildren(...projects.map((_, index) => {
        const step = document.createElement("div");
        step.className = "story-step";
        step.dataset.index = String(index);
        return step;
      }));
    }

    function rebuildList() {
      if (!list) return;
      list.replaceChildren(...projects.map((project, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "proj-spot-item";
        button.dataset.index = String(index);
        const title = document.createElement("div");
        title.className = "proj-spot-item-title";
        title.textContent = project.title;
        const sub = document.createElement("div");
        sub.className = "proj-spot-item-status";
        const tags = (project.tags || []).slice(0, 3).join(" · ");
        sub.textContent = tags || catLabel(project.cat);
        button.append(title, sub);
        button.addEventListener("click", () => scrollToStep(index));
        return button;
      }));
    }

    function rebuildStack() {
      if (!stack) return;
      stack.replaceChildren(...projects.map((project) => {
        const anchor = document.createElement("a");
        buildCard(anchor);
        writeProject(anchor, project);
        return anchor;
      }));
    }

    function rebuildDots() {
      if (!dots) return;
      dots.replaceChildren(...projects.map((project, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "story-dot";
        button.dataset.index = String(index);
        button.setAttribute("aria-label", project.title);
        button.addEventListener("click", () => scrollToStep(index));
        return button;
      }));
    }

    function scrollToStep(index) {
      if (reduce || !sentinels) {
        setActive(index, true);
        return;
      }
      const step = sentinels.querySelector('[data-index="' + index + '"]');
      if (!step) return;
      step.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function setActive(index, immediate) {
      if (index < 0 || index >= projects.length) return;
      if (index === active && !immediate) return;
      active = index;
      if (pin) pin.dataset.index = String(index);
      markCurrent(list, ".proj-spot-item", index);
      markCurrent(dots, ".story-dot", index);
      if (count) {
        count.textContent = String(index + 1).padStart(2, "0") + " / " + String(projects.length).padStart(2, "0");
      }
      if (next) {
        next.textContent = index < projects.length - 1 ? "Next · " + projects[index + 1].title : "";
      }
      if (bar) bar.style.setProperty("--p", String((index + 1) / projects.length));
      writeProject(card, projects[index]);
      const swap = card.querySelector(".swap");
      if (!swap || immediate || reduce) return;
      swap.style.transition = "none";
      swap.style.opacity = "0.35";
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => {
        swap.style.transition = "";
        swap.style.opacity = "";
      }, 30);
    }

    function markCurrent(container, selector, index) {
      if (!container) return;
      container.querySelectorAll(selector).forEach((node) => {
        if (Number(node.dataset.index) === index) node.setAttribute("aria-current", "true");
        else node.removeAttribute("aria-current");
      });
    }

    function watchSteps() {
      if (stepIO) stepIO.disconnect();
      stepIO = null;
      if (reduce || !sentinels || !projects.length) return;
      const ratios = new Map();
      stepIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.dataset.index, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let best = null;
        let bestRatio = 0;
        ratios.forEach((ratio, index) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = index;
          }
        });
        if (best != null && bestRatio > 0) setActive(Number(best));
      }, { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 1] });
      sentinels.querySelectorAll(".story-step").forEach((step) => stepIO.observe(step));
    }
  }

  function initPopup() {
    const popup = $("bpPopup");
    const data = SITE.popup || {};
    if (!popup || data.enabled === false) return;

    const lockNodes = ["header", "main", "footer", "rail"].map($).filter(Boolean);
    const closeBtn = $("bpPopupClose");
    const dismiss = $("bpPopupDismiss");

    function closePopup() {
      popup.classList.remove("open");
      popup.setAttribute("aria-hidden", "true");
      lockNodes.forEach((node) => node.removeAttribute("inert"));
      document.body.classList.remove("modal-open");
    }

    function openPopup() {
      popup.classList.add("open");
      popup.setAttribute("aria-hidden", "false");
      lockNodes.forEach((node) => node.setAttribute("inert", ""));
      document.body.classList.add("modal-open");
      if (dismiss) dismiss.focus();
    }

    if (closeBtn) closeBtn.addEventListener("click", closePopup);
    if (dismiss) dismiss.addEventListener("click", closePopup);
    popup.addEventListener("click", (event) => {
      if (event.target === popup) closePopup();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && popup.classList.contains("open")) closePopup();
    });
    window.setTimeout(openPopup, 500);
  }

  function initProgress() {
    const bar = $("scrollProgress");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = "scaleX(" + progress + ")";
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initYear() {
    const year = $("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }
})();
