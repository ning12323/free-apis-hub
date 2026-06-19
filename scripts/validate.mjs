import Ajv from "ajv";
import addFormats from "ajv-formats";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadApis, relativeApiPath, ROOT } from "./utils.mjs";

const schemaPath = path.join(ROOT, "schema", "api.schema.json");
const schema = JSON.parse(await readFile(schemaPath, "utf8"));

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validateEntry = ajv.compile(schema);

const apis = await loadApis();
const ids = new Map();
let errors = 0;

for (const { file, data } of apis) {
  const rel = relativeApiPath(file);
  const valid = validateEntry(data);

  if (!valid) {
    errors += 1;
    console.error(`\n✗ ${rel}`);
    for (const err of validateEntry.errors ?? []) {
      console.error(`  - ${err.instancePath || "(root)"}: ${err.message}`);
    }
    continue;
  }

  const expectedCategory = path.basename(path.dirname(file));
  if (data.category !== expectedCategory) {
    errors += 1;
    console.error(
      `\n✗ ${rel}\n  - category mismatch: file folder is "${expectedCategory}" but entry has "${data.category}"`
    );
    continue;
  }

  const expectedId = path.basename(file, ".json");
  if (data.id !== expectedId) {
    errors += 1;
    console.error(
      `\n✗ ${rel}\n  - id mismatch: filename is "${expectedId}" but entry has "${data.id}"`
    );
    continue;
  }

  if (ids.has(data.id)) {
    errors += 1;
    console.error(
      `\n✗ duplicate id "${data.id}" in ${rel} and ${ids.get(data.id)}`
    );
    continue;
  }

  ids.set(data.id, rel);
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Validated ${apis.length} API entries successfully.`);
