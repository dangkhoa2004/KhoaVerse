/*
 * Service worker của KhoaVerse. Chạy được ở gốc tên miền lẫn thư mục con vì mọi đường dẫn tính theo scope.
 * - Trang và dữ liệu điều hướng: lấy từ mạng trước, mất mạng mới dùng bản đã lưu, nên nội dung luôn mới.
 * - _next/static: tên tệp có mã băm nên lấy từ bộ nhớ trước.
 * - Ảnh và tệp khác: trả bản đã lưu ngay rồi cập nhật ngầm.
 * Đổi VERSION khi sửa cách lưu để xóa bộ nhớ cũ.
 */
const VERSION = "v1";
const PREFIX = "khoaverse-";
const CACHE = `${PREFIX}${VERSION}`;
const MAX_ENTRIES = 250;

const scope = new URL(self.registration.scope);
const HOME = scope.href;
const OFFLINE = new URL("offline.html", scope).href;
const STATIC = `${scope.pathname}_next/static/`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([HOME, OFFLINE]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

const isOurs = (url) => url.origin === scope.origin && url.pathname.startsWith(scope.pathname);

async function save(request, response) {
  // Bỏ qua lỗi, phản hồi một phần và trang bị chuyển hướng.
  if (response.status !== 200 || response.type !== "basic" || response.redirected) return;
  const cache = await caches.open(CACHE);
  await cache.put(request, response);
  const keys = await cache.keys();
  const extra = keys.filter((key) => key.url !== HOME && key.url !== OFFLINE).slice(0, Math.max(0, keys.length - MAX_ENTRIES));
  await Promise.all(extra.map((key) => cache.delete(key)));
}

/** Lần đầu vào trang, tệp đã tải xong trước khi service worker chạy. Trang gửi danh sách sang để lưu bù. */
self.addEventListener("message", (event) => {
  if (event.data?.type !== "warm" || !Array.isArray(event.data.urls)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      for (const href of event.data.urls) {
        if (!isOurs(new URL(href)) || (await cache.match(href))) continue;
        await fetch(href)
          .then((response) => save(href, response))
          .catch(() => undefined);
      }
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || !isOurs(url) || request.headers.has("range")) return;

  const fromNetwork = () =>
    fetch(request).then((response) => {
      event.waitUntil(save(request, response.clone()).catch(() => undefined));
      return response;
    });

  if (request.mode === "navigate") {
    event.respondWith(
      fromNetwork().catch(async () => (await caches.match(request, { ignoreSearch: true })) ?? (await caches.match(OFFLINE)) ?? Response.error()),
    );
  } else if (url.searchParams.has("_rsc") || url.pathname.endsWith(".txt")) {
    event.respondWith(fromNetwork().catch(async () => (await caches.match(request)) ?? Response.error()));
  } else if (url.pathname.startsWith(STATIC)) {
    event.respondWith(caches.match(request).then((cached) => cached ?? fromNetwork()));
  } else {
    event.respondWith(
      caches.match(request).then((cached) => {
        const fresh = fromNetwork();
        if (!cached) return fresh;
        event.waitUntil(fresh.catch(() => undefined));
        return cached;
      }),
    );
  }
});
