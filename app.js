(function () {
  const COMPANY_NAME = 'Halaal Construction Company Limited';
  const ENGINEER_NAME = 'Engineer Rashid Sheika';
  const EMAIL = 'halaalconstructions@gmail.com';
  const PHONE = '0706662719';
  const WA_BASE = 'https://wa.me/256706662719';
  const DEFAULT_PIN = '240600';

  const FOUNDER_PHOTO = 'assets/WhatsApp Image 2026-12-24 at 9.40.55 PM (1).jpeg';
  const SITE_PHOTO_1 = 'assets/WhatsApp Image 2026-12-24 at 9.41.12 PM (1).jpeg';
  const SITE_PHOTO_2 = 'assets/WhatsApp Image 2026-12-24 at 9.40.59 PM.jpeg';
  const SITE_PHOTO_3 = 'assets/WhatsApp Image 2026-12-24 at 9.41.32 PM.jpeg';
  const HERO_PHOTO_1 = 'assets/WhatsApp Image 2026-12-24 at 9.41.21 PM.jpeg';

  const SESSION_KEY = 'halaal_admin_session_v1';
  const THEME_KEY = 'halaal_theme';
  const LIVE_CHANNEL = 'halaal_live_sync_v1';
  const tabChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(LIVE_CHANNEL) : null;

  const DEFAULT_CMS = {
    companyName: COMPANY_NAME,
    marqueeText: 'Bismillahir Rahmanir Rahim — Drawn on Paper, Built in Trust, Finished to Last',
    heroBadge: 'EST. 2014 • PAPER-TO-CONCRETE PRECISION',
    heroHeadline: COMPANY_NAME,
    heroSubtitle: 'Architectural floor plans, itemized UGX budgets, structural masonry, sculpted ceilings, and refined finishes—delivered with amanah.',
    founderName: ENGINEER_NAME,
    founderRole: 'Founder & Principal Engineer • Diploma to BSc Civil Engineering • Kampala, Uganda',
    aboutStory: 'Founded by Engineer Rashid Sheika in 2014, Halaal Construction Company Limited bridges the gap between drawing board and handover. Starting with a strong Diploma in Civil Engineering and advancing through hard work and academic excellence to a full Bachelor’s degree in Engineering, Engineer Rashid Sheika brings over 12 years of hands-on field experience—from setting out foundations and reading structural schedules to managing BOQs, tile fixing, gypsum/ceiling craft, plastering, and full turn-key renovations across Kampala and Wakiso.',
    wiseQuote: '“A leader who only shouts orders builds walls; an engineer who touches the work builds trust that outlives generations.”',
    wiseCite: '— Halaal Construction Company Limited • Guided by Ihsan & Amanah',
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
        summary: 'Final quality walk-throughs and BOQ closeout slots are open for residential clients across Kampala & Wakiso under Engineer Rashid Sheika.',
        photo: SITE_PHOTO_1
      }
    ],
    owners: [
      {
        id: 'owner-1',
        name: ENGINEER_NAME,
        role: 'Founder & Principal Engineer (Diploma to Degree)',
        bio: '12+ years in structural masonry, architectural planning, BOQ cost control, and client handovers since 2014.',
        photo: FOUNDER_PHOTO
      }
    ],
    jobs: [
      {
        id: 'job-1',
        title: 'Kololo Terrace & Pergola Upgrade',
        site: 'Kololo, Kampala',
        category: 'Renovation',
        description: 'Evening lighting, decorative trims, structural waterproofing, and interlocking courtyard paving.',
        photo: SITE_PHOTO_1
      },
      {
        id: 'job-2',
        title: 'Residential Compound & Roof Finishes',
        site: 'Wakiso / Kampala',
        category: 'Plans & Masonry',
        description: 'Foundation setting-out, masonry walls, pitched roofing, and paved walkways.',
        photo: SITE_PHOTO_2
      },
      {
        id: 'job-3',
        title: 'Interior Tiling & Recessed Ceiling Work',
        site: 'Naguru, Kampala',
        category: 'Tiling & Floors',
        description: 'Laser-leveled floor tiles, wall finishes, and recessed ceiling lighting installations.',
        photo: SITE_PHOTO_3
      }
    ]
  };

  const DEFAULT_APPEARANCE = {
    colorPalette: 'palette-01', layoutDesign: 'design-01', transitionStyle: 'trans-01', animationStyle: 'anim-01',
    logoShape: 'hexagon', showEngineerInLogo: true, customLogoDataUrl: '',
    headingFont: 'Fraunces', bodyFont: 'Plus Jakarta Sans', typeScale: 1,
    cardRadius: 20, logoRadius: 16, marqueeSpeed: 24, cardEffect: 'elevated',
    glassNav: true, showWhatsAppFloat: true
  };

  const COLOR_CATALOG = [
    ['palette-01', '01. Halaal Classic', '#0f3d75'], ['palette-02', '02. Madina Emerald', '#059669'],
    ['palette-03', '03. Royal Indigo', '#1e1b4b'], ['palette-04', '04. Terracotta Kiln', '#c2410c'],
    ['palette-05', '05. Sapphire Sky', '#0284c7'], ['palette-06', '06. Olive Courtyard', '#65a30d'],
    ['palette-07', '07. Slate Steel', '#0d9488'], ['palette-08', '08. Velvet Plum', '#4c1d95'],
    ['palette-09', '09. Mint Teal', '#10b981'], ['palette-10', '10. Crimson Brick', '#7f1d1d'],
    ['palette-11', '11. Cobalt Amber', '#1d4ed8'], ['palette-12', '12. Moss & Rust', '#3f6212'],
    ['palette-13', '13. Nile Cerulean', '#0369a1'], ['palette-14', '14. Rose Quartz', '#831843'],
    ['palette-15', '15. Carbon Studio', '#27272a'], ['palette-16', '16. Cyan Vault', '#0891b2'],
    ['palette-17', '17. Warm Cedar', '#78350f'], ['palette-18', '18. Jade Horizon', '#0f766e'],
    ['palette-19', '19. Midnight Blue', '#1e293b'], ['palette-20', '20. Amethyst Crest', '#581c87']
  ];
  const DESIGN_CATALOG = Array.from({ length: 20 }, (_, i) => [`design-${String(i + 1).padStart(2, '0')}`, `Design ${String(i + 1).padStart(2, '0')}`]);
  const TRANSITION_CATALOG = Array.from({ length: 20 }, (_, i) => [`trans-${String(i + 1).padStart(2, '0')}`, `Transition ${String(i + 1).padStart(2, '0')}`]);
  const ANIMATION_CATALOG = Array.from({ length: 20 }, (_, i) => [`anim-${String(i + 1).padStart(2, '0')}`, `Animation ${String(i + 1).padStart(2, '0')}`]);

  let liveState = { cms: structuredClone(DEFAULT_CMS), appearance: { ...DEFAULT_APPEARANCE }, mediaHistory: [], adminHash: '' };
  let editingOwnerIndex = null;

  async function sha256(text) {
    const buf = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function removePrefix(prefix) {
    Array.from(document.body.classList).filter((c) => c.startsWith(prefix)).forEach((c) => document.body.classList.remove(c));
  }

  function syncPreviewFrameAppearance() {
    const previewFrame = document.getElementById('sitePreviewFrame');
    const doc = previewFrame?.contentDocument;
    if (!doc || !doc.body) return;

    const cfg = liveState.appearance || {};
    const isDark = document.body.classList.contains('dark-theme');

    Array.from(doc.body.classList)
      .filter((c) => c.startsWith('palette-') || c.startsWith('design-') || c.startsWith('trans-') || c.startsWith('anim-'))
      .forEach((c) => doc.body.classList.remove(c));

    doc.body.classList.toggle('dark-theme', isDark);
    doc.body.classList.toggle('effect-flat', cfg.cardEffect === 'flat');
    doc.body.classList.toggle('no-glass', !cfg.glassNav);
    doc.body.classList.toggle('hide-wa', !cfg.showWhatsAppFloat);
    if (cfg.colorPalette) doc.body.classList.add(cfg.colorPalette);
    if (cfg.layoutDesign) doc.body.classList.add(cfg.layoutDesign);
    if (cfg.transitionStyle) doc.body.classList.add(cfg.transitionStyle);
    if (cfg.animationStyle) doc.body.classList.add(cfg.animationStyle);

    doc.documentElement.style.setProperty('--radius', `${cfg.cardRadius || 20}px`);
    doc.documentElement.style.setProperty('--card-radius', `${cfg.cardRadius || 20}px`);
    doc.documentElement.style.setProperty('--logo-radius', `${cfg.logoRadius || 16}px`);
    doc.documentElement.style.setProperty('--marquee-speed', `${cfg.marqueeSpeed || 24}s`);
  }

  function applyAppearance(cfg) {
    const root = document.documentElement;
    removePrefix('palette-'); removePrefix('design-'); removePrefix('trans-'); removePrefix('anim-');
    document.body.classList.add(cfg.colorPalette || 'palette-01');
    document.body.classList.add(cfg.layoutDesign || 'design-01');
    document.body.classList.add(cfg.transitionStyle || 'trans-01');
    document.body.classList.add(cfg.animationStyle || 'anim-01');
    root.style.setProperty('--radius', `${cfg.cardRadius}px`);
    root.style.setProperty('--card-radius', `${cfg.cardRadius}px`);
    root.style.setProperty('--logo-radius', `${cfg.logoRadius}px`);
    root.style.setProperty('--marquee-speed', `${cfg.marqueeSpeed}s`);
    document.body.style.fontSize = `${cfg.typeScale}rem`;
    document.body.classList.toggle('effect-flat', cfg.cardEffect === 'flat');
    document.body.classList.toggle('no-glass', !cfg.glassNav);
    document.body.classList.toggle('hide-wa', !cfg.showWhatsAppFloat);

    document.querySelectorAll('.brand-lockup').forEach((lockup) => {
      const svg = lockup.querySelector('.brand-logo-svg');
      let customImg = lockup.querySelector('.custom-logo-img');
      if (cfg.customLogoDataUrl) {
        if (svg) svg.style.display = 'none';
        if (!customImg) { customImg = document.createElement('img'); customImg.className = 'custom-logo-img'; lockup.prepend(customImg); }
        customImg.src = cfg.customLogoDataUrl;
        customImg.className = `custom-logo-img shape-${cfg.logoShape}`;
        customImg.style.display = 'block';
      } else {
        if (customImg) customImg.style.display = 'none';
        if (svg) { svg.style.display = ''; svg.className = `brand-logo-svg shape-${cfg.logoShape}`; }
      }
    });
    const previewLogo = document.getElementById('previewLogoShape');
    if (previewLogo) {
      previewLogo.className = `preview-logo-demo shape-${cfg.logoShape}`;
      if (cfg.customLogoDataUrl) {
        previewLogo.style.backgroundImage = `url('${cfg.customLogoDataUrl}')`;
        previewLogo.style.backgroundSize = 'cover';
        previewLogo.style.backgroundPosition = 'center';
      } else {
        previewLogo.style.backgroundImage = '';
      }
    }
    syncPreviewFrameAppearance();
  }

  function renderUpdatesInto(container, limit) {
    if (!container) return;
    const sorted = [...(liveState.cms.updates || [])].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
    const items = typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
    container.innerHTML = '';
    items.forEach((u) => {
      const card = document.createElement('article');
      card.className = 'update-card' + (u.pinned ? ' pinned' : '');
      const imgSrc = u.photo || SITE_PHOTO_1;
      card.innerHTML = `<img src="${imgSrc}" alt="${u.title}" /><div class="update-body"><div class="update-meta"><span>${u.pinned ? '📌 PINNED • ' : ''}${u.category || 'Update'}</span><span>${u.date || ''}</span></div><h3>${u.title}</h3><p style="color:var(--muted);">${u.summary || ''}</p></div>`;
      container.appendChild(card);
    });
  }

  function hydrateSite() {
    const c = liveState.cms;
    const map = {
      marquee: c.marqueeText, heroBadge: c.heroBadge, heroHeadline: c.heroHeadline, heroSubtitle: c.heroSubtitle,
      founderName: c.founderName, founderRole: c.founderRole, aboutStory: c.aboutStory,
      wiseQuote: c.wiseQuote, wiseCite: c.wiseCite, address: c.address, phone: c.phone, email: c.email
    };
    Object.entries(map).forEach(([k, v]) => document.querySelectorAll(`[data-cms="${k}"]`).forEach((el) => { el.textContent = v; }));

    document.querySelectorAll('#founderPhotoImg').forEach((img) => {
      img.src = c.founderPhoto || FOUNDER_PHOTO;
      img.style.display = 'block';
    });

    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroSources = [HERO_PHOTO_1, SITE_PHOTO_2, SITE_PHOTO_3];
    heroSlides.forEach((slide, i) => {
      slide.style.backgroundImage = `url('${heroSources[i % heroSources.length]}')`;
    });

    renderUpdatesInto(document.getElementById('homeUpdatesGrid'), 3);
    renderUpdatesInto(document.getElementById('allUpdatesGrid'));

    const jobsGrid = document.getElementById('cmsJobsGrid');
    if (jobsGrid) {
      jobsGrid.innerHTML = '';
      (c.jobs || []).forEach((job, idx) => {
        const fallback = [SITE_PHOTO_1, SITE_PHOTO_2, SITE_PHOTO_3][idx % 3];
        const el = document.createElement('article');
        el.className = 'site-card';
        el.innerHTML = `<img src="${job.photo || fallback}" alt="${job.title}" /><div class="site-card-body"><span class="hero-badge" style="background:var(--blue);align-self:flex-start;">${job.category || 'Site Work'}</span><h3>${job.title}</h3><p style="color:var(--muted);"><strong>Site:</strong> ${job.site || ''}</p><p style="color:var(--muted);">${job.description || ''}</p></div>`;
        jobsGrid.appendChild(el);
      });
    }

    const ownersGrid = document.getElementById('cmsOwnersGrid');
    if (ownersGrid) {
      ownersGrid.innerHTML = '';
      (c.owners || []).forEach((o) => {
        const card = document.createElement('div');
        card.className = 'owner-card';
        card.innerHTML = `<img src="${o.photo || FOUNDER_PHOTO}" alt="${o.name}" /><div><strong style="color:var(--blue);display:block;">${o.name}</strong><span style="font-size:0.85rem;color:var(--green);font-weight:700;">${o.role}</span><p style="font-size:0.88rem;color:var(--muted);">${o.bio || ''}</p></div>`;
        ownersGrid.appendChild(card);
      });
    }
  }

  function renderMediaTable() {
    const tbody = document.getElementById('mediaHistoryBody');
    if (!tbody) return;
    const items = liveState.mediaHistory || [];
    tbody.innerHTML = items.length ? '' : '<tr><td colspan="6" style="color:var(--muted);">No uploaded files yet.</td></tr>';
    items.forEach((item) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td><img class="media-thumb" src="${item.url}" alt="${item.name}" /></td><td><strong>${item.name}</strong></td><td><code>${item.path || `uploads/${item.name}`}</code></td><td>${item.sizeKB || 0} KB</td><td>${(item.uploadedAt || '').slice(0, 19).replace('T', ' ')}</td><td><button type="button" class="btn btn-red" data-del-media="${item.id}">Delete</button></td>`;
      tr.querySelector('[data-del-media]')?.addEventListener('click', async () => {
        if (!confirm(`Delete ${item.name} from history?`)) return;
        try {
          if (window.__halaalCloud?.deleteMediaRecord) {
            await window.__halaalCloud.deleteMediaRecord(item.id);
          }
          liveState.mediaHistory = (liveState.mediaHistory || []).filter((m) => m.id !== item.id);
          renderMediaTable();
        } catch (err) {
          alert(`Delete failed: ${err.message}`);
        }
      });
      tbody.appendChild(tr);
    });
  }

  function applyLivePayload(payload, rebroadcast = false) {
    if (!payload) return;
    if (payload.cms) {
      liveState.cms = {
        ...structuredClone(DEFAULT_CMS),
        ...payload.cms,
        updates: Array.isArray(payload.cms.updates) && payload.cms.updates.length ? payload.cms.updates : DEFAULT_CMS.updates,
        owners: Array.isArray(payload.cms.owners) && payload.cms.owners.length ? payload.cms.owners : DEFAULT_CMS.owners,
        jobs: Array.isArray(payload.cms.jobs) && payload.cms.jobs.length ? payload.cms.jobs : DEFAULT_CMS.jobs
      };
    }
    if (payload.appearance) liveState.appearance = { ...DEFAULT_APPEARANCE, ...payload.appearance };
    if (Array.isArray(payload.mediaHistory)) liveState.mediaHistory = payload.mediaHistory;
    if (payload.adminHash) liveState.adminHash = payload.adminHash;
    applyAppearance(liveState.appearance);
    hydrateSite();
    renderMediaTable();
    if (typeof window.__syncAdminForms === 'function') window.__syncAdminForms();
    if (rebroadcast && tabChannel) tabChannel.postMessage(liveState);
  }
  tabChannel?.addEventListener('message', (e) => applyLivePayload(e.data, false));

  function applyTheme(theme) {
    const dark = theme === 'dark';
    document.body.classList.toggle('dark-theme', dark);
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    const lbl = document.getElementById('themeStatusLabel');
    if (lbl) lbl.textContent = dark ? 'Dark Theme' : 'Light Theme';
    syncPreviewFrameAppearance();
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  applyAppearance(liveState.appearance);
  hydrateSite();

  window.addEventListener('DOMContentLoaded', async () => {
    try {
      const mod = await import('./firebase-sync.js');
      window.__halaalCloud = mod;
      const initial = await mod.fetchOnlineConfigOnce();
      if (initial) applyLivePayload(initial, false);
      mod.subscribeOnlineConfig((remote) => applyLivePayload(remote, true));
      mod.subscribeMediaLibrary((list) => { liveState.mediaHistory = list; renderMediaTable(); });
    } catch (err) {
      console.error('Firebase connection failed:', err);
    }
  });

  function compressImageToDataUrl(file, maxDim = 640, quality = 0.65) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image format.'));
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function uploadToUploadsFolder(file) {
    const safeName = (file.name || 'image.jpg').replace(/[^a-zA-Z0-9._-]/g, '_');
    const filename = `${Date.now()}-${safeName}`;
    const dataUrl = await compressImageToDataUrl(file, 640, 0.65);

    const entry = {
      id: `img-${Date.now()}`,
      name: filename,
      path: `uploads/${filename}`,
      url: dataUrl,
      folder: 'uploads',
      sizeKB: Math.round((dataUrl.length * 0.75) / 1024),
      uploadedAt: new Date().toISOString()
    };

    if (window.__halaalCloud?.recordUploadedMedia) {
      try {
        await window.__halaalCloud.recordUploadedMedia(entry);
      } catch (dbErr) {
        console.warn('RTDB media record skipped:', dbErr);
      }
    }

    liveState.mediaHistory = [entry, ...(liveState.mediaHistory || [])];
    renderMediaTable();
    return entry;
  }

  async function withButtonBusy(button, busyText, fn) {
    const prevText = button?.textContent;
    if (button) {
      button.disabled = true;
      button.textContent = busyText;
    }
    try {
      return await fn();
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = prevText;
      }
    }
  }

  const dotsBtn = document.getElementById('dotsBtn');
  const dotsDropdown = document.getElementById('dotsDropdown');
  const modal = document.getElementById('supportChooserModal');
  dotsBtn?.addEventListener('click', (e) => { e.stopPropagation(); dotsDropdown?.classList.toggle('open'); });
  document.addEventListener('click', () => dotsDropdown?.classList.remove('open'));
  document.getElementById('openSupportChooser')?.addEventListener('click', () => { dotsDropdown?.classList.remove('open'); modal?.classList.add('open'); });
  document.getElementById('closeSupportChooser')?.addEventListener('click', () => modal?.classList.remove('open'));
  document.getElementById('toggleThemeMenuBtn')?.addEventListener('click', () => applyTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark'));
  document.getElementById('setLightTheme')?.addEventListener('click', () => applyTheme('light'));
  document.getElementById('setDarkTheme')?.addEventListener('click', () => applyTheme('dark'));

  const gate = document.getElementById('adminLoginGate');
  const shell = document.getElementById('adminDashboardShell');
  if (gate && shell) {
    const authed = sessionStorage.getItem(SESSION_KEY) === '1';
    gate.style.display = authed ? 'none' : 'block';
    shell.style.display = authed ? 'block' : 'none';

    const previewFrame = document.getElementById('sitePreviewFrame');
    const previewFrameWrap = document.getElementById('sitePreviewFrameWrap');
    const previewPcBtn = document.getElementById('previewPcBtn');
    const previewPhoneBtn = document.getElementById('previewPhoneBtn');
    const refreshSitePreviewBtn = document.getElementById('refreshSitePreviewBtn');

    previewPcBtn?.addEventListener('click', () => {
      previewFrameWrap?.classList.remove('is-phone');
      previewPcBtn.classList.add('active');
      previewPhoneBtn?.classList.remove('active');
    });
    previewPhoneBtn?.addEventListener('click', () => {
      previewFrameWrap?.classList.add('is-phone');
      previewPhoneBtn.classList.add('active');
      previewPcBtn?.classList.remove('active');
    });
    refreshSitePreviewBtn?.addEventListener('click', () => {
      if (previewFrame) previewFrame.src = `index.html?preview=${Date.now()}`;
    });
    previewFrame?.addEventListener('load', syncPreviewFrameAppearance);

    function ensureLogoSettingsControls() {
      const logoSelect = document.getElementById('appLogoShape');
      const host =
        document.getElementById('logoSettingsControls') ||
        document.getElementById('appLogoShape')?.closest('.form-group, .control-group, .settings-row, div') ||
        document.getElementById('previewLogoShape')?.parentElement;
      if (!host || document.getElementById('changeLogoBtn')) return;

      const wrap = document.createElement('div');
      wrap.id = 'changeLogoControlsWrap';
      wrap.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;margin-top:0.5rem;';

      const changeBtn = document.createElement('button');
      changeBtn.type = 'button';
      changeBtn.id = 'changeLogoBtn';
      changeBtn.className = 'btn btn-blue';
      changeBtn.textContent = 'Change Logo';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.id = 'resetLogoBtn';
      resetBtn.className = 'btn';
      resetBtn.textContent = 'Reset Logo';

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.id = 'customLogoFileInput';
      fileInput.accept = 'image/*';
      fileInput.style.display = 'none';

      changeBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        try {
          const uploaded = await withButtonBusy(changeBtn, 'Uploading...', () => uploadToUploadsFolder(file));
          liveState.appearance.customLogoDataUrl = uploaded.url;
          applyAppearance(liveState.appearance);
          fileInput.value = '';
          alert('Logo updated. Click Save & Sync Changes to publish.');
        } catch (err) {
          alert(`Could not change logo: ${err.message}`);
        }
      });

      resetBtn.addEventListener('click', () => {
        liveState.appearance.customLogoDataUrl = '';
        applyAppearance(liveState.appearance);
        alert('Logo reset to default. Click Save & Sync Changes to publish.');
      });

      wrap.append(changeBtn, resetBtn, fileInput);
      if (logoSelect && logoSelect.parentElement === host) {
        logoSelect.insertAdjacentElement('afterend', wrap);
      } else {
        host.appendChild(wrap);
      }
    }

    function buildCatalog(id, items, key, isColor) {
      const box = document.getElementById(id);
      if (!box) return;
      box.innerHTML = '';
      const cur = liveState.appearance[key];
      items.forEach(([value, label, hex]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'catalog-chip' + (cur === value ? ' active' : '');
        b.innerHTML = isColor ? `<span class="palette-dot" style="background:${hex};"></span>${label}` : label;
        b.addEventListener('click', () => { liveState.appearance[key] = value; applyAppearance(liveState.appearance); buildCatalog(id, items, key, isColor); });
        box.appendChild(b);
      });
    }

    function escapeAttr(val) {
      return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function renderAdminLists() {
      const uBox = document.getElementById('adminUpdatesList');
      if (uBox) {
        uBox.innerHTML = '';
        (liveState.cms.updates || []).forEach((u, i) => {
          const row = document.createElement('div');
          row.className = 'job-list-item';
          row.innerHTML = `<div><strong>${u.pinned ? '📌 ' : ''}${u.title}</strong><div style="color:var(--muted);">${u.category} • ${u.date}</div></div><div style="display:flex;gap:0.5rem;"><button type="button" class="btn btn-blue" data-pin="${i}">${u.pinned ? 'Unpin' : 'Pin'}</button><button type="button" class="btn btn-red" data-del-upd="${i}">Remove</button></div>`;
          row.querySelector('[data-pin]')?.addEventListener('click', () => { liveState.cms.updates[i].pinned = !liveState.cms.updates[i].pinned; hydrateSite(); renderAdminLists(); });
          row.querySelector('[data-del-upd]')?.addEventListener('click', () => { liveState.cms.updates.splice(i, 1); hydrateSite(); renderAdminLists(); });
          uBox.appendChild(row);
        });
      }
      const oBox = document.getElementById('adminOwnersList');
      if (oBox) {
        oBox.innerHTML = '';
        (liveState.cms.owners || []).forEach((o, i) => {
          const row = document.createElement('div');
          row.className = 'job-list-item';
          const isEditing = editingOwnerIndex === i;
          row.innerHTML = `
            <div style="flex:1;">
              <strong>${o.name}</strong>
              <div style="color:var(--muted);">${o.role}</div>
              ${isEditing ? `
                <div class="owner-edit-box" style="margin-top:0.75rem;display:grid;gap:0.5rem;padding:0.75rem;border:1px solid var(--border,#334155);border-radius:12px;">
                  <input type="text" class="form-control" data-edit-owner-name value="${escapeAttr(o.name)}" placeholder="Owner name" required />
                  <input type="text" class="form-control" data-edit-owner-role value="${escapeAttr(o.role)}" placeholder="Role / title" required />
                  <textarea class="form-control" rows="2" data-edit-owner-bio placeholder="Short bio">${escapeAttr(o.bio || '')}</textarea>
                  <input type="file" class="form-control" accept="image/*" data-edit-owner-photo />
                  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <button type="button" class="btn btn-blue" data-save-owner="${i}">Save Profile</button>
                    <button type="button" class="btn" data-cancel-owner="${i}">Cancel</button>
                  </div>
                </div>
              ` : ''}
            </div>
            <div style="display:flex;gap:0.5rem;align-items:flex-start;">
              <button type="button" class="btn btn-blue" data-edit-owner="${i}">${isEditing ? 'Editing' : 'Edit Profile'}</button>
              <button type="button" class="btn btn-red" data-del-owner="${i}">Remove</button>
            </div>
          `;
          row.querySelector('[data-edit-owner]')?.addEventListener('click', () => {
            editingOwnerIndex = editingOwnerIndex === i ? null : i;
            renderAdminLists();
          });
          row.querySelector('[data-cancel-owner]')?.addEventListener('click', () => {
            editingOwnerIndex = null;
            renderAdminLists();
          });
          row.querySelector('[data-save-owner]')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            const name = row.querySelector('[data-edit-owner-name]')?.value.trim() || o.name;
            const role = row.querySelector('[data-edit-owner-role]')?.value.trim() || o.role;
            const bio = row.querySelector('[data-edit-owner-bio]')?.value.trim() || '';
            const file = row.querySelector('[data-edit-owner-photo]')?.files?.[0];
            try {
              const photo = await withButtonBusy(btn, 'Saving...', async () => (file ? (await uploadToUploadsFolder(file)).url : (o.photo || FOUNDER_PHOTO)));
              liveState.cms.owners[i] = { ...o, name, role, bio, photo };
              editingOwnerIndex = null;
              hydrateSite();
              renderAdminLists();
            } catch (err) {
              alert(`Could not update owner profile: ${err.message}`);
            }
          });
          row.querySelector('[data-del-owner]')?.addEventListener('click', () => {
            if (liveState.cms.owners.length <= 1) return alert('Keep at least one owner.');
            if (editingOwnerIndex === i) editingOwnerIndex = null;
            else if (editingOwnerIndex !== null && editingOwnerIndex > i) editingOwnerIndex -= 1;
            liveState.cms.owners.splice(i, 1);
            hydrateSite();
            renderAdminLists();
          });
          oBox.appendChild(row);
        });
      }
      const jBox = document.getElementById('adminJobsList');
      if (jBox) {
        jBox.innerHTML = '';
        (liveState.cms.jobs || []).forEach((j, i) => {
          const row = document.createElement('div');
          row.className = 'job-list-item';
          row.innerHTML = `<div><strong>${j.title}</strong><div style="color:var(--muted);">${j.site} • ${j.category}</div></div><button type="button" class="btn btn-red" data-del-job="${i}">Remove</button>`;
          row.querySelector('[data-del-job]')?.addEventListener('click', () => { liveState.cms.jobs.splice(i, 1); hydrateSite(); renderAdminLists(); });
          jBox.appendChild(row);
        });
      }
    }

    window.__syncAdminForms = () => {
      ensureLogoSettingsControls();
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
      const chk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };
      const c = liveState.cms, a = liveState.appearance;
      ['Marquee','HeroBadge','HeroHeadline','HeroSubtitle','FounderName','FounderRole','AboutStory','WiseQuote','WiseCite','Phone','Email','Address'].forEach((k) => set('cms' + k, c[k[0].toLowerCase() + k.slice(1)]));
      set('appLogoShape', a.logoShape); set('appLogoRadius', a.logoRadius); set('appCardRadius', a.cardRadius);
      set('appTypeScale', a.typeScale); set('appMarqueeSpeed', a.marqueeSpeed); set('appCardEffect', a.cardEffect);
      chk('appGlassNav', a.glassNav); chk('appShowWa', a.showWhatsAppFloat);
      buildCatalog('adminColorCatalog', COLOR_CATALOG, 'colorPalette', true);
      buildCatalog('adminDesignCatalog', DESIGN_CATALOG, 'layoutDesign', false);
      buildCatalog('adminTransitionCatalog', TRANSITION_CATALOG, 'transitionStyle', false);
      buildCatalog('adminAnimationCatalog', ANIMATION_CATALOG, 'animationStyle', false);
      renderAdminLists(); renderMediaTable(); syncPreviewFrameAppearance();
    };
    if (authed) window.__syncAdminForms();

    document.getElementById('adminLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = await sha256(document.getElementById('adminPinInput').value.trim());
      const expected = liveState.adminHash || (await sha256(DEFAULT_PIN));
      if (entered === expected) { sessionStorage.setItem(SESSION_KEY, '1'); gate.style.display = 'none'; shell.style.display = 'block'; window.__syncAdminForms(); }
      else alert('Incorrect password. Default is 240600.');
    });
    document.getElementById('logoutAdminBtn')?.addEventListener('click', () => { sessionStorage.removeItem(SESSION_KEY); location.reload(); });

    document.querySelectorAll('.admin-tab').forEach((btn) => btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active'); document.getElementById(btn.dataset.target)?.classList.add('active');
    }));

    document.getElementById('mediaUploadForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = document.getElementById('mediaFileInput')?.files?.[0];
      if (!f) return;
      const btn = e.submitter || e.querySelector('button[type="submit"]');
      try {
        const up = await withButtonBusy(btn, 'Compressing...', () => uploadToUploadsFolder(f));
        e.target.reset();
        alert(`Saved ${up.name} to history.`);
      } catch (err) {
        alert(`Upload failed: ${err.message}`);
      }
    });

    document.getElementById('addUpdateForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.submitter || e.querySelector('button[type="submit"]');
      const title = document.getElementById('updateTitle').value.trim();
      const category = document.getElementById('updateCategory').value;
      const summary = document.getElementById('updateSummary').value.trim();
      const pinned = document.getElementById('updatePinned').checked;
      const file = document.getElementById('updatePhotoFile')?.files?.[0];
      try {
        const photo = await withButtonBusy(btn, 'Processing...', async () => (file ? (await uploadToUploadsFolder(file)).url : SITE_PHOTO_1));
        liveState.cms.updates.unshift({ id: 'upd-' + Date.now(), title, category, summary, pinned, photo, date: new Date().toLocaleDateString('en-UG', { month: 'short', day: 'numeric', year: 'numeric' }) });
        hydrateSite(); renderAdminLists(); e.target.reset();
      } catch (err) {
        alert(`Could not add update with image: ${err.message}`);
      }
    });

    document.getElementById('addOwnerForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.submitter || e.querySelector('button[type="submit"]');
      const name = document.getElementById('ownerName').value.trim();
      const role = document.getElementById('ownerRole').value.trim();
      const bio = document.getElementById('ownerBio').value.trim();
      const file = document.getElementById('ownerPhotoFile')?.files?.[0];
      try {
        const photo = await withButtonBusy(btn, 'Processing...', async () => (file ? (await uploadToUploadsFolder(file)).url : FOUNDER_PHOTO));
        liveState.cms.owners.push({ id: 'owner-' + Date.now(), name, role, bio, photo });
        hydrateSite(); renderAdminLists(); e.target.reset();
      } catch (err) {
        alert(`Could not add owner with image: ${err.message}`);
      }
    });

    document.getElementById('addJobForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.submitter || e.querySelector('button[type="submit"]');
      const title = document.getElementById('jobTitle').value.trim();
      const site = document.getElementById('jobSite').value.trim();
      const category = document.getElementById('jobCategory').value;
      const description = document.getElementById('jobDesc').value.trim();
      const file = document.getElementById('jobPhotoFile')?.files?.[0];
      try {
        const photo = await withButtonBusy(btn, 'Processing...', async () => (file ? (await uploadToUploadsFolder(file)).url : (document.getElementById('jobPhotoPath').value.trim() || SITE_PHOTO_2)));
        liveState.cms.jobs.unshift({ id: 'job-' + Date.now(), title, site, category, description, photo });
        hydrateSite(); renderAdminLists(); e.target.reset();
      } catch (err) {
        alert(`Could not add job site with image: ${err.message}`);
      }
    });

    document.getElementById('saveAllOnlineBtn')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      if (!window.__halaalCloud) return alert('Firebase not connected.');
      try {
        await withButtonBusy(btn, 'Saving...', async () => {
          const val = (id, fb) => document.getElementById(id)?.value ?? fb;
          liveState.cms.marqueeText = val('cmsMarquee', liveState.cms.marqueeText).trim();
          liveState.cms.heroBadge = val('cmsHeroBadge', liveState.cms.heroBadge).trim();
          liveState.cms.heroHeadline = val('cmsHeroHeadline', liveState.cms.heroHeadline).trim();
          liveState.cms.heroSubtitle = val('cmsHeroSubtitle', liveState.cms.heroSubtitle).trim();
          liveState.cms.founderName = val('cmsFounderName', liveState.cms.founderName).trim();
          liveState.cms.founderRole = val('cmsFounderRole', liveState.cms.founderRole).trim();
          liveState.cms.aboutStory = val('cmsAboutStory', liveState.cms.aboutStory).trim();
          liveState.cms.wiseQuote = val('cmsWiseQuote', liveState.cms.wiseQuote).trim();
          liveState.cms.wiseCite = val('cmsWiseCite', liveState.cms.wiseCite).trim();
          liveState.cms.phone = val('cmsPhone', liveState.cms.phone).trim();
          liveState.cms.email = val('cmsEmail', liveState.cms.email).trim();
          liveState.cms.address = val('cmsAddress', liveState.cms.address).trim();
          if (!liveState.adminHash) liveState.adminHash = await sha256(DEFAULT_PIN);
          await window.__halaalCloud.saveOnlineConfig(liveState);
          tabChannel?.postMessage(liveState);
          if (previewFrame) previewFrame.src = `index.html?preview=${Date.now()}`;
          document.getElementById('cloudSyncStatus').textContent = 'Saved & synced to Firebase Realtime Database.';
          alert('Saved & synced online.');
        });
      } catch (err) {
        alert(`Save failed: ${err.message}`);
      }
    });

    document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.submitter || e.querySelector('button[type="submit"]');
      const cur = await sha256(document.getElementById('currentAdminPin').value.trim());
      const expected = liveState.adminHash || (await sha256(DEFAULT_PIN));
      const next = document.getElementById('newAdminPin').value.trim();
      const conf = document.getElementById('confirmAdminPin').value.trim();
      if (cur !== expected) return alert('Current password is wrong.');
      if (next.length < 4 || next !== conf) return alert('New password must match (4+ chars).');
      try {
        await withButtonBusy(btn, 'Updating...', async () => {
          liveState.adminHash = await sha256(next);
          await window.__halaalCloud.saveOnlineConfig(liveState);
          e.target.reset();
          alert('Password updated and synced.');
        });
      } catch (err) {
        alert(`Password update failed: ${err.message}`);
      }
    });
  }

  document.getElementById('supportForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const body = [`Name: ${document.getElementById('name').value}`, `Phone: ${document.getElementById('phone').value}`, `Service: ${document.getElementById('service').value}`, `Message: ${document.getElementById('message').value}`].join('\n');
    if (document.getElementById('channel').value === 'email') window.location.href = `mailto:${liveState.cms.email || EMAIL}?subject=${encodeURIComponent('Support Inquiry')}&body=${encodeURIComponent(body)}`;
    else window.open(`${WA_BASE}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
  });
})();
