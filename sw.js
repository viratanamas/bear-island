/* The games moved to /ar/ and /ho/. This removes the old offline copy from the main address. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.delete('bear-island-ar-3').then(()=>caches.delete('bear-island-3')).then(()=>self.registration.unregister()))});
