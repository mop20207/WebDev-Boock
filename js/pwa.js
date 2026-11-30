(() => {
  "use strict";

  const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
  const manifestLink = document.querySelector('link[rel="manifest"]');
  const appRoot = new URL("./", new URL(manifestLink?.href || "manifest.json", document.baseURI));

  // La aplicación web conserva la opción de instalación PWA.
  // En Android no mostramos ese botón, pero sí registramos el mismo Service Worker
  // para que pueda entregar CSS, JS, HTML e imágenes OTA desde IndexedDB.
  if (!isNative && manifestLink) {
    const installButton = document.createElement("button");
    installButton.type = "button";
    installButton.className = "pwa-install-cta";
    installButton.textContent = "⇩  Instalar WebDev Book";
    installButton.setAttribute("aria-label", "Instalar WebDev Book en este dispositivo");
    installButton.hidden = true;
    document.body.appendChild(installButton);

    let deferredInstallPrompt = null;
    const showInstallButton = () => { installButton.hidden = !deferredInstallPrompt; };

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      showInstallButton();
    });

    installButton.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; }
      catch (error) { console.info("[WebDev Book] No se completó la instalación.", error); }
      deferredInstallPrompt = null;
      showInstallButton();
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      showInstallButton();
      installButton.remove();
    });
  }

  if (!("serviceWorker" in navigator)) {
    console.info("[WebDev Book] Este entorno no ofrece Service Workers; se usará el contenido incluido.");
    return;
  }

  navigator.serviceWorker.register(new URL("service-worker.js", appRoot), {
    scope: appRoot.pathname,
    updateViaCache: "none"
  }).then(registration => {
    registration.update().catch(() => {});
    console.info(isNative
      ? "[WebDev Book] Motor de actualizaciones de archivos preparado para Android."
      : "[WebDev Book] Aplicación preparada para uso sin conexión.");
  }).catch(error => {
    console.warn("[WebDev Book] No se pudo activar el motor de recursos sin conexión/actualizados.", error);
  });
})();
