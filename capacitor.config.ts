import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.webdevbook.app',
  appName: 'WebDev Book',
  webDir: 'www',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#080d18',
    // El Service Worker procesa recursos de la app dentro del WebView de Capacitor.
    resolveServiceWorkerRequests: true
  }
};

export default config;
