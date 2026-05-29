/**
 * team.js — Team page interactions
 * Builds the 4-card grid and handles the peek panel:
 *   - hover  → preview (hides when mouse leaves)
 *   - click  → pin (persists until another card is clicked or ✕ is pressed)
 */

(function () {
  const team   = window.WII_TEAM || [];
  const grid   = document.getElementById('team-grid');
  const panel  = document.getElementById('peek-panel');
  const closeBtn = document.getElementById('peek-close');

  let pinned      = null;   // id of the currently pinned member
  let leaveTimer  = null;

  // ── Build cards ──────────────────────────────────────────────
  grid.innerHTML = team.map(m => `
    <div
      class="team-card ${m.hasPanel ? 'team-card--interactive' : ''}"
      data-id="${m.id}"
      role="${m.hasPanel ? 'button' : 'article'}"
      tabindex="${m.hasPanel ? '0' : '-1'}"
    >
      <div class="team-card-photo">
        <img src="${m.photo}" alt="${m.name}" draggable="false">
      </div>
      <div class="team-card-body">
        <p class="team-card-name">${m.name}</p>
        <p class="team-card-title">${m.title}</p>
        <p class="team-card-bio">${m.bio}</p>
        ${m.hasPanel ? '<span class="team-card-hint">Hover to explore ↓</span>' : ''}
      </div>
    </div>
  `).join('');

  // ── Card interactions ─────────────────────────────────────────
  grid.querySelectorAll('.team-card--interactive').forEach(card => {
    const id = card.dataset.id;

    card.addEventListener('mouseenter', () => {
      clearTimeout(leaveTimer);
      if (!pinned) showPanel(id);
    });

    card.addEventListener('mouseleave', () => {
      if (pinned) return;
      leaveTimer = setTimeout(hidePanel, 180);
    });

    card.addEventListener('click', () => {
      if (pinned === id) {
        // already pinned — unpin
        pinned = null;
        hidePanel();
      } else {
        pinned = id;
        showPanel(id);
        panel.classList.add('peek-panel--pinned');
      }
    });

    // keyboard support
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') card.click();
    });
  });

  // Keep panel open when mouse moves into it
  panel.addEventListener('mouseenter', () => clearTimeout(leaveTimer));
  panel.addEventListener('mouseleave', () => {
    if (pinned) return;
    leaveTimer = setTimeout(hidePanel, 180);
  });

  // Close button unpins
  closeBtn.addEventListener('click', () => {
    pinned = null;
    hidePanel();
  });

  // Click outside cards + panel to unpin
  document.addEventListener('click', e => {
    if (!e.target.closest('.team-card') && !e.target.closest('.peek-panel')) {
      pinned = null;
      hidePanel();
    }
  });

  // ── Show / hide panel ─────────────────────────────────────────
  function showPanel(id) {
    const m = team.find(t => t.id === id);
    if (!m || !m.hasPanel) return;

    // Populate content
    document.getElementById('peek-name').textContent        = m.name;
    document.getElementById('peek-title').textContent       = m.title;
    document.getElementById('peek-impact-type').textContent = m.impactType || 'Impact';
    document.getElementById('peek-impact').textContent      = m.impact;

    document.getElementById('peek-projects').innerHTML = (m.projects || [])
      .map(p => `
        <div class="peek-project-row">
          <span class="peek-project-name">${escape(p.name)}</span>
          <span class="status-badge">
            <span class="status-dot status-dot--${statusClass(p.status)}"></span>
            ${escape(p.status)}
          </span>
        </div>
      `).join('');

    // Highlight active card
    grid.querySelectorAll('.team-card').forEach(c =>
      c.classList.toggle('team-card--active', c.dataset.id === id)
    );

    panel.setAttribute('aria-hidden', 'false');
    panel.classList.add('peek-panel--visible');
    if (!pinned) panel.classList.remove('peek-panel--pinned');
  }

  function hidePanel() {
    panel.setAttribute('aria-hidden', 'true');
    panel.classList.remove('peek-panel--visible', 'peek-panel--pinned');
    grid.querySelectorAll('.team-card').forEach(c =>
      c.classList.remove('team-card--active')
    );
  }

  // ── Sticky bar (same logic as project page) ───────────────────
  const stickyBar  = document.getElementById('sticky-bar');
  const heroHeader = document.querySelector('.site-header');

  if (stickyBar && heroHeader) {
    const observer = new IntersectionObserver(
      ([entry]) => stickyBar.classList.toggle('visible', !entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(heroHeader);
  }

  // ── Helpers ───────────────────────────────────────────────────
  function escape(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function statusClass(status) {
    const map = { active: 'active', complete: 'complete', completed: 'complete',
                  'on hold': 'hold', draft: 'draft' };
    return map[(status || '').toLowerCase()] ?? 'draft';
  }

})();
