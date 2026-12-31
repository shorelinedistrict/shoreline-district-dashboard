export function createToast() {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    document.body.appendChild(toast);
  }

  let timer = 0;
  return {
    show(message) {
      toast.textContent = message;
      toast.classList.add("show");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
    },
    destroy() {
      window.clearTimeout(timer);
      toast.classList.remove("show");
    }
  };
}

export function updateCurrentYear(root = document) {
  const year = String(new Date().getFullYear());
  root.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = year;
  });
}

export function prepareNavigationLabels(links) {
  links.forEach(link => {
    if (link.querySelector(".nav-text")) return;

    const textNodes = [...link.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
    const label = textNodes.map(node => node.textContent).join(" ").trim();
    textNodes.forEach(node => node.remove());

    if (!label) return;
    const text = document.createElement("span");
    text.className = "nav-text";
    text.textContent = label;
    link.appendChild(text);
  });
}

export function bindNavigationControls({ body, menu, sidebar, onClose }) {
  if (!menu) return () => {};

  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  overlay.setAttribute("aria-hidden", "true");
  sidebar?.parentElement?.appendChild(overlay);

  function close({ restoreFocus = false } = {}) {
    body.classList.remove("mobile-open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    if (restoreFocus) menu.focus();
    onClose?.();
  }

  function toggle() {
    if (!window.matchMedia("(max-width: 760px)").matches) {
      body.classList.toggle("sidebar-collapsed");
      return;
    }

    const open = !body.classList.contains("mobile-open");
    body.classList.toggle("mobile-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (open) sidebar?.querySelector(".nav-link")?.focus();
  }

  function handleKeydown(event) {
    if (event.key === "Escape" && body.classList.contains("mobile-open")) {
      close({ restoreFocus: true });
    }
  }

  function handleResize() {
    if (!window.matchMedia("(max-width: 760px)").matches) close();
  }

  menu.addEventListener("click", toggle);
  overlay.addEventListener("click", () => close({ restoreFocus: true }));
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("resize", handleResize, { passive: true });

  return () => {
    menu.removeEventListener("click", toggle);
    document.removeEventListener("keydown", handleKeydown);
    window.removeEventListener("resize", handleResize);
    overlay.remove();
  };
}
