import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadApis, relativeApiPath, ROOT } from "./utils.mjs";

const TIMEOUT_MS = 10_000;
const today = new Date().toISOString().slice(0, 10);

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "free-apis-hub-health-check/1.0" },
    });

    return {
      ok: response.ok || response.status < 500,
      status: response.status,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      error: error instanceof Error ? error.message : String(error),
    };
  } finally {
    clearTimeout(timer);
  }
}

const apis = await loadApis();
const results = [];

for (const { file, data } of apis) {
  if (data.status === "dead") {
    results.push({
      id: data.id,
      file: relativeApiPath(file),
      skipped: true,
      reason: "status is dead",
    });
    continue;
  }

  const endpoint = data.docs_url || data.base_url;
  const result = await checkUrl(endpoint);

  results.push({
    id: data.id,
    file: relativeApiPath(file),
    endpoint,
    ...result,
  });

  const label = result.ok ? "OK" : "FAIL";
  const detail = result.ok ? `HTTP ${result.status}` : result.error ?? `HTTP ${result.status}`;
  console.log(`[${label}] ${data.id} -> ${detail}`);
}

const report = {
  checkedAt: new Date().toISOString(),
  date: today,
  total: results.length,
  passed: results.filter((item) => item.ok).length,
  failed: results.filter((item) => item.ok === false).length,
  skipped: results.filter((item) => item.skipped).length,
  results,
};

await mkdir(path.join(ROOT, "dist"), { recursive: true });
const reportPath = path.join(ROOT, "dist", "health-report.json");
await writeFile(reportPath, JSON.stringify(report, null, 2));

console.log(
  `\nHealth check complete: ${report.passed} passed, ${report.failed} failed, ${report.skipped} skipped.`
);

if (report.failed > 0) {
  process.exitCode = 1;
}
