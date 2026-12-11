self.addEventListener("push", (event) => {
  const body = event.data?.text();
  if (!body) return;
  event.waitUntil(self.registration.showNotification("Narik Waras", { body }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/beranda"));
});
