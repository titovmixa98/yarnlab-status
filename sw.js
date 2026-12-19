// Выключатель старого service worker магазина (yarnking.ru регистрировал /sw.js на весь сайт).
// Браузер скачивает этот файл вместо старого, удаляет кэш старого сайта, снимает регистрацию
// и перезагружает открытые вкладки — дальше открывается аварийная страница с GitHub Pages.
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    var list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    list.forEach(function (c) { try { c.navigate(c.url); } catch (e) {} });
  })());
});
// Никакого перехвата запросов: всё идёт в сеть.
