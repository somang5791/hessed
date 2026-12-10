// 설치 가능 조건용 최소 서비스워커 (재정 데이터는 항상 서버에서 최신으로 가져오므로 캐시하지 않음)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
