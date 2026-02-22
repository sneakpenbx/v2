/* ============================================
   SNEAKPEN — Storage Module
   localStorage CRUD + templates + i18n prefs
   ============================================ */

const SneakStorage = (() => {
    const KEYS = {
        INDEX: 'sp_index',
        SHEET: 'sp_sheet_',
        SETTINGS: 'sp_settings',
        VERSION: 'sp_version'
    };
    const VER = '2.0';

    function init() {
        if (!localStorage.getItem(KEYS.VERSION)) localStorage.setItem(KEYS.VERSION, VER);
        if (!localStorage.getItem(KEYS.INDEX)) localStorage.setItem(KEYS.INDEX, '[]');
        if (!localStorage.getItem(KEYS.SETTINGS)) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(defaults()));
    }

    function defaults() {
        return {
            theme: 'light',
            lang: 'fr',
            defaultFontSize: 6,
            defaultColumns: 1,
        };
    }

    function uid() { return 's_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7); }

    // --- Index (lightweight metadata list) ---
    function idx()  { try { return JSON.parse(localStorage.getItem(KEYS.INDEX)) || []; } catch { return []; } }
    function saveIdx(i) { localStorage.setItem(KEYS.INDEX, JSON.stringify(i)); }

    // --- Sheets ---
    function getAllSheets() { return idx(); }

    function getSheet(id) {
        try { const d = localStorage.getItem(KEYS.SHEET + id); return d ? JSON.parse(d) : null; } catch { return null; }
    }

    function createSheet(title, content) {
        const s = getSettings();
        const id = uid();
        const now = new Date().toISOString();
        const sheet = {
            id, title: title || 'Sans titre', content: content || '',
            settings: { fontSize: s.defaultFontSize, columns: s.defaultColumns },
            createdAt: now, updatedAt: now
        };
        localStorage.setItem(KEYS.SHEET + id, JSON.stringify(sheet));
        const i = idx(); i.unshift({ id, title: sheet.title, updatedAt: now }); saveIdx(i);
        return sheet;
    }

    function saveSheet(sheet) {
        if (!sheet?.id) return false;
        sheet.updatedAt = new Date().toISOString();
        localStorage.setItem(KEYS.SHEET + sheet.id, JSON.stringify(sheet));
        const i = idx(); const ix = i.findIndex(x => x.id === sheet.id);
        const meta = { id: sheet.id, title: sheet.title, updatedAt: sheet.updatedAt };
        if (ix >= 0) i[ix] = meta; else i.unshift(meta);
        saveIdx(i); return true;
    }

    function deleteSheet(id) {
        localStorage.removeItem(KEYS.SHEET + id);
        saveIdx(idx().filter(x => x.id !== id));
    }

    function duplicateSheet(id) {
        const o = getSheet(id); if (!o) return null;
        const n = createSheet(o.title + ' (copie)', o.content);
        n.settings = { ...o.settings }; saveSheet(n); return n;
    }

    // --- Settings ---
    function getSettings() {
        try { return JSON.parse(localStorage.getItem(KEYS.SETTINGS)) || defaults(); } catch { return defaults(); }
    }
    function saveSettings(s) { localStorage.setItem(KEYS.SETTINGS, JSON.stringify(s)); }

    // --- Import / Export ---
    function exportAll() {
        const sheets = idx().map(m => getSheet(m.id)).filter(Boolean);
        return JSON.stringify({ version: VER, exportedAt: new Date().toISOString(), sheets }, null, 2);
    }

    function importSheets(json) {
        try {
            const d = JSON.parse(json);
            if (!Array.isArray(d.sheets)) return -1;
            let n = 0;
            d.sheets.forEach(s => {
                if (s.content !== undefined) {
                    const ns = createSheet(s.title || 'Import', s.content);
                    if (s.settings) { ns.settings = { ...ns.settings, ...s.settings }; saveSheet(ns); }
                    n++;
                }
            });
            return n;
        } catch { return -1; }
    }

    function exportSheetJSON(id) {
        const s = getSheet(id); return s ? JSON.stringify(s, null, 2) : null;
    }

    function getStorageUsage() {
        let t = 0;
        for (const k in localStorage) {
            if (localStorage.hasOwnProperty(k) && k.startsWith('sp_')) t += localStorage.getItem(k).length * 2;
        }
        const mb = t / (1024 * 1024);
        return { bytes: t, text: mb < 0.01 ? (t / 1024).toFixed(1) + ' Ko' : mb.toFixed(2) + ' Mo', pct: Math.round((t / (5 * 1024 * 1024)) * 100) };
    }

    function clearAll() {
        const keys = [];
        for (const k in localStorage) { if (localStorage.hasOwnProperty(k) && k.startsWith('sp_')) keys.push(k); }
        keys.forEach(k => localStorage.removeItem(k));
        init();
    }

    init();

    return {
        getAllSheets, getSheet, createSheet, saveSheet, deleteSheet, duplicateSheet,
        getSettings, saveSettings,
        exportAll, importSheets, exportSheetJSON, getStorageUsage, clearAll
    };
})();
