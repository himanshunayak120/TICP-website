// Interactive static showcase + private access inquiry handler + conversion event tracking.
// Intentionally isolated from the private TrueICP tool backend.

const SCENARIOS = {
  sales: {
    name: 'RevenueShoot',
    desc: 'B2B sales consulting firm helping startups build structured sales teams, outbound pipelines, and CRM automation across India, US & SEA.',
    confidence: '92%',
    companySummary: 'Founder-led B2B SaaS startups, IT services firms, and consulting agencies scaling beyond founder-led sales.',
    companySize: '15-250 employees · Seed to Series B (India, US, SEA)',
    buySignals: ['Hiring first SDRs/AEs', 'Post-seed funding', 'CRM migration', 'US/SEA expansion'],
    companies: [
      { name: 'Sprinto', meta: 'B2B SaaS · 200 emp · India', score: 94, tier: 'high', why: 'High-growth B2B SaaS actively scaling SDRs and multi-region outbound.' },
      { name: 'Wingify', meta: 'B2B SaaS · 250 emp · India', score: 89, tier: 'high', why: 'Selling globally with outbound and mid-market sales playbooks.' },
      { name: 'HashedIn', meta: 'IT Services · 300+ emp · India', score: 85, tier: 'high', why: 'B2B engineering services expanding enterprise US/India pipeline.' }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Founder & CEO' },
      { role: 'Budget Owner', title: 'Managing Director' },
      { role: 'Decision-Maker', title: 'VP of Sales' },
      { role: 'Champion', title: 'Head of Growth' }
    ],
    leads: [
      { name: 'Ankit Verma', company: 'Sprinto', title: 'Founder & CEO', cScore: 94, pScore: 96, combined: 95, tier: 'high', signal: 'Hiring 4 Account Executives', action: 'Send Email & DM' },
      { name: 'Riya Kapoor', company: 'HashedIn', title: 'VP of Sales', cScore: 85, pScore: 88, combined: 87, tier: 'high', signal: 'US Enterprise Expansion', action: 'Enrich & Pitch' },
      { name: 'Arjun Nair', company: 'Wingify', title: 'Head of Sales Ops', cScore: 89, pScore: 81, combined: 85, tier: 'high', signal: 'CRM RevOps Hiring', action: 'Queue LinkedIn Note' },
      { name: 'Kabir Mehta', company: 'Local Agency', title: 'Sales Intern', cScore: 30, pScore: 18, combined: 20, tier: 'anti', label: '20 Anti-ICP', signal: 'None', action: 'Excluded (Anti-ICP)' }
    ],
    pitchLead: 'Ankit Verma · Founder & CEO at Sprinto · Hiring 4 Account Executives',
    pitches: {
      emailSubject: 'scaling outbound reps at sprinto',
      emailBody: 'Hi Ankit, saw Sprinto is adding Account Executives right now. Once teams move past founder-led deals, onboarding new reps usually slows down when everyone uses different targeting criteria. We help B2B teams turn product clarity into repeatable outbound playbooks so new reps ramp faster. Open to comparing notes?',
      linkedinDm: 'Hi Ankit, noticed Sprinto is hiring AEs in India. Congrats on the momentum. Curious how you are standardizing target-account selection across the new reps?',
      whatsappOpener: 'Hi Ankit, quick note seeing Sprinto add outbound reps. Happy to share how SaaS teams tighten account scoring during rep onboarding if helpful.'
    }
  },
  digital: {
    name: 'Similarweb',
    desc: 'Digital intelligence platform providing web traffic analytics, SEO keyword research, competitive benchmarking, and market share tracking.',
    confidence: '94%',
    companySummary: 'Digitally driven e-commerce brands, B2B SaaS, media agencies, and marketplaces competing on search and traffic share.',
    companySize: '100-5,000 employees · Mid-Market & Enterprise',
    buySignals: ['SEO/Organic share drop', 'Hiring Head of SEO', 'Paid media scaling', 'Category expansion'],
    companies: [
      { name: 'Flipkart', meta: 'E-Commerce · 5,000+ emp · India', score: 95, tier: 'high', why: 'Competes across millions of product keywords and traffic funnels.' },
      { name: 'Nykaa', meta: 'Omnichannel Retail · 2,500 emp · India', score: 92, tier: 'high', why: 'Benchmarks beauty category demand and paid vs. organic mix.' },
      { name: 'Dentsu India', meta: 'Media Agency · 3,500 emp · India', score: 88, tier: 'high', why: 'Equips client pitch teams with competitive web benchmarks.' }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Head of SEO / Growth' },
      { role: 'Budget Owner', title: 'Chief Marketing Officer' },
      { role: 'Decision-Maker', title: 'VP of Marketing' },
      { role: 'Champion', title: 'Director of Competitive Intel' }
    ],
    leads: [
      { name: 'Priya Nair', company: 'Nykaa', title: 'Head of SEO & Growth', cScore: 92, pScore: 94, combined: 93, tier: 'high', signal: 'Category Expansion Signal', action: 'Send Email & DM' },
      { name: 'Vikram Rao', company: 'Dentsu India', title: 'VP Digital Strategy', cScore: 88, pScore: 86, combined: 87, tier: 'high', signal: 'Agency Pitch Season', action: 'Enrich & Pitch' },
      { name: 'Sonia Sethi', company: 'Flipkart', title: 'Director Performance Mktg', cScore: 95, pScore: 78, combined: 86, tier: 'high', signal: 'Paid Media Scaling', action: 'Queue LinkedIn Note' },
      { name: 'Neha Joshi', company: 'Local Bakery', title: 'Freelance Designer', cScore: 22, pScore: 15, combined: 18, tier: 'anti', label: '18 Anti-ICP', signal: 'None', action: 'Excluded (Anti-ICP)' }
    ],
    pitchLead: 'Priya Nair · Head of SEO & Growth at Nykaa · Category Expansion',
    pitches: {
      emailSubject: 'organic category share at nykaa',
      emailBody: 'Hi Priya, saw Nykaa expanding new beauty subcategories this quarter. At that scale it gets tricky spotting which rival domains are capturing non-branded search before quarterly reviews. We built Similarweb to show live competitor keyword and referral share in one view. Worth a 10-minute look?',
      linkedinDm: 'Hi Priya, noticed Nykaa pushing into new categories. Are you tracking competitor organic share weekly or mostly manually right now?',
      whatsappOpener: 'Hi Priya, quick question on how your SEO team benchmarks category traffic shifts at Nykaa. Happy to send a 2-minute sample comparison.'
    }
  },
  msme: {
    name: 'KhataFlow',
    desc: 'Automated GST invoicing, e-way bill reconciliation, and Tally-synced working-capital tracking for Indian manufacturing & wholesale MSMEs.',
    confidence: '90%',
    companySummary: 'Growing manufacturing MSMEs and wholesale distributors with multi-warehouse GST billing and supplier reconciliations.',
    companySize: '10-200 employees · Indian MSME / SMB',
    buySignals: ['Multi-branch GSTN', 'Tally Prime usage', 'Hiring Accounts Lead', 'High invoice volume'],
    companies: [
      { name: 'Auto-Parts Distributor', meta: 'Wholesale · 45 emp · Pune', score: 92, tier: 'high', why: 'Needs automated e-way bills and ITC mismatch alerts across dealers.' },
      { name: 'Textile Manufacturer', meta: 'Manufacturing · 120 emp · Surat', score: 89, tier: 'high', why: 'Managing multi-warehouse GST reconciliations and stock.' },
      { name: 'Electrical Wholesaler', meta: 'Distribution · 65 emp · Ahmedabad', score: 86, tier: 'high', why: 'Outgrowing manual spreadsheet GST compliance.' }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Head of Accounts' },
      { role: 'Budget Owner', title: 'Managing Director' },
      { role: 'Decision-Maker', title: 'Founder / Owner' },
      { role: 'Champion', title: 'Finance Controller' }
    ],
    leads: [
      { name: 'Rajesh Patel', company: 'Textile Manufacturer', title: 'Managing Director', cScore: 89, pScore: 95, combined: 92, tier: 'high', signal: 'Multi-Branch GSTN Filings', action: 'Send WhatsApp & Email' },
      { name: 'Sunita Shah', company: 'Auto-Parts Distributor', title: 'Head of Accounts', cScore: 92, pScore: 92, combined: 92, tier: 'high', signal: 'Hiring Accounts Executive', action: 'Enrich & Pitch' },
      { name: 'Deepak Kulkarni', company: 'Electrical Wholesaler', title: 'Finance Controller', cScore: 86, pScore: 84, combined: 85, tier: 'high', signal: 'Tally Prime Adoption', action: 'Send Email & DM' },
      { name: 'Amit Kumar', company: 'Solo Consultancy', title: 'Freelance Tutor', cScore: 20, pScore: 18, combined: 19, tier: 'anti', label: '19 Anti-ICP', signal: 'None', action: 'Excluded (Anti-ICP)' }
    ],
    pitchLead: 'Rajesh Patel · Managing Director · Multi-Branch GSTN Filings',
    pitches: {
      emailSubject: 'gst reconciliation across surat branches',
      emailBody: 'Hi Rajesh, managing GST invoices and e-way bills across multiple wholesale branches in Tally usually eats up hours before every filing deadline. KhataFlow syncs directly with Tally so supplier ITC mismatches get flagged automatically in minutes. Open to a quick walkthrough?',
      linkedinDm: 'Hi Rajesh, saw you run multi-branch operations in Surat. How much time does your accounts team spend matching e-way bills with Tally each week?',
      whatsappOpener: 'Namaste Rajesh ji, saw your wholesale distribution setup. Quick question: does your accounts team still reconcile multi-branch GST invoices manually in Tally?'
    }
  }
};

let activeScenario = 'sales';
let activeMode = 'companies';
let previewStartedTracked = false;
let formStartTracked = false;

const $ = (id) => document.getElementById(id);

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function trackEvent(eventName, meta = {}) {
  try {
    const entry = { event: eventName, ts: new Date().toISOString(), ...meta };
    const log = JSON.parse(localStorage.getItem('trueicp-events') || '[]');
    log.unshift(entry);
    localStorage.setItem('trueicp-events', JSON.stringify(log.slice(0, 100)));
    if (typeof window.gtag === 'function') window.gtag('event', eventName, meta);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(entry);
    if (typeof window.plausible === 'function') window.plausible(eventName, { props: meta });
  } catch {}
}

function animateCount(el, target, suffix = '', duration = 440) {
  if (!el) return;
  const end = Number(target) || 0;
  if (prefersReducedMotion()) {
    el.textContent = `${end}${suffix}`;
    return;
  }
  const start = Math.max(0, Math.round(end * 0.45));
  const t0 = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(start + (end - start) * eased);
    el.textContent = `${val}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function replayAnimation(el) {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove('preview-animate');
  void el.offsetWidth;
  el.classList.add('preview-animate');
}

function renderPreview() {
  const s = SCENARIOS[activeScenario];
  $('prevProductName').textContent = s.name;
  $('prevProductDesc').textContent = s.desc;
  animateCount($('prevConfidence'), parseInt(s.confidence, 10), '%');
  $('prevCompanySummary').textContent = s.companySummary;
  $('prevCompanySize').textContent = s.companySize;
  $('prevBuySignals').innerHTML = s.buySignals.map((sig) => `<span class="tag">${sig}</span>`).join('');

  $('prevCompanyCards').innerHTML = s.companies
    .map(
      (c) => `
      <div class="preview-company-card">
        <div class="preview-company-top">
          <div>
            <strong>${c.name}</strong>
            <small>${c.meta}</small>
          </div>
          <span class="score-pill score-${c.tier}" data-count="${c.score}">${c.score}</span>
        </div>
        <p>${c.why}</p>
      </div>`
    )
    .join('');

  $('prevCommittee').innerHTML = s.committee
    .map(
      (m) => `
      <div class="committee-card">
        <small>${m.role}</small>
        <strong>${m.title}</strong>
      </div>`
    )
    .join('');

  $('prevScoreRows').innerHTML = s.leads
    .map(
      (l) => `
      <tr>
        <td data-label="Buyer"><strong>${l.name}</strong></td>
        <td data-label="Company">${l.company}</td>
        <td data-label="Job Title">${l.title}</td>
        <td data-label="Company Fit"><span class="score-pill score-${l.tier}" data-count="${l.cScore}">${l.cScore}</span></td>
        <td data-label="Person Fit"><span class="score-pill score-${l.tier}" data-count="${l.pScore}">${l.pScore}</span></td>
        <td data-label="Combined"><span class="score-pill score-${l.tier}" data-count="${l.combined}" data-suffix="${l.label ? ' Anti-ICP' : '/100'}">${l.label || `${l.combined}/100`}</span></td>
        <td data-label="Buying Signal">${l.signal}</td>
        <td data-label="Next Action"><span class="action-chip">${l.action}</span></td>
      </tr>`
    )
    .join('');

  $('prevPitchHeader').innerHTML = `<strong>Sample Grounded Outreach:</strong> <span>${s.pitchLead}</span>`;
  $('prevPitchCards').innerHTML = `
    <div class="pitch-mini">
      <small>Cold Email</small>
      <div class="pitch-mini-sub">Subject: ${s.pitches.emailSubject}</div>
      <p>${s.pitches.emailBody}</p>
    </div>
    <div class="pitch-mini">
      <small>LinkedIn DM / Note</small>
      <p>${s.pitches.linkedinDm}</p>
    </div>
    <div class="pitch-mini">
      <small>WhatsApp Opener</small>
      <p>${s.pitches.whatsappOpener}</p>
    </div>
  `;

  const paneCompanies = $('previewPaneCompanies');
  const paneIcp = $('previewPaneIcp');
  const panePitch = $('previewPanePitch');
  paneCompanies.classList.toggle('hidden', activeMode !== 'companies');
  paneIcp.classList.toggle('hidden', activeMode !== 'icp');
  panePitch.classList.toggle('hidden', activeMode !== 'pitch');

  const activePane = activeMode === 'companies' ? paneCompanies : activeMode === 'icp' ? paneIcp : panePitch;
  replayAnimation(activePane);
  activePane.querySelectorAll('[data-count]').forEach((pill) => {
    animateCount(pill, pill.dataset.count, pill.dataset.suffix || '');
  });
}

document.querySelectorAll('.scenario-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.scenario-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeScenario = btn.dataset.scenario;
    renderPreview();
    if (!previewStartedTracked) {
      previewStartedTracked = true;
      trackEvent('interactive_preview_started', { scenario: activeScenario });
    }
  });
});

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMode = btn.dataset.mode;
    renderPreview();
    if (!previewStartedTracked) {
      previewStartedTracked = true;
      trackEvent('interactive_preview_started', { mode: activeMode });
    }
    if (activeMode === 'pitch') {
      trackEvent('interactive_preview_completed', { scenario: activeScenario });
    }
  });
});

renderPreview();

// Scroll-triggered reveal animations
(function setupScrollReveals() {
  const targets = [
    ...document.querySelectorAll('.section-head, .preview-shell, .compare-wrap, .inquiry-card, .trust-box'),
    ...document.querySelectorAll('.step-card, .deliv-card, .audience-card, .roadmap-item')
  ];
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add('reveal'));
  document.querySelectorAll('.steps-grid, .deliverables-grid, .audience-list, .roadmap-list, .trust-box').forEach((group) => {
    [...group.children].forEach((child, idx) => {
      child.style.transitionDelay = `${idx * 65}ms`;
    });
  });

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.classList.contains('compare-wrap')) {
            trackEvent('comparison_section_viewed');
          }
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
})();

// Track CTA clicks
document.querySelectorAll('[data-track]').forEach((el) => {
  el.addEventListener('click', () => trackEvent(el.dataset.track));
});

// Optional external webhook (e.g. Formspree / Make / n8n)
const INQUIRY_WEBHOOK_URL = '';

const form = $('inquiryForm');
const successBox = $('inqSuccess');
let lastSummary = '';

form.addEventListener('focusin', () => {
  if (!formStartTracked) {
    formStartTracked = true;
    trackEvent('form_started');
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: $('inqName').value.trim(),
    email: $('inqEmail').value.trim(),
    company: $('inqCompany').value.trim(),
    role: $('inqRole').value,
    product_notes: $('inqProduct').value.trim(),
    submittedAt: new Date().toISOString()
  };

  const valid =
    payload.name.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) &&
    payload.company.length >= 2 &&
    payload.product_notes.length >= 8;
  $('inqError').classList.toggle('hidden', valid);
  if (!valid) return;

  const btn = $('inqSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Saving Request...';

  try {
    const saved = JSON.parse(localStorage.getItem('trueicp-inquiries') || '[]');
    saved.unshift(payload);
    localStorage.setItem('trueicp-inquiries', JSON.stringify(saved.slice(0, 50)));
  } catch {}

  if (INQUIRY_WEBHOOK_URL) {
    try {
      await fetch(INQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch {}
  } else if (window.location.protocol !== 'file:') {
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
    } catch {}
  }

  trackEvent('form_submitted', { role: payload.role });

  lastSummary = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Product / Website: ${payload.company}`,
    `Role: ${payload.role}`,
    `Target Customers: ${payload.product_notes}`
  ].join('\n');

  $('inqSummaryBox').textContent = lastSummary;
  form.classList.add('hidden');
  successBox.classList.remove('hidden');
  btn.disabled = false;
  btn.textContent = 'Get My 10 Scored Buyers →';
});

$('copyInquiryBtn').addEventListener('click', async () => {
  if (!lastSummary) return;
  await navigator.clipboard.writeText(lastSummary);
  trackEvent('inquiry_copied');
  $('copyInquiryBtn').textContent = 'Copied ✓';
  setTimeout(() => ($('copyInquiryBtn').textContent = 'Copy Request Summary'), 1500);
});

$('newInquiryBtn').addEventListener('click', () => {
  form.reset();
  successBox.classList.add('hidden');
  form.classList.remove('hidden');
});

// Mobile navigation drawer
(function setupMobileNav() {
  const btn = $('mobileMenuBtn');
  const drawer = $('mobileNavDrawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    btn.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  };

  btn.addEventListener('click', () => setOpen(drawer.classList.contains('hidden')));
  drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && !drawer.classList.contains('hidden')) setOpen(false);
  });
})();
