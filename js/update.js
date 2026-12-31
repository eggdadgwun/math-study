/* 새 버전 확인 / update check. 버전 파일만 읽고 학생 정보는 보내지 않습니다. */
(function () {
  'use strict';
  const REPO = 'eggdadgwun/math-study', web = /^https?:$/.test(location.protocol);
  /* 웹: 같은 사이트의 최신 파일. 내 컴퓨터의 파일로 열었을 때: GitHub main */
  const SRC = web ? 'js/version.js' : 'https://raw.githubusercontent.com/' + REPO + '/main/js/version.js';
  const button = document.getElementById('update');
  const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  const ko = () => document.documentElement.lang !== 'en';
  let latest = null, last = 0;

  const label = () => { if (latest) button.textContent = '🔄 ' + (ko() ? '업데이트가 있어요' : 'Update available') + ' (v' + latest + ')'; };
  async function check() {
    if (latest || Date.now() - last < 60000) return;
    last = Date.now();
    try {
      const res = await fetch(SRC, { cache: 'no-store' });
      const m = res.ok && /APP_VERSION = '(\d+\.\d+\.\d+)'/.exec(await res.text());
      if (m && newer(m[1], window.APP_VERSION)) { latest = m[1]; label(); button.hidden = false; }
    } catch (e) { /* 인터넷이 없으면 조용히 넘어감 */ }
  }

  /* 앱 설치용 저장 파일(sw.js)이 있으면 새 버전을 다 받은 뒤 바꿔 끼움. 없으면 false */
  const reach = (w, want) => new Promise((ok, no) => { const see = () => { if (want.includes(w.state)) ok(); else if (w.state === 'redundant') no(new Error('install failed')); }; w.addEventListener('statechange', see); see(); });
  async function swap() {
    const reg = 'serviceWorker' in navigator && await navigator.serviceWorker.getRegistration();
    if (!reg) return false;
    await reg.update();
    const w = reg.installing || reg.waiting;
    if (w) { await reach(w, ['installed', 'activating', 'activated']); w.postMessage('skip'); await reach(w, ['activated']); }
    return true;
  }

  button.onclick = async () => {
    if (location.hash === '#/play' && !confirm(ko() ? '지금 풀던 문제는 처음부터 다시 풀어야 해요. 업데이트할까요?' : 'You will lose your place in this question set. Update now?')) return;
    if (!web) { window.open('https://github.com/' + REPO + '/archive/refs/heads/main.zip', '_blank', 'noopener'); return; }
    button.disabled = true;
    /* 브라우저에 저장된 예전 파일을 새 파일로 바꾼 뒤 다시 열기 */
    const files = [location.pathname].concat([...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e => e.src || e.href));
    try {
      if (await swap()) { location.reload(); return; }
      const page = await (await fetch(location.pathname, { cache: 'reload' })).text();
      new DOMParser().parseFromString(page, 'text/html').querySelectorAll('script[src]').forEach(e => files.push(e.getAttribute('src')));
      await Promise.all([...new Set(files.map(f => new URL(f, location.href).href))].map(f => fetch(f, { cache: 'reload' })));
      location.reload();
    } catch (e) { button.disabled = false; alert(ko() ? '업데이트하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.' : 'Update failed. Check your connection and try again.'); }
  };

  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  setInterval(check, 30 * 60000);
  check();
})();
