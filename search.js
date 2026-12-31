export function createPortalSearch({ topbar, pages, onNavigate, onNotify }) {
  if (!topbar || document.getElementById("portalSearch")) return null;

  const label = document.createElement("label");
  label.className = "portal-search";
  label.htmlFor = "portalSearch";

  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "⌕";

  const input = document.createElement("input");
  input.id = "portalSearch";
  input.type = "search";
  input.placeholder = "Search portal…";
  input.autocomplete = "off";
  input.setAttribute("aria-label", "Search all portal content");

  label.append(icon, input);
  const actions = topbar.querySelector(".top-actions");
  topbar.insertBefore(label, actions || null);

  // Build the searchable index once rather than re-reading every page on
  // each keypress. Inactive pages are included because they are public content.
  const index = pages.map(page => ({
    route: page.id.replace(/^page-/, ""),
    text: normalizeText(page.innerText || page.textContent || "")
  }));

  function search(query) {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return;

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    const matches = index
      .map(item => {
        const matchedTerms = terms.filter(term => item.text.includes(term)).length;
        const exactPhrase = item.text.includes(normalizedQuery);
        return { ...item, matchedTerms, exactPhrase };
      })
      .filter(item => item.matchedTerms === terms.length)
      .sort((a, b) => Number(b.exactPhrase) - Number(a.exactPhrase));

    if (matches.length) onNavigate(matches[0].route);
    else onNotify("No matching portal content found. Try another search.");
  }

  input.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    search(input.value);
    input.blur();
  });

  return {
    element: label,
    input,
    destroy() { label.remove(); }
  };
}

function normalizeText(value) {
  return value.toLocaleLowerCase().normalize("NFKC").replace(/\s+/g, " ").trim();
}
