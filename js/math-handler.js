/* ============================================
   SNEAKPEN — Math Handler
   KaTeX integration + formula modal
   ============================================ */

const SneakMath = (() => {
    let modal, input, preview;
    let debounce = null;

    function init() {
        modal = document.getElementById('math-modal');
        input = document.getElementById('math-input');
        preview = document.getElementById('math-preview');

        // Live preview
        input.addEventListener('input', () => {
            if (debounce) clearTimeout(debounce);
            debounce = setTimeout(updatePreview, 120);
        });

        // Snippet tabs
        document.querySelectorAll('.snippet-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.snippet-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.snippet-panel').forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                const panel = document.querySelector(`.snippet-panel[data-panel="${tab.dataset.cat}"]`);
                if (panel) panel.classList.add('active');
            });
        });

        // Snippet chips
        document.querySelectorAll('.chip[data-latex]').forEach(btn => {
            btn.addEventListener('click', () => {
                insertAtCursor(input, btn.dataset.latex);
                updatePreview();
            });
        });

        // Insert buttons
        document.getElementById('btn-insert-inline').addEventListener('click', () => insertFormula(false));
        document.getElementById('btn-insert-block').addEventListener('click', () => insertFormula(true));

        // Close
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && modal.style.display !== 'none') closeModal();
        });
    }

    function openModal() {
        input.value = '';
        preview.innerHTML = '<span style="color:var(--text4);font-size:.85rem">L\'aperçu apparaîtra ici</span>';
        modal.style.display = 'flex';
        setTimeout(() => input.focus(), 100);
    }

    function closeModal() { modal.style.display = 'none'; }

    function updatePreview() {
        const latex = input.value.trim();
        if (!latex) {
            preview.innerHTML = '<span style="color:var(--text4);font-size:.85rem">L\'aperçu apparaîtra ici</span>';
            return;
        }
        try {
            if (typeof katex !== 'undefined') {
                katex.render(latex, preview, { throwOnError: false, displayMode: true, errorColor: '#EF4444' });
            } else {
                preview.textContent = latex;
            }
        } catch (e) {
            preview.innerHTML = `<span style="color:var(--red);font-size:.82rem">${e.message}</span>`;
        }
    }

    function insertFormula(block) {
        const latex = input.value.trim();
        if (!latex) return;
        const esc = latex.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const html = block ? `<div class="math-block">$$${esc}$$</div>` : `$${esc}$`;
        SneakEditor.insertHTML(html);
        closeModal();
    }

    // Render math in an element (for preview pane and PDF export)
    function renderMathInElement(el) {
        if (typeof window.renderMathInElement === 'function') {
            try {
                window.renderMathInElement(el, {
                    delimiters: [
                        { left: '$$', right: '$$', display: true },
                        { left: '$', right: '$', display: false },
                        { left: '\\(', right: '\\)', display: false },
                        { left: '\\[', right: '\\]', display: true }
                    ],
                    throwOnError: false, errorColor: '#EF4444', trust: true, strict: false
                });
            } catch (e) { console.warn('KaTeX render error:', e); }
        } else if (typeof katex !== 'undefined') {
            // Manual fallback
            let html = el.innerHTML;
            html = html.replace(/\$\$([^$]+)\$\$/g, (_, tex) => {
                try { return katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }); } catch { return _; }
            });
            html = html.replace(/\$([^$]+)\$/g, (m, tex) => {
                if (tex.includes('katex')) return m;
                try { return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }); } catch { return m; }
            });
            el.innerHTML = html;
        }
    }

    function insertAtCursor(textarea, text) {
        const s = textarea.selectionStart, e = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, s) + text + textarea.value.substring(e);
        textarea.selectionStart = textarea.selectionEnd = s + text.length;
        textarea.focus();
    }

    return { init, openModal, closeModal, renderMathInElement };
})();
