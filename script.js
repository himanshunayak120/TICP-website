// Interactive static showcase + live Tech-Stack Filter + inquiry form + event tracking.

const SCENARIOS = {
  sales: {
    name: 'RevenueShoot',
    desc: 'B2B sales consulting firm helping startups build structured sales teams, outbound pipelines, and CRM automation across India, US & SEA.',
    confidence: '92%',
    companySummary: 'Founder-led B2B SaaS startups, IT services firms, and consulting agencies scaling beyond founder-led sales.',
    companySize: '15-250 employees · Seed to Series B (India, US, SEA)',
    buySignals: ['Hiring first SDRs/AEs', 'Uses HubSpot / CRM', 'Post-seed funding', 'US/SEA expansion'],
    companies: [
      {
        name: 'Sprinto',
        meta: 'B2B SaaS · sprinto.com · India',
        score: 94,
        tier: 'high',
        why: 'High-growth B2B SaaS actively scaling AEs (detected /careers hiring) with HubSpot & GA4.',
        tech: ['HubSpot', 'Intercom', 'Next.js', 'Google Analytics']
      },
      {
        name: 'Wingify',
        meta: 'B2B SaaS · wingify.com · India',
        score: 89,
        tier: 'high',
        why: 'Selling globally with outbound playbooks and marketing automation stack detected.',
        tech: ['HubSpot', 'Segment', 'Cloudflare', 'Google Analytics']
      },
      {
        name: 'HashedIn',
        meta: 'IT Services · hashedin.com · India',
        score: 85,
        tier: 'high',
        why: 'Enterprise engineering team expanding global B2B pipeline.',
        tech: ['Salesforce', 'WordPress', 'Google Tag Manager']
      }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Founder & CEO' },
      { role: 'Budget Owner', title: 'Managing Director' },
      { role: 'Decision-Maker', title: 'VP of Sales' },
      { role: 'Champion', title: 'Head of Growth' }
    ],
    leads: [
      { name: 'Ankit Verma', company: 'Sprinto', tech: ['HubSpot', 'Intercom', 'Next.js'], emailState: 'Verified ✓', emailTone: 'high', cScore: 94, pScore: 96, combined: 95, tier: 'high', signal: 'HubSpot + Hiring 4 AEs (/careers)', action: 'Auto Day 1/3/7 Active' },
      { name: 'Riya Kapoor', company: 'HashedIn', tech: ['Salesforce', 'Google Tag Manager'], emailState: 'MX Valid', emailTone: 'high', cScore: 85, pScore: 88, combined: 87, tier: 'high', signal: 'Salesforce + US Expansion', action: 'Push to Webhook' },
      { name: 'Arjun Nair', company: 'Wingify', tech: ['HubSpot', 'Segment', 'Cloudflare'], emailState: 'Verified ✓', emailTone: 'high', cScore: 89, pScore: 81, combined: 85, tier: 'high', signal: 'HubSpot + Segment Stack', action: 'Replied ✓ (Stopped)' },
      { name: 'Kabir Mehta', company: 'Local Agency', tech: ['WordPress'], emailState: 'Risky (info@)', emailTone: 'medium', cScore: 30, pScore: 18, combined: 20, tier: 'anti', label: '20 Anti-ICP', signal: 'Excluded Industry', action: 'Filtered Out' }
    ],
    pitchLead: 'Ankit Verma · Founder & CEO at Sprinto · Uses HubSpot + Intercom · Hiring 4 AEs',
    analytics: {
      tracked: '40 Buyers',
      techMatched: '28 HubSpot / CRM',
      autoQueued: '18 Auto Day 3/7',
      replies: '6 Replied (Auto-Stopped ✓)',
      topStack: 'HubSpot + GA4 (48%)'
    },
    pitches: {
      days: [
        {
          emailSubject: 'scaling outbound reps on hubspot at sprinto',
          emailBody: 'Hi Ankit,\n\nSaw Sprinto is adding Account Executives on your /careers page while running HubSpot + Intercom. Once teams move past founder-led deals, onboarding reps slows down when everyone filters target accounts differently.\n\nWe help B2B teams turn product clarity into repeatable outbound playbooks synced right to HubSpot.\n\nOpen to comparing notes?\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, noticed Sprinto is hiring AEs and running HubSpot + Intercom. Curious how you are standardizing target-account selection across the new reps?',
          whatsappOpener: 'Hi Ankit, quick note seeing Sprinto add outbound reps. Happy to share how SaaS teams tighten HubSpot account scoring during onboarding.'
        },
        {
          emailSubject: 'Re: scaling outbound reps on hubspot at sprinto',
          emailBody: 'Hi Ankit,\n\nQuick second angle: SaaS teams running HubSpot usually pilot TrueICP account + tech scoring on 1 outbound pod first before rolling out across all AEs.\n\nWorth sending a 3-bullet breakdown?\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, quick follow-up. Most SaaS leaders test our scoring on 1 rep pod in week one without disrupting HubSpot workflows. Open to a 3-line summary?',
          whatsappOpener: 'Hi Ankit, quick follow-up for Sprinto: happy to share a 60-sec snapshot on standardizing rep targeting if helpful this month.'
        },
        {
          emailSubject: 'Re: scaling outbound reps on hubspot at sprinto',
          emailBody: 'Hi Ankit,\n\nClosing the loop so I do not crowd your inbox. If AE onboarding playbooks are not a focus right now at Sprinto, completely understand.\n\nBest regards,\nRohan Sharma\nManaging Partner, RevenueShoot\nhttps://revenueshoot.example',
          linkedinDm: 'Hi Ankit, no rush at all if this is not a priority right now. Happy to stay connected here either way.',
          whatsappOpener: 'Hi Ankit, closing this out respectfully. Ping me anytime Sprinto revisits AE outbound ramp!'
        }
      ]
    }
  },
  digital: {
    name: 'Similarweb',
    desc: 'Digital intelligence platform providing web traffic analytics, SEO keyword research, competitive benchmarking, and ecommerce demand tracking.',
    confidence: '94%',
    companySummary: 'Digitally driven ecommerce brands, D2C storefronts, media agencies, and marketplaces competing on search share.',
    companySize: '100-5,000 employees · Mid-Market & Enterprise',
    buySignals: ['Shopify / Klaviyo Stack', 'Meta Pixel + GA4', 'Hiring Head of SEO', 'Category expansion'],
    companies: [
      {
        name: 'Nykaa',
        meta: 'D2C Beauty · nykaa.com · India',
        score: 94,
        tier: 'high',
        why: 'Competes across high-volume beauty categories using GA4, Meta Pixel, and multi-CDN edge delivery.',
        tech: ['Google Analytics', 'Meta Pixel', 'Cloudflare', 'Next.js']
      },
      {
        name: 'boAt Lifestyle',
        meta: 'D2C Audio · boat-lifestyle.com · India',
        score: 91,
        tier: 'high',
        why: 'Fast-growing Shopify Plus consumer brand scaling paid acquisition and retention.',
        tech: ['Shopify', 'Razorpay', 'Klaviyo', 'Meta Pixel']
      },
      {
        name: 'Dentsu India',
        meta: 'Media Agency · dentsu.com · India',
        score: 88,
        tier: 'high',
        why: 'Equips digital pitch teams with competitive web benchmarks.',
        tech: ['HubSpot', 'Google Tag Manager', 'Salesforce']
      }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Head of SEO / Growth' },
      { role: 'Budget Owner', title: 'Chief Marketing Officer' },
      { role: 'Decision-Maker', title: 'VP of Marketing' },
      { role: 'Champion', title: 'Performance Marketing Lead' }
    ],
    leads: [
      { name: 'Priya Nair', company: 'boAt Lifestyle', tech: ['Shopify', 'Razorpay', 'Klaviyo'], emailState: 'Verified ✓', emailTone: 'high', cScore: 91, pScore: 94, combined: 93, tier: 'high', signal: 'Shopify + Klaviyo + Meta Pixel', action: 'Auto Day 1/3/7 Active' },
      { name: 'Vikram Rao', company: 'Dentsu India', tech: ['HubSpot', 'Salesforce'], emailState: 'Verified ✓', emailTone: 'high', cScore: 88, pScore: 86, combined: 87, tier: 'high', signal: 'HubSpot + Agency Pitching', action: 'Push to Webhook' },
      { name: 'Sonia Sethi', company: 'Nykaa', tech: ['Google Analytics', 'Meta Pixel', 'Next.js'], emailState: 'MX Valid', emailTone: 'high', cScore: 94, pScore: 82, combined: 88, tier: 'high', signal: 'Meta Pixel + Paid Scaling', action: 'Replied ✓ (Stopped)' },
      { name: 'Neha Joshi', company: 'Local Bakery', tech: ['Wix'], emailState: 'Invalid Domain', emailTone: 'anti', cScore: 22, pScore: 15, combined: 18, tier: 'anti', label: '18 Anti-ICP', signal: 'Too Small / Invalid Email', action: 'Blocked Bounce' }
    ],
    pitchLead: 'Priya Nair · Head of Growth at boAt Lifestyle · Uses Shopify, Razorpay & Klaviyo',
    analytics: {
      tracked: '45 Buyers',
      techMatched: '31 Shopify / D2C',
      autoQueued: '22 Auto Day 3/7',
      replies: '8 Replied (Auto-Stopped ✓)',
      topStack: 'Shopify + Meta Pixel'
    },
    pitches: {
      days: [
        {
          emailSubject: 'organic category share for your shopify growth',
          emailBody: 'Hi Priya,\n\nSaw boAt running Shopify alongside Klaviyo and Meta ads across multiple consumer electronics drops. At that speed it is tricky spotting which rival brands capture non-branded search share early.\n\nWe built Similarweb to surface live competitor traffic and keyword gaps in one view.\n\nWorth a 2-minute breakdown?\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, noticed boAt scaling fast on Shopify + Meta ads. Are you tracking competitor non-branded search share weekly or manually right now?',
          whatsappOpener: 'Hi Priya, quick question on how your growth team benchmarks D2C traffic shifts vs. competitors. Happy to drop a 2-min sample.'
        },
        {
          emailSubject: 'Re: organic category share for your shopify growth',
          emailBody: 'Hi Priya,\n\nWanted to share one quick angle: D2C teams pull non-branded category gaps for 3 top rivals first to prioritize quick traffic wins before peak festive campaigns.\n\nHappy to share a sample snapshot for boAt.\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, quick follow-up. Happy to share a 3-competitor organic traffic snapshot for boAt whenever useful this week.',
          whatsappOpener: 'Hi Priya, quick nudge: happy to drop a 2-min traffic gap snapshot for boAt\'s top audio categories if helpful.'
        },
        {
          emailSubject: 'Re: organic category share for your shopify growth',
          emailBody: 'Hi Priya,\n\nKeeping this brief so I do not crowd your inbox. Reply anytime if competitor traffic benchmarking moves onto your radar later this quarter.\n\nBest regards,\nAnanya Rao\nEnterprise GTM, Similarweb\nhttps://similarweb.example',
          linkedinDm: 'Hi Priya, closing the loop here so I respect your time. Wishing the boAt team a strong quarter!',
          whatsappOpener: 'Hi Priya, no worries if busy right now. Ping anytime you want a fresh category share comparison.'
        }
      ]
    }
  },
  msme: {
    name: 'KhataFlow',
    desc: 'Automated GST invoicing, e-way bill reconciliation, and payment-synced working-capital tracking for Indian MSMEs & distributors.',
    confidence: '90%',
    companySummary: 'Growing Indian B2B distributors & online wholesalers scaling digital payments and GST billing.',
    companySize: '10-200 employees · Indian MSME / SMB',
    buySignals: ['Razorpay / Cashfree Stack', 'Multi-branch GSTN', 'Hiring Accounts Lead', 'Zoho / Tally Stack'],
    companies: [
      {
        name: 'Auto-Parts Hub',
        meta: 'Wholesale · autopartshub.in · Pune',
        score: 92,
        tier: 'high',
        why: 'Accepts B2B dealer payments via Razorpay while managing dealer e-way bills.',
        tech: ['Razorpay', 'Zoho', 'Cloudflare']
      },
      {
        name: 'Surat Textile Co',
        meta: 'Manufacturing · surattextile.in · Surat',
        score: 89,
        tier: 'high',
        why: 'Multi-warehouse GST billing on WordPress + Cashfree checkout.',
        tech: ['WordPress', 'Cashfree', 'Google Analytics']
      },
      {
        name: 'ElectroSupply India',
        meta: 'Distribution · electrosupply.in · Ahmedabad',
        score: 86,
        tier: 'high',
        why: 'Growing wholesale dealer network using Zoho + Razorpay.',
        tech: ['Zoho', 'Razorpay', 'Meta Pixel']
      }
    ],
    committee: [
      { role: 'Pain Owner', title: 'Head of Accounts' },
      { role: 'Budget Owner', title: 'Managing Director' },
      { role: 'Decision-Maker', title: 'Founder / Owner' },
      { role: 'Champion', title: 'Finance Controller' }
    ],
    leads: [
      { name: 'Rajesh Patel', company: 'Surat Textile Co', tech: ['Cashfree', 'WordPress'], emailState: 'Verified ✓', emailTone: 'high', cScore: 89, pScore: 95, combined: 92, tier: 'high', signal: 'Cashfree + Multi-Branch GSTN', action: 'Auto Day 1/3/7 Active' },
      { name: 'Sunita Shah', company: 'Auto-Parts Hub', tech: ['Razorpay', 'Zoho'], emailState: 'MX Valid', emailTone: 'high', cScore: 92, pScore: 92, combined: 92, tier: 'high', signal: 'Razorpay + Zoho Stack', action: 'Push to Webhook' },
      { name: 'Deepak Kulkarni', company: 'ElectroSupply India', tech: ['Zoho', 'Razorpay'], emailState: 'Verified ✓', emailTone: 'high', cScore: 86, pScore: 84, combined: 85, tier: 'high', signal: 'Zoho + High Invoice Volume', action: 'Replied ✓ (Stopped)' },
      { name: 'Amit Kumar', company: 'Solo Tutor', tech: ['Framer'], emailState: 'Disposable Blocked', emailTone: 'anti', cScore: 20, pScore: 18, combined: 19, tier: 'anti', label: '19 Anti-ICP', signal: 'Not MSME Wholesale', action: 'Filtered Out' }
    ],
    pitchLead: 'Sunita Shah · Head of Accounts at Auto-Parts Hub · Uses Razorpay + Zoho',
    analytics: {
      tracked: '42 Buyers',
      techMatched: '26 Razorpay / Zoho',
      autoQueued: '25 Auto Day 3/7',
      replies: '10 Replied (Auto-Stopped ✓)',
      topStack: 'Razorpay + Zoho (62%)'
    },
    pitches: {
      days: [
        {
          emailSubject: 'gst & razorpay reconciliation at auto-parts hub',
          emailBody: 'Hi Sunita,\n\nManaging dealer collections on Razorpay alongside GST e-way bills in Zoho usually eats up hours before every filing deadline.\n\nKhataFlow reconciles Razorpay settlements with GST invoices automatically in minutes.\n\nOpen to a quick walkthrough?\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Sunita, saw Auto-Parts Hub runs Razorpay + Zoho for B2B collections. Curious how much time GST settlement matching takes each week?',
          whatsappOpener: 'Namaste Sunita ji, saw your Razorpay + Zoho billing setup. Quick question: does your accounts team still match GST & dealer payments manually?'
        },
        {
          emailSubject: 'Re: gst & razorpay reconciliation at auto-parts hub',
          emailBody: 'Hi Sunita,\n\nQuick second thought: wholesale distributors connect 1 branch in 10 minutes first to catch pending ITC mismatches automatically before filing.\n\nWant me to share a 2-minute demo video?\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Sunita, following up quickly. Happy to send a 2-min demo built specifically for Razorpay + Zoho GST teams.',
          whatsappOpener: 'Namaste Sunita ji, quick follow-up: 1 branch connects in 10 mins to auto-match Razorpay + GST invoices. Shall I send a short video?'
        },
        {
          emailSubject: 'Re: gst & razorpay reconciliation at auto-parts hub',
          emailBody: 'Hi Sunita,\n\nClosing this out so I do not crowd your inbox. Feel free to reply anytime before next month\'s GST cycle if helpful.\n\nBest regards,\nKunal Joshi\nFounder, KhataFlow\nhttps://khataflow.example.in',
          linkedinDm: 'Hi Sunita, no pressure at all if timing is busy. Wishing your team a smooth month-end!',
          whatsappOpener: 'Namaste Sunita ji, closing this out respectfully. Ping me anytime before next filing cycle!'
        }
      ]
    }
  }
};

let activeScenario = 'sales';
let activeMode = 'companies';
let activePreviewDay = 0;
let activeTechFilter = 'all';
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

function renderTechFilterBar(s) {
  const bar = $('prevTechFilterBar');
  if (!bar) return;
  const toolCounts = new Map();
  for (const lead of s.leads) {
    for (const t of lead.tech || []) {
      toolCounts.set(t, (toolCounts.get(t) || 0) + 1);
    }
  }
  const allTools = [...toolCounts.keys()];
  if (activeTechFilter !== 'all' && !allTools.includes(activeTechFilter)) {
    activeTechFilter = 'all';
  }
  const pills = ['all', ...allTools].map((tool) => {
    const label = tool === 'all' ? `All Tech (${s.leads.length})` : `${tool} (${toolCounts.get(tool)})`;
    const active = activeTechFilter === tool ? ' active' : '';
    return `<button type="button" class="tech-filter-pill${active}" data-tech-filter="${tool}">${label}</button>`;
  });
  bar.innerHTML = pills.join('');
  bar.querySelectorAll('.tech-filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTechFilter = btn.dataset.techFilter || 'all';
      renderPreview();
      trackEvent('preview_tech_filter_used', { tool: activeTechFilter });
    });
  });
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
        <div class="tech-tag-row">
          ${(c.tech || []).map((t) => `<span class="tech-pill">${t}</span>`).join('')}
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

  renderTechFilterBar(s);
  const filteredLeads = activeTechFilter === 'all'
    ? s.leads
    : s.leads.filter((l) => (l.tech || []).includes(activeTechFilter));

  $('prevScoreRows').innerHTML = filteredLeads
    .map(
      (l) => `
      <tr>
        <td data-label="Buyer"><strong>${l.name}</strong></td>
        <td data-label="Company & Stack">
          <div>${l.company}</div>
          <div class="tech-tag-row" style="margin-top:4px">${(l.tech || []).slice(0, 3).map((t) => `<span class="tech-pill">${t}</span>`).join('')}</div>
        </td>
        <td data-label="Email Status"><span class="score-pill score-${l.emailTone || 'high'}">${l.emailState}</span></td>
        <td data-label="Combined Fit"><span class="score-pill score-${l.tier}" data-count="${l.combined}" data-suffix="${l.label ? ' Anti-ICP' : '/100'}">${l.label || `${l.combined}/100`}</span></td>
        <td data-label="Signal">${l.signal}</td>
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
      <div class="mini-stat-card"><small>Buyers Tracked</small><strong>${s.analytics.tracked}</strong></div>
      <div class="mini-stat-card"><small>Tech-Stack Matched</small><strong class="accent-mint">${s.analytics.techMatched}</strong></div>
      <div class="mini-stat-card"><small>Auto Day 3/7 Queue</small><strong class="accent-purple">${s.analytics.autoQueued}</strong></div>
      <div class="mini-stat-card"><small>Inbox Reply Auto-Stop</small><strong class="accent-mint">${s.analytics.replies}</strong></div>
      <div class="mini-stat-card"><small>Top Winning Stack</small><strong style="font-size:15px">${s.analytics.topStack}</strong></div>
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
    activeTechFilter = 'all';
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
    ...document.querySelectorAll('.section-head, .mg-stage, .mg-bars, .preview-shell, .compare-wrap, .pricing-controls, .pricing-value-banner, .inquiry-card, .trust-box'),
    ...document.querySelectorAll('.mg-stat, .step-card, .deliv-card, .pricing-card, .audience-card, .roadmap-item')
  ];
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add('reveal'));
  document.querySelectorAll('.mg-stats, .steps-grid, .deliverables-grid, .pricing-grid, .audience-list, .roadmap-list, .trust-box').forEach((group) => {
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
    { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
  );

  targets.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) {
      el.classList.add('in-view');
    } else {
      observer.observe(el);
    }
  });
})();

// Real-time 3D interactive signal mesh & orbital ring backdrop in Hero
(function initHero3DCanvas() {
  const canvas = $('hero3dCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const sphereCount = 46;
  for (let i = 0; i < sphereCount; i++) {
    const y = 1 - (i / (sphereCount - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    nodes.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      kind: i % 3 === 0 ? 'mint' : i % 2 === 0 ? 'violet' : 'cyan',
      ring: false,
      size: i % 4 === 0 ? 3.2 : 2.1
    });
  }

  const ringCount = 28;
  for (let i = 0; i < ringCount; i++) {
    const a = (i / ringCount) * Math.PI * 2;
    const r = 1.48;
    const tilt = 0.55;
    const rx = Math.cos(a) * r;
    const ry = Math.sin(a) * r * Math.sin(tilt);
    const rz = Math.sin(a) * r * Math.cos(tilt);
    nodes.push({
      x: rx,
      y: ry,
      z: rz,
      kind: i % 2 === 0 ? 'mint' : 'violet',
      ring: true,
      size: i % 3 === 0 ? 2.8 : 1.7
    });
  }

  const edges = [];
  for (let i = 0; i < sphereCount; i++) {
    for (let j = i + 1; j < sphereCount; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      if (dx * dx + dy * dy + dz * dz < 0.62) edges.push([i, j]);
    }
  }

  let width = 0;
  let height = 0;
  let rotY = 0.45;
  let rotX = 0.28;
  let mouseX = 0;
  let mouseY = 0;

  function resize() {
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(320, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(p, sinY, cosY, sinX, cosX, scaleR, cx, cy) {
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;
    const fov = 4.2;
    const persp = fov / (fov + z2 + 1.4);
    return {
      sx: cx + x1 * scaleR * persp,
      sy: cy + y2 * scaleR * persp,
      depth: z2,
      persp,
      kind: p.kind,
      ring: p.ring,
      size: p.size
    };
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    const scaleR = Math.min(width * 0.42, height * 0.46, 330);
    const cx = width * 0.5;
    const cy = Math.min(height * 0.43, 300);

    const curRotY = rotY + mouseX * 0.45;
    const curRotX = rotX + mouseY * 0.3;
    const sinY = Math.sin(curRotY);
    const cosY = Math.cos(curRotY);
    const sinX = Math.sin(curRotX);
    const cosX = Math.cos(curRotX);

    const proj = nodes.map((n) => project(n, sinY, cosY, sinX, cosX, scaleR, cx, cy));

    // Draw subtle 3D mesh edges first
    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
      const a = proj[i];
      const b = proj[j];
      const avgDepth = (a.depth + b.depth) * 0.5;
      const alpha = Math.max(0.03, Math.min(0.24, (1.2 - avgDepth) * 0.11));
      ctx.strokeStyle = i % 2 === 0
        ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
        : `rgba(24, 216, 146, ${(alpha * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Depth-sorted luminous 3D particles
    const sorted = [...proj].sort((a, b) => b.depth - a.depth);
    for (const pt of sorted) {
      const alpha = Math.max(0.14, Math.min(0.82, (1.3 - pt.depth) * 0.34));
      const r = pt.size * pt.persp * 1.15;
      const rgb = pt.kind === 'mint'
        ? '24, 216, 146'
        : pt.kind === 'cyan'
          ? '56, 189, 248'
          : '167, 139, 250';
      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  resize();
  renderFrame();
  window.addEventListener('resize', () => {
    resize();
    renderFrame();
  }, { passive: true });

  if (prefersReducedMotion()) return;

  const heroEl = canvas.parentElement;
  if (heroEl) {
    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    }, { passive: true });
    heroEl.addEventListener('pointerleave', () => {
      mouseX *= 0.25;
      mouseY *= 0.25;
    });
  }

  let lastT = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (!document.hidden) {
      rotY += dt * 0.22;
      rotX += Math.sin(now * 0.00045) * dt * 0.04;
      renderFrame();
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();

// Cursor-reactive radial spotlight + 3D perspective tilt across cards & preview stage
(function setup3DInteractions() {
  if (prefersReducedMotion()) return;
  const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cardSelector = '.trust-item, .mg-stat, .deliv-card, .step-card, .pricing-card, .preview-company-card, .audience-card, .roadmap-item';

  document.addEventListener('pointermove', (e) => {
    const target = e.target;
    const card = target && target.closest ? target.closest(cardSelector) : null;
    if (card) {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      if (canHover) {
        card.classList.add('is-tilting');
        card.style.setProperty('--rx', `${((0.5 - py) * 11).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 11).toFixed(2)}deg`);
        card.style.setProperty('--ty', '-4px');
        card.style.setProperty('--sc', '1.015');
      }
    }
  }, { passive: true });

  if (canHover) {
    document.addEventListener('pointerout', (e) => {
      const card = e.target && e.target.closest ? e.target.closest(cardSelector) : null;
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--ty', '0px');
      card.style.setProperty('--sc', '1');
    }, { passive: true });

    document.querySelectorAll('.preview-shell, .mg-stage').forEach((stageEl) => {
      stageEl.addEventListener('pointermove', (e) => {
        const rect = stageEl.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        stageEl.classList.add('is-tilting');
        stageEl.style.setProperty('--rx', `${((0.5 - py) * 2.4).toFixed(2)}deg`);
        stageEl.style.setProperty('--ry', `${((px - 0.5) * 2.4).toFixed(2)}deg`);
      }, { passive: true });
      stageEl.addEventListener('pointerleave', () => {
        stageEl.classList.remove('is-tilting');
        stageEl.style.setProperty('--rx', '0deg');
        stageEl.style.setProperty('--ry', '0deg');
      });
    });
  }
})();

// Interactive Pricing currency + billing toggle & plan selection
(function setupPricingSection() {
  let currency = 'usd';
  let billing = 'monthly';

  const updatePrices = () => {
    document.querySelectorAll('[data-price-usd-m]').forEach((el) => {
      const key = `price${currency === 'inr' ? 'Inr' : 'Usd'}${billing === 'yearly' ? 'Y' : 'M'}`;
      if (el.dataset[key]) el.textContent = el.dataset[key];
    });
    document.querySelectorAll('.pricing-period[data-period-m]').forEach((el) => {
      el.textContent = billing === 'yearly' ? el.dataset.periodY : el.dataset.periodM;
    });
  };

  document.querySelectorAll('.pricing-toggle-btn[data-currency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.dataset.currency === 'inr' ? 'inr' : 'usd';
      document.querySelectorAll('.pricing-toggle-btn[data-currency]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      updatePrices();
      trackEvent('pricing_currency_toggle', { currency });
    });
  });

  document.querySelectorAll('.pricing-toggle-btn[data-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      billing = btn.dataset.billing === 'yearly' ? 'yearly' : 'monthly';
      document.querySelectorAll('.pricing-toggle-btn[data-billing]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      updatePrices();
      trackEvent('pricing_billing_toggle', { billing });
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach((cta) => {
    cta.addEventListener('click', () => {
      const planSelect = $('inqPlan');
      const val = cta.dataset.selectPlan;
      if (planSelect && val) {
        planSelect.value = val;
      }
    });
  });
})();

// Track CTA clicks
document.querySelectorAll('[data-track]').forEach((el) => {
  el.addEventListener('click', () => trackEvent(el.dataset.track));
});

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
    phone: $('inqPhone').value.trim(),
    company: $('inqCompany').value.trim(),
    role: $('inqRole').value,
    selected_plan: $('inqPlan')?.value || '',
    product_notes: $('inqProduct').value.trim(),
    submittedAt: new Date().toISOString()
  };

  const phoneDigits = payload.phone.replace(/[^\d]/g, '');
  const valid =
    payload.name.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) &&
    phoneDigits.length >= 7 &&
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
    `Phone / WhatsApp: ${payload.phone}`,
    `Product / Website: ${payload.company}`,
    `Role: ${payload.role}`,
    `Interested Plan: ${payload.selected_plan || '7-Day Free Trial'}`,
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

// Motion graphics: scroll progress bar, count-up stats, animated bars
(function setupMotionGraphics() {
  const bar = document.getElementById('scrollProgress');
  if (bar) {
    const upd = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener('scroll', upd, { passive: true });
    upd();
  }
  const reduced = typeof prefersReducedMotion === 'function' && prefersReducedMotion();
  const countUp = (el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    if (reduced) { el.textContent = target + suffix; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.max(0, Math.round(target * (1 - Math.pow(1 - p, 3)))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      e.target.querySelectorAll('.mg-bars').forEach((b) => b.classList.add('in'));
      if (e.target.classList.contains('mg-bars')) e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('.mg-stats, .mg-bars').forEach((el) => io.observe(el));
})();
