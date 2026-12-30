(() => {
  const { STATUS_LABELS, escapeHtml, ideaPageHref, ideasBase, ideaCoverSrc } = window.IdeaCommon;

  const renderCover = (idea, index) => {
    const src = ideaCoverSrc(idea);
    if (src) {
      const alt = `${idea.title || "Idea"} cover illustration`;
      const fallback = escapeHtml(`${ideasBase()}assets/img/ideas/${idea.slug}/cover.jpg`);
      return `<div class="idea-post-cover"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="1280" height="720" loading="lazy" decoding="async" onerror="if(this.dataset.fallback){return}this.dataset.fallback=1;this.src='${fallback}'"></div>`;
    }
    const num = String(index + 1).padStart(2, "0");
    return `<div class="idea-post-cover idea-post-cover-placeholder" aria-hidden="true"><span>${num}</span></div>`;
  };

  const renderMeta = (idea) => {
    const statusKey = idea.status || "exploring";
    const status = STATUS_LABELS[statusKey] || idea.status || "Idea";
    const category = idea.category || "Startup idea";
    return `
      <div class="idea-post-meta">
        <span class="status status-${escapeHtml(statusKey)}">${escapeHtml(status)}</span>
        <span class="idea-post-byline">${escapeHtml(category)}</span>
      </div>
    `;
  };

  const renderPost = (idea, index) => {
    const href = escapeHtml(ideaPageHref(idea.slug || ""));
    const excerpt = escapeHtml(idea.pitch || idea.problem || "");
    return `
      <article class="idea-post">
        <a class="idea-post-link" href="${href}">
          ${renderCover(idea, index)}
          <div class="idea-post-body">
            ${renderMeta(idea)}
            <h2 class="idea-post-title">${escapeHtml(idea.title)}</h2>
            <p class="idea-post-excerpt">${excerpt}</p>
            <span class="idea-post-cta">Read more</span>
          </div>
        </a>
      </article>
    `;
  };

  const renderFeed = (ideas) => {
    if (!ideas.length) return renderEmpty();
    return `
      <div class="ideas-feed">
        ${ideas.map((idea, i) => renderPost(idea, i)).join("")}
      </div>
    `;
  };

  const renderEmpty = () =>
    `<p class="ideas-empty">Add ideas in <code>assets/data/ideas.json</code> — each entry needs a problem, audience, and solution.</p>`;

  const init = async () => {
    const roots = document.querySelectorAll("[data-ideas-root]");
    if (!roots.length) return;

    let ideas = [];
    try {
      const base = ideasBase();
      const res = await fetch(`${base}assets/data/ideas.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      ideas = Array.isArray(data.ideas) ? data.ideas : [];
    } catch (err) {
      roots.forEach((root) => {
        root.innerHTML = `<p class="ideas-empty">Could not load ideas. (${escapeHtml(err.message)})</p>`;
      });
      return;
    }

    roots.forEach((root) => {
      const limit = Number(root.dataset.limit || ideas.length);
      const list = ideas.slice(0, limit);
      root.innerHTML = list.length ? renderFeed(list) : renderEmpty();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
