/* ============================================
   SNEAKPEN — PDF Generator
   Thermal paper: 40mm wide × 300mm tall
   ============================================ */

const SneakPDF = (() => {
    // Thermal paper dimensions in mm
    const PAPER_W = 40;
    const PAPER_H = 300;

    async function exportToPDF(sheet) {
        if (!sheet) return;
        const overlay = document.getElementById('loading-overlay');
        overlay.style.display = 'flex';

        try {
            const fontSize = sheet.settings.fontSize || 6;
            const columns = sheet.settings.columns || 1;

            // Build off-screen export container
            const container = document.createElement('div');
            container.className = 'pdf-export-container';
            container.style.width = PAPER_W + 'mm';

            const content = document.createElement('div');
            content.className = 'pdf-export-content';
            content.style.fontSize = fontSize + 'px';
            content.style.columnCount = columns;
            if (columns > 1) {
                content.style.columnGap = '2px';
                content.style.columnRule = '0.3px solid #ddd';
            }
            content.innerHTML = sheet.content;
            container.appendChild(content);
            document.body.appendChild(container);

            // Render math
            if (typeof window.renderMathInElement === 'function') {
                window.renderMathInElement(content, {
                    delimiters: [
                        { left: '$$', right: '$$', display: true },
                        { left: '$', right: '$', display: false },
                        { left: '\\(', right: '\\)', display: false },
                        { left: '\\[', right: '\\]', display: true }
                    ],
                    throwOnError: false, trust: true, strict: false
                });
            } else {
                SneakMath.renderMathInElement(content);
            }

            // Wait for fonts + KaTeX rendering
            await new Promise(r => setTimeout(r, 500));

            const options = {
                margin: [1.5, 1, 1.5, 1], // top, right, bottom, left in mm
                filename: (sheet.title || 'sneakpen') + '.pdf',
                image: { type: 'jpeg', quality: 1.0 },
                html2canvas: {
                    scale: 4,       // High res for tiny text
                    useCORS: true,
                    logging: false,
                    letterRendering: true,
                    allowTaint: true
                },
                jsPDF: {
                    unit: 'mm',
                    format: [PAPER_W, PAPER_H],
                    orientation: 'portrait'
                },
                pagebreak: {
                    mode: ['avoid-all', 'css', 'legacy'],
                    avoid: ['.math-block', 'h1', 'h2', 'h3']
                }
            };

            await html2pdf().set(options).from(container).save();
            document.body.removeChild(container);
            showToast('PDF téléchargé !', 'success');
        } catch (err) {
            console.error('PDF export error:', err);
            showToast('Erreur lors de l\'export', 'error');
        } finally {
            overlay.style.display = 'none';
        }
    }

    return { exportToPDF };
})();
