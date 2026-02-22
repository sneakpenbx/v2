/* ============================================
   SNEAKPEN — Main App Controller
   Navigation, i18n, templates, events
   ============================================ */

// ---- i18n strings ----
const I18N = {
    fr: {
        'home.title': 'Tes notes, prêtes à imprimer',
        'home.subtitle': 'Crée des fiches compactes et exporte-les en PDF pour ton SneakPen.',
        'home.search': 'Rechercher...',
        'home.notes': 'Mes notes',
        'home.templates': 'Templates',
        'home.empty_title': 'Aucune note',
        'home.empty_desc': 'Crée ta première fiche pour commencer.',
        'editor.lines': 'Lignes',
        'editor.edit': 'Éditer',
        'editor.preview': 'Aperçu',
        'editor.duplicate': 'Dupliquer',
        'editor.export_json': 'Exporter JSON',
        'editor.delete': 'Supprimer',
        'settings.title': 'Paramètres',
        'settings.appearance': 'Apparence',
        'settings.dark_mode': 'Mode sombre',
        'settings.language': 'Langue',
        'settings.defaults': 'Valeurs par défaut',
        'settings.font_size': 'Taille de police',
        'settings.columns': 'Colonnes',
        'settings.data': 'Données',
        'settings.storage': 'Stockage',
        'settings.export_all': 'Exporter tout',
        'settings.import': 'Importer',
        'settings.clear_all': 'Tout effacer',
        'settings.install': "Installer l'app",
        'math.title': 'Insérer une formule',
        'math.input_label': 'Code LaTeX',
        'math.preview_label': 'Aperçu',
        'math.snippets_label': 'Raccourcis',
        'math.insert_inline': 'En ligne',
        'math.insert_block': 'En bloc',
        'common.cancel': 'Annuler',
        'common.confirm': 'Confirmer',
        'common.generating': 'Génération du PDF...',
        'tpl.math': 'Maths',
        'tpl.math_desc': 'Formules, théorèmes, identités',
        'tpl.physics': 'Physique',
        'tpl.physics_desc': 'Lois, constantes, unités',
        'tpl.history': 'Histoire',
        'tpl.history_desc': 'Dates, événements, chronologie',
        'tpl.vocab': 'Vocabulaire',
        'tpl.vocab_desc': 'Mots, définitions, langues',
        'tpl.chemistry': 'Chimie',
        'tpl.chemistry_desc': 'Réactions, éléments, équations',
        'tpl.blank': 'Vide',
        'tpl.blank_desc': 'Commence de zéro',
    },
    en: {
        'home.title': 'Your notes, ready to print',
        'home.subtitle': 'Create compact notes and export them as PDF for your SneakPen.',
        'home.search': 'Search...',
        'home.notes': 'My notes',
        'home.templates': 'Templates',
        'home.empty_title': 'No notes yet',
        'home.empty_desc': 'Create your first note to get started.',
        'editor.lines': 'Lines',
        'editor.edit': 'Edit',
        'editor.preview': 'Preview',
        'editor.duplicate': 'Duplicate',
        'editor.export_json': 'Export JSON',
        'editor.delete': 'Delete',
        'settings.title': 'Settings',
        'settings.appearance': 'Appearance',
        'settings.dark_mode': 'Dark mode',
        'settings.language': 'Language',
        'settings.defaults': 'Defaults',
        'settings.font_size': 'Font size',
        'settings.columns': 'Columns',
        'settings.data': 'Data',
        'settings.storage': 'Storage',
        'settings.export_all': 'Export all',
        'settings.import': 'Import',
        'settings.clear_all': 'Clear all',
        'settings.install': 'Install app',
        'math.title': 'Insert formula',
        'math.input_label': 'LaTeX code',
        'math.preview_label': 'Preview',
        'math.snippets_label': 'Shortcuts',
        'math.insert_inline': 'Inline',
        'math.insert_block': 'Block',
        'common.cancel': 'Cancel',
        'common.confirm': 'Confirm',
        'common.generating': 'Generating PDF...',
        'tpl.math': 'Math',
        'tpl.math_desc': 'Formulas, theorems, identities',
        'tpl.physics': 'Physics',
        'tpl.physics_desc': 'Laws, constants, units',
        'tpl.history': 'History',
        'tpl.history_desc': 'Dates, events, timeline',
        'tpl.vocab': 'Vocabulary',
        'tpl.vocab_desc': 'Words, definitions, languages',
        'tpl.chemistry': 'Chemistry',
        'tpl.chemistry_desc': 'Reactions, elements, equations',
        'tpl.blank': 'Blank',
        'tpl.blank_desc': 'Start from scratch',
    }
};

// ---- Template content ----
const TEMPLATES = {
    math: `<h1>Formules Mathématiques</h1>
<h2>Identités remarquables</h2>
<p>$(a+b)^2 = a^2 + 2ab + b^2$</p>
<p>$(a-b)^2 = a^2 - 2ab + b^2$</p>
<p>$(a+b)(a-b) = a^2 - b^2$</p>
<h2>Dérivées</h2>
<p>$(x^n)' = nx^{n-1}$</p>
<p>$(e^x)' = e^x$</p>
<p>$(\\ln x)' = \\frac{1}{x}$</p>
<p>$(\\sin x)' = \\cos x$</p>
<p>$(\\cos x)' = -\\sin x$</p>
<h2>Intégrales</h2>
<p>$\\int x^n dx = \\frac{x^{n+1}}{n+1} + C$</p>
<p>$\\int e^x dx = e^x + C$</p>
<p>$\\int \\frac{1}{x} dx = \\ln|x| + C$</p>`,

    physics: `<h1>Physique</h1>
<h2>Mécanique</h2>
<p>$F = ma$ (Newton)</p>
<p>$E_c = \\frac{1}{2}mv^2$</p>
<p>$E_p = mgh$</p>
<p>$p = mv$</p>
<h2>Électricité</h2>
<p>$U = RI$ (Ohm)</p>
<p>$P = UI$</p>
<p>$F = k\\frac{q_1 q_2}{r^2}$ (Coulomb)</p>
<h2>Constantes</h2>
<p>$c = 3 \\times 10^8$ m/s</p>
<p>$g = 9.81$ m/s²</p>
<p>$h = 6.626 \\times 10^{-34}$ J·s</p>`,

    history: `<h1>Dates clés</h1>
<h2>Antiquité</h2>
<p><b>-753</b> — Fondation de Rome</p>
<p><b>-509</b> — République romaine</p>
<p><b>-27</b> — Empire romain</p>
<h2>Moyen Âge</h2>
<p><b>476</b> — Chute de Rome</p>
<p><b>800</b> — Couronnement de Charlemagne</p>
<p><b>1453</b> — Chute de Constantinople</p>
<h2>Époque moderne</h2>
<p><b>1789</b> — Révolution française</p>
<p><b>1804</b> — Napoléon empereur</p>
<p><b>1914-1918</b> — Première Guerre mondiale</p>
<p><b>1939-1945</b> — Seconde Guerre mondiale</p>`,

    vocab: `<h1>Vocabulaire</h1>
<h2>Mots clés</h2>
<p><b>Ubiquitous</b> — présent partout</p>
<p><b>Ephemeral</b> — éphémère, de courte durée</p>
<p><b>Pragmatic</b> — pragmatique, pratique</p>
<p><b>Resilient</b> — résilient, qui rebondit</p>
<p><b>Ambiguous</b> — ambigu, à double sens</p>
<h2>Expressions</h2>
<p><b>Break the ice</b> — briser la glace</p>
<p><b>Hit the nail on the head</b> — mettre le doigt dessus</p>
<p><b>A blessing in disguise</b> — un mal pour un bien</p>`,

    chemistry: `<h1>Chimie</h1>
<h2>Réactions</h2>
<p>Combustion: $C_xH_y + O_2 \\to CO_2 + H_2O$</p>
<p>Acide-base: $HA + B \\to A^- + BH^+$</p>
<h2>Formules</h2>
<p>$pH = -\\log[H^+]$</p>
<p>$pOH = -\\log[OH^-]$</p>
<p>$pH + pOH = 14$</p>
<p>$n = \\frac{m}{M}$ (quantité de matière)</p>
<p>$C = \\frac{n}{V}$ (concentration)</p>
<h2>Constantes</h2>
<p>$N_A = 6.022 \\times 10^{23}$ mol⁻¹</p>
<p>$R = 8.314$ J/(mol·K)</p>`,

    blank: ''
};

// ---- App State ----
const state = {
    view: 'home',
    sheet: null,
    dirty: false,
    autoSave: null,
    lang: 'fr',
    search: '',
    zoom: 100
};

// ---- Init ----
function initApp() {
    const settings = SneakStorage.getSettings();
    state.lang = settings.lang || 'fr';
    applyTheme(settings.theme);
    applyLang(state.lang);

    SneakEditor.init(document.getElementById('editor'), onEditorChange);
    SneakMath.init();

    wireHome();
    wireEditor();
    wireZoom();
    wireSettings();
    wirePWA();
    renderSheets();

    window.addEventListener('beforeunload', () => { if (state.sheet && state.dirty) saveSheet(); });
}

// ---- Navigation ----
function nav(view) {
    if (state.view === 'editor' && state.sheet && state.dirty) saveSheet();
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const el = document.getElementById('view-' + view);
    if (el) { el.classList.add('active'); state.view = view; }
    if (view === 'home') renderSheets();
    if (view === 'settings') loadSettings();
}

// ---- i18n ----
function applyLang(lang) {
    state.lang = lang;
    document.getElementById('lang-label').textContent = lang.toUpperCase();
    const strings = I18N[lang] || I18N.fr;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (strings[key]) el.textContent = strings[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (strings[key]) el.placeholder = strings[key];
    });
}

function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t || 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#0F1219' : '#FFFFFF';
}

// ---- HOME ----
function wireHome() {
    document.getElementById('btn-new-sheet').addEventListener('click', () => {
        const s = SneakStorage.createSheet(state.lang === 'en' ? 'Untitled' : 'Sans titre');
        openSheet(s.id);
    });
    document.getElementById('btn-settings').addEventListener('click', () => nav('settings'));
    document.getElementById('search-input').addEventListener('input', e => {
        state.search = e.target.value.toLowerCase().trim();
        renderSheets();
    });
    document.getElementById('btn-lang').addEventListener('click', () => {
        const s = SneakStorage.getSettings();
        s.lang = s.lang === 'fr' ? 'en' : 'fr';
        SneakStorage.saveSettings(s);
        applyLang(s.lang);
    });

    // Home tabs
    document.querySelectorAll('.home-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.home-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.home-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('panel-' + tab.dataset.hometab)?.classList.add('active');
        });
    });

    // Template cards
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', () => {
            const key = card.dataset.template;
            const content = TEMPLATES[key] || '';
            const names = { math: 'Maths', physics: 'Physique', history: 'Histoire', vocab: 'Vocabulaire', chemistry: 'Chimie', blank: '' };
            const title = names[key] || (state.lang === 'en' ? 'Untitled' : 'Sans titre');
            const s = SneakStorage.createSheet(title, content);
            openSheet(s.id);
        });
    });
}

function renderSheets() {
    const grid = document.getElementById('sheets-grid');
    const empty = document.getElementById('empty-state');
    let sheets = SneakStorage.getAllSheets();
    if (state.search) sheets = sheets.filter(s => s.title.toLowerCase().includes(state.search));
    sheets.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    if (!sheets.length && !state.search) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';

    grid.innerHTML = sheets.map(s => `
        <div class="sheet-card" data-id="${s.id}">
            <div class="sheet-card-info">
                <div class="sheet-card-title">${esc(s.title)}</div>
                <div class="sheet-card-meta">${fmtDate(s.updatedAt)}</div>
            </div>
            <div class="sheet-card-actions">
                <button class="btn-icon btn-dup" data-id="${s.id}" aria-label="Duplicate">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button class="btn-icon btn-del" data-id="${s.id}" aria-label="Delete">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
            </div>
        </div>`).join('');

    grid.querySelectorAll('.sheet-card').forEach(card => {
        card.addEventListener('click', e => { if (!e.target.closest('.sheet-card-actions')) openSheet(card.dataset.id); });
    });
    grid.querySelectorAll('.btn-dup').forEach(b => {
        b.addEventListener('click', e => {
            e.stopPropagation();
            SneakStorage.duplicateSheet(b.dataset.id);
            showToast(state.lang === 'en' ? 'Duplicated' : 'Dupliqué');
            renderSheets();
        });
    });
    grid.querySelectorAll('.btn-del').forEach(b => {
        b.addEventListener('click', e => {
            e.stopPropagation();
            confirm(state.lang === 'en' ? 'Delete this note?' : 'Supprimer cette note ?',
                state.lang === 'en' ? 'This cannot be undone.' : 'Cette action est irréversible.', () => {
                    SneakStorage.deleteSheet(b.dataset.id);
                    showToast(state.lang === 'en' ? 'Deleted' : 'Supprimé');
                    renderSheets();
                });
        });
    });
}

// ---- EDITOR ----
function wireEditor() {
    document.getElementById('btn-back').addEventListener('click', () => nav('home'));

    const title = document.getElementById('sheet-title');
    title.addEventListener('input', () => {
        if (state.sheet) { state.sheet.title = title.value || (state.lang === 'en' ? 'Untitled' : 'Sans titre'); markDirty(); }
    });

    document.getElementById('btn-export-pdf').addEventListener('click', () => {
        if (state.sheet) { saveSheet(); SneakPDF.exportToPDF(state.sheet); }
    });

    // Dropdown menu
    const menuBtn = document.getElementById('btn-sheet-menu');
    const dropdown = document.getElementById('sheet-menu-dropdown');
    menuBtn.addEventListener('click', e => { e.stopPropagation(); dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none'; });
    document.addEventListener('click', () => { dropdown.style.display = 'none'; });

    dropdown.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', e => {
            e.stopPropagation(); dropdown.style.display = 'none';
            const action = item.dataset.action;
            if (action === 'duplicate' && state.sheet) {
                saveSheet();
                const ns = SneakStorage.duplicateSheet(state.sheet.id);
                if (ns) { showToast(state.lang === 'en' ? 'Duplicated' : 'Dupliqué'); openSheet(ns.id); }
            } else if (action === 'export-json' && state.sheet) {
                saveSheet();
                const json = SneakStorage.exportSheetJSON(state.sheet.id);
                if (json) dl(json, state.sheet.title + '.json', 'application/json');
            } else if (action === 'delete') {
                confirm(state.lang === 'en' ? 'Delete?' : 'Supprimer ?',
                    state.lang === 'en' ? 'This cannot be undone.' : 'Irréversible.', () => {
                        SneakStorage.deleteSheet(state.sheet.id);
                        showToast(state.lang === 'en' ? 'Deleted' : 'Supprimé');
                        nav('home');
                    });
            }
        });
    });

    // Toolbar
    document.querySelectorAll('.toolbar-btn[data-command]').forEach(btn => {
        btn.addEventListener('click', () => SneakEditor.execCommand(btn.dataset.command));
    });
    document.getElementById('heading-select').addEventListener('change', e => SneakEditor.formatBlock(e.target.value));
    document.getElementById('btn-insert-math').addEventListener('click', () => SneakMath.openModal());

    // Font size
    const slider = document.getElementById('font-size-slider');
    const sizeLabel = document.getElementById('font-size-value');
    slider.addEventListener('input', () => {
        const v = parseFloat(slider.value);
        sizeLabel.textContent = v + 'px';
        if (state.sheet) { state.sheet.settings.fontSize = v; markDirty(); updatePreview(); }
    });

    // Columns
    document.querySelectorAll('.seg-btn[data-cols]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.seg-btn[data-cols]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (state.sheet) { state.sheet.settings.columns = parseInt(btn.dataset.cols); markDirty(); updatePreview(); }
        });
    });

    // Tabs (mobile)
    document.querySelectorAll('.editor-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.editor-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const ep = document.getElementById('editor-pane');
            const pp = document.getElementById('preview-pane');
            if (tab.dataset.tab === 'edit') { ep.classList.add('active'); pp.classList.remove('active'); }
            else { ep.classList.remove('active'); pp.classList.add('active'); updatePreview(); }
        });
    });
}

function openSheet(id) {
    const s = SneakStorage.getSheet(id); if (!s) return;
    state.sheet = s; state.dirty = false;
    document.getElementById('sheet-title').value = s.title;
    SneakEditor.setContent(s.content);

    document.getElementById('font-size-slider').value = s.settings.fontSize;
    document.getElementById('font-size-value').textContent = s.settings.fontSize + 'px';
    document.querySelectorAll('.seg-btn[data-cols]').forEach(b => b.classList.toggle('active', parseInt(b.dataset.cols) === s.settings.columns));

    updateSaveIndicator(true);
    setZoom(100);
    nav('editor');
    setTimeout(() => updatePreview(), 80);
}

function onEditorChange(content) {
    if (state.sheet) { state.sheet.content = content; markDirty(); updatePreview(); }
}

function markDirty() {
    state.dirty = true; updateSaveIndicator(false);
    if (state.autoSave) clearTimeout(state.autoSave);
    state.autoSave = setTimeout(saveSheet, 2000);
}

function saveSheet() {
    if (!state.sheet) return;
    state.sheet.content = SneakEditor.getContent();
    SneakStorage.saveSheet(state.sheet);
    state.dirty = false; updateSaveIndicator(true);
}

function updateSaveIndicator(saved) {
    const el = document.getElementById('save-indicator');
    el.className = 'save-dot-wrap ' + (saved ? 'saved' : 'unsaved');
}

function updatePreview() {
    if (!state.sheet) return;
    const pc = document.getElementById('preview-content');
    const pp = document.getElementById('preview-paper');
    pc.innerHTML = SneakEditor.getContent();
    pc.style.fontSize = (state.sheet.settings.fontSize || 6) + 'px';
    pc.style.columnCount = state.sheet.settings.columns || 1;
    SneakMath.renderMathInElement(pc);
}

// ---- ZOOM (desktop preview) ----
function wireZoom() {
    document.getElementById('btn-zoom-in').addEventListener('click', () => setZoom(state.zoom + 25));
    document.getElementById('btn-zoom-out').addEventListener('click', () => setZoom(state.zoom - 25));
    document.getElementById('btn-zoom-reset').addEventListener('click', () => setZoom(100));
}

function setZoom(level) {
    state.zoom = Math.max(50, Math.min(300, level));
    document.getElementById('zoom-level').textContent = state.zoom + '%';
    document.getElementById('preview-paper').style.zoom = state.zoom / 100;
}

// ---- SETTINGS ----
function wireSettings() {
    document.getElementById('btn-back-settings').addEventListener('click', () => nav('home'));

    document.getElementById('toggle-theme').addEventListener('change', e => {
        const t = e.target.checked ? 'dark' : 'light';
        applyTheme(t);
        const s = SneakStorage.getSettings(); s.theme = t; SneakStorage.saveSettings(s);
    });

    document.getElementById('setting-lang').addEventListener('change', e => {
        const s = SneakStorage.getSettings(); s.lang = e.target.value; SneakStorage.saveSettings(s);
        applyLang(s.lang);
    });

    document.getElementById('default-font-size').addEventListener('change', e => {
        const s = SneakStorage.getSettings(); s.defaultFontSize = parseInt(e.target.value); SneakStorage.saveSettings(s);
    });
    document.getElementById('default-columns').addEventListener('change', e => {
        const s = SneakStorage.getSettings(); s.defaultColumns = parseInt(e.target.value); SneakStorage.saveSettings(s);
    });

    document.getElementById('btn-export-all').addEventListener('click', () => {
        dl(SneakStorage.exportAll(), 'sneakpen-backup.json', 'application/json');
        showToast(state.lang === 'en' ? 'Backup downloaded' : 'Backup téléchargé');
    });

    const importInput = document.getElementById('import-file-input');
    document.getElementById('btn-import').addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = ev => {
            const n = SneakStorage.importSheets(ev.target.result);
            showToast(n >= 0 ? `${n} note(s) importée(s)` : 'Erreur de format', n >= 0 ? 'success' : 'error');
            renderSheets();
        };
        r.readAsText(f); importInput.value = '';
    });

    document.getElementById('btn-clear-all').addEventListener('click', () => {
        confirm(state.lang === 'en' ? 'Clear all data?' : 'Tout effacer ?',
            state.lang === 'en' ? 'All notes will be permanently deleted.' : 'Toutes les notes seront supprimées.',
            () => { SneakStorage.clearAll(); showToast(state.lang === 'en' ? 'All data cleared' : 'Données effacées'); loadSettings(); });
    });

    document.getElementById('btn-install-pwa').addEventListener('click', handleInstall);
}

function loadSettings() {
    const s = SneakStorage.getSettings();
    document.getElementById('toggle-theme').checked = s.theme === 'dark';
    document.getElementById('setting-lang').value = s.lang || 'fr';
    document.getElementById('default-font-size').value = s.defaultFontSize;
    document.getElementById('default-columns').value = s.defaultColumns;
    const u = SneakStorage.getStorageUsage();
    document.getElementById('storage-usage').textContent = `${u.text} (${u.pct}%)`;
}

// ---- PWA ----
let deferredPrompt = null;
function wirePWA() {
    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault(); deferredPrompt = e;
        document.getElementById('btn-install-pwa').style.display = 'inline-flex';
    });
    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        document.getElementById('btn-install-pwa').style.display = 'none';
    });
}
function handleInstall() {
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.then(() => { deferredPrompt = null; }); }
}

// ---- Confirm dialog ----
function confirm(title, msg, onOk) {
    const m = document.getElementById('confirm-modal');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    m.style.display = 'flex';

    const ok = document.getElementById('btn-confirm-ok');
    const cancel = document.getElementById('btn-confirm-cancel');
    const bg = m.querySelector('.modal-backdrop');

    function close() {
        m.style.display = 'none';
        ok.removeEventListener('click', onConfirm);
        cancel.removeEventListener('click', close);
        bg.removeEventListener('click', close);
    }
    function onConfirm() { close(); if (onOk) onOk(); }

    ok.addEventListener('click', onConfirm);
    cancel.addEventListener('click', close);
    bg.addEventListener('click', close);
}

// ---- Utilities ----
function dl(content, name, mime) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: mime }));
    a.download = name; document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(a.href);
}

function fmtDate(iso) {
    try {
        const d = new Date(iso), now = new Date(), diff = now - d;
        if (diff < 60000) return state.lang === 'en' ? 'Just now' : "À l'instant";
        if (diff < 3600000) return Math.floor(diff / 60000) + ' min';
        if (diff < 86400000) return Math.floor(diff / 3600000) + ' h';
        if (diff < 604800000) return Math.floor(diff / 86400000) + (state.lang === 'en' ? ' d' : ' j');
        return d.toLocaleDateString(state.lang === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'short' });
    } catch { return ''; }
}

function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

// ---- Toast ----
function showToast(msg, type) {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = 'toast' + (type ? ' toast-' + type : '');
    t.textContent = msg; c.appendChild(t);
    setTimeout(() => { t.classList.add('toast-out'); setTimeout(() => t.remove(), 300); }, 2500);
}

// ---- Boot ----
document.addEventListener('DOMContentLoaded', initApp);
