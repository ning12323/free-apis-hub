import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, "..");
export const APIS_DIR = path.join(ROOT, "apis");

export async function loadApiFiles() {
  const entries = [];

  async function walk(dir) {
    const items = await readdir(dir, { withFileTypes: true });
    for (const item of items) {
      const fullPath = path.join(dir, item.name);
      if (item.isDirectory()) {
        await walk(fullPath);
      } else if (item.isFile() && item.name.endsWith(".json")) {
        entries.push(fullPath);
      }
    }
  }

  await walk(APIS_DIR);
  return entries.sort();
}

export async function loadApis() {
  const files = await loadApiFiles();
  const apis = [];

  for (const file of files) {
    const raw = await readFile(file, "utf8");
    const data = JSON.parse(raw);
    apis.push({ file, data });
  }

  return apis;
}

export function relativeApiPath(file) {
  return path.relative(ROOT, file).replace(/\\/g, "/");
}
