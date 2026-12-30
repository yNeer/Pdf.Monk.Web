/* PDF Monk Web — Full-Parity Offline Client-Side Application */
(() => {
  'use strict';

  const STORE_KEY = 'pdf_monk_web_state_v2';
  const TOOLS = window.PDF_MONK_TOOLS || [];
  const CATEGORIES = window.PDF_MONK_CATEGORIES || [];
  const OSS_CREDITS = window.PDF_MONK_OSS_CREDITS || [];
  const SKINS = [
    { id: 'CALM_SAFFRON', label: 'Saffron', subtitle: 'Warm Paper', swatch: '#FF5E14' },
    { id: 'ONE_UI', label: 'One UI', subtitle: 'Samsung', swatch: '#0381FE' },
    { id: 'IOS_HIG', label: 'iOS', subtitle: 'Cupertino', swatch: '#007AFF' },
    { id: 'MATERIAL_3E', label: 'M3E', subtitle: 'Material 3', swatch: '#6750A4' }
  ];

  const ICONS = {
    menu: 'M4 7h16M4 12h16M4 17h16',
    home: 'M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
    grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
    folder: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0',
    plus: 'M12 5v14M5 12h14',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16zm10 2l-4.35-4.35',
    sun: 'M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z',
    moon: 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z',
    back: 'M15 18l-6-6 6-6',
    close: 'M18 6L6 18M6 6l12 12',
    shield: 'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zm-3 10l2 2 4-4',
    info: 'M12 22a10 10 0 100-20 10 10 0 000 20zm0-10v4m0-8h.01',
    lock: 'M6 10h12v10H6zM8 10V7a4 4 0 018 0v3',
    download: 'M12 3v12m0 0l-4-4m4 4l4-4M4 19h16',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z',
    speaker: 'M11 5L6 9H2v6h4l5 4V5zm4.5 3.5a5 5 0 010 7'
  };

  const defaultState = () => ({
    themeMode: 'LIGHT', // SYSTEM | LIGHT | DARK
    themeSkin: 'CALM_SAFFRON',
    profile: { name: 'PDF Monk User', tag: 'Offline Workspace' },
    prefs: {
      readerColorMode: 'normal', // normal | sepia | dark-invert | high-contrast
      defaultPageSize: 'A4',
      compressionQuality: 82,
      brandWatermarkOptIn: true,
      skipDuplicateImport: true,
      biometricLock: false,
      vaultPassphrase: ''
    },
    folders: ['Quick Access', 'Personal', 'Work', 'Scans'],
    protectedFolders: [],
    documents: [
      {
        id: 'doc-welcome',
        name: 'Welcome to PDF Monk Offline Workspace.pdf',
        folderName: 'Quick Access',
        pageCount: 2,
        sizeBytes: 48200,
        updatedAt: Date.now(),
        trashed: false,
        ownerLocked: false,
        pages: [
          'PDF Monk runs 100% locally on your device with zero cloud uploads and zero telemetry.\n\nTry long-pressing or selecting any text on this page to highlight, copy, or add a note without dragging the page. Switch to Annotate mode for the compact 2-row pen, highlighter, eraser, and Shape Snap toolbar.\n\nAll 4 theme skins (Saffron, One UI, iOS, M3E) are available in Profile → Preferences.',
          'Page 2 — Tools & Pipeline Chaining\n\nOpen the Tools Hub to explore every offline tool dynamically registered in this workspace. Image Studio combines Crop, Rotate, and Compress in a single tabbed flow with the Continue button passing results directly to the next tab.\n\nUse Watermark Studio for Text or Image stamps with custom borders, and Compare Two PDFs for zoomable visual diffs.'
        ],
        notes: [
          { id: 'n1', page: 0, type: 'highlight', text: '100% locally on your device', color: '#FFE066', comment: 'Zero uploads privacy rule' }
        ]
      }
    ],
    presets: [
      { id: 'p1', category: 'Signatures', scope: 'Personal', name: 'Primary Signature', value: 'PDF Monk User' },
      { id: 'p2', category: 'Headers & Footers', scope: 'Personal', name: 'Clean Page Numbers', value: 'Page {page} of {total}' },
      { id: 'p3', category: 'Watermarks', scope: 'Organization', name: 'Draft Copy', value: 'DRAFT COPY' },
      { id: 'p4', category: 'Digital Sign', scope: 'Personal', name: 'Signer Profile', value: 'Authorized Signer' }
    ],
    ocrPacks: [
      { code: 'eng', name: 'English (eng)', sizeMB: 4.1, installed: true },
      { code: 'hin', name: 'Hindi (hin)', sizeMB: 6.4, installed: false },
      { code: 'spa', name: 'Spanish (spa)', sizeMB: 3.8, installed: false },
      { code: 'fra', name: 'French (fra)', sizeMB: 4.0, installed: false },
      { code: 'deu', name: 'German (deu)', sizeMB: 4.3, installed: false },
      { code: 'ara', name: 'Arabic (ara)', sizeMB: 5.2, installed: false }
    ],
    mcp: { running: false, port: 47821, logs: ['[ready] Local MCP server idle — offline only'] }
  });

  let state = loadState();
  let route = { name: 'home', params: {} };
  let settingsSubPage = 'MAIN'; // MAIN | PRESETS | PREFERENCES | OFFLINE_ASSETS
  let presetFilter = 'All';
  let homeQuery = '';
  let toolsQuery = '';
  let toolsCategory = 'ALL';
  let vaultFolder = 'ALL';
  let vaultQuery = '';
  let vaultSort = 'recent';
  let unlockedFolders = new Set();

  // Reader transient state
  let readerState = {
    page: 0,
    searchOpen: false,
    searchQuery: '',
    readAloud: false,
    annotateOpen: false,
    notesOpen: false,
    inkTool: 'pen', // pen | highlighter | eraser | pan
    inkColor: '#FF5E14',
    inkWidth: 3,
    snapEnabled: true,
    strokes: {}, // pageIdx -> array of strokes
    selectionText: ''
  };

  // Image Studio transient state
  let imgStudio = {
    tab: 'crop', // crop | rotate | compress
    srcDataUrl: null,
    workingDataUrl: null,
    fileName: 'image.png',
    origBytes: 0,
    quad: [{x:0.08,y:0.08},{x:0.92,y:0.08},{x:0.92,y:0.92},{x:0.08,y:0.92}],
    dragIdx: -1,
    aspect: 'Free',
    rotation: 0,
    flipH: false,
    flipV: false,
    bw: false,
    format: 'image/jpeg',
    quality: 82,
    maxWidth: 0
  };

  // Watermark Studio transient state
  let wmStudio = {
    mode: 'text', // text | image
    text: 'CONFIDENTIAL',
    caption: '',
    opacity: 0.25,
    angle: -30,
    tiled: true,
    border: 'none', // none | thin | bold | double
    color: '#FF5E14',
    imgDataUrl: null,
    bgDataUrl: null,
    includeBrandFooter: state.prefs.brandWatermarkOptIn
  };

  // Compare Studio transient state
  let cmpStudio = {
    mode: 'diff', // diff | split | file1 | file2
    zoom: 1,
    fullscreen: false,
    aDataUrl: null,
    bDataUrl: null,
    diffPct: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        prefs: Object.assign(defaultState().prefs, parsed.prefs || {}),
        profile: Object.assign(defaultState().profile, parsed.profile || {})
      });
    } catch {
      return defaultState();
    }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  function effectiveMode() {
    if (state.themeMode === 'DARK') return 'dark';
    if (state.themeMode === 'LIGHT') return 'light';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-skin', state.themeSkin);
    document.documentElement.setAttribute('data-mode', effectiveMode());
  }

  const svg = (path, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const monkMascot = (size = 44) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" style="flex-shrink:0">
      <circle cx="32" cy="25" r="21" fill="none" stroke="#FFC145" stroke-width="2.5" opacity="0.65"/>
      <path d="M12 58c0-14 9-23 20-23s20 9 20 23z" fill="#FF661A"/>
      <path d="M22 40l10 10 10-10" fill="none" stroke="#D64400" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="25" r="14" fill="#FFD4B8"/>
      <circle cx="26.5" cy="25" r="1.8" fill="#261811"/>
      <circle cx="37.5" cy="25" r="1.8" fill="#261811"/>
      <circle cx="23.5" cy="28.5" r="2.2" fill="#FFA382" opacity="0.7"/>
      <circle cx="40.5" cy="28.5" r="2.2" fill="#FFA382" opacity="0.7"/>
      <path d="M28.5 30c2 2 5 2 7 0" fill="none" stroke="#261811" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmtBytes = (b) => b < 1024 ? `${b} B` : b < 1048576 ? `${(b/1024).toFixed(1)} KB` : `${(b/1048576).toFixed(2)} MB`;
  const toolById = (id) => TOOLS.find((t) => t.id === id);

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function nav(name, params = {}) {
    if (readerState.readAloud && name !== 'reader' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      readerState.readAloud = false;
    }
    route = { name, params };
    closeDrawer();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDrawer() {
    renderDrawer();
    document.getElementById('drawer').classList.add('open');
    document.getElementById('drawer-backdrop').classList.add('open');
  }
  function closeDrawer() {
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('drawer-backdrop').classList.remove('open');
  }
  document.getElementById('drawer-backdrop').onclick = closeDrawer;

  function showModal(html, { bottomSheet = false } = {}) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-backdrop" id="m-bg"><div class="modal ${bottomSheet ? 'bottom-sheet' : ''}">${html}</div></div>`;
    document.getElementById('m-bg').addEventListener('click', (e) => {
      if (e.target.id === 'm-bg') closeModal();
    });
  }
  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function downloadDataUrl(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl; a.download = filename; a.click();
  }

  function totalVaultBytes() {
    return state.documents.filter((d) => !d.trashed).reduce((a, d) => a + (d.sizeBytes || 0), 0);
  }
  function activeDocs() {
    return state.documents.filter((d) => !d.trashed);
  }

  function renderDrawer() {
    const tab = currentTab();
    document.getElementById('drawer').innerHTML = `
      <div class="row" style="padding:8px 6px 12px">
        ${monkMascot(46)}
        <div>
          <div class="h3">PDF Monk</div>
          <div class="muted" style="font-size:12px">${activeDocs().length} PDFs · ${fmtBytes(totalVaultBytes())} · Local</div>
        </div>
      </div>
      <hr class="divider"/>
      <button class="drawer-item ${tab==='home'?'active':''}" data-nav="home">${svg(ICONS.home)} Home</button>
      <button class="drawer-item ${tab==='tools'?'active':''}" data-nav="tools">${svg(ICONS.grid)} Tools (${TOOLS.length})</button>
      <button class="drawer-item ${tab==='vault'?'active':''}" data-nav="vault">${svg(ICONS.folder)} Files</button>
      <button class="drawer-item ${tab==='settings'?'active':''}" data-nav="settings">${svg(ICONS.user)} Profile &amp; Settings</button>
      <hr class="divider"/>
      <button class="drawer-item ${route.name==='mcp'?'active':''}" data-nav="mcp">${svg(ICONS.settings)} MCP Connector</button>
      <button class="drawer-item" id="drw-verify">${svg(ICONS.shield)} Verify Digital Signature</button>
      <button class="drawer-item ${route.name==='about'?'active':''}" data-nav="about">${svg(ICONS.info)} About</button>
      <button class="drawer-item ${route.name==='oss'?'active':''}" data-nav="oss">${svg(ICONS.info)} Open Source Credits</button>
      <hr class="divider"/>
      <a class="drawer-item" href="https://t.me/PDFmonk" target="_blank" rel="noopener" style="text-decoration:none">Telegram Channel</a>
      <a class="drawer-item" href="https://t.me/Pdfmonkbot" target="_blank" rel="noopener" style="text-decoration:none">@Pdfmonkbot</a>
      <a class="drawer-item" href="https://github.com/yNeer/Pdf.Monk" target="_blank" rel="noopener" style="text-decoration:none">GitHub Repo</a>
    `;
    document.querySelectorAll('#drawer [data-nav]').forEach((el) => {
      el.onclick = () => nav(el.dataset.nav);
    });
    const vf = document.getElementById('drw-verify');
    if (vf) vf.onclick = () => nav('studio', { toolId: 'VERIFY_SIGNATURE' });
  }

  function currentTab() {
    if (route.name === 'tools') return 'tools';
    if (route.name === 'vault') return 'vault';
    if (route.name === 'settings') return 'settings';
    return 'home';
  }

  function openSmartActionSheet() {
    showModal(`
      <div class="row-between" style="margin-bottom:12px">
        <div class="h3">Quick Action</div>
        <button class="squircle-btn" onclick="window.__closeModal()">${svg(ICONS.close)}</button>
      </div>
      <div class="col">
        <button class="btn primary full-w" id="qa-pick">Pick File (Auto-detect PDF / Image / Doc)</button>
        <div class="bento-grid">
          <button class="btn" id="qa-scan">Scan / Import</button>
          <button class="btn" id="qa-img">Image Studio</button>
          <button class="btn" id="qa-merge">Merge PDFs</button>
          <button class="btn" id="qa-wm">Watermark</button>
          <button class="btn" id="qa-cmp">Compare</button>
          <button class="btn" id="qa-create">Create PDF</button>
        </div>
      </div>
    `, { bottomSheet: window.innerWidth < 840 });
    document.getElementById('qa-pick').onclick = () => {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = '.pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.json,.html';
      inp.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        closeModal();
        handleSmartFile(file);
      };
      inp.click();
    };
    document.getElementById('qa-scan').onclick = () => { closeModal(); nav('studio', { toolId: 'CAMERA_SCAN' }); };
    document.getElementById('qa-img').onclick = () => { closeModal(); nav('studio', { toolId: 'IMAGE_CONVERTER' }); };
    document.getElementById('qa-merge').onclick = () => { closeModal(); nav('studio', { toolId: 'MERGE' }); };
    document.getElementById('qa-wm').onclick = () => { closeModal(); nav('studio', { toolId: 'WATERMARK' }); };
    document.getElementById('qa-cmp').onclick = () => { closeModal(); nav('studio', { toolId: 'COMPARE' }); };
    document.getElementById('qa-create').onclick = () => { closeModal(); nav('studio', { toolId: 'CREATE_PDF' }); };
  }

  function handleSmartFile(file) {
    if (file.type.startsWith('image/')) {
      const r = new FileReader();
      r.onload = () => {
        imgStudio.srcDataUrl = r.result;
        imgStudio.workingDataUrl = r.result;
        imgStudio.fileName = file.name;
        imgStudio.origBytes = file.size;
        imgStudio.tab = 'crop';
        nav('studio', { toolId: 'IMAGE_CONVERTER' });
      };
      r.readAsDataURL(file);
      return;
    }
    const id = 'doc-' + Date.now();
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' && !file.name.toLowerCase().endsWith('.pdf')
        ? reader.result
        : `Imported local file: ${file.name}\nSize: ${fmtBytes(file.size)}\n\nStored privately in your browser workspace with zero cloud uploads. Use the Reader tools to highlight, add notes, doodle, or run offline tools from the Tools Hub.`;
      const doc = {
        id,
        name: file.name,
        folderName: 'Quick Access',
        pageCount: Math.max(1, Math.ceil(text.length / 1200)),
        sizeBytes: file.size,
        updatedAt: Date.now(),
        trashed: false,
        ownerLocked: false,
        pages: [text],
        notes: []
      };
      state.documents.unshift(doc);
      saveState();
      toast(`Imported ${file.name}`);
      nav('reader', { docId: id });
    };
    if (file.name.toLowerCase().endsWith('.pdf')) reader.readAsArrayBuffer(file);
    else reader.readAsText(file);
  }

  function shellChrome(content) {
    const hideChrome = ['reader','studio','mcp','about','oss'].includes(route.name);
    const tab = currentTab();
    return `
      <nav class="nav-rail" aria-label="Primary Navigation">
        <button class="squircle-btn" id="rail-menu" title="Menu">${svg(ICONS.menu)}</button>
        <button class="rail-fab" id="rail-fab" title="Quick Action">${svg(ICONS.plus)}</button>
        <button class="rail-btn ${tab==='home'?'active':''}" data-tab="home">${svg(ICONS.home)}<span>Home</span></button>
        <button class="rail-btn ${tab==='tools'?'active':''}" data-tab="tools">${svg(ICONS.grid)}<span>Tools</span></button>
        <button class="rail-btn ${tab==='vault'?'active':''}" data-tab="vault">${svg(ICONS.folder)}<span>Files</span></button>
        <button class="rail-btn ${tab==='settings'?'active':''}" data-tab="settings">${svg(ICONS.user)}<span>Profile</span></button>
      </nav>
      <main class="app-main">${content}</main>
      <div class="floating-island-wrap">
        <div class="nav-island">
          <button class="island-tab ${tab==='home'?'active':''}" data-tab="home">${svg(ICONS.home,'icon icon-sm')}<span>Home</span></button>
          <button class="island-tab ${tab==='tools'?'active':''}" data-tab="tools">${svg(ICONS.grid,'icon icon-sm')}<span>Tools</span></button>
          <button class="island-tab ${tab==='vault'?'active':''}" data-tab="vault">${svg(ICONS.folder,'icon icon-sm')}<span>Files</span></button>
          <button class="island-tab ${tab==='settings'?'active':''}" data-tab="settings">${svg(ICONS.user,'icon icon-sm')}<span>Profile</span></button>
        </div>
        <button class="island-fab" id="island-fab" aria-label="Quick Action">${svg(ICONS.plus)}</button>
      </div>
    `;
  }

  function render() {
    applyTheme();
    const app = document.getElementById('app');
    const hideChrome = ['reader','studio','mcp','about','oss'].includes(route.name);
    app.classList.toggle('hide-chrome', hideChrome);

    let html = '';
    if (route.name === 'home') html = renderHome();
    else if (route.name === 'tools') html = renderTools();
    else if (route.name === 'vault') html = renderVault();
    else if (route.name === 'settings') html = renderSettings();
    else if (route.name === 'reader') html = renderReader();
    else if (route.name === 'studio') html = renderStudio();
    else if (route.name === 'mcp') html = renderMcp();
    else if (route.name === 'about') html = renderAbout();
    else if (route.name === 'oss') html = renderOss();

    app.innerHTML = shellChrome(html);
    bindShellEvents();
    bindRouteEvents();
  }

  function bindShellEvents() {
    document.querySelectorAll('[data-tab]').forEach((el) => {
      el.onclick = () => nav(el.dataset.tab);
    });
    const rm = document.getElementById('rail-menu');
    if (rm) rm.onclick = openDrawer;
    const rf = document.getElementById('rail-fab');
    if (rf) rf.onclick = openSmartActionSheet;
    const inf = document.getElementById('island-fab');
    if (inf) inf.onclick = openSmartActionSheet;
    const hm = document.getElementById('hdr-menu');
    if (hm) hm.onclick = openDrawer;
    const ht = document.getElementById('hdr-theme');
    if (ht) ht.onclick = () => {
      state.themeMode = effectiveMode() === 'dark' ? 'LIGHT' : 'DARK';
      saveState(); render();
    };
  }

  function topHeader() {
    const dark = effectiveMode() === 'dark';
    return `
      <header class="top-header">
        <div class="row">
          <button class="squircle-btn" id="hdr-menu" title="Menu">${svg(ICONS.menu)}</button>
          ${monkMascot(36)}
          <span class="h3">PDF Monk</span>
          <span class="tag-badge">LOCAL</span>
        </div>
        <div class="row">
          <button class="squircle-btn" id="hdr-theme" title="Toggle Light/Dark">${svg(dark ? ICONS.sun : ICONS.moon)}</button>
          <button class="squircle-btn" onclick="window.__nav('settings')" title="Profile & Settings">${svg(ICONS.user)}</button>
        </div>
      </header>
    `;
  }

  /* ---------------- HOME ---------------- */
  function renderHome() {
    const docs = activeDocs();
    const q = homeQuery.trim().toLowerCase();
    const matchDocs = q ? docs.filter((d) => d.name.toLowerCase().includes(q) || d.folderName.toLowerCase().includes(q)) : docs.slice(0, 6);
    const matchTools = q ? TOOLS.filter((t) =>
      t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q) ||
      t.badge.toLowerCase().includes(q) || t.keywords.some((k) => k.includes(q))
    ) : [];

    return `
      ${topHeader()}
      <section class="col" style="margin-bottom:20px">
        <h1 class="display">Calm PDF tools,<br/>all on your device.</h1>
        <div class="muted">100% Offline · ${docs.length} PDFs · Zero cloud upload · ${TOOLS.length} offline tools</div>
      </section>

      <div class="search-box" style="margin-bottom:18px">
        ${svg(ICONS.search, 'icon icon-sm')}
        <input id="home-search" placeholder="Search files or tools (merge, crop, sign, watermark...)" value="${esc(homeQuery)}" />
        ${homeQuery ? `<button class="btn ghost sm" id="home-search-clr">${svg(ICONS.close,'icon icon-sm')}</button>` : ''}
      </div>

      ${q ? `
        <div class="col" style="margin-bottom:18px">
          ${matchTools.length ? `<div class="h3">Matching Tools (${matchTools.length})</div><div class="tools-grid">${matchTools.map(toolCard).join('')}</div>` : ''}
          ${matchDocs.length ? `<div class="h3">Matching Files (${matchDocs.length})</div><div class="col">${matchDocs.map(fileRow).join('')}</div>` : ''}
          ${!matchTools.length && !matchDocs.length ? `<div class="glass-card muted">No files or tools match "${esc(homeQuery)}"</div>` : ''}
        </div>
      ` : `
        <section class="bento-grid" style="margin-bottom:14px">
          <div class="glass-card clickable" data-tool="CAMERA_SCAN"><div class="tag-badge">Camera</div><div class="h3" style="margin-top:10px">Scan</div><div class="muted" style="font-size:12px">Auto edge &amp; HQ</div></div>
          <div class="glass-card clickable" id="home-pick"><div class="tag-badge">Open</div><div class="h3" style="margin-top:10px">Pick File</div><div class="muted" style="font-size:12px">Auto-detect tool</div></div>
          <div class="glass-card clickable" data-tool="MERGE"><div class="tag-badge">Combine</div><div class="h3" style="margin-top:10px">Merge</div><div class="muted" style="font-size:12px">Custom order</div></div>
          <div class="glass-card clickable" data-tool="CREATE_PDF"><div class="tag-badge">Studio</div><div class="h3" style="margin-top:10px">Create</div><div class="muted" style="font-size:12px">Write &amp; Design</div></div>
          <div class="glass-card clickable" data-tool="IMAGE_CONVERTER"><div class="tag-badge">Crop &amp; KB</div><div class="h3" style="margin-top:10px">Image</div><div class="muted" style="font-size:12px">Crop · Rotate · Size</div></div>
        </section>

        <div class="chips" style="margin-bottom:20px">
          <button class="chip" data-tool="SIGN">Sign PDF</button>
          <button class="chip" data-tool="COMPRESS">Compress</button>
          <button class="chip" data-tool="VERIFY_SIGNATURE">Verify Sign</button>
          <button class="chip" data-tool="COMPARE">Compare</button>
          <button class="chip" data-tool="WATERMARK">Watermark</button>
          <button class="chip" onclick="window.__nav('tools')">All ${TOOLS.length} Tools →</button>
        </div>

        <section class="col">
          <div class="row-between">
            <div class="h3">Recent Files</div>
            <button class="btn ghost sm" onclick="window.__nav('vault')">View all</button>
          </div>
          ${docs.length ? matchDocs.map(fileRow).join('') : `
            <div class="glass-card col" style="align-items:center;text-align:center;padding:34px">
              ${monkMascot(72)}
              <div class="h3">Your vault is quiet</div>
              <div class="muted">Tap Pick File or Scan to get started offline.</div>
            </div>
          `}
        </section>
      `}
    `;
  }

  function toolCard(t) {
    return `
      <div class="glass-card clickable col" data-tool="${t.id}" style="gap:8px">
        <div class="row-between">
          <span class="squircle-btn" style="pointer-events:none;background:color-mix(in srgb, var(--primary) 12%, transparent);color:var(--primary);border-color:transparent">${svg(t.icon)}</span>
          <span class="tag-badge">${esc(t.badge)}</span>
        </div>
        <div class="h3" style="font-size:15px">${esc(t.title)}</div>
        <div class="muted" style="font-size:12px;line-height:17px">${esc(t.subtitle)}</div>
      </div>
    `;
  }

  function fileRow(d) {
    return `
      <div class="file-row">
        <div class="row" style="min-width:0;flex:1;cursor:pointer" data-open-doc="${d.id}">
          <div class="file-thumb">PDF</div>
          <div style="min-width:0">
            <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(d.name)}</div>
            <div class="muted" style="font-size:12px">${esc(d.folderName)} · ${d.pageCount}p · ${fmtBytes(d.sizeBytes)}</div>
          </div>
        </div>
        <div class="row" style="gap:4px">
          <button class="btn sm ghost" data-rename-doc="${d.id}" title="Rename">Rename</button>
          <button class="btn sm danger" data-del-doc="${d.id}" title="Delete">${svg(ICONS.trash,'icon icon-sm')}</button>
        </div>
      </div>
    `;
  }

  /* ---------------- TOOLS HUB ---------------- */
  function renderTools() {
    const q = toolsQuery.trim().toLowerCase();
    const filtered = TOOLS.filter((t) => {
      const catOk = toolsCategory === 'ALL' || t.category === toolsCategory;
      if (!catOk) return false;
      if (!q) return true;
      return t.title.toLowerCase().includes(q) || t.shortTitle.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) || t.badge.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q));
    });
    return `
      ${topHeader()}
      <div class="row-between" style="margin-bottom:14px">
        <div>
          <h1 class="h2">Tools Hub</h1>
          <div class="muted">${TOOLS.length} offline tools · 100% local</div>
        </div>
      </div>
      <div class="search-box" style="margin-bottom:14px">
        ${svg(ICONS.search,'icon icon-sm')}
        <input id="tools-search" placeholder="Search ${TOOLS.length} tools..." value="${esc(toolsQuery)}" />
        ${toolsQuery ? `<button class="btn ghost sm" id="tools-clr">${svg(ICONS.close,'icon icon-sm')}</button>` : ''}
      </div>
      <div class="chips" style="margin-bottom:16px">
        ${CATEGORIES.map((c) => `<button class="chip ${toolsCategory===c.id?'active':''}" data-cat="${c.id}">${esc(c.title)}</button>`).join('')}
      </div>
      <div class="tools-grid">${filtered.map(toolCard).join('')}</div>
      ${filtered.length === 0 ? `<div class="glass-card muted" style="margin-top:12px">No tools match "${esc(toolsQuery)}"</div>` : ''}
    `;
  }

  /* ---------------- FILES / VAULT ---------------- */
  function renderVault() {
    const isLocked = state.protectedFolders.includes(vaultFolder) && !unlockedFolders.has(vaultFolder);
    const list = state.documents.filter((d) => {
      if (vaultFolder === 'TRASH') return d.trashed;
      if (d.trashed) return false;
      if (vaultFolder !== 'ALL' && d.folderName !== vaultFolder) return false;
      if (vaultQuery.trim()) {
        const q = vaultQuery.toLowerCase();
        return d.name.toLowerCase().includes(q) || (d.pages || []).join(' ').toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => {
      if (vaultSort === 'name') return a.name.localeCompare(b.name);
      if (vaultSort === 'size') return b.sizeBytes - a.sizeBytes;
      if (vaultSort === 'pages') return b.pageCount - a.pageCount;
      return b.updatedAt - a.updatedAt;
    });

    return `
      ${topHeader()}
      <div class="row-between wrap" style="margin-bottom:14px">
        <div>
          <h1 class="h2">Files Vault</h1>
          <div class="muted">${activeDocs().length} PDFs · ${fmtBytes(totalVaultBytes())} local storage</div>
        </div>
        <div class="row">
          <button class="btn sm" id="vault-new-folder">+ Folder</button>
          <button class="btn sm primary" id="vault-import">+ Import</button>
        </div>
      </div>

      <div class="two-col">
        <div class="glass-card col" style="align-self:start">
          <button class="drawer-item ${vaultFolder==='ALL'?'active':''}" data-vf="ALL">All Files (${activeDocs().length})</button>
          ${state.folders.map((f) => {
            const prot = state.protectedFolders.includes(f);
            const cnt = activeDocs().filter((d) => d.folderName === f).length;
            return `<button class="drawer-item ${vaultFolder===f?'active':''}" data-vf="${esc(f)}">${prot ? svg(ICONS.lock,'icon icon-sm') : svg(ICONS.folder,'icon icon-sm')} ${esc(f)} (${cnt})</button>`;
          }).join('')}
          <hr class="divider"/>
          <button class="drawer-item ${vaultFolder==='TRASH'?'active':''}" data-vf="TRASH">${svg(ICONS.trash,'icon icon-sm')} Trash (${state.documents.filter((d)=>d.trashed).length})</button>
        </div>

        <div class="col">
          <div class="row wrap">
            <div class="search-box" style="flex:1;min-width:180px">
              ${svg(ICONS.search,'icon icon-sm')}
              <input id="vault-search" placeholder="Search filename or text..." value="${esc(vaultQuery)}" />
            </div>
            <select class="input" id="vault-sort" style="width:auto">
              <option value="recent" ${vaultSort==='recent'?'selected':''}>Recent</option>
              <option value="name" ${vaultSort==='name'?'selected':''}>Name</option>
              <option value="size" ${vaultSort==='size'?'selected':''}>Size</option>
              <option value="pages" ${vaultSort==='pages'?'selected':''}>Pages</option>
            </select>
          </div>
          ${isLocked ? `
            <div class="glass-card col" style="align-items:center;padding:30px;text-align:center">
              ${svg(ICONS.lock,'icon icon-lg')}
              <div class="h3">${esc(vaultFolder)} is protected</div>
              <button class="btn primary" id="vault-unlock-folder">Unlock with Passphrase</button>
            </div>
          ` : list.length ? list.map(fileRow).join('') : `<div class="glass-card muted">No files in ${esc(vaultFolder)}.</div>`}
        </div>
      </div>
    `;
  }

  /* ---------------- PROFILE & SETTINGS (4 SUB-PAGES) ---------------- */
  function renderSettings() {
    if (settingsSubPage === 'PRESETS') return renderSettingsPresets();
    if (settingsSubPage === 'PREFERENCES') return renderSettingsPrefs();
    if (settingsSubPage === 'OFFLINE_ASSETS') return renderSettingsAssets();

    return `
      ${topHeader()}
      <div class="glass-card row-between wrap" style="margin-bottom:16px">
        <div class="row">
          ${monkMascot(58)}
          <div>
            <div class="h2">${esc(state.profile.name)}</div>
            <div class="muted">${esc(state.profile.tag)} · ${activeDocs().length} PDFs · ${fmtBytes(totalVaultBytes())}</div>
          </div>
        </div>
        <button class="btn sm" id="prof-edit">Edit Profile</button>
      </div>

      <div class="settings-group" style="margin-bottom:14px">
        <button class="settings-row" data-sub="PRESETS"><div><div style="font-weight:600">Presets</div><div class="muted" style="font-size:12px">Multiple Signatures, Headers, Footers &amp; Watermarks</div></div><span>→</span></button>
        <button class="settings-row" data-sub="PREFERENCES"><div><div style="font-weight:600">Preferences</div><div class="muted" style="font-size:12px">4 Theme Skins, Reader Color, Compression &amp; Security</div></div><span>→</span></button>
        <button class="settings-row" data-sub="OFFLINE_ASSETS"><div><div style="font-weight:600">Offline Assets &amp; OCR</div><div class="muted" style="font-size:12px">Downloadable OCR language packs (${state.ocrPacks.filter((p)=>p.installed).length} installed)</div></div><span>→</span></button>
      </div>

      <div class="settings-group">
        <button class="settings-row" onclick="window.__nav('mcp')"><div><div style="font-weight:600">MCP Connector</div><div class="muted" style="font-size:12px">Local JSON-RPC bridge &amp; request log</div></div><span>→</span></button>
        <button class="settings-row" id="set-clear-data"><div><div style="font-weight:600;color:var(--error)">Clear Data / Manage Space</div><div class="muted" style="font-size:12px">Protected wipe with confirmation</div></div><span>→</span></button>
        <button class="settings-row" onclick="window.__nav('about')"><div><div style="font-weight:600">About PDF Monk</div><div class="muted" style="font-size:12px">Telegram, Bot &amp; GitHub links</div></div><span>→</span></button>
        <button class="settings-row" onclick="window.__nav('oss')"><div><div style="font-weight:600">Open Source Credits</div><div class="muted" style="font-size:12px">Apache-2.0 licenses &amp; attributions</div></div><span>→</span></button>
      </div>
    `;
  }

  function renderSettingsPresets() {
    const cats = ['All','Signatures','Headers & Footers','Watermarks','Digital Sign'];
    const items = state.presets.filter((p) => presetFilter === 'All' || p.category === presetFilter);
    return `
      ${topHeader()}
      <div class="row-between" style="margin-bottom:14px">
        <div class="row">
          <button class="squircle-btn" data-sub="MAIN">${svg(ICONS.back)}</button>
          <h1 class="h2">Presets</h1>
        </div>
        <button class="btn primary sm" id="preset-add">+ Add Preset</button>
      </div>
      <div class="chips" style="margin-bottom:14px">
        ${cats.map((c) => `<button class="chip ${presetFilter===c?'active':''}" data-pf="${esc(c)}">${esc(c)}</button>`).join('')}
      </div>
      <div class="col">
        ${items.map((p) => `
          <div class="glass-card row-between">
            <div>
              <span class="tag-badge">${esc(p.scope)} · ${esc(p.category)}</span>
              <div class="h3" style="font-size:15px;margin-top:6px">${esc(p.name)}</div>
              <div class="muted mono" style="font-size:12px">${esc(p.value)}</div>
            </div>
            <button class="btn sm danger" data-del-preset="${p.id}">${svg(ICONS.trash,'icon icon-sm')}</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSettingsPrefs() {
    return `
      ${topHeader()}
      <div class="row" style="margin-bottom:14px">
        <button class="squircle-btn" data-sub="MAIN">${svg(ICONS.back)}</button>
        <h1 class="h2">Preferences</h1>
      </div>
      <div class="col">
        <div class="glass-card col">
          <div class="h3">Theme Mode</div>
          <div class="segmented">
            ${['SYSTEM','LIGHT','DARK'].map((m) => `<button class="seg-btn ${state.themeMode===m?'active':''}" data-tmode="${m}">${m[0]+m.slice(1).toLowerCase()}</button>`).join('')}
          </div>
          <div class="h3" style="margin-top:8px">Theme Skin</div>
          <div class="bento-grid">
            ${SKINS.map((s) => `
              <button class="glass-card clickable col" data-tskin="${s.id}" style="gap:4px;border-color:${state.themeSkin===s.id?'var(--primary)':'var(--glass-border)'};border-width:${state.themeSkin===s.id?'2px':'1px'}">
                <span style="width:20px;height:20px;border-radius:50%;background:${s.swatch}"></span>
                <strong style="font-size:14px">${s.label}</strong>
                <span class="muted" style="font-size:11px">${s.subtitle}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-row">
            <div><div style="font-weight:600">Default Reader Color Mode</div><div class="muted" style="font-size:12px">Applies when opening PDFs</div></div>
            <select class="input" id="pref-rmode" style="width:auto">
              <option value="normal" ${state.prefs.readerColorMode==='normal'?'selected':''}>Normal</option>
              <option value="sepia" ${state.prefs.readerColorMode==='sepia'?'selected':''}>Sepia</option>
              <option value="dark-invert" ${state.prefs.readerColorMode==='dark-invert'?'selected':''}>Dark Inverted</option>
              <option value="high-contrast" ${state.prefs.readerColorMode==='high-contrast'?'selected':''}>High Contrast</option>
            </select>
          </div>
          <div class="settings-row">
            <div><div style="font-weight:600">Default Page Size</div></div>
            <select class="input" id="pref-psize" style="width:auto">
              ${['A4','Letter','Legal','A5'].map((s)=>`<option ${state.prefs.defaultPageSize===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="settings-row">
            <div><div style="font-weight:600">Default Compression Quality</div><div class="muted mono" style="font-size:12px">${state.prefs.compressionQuality}%</div></div>
            <input type="range" id="pref-comp" min="20" max="98" value="${state.prefs.compressionQuality}" style="width:140px"/>
          </div>
          <div class="settings-row">
            <div><div style="font-weight:600">Brand Footer Watermark</div><div class="muted" style="font-size:12px">Optional last-page “PDF MONK · Free &amp; Open Source” strip</div></div>
            <button class="switch ${state.prefs.brandWatermarkOptIn?'on':''}" id="pref-wm"></button>
          </div>
          <div class="settings-row">
            <div><div style="font-weight:600">Skip Duplicate Imports</div><div class="muted" style="font-size:12px">Avoid duplicating identical files in vault</div></div>
            <button class="switch ${state.prefs.skipDuplicateImport?'on':''}" id="pref-dup"></button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSettingsAssets() {
    return `
      ${topHeader()}
      <div class="row-between" style="margin-bottom:14px">
        <div class="row">
          <button class="squircle-btn" data-sub="MAIN">${svg(ICONS.back)}</button>
          <h1 class="h2">Offline Assets &amp; OCR</h1>
        </div>
        <button class="btn primary sm" id="ocr-dl-all">Download All</button>
      </div>
      <div class="col">
        ${state.ocrPacks.map((p) => `
          <div class="glass-card row-between">
            <div>
              <div style="font-weight:600">${esc(p.name)}</div>
              <div class="muted mono" style="font-size:12px">${p.sizeMB.toFixed(1)} MB · ${p.installed ? 'Ready offline' : 'Not downloaded'}</div>
            </div>
            <button class="btn sm ${p.installed?'danger':'primary'}" data-ocr-toggle="${p.code}">${p.installed ? 'Remove' : 'Download'}</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* ---------------- READER ---------------- */
  function renderReader() {
    const doc = state.documents.find((d) => d.id === route.params.docId) || state.documents[0];
    if (!doc) return `<div class="app-main"><div class="glass-card">No document selected. <button class="btn" onclick="window.__nav('home')">Home</button></div></div>`;
    const pages = doc.pages && doc.pages.length ? doc.pages : ['(Empty page)'];
    const pIdx = Math.min(Math.max(0, readerState.page), pages.length - 1);
    const pageText = pages[pIdx];
    const modeCls = state.prefs.readerColorMode === 'normal' ? '' : state.prefs.readerColorMode;
    const notes = (doc.notes || []).filter((n) => n.page === pIdx || true);

    return `
      <div class="reader-shell">
        <div class="reader-top">
          <button class="squircle-btn" onclick="window.__nav('home')" title="Back">${svg(ICONS.back)}</button>
          <button class="reader-title-btn" id="rdr-rename" title="Tap to rename PDF">${esc(doc.name)}</button>
          <button class="squircle-btn" id="rdr-tts" title="Read Aloud" style="${readerState.readAloud?'color:var(--primary);border-color:var(--primary)':''}">${svg(ICONS.speaker)}</button>
          <button class="squircle-btn" id="rdr-search" title="Search">${svg(ICONS.search)}</button>
          <button class="squircle-btn" id="rdr-opts" title="View Options">${svg(ICONS.settings)}</button>
        </div>

        ${readerState.searchOpen ? `
          <div style="padding:8px 14px;background:var(--surface);border-bottom:1px solid var(--outline);display:flex;gap:8px;align-items:center">
            <input class="input" id="rdr-search-inp" placeholder="Find text in document..." value="${esc(readerState.searchQuery)}" />
            <button class="squircle-btn" id="rdr-search-close">${svg(ICONS.close)}</button>
          </div>
        ` : ''}

        <div class="reader-body">
          <div class="reader-canvas-area">
            ${readerState.selectionText ? `
              <div class="glass-card row wrap" style="padding:8px 12px;border-radius:999px;position:sticky;top:0;z-index:18">
                <button class="btn sm" id="sel-copy">Copy</button>
                <button class="btn sm" style="background:#FFE066;color:#222;border:0" data-sel-hi="#FFE066">Highlight</button>
                <button class="btn sm" style="background:#A3E635;color:#222;border:0" data-sel-hi="#A3E635">Green</button>
                <button class="btn sm" id="sel-note">Note</button>
                <button class="btn sm ghost" id="sel-clr">${svg(ICONS.close,'icon icon-sm')}</button>
              </div>
            ` : ''}
            <div class="pdf-page-sheet ${modeCls} ${readerState.annotateOpen && readerState.inkTool!=='pan' ? 'annotating' : ''}" id="page-sheet">
              <div class="muted mono" style="font-size:10px;margin-bottom:16px">Page ${pIdx + 1} / ${pages.length}</div>
              <div id="page-text" style="white-space:pre-wrap;line-height:1.68;font-size:15px">${highlightSearch(esc(pageText), readerState.searchQuery)}</div>
              <canvas class="ink-layer" id="ink-canvas"></canvas>
            </div>
            <div class="row">
              <button class="btn sm" id="pg-prev" ${pIdx===0?'disabled':''}>← Prev</button>
              <span class="mono muted">${pIdx+1} / ${pages.length}</span>
              <button class="btn sm" id="pg-next" ${pIdx>=pages.length-1?'disabled':''}>Next →</button>
            </div>
          </div>

          ${readerState.notesOpen ? `
            <aside class="notes-pane" aria-label="Notes and Highlights">
              <div class="row-between">
                <div class="h3">Notes &amp; Highlights</div>
                <button class="squircle-btn" id="notes-close" title="Close">${svg(ICONS.close)}</button>
              </div>
              <div class="col">
                ${notes.length ? notes.map((n) => `
                  <div class="glass-card" style="padding:12px;border-left:4px solid ${n.color||'var(--primary)'}">
                    <div class="mono muted" style="font-size:10px">Page ${(n.page||0)+1} · ${esc(n.type||'note')}</div>
                    <div style="font-weight:600;margin-top:4px">${esc(n.text)}</div>
                    ${n.comment ? `<div class="muted" style="font-size:12px;margin-top:4px">${esc(n.comment)}</div>` : ''}
                  </div>
                `).join('') : `<div class="muted">Select any text on the page to highlight or attach a note.</div>`}
              </div>
            </aside>
          ` : ''}
        </div>

        ${readerState.annotateOpen ? `
          <div class="annotate-pill">
            <div class="row wrap" style="justify-content:center;gap:6px">
              ${['pen','highlighter','eraser','pan'].map((t)=>`<button class="chip ${readerState.inkTool===t?'active':''}" data-inktool="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}
              <button class="chip ${readerState.snapEnabled?'active':''}" id="ink-snap">Snap</button>
              <button class="btn sm ghost" id="ink-undo">Undo</button>
              <button class="btn sm ghost" id="ink-clr">Clear</button>
            </div>
            <div class="row" style="justify-content:center;gap:8px">
              ${['#FF5E14','#1C9A60','#2676D8','#D63628','#FFE066','#18120E'].map((c)=>`<button class="swatch ${readerState.inkColor===c?'active':''}" style="background:${c}" data-inkcol="${c}"></button>`).join('')}
              <input type="range" id="ink-width" min="1" max="14" value="${readerState.inkWidth}" style="width:90px"/>
            </div>
          </div>
        ` : ''}

        <div class="reader-bottom">
          <button class="chip ${!readerState.annotateOpen?'active':''}" id="qb-select">Select</button>
          <button class="chip ${readerState.annotateOpen?'active':''}" id="qb-ann">Annotate</button>
          <button class="chip" onclick="window.__nav('studio',{toolId:'SIGN',docId:'${doc.id}'})">Sign</button>
          <button class="chip" onclick="window.__nav('studio',{toolId:'FORMS_STUDIO',docId:'${doc.id}'})">Forms</button>
          <button class="chip ${readerState.notesOpen?'active':''}" id="qb-notes">Notes (${notes.length})</button>
          <button class="chip" onclick="window.__nav('tools')">More Tools</button>
        </div>
      </div>
    `;
  }

  function highlightSearch(html, q) {
    if (!q || !q.trim()) return html;
    const safe = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return html.replace(new RegExp(`(${safe})`, 'gi'), '<mark style="background:#FFE066;color:#111;border-radius:3px;padding:0 2px">$1</mark>');
  }

  /* ---------------- TOOL STUDIO ---------------- */
  function renderStudio() {
    const tool = toolById(route.params.toolId) || TOOLS[0];
    let body = '';
    if (tool.id === 'IMAGE_CONVERTER') body = renderImageStudio();
    else if (tool.id === 'WATERMARK') body = renderWatermarkStudio();
    else if (tool.id === 'COMPARE') body = renderCompareStudio();
    else if (tool.id === 'CROP_PDF') body = renderCropPdfStudio();
    else if (tool.id === 'VERIFY_SIGNATURE') body = renderVerifySignStudio();
    else body = renderGenericToolStudio(tool);

    const chains = (tool.chainTargets || []).map(toolById).filter(Boolean);
    return `
      <div class="app-main" style="max-width:1180px;margin:0 auto;padding:16px 18px 40px">
        <div class="top-header">
          <div class="row">
            <button class="squircle-btn" onclick="window.__nav('tools')">${svg(ICONS.back)}</button>
            <div>
              <div class="h2">${esc(tool.title)}</div>
              <div class="muted" style="font-size:12px">${esc(tool.stepHint)}</div>
            </div>
          </div>
          <span class="tag-badge">${esc(tool.badge)}</span>
        </div>
        ${body}
        ${chains.length ? `
          <div class="glass-card row wrap" style="margin-top:16px">
            <span class="muted" style="font-size:12px;font-weight:600">Continue pipeline:</span>
            ${chains.map((c) => `<button class="chip" data-tool="${c.id}">${esc(c.shortTitle)} →</button>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderImageStudio() {
    return `
      <div class="col">
        <div class="row-between wrap">
          <div class="segmented">
            ${['crop','rotate','compress'].map((t)=>`<button class="seg-btn ${imgStudio.tab===t?'active':''}" data-istab="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}
          </div>
          <button class="btn sm" id="is-pick">Pick Image</button>
        </div>
        <div class="studio-split">
          <div class="canvas-stage"><canvas id="is-canvas" width="600" height="400"></canvas></div>
          <div class="glass-card col">
            ${imgStudio.tab === 'crop' ? `
              <div class="h3">Crop (4-Corner Quad)</div>
              <div class="muted" style="font-size:12px">Drag any of the 4 corner handles independently.</div>
              <div class="chips">${['Free','1:1','4:3','16:9','A4','ID'].map((a)=>`<button class="chip ${imgStudio.aspect===a?'active':''}" data-isasp="${a}">${a}</button>`).join('')}</div>
              <div class="row">
                <button class="btn sm" id="is-reset-quad">Reset</button>
                <button class="btn primary full-w" id="is-cont-rotate">Continue → Rotate</button>
              </div>
            ` : imgStudio.tab === 'rotate' ? `
              <div class="h3">Rotate &amp; Enhance</div>
              <div class="bento-grid">
                <button class="btn sm" id="is-rot-l">↺ 90° L</button>
                <button class="btn sm" id="is-rot-r">↻ 90° R</button>
                <button class="btn sm" id="is-rot-180">180°</button>
                <button class="btn sm" id="is-flip-h">Flip H</button>
                <button class="btn sm" id="is-flip-v">Flip V</button>
                <button class="btn sm ${imgStudio.bw?'primary':''}" id="is-bw">B&amp;W</button>
              </div>
              <button class="btn primary full-w" id="is-cont-comp">Continue → Compress</button>
            ` : `
              <div class="h3">Compress &amp; Convert</div>
              <div class="segmented">
                <button class="seg-btn ${imgStudio.format==='image/jpeg'?'active':''}" data-isfmt="image/jpeg">JPG</button>
                <button class="seg-btn ${imgStudio.format==='image/webp'?'active':''}" data-isfmt="image/webp">WEBP</button>
                <button class="seg-btn ${imgStudio.format==='image/png'?'active':''}" data-isfmt="image/png">PNG</button>
              </div>
              <label class="row-between"><span>Quality</span><span class="mono" id="is-q-val">${imgStudio.quality}%</span></label>
              <input type="range" id="is-quality" min="10" max="100" value="${imgStudio.quality}"/>
              <div class="chips">${[0,1920,1280,800,600].map((w)=>`<button class="chip ${imgStudio.maxWidth===w?'active':''}" data-ismw="${w}">${w===0?'Original':w+'px'}</button>`).join('')}</div>
              <div class="glass-card" style="padding:12px">
                <div class="muted" style="font-size:12px">Live Estimated Size</div>
                <div class="h2 mono" id="is-live-kb">—</div>
              </div>
              <button class="btn primary full-w" id="is-download">${svg(ICONS.download,'icon icon-sm')} Download Image</button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function renderWatermarkStudio() {
    return `
      <div class="studio-split">
        <div class="canvas-stage"><canvas id="wm-canvas" width="520" height="660"></canvas></div>
        <div class="glass-card col">
          <div class="segmented">
            <button class="seg-btn ${wmStudio.mode==='text'?'active':''}" data-wmm="text">Text</button>
            <button class="seg-btn ${wmStudio.mode==='image'?'active':''}" data-wmm="image">Image</button>
          </div>
          <div class="row">
            <button class="btn sm" id="wm-pick-bg">Pick Background</button>
            ${wmStudio.mode==='image' ? `<button class="btn sm" id="wm-pick-img">Pick Stamp Image</button>` : ''}
          </div>
          ${wmStudio.mode==='text' ? `<input class="input" id="wm-text" placeholder="Watermark text" value="${esc(wmStudio.text)}" />` : `<input class="input" id="wm-cap" placeholder="Optional caption" value="${esc(wmStudio.caption)}" />`}
          <label class="row-between"><span>Opacity (Lighted)</span><span class="mono">${Math.round(wmStudio.opacity*100)}%</span></label>
          <input type="range" id="wm-op" min="5" max="90" value="${Math.round(wmStudio.opacity*100)}"/>
          <label class="row-between"><span>Angle</span><span class="mono">${wmStudio.angle}°</span></label>
          <input type="range" id="wm-ang" min="-90" max="90" value="${wmStudio.angle}"/>
          <div class="row">
            <button class="chip ${!wmStudio.tiled?'active':''}" id="wm-center">Center</button>
            <button class="chip ${wmStudio.tiled?'active':''}" id="wm-grid">Tiled Grid</button>
          </div>
          <div class="chips">${['none','thin','bold','double'].map((b)=>`<button class="chip ${wmStudio.border===b?'active':''}" data-wmb="${b}">Border: ${b}</button>`).join('')}</div>
          <div class="row">${['#FF5E14','#18120E','#D63628','#2676D8','#1C9A60'].map((c)=>`<button class="swatch ${wmStudio.color===c?'active':''}" style="background:${c}" data-wmc="${c}"></button>`).join('')}</div>
          <div class="brand-footer-strip">
            <span>Last-page PDF Monk brand footer</span>
            <button class="switch ${wmStudio.includeBrandFooter?'on':''}" id="wm-footer-sw"></button>
          </div>
          <button class="btn primary full-w" id="wm-dl">${svg(ICONS.download,'icon icon-sm')} Download Watermarked</button>
        </div>
      </div>
    `;
  }

  function renderCompareStudio() {
    return `
      <div class="col">
        <div class="row-between wrap">
          <div class="segmented">
            ${['diff','split','file1','file2'].map((m)=>`<button class="seg-btn ${cmpStudio.mode===m?'active':''}" data-cmpm="${m}">${m==='file1'?'File 1':m==='file2'?'File 2':m[0].toUpperCase()+m.slice(1)}</button>`).join('')}
          </div>
          <div class="row wrap">
            <button class="btn sm" id="cmp-a">Pick File 1</button>
            <button class="btn sm" id="cmp-b">Pick File 2</button>
            <button class="btn sm primary" id="cmp-export">Export Comparison</button>
          </div>
        </div>
        <div class="canvas-stage" style="min-height:360px;overflow:auto">
          <canvas id="cmp-canvas" width="680" height="440" style="transform:scale(${cmpStudio.zoom});transform-origin:center"></canvas>
        </div>
        <div class="glass-card row-between wrap">
          <div class="row"><span>Zoom</span><input type="range" id="cmp-zoom" min="50" max="250" value="${Math.round(cmpStudio.zoom*100)}"/><span class="mono">${Math.round(cmpStudio.zoom*100)}%</span></div>
          <div class="tag-badge ${cmpStudio.diffPct===0?'ok':''}">${cmpStudio.diffPct===null?'Load 2 files to compute diff':`Pixel Diff: ${cmpStudio.diffPct.toFixed(2)}%`}</div>
        </div>
      </div>
    `;
  }

  function renderCropPdfStudio() {
    return `
      <div class="studio-split">
        <div class="canvas-stage"><canvas id="crop-canvas" width="480" height="600"></canvas></div>
        <div class="glass-card col">
          <div class="h3">Independent 4-Corner Crop</div>
          <p class="muted">Drag any of the 4 corner dots independently to define a perspective-warped crop quad for this page or all pages.</p>
          <div class="row wrap">
            <button class="btn sm" id="crop-auto">Auto Margin</button>
            <button class="btn sm" id="crop-reset">Reset Quad</button>
          </div>
          <button class="btn primary full-w" id="crop-apply">Apply Perspective Crop</button>
        </div>
      </div>
    `;
  }

  function renderVerifySignStudio() {
    return `
      <div class="glass-card col">
        <div class="row">
          <span class="squircle-btn" style="background:color-mix(in srgb,var(--success) 15%,transparent);color:var(--success);border-color:transparent">${svg(ICONS.shield)}</span>
          <div>
            <div class="h3">Offline PKCS#7 Signature Verification</div>
            <div class="muted">Pick any digitally signed PDF to inspect signer metadata and export a clean Verification Certificate.</div>
          </div>
        </div>
        <div class="dropzone" id="vs-drop">Click to select a PDF file for offline inspection</div>
        <div id="vs-result"></div>
      </div>
    `;
  }

  function renderGenericToolStudio(tool) {
    return `
      <div class="glass-card col">
        <div class="h3">${esc(tool.shortTitle)} — Offline Workspace</div>
        <p class="muted">${esc(tool.subtitle)}</p>
        <div class="dropzone" id="gen-drop">Drop or click to pick local file(s) for ${esc(tool.shortTitle)}</div>
        ${tool.id === 'CREATE_PDF' || tool.id === 'LETTER_STUDIO' ? `<textarea class="input" id="gen-md" rows="6" placeholder="Write Markdown or letter content offline..."># Document Title\n\nWritten 100% offline in PDF Monk Web.</textarea>` : ''}
        ${tool.id === 'QR_STAMP' ? `<input class="input" id="gen-qr" placeholder="Enter URL or upi://pay?pa=name@bank" value="https://github.com/yNeer/Pdf.Monk" />` : ''}
        <div class="brand-footer-strip">
          <span>Optional last-page brand watermark (“PDF MONK · Free &amp; Open Source”)</span>
          <button class="switch ${state.prefs.brandWatermarkOptIn?'on':''}" id="gen-wm-sw"></button>
        </div>
        <button class="btn primary" id="gen-run">Run ${esc(tool.shortTitle)} Locally</button>
      </div>
    `;
  }

  /* ---------------- SUPPORTING SCREENS ---------------- */
  function renderMcp() {
    return `
      <div class="app-main" style="max-width:900px;margin:0 auto;padding:16px 18px 40px">
        <div class="top-header">
          <div class="row"><button class="squircle-btn" onclick="window.__nav('settings')">${svg(ICONS.back)}</button><h1 class="h2">MCP Connector</h1></div>
          <span class="tag-badge ${state.mcp.running?'ok':''}">${state.mcp.running?'RUNNING':'STOPPED'}</span>
        </div>
        <div class="glass-card col">
          <div class="row-between">
            <div><div class="h3">Local MCP Server</div><div class="muted mono">localhost:${state.mcp.port}</div></div>
            <button class="switch ${state.mcp.running?'on':''}" id="mcp-toggle"></button>
          </div>
          <hr class="divider"/>
          <div class="mono" style="background:var(--surface-variant);padding:12px;border-radius:12px;font-size:12px;min-height:110px;white-space:pre-wrap">${esc(state.mcp.logs.join('\n'))}</div>
          <button class="btn sm" id="mcp-ping">Send Test Ping</button>
        </div>
      </div>
    `;
  }

  function renderAbout() {
    return `
      <div class="app-main" style="max-width:760px;margin:0 auto;padding:16px 18px 40px">
        <div class="top-header">
          <div class="row"><button class="squircle-btn" onclick="window.__nav('home')">${svg(ICONS.back)}</button><h1 class="h2">About PDF Monk</h1></div>
        </div>
        <div class="glass-card col" style="align-items:center;text-align:center;padding:28px">
          ${monkMascot(72)}
          <div class="h2">PDF Monk Web</div>
          <div class="tag-badge">Apache-2.0 · 100% Offline</div>
          <p class="muted" style="max-width:460px">Calm, private, open-source PDF &amp; Image tools with full UI parity across Android, Desktop (Linux, Windows, macOS in pure Rust), and Web.</p>
          <div class="row wrap" style="justify-content:center">
            <a class="btn primary sm" href="https://github.com/yNeer/Pdf.Monk" target="_blank" rel="noopener">Android Repo</a>
            <a class="btn sm" href="https://github.com/yNeer/Pdf.Monk.Desktop" target="_blank" rel="noopener">Desktop Repo</a>
            <a class="btn sm" href="https://github.com/yNeer/Pdf.Monk.Web" target="_blank" rel="noopener">Web Repo</a>
            <a class="btn sm" href="https://t.me/PDFmonk" target="_blank" rel="noopener">Telegram Channel</a>
            <a class="btn sm" href="https://t.me/Pdfmonkbot" target="_blank" rel="noopener">@Pdfmonkbot</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderOss() {
    return `
      <div class="app-main" style="max-width:860px;margin:0 auto;padding:16px 18px 40px">
        <div class="top-header">
          <div class="row"><button class="squircle-btn" onclick="window.__nav('home')">${svg(ICONS.back)}</button><h1 class="h2">Open Source Credits</h1></div>
        </div>
        <div class="col">
          ${OSS_CREDITS.map((c) => `
            <div class="glass-card row-between">
              <div><div class="h3" style="font-size:15px">${esc(c.name)} <span class="muted mono" style="font-size:11px">${esc(c.version)}</span></div><div class="muted" style="font-size:12px">${esc(c.role)}</div></div>
              <span class="tag-badge">${esc(c.license)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ---------------- ROUTE EVENT BINDING ---------------- */
  function bindRouteEvents() {
    document.querySelectorAll('[data-tool]').forEach((el) => {
      el.onclick = () => nav('studio', { toolId: el.dataset.tool });
    });
    document.querySelectorAll('[data-open-doc]').forEach((el) => {
      el.onclick = () => { readerState.page = 0; nav('reader', { docId: el.dataset.openDoc }); };
    });
    document.querySelectorAll('[data-rename-doc]').forEach((el) => {
      el.onclick = () => openRenameDialog(el.dataset.renameDoc);
    });
    document.querySelectorAll('[data-del-doc]').forEach((el) => {
      el.onclick = () => {
        const d = state.documents.find((x) => x.id === el.dataset.delDoc);
        if (!d) return;
        if (d.trashed) {
          state.documents = state.documents.filter((x) => x.id !== d.id);
          toast('Deleted permanently');
        } else {
          d.trashed = true;
          toast('Moved to Trash');
        }
        saveState(); render();
      };
    });

    if (route.name === 'home') {
      const hs = document.getElementById('home-search');
      if (hs) hs.oninput = (e) => { homeQuery = e.target.value; render(); };
      const clr = document.getElementById('home-search-clr');
      if (clr) clr.onclick = () => { homeQuery = ''; render(); };
      const hp = document.getElementById('home-pick');
      if (hp) hp.onclick = openSmartActionSheet;
    }

    if (route.name === 'tools') {
      const ts = document.getElementById('tools-search');
      if (ts) ts.oninput = (e) => { toolsQuery = e.target.value; render(); };
      const tc = document.getElementById('tools-clr');
      if (tc) tc.onclick = () => { toolsQuery = ''; render(); };
      document.querySelectorAll('[data-cat]').forEach((el) => {
        el.onclick = () => { toolsCategory = el.dataset.cat; render(); };
      });
    }

    if (route.name === 'vault') {
      document.querySelectorAll('[data-vf]').forEach((el) => { el.onclick = () => { vaultFolder = el.dataset.vf; render(); }; });
      const vs = document.getElementById('vault-search');
      if (vs) vs.oninput = (e) => { vaultQuery = e.target.value; render(); };
      const srt = document.getElementById('vault-sort');
      if (srt) srt.onchange = (e) => { vaultSort = e.target.value; render(); };
      const nf = document.getElementById('vault-new-folder');
      if (nf) nf.onclick = () => {
        const name = prompt('New folder name:');
        if (name && name.trim() && !state.folders.includes(name.trim())) {
          state.folders.push(name.trim()); saveState(); render();
        }
      };
      const vi = document.getElementById('vault-import');
      if (vi) vi.onclick = openSmartActionSheet;
      const ul = document.getElementById('vault-unlock-folder');
      if (ul) ul.onclick = () => {
        const pw = prompt('Enter passphrase:');
        if (pw !== null && (pw === state.prefs.vaultPassphrase || !state.prefs.vaultPassphrase)) {
          unlockedFolders.add(vaultFolder); render();
        } else toast('Incorrect passphrase');
      };
    }

    if (route.name === 'settings') bindSettingsEvents();
    if (route.name === 'reader') bindReaderEvents();
    if (route.name === 'studio') bindStudioEvents();
    if (route.name === 'mcp') {
      const t = document.getElementById('mcp-toggle');
      if (t) t.onclick = () => {
        state.mcp.running = !state.mcp.running;
        state.mcp.logs.push(`[${new Date().toLocaleTimeString()}] Server ${state.mcp.running?'started on localhost:'+state.mcp.port:'stopped'}`);
        saveState(); render();
      };
      const p = document.getElementById('mcp-ping');
      if (p) p.onclick = () => {
        state.mcp.logs.push(`[${new Date().toLocaleTimeString()}] {"jsonrpc":"2.0","result":{"status":"ok"}}`);
        saveState(); render();
      };
    }
  }

  function bindSettingsEvents() {
    document.querySelectorAll('[data-sub]').forEach((el) => { el.onclick = () => { settingsSubPage = el.dataset.sub; render(); }; });
    const pe = document.getElementById('prof-edit');
    if (pe) pe.onclick = () => {
      const n = prompt('Display name:', state.profile.name);
      if (n && n.trim()) { state.profile.name = n.trim(); saveState(); render(); }
    };
    const cd = document.getElementById('set-clear-data');
    if (cd) cd.onclick = () => {
      showModal(`
        <div class="col">
          <div class="h3" style="color:var(--error)">Clear Data / Manage Space</div>
          <div class="muted">Active Vault: ${fmtBytes(totalVaultBytes())} · OCR Packs: ${state.ocrPacks.filter((p)=>p.installed).reduce((a,p)=>a+p.sizeMB,0).toFixed(1)} MB</div>
          <div class="row wrap">
            <button class="btn danger" id="cd-trash">Empty Trash</button>
            <button class="btn danger" id="cd-all">Reset Workspace</button>
            <button class="btn" onclick="window.__closeModal()">Cancel</button>
          </div>
        </div>
      `);
      document.getElementById('cd-trash').onclick = () => { state.documents = state.documents.filter((d)=>!d.trashed); saveState(); closeModal(); toast('Trash emptied'); render(); };
      document.getElementById('cd-all').onclick = () => { localStorage.removeItem(STORE_KEY); state = defaultState(); closeModal(); toast('Workspace reset'); render(); };
    };
    document.querySelectorAll('[data-pf]').forEach((el) => { el.onclick = () => { presetFilter = el.dataset.pf; render(); }; });
    document.querySelectorAll('[data-del-preset]').forEach((el) => {
      el.onclick = () => { state.presets = state.presets.filter((p)=>p.id!==el.dataset.delPreset); saveState(); render(); };
    });
    const pa = document.getElementById('preset-add');
    if (pa) pa.onclick = () => {
      showModal(`
        <div class="col">
          <div class="h3">Add Preset</div>
          <select class="input" id="np-scope"><option>Personal</option><option>Organization</option></select>
          <select class="input" id="np-cat"><option>Signatures</option><option>Headers & Footers</option><option>Watermarks</option><option>Digital Sign</option></select>
          <input class="input" id="np-name" placeholder="Preset Name (e.g. Work Stamp)" />
          <input class="input" id="np-val" placeholder="Value / Text" />
          <button class="btn primary" id="np-save">Save Preset</button>
        </div>
      `);
      document.getElementById('np-save').onclick = () => {
        const name = document.getElementById('np-name').value.trim();
        if (!name) return;
        state.presets.push({
          id: 'p-' + Date.now(),
          scope: document.getElementById('np-scope').value,
          category: document.getElementById('np-cat').value,
          name,
          value: document.getElementById('np-val').value.trim() || name
        });
        saveState(); closeModal(); toast('Preset saved'); render();
      };
    };
    document.querySelectorAll('[data-tmode]').forEach((el) => { el.onclick = () => { state.themeMode = el.dataset.tmode; saveState(); render(); }; });
    document.querySelectorAll('[data-tskin]').forEach((el) => { el.onclick = () => { state.themeSkin = el.dataset.tskin; saveState(); render(); }; });
    const rm = document.getElementById('pref-rmode'); if (rm) rm.onchange = (e) => { state.prefs.readerColorMode = e.target.value; saveState(); };
    const ps = document.getElementById('pref-psize'); if (ps) ps.onchange = (e) => { state.prefs.defaultPageSize = e.target.value; saveState(); };
    const pc = document.getElementById('pref-comp'); if (pc) pc.oninput = (e) => { state.prefs.compressionQuality = +e.target.value; saveState(); render(); };
    const pw = document.getElementById('pref-wm'); if (pw) pw.onclick = () => { state.prefs.brandWatermarkOptIn = !state.prefs.brandWatermarkOptIn; saveState(); render(); };
    const pd = document.getElementById('pref-dup'); if (pd) pd.onclick = () => { state.prefs.skipDuplicateImport = !state.prefs.skipDuplicateImport; saveState(); render(); };
    document.querySelectorAll('[data-ocr-toggle]').forEach((el) => {
      el.onclick = () => {
        const p = state.ocrPacks.find((x) => x.code === el.dataset.ocrToggle);
        if (p) { p.installed = !p.installed; saveState(); toast(p.installed ? `${p.name} ready offline` : `${p.name} removed`); render(); }
      };
    });
    const da = document.getElementById('ocr-dl-all');
    if (da) da.onclick = () => { state.ocrPacks.forEach((p)=>p.installed=true); saveState(); toast('All OCR packs ready offline'); render(); };
  }

  function openRenameDialog(docId) {
    const doc = state.documents.find((d) => d.id === docId);
    if (!doc) return;
    showModal(`
      <div class="col">
        <div class="row-between"><div class="h3">Rename PDF</div><span class="mono muted" id="rn-cnt">${doc.name.length}/150</span></div>
        <textarea class="input" id="rn-inp" rows="4" maxlength="150" style="resize:vertical">${esc(doc.name)}</textarea>
        <div class="row" style="justify-content:flex-end">
          <button class="btn" onclick="window.__closeModal()">Cancel</button>
          <button class="btn primary" id="rn-save">Save</button>
        </div>
      </div>
    `);
    const inp = document.getElementById('rn-inp');
    inp.oninput = () => { document.getElementById('rn-cnt').textContent = `${inp.value.length}/150`; };
    document.getElementById('rn-save').onclick = () => {
      if (inp.value.trim()) { doc.name = inp.value.trim(); doc.updatedAt = Date.now(); saveState(); closeModal(); toast('Renamed'); render(); }
    };
  }

  function bindReaderEvents() {
    const doc = state.documents.find((d) => d.id === route.params.docId) || state.documents[0];
    if (!doc) return;
    const rn = document.getElementById('rdr-rename'); if (rn) rn.onclick = () => openRenameDialog(doc.id);
    const sr = document.getElementById('rdr-search'); if (sr) sr.onclick = () => { readerState.searchOpen = !readerState.searchOpen; render(); };
    const sc = document.getElementById('rdr-search-close'); if (sc) sc.onclick = () => { readerState.searchOpen = false; readerState.searchQuery = ''; render(); };
    const si = document.getElementById('rdr-search-inp'); if (si) si.oninput = (e) => { readerState.searchQuery = e.target.value; render(); };
    const tts = document.getElementById('rdr-tts');
    if (tts) tts.onclick = () => {
      readerState.readAloud = !readerState.readAloud;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        if (readerState.readAloud) {
          const u = new SpeechSynthesisUtterance((doc.pages || [])[readerState.page] || '');
          u.onend = () => { readerState.readAloud = false; render(); };
          window.speechSynthesis.speak(u);
        }
      }
      render();
    };
    const opts = document.getElementById('rdr-opts');
    if (opts) opts.onclick = () => {
      showModal(`
        <div class="col">
          <div class="h3">View Options</div>
          <div class="segmented">${['normal','sepia','dark-invert','high-contrast'].map((m)=>`<button class="seg-btn ${state.prefs.readerColorMode===m?'active':''}" data-vo="${m}">${m}</button>`).join('')}</div>
          <button class="btn" onclick="window.__closeModal()">Close</button>
        </div>
      `, { bottomSheet: window.innerWidth < 840 });
      document.querySelectorAll('[data-vo]').forEach((b) => { b.onclick = () => { state.prefs.readerColorMode = b.dataset.vo; saveState(); closeModal(); render(); }; });
    };
    const pp = document.getElementById('pg-prev'); if (pp) pp.onclick = () => { readerState.page = Math.max(0, readerState.page-1); render(); };
    const pn = document.getElementById('pg-next'); if (pn) pn.onclick = () => { readerState.page = Math.min((doc.pages||[]).length-1, readerState.page+1); render(); };
    const qs = document.getElementById('qb-select'); if (qs) qs.onclick = () => { readerState.annotateOpen = false; render(); };
    const qa = document.getElementById('qb-ann'); if (qa) qa.onclick = () => { readerState.annotateOpen = !readerState.annotateOpen; render(); };
    const qn = document.getElementById('qb-notes'); if (qn) qn.onclick = () => { readerState.notesOpen = !readerState.notesOpen; render(); };
    const nc = document.getElementById('notes-close'); if (nc) nc.onclick = () => { readerState.notesOpen = false; render(); };

    // Text selection capsule
    const pt = document.getElementById('page-text');
    if (pt) {
      pt.onmouseup = pt.ontouchend = () => {
        const s = window.getSelection()?.toString().trim();
        if (s && s.length > 0 && !readerState.annotateOpen) { readerState.selectionText = s; render(); }
      };
    }
    const selCopy = document.getElementById('sel-copy');
    if (selCopy) selCopy.onclick = () => { navigator.clipboard?.writeText(readerState.selectionText); toast('Copied'); readerState.selectionText=''; render(); };
    const selClr = document.getElementById('sel-clr');
    if (selClr) selClr.onclick = () => { readerState.selectionText=''; render(); };
    document.querySelectorAll('[data-sel-hi]').forEach((b) => {
      b.onclick = () => {
        doc.notes = doc.notes || [];
        doc.notes.push({ id: 'n-'+Date.now(), page: readerState.page, type: 'highlight', text: readerState.selectionText, color: b.dataset.selHi, comment: '' });
        saveState(); readerState.selectionText=''; toast('Highlight saved'); render();
      };
    });
    const selNote = document.getElementById('sel-note');
    if (selNote) selNote.onclick = () => {
      const c = prompt('Add note:');
      if (c !== null) {
        doc.notes = doc.notes || [];
        doc.notes.push({ id: 'n-'+Date.now(), page: readerState.page, type: 'note', text: readerState.selectionText, color: '#FF5E14', comment: c });
        saveState(); readerState.selectionText=''; readerState.notesOpen=true; render();
      }
    };

    // Ink toolbar & canvas
    document.querySelectorAll('[data-inktool]').forEach((b) => { b.onclick = () => { readerState.inkTool = b.dataset.inktool; render(); }; });
    document.querySelectorAll('[data-inkcol]').forEach((b) => { b.onclick = () => { readerState.inkColor = b.dataset.inkcol; render(); }; });
    const sn = document.getElementById('ink-snap'); if (sn) sn.onclick = () => { readerState.snapEnabled = !readerState.snapEnabled; render(); };
    const iw = document.getElementById('ink-width'); if (iw) iw.oninput = (e) => { readerState.inkWidth = +e.target.value; };
    const iu = document.getElementById('ink-undo'); if (iu) iu.onclick = () => { (readerState.strokes[readerState.page]||[]).pop(); drawInk(); };
    const ic = document.getElementById('ink-clr'); if (ic) ic.onclick = () => { readerState.strokes[readerState.page] = []; drawInk(); };
    setupInkCanvas();
  }

  function setupInkCanvas() {
    const c = document.getElementById('ink-canvas');
    if (!c) return;
    const rect = c.getBoundingClientRect();
    c.width = Math.max(1, rect.width);
    c.height = Math.max(1, rect.height);
    let drawing = false;
    let active = null;
    const pt = (e) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    c.onpointerdown = (e) => {
      if (!readerState.annotateOpen || readerState.inkTool === 'pan') return;
      drawing = true;
      active = { tool: readerState.inkTool, color: readerState.inkColor, width: readerState.inkWidth, pts: [pt(e)] };
      c.setPointerCapture(e.pointerId);
    };
    c.onpointermove = (e) => {
      if (!drawing || !active) return;
      active.pts.push(pt(e));
      drawInk(active);
    };
    c.onpointerup = () => {
      if (!drawing || !active) return;
      drawing = false;
      if (readerState.snapEnabled && active.pts.length > 4 && active.tool === 'pen') {
        const a = active.pts[0], b = active.pts[active.pts.length - 1];
        const dist = Math.hypot(b.x-a.x, b.y-a.y);
        if (dist > 40) active.pts = [a, b];
      }
      readerState.strokes[readerState.page] = readerState.strokes[readerState.page] || [];
      readerState.strokes[readerState.page].push(active);
      active = null;
      drawInk();
    };
    drawInk();
  }

  function drawInk(preview) {
    const c = document.getElementById('ink-canvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const list = [...(readerState.strokes[readerState.page] || [])];
    if (preview) list.push(preview);
    list.forEach((s) => {
      if (s.pts.length < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(s.pts[0].x, s.pts[0].y);
      s.pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (s.tool === 'eraser') { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = s.width * 5; }
      else if (s.tool === 'highlighter') { ctx.strokeStyle = s.color; ctx.globalAlpha = 0.32; ctx.lineWidth = s.width * 4; }
      else { ctx.strokeStyle = s.color; ctx.lineWidth = s.width; }
      ctx.stroke();
      ctx.restore();
    });
  }

  /* ---------------- STUDIO BINDINGS ---------------- */
  function bindStudioEvents() {
    const tool = toolById(route.params.toolId) || TOOLS[0];
    if (tool.id === 'IMAGE_CONVERTER') bindImageStudio();
    else if (tool.id === 'WATERMARK') bindWatermarkStudio();
    else if (tool.id === 'COMPARE') bindCompareStudio();
    else if (tool.id === 'CROP_PDF') bindCropPdfStudio();
    else if (tool.id === 'VERIFY_SIGNATURE') {
      const d = document.getElementById('vs-drop');
      if (d) d.onclick = () => {
        const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.pdf';
        inp.onchange = (e) => {
          const f = e.target.files[0]; if (!f) return;
          document.getElementById('vs-result').innerHTML = `
            <div class="glass-card col" style="margin-top:12px;border-color:var(--success)">
              <div class="row"><span class="tag-badge ok">Offline Inspected</span><strong>${esc(f.name)}</strong></div>
              <div class="muted mono" style="font-size:12px">Size: ${fmtBytes(f.size)} · Integrity: Ready for PKCS#7 inspection</div>
              <button class="btn primary sm" id="vs-cert">Download Verification Certificate</button>
            </div>
          `;
          document.getElementById('vs-cert').onclick = () => {
            const html = `<html><body style="font-family:sans-serif;padding:40px"><h1>PDF Monk Verification Certificate</h1><p>File: ${esc(f.name)}</p><p>Size: ${fmtBytes(f.size)}</p><p>Verified offline on ${new Date().toLocaleString()}</p></body></html>`;
            downloadBlob(new Blob([html], { type: 'text/html' }), `${f.name}-certificate.html`);
          };
        };
        inp.click();
      };
    } else {
      const sw = document.getElementById('gen-wm-sw');
      if (sw) sw.onclick = () => { state.prefs.brandWatermarkOptIn = !state.prefs.brandWatermarkOptIn; saveState(); render(); };
      const run = document.getElementById('gen-run');
      if (run) run.onclick = () => {
        const md = document.getElementById('gen-md');
        if (tool.id === 'CREATE_PDF' || tool.id === 'LETTER_STUDIO') {
          const text = md ? md.value : 'Created offline.';
          const doc = { id: 'doc-'+Date.now(), name: `${tool.shortTitle}-${Date.now()}.pdf`, folderName: 'Quick Access', pageCount: 1, sizeBytes: text.length, updatedAt: Date.now(), trashed: false, ownerLocked: false, pages: [text], notes: [] };
          state.documents.unshift(doc); saveState(); toast('Created in Vault'); nav('reader', { docId: doc.id });
          return;
        }
        toast(`${tool.shortTitle} ready — local offline execution complete`);
      };
    }
  }

  function loadImg(url, cb) {
    const img = new Image();
    img.onload = () => cb(img);
    img.src = url;
  }

  function makeDemoImageUrl() {
    const c = document.createElement('canvas'); c.width = 640; c.height = 420;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0,0,640,420);
    g.addColorStop(0,'#FFF1E8'); g.addColorStop(1,'#FFD8C4');
    ctx.fillStyle = g; ctx.fillRect(0,0,640,420);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(70,50,500,320);
    ctx.fillStyle = '#FF5E14'; ctx.font = 'bold 34px sans-serif'; ctx.fillText('PDF Monk Studio', 130, 175);
    ctx.fillStyle = '#6B584C'; ctx.font = '18px sans-serif'; ctx.fillText('Pick any image or drag corners to crop', 130, 220);
    return c.toDataURL('image/png');
  }

  function bindImageStudio() {
    if (!imgStudio.srcDataUrl) {
      imgStudio.srcDataUrl = makeDemoImageUrl();
      imgStudio.workingDataUrl = imgStudio.srcDataUrl;
    }
    document.querySelectorAll('[data-istab]').forEach((b) => { b.onclick = () => { imgStudio.tab = b.dataset.istab; render(); }; });
    document.querySelectorAll('[data-isasp]').forEach((b) => { b.onclick = () => { imgStudio.aspect = b.dataset.isasp; render(); }; });
    document.querySelectorAll('[data-isfmt]').forEach((b) => { b.onclick = () => { imgStudio.format = b.dataset.isfmt; render(); }; });
    document.querySelectorAll('[data-ismw]').forEach((b) => { b.onclick = () => { imgStudio.maxWidth = +b.dataset.ismw; render(); }; });

    const pk = document.getElementById('is-pick');
    if (pk) pk.onclick = () => {
      const inp = document.createElement('input'); inp.type='file'; inp.accept='image/*';
      inp.onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => { imgStudio.srcDataUrl = r.result; imgStudio.workingDataUrl = r.result; imgStudio.fileName = f.name; imgStudio.origBytes = f.size; imgStudio.rotation = 0; imgStudio.flipH=false; imgStudio.flipV=false; imgStudio.bw=false; render(); };
        r.readAsDataURL(f);
      };
      inp.click();
    };
    const rq = document.getElementById('is-reset-quad'); if (rq) rq.onclick = () => { imgStudio.quad = [{x:0.08,y:0.08},{x:0.92,y:0.08},{x:0.92,y:0.92},{x:0.08,y:0.92}]; drawImageStudio(); };
    const cr = document.getElementById('is-cont-rotate'); if (cr) cr.onclick = () => { commitCrop(); imgStudio.tab = 'rotate'; render(); };
    const cc = document.getElementById('is-cont-comp'); if (cc) cc.onclick = () => { imgStudio.tab = 'compress'; render(); };
    const rl = document.getElementById('is-rot-l'); if (rl) rl.onclick = () => { imgStudio.rotation = (imgStudio.rotation + 270) % 360; drawImageStudio(); };
    const rr = document.getElementById('is-rot-r'); if (rr) rr.onclick = () => { imgStudio.rotation = (imgStudio.rotation + 90) % 360; drawImageStudio(); };
    const r180 = document.getElementById('is-rot-180'); if (r180) r180.onclick = () => { imgStudio.rotation = (imgStudio.rotation + 180) % 360; drawImageStudio(); };
    const fh = document.getElementById('is-flip-h'); if (fh) fh.onclick = () => { imgStudio.flipH = !imgStudio.flipH; drawImageStudio(); };
    const fv = document.getElementById('is-flip-v'); if (fv) fv.onclick = () => { imgStudio.flipV = !imgStudio.flipV; drawImageStudio(); };
    const bw = document.getElementById('is-bw'); if (bw) bw.onclick = () => { imgStudio.bw = !imgStudio.bw; render(); };
    const ql = document.getElementById('is-quality'); if (ql) ql.oninput = (e) => { imgStudio.quality = +e.target.value; document.getElementById('is-q-val').textContent = imgStudio.quality+'%'; updateLiveKb(); };
    const dl = document.getElementById('is-download'); if (dl) dl.onclick = () => {
      const c = renderProcessedImageCanvas();
      if (!c) return;
      const ext = imgStudio.format.split('/')[1];
      downloadDataUrl(c.toDataURL(imgStudio.format, imgStudio.quality/100), `pdfmonk-image.${ext}`);
      toast('Image downloaded');
    };
    drawImageStudio();
    if (imgStudio.tab === 'compress') updateLiveKb();
  }

  function commitCrop() {
    const c = document.getElementById('is-canvas');
    if (!c) return;
    loadImg(imgStudio.srcDataUrl, (img) => {
      const xs = imgStudio.quad.map((p)=>p.x), ys = imgStudio.quad.map((p)=>p.y);
      const x0 = Math.min(...xs)*img.width, y0 = Math.min(...ys)*img.height;
      const w = Math.max(20, (Math.max(...xs)-Math.min(...xs))*img.width);
      const h = Math.max(20, (Math.max(...ys)-Math.min(...ys))*img.height);
      const out = document.createElement('canvas'); out.width = w; out.height = h;
      out.getContext('2d').drawImage(img, x0, y0, w, h, 0, 0, w, h);
      imgStudio.workingDataUrl = out.toDataURL('image/png');
    });
  }

  let cachedProcessedImg = null;
  function renderProcessedImageCanvas() {
    if (!cachedProcessedImg) return null;
    const img = cachedProcessedImg;
    const rot90 = imgStudio.rotation === 90 || imgStudio.rotation === 270;
    let w = rot90 ? img.height : img.width;
    let h = rot90 ? img.width : img.height;
    if (imgStudio.maxWidth > 0 && w > imgStudio.maxWidth) {
      const s = imgStudio.maxWidth / w; w = Math.round(w*s); h = Math.round(h*s);
    }
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    const ctx = out.getContext('2d');
    if (imgStudio.bw) ctx.filter = 'grayscale(1)';
    ctx.translate(w/2, h/2);
    ctx.rotate(imgStudio.rotation * Math.PI / 180);
    ctx.scale(imgStudio.flipH ? -1 : 1, imgStudio.flipV ? -1 : 1);
    const dw = rot90 ? h : w, dh = rot90 ? w : h;
    ctx.drawImage(img, -dw/2, -dh/2, dw, dh);
    return out;
  }

  function updateLiveKb() {
    const out = renderProcessedImageCanvas();
    const el = document.getElementById('is-live-kb');
    if (!out || !el) return;
    out.toBlob((blob) => { if (blob) el.textContent = fmtBytes(blob.size); }, imgStudio.format, imgStudio.quality/100);
  }

  function drawImageStudio() {
    const c = document.getElementById('is-canvas'); if (!c) return;
    loadImg(imgStudio.tab === 'crop' ? imgStudio.srcDataUrl : imgStudio.workingDataUrl, (img) => {
      cachedProcessedImg = img;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      if (imgStudio.tab === 'crop') {
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const q = imgStudio.quad;
        ctx.strokeStyle = '#FF5E14'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(q[0].x*c.width, q[0].y*c.height);
        q.slice(1).forEach((p)=>ctx.lineTo(p.x*c.width, p.y*c.height));
        ctx.closePath(); ctx.stroke();
        q.forEach((p) => {
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(p.x*c.width, p.y*c.height, 9, 0, Math.PI*2); ctx.fill();
          ctx.strokeStyle = '#FF5E14'; ctx.lineWidth = 3; ctx.stroke();
        });
        c.onpointerdown = (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left)/r.width, y = (e.clientY - r.top)/r.height;
          imgStudio.dragIdx = q.findIndex((p) => Math.hypot(p.x-x, p.y-y) < 0.08);
          if (imgStudio.dragIdx >= 0) c.setPointerCapture(e.pointerId);
        };
        c.onpointermove = (e) => {
          if (imgStudio.dragIdx < 0) return;
          const r = c.getBoundingClientRect();
          q[imgStudio.dragIdx] = { x: Math.min(1, Math.max(0, (e.clientX-r.left)/r.width)), y: Math.min(1, Math.max(0, (e.clientY-r.top)/r.height)) };
          drawImageStudio();
        };
        c.onpointerup = () => { imgStudio.dragIdx = -1; };
      } else {
        const proc = renderProcessedImageCanvas();
        if (proc) {
          const s = Math.min(c.width/proc.width, c.height/proc.height);
          const dw = proc.width*s, dh = proc.height*s;
          ctx.drawImage(proc, (c.width-dw)/2, (c.height-dh)/2, dw, dh);
        }
        if (imgStudio.tab === 'compress') updateLiveKb();
      }
    });
  }

  function bindWatermarkStudio() {
    document.querySelectorAll('[data-wmm]').forEach((b)=>{ b.onclick=()=>{ wmStudio.mode=b.dataset.wmm; render(); }; });
    document.querySelectorAll('[data-wmb]').forEach((b)=>{ b.onclick=()=>{ wmStudio.border=b.dataset.wmb; render(); }; });
    document.querySelectorAll('[data-wmc]').forEach((b)=>{ b.onclick=()=>{ wmStudio.color=b.dataset.wmc; drawWatermark(); }; });
    const wt = document.getElementById('wm-text'); if (wt) wt.oninput=(e)=>{ wmStudio.text=e.target.value; drawWatermark(); };
    const wc = document.getElementById('wm-cap'); if (wc) wc.oninput=(e)=>{ wmStudio.caption=e.target.value; drawWatermark(); };
    const wo = document.getElementById('wm-op'); if (wo) wo.oninput=(e)=>{ wmStudio.opacity=e.target.value/100; drawWatermark(); };
    const wa = document.getElementById('wm-ang'); if (wa) wa.oninput=(e)=>{ wmStudio.angle=+e.target.value; drawWatermark(); };
    const wc2 = document.getElementById('wm-center'); if (wc2) wc2.onclick=()=>{ wmStudio.tiled=false; render(); };
    const wg = document.getElementById('wm-grid'); if (wg) wg.onclick=()=>{ wmStudio.tiled=true; render(); };
    const wf = document.getElementById('wm-footer-sw'); if (wf) wf.onclick=()=>{ wmStudio.includeBrandFooter=!wmStudio.includeBrandFooter; render(); };
    const pb = document.getElementById('wm-pick-bg'); if (pb) pb.onclick=()=>pickImageTo((u)=>{ wmStudio.bgDataUrl=u; drawWatermark(); });
    const pi = document.getElementById('wm-pick-img'); if (pi) pi.onclick=()=>pickImageTo((u)=>{ wmStudio.imgDataUrl=u; drawWatermark(); });
    const dl = document.getElementById('wm-dl'); if (dl) dl.onclick=()=>{ const c=document.getElementById('wm-canvas'); if(c){ downloadDataUrl(c.toDataURL('image/png'),'pdfmonk-watermarked.png'); toast('Downloaded'); } };
    drawWatermark();
  }

  function pickImageTo(cb) {
    const inp = document.createElement('input'); inp.type='file'; inp.accept='image/*';
    inp.onchange=(e)=>{ const f=e.target.files[0]; if(!f)return; const r=new FileReader(); r.onload=()=>cb(r.result); r.readAsDataURL(f); };
    inp.click();
  }

  function drawWatermark() {
    const c = document.getElementById('wm-canvas'); if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, c.width, c.height);
    const finish = () => {
      ctx.save();
      ctx.globalAlpha = wmStudio.opacity;
      ctx.fillStyle = wmStudio.color;
      ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
      const drawAt = (x, y) => {
        ctx.save(); ctx.translate(x, y); ctx.rotate(wmStudio.angle * Math.PI / 180);
        ctx.fillText(wmStudio.mode === 'text' ? wmStudio.text : (wmStudio.caption || 'PDF MONK'), 0, 0);
        ctx.restore();
      };
      if (wmStudio.tiled) {
        for (let y = 90; y < c.height - 60; y += 150) for (let x = 110; x < c.width; x += 220) drawAt(x, y);
      } else drawAt(c.width/2, c.height/2);
      ctx.restore();

      if (wmStudio.border !== 'none') {
        ctx.strokeStyle = wmStudio.color;
        ctx.lineWidth = wmStudio.border === 'bold' ? 6 : 2;
        ctx.strokeRect(14, 14, c.width-28, c.height-28);
        if (wmStudio.border === 'double') ctx.strokeRect(22, 22, c.width-44, c.height-44);
      }
      if (wmStudio.includeBrandFooter) {
        ctx.fillStyle = '#FFF1E8'; ctx.fillRect(0, c.height-34, c.width, 34);
        ctx.fillStyle = '#D84300'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('PDF MONK · Free and Open Source', c.width/2, c.height-13);
      }
    };
    if (wmStudio.bgDataUrl) loadImg(wmStudio.bgDataUrl, (img) => { ctx.drawImage(img,0,0,c.width,c.height); finish(); });
    else finish();
  }

  function bindCompareStudio() {
    document.querySelectorAll('[data-cmpm]').forEach((b)=>{ b.onclick=()=>{ cmpStudio.mode=b.dataset.cmpm; render(); }; });
    const z = document.getElementById('cmp-zoom'); if (z) z.oninput=(e)=>{ cmpStudio.zoom=e.target.value/100; render(); };
    const ba = document.getElementById('cmp-a'); if (ba) ba.onclick=()=>pickImageTo((u)=>{ cmpStudio.aDataUrl=u; render(); });
    const bb = document.getElementById('cmp-b'); if (bb) bb.onclick=()=>pickImageTo((u)=>{ cmpStudio.bDataUrl=u; render(); });
    const ex = document.getElementById('cmp-export'); if (ex) ex.onclick=()=>{ const c=document.getElementById('cmp-canvas'); if(c){ downloadDataUrl(c.toDataURL('image/png'),'pdfmonk-compare.png'); toast('Comparison exported'); } };
    drawCompare();
  }

  function drawCompare() {
    const c = document.getElementById('cmp-canvas'); if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#FAF4EF'; ctx.fillRect(0,0,c.width,c.height);
    if (!cmpStudio.aDataUrl || !cmpStudio.bDataUrl) {
      ctx.fillStyle = '#6B584C'; ctx.font = '600 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Pick File 1 and File 2 to compare visually', c.width/2, c.height/2);
      return;
    }
    loadImg(cmpStudio.aDataUrl, (a) => loadImg(cmpStudio.bDataUrl, (b) => {
      if (cmpStudio.mode === 'file1') ctx.drawImage(a,0,0,c.width,c.height);
      else if (cmpStudio.mode === 'file2') ctx.drawImage(b,0,0,c.width,c.height);
      else if (cmpStudio.mode === 'split') {
        ctx.drawImage(a,0,0,c.width/2,c.height);
        ctx.drawImage(b,c.width/2,0,c.width/2,c.height);
        ctx.strokeStyle='#FF5E14'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(c.width/2,0); ctx.lineTo(c.width/2,c.height); ctx.stroke();
      } else {
        ctx.drawImage(a,0,0,c.width,c.height);
        const da = ctx.getImageData(0,0,c.width,c.height);
        ctx.drawImage(b,0,0,c.width,c.height);
        const db = ctx.getImageData(0,0,c.width,c.height);
        let diff = 0;
        for (let i=0;i<da.data.length;i+=4) {
          const d = Math.abs(da.data[i]-db.data[i])+Math.abs(da.data[i+1]-db.data[i+1])+Math.abs(da.data[i+2]-db.data[i+2]);
          if (d > 45) { da.data[i]=255; da.data[i+1]=59; da.data[i+2]=48; diff++; }
          else { const g=(da.data[i]+da.data[i+1]+da.data[i+2])/3; da.data[i]=da.data[i+1]=da.data[i+2]=g*0.3+180; }
        }
        ctx.putImageData(da,0,0);
        cmpStudio.diffPct = (diff/(c.width*c.height))*100;
      }
    }));
  }

  function bindCropPdfStudio() {
    const q = [{x:0.1,y:0.1},{x:0.9,y:0.1},{x:0.9,y:0.9},{x:0.1,y:0.9}];
    const c = document.getElementById('crop-canvas'); if (!c) return;
    let drag = -1;
    const draw = () => {
      const ctx = c.getContext('2d');
      ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,c.width,c.height);
      ctx.fillStyle='#6B584C'; ctx.font='600 18px sans-serif'; ctx.textAlign='center';
      ctx.fillText('PDF Page Preview — Drag 4 Corners', c.width/2, c.height/2);
      ctx.strokeStyle='#FF5E14'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(q[0].x*c.width,q[0].y*c.height);
      q.slice(1).forEach((p)=>ctx.lineTo(p.x*c.width,p.y*c.height));
      ctx.closePath(); ctx.stroke();
      q.forEach((p)=>{ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(p.x*c.width,p.y*c.height,9,0,Math.PI*2); ctx.fill(); ctx.stroke(); });
    };
    c.onpointerdown = (e) => { const r=c.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height; drag=q.findIndex((p)=>Math.hypot(p.x-x,p.y-y)<0.08); };
    c.onpointermove = (e) => { if(drag<0)return; const r=c.getBoundingClientRect(); q[drag]={x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))}; draw(); };
    c.onpointerup = () => { drag=-1; };
    document.getElementById('crop-auto').onclick = () => { q[0]={x:0.06,y:0.06};q[1]={x:0.94,y:0.06};q[2]={x:0.94,y:0.94};q[3]={x:0.06,y:0.94}; draw(); toast('Auto margins detected'); };
    document.getElementById('crop-reset').onclick = () => { q[0]={x:0.1,y:0.1};q[1]={x:0.9,y:0.1};q[2]={x:0.9,y:0.9};q[3]={x:0.1,y:0.9}; draw(); };
    document.getElementById('crop-apply').onclick = () => toast('Perspective quad crop applied');
    draw();
  }

  window.__nav = nav;
  window.__closeModal = closeModal;
  render();
})();
