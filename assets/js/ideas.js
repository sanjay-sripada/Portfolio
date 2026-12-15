(() => {
  const STATUS_LABELS = {
    exploring: "Exploring",
    validating: "Validating",
    building: "Building",
    parked: "Parked",
  };

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatLinks = (links) => {
    if (!Array.isArray(links) || links.length === 0) return "";
    const items = links
      .map((link) => {
        const label = escapeHtml(link.label || link.href || "Link");
        const href = escapeHtml(link.href || "#");
        return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      })
      .join("");
    return `<div class="idea-links">${items}</div>`;
  };

  const renderPreviewCard = (idea, index) => {
    const num = String(index + 1).padStart(2, "0");
    const status = STATUS_LABELS[idea.status] || idea.status || "Idea";
    const slug = escapeHtml(idea.slug || "");
    return `
      <article class="idea-card">
        <div class="idea-card-head">
          <span class="idea-idx">${num}</span>
          <span class="status status-${escapeHtml(idea.status || "exploring")}">${escapeHtml(status)}</span>
        </div>
        <h3><a href="ideas/#${slug}">${escapeHtml(idea.title)}</a></h3>
        <p class="idea-category">${escapeHtml(idea.category || "")}</p>
        <p class="idea-pitch">${escapeHtml(idea.pitch || "")}</p>
        <p class="idea-problem-label">Problem</p>
        <p class="idea-problem-teaser">${escapeHtml(idea.problem || "")}</p>
        <a class="idea-more" href="ideas/#${slug}">Read the thesis →</a>
      </article>
    `;
  };

  const renderFullArticle = (idea, index) => {
    const num = String(index + 1).padStart(2, "0");
    const status = STATUS_LABELS[idea.status] || idea.status || "Idea";
    const slug = escapeHtml(idea.slug || `idea-${index + 1}`);
    return `
      <article class="idea-full" id="${slug}">
        <div class="idea-full-head">
          <p class="kicker">${num} · ${escapeHtml(idea.category || "Startup idea")}</p>
          <span class="status status-${escapeHtml(idea.status || "exploring")}">${escapeHtml(status)}</span>
        </div>
        <h2>${escapeHtml(idea.title)}</h2>
        <p class="lead">${escapeHtml(idea.pitch || "")}</p>
        <h3>The problem</h3>
        <p>${escapeHtml(idea.problem || "")}</p>
        <h3>Who it’s for</h3>
        <p>${escapeHtml(idea.audience || "")}</p>
        <h3>What we’d build</h3>
        <p>${escapeHtml(idea.solution || "")}</p>
        <h3>Why now / edge</h3>
        <p>${escapeHtml(idea.differentiation || "")}</p>
        ${formatLinks(idea.links)}
      </article>
    `;
  };

  const renderEmpty = (mode) => {
    if (mode === "preview") {
      return `<p class="ideas-empty">Add ideas in <code>assets/data/ideas.json</code> — each entry needs a problem, audience, and solution.</p>`;
    }
    return `<p class="ideas-empty">No ideas yet. Copy the template in <code>assets/data/ideas.json</code> and add your own.</p>`;
  };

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
      const mode = root.dataset.mode || "preview";
      const limit = Number(root.dataset.limit || ideas.length);

      if (ideas.length === 0) {
        root.innerHTML = renderEmpty(mode);
        return;
      }

      const list = mode === "preview" ? ideas.slice(0, limit) : ideas;
      const html =
        mode === "preview"
          ? `<div class="ideas-grid">${list.map(renderPreviewCard).join("")}</div>`
          : list.map(renderFullArticle).join("");

      root.innerHTML = html;

      if (mode === "full" && window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();