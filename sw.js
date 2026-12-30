// 건후네 껍데기 서비스 워커(2026-12-27): '홈 화면에 추가'(앱 설치)용. 아무것도 저장하지 않고 늘 인터넷에서 받음
// (저장하면 껍데기를 고쳐도 폰에 옛것이 남을 수 있어서). 앱 내용(구글)에는 손대지 않음
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font:16px sans-serif;padding:24px">인터넷에 연결되지 않았습니다. 연결 후 다시 열어 주세요.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
