const fs = require("node:fs");
const path = require("node:path");
const CleanCSS = require("clean-css");

const cssDirectory = path.resolve(__dirname, "..", "css");
const entryFile = path.join(cssDirectory, "main.css");
const outputFile = path.join(cssDirectory, "site.min.css");
const entryStyles = fs.readFileSync(entryFile, "utf8");
const importPattern = /^\s*@import\s+["']([^"']+)["'];?\s*$/gm;
const imports = [...entryStyles.matchAll(importPattern)];

if (imports.length === 0 || entryStyles.replace(importPattern, "").trim()) {
  throw new Error("css/main.css must contain only local CSS @import statements.");
}

const styles = imports
  .map(([, importPath]) => {
    const sourceFile = path.resolve(cssDirectory, importPath);

    if (!sourceFile.startsWith(`${cssDirectory}${path.sep}`)) {
      throw new Error(`CSS import must stay inside css/: ${importPath}`);
    }

    return fs.readFileSync(sourceFile, "utf8");
  })
  .join("\n");

const result = new CleanCSS({ level: 2 }).minify(styles);

if (result.errors.length > 0) {
  throw new Error(result.errors.join("\n"));
}

fs.writeFileSync(outputFile, `${result.styles}\n`);
console.log(`Generated ${path.relative(process.cwd(), outputFile)} (${result.stats.minifiedSize} bytes).`);
