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

  const researchBase = () => document.body?.dataset?.researchBase ?? "";

  /** URL to a research topic detail page, relative to the current document. */
  const ideaPageHref = (slug) => {
    const base = researchBase();
    if (base === "../") return `${slug}.html`;
    return `research/${slug}.html`;
  };

  const ideaCoverSrc = (topic) => {
    if (!topic) return "";
    const rel = topic.cover || (topic.slug ? `assets/img/research/${topic.slug}/cover.jpg` : "");
    if (!rel) return "";
    return `${researchBase()}${rel}`;
  };

  const parseTopics = (data) => {
    if (!data || typeof data !== "object") return [];
    if (Array.isArray(data.topics)) return data.topics;
    if (Array.isArray(data.ideas)) return data.ideas;
    return [];
  };

  window.IdeaCommon = {
    STATUS_LABELS,
    escapeHtml,
    ideaPageHref,
    ideaCoverSrc,
    researchBase,
    parseTopics,
  };
})();