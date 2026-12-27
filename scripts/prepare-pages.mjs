import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import manifest from "../manifest.json" with { type: "json" };

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const entriesDir = resolve(root, "src/entries");
const folders = [...new Set(manifest.pages.map((page) => page.folder))];

for (const folder of folders) {
  rmSync(resolve(root, folder), { recursive: true, force: true });
}
rmSync(entriesDir, { recursive: true, force: true });

for (const page of manifest.pages) {
  const source = resolve(root, page.file);
  if (!existsSync(source)) {
    throw new Error(`Missing source for ${page.slug}: ${page.file}`);
  }

  const entryRel = `src/entries/${page.folder}/${page.slug}.tsx`;
  const entryAbs = resolve(root, entryRel);
  mkdirSync(dirname(entryAbs), { recursive: true });
  const importPath = `../../pages/${page.folder}/${page.slug}.canvas`;
  writeFileSync(
    entryAbs,
    `import App from "${importPath}";\nimport { mount } from "../../mount";\n\nmount(App);\n`,
  );

  const htmlDir = resolve(root, page.folder, page.slug);
  mkdirSync(htmlDir, { recursive: true });
  const script = `/${entryRel}`;
  writeFileSync(
    resolve(htmlDir, "index.html"),
    `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>${escapeHtml(page.title)}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="${script}"></script>
  </body>
</html>
`,
  );
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
