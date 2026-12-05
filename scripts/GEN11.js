import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

///////// TurboWarp
const officialExtensionsPath = resolve(root, "data", "new-data", "tw-extensions.json");
const officialOutputPath = resolve(root, "exts", "turbowarp.json");
const twExt = JSON.parse(readFileSync(officialExtensionsPath, "utf-8"));

const officialLibrary = {
  extensions: twExt
    .map((ext) => ({
      slug: `https://extensions.turbowarp.org/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.turbowarp.org/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
    })),
};

writeFileSync(officialOutputPath, JSON.stringify(officialLibrary, null, 2) + "\n");
console.log(`Generated ${officialLibrary.extensions.length} extensions`);

///////// PenguinMod
const penguinExtensionsPath = resolve(root, "data", "new-data", "pm-extensions.json");
const penguinOutputPath = resolve(root, "exts", "penguinmod.json");
const pmExt = JSON.parse(readFileSync(penguinExtensionsPath, "utf-8"));

const penguinLibrary = {
  extensions: pmExt
    .map((ext) => ({
      slug: `https://extensions.penguinmod.com/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.penguinmod.com/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
    })),
};

writeFileSync(penguinOutputPath, JSON.stringify(penguinLibrary, null, 2) + "\n");
console.log(`Generated ${penguinLibrary.extensions.length} extensions`);

///////// CattyMod
const cattyExtensionsPath = resolve(root, "data", "new-data", "catty-extensions.json");
const cattyOutputPath = resolve(root, "exts", "cattymod.json");
const cattyExt = JSON.parse(readFileSync(cattyExtensionsPath, "utf-8"));

const cattyLibrary = {
  extensions: cattyExt
    .map((ext) => ({
      slug: `https://cattymod.app/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://cattymod.app/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
    })),
};

writeFileSync(cattyOutputPath, JSON.stringify(cattyLibrary, null, 2) + "\n");
console.log(`Generated ${cattyLibrary.extensions.length} extensions`);
/////////

console.log(`✓ Library generated successfully!`);