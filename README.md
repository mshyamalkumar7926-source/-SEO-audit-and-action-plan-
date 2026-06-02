# ◈ SEO Audit Pro

**A fast, beautiful, fully client-side SEO audit and action plan tool.**
Enter any public URL and instantly get a scored audit across 47 SEO signals, with a prioritized action plan to improve your rankings.

---

## 📁 Project Structure

```
seo-audit/
├── index.html   — Main HTML structure & page layout
├── style.css    — All styles (CSS variables, responsive design, animations)
├── script.js    — Audit engine, score computation, rendering & interactivity
└── README.md    — This file
```

---

## 🚀 Getting Started

No build step, no dependencies, no backend.

```bash
# Clone or download the project
git clone https://github.com/your-org/seo-audit-pro.git
cd seo-audit-pro

# Open in browser (any modern browser works)
open index.html
# OR serve via a local server for full functionality
npx serve .
```

Then enter any public URL in the input field and click **Analyze Now**.

---

## ✨ Features

| Feature | Details |
|---|---|
| **47 SEO Checks** | Technical, Content, On-Page, and Performance categories |
| **Live Score Ring** | Animated SVG score out of 100 with per-category breakdown |
| **Findings Grid** | Filterable cards (Critical / Warning / Passed) |
| **Action Plan** | Prioritized list of fixes ranked by SEO impact (High / Medium / Low) |
| **Export Report** | Download a full JSON audit report |
| **FAQ Section** | Accordion-style answers to common questions |
| **Responsive Design** | Works on mobile, tablet, and desktop |
| **No Sign-Up** | Completely free, no authentication required |

---

## 📂 File Descriptions

### `index.html`
The complete HTML skeleton of the site. Structured with semantic sections:
- **`<header>`** — Fixed navigation bar with logo, nav links, and CTA button
- **`#hero`** — Hero section with the main URL input and animated stats
- **`#resultsSection`** — Hidden until audit runs; reveals score overview, findings, and action plan
- **`#features`** — Feature cards explaining what's checked
- **`.how-section`** — 3-step process explainer
- **`#faq`** — Accordion FAQ
- **`<footer>`** — Brand footer

All Google Fonts (Syne, IBM Plex Mono, Fraunces) are loaded via `<link>` preconnect in the `<head>`.

---

### `style.css`
Built around a dark editorial aesthetic with CSS custom properties:

```css
:root {
  --bg:     #0c0c0e;          /* Deep black base */
  --accent: #c8f135;          /* Lime green accent */
  --font-display: 'Syne';     /* Headlines & UI */
  --font-body:    'Fraunces'; /* Body copy */
  --font-mono:    'IBM Plex Mono'; /* Labels, tags, code */
}
```

Key sections in the file:
| Section | Description |
|---|---|
| `Variables` | All design tokens |
| `Reset` | Box-sizing, base element reset |
| `Header` | Fixed nav, blur backdrop |
| `Hero` | Grid background, glowing radial, input group |
| `Results` | Score ring, breakdown bars, issue cards |
| `Features` | Hover-lift card grid |
| `How it Works` | Step connectors |
| `FAQ` | Accordion animation |
| `Responsive` | Mobile-first `@media` breakpoints |

---

### `script.js`
Handles all interactivity. No external libraries used.

#### Key Functions

| Function | Purpose |
|---|---|
| `runAudit()` | Validates URL, shows loading state, triggers simulation |
| `simulateAudit(url)` | Randomises pass/fail for all 47 checks (URL-seeded for consistency) |
| `computeScores(results)` | Calculates weighted scores per category and overall |
| `renderScores(scores)` | Animates score ring and breakdown bar fills |
| `renderIssues(results)` | Injects issue cards into the findings grid |
| `renderActionPlan(actions)` | Builds prioritised action list |
| `filterIssues(filter, btn)` | Shows/hides cards by severity filter |
| `toggleFaq(btn)` | Accordion open/close for FAQ items |
| `exportReport()` | Serialises audit to JSON and triggers download |

#### Audit Data Structure
Each check in `ALL_CHECKS` is an object:
```js
{
  id:     "title_tag",       // Unique identifier
  cat:    "onpage",          // Category: technical | content | onpage | perf
  title:  "Title Tag",       // Display name
  desc:   "...",             // What was checked
  weight: 9,                 // Importance (1–9, used for scoring)
  pass:   null               // null = randomised; true/false = forced
}
```

---

## 🎨 Design System

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0c0c0e` | Page background |
| `--bg-card` | `#16161a` | Card / panel backgrounds |
| `--accent` | `#c8f135` | CTAs, score ring, highlights |
| `--red` | `#ff4d4d` | Critical issues |
| `--yellow` | `#f5c518` | Warnings |
| `--green` | `#4dff9a` | Passed checks |

**Fonts:**
- **Syne 800** — Display headings, navigation, buttons
- **Fraunces 300/500** — Body paragraphs
- **IBM Plex Mono** — Labels, badges, monospaced values

---

## 🔧 Customisation

### Change the pass-rate bias
In `script.js`, adjust `basePct` in `simulateAudit()`:
```js
const basePct = 45 + (seed % 30); // Change range to adjust average pass rate
```

### Add a new check
Append to `ALL_CHECKS` in `script.js`:
```js
{ id: "my_check", cat: "technical", title: "My New Check",
  desc: "What this check validates.", weight: 5, pass: null }
```
Add a matching fix to `ACTION_FIXES`:
```js
my_check: { action: "How to fix it", priority: "medium", detail: "Detailed steps." }
```

### Change the accent color
In `style.css`:
```css
:root { --accent: #your-color; }
```

---

## 📊 SEO Checks Covered (47 total)

### Technical (12)
HTTPS/SSL · robots.txt · XML Sitemap · Canonical Tags · Structured Data ·
hreflang · Broken Links · Redirect Chains · Noindex Pages · Crawl Budget ·
Pagination Handling · AMP

### Content (11)
Thin Content · Duplicate Content · Keyword in H1 · Readability · Content Freshness ·
Multimedia · E-E-A-T Signals · Target Word Count · Keyword in Body · FAQ Schema

### On-Page (12)
Title Tag · Meta Description · H1 Tag · Heading Hierarchy · Image Alt Text ·
URL Structure · Open Graph · Twitter Card · Internal Links · External Links ·
Breadcrumbs · Favicon

### Performance (12)
LCP · CLS · FID/INP · TTFB · Page Weight · Image Optimisation ·
Render-Blocking Resources · Browser Caching · CDN · Mobile Speed ·
Lazy Loading · Minified Assets · Preconnect Hints

---

## ⚠️ Disclaimer

This tool **simulates** an SEO audit for demonstration and educational purposes. Checks are randomised on the client side and do not reflect actual live crawl data. For production-grade audits, integrate with real APIs (Google Search Console, Lighthouse, Screaming Frog, etc.).

---

## 📝 License

MIT — free to use, fork, and extend.

---

*Built with vanilla HTML, CSS, and JavaScript. No frameworks. No build tools. No nonsense.*
