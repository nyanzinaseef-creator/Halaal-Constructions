(function () {
  const COMPANY_NAME = 'Halaal Construction Company Limited';
  const EMAIL = 'halaalconstructions@gmail.com';
  const PHONE = '0706662719';
  const WA_BASE = 'https://wa.me/256706662719';
  const DEFAULT_PIN = '240600';

  const CMS_KEY = 'halaal_cms_v2';
  const APPEARANCE_KEY = 'halaal_appearance_v1';
  const AUTH_HASH_KEY = 'halaal_admin_hash_v1';
  const SESSION_KEY = 'halaal_admin_session_v1';
  const THEME_KEY = 'halaal_theme';

  const DEFAULT_CMS = {
    companyName: COMPANY_NAME,
    marqueeText: 'Bismillahir Rahmanir Rahim — Drawn on Paper, Built in Trust, Finished to Last',
    heroBadge: 'EST. 2019 • PAPER-TO-CONCRETE PRECISION',
    heroHeadline: COMPANY_NAME,
    heroSubtitle: 'Architectural floor plans, itemized UGX budgets, structural masonry, sculpted ceilings, and refined finishes—delivered with amanah.',
    founderName: 'Eng. Mpanga Abdul Rashid',
    founderRole: 'Founder & Principal Engineer • Kampala, Uganda',
    aboutStory: 'Founded by Eng. Mpanga Abdul Rashid in 2019, Halaal Construction Company Limited bridges the gap between drawing board and handover. We draft clear floor plans, realistic budgets, and ventilation-smart layouts—then execute every millimeter with Islamic amanah (trust), transparent agreements, honest materials, and fair pricing.',
    wiseQuote: '“A leader who only shouts orders builds walls; an engineer who touches the work builds trust that outlives generations.”',
    wiseCite: '— Halaal Construction Company Limited • Guided by Ihsan (Excellence) & Amanah',
    phone: PHONE,
    email: EMAIL,
    address: 'Kampala Capital City Authority, Kampala, Uganda',
    updates: [
      {
        id: 'upd-1',
        title: 'Site Inspection & Terrace Handover Ready',
        category: 'Site Notice',
        date: 'Dec 2026',
        pinned: true,
        summary: 'Final quality walk-throughs and BOQ closeout slots are open for residential clients across Kampala & Wakiso.',
        photo: 'assets/WhatsApp Image 2026-12-24 at 9.41.12 PM (1).jpeg'
      },
      {
        id: 'upd-2',
        title: 'New Interior Ceiling & Tile Packages',
        category: 'Services',
        date: 'Dec 2026',
        pinned: false,
        summary: 'Bundled finishing packages now include moisture-resistant skimming, recessed lighting prep, and grout sealing.',
        photo: 'assets/WhatsApp Image 2026-12-24 at 9.41.32 PM.jpeg'
      }
    ],
    owners: [
      {
        id: 'owner-1',
        name: 'Eng. Mpanga Abdul Rashid',
        role: 'Founder & Lead Engineer',
        bio: 'Directs structural supervision, BOQs, and client handovers.',
        photo: 'assets/WhatsApp Image 2026-12-24 at 9.40.55 PM (1).jpeg'
      }
    ],
    jobs: [
      {
        id: 'job-1',
        title: 'Kololo Terrace & Pergola Upgrade',
        site: 'Kololo, Kampala',
        category: 'Renovation',
        description: 'Evening lighting, decorative trims, and interlocking courtyard paving.',
        photo: 'assets/WhatsApp Image 2026-12-24 at 9.41.12 PM (1).jpeg'
      }
    ]
  };

  const DEFAULT_APPEARANCE = {
    blue: '#0f3d75',
    green: '#15803d',
    red: '#dc2626',
    gold: '#d97706',
    bgTint: '#e8eff7',
    logoShape: 'hexagon',
    showEngineerInLogo: true,
    customLogoDataUrl: '',
    headingFont: 'Fraunces',
    bodyFont: 'Plus Jakarta Sans',
    typeScale: 1,
    cardRadius: 18,
    logoRadius: 16,
    marqueeSpeed: 24,
    cardEffect: 'elevated',
    glassNav: true,
    showWhatsAppFloat: true
  };

  const clamp = (v, min, max, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  };
  const isSafeColor = (hex) => /^#[0-9a-fA-F]{6}$/.test(String(hex || '').trim());

  function getCMS() {
    try {
      const raw = JSON.parse(localStorage.getItem(CMS_KEY) || '{}');
      return {
        ...structuredClone(DEFAULT_CMS),
        ...raw,
        updates: Array.isArray(raw.updates) ? raw.updates : structuredClone(DEFAULT_CMS.updates),
        owners: Array.isArray(raw.owners) ? raw.owners : structuredClone(DEFAULT_CMS.owners),
        jobs: Array.isArray(raw.jobs) ? raw.jobs : structuredClone(DEFAULT_CMS.jobs)
      };
    } catch {
      return structuredClone(DEFAULT_CMS);
    }
  }

  function saveCMS(next) {
    localStorage.setItem(CMS_KEY, JSON.stringify(next));
    hydrateSite();
  }

  function getAppearance() {
    try {
      const raw = JSON.parse(localStorage.getItem(APPEARANCE_KEY) || '{}');
      const m = { ...DEFAULT_APPEARANCE, ...raw };
      m.typeScale = clamp(m.typeScale, 0.85, 1.2, 1);
      m.cardRadius = clamp(m.cardRadius, 6, 32, 18);
      m.logoRadius = clamp(m.logoRadius, 2, 26, 16);
      m.marqueeSpeed = clamp(m.marqueeSpeed, 10, 60, 24);
      if (!['hexagon', 'circle', 'square', 'diamond', 'shield'].includes(m.logoShape)) m.logoShape = 'hexagon';
      if (!['elevated', 'flat', 'glow'].includes(m.cardEffect)) m.cardEffect = 'elevated';
      return m;
    } catch {
      return { ...DEFAULT_APPEARANCE };
    }
  }

  function applyAppearance(cfg) {
    const root = document.documentElement;
    if (isSafeColor(cfg.blue)) root.style.setProperty('--blue', cfg.blue);
    if (isSafeColor(cfg.green)) root.style.setProperty('--green', cfg.green);
    if (isSafeColor(cfg.red)) root.style.setProperty('--red', cfg.red);
    if (isSafeColor(cfg.gold)) root.style.setProperty('--gold', cfg.gold);
    if (isSafeColor(cfg.bgTint)) root.style.setProperty('--bg-tint', cfg.bgTint);

    root.style.setProperty('--radius', `${cfg.cardRadius}px`);
    root.style.setProperty('--card-radius', `${cfg.cardRadius}px`);
    root.style.setProperty('--logo-radius', `${cfg.logoRadius}px`);
    root.style.setProperty('--marquee-speed', `${cfg.marqueeSpeed}s`);
    document.body.style.fontSize = `${cfg.typeScale}rem`;
    document.body.style.fontFamily = `'${cfg.bodyFont}', system-ui, sans-serif`;
    root.querySelectorAll('h1, h2, .wise-quote-banner blockquote').forEach((el) => {
      el.style.fontFamily = `'${cfg.headingFont}', Georgia, serif`;
    });

    document.body.classList.toggle('effect-flat', cfg.cardEffect === 'flat');
    document.body.classList.toggle('effect-glow', cfg.cardEffect === 'glow');
    document.body.classList.toggle('no-glass', !cfg.glassNav);
    document.body.classList.toggle('hide-wa', !cfg.showWhatsAppFloat);

    document.querySelectorAll('.brand-lockup').forEach((lockup) => {
      const svg = lockup.querySelector('.brand-logo-svg');
      let customImg = lockup.querySelector('.custom-logo-img');
      if (svg) {
        svg.classList.remove('shape-hexagon', 'shape-circle', 'shape-square', 'shape-diamond', 'shape-shield');
        svg.classList.add(`shape-${cfg.logoShape}`);
        const engImg = svg.querySelector('image');
        if (engImg) engImg.style.display = cfg.showEngineerInLogo ? '' : 'none';
      }
      if (cfg.customLogoDataUrl) {
        if (svg) svg.style.display = 'none';
        if (!customImg) {
          customImg = document.createElement('img');
          customImg.className = 'custom-logo-img';
          customImg.alt = COMPANY_NAME;
          lockup.prepend(customImg);
        }
        customImg.src = cfg.customLogoDataUrl;
        customImg.className = `custom-logo-img shape-${cfg.logoShape}`;
        customImg.style.display = 'block';
      } else {
        if (customImg) customImg.style.display = 'none';
        if (svg) svg.style.display = '';
      }
    });
  }

  function saveAppearance(cfg) {
    localStorage.setItem(APPEARANCE_KEY, JSON.stringify(cfg));
    applyAppearance(cfg);
  }

  async function sha256(text) {
    const buf = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function ensureDefaultPin() {
    if (!localStorage.getItem(AUTH_HASH_KEY)) {
      localStorage.setItem(AUTH_HASH_KEY, await sha256(DEFAULT_PIN));
    }
  }
  ensureDefaultPin();

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    const lbl = document.getElementById('themeStatusLabel');
    if (lbl) lbl.textContent = isDark ? 'Dark Theme' : 'Light Theme';
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  applyAppearance(getAppearance());

  // 3-Dot Menu & Modal
  const dotsBtn = document.getElementById('dotsBtn');
  const dotsDropdown = document.getElementById('dotsDropdown');
  const modal = document.getElementById('supportChooserModal');
  dotsBtn?.addEventListener('click', (e) => { e.stopPropagation(); dotsDropdown?.classList.toggle('open'); });
  document.addEventListener('click', () => dotsDropdown?.classList.remove('open'));
  document.getElementById('openSupportChooser')?.addEventListener('click', () => { dotsDropdown?.classList.remove('open'); modal?.classList.add('open'); });
  document.getElementById('closeSupportChooser')?.addEventListener('click', () => modal?.classList.remove('open'));
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  document.getElementById('toggleThemeMenuBtn')?.addEventListener('click', () => {
    applyTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark');
    dotsDropdown?.classList.remove('open');
  });
  document.getElementById('setLightTheme')?.addEventListener('click', () => applyTheme('light'));
  document.getElementById('setDarkTheme')?.addEventListener('click', () => applyTheme('dark'));

  function renderUpdatesInto(container, limit) {
    if (!container) return;
    const cms = getCMS();
    const sorted = [...cms.updates].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
    const items = typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
    container.innerHTML = '';
    if (!items.length) {
      container.innerHTML = '<div class="panel"><p style="color:var(--muted);">No updates published yet.</p></div>';
      return;
    }
    items.forEach((u) => {
      const card = document.createElement('article');
      card.className = 'update-card' + (u.pinned ? ' pinned' : '');
      card.innerHTML = `
        ${u.photo ? `<img src="${u.photo}" alt="${u.title}" />` : ''}
        <div class="update-body">
          <div class="update-meta">
            <span>${u.pinned ? '📌 PINNED • ' : ''}${u.category || 'Update'}</span>
            <span>${u.date || ''}</span>
          </div>
          <h3>${u.title}</h3>
          <p style="font-size:0.92rem;color:var(--muted);">${u.summary || ''}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function hydrateSite() {
    const cms = getCMS();
    const map = {
      marquee: cms.marqueeText,
      heroBadge: cms.heroBadge,
      heroHeadline: cms.heroHeadline,
      heroSubtitle: cms.heroSubtitle,
      founderName: cms.founderName,
      founderRole: cms.founderRole,
      aboutStory: cms.aboutStory,
      wiseQuote: cms.wiseQuote,
      wiseCite: cms.wiseCite,
      address: cms.address,
      phone: cms.phone,
      email: cms.email
    };
    Object.entries(map).forEach(([k, v]) => {
      document.querySelectorAll(`[data-cms="${k}"]`).forEach((el) => { el.textContent = v; });
    });

    const homeUpdates = document.getElementById('homeUpdatesGrid');
    const allUpdates = document.getElementById('allUpdatesGrid');
    renderUpdatesInto(homeUpdates, 3);
    renderUpdatesInto(allUpdates);

    const jobsGrid = document.getElementById('cmsJobsGrid');
    if (jobsGrid) {
      jobsGrid.innerHTML = '';
      cms.jobs.forEach((job) => {
        const el = document.createElement('article');
        el.className = 'site-card';
        el.innerHTML = `
          <img src="${job.photo || ''}" alt="${job.title}" />
          <div class="site-card-body">
            <span class="hero-badge" style="background:var(--blue);align-self:flex-start;">${job.category || 'Site Work'}</span>
            <h3>${job.title}</h3>
            <p style="font-size:0.86rem;color:var(--muted);"><strong>Site:</strong> ${job.site || ''}</p>
            <p style="font-size:0.92rem;color:var(--muted);">${job.description || ''}</p>
          </div>
        `;
        jobsGrid.appendChild(el);
      });
    }

    const ownersGrid = document.getElementById('cmsOwnersGrid');
    if (ownersGrid) {
      ownersGrid.innerHTML = '';
      cms.owners.forEach((o) => {
        const card = document.createElement('div');
        card.className = 'owner-card';
        card.innerHTML = `
          <img src="${o.photo || 'assets/WhatsApp Image 2026-12-24 at 9.40.55 PM (1).jpeg'}" alt="${o.name}" />
          <div>
            <strong style="color:var(--blue);display:block;">${o.name}</strong>
            <span style="font-size:0.84rem;color:var(--green);font-weight:700;">${o.role}</span>
            <p style="font-size:0.85rem;color:var(--muted);margin-top:0.25rem;">${o.bio || ''}</p>
          </div>
        `;
        ownersGrid.appendChild(card);
      });
    }
  }
  hydrateSite();

  // Hero Slideshow
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroCaption = document.getElementById('slideCaption');
  const heroDots = document.getElementById('slideDots');
  if (heroSlides.length && heroCaption && heroDots) {
    let idx = 0;
    const dots = heroSlides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slide-dot' + (i === 0 ? ' active' : '');
      b.addEventListener('click', () => go(i));
      heroDots.appendChild(b);
      return b;
    });
    function go(n) {
      heroSlides[idx].classList.remove('active');
      dots[idx].classList.remove('active');
      idx = (n + heroSlides.length) % heroSlides.length;
      heroSlides[idx].classList.add('active');
      dots[idx].classList.add('active');
      heroCaption.textContent = heroSlides[idx].dataset.caption || '';
    }
    setInterval(() => go(idx + 1), 4800);
  }

  // Admin Portal
  const gate = document.getElementById('adminLoginGate');
  const shell = document.getElementById('adminDashboardShell');
  if (gate && shell) {
    const authed = sessionStorage.getItem(SESSION_KEY) === '1';
    gate.style.display = authed ? 'none' : 'block';
    shell.style.display = authed ? 'block' : 'none';

    const renderUpdatesList = () => {
      const box = document.getElementById('adminUpdatesList');
      if (!box) return;
      const cms = getCMS();
      box.innerHTML = '';
      cms.updates.forEach((u, i) => {
        const row = document.createElement('div');
        row.className = 'job-list-item';
        row.innerHTML = `
          <div style="display:flex;gap:0.8rem;align-items:center;">
            ${u.photo ? `<img src="${u.photo}" alt="${u.title}" />` : ''}
            <div>
              <strong>${u.pinned ? '📌 ' : ''}${u.title}</strong>
              <div style="font-size:0.84rem;color:var(--muted);">${u.category} • ${u.date}</div>
            </div>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="btn btn-blue" data-pin="${i}">${u.pinned ? 'Unpin' : 'Pin'}</button>
            <button type="button" class="btn btn-red" data-del-upd="${i}">Remove</button>
          </div>
        `;
        row.querySelector('[data-pin]')?.addEventListener('click', () => {
          const next = getCMS();
          next.updates[i].pinned = !next.updates[i].pinned;
          saveCMS(next);
          renderUpdatesList();
        });
        row.querySelector('[data-del-upd]')?.addEventListener('click', () => {
          const next = getCMS();
          next.updates.splice(i, 1);
          saveCMS(next);
          renderUpdatesList();
        });
        box.appendChild(row);
      });
    };

    const renderOwnersList = () => {
      const box = document.getElementById('adminOwnersList');
      if (!box) return;
      const cms = getCMS();
      box.innerHTML = '';
      cms.owners.forEach((o, i) => {
        const row = document.createElement('div');
        row.className = 'job-list-item';
        row.innerHTML = `
          <div style="display:flex;gap:0.8rem;align-items:center;">
            <img src="${o.photo || ''}" alt="${o.name}" style="border-radius:50%;width:60px;height:60px;" />
            <div><strong>${o.name}</strong><div style="font-size:0.85rem;color:var(--muted);">${o.role}</div></div>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="btn btn-blue" data-promote="${i}">Make Lead</button>
            <button type="button" class="btn btn-red" data-del-owner="${i}">Remove</button>
          </div>
        `;
        row.querySelector('[data-promote]')?.addEventListener('click', () => {
          const next = getCMS();
          const [picked] = next.owners.splice(i, 1);
          next.owners.unshift(picked);
          next.founderName = picked.name;
          next.founderRole = picked.role;
          saveCMS(next);
          renderOwnersList();
        });
        row.querySelector('[data-del-owner]')?.addEventListener('click', () => {
          const next = getCMS();
          if (next.owners.length <= 1) return alert('Keep at least one owner/engineer.');
          next.owners.splice(i, 1);
          saveCMS(next);
          renderOwnersList();
        });
        box.appendChild(row);
      });
    };

    const renderJobsList = () => {
      const box = document.getElementById('adminJobsList');
      if (!box) return;
      const cms = getCMS();
      box.innerHTML = '';
      cms.jobs.forEach((j, i) => {
        const row = document.createElement('div');
        row.className = 'job-list-item';
        row.innerHTML = `
          <div style="display:flex;gap:0.8rem;align-items:center;">
            <img src="${j.photo || ''}" alt="${j.title}" />
            <div><strong>${j.title}</strong><div style="font-size:0.85rem;color:var(--muted);">${j.site} • ${j.category}</div></div>
          </div>
          <button type="button" class="btn btn-red" data-del-job="${i}">Remove</button>
        `;
        row.querySelector('[data-del-job]')?.addEventListener('click', () => {
          const next = getCMS();
          next.jobs.splice(i, 1);
          saveCMS(next);
          renderJobsList();
        });
        box.appendChild(row);
      });
    };

    const syncAdminForms = () => {
      const cms = getCMS();
      const cfg = getAppearance();
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

      setVal('cmsMarquee', cms.marqueeText);
      setVal('cmsHeroBadge', cms.heroBadge);
      setVal('cmsHeroHeadline', cms.heroHeadline);
      setVal('cmsHeroSubtitle', cms.heroSubtitle);
      setVal('cmsFounderName', cms.founderName);
      setVal('cmsFounderRole', cms.founderRole);
      setVal('cmsAboutStory', cms.aboutStory);
      setVal('cmsWiseQuote', cms.wiseQuote);
      setVal('cmsWiseCite', cms.wiseCite);
      setVal('cmsPhone', cms.phone);
      setVal('cmsEmail', cms.email);
      setVal('cmsAddress', cms.address);

      setVal('appBlue', cfg.blue);
      setVal('appGreen', cfg.green);
      setVal('appRed', cfg.red);
      setVal('appGold', cfg.gold);
      setVal('appBgTint', cfg.bgTint);
      setVal('appLogoShape', cfg.logoShape);
      setVal('appLogoRadius', cfg.logoRadius);
      setVal('appHeadingFont', cfg.headingFont);
      setVal('appBodyFont', cfg.bodyFont);
      setVal('appTypeScale', cfg.typeScale);
      setVal('appCardRadius', cfg.cardRadius);
      setVal('appMarqueeSpeed', cfg.marqueeSpeed);
      setVal('appCardEffect', cfg.cardEffect);
      setChk('appEngineerInLogo', cfg.showEngineerInLogo);
      setChk('appGlassNav', cfg.glassNav);
      setChk('appShowWa', cfg.showWhatsAppFloat);

      renderUpdatesList();
      renderOwnersList();
      renderJobsList();
    };

    if (authed) syncAdminForms();

    document.getElementById('adminLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pin = document.getElementById('adminPinInput').value.trim();
      if ((await sha256(pin)) === localStorage.getItem(AUTH_HASH_KEY)) {
        sessionStorage.setItem(SESSION_KEY, '1');
        gate.style.display = 'none';
        shell.style.display = 'block';
        syncAdminForms();
      } else {
        alert('Invalid password.');
      }
    });

    document.getElementById('logoutAdminBtn')?.addEventListener('click', () => {
      sessionStorage.removeItem(SESSION_KEY);
      location.reload();
    });

    document.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.admin-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.target)?.classList.add('active');
      });
    });

    document.getElementById('addUpdateForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('updateTitle').value.trim();
      const category = document.getElementById('updateCategory').value;
      const summary = document.getElementById('updateSummary').value.trim();
      const pinned = document.getElementById('updatePinned').checked;
      const file = document.getElementById('updatePhotoFile')?.files?.[0];
      const date = new Date().toLocaleDateString('en-UG', { month: 'short', day: 'numeric', year: 'numeric' });

      const commit = (photo) => {
        const cms = getCMS();
        cms.updates.unshift({ id: 'upd-' + Date.now(), title, category, summary, pinned, photo, date });
        saveCMS(cms);
        renderUpdatesList();
        e.target.reset();
        alert('Update published to Home & Updates tabs!');
      };

      if (file) {
        const r = new FileReader();
        r.onload = () => commit(String(r.result));
        r.readAsDataURL(file);
      } else {
        commit('');
      }
    });

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = getAppearance();
        const p = btn.dataset.preset;
        if (p === 'halaal') Object.assign(cur, { blue: '#0f3d75', green: '#15803d', red: '#dc2626', gold: '#d97706', bgTint: '#e8eff7' });
        if (p === 'emerald') Object.assign(cur, { blue: '#064e3b', green: '#059669', red: '#b45309', gold: '#f59e0b', bgTint: '#ecfdf5' });
        if (p === 'royal') Object.assign(cur, { blue: '#1e1b4b', green: '#0f766e', red: '#be123c', gold: '#eab308', bgTint: '#eef2ff' });
        saveAppearance(cur);
        syncAdminForms();
      });
    });

    document.getElementById('saveAppearanceBtn')?.addEventListener('click', () => {
      const next = {
        ...getAppearance(),
        blue: document.getElementById('appBlue').value,
        green: document.getElementById('appGreen').value,
        red: document.getElementById('appRed').value,
        gold: document.getElementById('appGold').value,
        bgTint: document.getElementById('appBgTint').value,
        logoShape: document.getElementById('appLogoShape').value,
        logoRadius: clamp(document.getElementById('appLogoRadius').value, 2, 26, 16),
        headingFont: document.getElementById('appHeadingFont').value,
        bodyFont: document.getElementById('appBodyFont').value,
        typeScale: clamp(document.getElementById('appTypeScale').value, 0.85, 1.2, 1),
        cardRadius: clamp(document.getElementById('appCardRadius').value, 6, 32, 18),
        marqueeSpeed: clamp(document.getElementById('appMarqueeSpeed').value, 10, 60, 24),
        cardEffect: document.getElementById('appCardEffect').value,
        showEngineerInLogo: document.getElementById('appEngineerInLogo').checked,
        glassNav: document.getElementById('appGlassNav').checked,
        showWhatsAppFloat: document.getElementById('appShowWa').checked
      };
      saveAppearance(next);
      alert('Appearance settings applied!');
    });

    document.getElementById('appLogoFile')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { saveAppearance({ ...getAppearance(), customLogoDataUrl: String(r.result) }); alert('Custom logo applied!'); };
      r.readAsDataURL(f);
    });

    document.getElementById('clearCustomLogoBtn')?.addEventListener('click', () => saveAppearance({ ...getAppearance(), customLogoDataUrl: '' }));
    document.getElementById('resetAppearanceBtn')?.addEventListener('click', () => {
      localStorage.removeItem(APPEARANCE_KEY);
      applyAppearance(DEFAULT_APPEARANCE);
      syncAdminForms();
    });

    document.getElementById('saveContentBtn')?.addEventListener('click', () => {
      const cms = getCMS();
      cms.marqueeText = document.getElementById('cmsMarquee').value.trim();
      cms.heroBadge = document.getElementById('cmsHeroBadge').value.trim();
      cms.heroHeadline = document.getElementById('cmsHeroHeadline').value.trim();
      cms.heroSubtitle = document.getElementById('cmsHeroSubtitle').value.trim();
      cms.founderName = document.getElementById('cmsFounderName').value.trim();
      cms.founderRole = document.getElementById('cmsFounderRole').value.trim();
      cms.aboutStory = document.getElementById('cmsAboutStory').value.trim();
      cms.wiseQuote = document.getElementById('cmsWiseQuote').value.trim();
      cms.wiseCite = document.getElementById('cmsWiseCite').value.trim();
      cms.phone = document.getElementById('cmsPhone').value.trim();
      cms.email = document.getElementById('cmsEmail').value.trim();
      cms.address = document.getElementById('cmsAddress').value.trim();
      saveCMS(cms);
      alert('Company content saved!');
    });

    document.getElementById('addOwnerForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ownerName').value.trim();
      const role = document.getElementById('ownerRole').value.trim();
      const bio = document.getElementById('ownerBio').value.trim();
      const file = document.getElementById('ownerPhotoFile')?.files?.[0];
      const fallback = 'assets/WhatsApp Image 2026-12-24 at 9.40.55 PM (1).jpeg';
      const commit = (photo) => {
        const cms = getCMS();
        cms.owners.push({ id: 'owner-' + Date.now(), name, role, bio, photo });
        saveCMS(cms);
        renderOwnersList();
        e.target.reset();
      };
      if (file) { const r = new FileReader(); r.onload = () => commit(String(r.result)); r.readAsDataURL(file); } else commit(fallback);
    });

    document.getElementById('addJobForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('jobTitle').value.trim();
      const site = document.getElementById('jobSite').value.trim();
      const category = document.getElementById('jobCategory').value;
      const description = document.getElementById('jobDesc').value.trim();
      const file = document.getElementById('jobPhotoFile')?.files?.[0];
      const fallback = document.getElementById('jobPhotoPath').value.trim() || 'assets/WhatsApp Image 2026-12-24 at 9.41.12 PM (1).jpeg';
      const commit = (photo) => {
        const cms = getCMS();
        cms.jobs.unshift({ id: 'job-' + Date.now(), title, site, category, description, photo });
        saveCMS(cms);
        renderJobsList();
        e.target.reset();
      };
      if (file) { const r = new FileReader(); r.onload = () => commit(String(r.result)); r.readAsDataURL(file); } else commit(fallback);
    });

    document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const cur = document.getElementById('currentAdminPin').value.trim();
      const next = document.getElementById('newAdminPin').value.trim();
      const conf = document.getElementById('confirmAdminPin').value.trim();
      if ((await sha256(cur)) !== localStorage.getItem(AUTH_HASH_KEY)) return alert('Current password is incorrect.');
      if (next.length < 4) return alert('New password must be at least 4 characters.');
      if (next !== conf) return alert('New passwords do not match.');
      localStorage.setItem(AUTH_HASH_KEY, await sha256(next));
      e.target.reset();
      alert('Admin password updated!');
    });

    document.getElementById('exportAllBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ cms: getCMS(), appearance: getAppearance() }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'halaal-construction-backup.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importAllFile')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(String(r.result));
          if (parsed.cms) saveCMS(parsed.cms);
          if (parsed.appearance) saveAppearance(parsed.appearance);
          syncAdminForms();
          alert('Backup restored!');
        } catch { alert('Invalid JSON backup.'); }
      };
      r.readAsText(f);
    });
  }

  // Support form
  const form = document.getElementById('supportForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cms = getCMS();
      const body = [
        `Name: ${document.getElementById('name').value}`,
        `Phone: ${document.getElementById('phone').value}`,
        `Service: ${document.getElementById('service').value}`,
        `Message: ${document.getElementById('message').value}`
      ].join('\n');
      if (document.getElementById('channel').value === 'email') {
        window.location.href = `mailto:${cms.email || EMAIL}?subject=${encodeURIComponent('Support Inquiry')}&body=${encodeURIComponent(body)}`;
      } else {
        window.open(`${WA_BASE}?text=${encodeURIComponent(`Hello ${cms.companyName},\n` + body)}`, '_blank', 'noopener');
      }
    });
  }
})();