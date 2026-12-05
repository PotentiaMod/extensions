import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const extensionsPath = resolve(root, "exts", "catty.json");
const outputPath = resolve(root, "exts", "cattymod.json");

const extensions = JSON.parse(readFileSync(extensionsPath, "utf-8"));

const library = {
  extensions: extensions
    .map((ext) => ({
      slug: `https://cattymod.app/extensions/${ext.url || ext.slug || ext.code}`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://cattymod.app/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  //by: ext.credits.split(",").map((name) => ({ name: name.trim() })),
    })),
};

writeFileSync(outputPath, JSON.stringify(library, null, 2) + "\n");
console.log(`Generated ${library.extensions.length} extensions`);
console.log(`✓ Library generated successfully!`);