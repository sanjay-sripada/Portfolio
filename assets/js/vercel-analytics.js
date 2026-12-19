window.va =
  window.va ||
  function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

(function () {
  if (document.querySelector('script[src="/_vercel/insights/script.js"]')) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);
})();