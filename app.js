import { createRouter } from "./navigation.js";
import { createPortalSearch } from "./search.js";
import {
  bindNavigationControls,
  createToast,
  prepareNavigationLabels,
  updateCurrentYear
} from "./ui.js";

function initializePortal() {
  const body = document.body;
  const menu = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const crumb = document.getElementById("crumb");
  const pages = [...document.querySelectorAll(".page")];
  const links = [...document.querySelectorAll(".nav-link[data-page]")];
  const topbar = document.querySelector(".topbar");

  if (!pages.length) return;

  const toast = createToast();
  prepareNavigationLabels(links);

  const router = createRouter({ body, menu, crumb, pages, links });
  bindNavigationControls({ body, menu, sidebar });

  createPortalSearch({
    topbar,
    pages,
    onNavigate: route => router.navigate(route),
    onNotify: message => toast.show(message)
  });

  updateCurrentYear();

  // Initialize the URL-selected view without adding a browser-history entry.
  router.navigate(router.normalizeRoute(), {
    updateHistory: false,
    scroll: false
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializePortal, { once: true });
} else {
  initializePortal();
}
