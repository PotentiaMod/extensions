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
		tag: ['turbowarp'],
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
		tag: ['penguinmod'],
    })),
};

writeFileSync(penguinOutputPath, JSON.stringify(penguinLibrary, null, 2) + "\n");
console.log(`Generated ${penguinLibrary.extensions.length} extensions`);

///////// SharkPool
const sharkExtensionsPath = resolve(root, "data", "new-data", "sp-extensions.json");
const sharkOutputPath = resolve(root, "exts", "sharkpool.json");
const spExt = JSON.parse(readFileSync(sharkExtensionsPath, "utf-8"));

const sharkLibrary = {
  extensions: spExt
    .map((ext) => ({
      slug: `https://sharkpool-sp.github.io/SharkPools-Extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://sharkpool-sp.github.io/SharkPools-Extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['sharkpool'],
    })),
};

writeFileSync(sharkOutputPath, JSON.stringify(sharkLibrary, null, 2) + "\n");
console.log(`Generated ${sharkLibrary.extensions.length} extensions`);

///////// Astra Editor
const astraExtensionsPath = resolve(root, "data", "new-data", "ae-extensions.json");
const astraOutputPath = resolve(root, "exts", "astraeditor.json");
const aeExt = JSON.parse(readFileSync(astraExtensionsPath, "utf-8"));

const astraLibrary = {
  extensions: aeExt
    .map((ext) => ({
      slug: `https://editors.astras.top/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://editors.astras.top/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['astraeditor'],
    })),
};

writeFileSync(astraOutputPath, JSON.stringify(astraLibrary, null, 2) + "\n");
console.log(`Generated ${astraLibrary.extensions.length} extensions`);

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
		tag: ['cattymod'],
    })),
};

writeFileSync(cattyOutputPath, JSON.stringify(cattyLibrary, null, 2) + "\n");
console.log(`Generated ${cattyLibrary.extensions.length} extensions`);

///////// CapivaraMod
const capivaraExtensionsPath = resolve(root, "data", "new-data", "capivara-extensions.json");
const capivaraOutputPath = resolve(root, "exts", "capivaramod.json");
const cmExt = JSON.parse(readFileSync(capivaraExtensionsPath, "utf-8"));

const capivaraLibrary = {
  extensions: cmExt
    .map((ext) => ({
      slug: `https://capivaramod.github.io/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://capivaramod.github.io/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['capivaramod'],
    })),
};

writeFileSync(capivaraOutputPath, JSON.stringify(capivaraLibrary, null, 2) + "\n");
console.log(`Generated ${capivaraLibrary.extensions.length} extensions`);

///////// CrispStrobe/BrickWright
const brickExtensionsPath = resolve(root, "data", "new-data", "brickwright-extensions.json");
const brickOutputPath = resolve(root, "exts", "crispstrobe.json");
const csExt = JSON.parse(readFileSync(brickExtensionsPath, "utf-8"));

const brickLibrary = {
  extensions: csExt
    .map((ext) => ({
      slug: `https://crispstrobe.github.io/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://crispstrobe.github.io/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['crispstrobe'],
    })),
};

writeFileSync(brickOutputPath, JSON.stringify(brickLibrary, null, 2) + "\n");
console.log(`Generated ${brickLibrary.extensions.length} extensions`);
/////////

console.log(`✓ Library generated successfully!`);