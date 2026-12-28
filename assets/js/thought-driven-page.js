(() => {
  const { STATUS_LABELS, escapeHtml, ideasBase } = window.IdeaCommon;

  const JUMP_LINKS = [
    { href: "#overview", label: "Overview" },
    { href: "#evolution", label: "HCI" },
    { href: "#problem", label: "Problem" },
    { href: "#bci-scope", label: "BCI" },
    { href: "#communication", label: "Communication" },
    { href: "#architecture", label: "Architecture" },
    { href: "#scenario", label: "Example" },
    { href: "#use-cases", label: "Use cases" },
    { href: "#challenges", label: "Challenges" },
    { href: "#roadmap", label: "Roadmap" },
    { href: "#evaluation", label: "Evaluation" },
    { href: "#privacy", label: "Privacy" },
    { href: "#references", label: "References" },
    { href: "#future-vision", label: "Vision" },
    { href: "#motivation", label: "Motivation" },
  ];

  const loadMarked = () =>
    new Promise((resolve, reject) => {
      if (window.marked) {
        resolve(window.marked);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js";
      script.async = true;
      script.onload = () => resolve(window.marked);
      script.onerror = () => reject(new Error("Could not load markdown renderer"));
      document.head.appendChild(script);
    });

  const setMeta = (idea) => {
    const title = `${idea.title} · Research vision · Sanjay Sripada`;
    document.title = title;
    const desc =
      "A research vision for connecting brain-computer interfaces with contextual AI — deliberate intentions, not unrestricted thought reading.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = desc;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = "https://sanjay-sripada.vercel.app/ideas/thought-driven-computing.html";
    }
    const relPath = idea.cover || `assets/img/ideas/${idea.slug}/cover.jpg`;
    const abs = `https://sanjay-sripada.vercel.app/${relPath.replace(/^\//, "")}`;
    let og = document.querySelector('meta[property="og:image"]');
    if (!og) {
      og = document.createElement("meta");
      og.setAttribute("property", "og:image");
      document.head.appendChild(og);
    }
    og.content = abs;
  };

  const renderJumpNav = () => `
    <nav class="tdc-jump" aria-label="On this page">
      <ul>
        ${JUMP_LINKS.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join("")}
      </ul>
    </nav>
  `;

  const renderPager = (index, total, ideas) => {
    const prev = index > 0 ? ideas[index - 1] : null;
    const next = index < total - 1 ? ideas[index + 1] : null;
    const nav = (other, label) =>
      other ? `<a class="idea-pager-link" href="${escapeHtml(other.slug)}.html">${label}</a>` : "";
    return `
      <nav class="idea-pager" aria-label="Other ideas">
        ${nav(prev, `← ${escapeHtml(prev?.title || "Previous")}`)}
        <a class="idea-pager-link idea-pager-all" href="index.html">All ideas</a>
        ${nav(next, `${escapeHtml(next?.title || "Next")} →`)}
      </nav>
    `;
  };

  const renderAppendix = () => `
    <details class="tdc-appendix" id="extended-notes">
      <summary>Extended research notes (imported document)</summary>
      <p class="tdc-note">Long-form notes from earlier drafting. The sections above are the primary research vision.</p>
      <div class="idea-article" data-tdc-md-root aria-live="polite"></div>
    </details>
  `;

  const loadAppendixMarkdown = async (base) => {
    const root = document.querySelector("[data-tdc-md-root]");
    const host = document.querySelector(".tdc-appendix");
    if (!root || !host) return;
    let loaded = false;
    host.addEventListener("toggle", async () => {
      if (!host.open || loaded) return;
      loaded = true;
      root.textContent = "Loading extended notes…";
      try {
        const res = await fetch(`${base}assets/content/ideas/thought-driven-computing.md`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const md = await res.text();
        const marked = await loadMarked();
        marked.setOptions({ gfm: true, breaks: false });
        root.innerHTML = marked.parse(md);
      } catch (err) {
        root.innerHTML = `<p class="ideas-empty">Could not load extended notes. (${escapeHtml(err.message)})</p>`;
      }
    });
  };

  const highlightRoadmapOnScroll = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const phases = document.querySelectorAll(".tdc-roadmap-phase");
    if (!phases.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    phases.forEach((p) => obs.observe(p));
  };

  const init = async () => {
    const root = document.querySelector("[data-idea-detail-root]");
    if (!root) return;
    const slug = document.body.dataset.ideaSlug || "thought-driven-computing";
    const base = ideasBase();

    let ideas = [];
    try {
      const res = await fetch(`${base}assets/data/ideas.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      ideas = Array.isArray(data.ideas) ? data.ideas : [];
    } catch (err) {
      root.innerHTML = `<p class="ideas-empty">Could not load idea metadata. (${escapeHtml(err.message)})</p>`;
      return;
    }

    const index = ideas.findIndex((i) => i.slug === slug);
    const idea = index >= 0 ? ideas[index] : { slug, title: "Thought-Driven Computing" };
    window.__ideasList = ideas;
    setMeta(idea);

    let visionHtml = "";
    try {
      const vRes = await fetch(`${base}assets/content/ideas/thought-driven-vision.html`);
      if (!vRes.ok) throw new Error(`HTTP ${vRes.status}`);
      visionHtml = await vRes.text();
      visionHtml = visionHtml.replace(/src="\.\.\//g, `src="${base}`);
    } catch (err) {
      root.innerHTML = `<p class="ideas-empty">Could not load research vision. (${escapeHtml(err.message)})</p>`;
      return;
    }

    const statusKey = idea.status || "exploring";
    const status = STATUS_LABELS[statusKey] || idea.status || "Exploring";
    const byline = `
      <div class="idea-post-meta tdc-byline">
        <span class="status status-${escapeHtml(statusKey)}">${escapeHtml(status)}</span>
        <span class="idea-post-byline">${escapeHtml(idea.category || "Human–AI interaction · BCI")}</span>
      </div>
    `;

    root.innerHTML =
      byline +
      renderJumpNav() +
      visionHtml +
      renderAppendix() +
      renderPager(index, ideas.length, ideas);

    await loadAppendixMarkdown(base);
    highlightRoadmapOnScroll();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();