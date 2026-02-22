const CACHE = 'sneakpen-v2';

const SHELL = [
    './', './index.html', './css/style.css',
    './js/app.js', './js/editor.js', './js/math-handler.js',
    './js/pdf-generator.js', './js/storage.js',
    './manifest.json', './icons/favicon.svg'
];

const CDN = [
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css',
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js',
    'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(c => {
            const shell = c.addAll(SHELL);
            const cdn = Promise.allSettled(CDN.map(u => c.add(u).catch(() => {})));
            return Promise.all([shell, cdn]);
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k !== CACHE).map(k => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', e => {
    const url = e.request.url;

    // KaTeX fonts: cache on first use
    if (url.includes('cdn.jsdelivr.net/npm/katex') || url.includes('fonts.gstatic.com')) {
        e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => {
            if (r.ok) { const cl = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, cl)); }
            return r;
        }).catch(() => c)));
        return;
    }

    // CDN: cache first
    if (url.includes('cdnjs.cloudflare.com') || url.includes('cdn.jsdelivr.net') || url.includes('fonts.googleapis.com')) {
        e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => {
            if (r.ok) { const cl = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, cl)); }
            return r;
        })));
        return;
    }

    // App shell: cache first
    e.respondWith(caches.match(e.request).then(c => {
        if (c) return c;
        return fetch(e.request).then(r => {
            if (r.ok && e.request.method === 'GET') {
                const cl = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, cl));
            }
            return r;
        });
    }).catch(() => { if (e.request.mode === 'navigate') return caches.match('./index.html'); }));
});
