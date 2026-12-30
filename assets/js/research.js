(() => {
  const { STATUS_LABELS, escapeHtml, ideaPageHref, researchBase, ideaCoverSrc, parseTopics } =
    window.IdeaCommon;

  const renderCover = (topic, index) => {
    const src = ideaCoverSrc(topic);
    if (src) {
      const alt = `${topic.title || "Research topic"} cover illustration`;
      const fallback = escapeHtml(`${researchBase()}assets/img/research/${topic.slug}/cover.jpg`);
      return `<div class="idea-post-cover"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="1280" height="720" loading="lazy" decoding="async" onerror="if(this.dataset.fallback){return}this.dataset.fallback=1;this.src='${fallback}'"></div>`;
    }
    const num = String(index + 1).padStart(2, "0");
    return `<div class="idea-post-cover idea-post-cover-placeholder" aria-hidden="true"><span>${num}</span></div>`;
  };

  const renderMeta = (topic) => {
    const statusKey = topic.status || "exploring";
    const status = STATUS_LABELS[statusKey] || topic.status || "Exploring";
    const category = topic.category || "Research direction";
    return `
      <div class="idea-post-meta">
        <span class="status status-${escapeHtml(statusKey)}">${escapeHtml(status)}</span>
        <span class="idea-post-byline">${escapeHtml(category)}</span>
      </div>
    `;
  };

  const renderPost = (topic, index) => {
    const href = escapeHtml(ideaPageHref(topic.slug || ""));
    const excerpt = escapeHtml(topic.pitch || topic.problem || "");
    return `
      <article class="idea-post">
        <a class="idea-post-link" href="${href}">
          ${renderCover(topic, index)}
          <div class="idea-post-body">
            ${renderMeta(topic)}
            <h2 class="idea-post-title">${escapeHtml(topic.title)}</h2>
            <p class="idea-post-excerpt">${excerpt}</p>
            <span class="idea-post-cta">Read more</span>
          </div>
        </a>
      </article>
    `;
  };

  const renderFeed = (topics) => {
    if (!topics.length) return renderEmpty();
    return `
      <div class="research-feed">
        ${topics.map((topic, i) => renderPost(topic, i)).join("")}
      </div>
    `;
  };

  const renderEmpty = () =>
    `<p class="research-empty">Add topics in <code>assets/data/research.json</code> — each entry needs a problem, audience, and solution.</p>`;

  const init = async () => {
    const roots = document.querySelectorAll("[data-research-root]");
    if (!roots.length) return;

    let topics = [];
    try {
      const base = researchBase();
      const res = await fetch(`${base}assets/data/research.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      topics = parseTopics(data);
    } catch (err) {
      roots.forEach((root) => {
        root.innerHTML = `<p class="research-empty">Could not load research topics. (${escapeHtml(err.message)})</p>`;
      });
      return;
    }

    roots.forEach((root) => {
      const limit = Number(root.dataset.limit || topics.length);
      const list = topics.slice(0, limit);
      root.innerHTML = list.length ? renderFeed(list) : renderEmpty();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();