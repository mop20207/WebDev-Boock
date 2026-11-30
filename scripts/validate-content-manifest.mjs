import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve } from "node:path";

const root = process.cwd();
const manifest = JSON.parse(await readFile(resolve(root, "updates/content-manifest.json"), "utf8"));
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_TOTAL_BYTES = 120 * 1024 * 1024;
const MIME_TYPES = {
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
const PROJECT_EXTENSIONS = new Set([
  ".html", ".json", ".js", ".mjs", ".css", ".md", ".ts", ".tsx", ".jsx",
  ".sql", ".prisma", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif",
  ".woff", ".woff2", ".ttf", ".otf"
]);
function allowed(path) {
  if (typeof path !== "string" || path.startsWith("/") || path.includes("\\") ||
      path.split("/").some(part => !part || part === "." || part === "..")) return false;
  const ext = extname(path).toLowerCase();
  if (["index.html", "offline.html", "manifest.json"].includes(path)) return true;
  if (path.startsWith("data/")) return ext === ".json" && path !== "data/tools.json";
  if (path.startsWith("js/")) return ext === ".js" || ext === ".mjs";
  if (path.startsWith("css/")) return ext === ".css";
  if (path.startsWith("pages/")) return ext === ".html";
  if (path.startsWith("assets/")) return [".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2", ".ttf", ".otf"].includes(ext);
  if (path.startsWith("projects/")) return PROJECT_EXTENSIONS.has(ext);
  return false;
}
if (manifest.schemaVersion !== 2 || !Array.isArray(manifest.files) || !manifest.files.length) {
  throw new Error("El manifiesto debe usar schemaVersion 2 y contener archivos.");
}
const seen = new Set();
let totalBytes = 0;
let previousPath = "";
for (const file of manifest.files) {
  if (!allowed(file.path)) throw new Error("Ruta no permitida: " + file.path);
  if (seen.has(file.path)) throw new Error("Ruta duplicada: " + file.path);
  if (previousPath && file.path.localeCompare(previousPath, "en") < 0) throw new Error("Las rutas no están ordenadas.");
  if (!/^[a-f0-9]{64}$/.test(file.sha256 || "")) throw new Error("SHA-256 inválido: " + file.path);
  const expectedType = MIME_TYPES[extname(file.path).toLowerCase()];
  if (file.contentType !== expectedType) throw new Error("Tipo MIME incorrecto: " + file.path);
  if (!Number.isSafeInteger(file.sizeBytes) || file.sizeBytes < 0 || file.sizeBytes > MAX_FILE_BYTES) throw new Error("Tamaño inválido: " + file.path);
  const absolute = resolve(root, file.path);
  const bytes = await readFile(absolute);
  const info = await stat(absolute);
  if (info.size !== file.sizeBytes) throw new Error("El tamaño no coincide: " + file.path);
  if (createHash("sha256").update(bytes).digest("hex") !== file.sha256) throw new Error("El SHA-256 no coincide: " + file.path);
  totalBytes += bytes.byteLength;
  if (totalBytes > MAX_TOTAL_BYTES) throw new Error("El paquete supera el límite total.");
  seen.add(file.path);
  previousPath = file.path;
}
if (manifest.totalBytes !== totalBytes) throw new Error("totalBytes no coincide.");
if (manifest.version !== createHash("sha256").update(JSON.stringify(manifest.files)).digest("hex").slice(0, 16)) throw new Error("La versión no coincide.");
console.log("Manifiesto válido: " + seen.size + " archivos, " + totalBytes + " bytes.");
