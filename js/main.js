// Sales Hub — landing + per-page interactions
// - Renders tile grid from window.TILES
// - Role/vertical/search filters (client-side)
// - Copy-to-clipboard for prompt cards
// - Side-nav scrollspy for deep pages

(function () {
  'use strict';

  // ---------- Landing: render tiles ----------
  const grid = document.getElementById('tile-grid');

  if (grid && window.TILES && window.ZONES) {
    function tilePath(t) {
      return t.status === 'live'
        ? `./tiles/${t.slug}.html`
        : `./tiles/${t.slug}.html`; // stubs live in same folder
    }

    function render(filtered) {
      grid.innerHTML = '';
      filtered.forEach(t => {
        const z = window.ZONES[t.zone];
        const a = document.createElement('a');
        a.className = 'tile' + (t.status === 'stub' ? ' is-stub' : '');
        a.href = tilePath(t);
        a.style.setProperty('--zone-color', z.color);
        a.innerHTML = `
          <div class="tile-zone-tag">${z.tag} · ${z.name}</div>
          <div class="tile-icon">${t.icon}</div>
          <div class="tile-title">${t.title}</div>
          <div class="tile-promise">${t.promise}</div>
          <div class="tile-meta">
            <span class="${t.status === 'live' ? 'status-live' : 'status-stub'}">
              ${t.status === 'live' ? '● Live' : '○ Coming soon'}
            </span>
            <span>${t.status === 'live' ? (t.users + ' reps · ' + t.updated) : 'in production'}</span>
          </div>
          <span class="tile-arrow">→</span>
        `;
        grid.appendChild(a);
      });

      const empty = document.getElementById('empty-state');
      if (filtered.length === 0) empty.classList.remove('hidden');
      else empty.classList.add('hidden');
    }

    const fRole = document.getElementById('filter-role');
    const fVert = document.getElementById('filter-vertical');
    const fSearch = document.getElementById('filter-search');

    function applyFilters() {
      const role = fRole.value;
      const vert = fVert.value;
      const q = fSearch.value.trim().toLowerCase();

      const filtered = window.TILES.filter(t => {
        if (role && !(t.roles || []).includes(role)) return false;
        if (vert && !(t.verticals || []).includes(vert)) return false;
        if (q) {
          const hay = (t.title + ' ' + t.promise).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      render(filtered);
    }

    fRole.addEventListener('change', applyFilters);
    fVert.addEventListener('change', applyFilters);
    fSearch.addEventListener('input', applyFilters);

    const reset = document.getElementById('reset-filters');
    if (reset) {
      reset.addEventListener('click', e => {
        e.preventDefault();
        fRole.value = ''; fVert.value = ''; fSearch.value = '';
        applyFilters();
      });
    }

    render(window.TILES);
  }

  // ---------- Deep pages: copy prompt buttons ----------
  document.querySelectorAll('.prompt-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const card = btn.closest('.prompt-card, .master-prompt');
      const body = card ? card.querySelector('.prompt-body') : null;
      if (!body) return;
      try {
        await navigator.clipboard.writeText(body.textContent.trim());
        const old = btn.textContent;
        btn.textContent = '✓ Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = old;
          btn.classList.remove('copied');
        }, 1600);
      } catch (e) {
        btn.textContent = '✗ Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
      }
    });
  });

  // ---------- Deep pages: side-nav scrollspy ----------
  const sideLinks = document.querySelectorAll('.side-nav a[href^="#"]');
  if (sideLinks.length) {
    const sections = Array.from(sideLinks).map(a => {
      const id = a.getAttribute('href').slice(1);
      return { link: a, section: document.getElementById(id) };
    }).filter(x => x.section);

    function spy() {
      const scrollY = window.scrollY + 140;
      let current = sections[0];
      for (const s of sections) {
        if (s.section.offsetTop <= scrollY) current = s;
      }
      sections.forEach(s => s.link.classList.toggle('active', s === current));
    }

    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }
})();
