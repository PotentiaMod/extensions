import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const extensionsPath = resolve(root, "exts", "exts.json");
const outputPath = resolve(root, "exts", "library.json");

const extensions = JSON.parse(readFileSync(extensionsPath, "utf-8"));

const library = {
  extensions: extensions
    .map((ext) => ({
      slug: `${ext.url}`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `${ext.thumb}` || `https://gaiawindwave90.github.io/gm-extensions/images/GaiaWindWave90/PonySpawner.png`,
	  by: ext.credits.split(",").map((name) => ({ name: name.trim() })),
    })),
};

writeFileSync(outputPath, JSON.stringify(library, null, 2) + "\n");
console.log(`Generated ${library.extensions.length} extensions`);
