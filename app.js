(() => {
  'use strict';
  const body = document.body;
  const menu = document.getElementById('menuToggle');
  const crumb = document.getElementById('crumb');
  const pages = [...document.querySelectorAll('.page')];
  const links = [...document.querySelectorAll('.nav-link[data-page]')];
  const toast = document.getElementById('toast') || (() => {
    const el = document.createElement('div');
    el.id = 'toast'; el.className = 'toast';
    el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el); return el;
  })();
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }
  links.forEach(link => {
    if (link.querySelector('.nav-text')) return;
    const label = [...link.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim();
    [...link.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).forEach(node => node.remove());
    if (label) {
      const span = document.createElement('span');
      span.className = 'nav-text'; span.textContent = label; link.appendChild(span);
    }
  });
  const style = document.createElement('style');
  style.textContent = 'body.sidebar-collapsed .nav-text{display:none}body.sidebar-collapsed .nav-link{justify-content:center}body.sidebar-collapsed .nav-link>span:first-child{width:auto}';
  document.head.appendChild(style);

  function titleFor(page) {
    const link = links.find(item => item.dataset.page === page);
    return link?.querySelector('.nav-text')?.textContent.trim() || document.getElementById('page-' + page)?.dataset.title || page;
  }
  function normalizeRoute(hash) {
    const value = (hash || '').replace(/^#/, '').replace(/^page-/, '');
    return document.getElementById('page-' + value) ? value : 'overview';
  }
  function showPage(page, options = {}) {
    const target = document.getElementById('page-' + page);
    if (!target) return;
    pages.forEach(section => {
      const active = section === target;
      section.classList.toggle('active', active);
      section.setAttribute('aria-hidden', String(!active));
    });
    links.forEach(link => {
      const active = link.dataset.page === page;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (crumb) crumb.textContent = titleFor(page);
    body.classList.remove('mobile-open');
    if (menu) menu.setAttribute('aria-expanded', 'false');
    if (options.updateHash !== false) {
      const next = page === 'overview' ? location.pathname + location.search : '#page-' + page;
      if (options.replace) history.replaceState({page}, '', next);
      else if (location.hash !== (page === 'overview' ? '' : '#page-' + page)) history.pushState({page}, '', next);
    }
    window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }

  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay'; overlay.setAttribute('aria-hidden', 'true');
  document.querySelector('.app-shell')?.appendChild(overlay);
  overlay.addEventListener('click', () => { body.classList.remove('mobile-open'); menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label', 'Open navigation'); });

  menu?.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      const open = !body.classList.contains('mobile-open');
      body.classList.toggle('mobile-open', open);
      menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    } else body.classList.toggle('sidebar-collapsed');
  });

  document.addEventListener('click', event => {
    const jump = event.target.closest('[data-go]');
    if (jump) { event.preventDefault(); showPage(jump.dataset.go); return; }
    const nav = event.target.closest('.nav-link[data-page]');
    if (nav) { event.preventDefault(); showPage(nav.dataset.page); }
  });
  window.addEventListener('popstate', () => showPage(normalizeRoute(location.hash), {updateHash: false}));
  window.addEventListener('hashchange', () => showPage(normalizeRoute(location.hash), {updateHash: false}));

  const topbar = document.querySelector('.topbar');
  if (topbar && !document.getElementById('portalSearch')) {
    const search = document.createElement('label');
    search.className = 'portal-search';
    search.innerHTML = '<span aria-hidden="true">⌕</span><input id="portalSearch" type="search" placeholder="Search portal…" aria-label="Search all portal content">';
    const searchStyle = document.createElement('style');
    searchStyle.textContent = '.portal-search{height:35px;width:min(220px,23vw);display:flex;align-items:center;gap:8px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:#101010;color:#aaa}.portal-search input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--text);font:10px "DM Sans",sans-serif}.portal-search input::placeholder{color:#888}@media(max-width:760px){.portal-search{width:min(145px,35vw);height:32px}.top-actions{gap:8px}}@media(max-width:390px){.portal-search{width:110px}}';
    document.head.appendChild(searchStyle);
    topbar.insertBefore(search, topbar.querySelector('.top-actions'));
    search.querySelector('input').addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      const query = event.target.value.trim().toLocaleLowerCase();
      if (!query) return;
      const terms = query.split(/\s+/).filter(word => word.length > 1);
      const match = pages.find(section => {
        const content = (section.innerText || section.textContent || '').toLocaleLowerCase();
        return content.includes(query) || terms.some(term => content.includes(term));
      });
      if (match) showPage(match.id.replace('page-', ''));
      else notify('No matching portal content found. Try departments, applications, sessions or rules.');
      event.target.blur();
    });
  }
  document.querySelectorAll('[data-current-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
  const initial = normalizeRoute(location.hash);
  showPage(initial, {updateHash: false});
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') { body.classList.remove('mobile-open'); menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label', 'Open navigation'); }
  });
})();