/* ============================================
   SNEAKPEN — Editor Module
   Rich text + line counter for thermal paper
   ============================================ */

const SneakEditor = (() => {
    const MAX_LINES = 125;
    let editorEl = null;
    let onChangeCb = null;
    let debounce = null;

    function init(el, onChange) {
        editorEl = el;
        onChangeCb = onChange;
        editorEl.addEventListener('input', handleInput);
        editorEl.addEventListener('paste', handlePaste);
        editorEl.addEventListener('keydown', handleKey);
        document.addEventListener('selectionchange', syncToolbar);
    }

    function handleInput() {
        if (debounce) clearTimeout(debounce);
        debounce = setTimeout(() => {
            updateLineCount();
            if (onChangeCb) onChangeCb(getContent());
        }, 250);
    }

    function handlePaste(e) {
        e.preventDefault();
        const html = e.clipboardData.getData('text/html');
        const text = e.clipboardData.getData('text/plain');
        if (html) {
            const tmp = document.createElement('div');
            tmp.innerHTML = html;
            tmp.querySelectorAll('script,style,meta,link,img').forEach(n => n.remove());
            const allowed = new Set(['b','strong','i','em','u','s','strike','del','h1','h2','h3','p','br','ul','ol','li','hr','sub','sup','span','div']);
            tmp.querySelectorAll('*').forEach(n => {
                if (!allowed.has(n.tagName.toLowerCase())) { n.replaceWith(...n.childNodes); return; }
                [...n.attributes].forEach(a => { if (a.name !== 'style') n.removeAttribute(a.name); });
            });
            document.execCommand('insertHTML', false, tmp.innerHTML);
        } else if (text) {
            document.execCommand('insertText', false, text);
        }
    }

    function handleKey(e) {
        if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '  '); }
    }

    function syncToolbar() {
        if (!editorEl) return;
        const sel = window.getSelection();
        if (!sel.rangeCount || !editorEl.contains(sel.getRangeAt(0).commonAncestorContainer)) return;

        const cmds = ['bold','italic','underline','strikeThrough','insertUnorderedList','insertOrderedList'];
        cmds.forEach(c => {
            const btn = document.querySelector(`.toolbar-btn[data-command="${c}"]`);
            if (btn) btn.classList.toggle('active', document.queryCommandState(c));
        });

        const block = document.queryCommandValue('formatBlock');
        const sel2 = document.getElementById('heading-select');
        if (sel2) sel2.value = ['h1','h2','h3'].includes(block) ? block : 'p';
    }

    // --- Line counter ---
    // Estimate lines based on content height vs thermal paper line height
    function updateLineCount() {
        const content = getContent();
        // Rough estimate: count <br>, <p>, <div>, <li>, <h1-h3>, <hr> as line breaks
        // Plus estimate text wrapping for 40mm paper
        let lines = 0;
        if (!content || content === '<br>' || content === '<div><br></div>') {
            lines = 0;
        } else {
            const tmp = document.createElement('div');
            tmp.innerHTML = content;
            const text = tmp.textContent || '';
            // Each line on thermal paper (40mm - 4mm padding = 36mm usable)
            // At 6px font, roughly 40-50 chars per line
            const charsPerLine = 45;
            const paragraphs = text.split(/\n+/);
            paragraphs.forEach(p => {
                if (p.trim().length === 0) { lines++; return; }
                lines += Math.max(1, Math.ceil(p.length / charsPerLine));
            });
            // Also count block elements
            const blocks = tmp.querySelectorAll('h1,h2,h3,hr').length;
            lines += blocks;
        }

        lines = Math.max(0, Math.min(lines, 999));

        const pct = Math.min(100, Math.round((lines / MAX_LINES) * 100));
        const fill = document.getElementById('line-counter-fill');
        const text = document.getElementById('line-counter-text');

        if (fill) {
            fill.style.width = pct + '%';
            fill.classList.remove('warn', 'full');
            if (pct >= 100) fill.classList.add('full');
            else if (pct >= 80) fill.classList.add('warn');
        }
        if (text) text.textContent = `${lines} / ${MAX_LINES}`;
    }

    // --- Commands ---
    function execCommand(cmd, val) { editorEl.focus(); document.execCommand(cmd, false, val || null); handleInput(); }
    function formatBlock(tag) { editorEl.focus(); document.execCommand('formatBlock', false, tag === 'p' ? 'div' : tag); handleInput(); }
    function insertHTML(html) { editorEl.focus(); document.execCommand('insertHTML', false, html); handleInput(); }

    function getContent() { return editorEl ? editorEl.innerHTML : ''; }
    function setContent(html) { if (editorEl) editorEl.innerHTML = html || ''; updateLineCount(); }
    function focus() { if (editorEl) editorEl.focus(); }

    function destroy() {
        if (editorEl) { editorEl.removeEventListener('input', handleInput); editorEl.removeEventListener('paste', handlePaste); editorEl.removeEventListener('keydown', handleKey); }
        document.removeEventListener('selectionchange', syncToolbar);
        if (debounce) clearTimeout(debounce);
    }

    return { init, execCommand, formatBlock, insertHTML, getContent, setContent, focus, destroy, updateLineCount };
})();
