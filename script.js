/**
 * SEO Audit Pro — script.js
 * Handles audit simulation, score animation, issue rendering,
 * action plan generation, filtering, FAQ, and export.
 */

"use strict";

/* ═══════════════════════════════════════════
   AUDIT DATA — 47 SEO checks across 4 categories
═══════════════════════════════════════════ */

const ALL_CHECKS = [
  // ── Technical ──
  { id: "https",       cat: "technical", title: "HTTPS / SSL",              desc: "Site is served over a secure HTTPS connection.",                        weight: 8,  pass: true  },
  { id: "robots",      cat: "technical", title: "robots.txt present",       desc: "A robots.txt file was found and is parseable.",                         weight: 5,  pass: null  },
  { id: "sitemap",     cat: "technical", title: "XML Sitemap",              desc: "An XML sitemap was detected at /sitemap.xml.",                          weight: 5,  pass: null  },
  { id: "canonical",   cat: "technical", title: "Canonical Tags",           desc: "Canonical tags are present and point to the correct URL.",              weight: 6,  pass: null  },
  { id: "schema",      cat: "technical", title: "Structured Data (Schema)", desc: "JSON-LD or Microdata schema markup detected.",                          weight: 7,  pass: null  },
  { id: "hreflang",    cat: "technical", title: "hreflang Tags",            desc: "hreflang attributes correctly configured for international targeting.",  weight: 4,  pass: null  },
  { id: "404",         cat: "technical", title: "Broken Links (4xx)",       desc: "No broken internal links detected.",                                    weight: 7,  pass: null  },
  { id: "redirect",    cat: "technical", title: "Redirect Chains",          desc: "No redirect chains (3xx → 3xx) found.",                                 weight: 5,  pass: null  },
  { id: "noindex",     cat: "technical", title: "Noindex Pages",            desc: "No critical pages are accidentally blocked from indexing.",              weight: 9,  pass: null  },
  { id: "crawl",       cat: "technical", title: "Crawl Budget Waste",       desc: "No significant crawl budget wasted on non-canonical pages.",             weight: 6,  pass: null  },
  { id: "pagination",  cat: "technical", title: "Pagination Handling",      desc: "rel=next/prev or similar pagination strategy detected.",                 weight: 3,  pass: null  },
  { id: "amp",         cat: "technical", title: "AMP Pages",                desc: "AMP versions available for key content pages.",                         weight: 2,  pass: null  },

  // ── Content ──
  { id: "thin",        cat: "content", title: "Thin Content",              desc: "No pages with fewer than 300 words detected on crawled pages.",         weight: 8,  pass: null  },
  { id: "duplicate",   cat: "content", title: "Duplicate Content",         desc: "No significant duplicate content found across pages.",                  weight: 7,  pass: null  },
  { id: "keyword",     cat: "content", title: "Keyword in H1",             desc: "Primary keyword appears in the H1 heading.",                            weight: 7,  pass: null  },
  { id: "readability", cat: "content", title: "Readability Score",         desc: "Content scores at Flesch–Kincaid grade 8 or below.",                   weight: 5,  pass: null  },
  { id: "freshness",   cat: "content", title: "Content Freshness",         desc: "Key pages have been updated within the last 180 days.",                 weight: 5,  pass: null  },
  { id: "multimedia",  cat: "content", title: "Multimedia Content",        desc: "Pages include images or video to support written content.",              weight: 4,  pass: null  },
  { id: "e-e-a-t",     cat: "content", title: "E-E-A-T Signals",           desc: "Author bios, dates, sources, and trust signals are present.",           weight: 6,  pass: null  },
  { id: "wordcount",   cat: "content", title: "Target Word Count",         desc: "Key landing pages meet minimum word count for competitive queries.",     weight: 5,  pass: null  },
  { id: "internal_kw", cat: "content", title: "Keyword in Body",           desc: "Target keyword naturally distributed throughout body content.",          weight: 6,  pass: null  },
  { id: "faq_schema",  cat: "content", title: "FAQ Schema",                desc: "FAQ structured data implemented for rich snippet eligibility.",          weight: 3,  pass: null  },

  // ── On-Page ──
  { id: "title_tag",   cat: "onpage", title: "Title Tag",                  desc: "Title tag present, 50–60 chars, contains target keyword.",               weight: 9,  pass: null  },
  { id: "meta_desc",   cat: "onpage", title: "Meta Description",           desc: "Meta description present, 120–158 chars, contains CTA.",                 weight: 7,  pass: null  },
  { id: "h1",          cat: "onpage", title: "H1 Tag",                     desc: "Exactly one H1 tag on the page.",                                        weight: 7,  pass: null  },
  { id: "heading_hier",cat: "onpage", title: "Heading Hierarchy",          desc: "H1 → H2 → H3 heading structure is logical and sequential.",              weight: 6,  pass: null  },
  { id: "alt_text",    cat: "onpage", title: "Image Alt Text",             desc: "All meaningful images have descriptive alt attributes.",                  weight: 6,  pass: null  },
  { id: "url_struct",  cat: "onpage", title: "URL Structure",              desc: "URLs are short, descriptive, and use hyphens.",                          weight: 5,  pass: null  },
  { id: "og_tags",     cat: "onpage", title: "Open Graph Tags",            desc: "og:title, og:description, og:image present for social sharing.",         weight: 5,  pass: null  },
  { id: "twitter_card",cat: "onpage", title: "Twitter Card",               desc: "twitter:card meta tags configured correctly.",                           weight: 3,  pass: null  },
  { id: "internal_links",cat:"onpage",title: "Internal Linking",           desc: "Page has at least 3 relevant internal links with descriptive anchor text.",weight: 6, pass: null },
  { id: "external_links",cat:"onpage",title: "External Links",             desc: "Outbound links to authoritative sources are present.",                   weight: 4,  pass: null  },
  { id: "breadcrumbs", cat: "onpage", title: "Breadcrumb Navigation",      desc: "Breadcrumbs present and structured data applied.",                       weight: 4,  pass: null  },
  { id: "fav_icon",    cat: "onpage", title: "Favicon",                    desc: "Favicon is set and loads correctly.",                                    weight: 1,  pass: null  },

  // ── Performance ──
  { id: "lcp",         cat: "perf", title: "LCP (Largest Contentful Paint)",desc: "LCP is under 2.5 seconds.",                                             weight: 9,  pass: null  },
  { id: "cls",         cat: "perf", title: "CLS (Cumulative Layout Shift)", desc: "CLS score is below 0.1.",                                               weight: 8,  pass: null  },
  { id: "fid",         cat: "perf", title: "FID / INP",                    desc: "Interaction to Next Paint (INP) is under 200ms.",                        weight: 7,  pass: null  },
  { id: "ttfb",        cat: "perf", title: "TTFB (Time to First Byte)",    desc: "Server response time under 600ms.",                                      weight: 7,  pass: null  },
  { id: "page_size",   cat: "perf", title: "Page Weight",                  desc: "Total page weight under 2MB.",                                           weight: 6,  pass: null  },
  { id: "img_opt",     cat: "perf", title: "Image Optimisation",           desc: "Images served in next-gen formats (WebP/AVIF) and properly compressed.", weight: 7,  pass: null  },
  { id: "render_block",cat: "perf", title: "Render-Blocking Resources",    desc: "No blocking CSS/JS in the critical rendering path.",                     weight: 6,  pass: null  },
  { id: "caching",     cat: "perf", title: "Browser Caching",              desc: "Long cache-control headers set on static assets.",                       weight: 5,  pass: null  },
  { id: "cdn",         cat: "perf", title: "CDN Usage",                    desc: "Assets are served from a CDN for faster global delivery.",               weight: 5,  pass: null  },
  { id: "mobile_speed",cat: "perf", title: "Mobile Page Speed",            desc: "Mobile PageSpeed score above 70.",                                       weight: 8,  pass: null  },
  { id: "lazy_load",   cat: "perf", title: "Lazy Loading",                 desc: "Off-screen images use native lazy loading (loading='lazy').",            weight: 4,  pass: null  },
  { id: "minify",      cat: "perf", title: "Minified Assets",              desc: "CSS, JS, and HTML are minified.",                                        weight: 4,  pass: null  },
  { id: "preconnect",  cat: "perf", title: "Preconnect Hints",             desc: "rel=preconnect used for critical third-party origins.",                  weight: 3,  pass: null  },
];

const ACTION_FIXES = {
  https:         { action: "Enable HTTPS via SSL certificate",            priority: "high",   detail: "Install a free Let's Encrypt certificate or contact your host." },
  robots:        { action: "Create a valid robots.txt file",              priority: "high",   detail: "Ensure Googlebot can crawl your site. Allow all by default." },
  sitemap:       { action: "Generate and submit an XML sitemap",          priority: "high",   detail: "Generate via your CMS or Screaming Frog and submit in Google Search Console." },
  canonical:     { action: "Add canonical tags to all key pages",         priority: "medium", detail: "Use <link rel='canonical' href='...'> to avoid duplicate content penalties." },
  schema:        { action: "Implement structured data markup",            priority: "medium", detail: "Add JSON-LD schema (Article, Product, FAQ) to eligible pages." },
  noindex:       { action: "Audit noindex directives immediately",        priority: "high",   detail: "Check X-Robots-Tag headers and meta robots tags on crawled pages." },
  title_tag:     { action: "Optimise title tags on all pages",            priority: "high",   detail: "Each page needs a unique 50–60 character title with target keyword." },
  meta_desc:     { action: "Write compelling meta descriptions",          priority: "high",   detail: "120–158 chars, include keyword and a clear call-to-action." },
  h1:            { action: "Ensure exactly one H1 per page",              priority: "high",   detail: "H1 must contain your primary keyword and match search intent." },
  alt_text:      { action: "Add alt text to all meaningful images",       priority: "medium", detail: "Descriptive, keyword-relevant alt text improves accessibility and image search." },
  lcp:           { action: "Improve Largest Contentful Paint below 2.5s", priority: "high",   detail: "Optimize hero images, preload LCP resource, and reduce server latency." },
  cls:           { action: "Fix Cumulative Layout Shift (CLS < 0.1)",     priority: "high",   detail: "Reserve space for images/ads with explicit width/height attributes." },
  img_opt:       { action: "Convert images to WebP/AVIF format",          priority: "medium", detail: "Use Squoosh, Cloudinary, or your CDN's auto-format feature." },
  render_block:  { action: "Remove render-blocking CSS and JS",           priority: "medium", detail: "Defer non-critical scripts and inline critical CSS." },
  mobile_speed:  { action: "Improve mobile PageSpeed score",              priority: "high",   detail: "Use Lighthouse in Chrome DevTools or PageSpeed Insights to diagnose issues." },
  thin:          { action: "Expand thin content pages to 800+ words",     priority: "medium", detail: "Add FAQs, use cases, and expert insight to shallow pages." },
  internal_links:{ action: "Improve internal linking structure",          priority: "medium", detail: "Link from high-authority pages to key landing pages using keyword anchor text." },
  og_tags:       { action: "Add Open Graph meta tags",                    priority: "low",    detail: "Improve social sharing CTR with og:title, og:description, og:image." },
  caching:       { action: "Enable long-term browser caching",            priority: "low",    detail: "Set Cache-Control: max-age=31536000 for versioned static assets." },
  e_e_a_t:       { action: "Strengthen E-E-A-T signals",                  priority: "medium", detail: "Add author bios, publication dates, citations, and trust badges." },
};

/* ═══════════════════════════════════════════
   STATE
═══════════════════════════════════════════ */
let lastAuditResults = null;

/* ═══════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════ */
function randomBool(passPct) {
  return Math.random() * 100 < passPct;
}

function simulateAudit(url) {
  // Randomise each check result with URL-seeded bias
  const seed = url.length + url.charCodeAt(4 % url.length);
  const basePct = 45 + (seed % 30); // 45–75% pass rate

  return ALL_CHECKS.map(check => {
    const pass = check.pass !== null ? check.pass : randomBool(basePct + (check.weight * 2));
    return { ...check, pass };
  });
}

function computeScores(results) {
  const cats = { technical: { score: 0, total: 0 }, content: { score: 0, total: 0 }, onpage: { score: 0, total: 0 }, perf: { score: 0, total: 0 } };
  results.forEach(r => {
    cats[r.cat].total += r.weight;
    if (r.pass) cats[r.cat].score += r.weight;
  });
  const pct = c => Math.round((cats[c].score / cats[c].total) * 100);
  const overall = Math.round(
    (results.filter(r => r.pass).reduce((a, r) => a + r.weight, 0) /
     results.reduce((a, r) => a + r.weight, 0)) * 100
  );
  return { overall, technical: pct('technical'), content: pct('content'), onpage: pct('onpage'), perf: pct('perf') };
}

function issueStatus(pass) {
  if (pass === true)  return { cls: 'pass',     icon: '✅', label: 'Passed'   };
  if (pass === false) return { cls: 'critical',  icon: '🔴', label: 'Critical' };
  return                     { cls: 'warning',   icon: '🟡', label: 'Warning'  };
}

function buildActionPlan(results) {
  return results
    .filter(r => !r.pass)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 12)
    .map(r => {
      const fix = ACTION_FIXES[r.id] || {
        action: `Fix: ${r.title}`,
        priority: r.weight >= 7 ? 'high' : r.weight >= 4 ? 'medium' : 'low',
        detail:  r.desc,
      };
      return { ...r, ...fix };
    });
}

/* ═══════════════════════════════════════════
   RENDER FUNCTIONS
═══════════════════════════════════════════ */
function renderScores(scores) {
  // Ring
  const circumference = 364.4;
  const offset = circumference - (scores.overall / 100) * circumference;
  const ring = document.getElementById('scoreRing');
  const num  = document.getElementById('scoreNumber');

  // Set color based on score
  const color = scores.overall >= 75 ? '#4dff9a' : scores.overall >= 50 ? '#f5c518' : '#ff4d4d';
  ring.style.stroke = color;
  num.style.color   = color;

  setTimeout(() => {
    ring.style.strokeDashoffset = offset;
    animateCount(num, 0, scores.overall, 1200);
  }, 200);

  // Breakdown bars
  const cats = [
    { id: 'breakTech',    val: scores.technical },
    { id: 'breakContent', val: scores.content   },
    { id: 'breakOnPage',  val: scores.onpage    },
    { id: 'breakPerf',    val: scores.perf      },
  ];
  cats.forEach(({ id, val }) => {
    const el   = document.getElementById(id);
    const fill = el.querySelector('.breakdown-fill');
    const span = el.querySelector('.breakdown-val');
    fill.style.background = val >= 75 ? '#4dff9a' : val >= 50 ? '#f5c518' : '#ff4d4d';
    setTimeout(() => {
      fill.style.width = val + '%';
      span.textContent = val + '%';
    }, 300);
  });
}

function animateCount(el, from, to, duration) {
  const start = performance.now();
  function frame(time) {
    const progress = Math.min((time - start) / duration, 1);
    el.textContent = Math.round(from + (to - from) * easeOut(progress));
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

function renderIssues(results) {
  const grid = document.getElementById('issuesGrid');
  grid.innerHTML = '';
  results.forEach((r, i) => {
    const s = issueStatus(r.pass);
    const card = document.createElement('div');
    card.className = `issue-card ${s.cls}`;
    card.dataset.status = s.cls;
    card.style.animationDelay = `${i * 0.04}s`;
    card.innerHTML = `
      <div class="issue-top">
        <span class="issue-icon">${s.icon}</span>
        <span class="issue-title">${r.title}</span>
      </div>
      <p class="issue-desc">${r.desc}</p>
      <span class="issue-badge ${s.cls}">${s.label}</span>
    `;
    grid.appendChild(card);
  });
}

function renderActionPlan(actions) {
  const list = document.getElementById('actionList');
  list.innerHTML = '';
  actions.forEach((a, i) => {
    const item = document.createElement('div');
    item.className = 'action-item';
    item.style.animationDelay = `${i * 0.06}s`;
    item.innerHTML = `
      <span class="action-num">0${i + 1}</span>
      <div class="action-body">
        <div class="action-title">${a.action}</div>
        <div class="action-desc">${a.detail}</div>
      </div>
      <span class="action-priority ${a.priority}">${a.priority}</span>
    `;
    list.appendChild(item);
  });
}

/* ═══════════════════════════════════════════
   MAIN AUDIT RUNNER
═══════════════════════════════════════════ */
function runAudit() {
  const input = document.getElementById('urlInput');
  const btn   = document.getElementById('auditBtn');
  let url = input.value.trim();

  if (!url) {
    input.focus();
    input.style.boxShadow = '0 0 0 2px var(--red)';
    setTimeout(() => input.style.boxShadow = '', 1200);
    return;
  }

  // Auto-prepend https
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;

  // Loading state
  btn.classList.add('loading');
  btn.innerHTML = '<span class="spinner"></span><span>Analyzing…</span>';

  const delay = 1200 + Math.random() * 1000;

  setTimeout(() => {
    // Compute
    const results = simulateAudit(url);
    const scores  = computeScores(results);
    const actions = buildActionPlan(results);
    lastAuditResults = { url, results, scores, actions, ts: new Date() };

    // Populate UI
    document.getElementById('resultsUrl').textContent = url;
    document.getElementById('resultsTimestamp').textContent =
      'Audited ' + new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

    renderScores(scores);
    renderIssues(results);
    renderActionPlan(actions);

    // Show results
    const sec = document.getElementById('resultsSection');
    sec.classList.remove('hidden');
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Reset button
    btn.classList.remove('loading');
    btn.innerHTML = '<span class="btn-label">Re-Analyze</span><span class="btn-arrow">→</span>';
  }, delay);
}

/* ═══════════════════════════════════════════
   FILTER
═══════════════════════════════════════════ */
function filterIssues(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.issue-card').forEach(card => {
    const show = filter === 'all' || card.dataset.status === filter;
    card.style.display = show ? '' : 'none';
  });
}

/* ═══════════════════════════════════════════
   FAQ TOGGLE
═══════════════════════════════════════════ */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const open   = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));

  if (!open) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

/* ═══════════════════════════════════════════
   EXPORT
═══════════════════════════════════════════ */
function exportReport() {
  if (!lastAuditResults) return;
  const { url, results, scores, actions, ts } = lastAuditResults;
  const report = {
    tool:       "SEOAuditPro",
    auditedUrl: url,
    timestamp:  ts.toISOString(),
    scores,
    totalChecks: results.length,
    passed:   results.filter(r => r.pass).length,
    failed:   results.filter(r => !r.pass).length,
    findings: results.map(r => ({ id: r.id, category: r.cat, title: r.title, passed: r.pass })),
    actionPlan: actions.map((a, i) => ({ rank: i + 1, action: a.action, priority: a.priority, detail: a.detail })),
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = `seo-audit-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ═══════════════════════════════════════════
   SCROLL HELPER
═══════════════════════════════════════════ */
function scrollToAudit() {
  document.getElementById('audit').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('urlInput').focus(), 600);
}

/* ═══════════════════════════════════════════
   ENTER KEY SUPPORT
═══════════════════════════════════════════ */
document.getElementById('urlInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') runAudit();
});
