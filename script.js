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
    analytics: { tracked: '40 Buyers', pitched: '40 Ready', contacted: '18 (45%)', replies: '6 (33% rate)', topRole: 'Founder & CEO (4)' },
    pitches: {
      days: [
        {
          emailSubject: 'scaling outbound reps at sprinto',
          emailBody: 'Hi Ankit,\n\nSaw Sprinto is adding Account Executives right now. Once teams move past founder-led deals, onboarding new reps usually slows down when everyone uses different targeting criteria.\n\nWe help B2B teams turn product clarity into repeatable outbound playbooks so new reps ramp faster.\n\nOpen to comparing notes?\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, noticed Sprinto is hiring AEs in India. Congrats on the momentum. Curious how you are standardizing target-account selection across the new reps?',
          whatsappOpener: 'Hi Ankit, quick note seeing Sprinto add outbound reps. Happy to share how SaaS teams tighten account scoring during rep onboarding if helpful.'
        },
        {
          emailSubject: 'Re: scaling outbound reps at sprinto',
          emailBody: 'Hi Ankit,\n\nOne quick concrete example alongside my earlier note: teams at Sprinto\'s stage usually pilot repeatable account scoring on 1 outbound pod first before rolling it out across all AEs.\n\nWorth sending a 3-bullet breakdown?\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, quick follow-up. Most SaaS leaders test our scoring on 1 rep pod in week one without changing CRM tools. Open to a 3-line summary?',
          whatsappOpener: 'Hi Ankit, quick follow-up for Sprinto: happy to share a 60-sec snapshot on standardizing rep targeting if that helps this month.'
        },
        {
          emailSubject: 'Re: scaling outbound reps at sprinto',
          emailBody: 'Hi Ankit,\n\nClosing the loop so I do not crowd your inbox. If AE onboarding playbooks are not a focus right now at Sprinto, completely understand.\n\nHappy to share notes anytime timing fits.\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, no rush at all if this is not a priority right now. Happy to stay connected here either way.',
          whatsappOpener: 'Hi Ankit, closing this out so I respect your time. Ping me anytime Sprinto revisits AE outbound ramp!'
        }
      ]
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
    analytics: { tracked: '45 Buyers', pitched: '45 Ready', contacted: '22 (49%)', replies: '8 (36% rate)', topRole: 'Head of SEO (5)' },
    pitches: {
      days: [
        {
          emailSubject: 'organic category share at nykaa',
          emailBody: 'Hi Priya,\n\nSaw Nykaa expanding new beauty subcategories this quarter. At that scale it gets tricky spotting which rival domains are capturing non-branded search before quarterly reviews.\n\nWe built Similarweb to show live competitor keyword and referral share in one view.\n\nWorth a 2-minute breakdown?\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, noticed Nykaa pushing into new categories. Are you tracking competitor organic share weekly or mostly manually right now?',
          whatsappOpener: 'Hi Priya, quick question on how your SEO team benchmarks category traffic shifts at Nykaa. Happy to send a 2-minute sample comparison.'
        },
        {
          emailSubject: 'Re: organic category share at nykaa',
          emailBody: 'Hi Priya,\n\nWanted to share one quick angle: ecommerce SEO teams usually pull non-branded category gaps for 3 top rivals first to prioritize quick traffic wins.\n\nHappy to generate a sample snapshot for Nykaa if helpful.\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, following up quickly. Happy to send a 3-competitor organic traffic snapshot for Nykaa if your team reviews category share this week.',
          whatsappOpener: 'Hi Priya, quick nudge: can drop a 2-min traffic gap snapshot for Nykaa\'s newest category whenever useful.'
        },
        {
          emailSubject: 'Re: organic category share at nykaa',
          emailBody: 'Hi Priya,\n\nKeeping this short so I do not crowd your inbox. Feel free to reply anytime if competitor traffic benchmarking moves onto Nykaa\'s radar later this quarter.\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, closing the loop here so I respect your time. Wishing you and the Nykaa growth team a strong quarter!',
          whatsappOpener: 'Hi Priya, no worries at all if timing is busy. Reach out anytime if Nykaa wants a fresh market share view.'
        }
      ]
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
    analytics: { tracked: '42 Buyers', pitched: '42 Ready', contacted: '25 (60%)', replies: '10 (40% rate)', topRole: 'Managing Director (6)' },
    pitches: {
      days: [
        {
          emailSubject: 'gst reconciliation across surat branches',
          emailBody: 'Hi Rajesh,\n\nManaging GST invoices and e-way bills across multiple wholesale branches in Tally usually eats up hours before every filing deadline.\n\nKhataFlow syncs directly with Tally so supplier ITC mismatches get flagged automatically in minutes.\n\nOpen to a quick walkthrough?\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Rajesh, saw you run multi-branch operations in Surat. How much time does your accounts team spend matching e-way bills with Tally each week?',
          whatsappOpener: 'Namaste Rajesh ji, saw your wholesale distribution setup. Quick question: does your accounts team still reconcile multi-branch GST invoices manually in Tally?'
        },
        {
          emailSubject: 'Re: gst reconciliation across surat branches',
          emailBody: 'Hi Rajesh,\n\nQuick second thought: textile MSMEs using Tally Prime usually connect 1 branch in 10 minutes first to catch pending ITC alerts before filing.\n\nWant me to share a 2-minute demo video?\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Rajesh, following up quickly. Happy to send a 2-min Tally sync video built for multi-branch GST filing.',
          whatsappOpener: 'Namaste Rajesh ji, quick follow-up: 1 branch connects with Tally in 10 mins to flag ITC mismatches automatically. Shall I send a short video?'
        },
        {
          emailSubject: 'Re: gst reconciliation across surat branches',
          emailBody: 'Hi Rajesh,\n\nClosing this out so I do not crowd your inbox. Feel free to reply anytime before next month\'s GST cycle if automated reconciliation sounds useful.\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Rajesh, no pressure if timing is busy. Wishing your Surat operations a smooth month-end!',
          whatsappOpener: 'Namaste Rajesh ji, closing this out respectfully. Ping me anytime before next filing cycle if helpful!'
        }
      ]
    }
  }
};

let activeScenario = 'sales';
let activeMode = 'companies';
let activePreviewDay = 0;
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

  const dayPack = s.pitches.days[activePreviewDay] || s.pitches.days[0];
  const dayLabel = ['Day 1 · Opener', 'Day 3 · Follow-Up', 'Day 7 · Close'][activePreviewDay] || 'Day 1 · Opener';
  document.querySelectorAll('.mini-day-btn').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.prevDay) === activePreviewDay);
  });

  $('prevPitchHeader').innerHTML = `<strong>Sample 3-Step Sequence (${dayLabel}):</strong> <span>${s.pitchLead}</span>`;
  $('prevPitchCards').innerHTML = `
    <div class="pitch-mini">
      <small>Cold Email (${dayLabel.split(' ')[0]} ${dayLabel.split(' ')[1]})</small>
      <div class="pitch-mini-sub">Subject: ${dayPack.emailSubject}</div>
      <pre>${dayPack.emailBody}</pre>
    </div>
    <div class="pitch-mini">
      <small>LinkedIn DM (${dayLabel.split(' ')[0]} ${dayLabel.split(' ')[1]})</small>
      <p>${dayPack.linkedinDm}</p>
    </div>
    <div class="pitch-mini">
      <small>WhatsApp (${dayLabel.split(' ')[0]} ${dayLabel.split(' ')[1]})</small>
      <p>${dayPack.whatsappOpener}</p>
    </div>
  `;

  if ($('prevAnalyticsCards') && s.analytics) {
    $('prevAnalyticsCards').innerHTML = `
      <div class="mini-stat-card"><small>Buyers Tracked (Extension 40+)</small><strong>${s.analytics.tracked}</strong></div>
      <div class="mini-stat-card"><small>3-Step Sequences Ready</small><strong style="color:var(--purple)">${s.analytics.pitched}</strong></div>
      <div class="mini-stat-card"><small>Contacted</small><strong>${s.analytics.contacted}</strong></div>
      <div class="mini-stat-card"><small>Replies &amp; Meetings</small><strong style="color:var(--green)">${s.analytics.replies}</strong></div>
      <div class="mini-stat-card"><small>Top Converting Role</small><strong style="font-size:15px">${s.analytics.topRole}</strong></div>
    `;
  }

  const paneCompanies = $('previewPaneCompanies');
  const paneIcp = $('previewPaneIcp');
  const panePitch = $('previewPanePitch');
  const paneAnalytics = $('previewPaneAnalytics');
  paneCompanies.classList.toggle('hidden', activeMode !== 'companies');
  paneIcp.classList.toggle('hidden', activeMode !== 'icp');
  panePitch.classList.toggle('hidden', activeMode !== 'pitch');
  if (paneAnalytics) paneAnalytics.classList.toggle('hidden', activeMode !== 'analytics');

  const activePane =
    activeMode === 'companies'
      ? paneCompanies
      : activeMode === 'icp'
        ? paneIcp
        : activeMode === 'analytics'
          ? paneAnalytics
          : panePitch;
  replayAnimation(activePane);
  activePane.querySelectorAll('[data-count]').forEach((pill) => {
    animateCount(pill, pill.dataset.count, pill.dataset.suffix || '');
  });
}

document.querySelectorAll('.mini-day-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activePreviewDay = Number(btn.dataset.prevDay) || 0;
    renderPreview();
  });
});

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
    payload.company.length >= 4 &&
    payload.company.includes('.') &&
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
  btn.textContent = 'Run My Product Audit →';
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
