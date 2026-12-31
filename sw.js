/* 앱 설치와 오프라인 지원 / service worker.
   js/version.js 의 숫자가 바뀌면 브라우저가 새 버전으로 알아보고 파일을 모두 새로 받습니다. 파일 목록은 index.html 에서 읽습니다. */
'use strict';
self.window = self;
importScripts('js/version.js');
const PREFIX = 'mathstudy-', CACHE = PREFIX + self.APP_VERSION, ROOT = self.registration.scope;
const EXTRA = ['manifest.webmanifest', 'img/logo.svg', 'img/icon-192.png', 'tools/parent.html', 'tools/parent.js'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const page = await fetch(ROOT, { cache: 'no-cache' });
  if (!page.ok) throw new Error('index ' + page.status);
  const files = [...(await page.clone().text()).matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  const cache = await caches.open(CACHE);
  /* 하나라도 받지 못하면 설치를 멈추고 예전 버전을 그대로 씀 */
  await cache.addAll([...new Set(files.concat(EXTRA).map(f => new URL(f, ROOT).href))].map(f => new Request(f, { cache: 'no-cache' })));
  await cache.put(ROOT, page);
})()));

/* 같은 주소(github.io)의 다른 사이트 캐시는 건드리지 않음 */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))));

/* 업데이트 버튼을 누르면 (js/update.js) 바로 새 버전으로 바꿈 */
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const r = e.request;
  /* 새 버전 확인(no-store)은 항상 인터넷으로 */
  if (r.method !== 'GET' || !r.url.startsWith(ROOT) || r.cache === 'no-store' || r.cache === 'reload') return;
  const path = r.url.slice(ROOT.length).split(/[?#]/)[0], key = path === 'index.html' ? ROOT : ROOT + path;
  e.respondWith(path.startsWith('data/') ? fresh(r, key) : saved(r, key));
});

async function saved(r, key) { return (await (await caches.open(CACHE)).match(key)) || fetch(r); }

/* AI 문제는 버전을 올리지 않고도 추가되므로 새 파일을 먼저 찾고, 3초 안에 못 받으면 저장된 파일을 씀 */
async function fresh(r, key) {
  const cache = await caches.open(CACHE), old = await cache.match(key);
  const net = fetch(r, { cache: 'no-cache' }).then(async res => { if (res.ok) await cache.put(key, res.clone()); return res.ok || !old ? res : old; });
  if (!old) return net;
  return Promise.race([net.catch(() => old), new Promise(ok => setTimeout(ok, 3000, old))]);
}
