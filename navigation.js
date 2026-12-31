export function createRouter({ body, menu, crumb, pages, links, onNavigate }) {
  const pageById = new Map(pages.map(page => [page.id, page]));
  const linkByPage = new Map(links.map(link => [link.dataset.page, link]));

  function normalizeRoute(hash = window.location.hash) {
    const route = hash.replace(/^#/, "").replace(/^page-/, "");
    return pageById.has(`page-${route}`) ? route : "overview";
  }

  function titleFor(route) {
    const link = linkByPage.get(route);
    return link?.querySelector(".nav-text")?.textContent.trim()
      || pageById.get(`page-${route}`)?.dataset.title
      || route;
  }

  function closeMobileMenu({ restoreFocus = false } = {}) {
    body.classList.remove("mobile-open");
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Open navigation");
    if (restoreFocus) menu?.focus();
  }

  function navigate(route, { updateHistory = true, replace = false, scroll = true } = {}) {
    const target = pageById.get(`page-${route}`);
    if (!target) return false;

    pages.forEach(page => {
      const active = page === target;
      page.classList.toggle("active", active);
      page.setAttribute("aria-hidden", String(!active));
      page.inert = !active;
    });

    links.forEach(link => {
      const active = link.dataset.page === route;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (crumb) crumb.textContent = titleFor(route);
    closeMobileMenu();

    if (updateHistory) {
      const nextUrl = route === "overview"
        ? window.location.pathname + window.location.search
        : `#page-${route}`;
      const currentRoute = normalizeRoute();
      if (replace) {
        window.history.replaceState({ page: route }, "", nextUrl);
      } else if (currentRoute !== route || window.location.hash !== (route === "overview" ? "" : `#page-${route}`)) {
        window.history.pushState({ page: route }, "", nextUrl);
      }
    }

    if (scroll) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
    onNavigate?.(route);
    return true;
  }

  function handleDocumentClick(event) {
    if (!(event.target instanceof Element)) return;
    const jump = event.target.closest("[data-go]");
    if (jump) {
      const route = jump.dataset.go;
      if (navigate(route)) event.preventDefault();
      return;
    }

    const navLink = event.target.closest(".nav-link[data-page]");
    if (navLink && navigate(navLink.dataset.page)) event.preventDefault();
  }

  function handleHashChange() {
    navigate(normalizeRoute(), { updateHistory: false });
  }

  document.addEventListener("click", handleDocumentClick);
  // Hash changes also fire when the user navigates Back/Forward; a second
  // popstate listener would process the same route transition twice.
  window.addEventListener("hashchange", handleHashChange);

  return {
    navigate,
    normalizeRoute,
    destroy() {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("hashchange", handleHashChange);
    }
  };
}
