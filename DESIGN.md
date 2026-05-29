# LMI Portfolio — Design Rules

Quick reference for adding new pages, projects, or UI elements while keeping the site visually consistent.

---

## Design Tokens (styles.css `:root`)

All decisions — colors, sizes, spacing — live in CSS custom properties. **Never hardcode a hex value or pixel size directly.** Pick from the token.

### Colors
| Token | Value | Use for |
|---|---|---|
| `--navy` | `#0F2044` | Primary text, headings, borders |
| `--navy-dark` | `#070D1D` | Hero background, footer |
| `--navy-mid` | `#1B3A6B` | Body text, narrative paragraphs |
| `--gold` | `#B8960C` | Accents: labels, active names, section borders |
| `--text-muted` | `#5C6E8A` | Secondary labels, metadata, captions |
| `--border` | `#D4DCEB` | Dividers, card borders |
| `--bg` | `#FFFFFF` | Page background |
| `--bg-subtle` | `#F4F7FC` | Tinted section backgrounds |

### Hero Heights
| Token | Value | Use for |
|---|---|---|
| `--hero-h-full` | `68vh` | Main pages: projects, overview |
| `--hero-h-short` | `55vh` | Inner pages: Team, About, etc. |

To adjust ALL heroes site-wide, change one value here.

### Type Scale
| Token | Value | Use for |
|---|---|---|
| `--text-2xs` | `0.625rem` | Eyebrow labels, metadata tags, status text |
| `--text-xs` | `0.75rem` | Button text, nav links, secondary UI |
| `--text-sm` | `0.875rem` | Supporting body text, captions |
| `--text-base` | `1rem` | Primary body copy, facts |
| `--text-lg` | `1.15rem` | Emphasized body, impact statements |
| `--text-xl` | `1.35rem` | Brand name, subheadings |

Hero titles use `clamp()` for responsive sizing — don't replace those with a token.

### Spacing Scale
| Token | px equiv | Common uses |
|---|---|---|
| `--space-2` | 8px | Tight label gaps |
| `--space-3` | 12px | Label bottom margin |
| `--space-4` | 16px | Nav gaps, inline spacing |
| `--space-5` | 20px | Card photo bottom margin |
| `--space-6` | 24px | Section inner padding |
| `--space-8` | 32px | Grid gaps |
| `--space-10` | 40px | Component separation |
| `--space-12` | 48px | Section spacing |
| `--space-16` | 64px | Large section breaks |

### Transitions
| Token | Value | Use for |
|---|---|---|
| `--ease-fast` | `0.2s ease` | Hover states, color changes |
| `--ease-reveal` | `0.35s ease` | Panel reveals, opacity fades |
| `--ease-slide` | `0.45s cubic-bezier(…)` | Sticky bar slide-in only |

---

## Adding a New Page

### Full page (e.g. a new project or overview)
1. Copy `index.html` as your starting point
2. Use `<section class="hero" id="hero">` — pulls `--hero-h-full` automatically
3. Update the sticky-bar and hero nav active states (`sticky-link--active`, `site-link--active`)
4. Add your data to a new `data-[project].js` file following the shape in `data.js`
5. Add a nav link to **both** sticky bar and hero nav in **every other page**

### Inner page (e.g. Team, About, FAQ)
1. Copy `team.html` as your starting point
2. Hero uses `<section class="hero hero--short" id="hero">` — pulls `--hero-h-short`
3. Same nav/sticky bar rule as above

---

## Adding a New Project

Update `data.js` (or add a new data file) with these fields:

```js
window.WII_PROJECT = {
  name:              "Project Name",      // appears in hero nameplate
  lead:              "First Name",
  status:            "Active",            // Active | Complete | On Hold | Draft
  description:       "...",              // narrative paragraph 1
  whyItMatters:      "...",              // narrative paragraph 2 (italic)
  impactType:        "Decisions",         // label above impact statement
  impactStatement:   "...",              // bold callout in impact card
  audience:          "Team A · Team B",
  officerStakeholder:"Name, Title",
  link:              "https://...",       // artifact button URL (use "#" if none)
};
```

---

## Adding a New Team Member

Add an object to `team-data.js`:

```js
{
  id:         'firstname',               // unique lowercase id
  name:       'First Last',
  title:      'Job Title',
  photo:      'photo-filename.jpg',      // drop photo into root folder
  bio:        'One or two sentences.',
  hasPanel:   true,                      // false = informational card only
  projects:   [{ name: 'Project', status: 'Active' }],
  impactType: 'Decisions',
  impact:     'Impact statement here.',
}
```

---

## Visual Rules (don't break these)

- **Gold is reserved** — only for: eyebrow labels, active state names, the 3px top border on cards/panels. Not for decoration.
- **No solid header bars in heroes** — the nav floats transparently over the dark background.
- **Sticky bar slides from the right** — do not change the direction or remove the animation.
- **White nameplate** — always `rgba(255, 255, 255, 0.75)`, no other background colors.
- **Nav active state** — the current page gets `site-link--active` (hero nav) and `sticky-link--active` (sticky bar), both on the same page.
- **Photos** — `object-fit: cover; object-position: center top` — always square crop, face visible.
