(() => {
  const { STATUS_LABELS, escapeHtml, ideaPageHref } = window.IdeaCommon;

  const renderPreviewCard = (idea, index) => {
    const num = String(index + 1).padStart(2, "0");
    const status = STATUS_LABELS[idea.status] || idea.status || "Idea";
    const href = escapeHtml(ideaPageHref(idea.slug || ""));
    return `
      <article class="idea-card">
        <div class="idea-card-head">
          <span class="idea-idx">${num}</span>
          <span class="status status-${escapeHtml(idea.status || "exploring")}">${escapeHtml(status)}</span>
        </div>
        <h3><a href="${href}">${escapeHtml(idea.title)}</a></h3>
        <p class="idea-category">${escapeHtml(idea.category || "")}</p>
        <p class="idea-pitch">${escapeHtml(idea.pitch || "")}</p>
        <p class="idea-problem-label">Problem</p>
        <p class="idea-problem-teaser">${escapeHtml(idea.problem || "")}</p>
        <a class="idea-more" href="${href}">Read more →</a>
      </article>
    `;
  };

  const renderEmpty = () =>
    `<p class="ideas-empty">Add ideas in <code>assets/data/ideas.json</code> — each entry needs a problem, audience, and solution.</p>`;

  const init = async () => {
    const roots = document.querySelectorAll("[data-ideas-root]");
    if (!roots.length) return;

    let ideas = [];
    try {
      const base = document.body.dataset.ideasBase || "";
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

      if (ideas.length === 0) {
        root.innerHTML = renderEmpty();
        return;
      }

      const list = ideas.slice(0, limit);
      root.innerHTML = `<div class="ideas-grid">${list.map(renderPreviewCard).join("")}</div>`;
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();