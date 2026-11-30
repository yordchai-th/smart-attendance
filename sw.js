self.addEventListener("install", function(event) {
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function(event) {
  event.respondWith(
    fetch(event.request).catch(function() {
      if (event.request.mode === "navigate") {
        return new Response(
          '<meta charset="UTF-8"><div style="font-family:sans-serif;text-align:center;padding:50px;"><h3>ไม่มีการเชื่อมต่ออินเทอร์เน็ต</h3><p>กรุณาเปิดเน็ตมือถือ (4G/5G) แล้วลองใหม่อีกครั้งครับ</p></div>',
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
    })
  );
});