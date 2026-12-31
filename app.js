(() => {
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const menu = document.getElementById('menuToggle');
  const crumb = document.getElementById('crumb');
  const pages = [...document.querySelectorAll('.page')];
  const links = [...document.querySelectorAll('.nav-link[data-page]')];
  const toast = document.getElementById('toast') || (() => {
    const el = document.createElement('div'); el.id='toast'; el.className='toast'; el.setAttribute('role','status'); document.body.appendChild(el); return el;
  })();
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function titleFor(page) {
    const link = links.find(item => item.dataset.page === page);
    if (link) return link.textContent.trim();
    const section = document.getElementById('page-' + page);
    return section?.dataset.title || page;
  }
  function showPage(page, updateHash = true) {
    const target = document.getElementById('page-' + page);
    if (!target) return;
    pages.forEach(section => section.classList.toggle('active', section === target));
    links.forEach(link => {
      const active = link.dataset.page === page;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (crumb) crumb.textContent = titleFor(page);
    body.classList.remove('mobile-open');
    if (updateHash) {
      const next = page === 'overview' ? location.pathname + location.search : '#' + page;
      history.replaceState(null, '', next);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
  // Create a real overlay so the mobile drawer can be dismissed without covering content.
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  document.querySelector('.app-shell').appendChild(overlay);
  overlay.addEventListener('click', () => body.classList.remove('mobile-open'));

  menu?.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      body.classList.toggle('mobile-open');
    } else {
      body.classList.toggle('sidebar-collapsed');
    }
  });

  document.addEventListener('click', event => {
    const jump = event.target.closest('[data-go]');
    if (jump) {
      event.preventDefault();
      showPage(jump.dataset.go);
      return;
    }
    const nav = event.target.closest('.nav-link[data-page]');
    if (nav) {
      event.preventDefault();
      showPage(nav.dataset.page);
    }
  });

  // Add a compact search control to the top bar. It searches the page titles and section text.
  const topbar = document.querySelector('.topbar');
  if (topbar && !document.getElementById('portalSearch')) {
    const search = document.createElement('label');
    search.className = 'portal-search';
    search.innerHTML = '<span aria-hidden="true">⌕</span><input id="portalSearch" type="search" placeholder="Search portal…" aria-label="Search portal">';
    const style = document.createElement('style');
    style.textContent = '.portal-search{height:35px;width:min(220px,23vw);display:flex;align-items:center;gap:8px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:#101c27;color:#7e99a9}.portal-search input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--text);font:10px "DM Sans",sans-serif}.portal-search input::placeholder{color:#718696}@media(max-width:760px){.portal-search{width:min(145px,35vw);height:32px}.top-actions{gap:8px}}@media(max-width:390px){.portal-search{width:110px}}';
    document.head.appendChild(style);
    const actions = topbar.querySelector('.top-actions');
    topbar.insertBefore(search, actions || null);
    const input = search.querySelector('input');
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      const query = input.value.trim().toLowerCase();
      if (!query) return;
      const match = pages.find(section => {
        const heading = (section.dataset.title || section.querySelector('h1')?.textContent || '').toLowerCase();
        const navName = titleFor(section.id.replace('page-', '')).toLowerCase();
        return heading.includes(query) || navName.includes(query) || query.split(/\\s+/).some(word => word.length > 2 && (heading.includes(word) || navName.includes(word)));
      });
      if (match) showPage(match.id.replace('page-', ''));
      else notify('No matching section found. Try departments, applications, sessions or rules.');
      input.blur();
    });
  }

  // The portal is public and static: application submissions and live Discord data are not stored here.
  const discordLinks = document.querySelectorAll('a[href="https://discord.com/"]');
  discordLinks.forEach(link => {
    link.addEventListener('click', () => {
      notify('Replace the generic Discord link with your official Shoreline District invite when it is ready.');
    });
  });

  const initial = location.hash.replace('#', '');
  showPage(document.getElementById('page-' + initial) ? initial : 'overview', false);

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') body.classList.remove('mobile-open');
  });
})();