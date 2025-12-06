const CACHE_NAME = 'flappy-bus-v6'; // v5'i v6 yaptık. Bu sayede oyun güncellenecek.
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon.png',
    // Tüm Kuşlar (1-14)
    './kus1.png', './kus2.png', './kus3.png', './kus4.png', './kus5.png',
    './kus6.png', './kus7.png', './kus8.png', './kus9.png', './kus10.png',
    './kus11.png', './kus12.png', './kus13.png', './kus14.png',
    // Ses Dosyaları
    './muzik.mp3',
    './zipla.mp3', './puan.mp3', './avell.mp3', './coin.mp3',
    './ses10.mp3', './ses50.mp3', './ses75.mp3', './ses100.mp3',
    './seviye.mp3', './gay.mp3'
];

// Yükleme (Install)
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Dosyalar önbelleğe alınıyor');
            return cache.addAll(ASSETS);
        })
    );
});

// Etkinleştirme ve Eski Cache Temizliği (Activate)
// Bu kısım çok önemli: Yeni versiyon gelince eskisini siler.
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) {
                    console.log('[Service Worker] Eski cache siliniyor:', key);
                    return caches.delete(key);
                }
            }));
        })
    );
    return self.clients.claim();
});

// İstekleri Yakalama (Fetch)
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            // Önbellekte varsa oradan döndür, yoksa internetten çek
            return response || fetch(e.request);
        })
    );
});