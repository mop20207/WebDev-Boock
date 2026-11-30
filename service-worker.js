"use strict";

const CACHE_VERSION = "webdev-book-v25";
const SHELL_CACHE = CACHE_VERSION + "-shell";
const RUNTIME_CACHE = CACHE_VERSION + "-runtime";
// El mismo worker sirve GitHub Pages (/WebDev-Boock/) y Capacitor Android (/).
const APP_BASE = new URL("./", self.registration.scope);
const CORE_FILES = [
  "",
  "index.html",
  "offline.html",
  "manifest.json",
  "assets/icons/icon.svg",
  "assets/icons/icon-maskable.svg",
  "pages/html.html",
  "pages/css.html",
  "pages/javascript.html",
  "pages/editor.html",
  "pages/articulo.html",
  "pages/categoria.html",
  "pages/css-articulo.html",
  "pages/css-categoria.html",
  "pages/js-articulo.html",
  "pages/js-categoria.html",
  "pages/tools.html",
  "pages/tools-category.html",
  "pages/tools-article.html",
  "pages/modules.html",
  "modules/catalog.json",
  "modules/libraries/manifest.json",
  "modules/libraries/ecosystem.json",
  "modules/libraries/search-index.json",
  "css/module-center.css",
  "js/module-manager.js",
  "js/library-packages.js",
  "pages/labs.html",
  "pages/multimedia.html",
  "css/multimedia.css",
  "js/multimedia-library.js",
  "modules/multimedia/catalog.json",
  "modules/multimedia/manifest.json",
  "css/labs.css",
  "js/lab-packages.js",
  "js/labs.js",
  "modules/labs/catalog.json",
  "modules/labs/manifest.json",
  "pages/challenges.html",
  "pages/projects.html",
  "css/projects.css",
  "js/projects.js",
  "data/projects.json",
  "projects/gestor-fullstack/prisma7.config.ts",
  "projects/gestor-fullstack/next-env.d.ts",
  "projects/gestor-fullstack/tsconfig.json",
  "projects/tienda-online/next-env.d.ts",
  "projects/tienda-online/tsconfig.json",
  "projects/api-rest-propia/README.md",
  "projects/api-rest-propia/package.json",
  "projects/api-rest-propia/src/server.ts",
  "projects/api-rest-propia/test/tasks.test.ts",
  "projects/api-rest-propia/tsconfig.json",
  "projects/aplicacion-clima/README.md",
  "projects/aplicacion-clima/app.js",
  "projects/aplicacion-clima/index.html",
  "projects/aplicacion-clima/styles.css",
  "projects/autenticacion-segura/.env.example",
  "projects/autenticacion-segura/README.md",
  "projects/autenticacion-segura/package.json",
  "projects/autenticacion-segura/sql/schema.sql",
  "projects/autenticacion-segura/src/db.js",
  "projects/autenticacion-segura/src/server.js",
  "projects/blog-postgres/.env.example",
  "projects/blog-postgres/README.md",
  "projects/blog-postgres/package.json",
  "projects/blog-postgres/sql/schema.sql",
  "projects/blog-postgres/src/db.js",
  "projects/blog-postgres/src/server.js",
  "projects/buscador-peliculas/README.md",
  "projects/buscador-peliculas/app.js",
  "projects/buscador-peliculas/index.html",
  "projects/buscador-peliculas/styles.css",
  "projects/calculadora/README.md",
  "projects/calculadora/app.js",
  "projects/calculadora/index.html",
  "projects/calculadora/styles.css",
  "projects/catalogo-productos/README.md",
  "projects/catalogo-productos/app.js",
  "projects/catalogo-productos/index.html",
  "projects/catalogo-productos/styles.css",
  "projects/formulario-validacion/README.md",
  "projects/formulario-validacion/app.js",
  "projects/formulario-validacion/index.html",
  "projects/formulario-validacion/styles.css",
  "projects/gestor-fullstack/.env.example",
  "projects/gestor-fullstack/README.md",
  "projects/gestor-fullstack/package.json",
  "projects/gestor-fullstack/prisma/schema.prisma",
  "projects/gestor-fullstack/src/app/api/projects/route.ts",
  "projects/gestor-fullstack/src/app/page.tsx",
  "projects/gestor-fullstack/src/lib/prisma.ts",
  "projects/lista-tareas/README.md",
  "projects/lista-tareas/app.js",
  "projects/lista-tareas/index.html",
  "projects/lista-tareas/styles.css",
  "projects/panel-administracion/README.md",
  "projects/panel-administracion/app.js",
  "projects/panel-administracion/index.html",
  "projects/panel-administracion/styles.css",
  "projects/reloj-temporizador/README.md",
  "projects/reloj-temporizador/app.js",
  "projects/reloj-temporizador/index.html",
  "projects/reloj-temporizador/styles.css",
  "projects/sistema-usuarios-demo/README.md",
  "projects/sistema-usuarios-demo/app.js",
  "projects/sistema-usuarios-demo/index.html",
  "projects/sistema-usuarios-demo/styles.css",
  "projects/tarjeta-interactiva/README.md",
  "projects/tarjeta-interactiva/app.js",
  "projects/tarjeta-interactiva/index.html",
  "projects/tarjeta-interactiva/styles.css",
  "projects/tienda-online/.env.example",
  "projects/tienda-online/README.md",
  "projects/tienda-online/package.json",
  "projects/tienda-online/src/app/api/orders/route.ts",
  "projects/tienda-online/src/app/layout.tsx",
  "projects/tienda-online/src/app/page.tsx",
  "projects/tienda-online/src/lib/products.ts",
  "pages/retos/ts-interface-usuario.html",
  "pages/retos/ts-union-estado-pedido.html",
  "pages/retos/ts-generic-primer-elemento.html",
  "pages/retos/ts-generic-restriction.html",
  "pages/retos/js-funcion-saludo.html",
  "pages/retos/js-filtrar-pares.html",
  "pages/retos/js-total-carrito.html",
  "pages/retos/js-agrupar-tareas.html",
  "pages/retos/html-card-perfil.html",
  "pages/retos/html-formulario-contacto.html",
  "pages/retos/css-layout-flex.html",
  "pages/retos/css-grid-dashboard.html",
  "pages/retos/react-saludo-props.html",
  "pages/retos/react-contador-estado.html",
  "pages/retos/react-lista-filtrable.html",
  "pages/retos/react-carrito-reducer.html",
  "pages/retos/wc-saludo-shadow.html",
  "pages/retos/wc-contador-atributos.html",
  "pages/retos/wc-atributos-observados.html",
  "pages/retos/wc-lista-tareas-eventos.html",
  "pages/retos/vue-saludo-props.html",
  "pages/retos/vue-contador-ref.html",
  "pages/retos/vue-lista-computed.html",
  "pages/retos/vue-carrito-computed.html",
  "pages/retos/node-config-entorno.html",
  "pages/retos/node-path-modulos.html",
  "pages/retos/node-event-emitter.html",
  "pages/retos/node-fs-promises.html",
  "pages/retos/astro-primer-componente.html",
  "pages/retos/astro-lista-dinamica.html",
  "pages/retos/astro-layout-slot.html",
  "pages/retos/astro-islands-seguridad.html",
  "pages/retos/sql-consulta-filtro.html",
  "pages/retos/sql-join-ventas.html",
  "pages/retos/sql-agrupacion-having.html",
  "pages/retos/sql-cte-window-jsonb.html",
  "pages/retos/mongo-find-filtro.html",
  "pages/retos/mongo-crud-stock.html",
  "pages/retos/mongo-aggregate-resumen.html",
  "pages/retos/mongo-arrays-proyeccion.html",
  "pages/retos/api-get-json.html",
  "pages/retos/api-post-json.html",
  "pages/retos/api-paginacion.html",
  "pages/retos/api-auth-timeout-error.html",
  "pages/retos/testing-primeras-aserciones.html",
  "pages/retos/testing-casos-borde.html",
  "pages/retos/testing-asincrono.html",
  "pages/retos/testing-mocks-spies.html",
  "pages/retos/dockerfile-node-basico.html",
  "pages/retos/docker-multistage.html",
  "pages/retos/docker-compose-postgres.html",
  "pages/retos/docker-seguridad-produccion.html",
  "css/global.css",
  "css/home.css",
  "css/tools-library.css",
  "css/challenges.css",
  "css/challenge-detail.css",
  "css/pwa.css",
  "assets/images/html-hero.svg",
  "assets/images/css-hero.svg",
  "assets/images/javascript-hero.svg",
  "css/html.css",
  "css/css.css",
  "css/javascript.css",
  "css/editor-app.css",
  "css/articulo.css",
  "css/categoria.css",
  "css/css-articulo.css",
  "css/css-categoria.css",
  "css/js-articulo.css",
  "css/js-categoria.css",
  "js/theme.js",
  "js/navigation.js",
  "js/search.js",
  "js/editor.js",
  "js/app.js",
  "js/learning-progress.js",
  "js/tools-library.js",
  "js/challenges.js",
  "js/articulo.js",
  "js/categoria.js",
  "js/css-articulo.js",
  "js/css-categoria.js",
  "js/js-articulo.js",
  "js/js-categoria.js",
  "js/editor-app.js",
  "js/pwa.js",
  "data/html-articulos.json",
  "data/css-articulos.json",
  "data/js-articulos.json",
  "data/challenges.json"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const urls = CORE_FILES.map(path => new URL(path, APP_BASE).href);
    // Una página secundaria que falte no debe impedir instalar toda la PWA.
    await Promise.all(urls.map(async url => {
      try {
        const response = await fetch(url, { cache: "reload" });
        if (response.ok && (response.type === "basic" || response.type === "default")) {
          await cache.put(url, response);
        }
      } catch (error) {
        console.warn("[WebDev Book] No se pudo precargar:", url);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("webdev-book-") && key !== SHELL_CACHE && key !== RUNTIME_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

const isAppRequest = url => url.origin === APP_BASE.origin && url.pathname.startsWith(APP_BASE.pathname);

const CONTENT_DB = "webdev-book-content";
let contentDbPromise;

function openContentDatabase() {
  if (contentDbPromise) return contentDbPromise;
  contentDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(CONTENT_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("files")) db.createObjectStore("files", { keyPath: "path" });
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("No se pudo abrir el almacén de contenido."));
    request.onblocked = () => reject(new Error("La base de datos de contenido está bloqueada."));
  });
  return contentDbPromise;
}

function appRelativePath(url) {
  if (!isAppRequest(url)) return null;
  let path = url.pathname.slice(new URL(APP_BASE).pathname.length);
  try { path = decodeURIComponent(path); } catch { return null; }
  return path || "index.html";
}

function updateablePath(path) {
  if (typeof path !== "string" || path.startsWith("/") || path.includes("\\\\") ||
      path.split("/").some(part => !part || part === "." || part === "..")) return false;
  const name = path.split("/").pop() || "";
  const dot = name.lastIndexOf(".");
  const ext = dot >= 0 ? name.slice(dot).toLowerCase() : "";
  if (["index.html", "offline.html", "manifest.json"].includes(path)) return true;
  if (path.startsWith("data/")) return ext === ".json" && path !== "data/tools.json";
  if (path.startsWith("js/")) return ext === ".js" || ext === ".mjs";
  if (path.startsWith("css/")) return ext === ".css";
  if (path.startsWith("pages/")) return ext === ".html";
  if (path.startsWith("assets/")) return [".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2", ".ttf", ".otf"].includes(ext);
  if (path.startsWith("projects/")) return [
    ".html", ".json", ".js", ".mjs", ".css", ".md", ".ts", ".tsx", ".jsx",
    ".sql", ".prisma", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif",
    ".woff", ".woff2", ".ttf", ".otf"
  ].includes(ext);
  return false;
}

function mimeTypeForPath(path) {
  const name = path.split("/").pop() || "";
  const dot = name.lastIndexOf(".");
  const ext = dot >= 0 ? name.slice(dot).toLowerCase() : "";
  const types = {
    ".html": "text/html; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
    ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
    ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2",
    ".ttf": "font/ttf", ".otf": "font/otf", ".md": "text/markdown; charset=utf-8",
    ".ts": "text/plain; charset=utf-8", ".tsx": "text/plain; charset=utf-8",
    ".jsx": "text/javascript; charset=utf-8", ".sql": "text/plain; charset=utf-8",
    ".prisma": "text/plain; charset=utf-8"
  };
  return types[ext] || "application/octet-stream";
}

async function updatedAssetResponse(path) {
  if (!updateablePath(path)) return null;
  const db = await openContentDatabase();
  const record = await new Promise((resolve, reject) => {
    const request = db.transaction("files", "readonly").objectStore("files").get(path);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("No se pudo leer el archivo actualizado."));
  });
  if (!record || record.content == null) return null;
  return new Response(record.content, {
    status: 200,
    headers: {
      "Content-Type": record.contentType || mimeTypeForPath(path),
      "Cache-Control": "no-store",
      "X-WebDev-Asset-Source": "indexeddb"
    }
  });
}

async function networkFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    if (request.mode === "navigate") {
      return (await caches.match(new URL("offline.html", APP_BASE).href)) || Response.error();
    }
    throw error;
  }
}

async function staleWhileRevalidate(request) {
  const cached = await caches.match(request, { ignoreSearch: true });
  const update = fetch(request).then(response => {
    if (response && response.ok) {
      caches.open(RUNTIME_CACHE).then(cache => cache.put(request, response.clone()));
    }
    return response;
  }).catch(() => null);
  return cached || await update || Response.error();
}

async function externalAsset(request) {
  const cached = await caches.match(request);
  try {
    const response = await fetch(request);
    // También se pueden guardar respuestas opacas de CDN para reutilizarlas sin conexión.
    if (response && (response.ok || response.type === "opaque")) {
      caches.open(RUNTIME_CACHE).then(cache => cache.put(request, response.clone()));
    }
    return response;
  } catch (error) {
    return cached || Response.error();
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== APP_BASE.origin) {
    if (["style", "script", "font", "image"].includes(request.destination)) {
      event.respondWith(externalAsset(request));
    }
    return;
  }
  if (!isAppRequest(url)) return;

  // Los medios multimedia y paquetes tecnológicos tienen sus propios gestores verificados.
  if (url.pathname.includes("/modules/multimedia/assets/")) return;
  if (url.pathname.includes("/modules/libraries/packages/")) return;

  // En Android, el Service Worker sirve desde IndexedDB los archivos OTA ya verificados.
  // En la web/PWA, donde no existe ese registro, continúa con las estrategias de caché normales.
  const path = appRelativePath(url);
  if (path && updateablePath(path)) {
    event.respondWith((async () => {
      try {
        const updated = await updatedAssetResponse(path);
        if (updated) return updated;
      } catch (error) {
        console.warn("[WebDev Book] No se pudo leer el recurso actualizado; se usa el archivo local o la caché.", error);
      }
      if (request.mode === "navigate") return networkFirst(request);
      if (url.pathname.endsWith(".json")) return networkFirst(request);
      if (["style", "script", "image", "font"].includes(request.destination)) {
        return staleWhileRevalidate(request);
      }
      return fetch(request);
    })());
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.pathname.endsWith(".json")) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (["style", "script", "image", "font"].includes(request.destination)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});