/* 앱처럼 설치 / install as an app. 홈 화면에서만 버튼을 보여 주고, 이미 앱으로 열었으면 숨깁니다. */
(function () {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { /* 저장 공간이 없어도 사이트는 그대로 동작 */ }));

  const button = document.getElementById('install');
  const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  /* iPhone과 iPad는 설치 창이 없어서 방법을 알려 줌 (iPad는 Mac으로 표시됨) */
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const ko = () => document.documentElement.lang !== 'en';
  let ask = null;

  const show = () => {
    button.textContent = '📲 ' + (ko() ? '앱으로 설치하기' : 'Install as an app');
    button.hidden = app || !(ask || ios) || (location.hash || '#/') !== '#/';
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; show(); });
  addEventListener('appinstalled', () => { ask = null; show(); });
  addEventListener('hashchange', show);
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  button.onclick = () => {
    if (ask) { ask.prompt(); ask = null; show(); return; }
    alert(ko() ? '공유 버튼(네모에서 화살표가 나오는 그림)을 누르고 "홈 화면에 추가"를 고르세요.\n\n홈 화면 앱의 기록은 새로 시작해요. 지금 기록은 이 브라우저에 그대로 있어요.' : 'Tap the Share button (a square with an arrow), then "Add to Home Screen".\n\nThe app starts with new records. Your current records stay in this browser.');
  };
  show();
})();
