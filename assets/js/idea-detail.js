(() => {
  const { STATUS_LABELS, escapeHtml, ideasBase, ideaCoverSrc } = window.IdeaCommon;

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

  const stripDuplicateTitle = (markdown, title) => {
    if (!title) return markdown;
    const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
    const target = norm(title);
    const lines = markdown.split("\n");
    const lineMatchesTitle = (s) => {
      const bare = s.replace(/^#+\s+/, "").trim();
      if (!bare) return false;
      const n = norm(bare);
      return n === target || n.startsWith(target) || target.startsWith(n);
    };
    let idx = lines.findIndex((l) => l.trim());
    while (idx !== -1 && lineMatchesTitle(lines[idx])) {
      lines.splice(idx, 1);
      while (lines[idx] !== undefined && !lines[idx].trim()) lines.splice(idx, 1);
      idx = lines.findIndex((l) => l.trim());
    }
    return lines.join("\n");
  };

  const setMeta = (idea) => {
    const title = `${idea.title} · Ideas · Sanjay Sripada`;
    document.title = title;
    const desc = idea.pitch || idea.problem || "";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = desc;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && idea.slug) {
      canonical.href = `https://sanjay-sripada.vercel.app/ideas/${idea.slug}.html`;
    }
    const relPath = idea.cover || (idea.slug ? `assets/img/ideas/${idea.slug}/cover.jpg` : "");
    if (relPath) {
      const abs = `https://sanjay-sripada.vercel.app/${relPath.replace(/^\//, "")}`;
      let og = document.querySelector('meta[property="og:image"]');
      if (!og) {
        og = document.createElement("meta");
        og.setAttribute("property", "og:image");
        document.head.appendChild(og);
      }
      og.content = abs;
    }
  };

  const renderCover = (idea) => {
    const src = ideaCoverSrc(idea);
    if (!src) return "";
    const alt = `${idea.title || "Idea"} cover illustration`;
    return `
      <figure class="idea-detail-cover">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="1280" height="720" loading="eager" decoding="async">
      </figure>
    `;
  };

  const renderPager = (index, total) => {
    const prev = index > 0 ? window.__ideasList[index - 1] : null;
    const next = index < total - 1 ? window.__ideasList[index + 1] : null;
    const nav = (other, label) => {
      if (!other) return "";
      return `<a class="idea-pager-link" href="${escapeHtml(other.slug)}.html">${label}</a>`;
    };
    return `
      <nav class="idea-pager" aria-label="Other ideas">
        ${nav(prev, `← ${escapeHtml(prev?.title || "Previous")}`)}
        <a class="idea-pager-link idea-pager-all" href="index.html">All ideas</a>
        ${nav(next, `${escapeHtml(next?.title || "Next")} →`)}
      </nav>
    `;
  };

  const renderHeader = (idea) => {
    const statusKey = idea.status || "exploring";
    const status = STATUS_LABELS[statusKey] || idea.status || "Idea";
    const category = idea.category || "Startup idea";
    return `
      <header class="idea-detail-head">
        <div class="idea-post-meta">
          <span class="status status-${escapeHtml(statusKey)}">${escapeHtml(status)}</span>
          <span class="idea-post-byline">${escapeHtml(category)}</span>
        </div>
        <h1>${escapeHtml(idea.title)}</h1>
      </header>
    `;
  };

  const renderFallbackBody = (idea) => `
      <p class="lead">${escapeHtml(idea.pitch || "")}</p>
      <h2>The problem</h2>
      <p>${escapeHtml(idea.problem || "")}</p>
      <h2>Who it’s for</h2>
      <p>${escapeHtml(idea.audience || "")}</p>
      <h2>What we’d build</h2>
      <p>${escapeHtml(idea.solution || "")}</p>
      <h2>Why now / edge</h2>
      <p>${escapeHtml(idea.differentiation || "")}</p>
    `;

  const renderFromMarkdown = async (idea, markdown) => {
    const marked = await loadMarked();
    marked.setOptions({ gfm: true, breaks: false });
    const body = stripDuplicateTitle(markdown, idea.title);
    const html = marked.parse(body);
    const lead = idea.pitch ? `<p class="lead">${escapeHtml(idea.pitch)}</p>` : "";
    return `${lead}<div class="idea-article">${html}</div>`;
  };

  const init = async () => {
    const root = document.querySelector("[data-idea-detail-root]");
    if (!root) return;
    const slug = document.body.dataset.ideaSlug;
    if (!slug) {
      root.innerHTML = `<p class="ideas-empty">Missing idea slug.</p>`;
      return;
    }

    let ideas = [];
    try {
      const base = ideasBase();
      const res = await fetch(`${base}assets/data/ideas.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      ideas = Array.isArray(data.ideas) ? data.ideas : [];
    } catch (err) {
      root.innerHTML = `<p class="ideas-empty">Could not load idea. (${escapeHtml(err.message)})</p>`;
      return;
    }

    window.__ideasList = ideas;
    const index = ideas.findIndex((i) => i.slug === slug);
    if (index === -1) {
      root.innerHTML = `<p class="ideas-empty">No idea found for <code>${escapeHtml(slug)}</code>. <a href="index.html">Back to ideas</a></p>`;
      return;
    }

    const idea = ideas[index];
    setMeta(idea);

    let bodyHtml = "";
    const base = ideasBase();
    try {
      const mdRes = await fetch(`${base}assets/content/ideas/${slug}.md`);
      if (mdRes.ok) {
        const markdown = await mdRes.text();
        bodyHtml = await renderFromMarkdown(idea, markdown);
      }
    } catch {
      bodyHtml = "";
    }

    if (!bodyHtml) {
      bodyHtml = renderFallbackBody(idea);
    }

    root.innerHTML = `${renderCover(idea)}${renderHeader(idea)}${bodyHtml}${renderPager(index, ideas.length)}`;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();