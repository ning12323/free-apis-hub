import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { loadApis, ROOT } from "./utils.mjs";
import { getMessages, LOCALES } from "./i18n/readme-locales.mjs";

const categories = JSON.parse(
  await readFile(path.join(ROOT, "schema", "categories.json"), "utf8")
);

const apis = (await loadApis()).map(({ data }) => data);
apis.sort((a, b) => {
  const cat = a.category.localeCompare(b.category);
  return cat !== 0 ? cat : a.name.localeCompare(b.name);
});

function escapeCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function yesNo(value, msg) {
  if (value === true) return msg.yes;
  if (value === false) return msg.no;
  return msg.unknown;
}

function resolvePath(fromFile, toFile) {
  if (fromFile === "README.md") {
    return toFile;
  }

  if (toFile === "README.md") {
    return "../README.md";
  }

  return toFile.replace(/^docs\//, "");
}

function buildLanguageBar(currentLocale) {
  return LOCALES.map((locale) => {
    const url = resolvePath(currentLocale.file, locale.file);
    const label = locale.label;
    if (locale.id === currentLocale.id) {
      return `**${label}**`;
    }
    return `[${label}](${url})`;
  }).join(" · ");
}

function getApiName(api, locale) {
  return locale.useChineseApiText ? api.name_zh : api.name;
}

function getApiDescription(api, locale) {
  return locale.useChineseApiText ? api.description_zh : api.description;
}

function buildCatalogSections(locale) {
  const msg = getMessages(locale.id);
  const grouped = new Map();

  for (const api of apis) {
    if (!grouped.has(api.category)) grouped.set(api.category, []);
    grouped.get(api.category).push(api);
  }

  const sections = [];
  const categoryOrder = Object.keys(categories);

  for (const category of categoryOrder) {
    const items = grouped.get(category);
    if (!items?.length) continue;

    const categoryName = msg.categories[category] ?? categories[category].name;
    sections.push(`## ${categoryName}`);
    sections.push("");
    sections.push(`| ${msg.tableHeaders.join(" | ")} |`);
    sections.push(`| ${msg.tableHeaders.map(() => "---").join(" | ")} |`);

    for (const api of items) {
      sections.push(
        `| [${escapeCell(getApiName(api, locale))}](${api.docs_url}) | ${msg.auth[api.auth]} | ${msg.pricing[api.pricing]} | ${yesNo(api.https, msg)} | ${yesNo(api.cors, msg)} | ${yesNo(api.china_accessible, msg)} | ${escapeCell(getApiDescription(api, locale))} | [${msg.docsLink}](${api.docs_url}) |`
      );
    }

    sections.push("");
  }

  return sections.join("\n").trim();
}

function buildReadme(locale) {
  const msg = getMessages(locale.id);
  const generatedAt = new Date().toISOString().slice(0, 10);
  const verifiedCount = apis.filter((api) => api.verified).length;
  const noAuthCount = apis.filter((api) => api.auth === "none").length;
  const licensePath = locale.file === "README.md" ? "LICENSE" : "../LICENSE";

  const fieldRows = msg.fields
    .map(([field, description]) => `| ${field} | ${description} |`)
    .join("\n");

  const featureList = msg.features.map((item) => `- ${item}`).join("\n");
  const languageBar = buildLanguageBar(locale);
  const catalog = buildCatalogSections(locale);
  const rtlPrefix = locale.rtl ? '<div dir="rtl">\n\n' : "";
  const rtlSuffix = locale.rtl ? "\n\n</div>" : "";

  return `${rtlPrefix}# Free APIs Hub

**${msg.languagesTitle}**: ${languageBar}

${msg.tagline}

[![API Count](https://img.shields.io/badge/APIs-${apis.length}-blue)](#${slugify(msg.catalogTitle)})
[![Verified](https://img.shields.io/badge/Verified-${verifiedCount}-green)](#${slugify(msg.fieldsTitle)})
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](${licensePath})

> ${msg.disclaimer}

## ${msg.featuresTitle}

${featureList}

## ${msg.quickStartTitle}

\`\`\`bash
npm install
npm run validate   ${msg.validateComment}
npm run export     ${msg.exportComment}
npm run health-check
\`\`\`

## ${msg.contributingTitle}

${msg.contributingBody}

${msg.contributingNote}

## ${msg.fieldsTitle}

| ${msg.fieldHeaders.join(" | ")} |
| ${msg.fieldHeaders.map(() => "---").join(" | ")} |
${fieldRows}

## ${msg.statsTitle}

- ${msg.statsTotal}: **${apis.length}**
- ${msg.statsVerified}: **${verifiedCount}**
- ${msg.statsNoAuth}: **${noAuthCount}**
- ${msg.statsGenerated}: **${generatedAt}**

## ${msg.catalogTitle}

<!-- AUTO-GENERATED:START -->
${catalog}
<!-- AUTO-GENERATED:END -->

## ${msg.licenseTitle}

[MIT](${licensePath})${rtlSuffix}
`;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af\u0400-\u04ff\u0600-\u06ff\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

await mkdir(path.join(ROOT, "docs"), { recursive: true });
await mkdir(path.join(ROOT, "dist"), { recursive: true });

for (const locale of LOCALES) {
  const outputPath = path.join(ROOT, locale.file);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, buildReadme(locale));
}

const catalogPath = path.join(ROOT, "dist", "catalog.json");
await writeFile(
  catalogPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString().slice(0, 10),
      count: apis.length,
      locales: LOCALES.map((locale) => locale.id),
      apis,
    },
    null,
    2
  )
);

console.log(
  `Exported ${LOCALES.length} README files and dist/catalog.json (${apis.length} APIs).`
);
