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

  const ideasBase = () => document.body?.dataset?.ideasBase ?? "";

  /** URL to an idea detail page, relative to the current document. */
  const ideaPageHref = (slug) => {
    const base = ideasBase();
    if (base === "../") return `${slug}.html`;
    return `ideas/${slug}.html`;
  };

  const ideaCoverSrc = (idea) => {
    if (!idea) return "";
    const rel = idea.cover || (idea.slug ? `assets/img/ideas/${idea.slug}/cover.jpg` : "");
    if (!rel) return "";
    return `${ideasBase()}${rel}`;
  };

  window.IdeaCommon = {
    STATUS_LABELS,
    escapeHtml,
    ideaPageHref,
    ideaCoverSrc,
    ideasBase,
  };
})();