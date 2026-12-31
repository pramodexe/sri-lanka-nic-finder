// Switches between Find and Information without reloading. Both are real files, so
// direct links, reloads and GitHub Pages work, and the links still work without this script.
(() => {
  const root = new URL('.', document.currentScript.src).href;
  const urls = { home: root, info: root + 'information/' };
  const views = {}, header = document.querySelector('header');

  // Which of the two pages an address belongs to, or undefined for anything else.
  function pageOf(address) {
    const u = new URL(address), path = (u.origin + u.pathname).replace(/index\.html$/, '');
    return Object.keys(urls).find(name => urls[name] === path);
  }

  // Relative links would point elsewhere once the address changes, so make them full ones.
  const fixLinks = (parent, base) => parent.querySelectorAll('a[href], link[rel=icon]').forEach(e => { e.href = new URL(e.getAttribute('href'), base).href; });

  const loading = {};
  function load(name) {
    return loading[name] ??= fetch(urls[name]).then(async answer => {
      if (!answer.ok) throw new Error(answer.status);
      const page = new DOMParser().parseFromString(await answer.text(), 'text/html');
      const nodes = [page.querySelector('main'), page.querySelector('footer')];
      nodes.forEach(node => { fixLinks(node, urls[name]); node.hidden = true; });
      nodes[0].querySelector('[autofocus]')?.removeAttribute('autofocus');
      header.after(...nodes);
      views[name] = nodes;
      UI.addPage(name, nodes, page.title);
      if (name === 'home') startFinder();
    }).catch(error => { delete loading[name]; throw error; });
  }

  function show(name) {
    for (const [other, nodes] of Object.entries(views)) nodes.forEach(node => { node.hidden = other !== name; });
    document.body.classList.remove(current);
    document.body.classList.add(name);
    current = name;
    header.querySelectorAll('nav a').forEach(a => {
      if (pageOf(a.href) === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    UI.setTitle();
  }

  let current = pageOf(location.href), latest = 0;
  if (!current) return;
  fixLinks(document, location.href);
  views[current] = [document.querySelector('main'), document.querySelector('footer')];
  loading[current] = Promise.resolve();

  async function open(address) {
    const name = pageOf(address), turn = ++latest;
    try { await load(name); } catch { location.href = address; return; }
    if (turn !== latest) return;
    if (address !== location.href) history.pushState(null, '', address);
    show(name);
    const hash = new URL(address).hash.slice(1);
    const target = hash && document.getElementById(hash);
    const focus = target || views[name][0].querySelector('h1');
    focus.tabIndex = -1;
    focus.focus({ preventScroll: true });
    if (target) target.scrollIntoView(); else scrollTo(0, 0);
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target) return;
    const name = pageOf(a.href);
    if (!name || (name === current && new URL(a.href).hash)) return;
    e.preventDefault();
    open(a.href);
  });

  addEventListener('popstate', async () => {
    const name = pageOf(location.href), turn = ++latest;
    if (!name || name === current) return;
    try { await load(name); } catch { location.reload(); return; }
    if (turn === latest) show(name);
  });

  // Fetch the other page now, so the first switch is instant.
  load(current === 'home' ? 'info' : 'home').catch(() => {});
})();
