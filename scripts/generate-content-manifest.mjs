import { createHash } from "node:crypto";
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

const root = process.cwd();
const outputDir = resolve(root, "updates");
const outputFile = resolve(outputDir, "content-manifest.json");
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

function isAllowedUpdatePath(path) {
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

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolutePath));
    else if (entry.isFile()) files.push(absolutePath);
  }
  return files;
}

const candidates = [];
for (const directory of ["data", "js", "css", "pages", "assets", "projects"]) {
  try { candidates.push(...await walk(resolve(root, directory))); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}
for (const file of ["index.html", "offline.html", "manifest.json"]) candidates.push(resolve(root, file));

const entries = candidates
  .map(absolutePath => ({ absolutePath, path: relative(root, absolutePath).split(sep).join("/") }))
  .filter(entry => isAllowedUpdatePath(entry.path))
  .sort((a, b) => a.path.localeCompare(b.path, "en"));

const seen = new Set();
const files = [];
let totalBytes = 0;
for (const entry of entries) {
  if (seen.has(entry.path)) throw new Error("Ruta duplicada en el manifiesto: " + entry.path);
  seen.add(entry.path);
  const bytes = await readFile(entry.absolutePath);
  if (bytes.byteLength > MAX_FILE_BYTES) throw new Error(entry.path + " supera el límite individual.");
  totalBytes += bytes.byteLength;
  if (totalBytes > MAX_TOTAL_BYTES) throw new Error("El paquete de actualización supera el límite total.");
  files.push({
    path: entry.path,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    sizeBytes: bytes.byteLength,
    contentType: MIME_TYPES[extname(entry.path).toLowerCase()]
  });
}
if (!files.length) throw new Error("No se encontraron archivos aptos para actualización.");
const version = createHash("sha256").update(JSON.stringify(files)).digest("hex").slice(0, 16);
const manifest = { schemaVersion: 2, version, totalBytes, files };
await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log("Manifiesto generado: " + files.length + " archivos (" +
  (totalBytes / 1024 / 1024).toFixed(2) + " MiB), versión " + version + ".");
