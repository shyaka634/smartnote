
self.addEventListener("install", () => {
  self.skipWaiting()
})

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener("fetch", event => {
  // Only handle navigation requests
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request))
  }
})
