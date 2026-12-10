(function () {
  const SITE = window.SITE;
  const main = document.getElementById("main");
  if (!SITE || !main) return;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value == null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key === "spy") node.setAttribute("data-spy", "");
        else node.setAttribute(key, value === true ? "" : String(value));
      }
    }
    const append = (child) => {
      if (child == null || child === false) return;
      if (Array.isArray(child)) {
        child.forEach(append);
        return;
      }
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    };
    children.forEach(append);
    return node;
  }

  function sectionHead(tag, title, blurb) {
    return el("div", { class: "section-head reveal" }, [
      el("div", {}, [
        el("span", { class: "section-tag", text: tag }),
        el("h2", { text: title }),
      ]),
      blurb ? el("p", { text: blurb }) : null,
    ]);
  }

  function external(href) {
    return { href, target: "_blank", rel: "noopener" };
  }

  function renderNav() {
    const links = document.getElementById("navLinks");
    const rail = document.getElementById("rail");
    if (!links || !rail) return;
    SITE.nav.forEach((item) => {
      links.append(el("a", { href: "#" + item.id, "data-nav": item.id, text: item.label }));
    });
    [{ id: "top", label: "Top" }, ...SITE.nav].forEach((item) => {
      rail.append(el("a", { href: "#" + item.id, "data-nav": item.id, "aria-label": item.label }, [
        el("span", { text: item.label }),
      ]));
    });
  }

  function renderHero() {
    const hero = SITE.hero;
    return el("section", { class: "hero", id: "top", spy: true }, [
      el("div", { class: "hero-exit" }, [
        el("div", { class: "hero-badge", text: hero.badge }),
        el("h1", {}, [
          document.createTextNode(hero.greeting + " "),
          el("span", { class: "gradient", text: hero.name }),
        ]),
        el("div", { class: "hero-role", id: "typewriter" }),
        el("p", { class: "hero-lede", text: hero.lede }),
        el("div", { class: "hero-stats" }, hero.stats.map((stat) => (
          el("div", { class: "stat-pill" }, [
            el("strong", { text: stat.value }),
            el("span", { text: stat.label }),
          ])
        ))),
        el("div", { class: "hero-cta" }, [
          el("span", { class: "hero-cta-label", text: hero.ctaLabel }),
          ...hero.links.map((link) => el("a", { ...external(link.href), rel: "me noopener", text: link.label })),
        ]),
        el("a", { class: "scroll-hint", href: "#skills" }, [
          el("span", { text: "Scroll" }),
          el("i", { "aria-hidden": "true" }),
        ]),
      ]),
    ]);
  }

  function renderSkills() {
    const skills = SITE.skills;
    return el("section", { id: "skills", spy: true }, [
      sectionHead(skills.tag, skills.title, skills.blurb),
      el("div", { class: "skills-compact" }, skills.groups.map((group, index) => (
        el("div", { class: "skill-row reveal" + (index ? " reveal-d" + Math.min(index, 3) : "") }, [
          el("span", { class: "skill-cat", text: group.cat }),
          el("div", { class: "skill-tags" }, group.tags.map((tag) => el("span", { text: tag }))),
        ])
      ))),
    ]);
  }

  function renderExperience() {
    const experience = SITE.experience;
    return el("section", { id: "experience", spy: true }, [
      sectionHead(experience.tag, experience.title, experience.blurb),
      el("div", { class: "timeline-wrap" }, [
        el("div", { class: "tl-track", "aria-hidden": "true" }),
        el("div", { class: "tl-line", "aria-hidden": "true" }),
        el("ol", { class: "timeline" }, experience.roles.map((role, index) => {
          const earlier = Array.isArray(role.earlier);
          return el("li", { class: "tl-item reveal" + (earlier ? " is-earlier" : "") + (index ? " reveal-d" + Math.min(index, 2) : "") }, [
            el("div", { class: "tl-marker", "aria-hidden": "true" }),
            el("div", { class: "tl-when" }, [
              document.createTextNode(role.when),
              role.where ? el("span", { text: role.where }) : null,
            ]),
            el("div", { class: "tl-body" }, earlier ? [
              el("p", { class: "earlier-line" }, role.earlier.map((item) => (
                el("span", { text: item.role + " · " + item.org })
              ))),
            ] : [
              el("h3", { text: role.org }),
              el("div", { class: "exp-role", text: role.role }),
              el("ul", { class: "exp-wins" }, (role.wins || []).map((win) => el("li", { text: win }))),
              el("p", { class: "exp-blurb", text: role.blurb }),
            ]),
          ]);
        })),
      ]),
    ]);
  }

  function renderProjects() {
    const head = sectionHead("// builds", "Projects", "Side projects, startups, and things I use every day.");
    return el("section", { id: "projects", spy: true }, [
      head,
      el("div", { class: "scrolly-stage", id: "project-stage" }, [
        el("div", { class: "scrolly-pin", id: "project-pin" }, [
          el("div", { class: "filters", id: "project-filters" }),
          el("div", { class: "proj-spotlight", id: "project-spotlight" }, [
            el("a", { class: "proj-spot-card", id: "project-card" }),
            el("div", { class: "proj-spot-list", id: "project-list", "aria-label": "Projects in this group" }),
          ]),
          el("div", { class: "story-meta", id: "story-meta" }, [
            el("span", { class: "story-count", id: "story-count" }),
            el("span", { class: "story-dots", id: "story-dots" }),
            el("span", { class: "story-next", id: "story-next" }),
            el("span", { class: "story-hint", id: "story-hint", "aria-hidden": "true", text: "Scroll to browse" }),
          ]),
          el("div", { class: "story-progress", "aria-hidden": "true" }, [
            el("span", { id: "story-bar" }),
          ]),
          el("p", { class: "project-empty", id: "project-empty", hidden: true }),
          el("div", { class: "proj-stack", id: "project-stack" }),
        ]),
        el("div", { class: "sentinels", id: "project-sentinels", "aria-hidden": "true" }),
      ]),
    ]);
  }

  function renderWriting() {
    const writing = SITE.writing;
    const thoughts = SITE.thoughts;
    return el("section", { id: "writing", spy: true }, [
      el("div", { id: "blog" }),
      sectionHead(writing.tag, writing.title, writing.blurb),
      el("div", { class: "blog-grid" }, writing.posts.map((post, index) => (
        el("a", {
          class: "blog-card reveal " + (index % 2 === 0 ? "from-left" : "from-right"),
          href: post.href,
        }, [
          el("div", { class: "blog-card-img-wrap" }, [
            el("img", { src: post.img, alt: post.alt, loading: "lazy", decoding: "async" }),
          ]),
          el("div", { class: "blog-card-body" }, [
            el("h3", { text: post.title }),
            el("p", { text: post.blurb }),
            el("span", { class: "read", text: "Read more" }),
          ]),
        ])
      ))),
      el("div", { class: "thoughts", id: "thoughts", spy: true }, [
        sectionHead(thoughts.tag, thoughts.title, thoughts.blurb),
        el("div", { class: "thought-grid" }, thoughts.notes.map((note, index) => {
          const placeholder = note.placeholder !== false && note.placeholder !== undefined ? note.placeholder : false;
          const attrs = {
            class: "thought-card reveal" + (placeholder ? " is-placeholder" : "") + (index ? " reveal-d" + Math.min(index, 3) : ""),
          };
          if (placeholder) attrs["data-placeholder"] = "true";
          const inner = [
            el("span", { class: "thought-kicker", text: placeholder ? "Placeholder" : (note.kicker || "Note") }),
            el("h3", { text: note.title }),
            el("p", { text: note.body }),
          ];
          if (note.href) {
            return el("a", { ...attrs, ...external(note.href) }, inner);
          }
          return el("article", attrs, inner);
        })),
      ]),
    ]);
  }

  function renderContact() {
    const contact = SITE.contact;
    return el("section", { id: "contact", spy: true }, [
      el("div", { class: "contact-card reveal" }, [
        el("div", { class: "contact-inner" }, [
          el("span", { class: "section-tag", text: contact.tag }),
          el("h2", { text: contact.title }),
          el("p", { text: contact.blurb }),
          el("a", { class: "email", href: "mailto:" + contact.email, text: contact.email }),
        ]),
      ]),
    ]);
  }

  function renderFooter() {
    const meta = document.getElementById("footer-meta");
    const links = document.getElementById("footer-links");
    if (meta) {
      meta.append(
        document.createTextNode(SITE.hero.name + " · "),
        el("span", { id: "year" }),
      );
    }
    if (!links) return;
    SITE.footer.links.forEach((link, index) => {
      if (index) links.append(document.createTextNode(" · "));
      links.append(el("a", { ...external(link.href), text: link.label }));
    });
  }

  function renderPopup() {
    const popup = SITE.popup || {};
    const root = document.getElementById("bpPopup");
    if (!root) return;
    if (popup.enabled === false) {
      root.hidden = true;
      return;
    }
    const kicker = document.getElementById("bpKicker");
    const title = document.getElementById("bpPopupTitle");
    const body = document.getElementById("bpBody");
    const emphasis = document.getElementById("bpEmphasis");
    const button = document.getElementById("bpPopupDismiss");
    if (kicker) kicker.textContent = popup.kicker || "";
    if (title) title.textContent = popup.title || "";
    if (body) body.textContent = popup.body || "";
    if (emphasis) emphasis.textContent = popup.emphasis || "";
    if (button) button.textContent = popup.button || "Continue";
  }

  renderNav();
  main.append(
    renderHero(),
    renderSkills(),
    renderExperience(),
    renderProjects(),
    renderWriting(),
    renderContact(),
  );
  renderFooter();
  renderPopup();
})();
