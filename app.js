/**
 * app.js — WII Portfolio renderer
 * Reads window.WII_PROJECT from data.js and populates the DOM.
 */

// ── Smart sticky bar ──────────────────────────────────────────
// The transparent nav lives inside the hero and scrolls with the page.
// The sticky bar slides in from the right the moment the hero nav
// scrolls off the top, and slides back out when you return.
const stickyBar  = document.getElementById('sticky-bar');
const heroHeader = document.querySelector('.site-header');

if (stickyBar && heroHeader) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      stickyBar.classList.toggle('visible', !entry.isIntersecting);
    },
    { threshold: 0, rootMargin: '0px' }
  );
  observer.observe(heroHeader);
}

document.addEventListener('DOMContentLoaded', () => {
  const p = window.WII_PROJECT;

  if (!p) {
    console.error('[WII] No project data found. Check data.js.');
    return;
  }

  // ── Page title ───────────────────────────────────────────
  document.title = `${p.name} — Labor Market Insights`;

  // ── Hero ─────────────────────────────────────────────────
  setText('project-name', p.name);

  // ── Narrative ────────────────────────────────────────────
  setText('project-description', p.description);
  setText('project-why', p.whyItMatters);

  // ── Impact callout ───────────────────────────────────────
  setText('impact-type', p.impactType);
  setText('impact-statement', p.impactStatement);

  // ── Artifact link ────────────────────────────────────────
  const artifactLink    = id('artifact-link');
  const artifactSection = id('artifact-section');

  if (p.link && p.link !== '#') {
    artifactLink.href = p.link;
  } else {
    artifactSection.style.display = 'none';
  }

  // ── Key Facts grid ───────────────────────────────────────
  const facts = [
    { label: 'Lead',                value: p.lead },
    { label: 'Audience',            value: p.audience },
    { label: 'Officer Stakeholder', value: p.officerStakeholder },
    { label: 'Status',              value: p.status, isStatus: true },
  ].filter(f => f.value);

  id('facts-grid').innerHTML = facts
    .map(f => factItemHTML(f.label, f.value, f.isStatus))
    .join('');
});

/* ── Helpers ──────────────────────────────────────────────── */

function id(elementId) {
  return document.getElementById(elementId);
}

function setText(elementId, text) {
  const el = id(elementId);
  if (el && text) el.textContent = text;
}

function escape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function statusBadge(status) {
  const statusMap = {
    'active':    'active',
    'complete':  'complete',
    'completed': 'complete',
    'on hold':   'hold',
    'on-hold':   'hold',
    'draft':     'draft',
  };
  const cls = statusMap[status.toLowerCase()] ?? 'draft';
  return `<span class="status-badge">
    <span class="status-dot status-dot--${cls}"></span>${escape(status)}
  </span>`;
}

function factItemHTML(label, value, isStatus = false) {
  const valueHTML = isStatus ? statusBadge(value) : escape(value);
  return `
    <div class="fact-item">
      <span class="fact-label">${escape(label)}</span>
      <span class="fact-value">${valueHTML}</span>
    </div>`;
}
