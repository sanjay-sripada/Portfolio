(() => {
  const { STATUS_LABELS, escapeHtml, researchBase, parseTopics } = window.IdeaCommon;

  const JUMP_LINKS = [
    { href: "#abstract", label: "Abstract" },
    { href: "#problem", label: "Problem" },
    { href: "#vision", label: "Vision" },
    { href: "#multimodal", label: "Multimodal" },
    { href: "#knowledge", label: "Knowledge" },
    { href: "#jepa", label: "JEPA" },
    { href: "#experiences", label: "Experiences" },
    { href: "#example", label: "Example" },
    { href: "#architecture", label: "Architecture" },
    { href: "#implementation", label: "Status" },
    { href: "#challenges", label: "Challenges" },
    { href: "#roadmap", label: "Roadmap" },
    { href: "#conclusion", label: "Vision" },
  ];

  const setMeta = (topic) => {
    const title = `Notera AI · Personal Intelligence for Learning · Sanjay Sripada`;
    document.title = title;
    const desc =
      topic.pitch ||
      "Research vision and architecture for Notera AI — a Personal Intelligence Engine for Learning with honest implementation status.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = desc;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href =
        "https://sanjay-sripada.vercel.app/research/notera-personal-intelligence.html";
    }
    const relPath =
      topic.cover || `assets/img/research/notera-personal-intelligence/cover.jpg`;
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
    <nav class="notera-jump" aria-label="On this page">
      <ul>
        ${JUMP_LINKS.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join("")}
      </ul>
    </nav>
  `;

  const renderPager = (index, total, topics) => {
    const prev = index > 0 ? topics[index - 1] : null;
    const next = index < total - 1 ? topics[index + 1] : null;
    const nav = (other, label) =>
      other ? `<a class="idea-pager-link" href="${escapeHtml(other.slug)}.html">${label}</a>` : "";
    return `
      <nav class="idea-pager" aria-label="Other research topics">
        ${nav(prev, `← ${escapeHtml(prev?.title || "Previous")}`)}
        <a class="idea-pager-link idea-pager-all" href="index.html">All research</a>
        ${nav(next, `${escapeHtml(next?.title || "Next")} →`)}
      </nav>
    `;
  };

  const init = async () => {
    const root = document.querySelector("[data-idea-detail-root]");
    if (!root) return;
    const slug = document.body.dataset.ideaSlug || "notera-personal-intelligence";
    const base = researchBase();

    let topics = [];
    try {
      const res = await fetch(`${base}assets/data/research.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      topics = parseTopics(data);
    } catch (err) {
      root.innerHTML = `<p class="research-empty">Could not load research metadata. (${escapeHtml(err.message)})</p>`;
      return;
    }

    const index = topics.findIndex((i) => i.slug === slug);
    const topic =
      index >= 0
        ? topics[index]
        : { slug, title: "Personal Intelligence for Learning", status: "building" };
    window.__researchList = topics;
    setMeta(topic);

    let bodyHtml = "";
    try {
      const vRes = await fetch(
        `${base}assets/content/research/notera-personal-intelligence-body.html`
      );
      if (!vRes.ok) throw new Error(`HTTP ${vRes.status}`);
      bodyHtml = await vRes.text();
      bodyHtml = bodyHtml.replace(/src="\.\.\//g, `src="${base}`);
      bodyHtml = bodyHtml.replace(/href="\.\.\/project\//g, `href="${base}project/`);
    } catch (err) {
      root.innerHTML = `<p class="research-empty">Could not load article. (${escapeHtml(err.message)})</p>`;
      return;
    }

    const statusKey = topic.status || "building";
    const status = STATUS_LABELS[statusKey] || topic.status || "Building";
    const byline = `
      <div class="idea-post-meta" style="margin-bottom:1rem">
        <span class="status status-${escapeHtml(statusKey)}">${escapeHtml(status)}</span>
        <span class="idea-post-byline">${escapeHtml(topic.category || "Learning AI · Notera")}</span>
      </div>
    `;

    root.innerHTML =
      byline + renderJumpNav() + bodyHtml + renderPager(index, topics.length, topics);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();