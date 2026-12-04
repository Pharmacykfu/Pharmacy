/* installable app shell: always loads the latest version from the network (no offline copy of the page, so updates arrive at once) */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
