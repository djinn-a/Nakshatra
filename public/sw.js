// Unregisters any stale Service Worker left on localhost:3000 by previous apps.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => {
  self.registration.unregister().then(() => self.clients.matchAll()).then((clients) => {
    clients.forEach((client) => client.navigate(client.url));
  });
});
