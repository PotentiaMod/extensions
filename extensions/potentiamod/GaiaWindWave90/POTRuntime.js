// Name: Runtime Tools
// ID: POTRunTime
// Description: Edits how well PotentiaMod's runtime is.
// By: GaiaWindWave90
// License: MPL-2.0
(function(Scratch) {
    const variables = {};
    let vm = Scratch.vm

    if (!Scratch.extensions.unsandboxed) {
      throw new Error('This extension must run unsandboxed');
    }
	
const renderer = Scratch.vm.runtime.renderer;
const runtime = Scratch.vm.runtime;
const Cast = Scratch.Cast;

  const requireNonPackagedRuntime = (blockName) => {
    if (vm.runtime.isPackaged) {
      alert(
        `To use the Runtime Tools ${blockName} block, the editor of the packaged project must uncheck "Remove raw asset data after loading to save RAM" under advanced settings in the packager.`
      );
      return false;
    }
    return true;
  };

  /**
   * @param {Blob} blob
   * @returns {Promise<string>}
   */
  const readAsDataURL = (blob) =>
    new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = (e) => reject(e);
      fr.readAsDataURL(blob);
    });


class POTRuntime {
  constructor(runtime) {
    this.runtime = runtime;
  }

  getInfo() {
    return {
		  id: "POTRuntime",
		  name: "Runtime Tools",
		  color1: "#DE8E00",
      blocks: [
          {
            opcode: 'loadExtension',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Load an extension from [TEXT]',
            arguments: {
              TEXT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "https://potentiamod.github.io/pot-extensions/GaiaWindWave90/POTStuff.js",
              },
            },
          },
          {
            opcode: 'refreshBlocks',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Refresh blocks',
          },
          "---",
          {
            opcode: 'setTurboMode',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Set Turbo Mode to [ENABLED]',
            arguments: {
              ENABLED: {
                type: Scratch.ArgumentType.STRING,
                menu: 'ENABLED_MENU'
              },
            },
          },
		   "---",
           {
            opcode: "addSprite",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Add sprite from URL [URL]',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
              },
            },
          },
          {
            opcode: "addCostume",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Add costume from URL [URL] named [NAME]',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Costume1",
              },
            },
          },
          {
            opcode: "addSound",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Add sound from URL [URL] named [NAME]',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Sound1",
              },
            },
          },
         {
            opcode: "renameSprite",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Rename sprite [TARGET] to [NAME]',
            arguments: {
              TARGET: {
                type: Scratch.ArgumentType.STRING,
                menu: "targets",
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Sprite1",
              },
            },
          },
          {
            opcode: "renameCostume",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Rename costume [COSTUME] to [NAME]',
            arguments: {
              COSTUME: {
                type: Scratch.ArgumentType.COSTUME,
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Costume1",
              },
            },
          },
          {
            opcode: "renameSound",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Rename sound [SOUND] to [NAME]',
            arguments: {
              SOUND: {
                type: Scratch.ArgumentType.SOUND,
              },
              NAME: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Sound1",
              },
            },
          },
          {
            opcode: "deleteSprite",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Delete sprite [TARGET]',
            arguments: {
              TARGET: {
                type: Scratch.ArgumentType.STRING,
                menu: "targets",
              },
            },
          },
          {
            opcode: "deleteCostume",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Delete costume [COSTUME]',
            arguments: {
              COSTUME: {
                type: Scratch.ArgumentType.COSTUME,
              },
            },
          },
          {
            opcode: "deleteSound",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Delete sound [SOUND]',
            arguments: {
              SOUND: {
                type: Scratch.ArgumentType.SOUND,
              },
            },
          },
          {
            opcode: "getAllSprites",
            blockType: Scratch.BlockType.REPORTER,
            text: 'All sprites',
          },
          {
            opcode: "getAllCostumes",
            blockType: Scratch.BlockType.REPORTER,
            text: 'All costumes',
          },
          {
            opcode: "getAllSounds",
            blockType: Scratch.BlockType.REPORTER,
            text: 'All sounds',
          },
		   "---",
          {
            opcode: "getFramerate",
            text: 'Framerate limit',
            blockType: Scratch.BlockType.REPORTER,
          },
          {
            opcode: "setFramerate",
            text: 'Set framerate limit to [fps]',
            blockType: Scratch.BlockType.COMMAND,
            arguments: {
              fps: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "30",
              },
            },
          },
          "---",
		  {
            opcode: "getStageSize",
            text: 'stage [stagesize]',
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              stagesize: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "width",
                menu: "stagesize",
              },
            },
          },
		  
          {
            opcode: 'setStageSize',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Set stage width: [WIDTH] height: [HEIGHT]',
            arguments: {
              WIDTH: {
            type: Scratch.ArgumentType.NUMBER,
            defaultValue: "640"
               },
              HEIGHT: {
            type: Scratch.ArgumentType.NUMBER,
            defaultValue: "360"
               },
            },
          },
         {
        opcode: 'widescreen',
        blockType: Scratch.BlockType.COMMAND,
        text: 'Widescreen',
        },
         {
        opcode: 'normal',
        blockType: Scratch.BlockType.COMMAND,
        text: 'Standard screen',
        },
       {
        opcode: 'widescreenMobile',
        blockType: Scratch.BlockType.COMMAND,
        text: 'Mobile Widescreen',
        },
         {
        opcode: 'normalMobile',
        blockType: Scratch.BlockType.COMMAND,
        text: 'Mobile Standard',
        },
          "---",
		  {
            opcode: "renderscale",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate(
              "Set canvas render size to width: [X] height: [Y]"
            ),
            arguments: {
              X: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "640",
              },
              Y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "360",
              },
            },
          },
          "---",
          {
            opcode: 'restartProject',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Restart project',
            arguments: {
              TEXT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },
          {
            opcode: 'enableDebug',
            blockType: Scratch.BlockType.COMMAND,
            text: 'Enable debug mode',
          },
          "---",
		  {
         opcode: 'setBackgroundColor',
         text: 'Set stage background color to [COLOR]',
         blockType: Scratch.BlockType.COMMAND,
         arguments: {
         COLOR: {
         type: Scratch.ArgumentType.COLOR,
                defaultValue: "#FFFFFF",
           }
          }
         },
          "---",
         {
            opcode: "reload",
            blockType: Scratch.BlockType.COMMAND,
            text: 'Reload',
            disableMonitor: true,
          },
		/////lols
      ],
        menus: {
          ENABLED_MENU: {
            acceptReporters: true,
            items: ['on', 'off']
          },
		  targets: {
            acceptReporters: true,
            items: "_getTargets",
          },
		  stagesize: {
            acceptReporters: true,
            items: [
              {
                text: "width",
                value: "width",
              },
              {
                text: "height",
                value: "height",
              },
            ],
          },
        }
    };
  }

  
    restartProject() {
      vm.greenFlag();
    }
    enableDebug() {
      vm.enableDebug();
    }
    async loadExtension({ TEXT }) {
      if (await vm.securityManager.canLoadExtensionFromProject(TEXT)) {
        vm.extensionManager.loadExtensionURL(TEXT);
      }
    }
	refreshBlocks() {
            vm.extensionManager.refreshBlocks();
        }
	setTurboMode(args) {
      vm.setTurboMode(args.ENABLED === 'on');
    }
	getFramerate() {
      return Scratch.vm.runtime.frameLoop.framerate;
    }

    setFramerate({ fps }) {
      fps = Scratch.Cast.toNumber(fps);
      Scratch.vm.setFramerate(fps);
    }

restartProject() {
      vm.greenFlag();
    }
	
    enableDebug() {
      vm.enableDebug();
    }

reload () {
	window.onbeforeunload = null;
     window.location.reload();
    }

//HELLO, PENGUINMOD!
 async addSprite(args, util) {
      const url = Cast.toString(args.URL);

      const response = await Scratch.fetch(url);
      const json = await response.arrayBuffer();

      try {
        await vm.addSprite(json);
      } catch (e) {
        console.error(e);
      }
    }

    async addCostume(args, util) {
      const targetId = util.target.id;
      const assetName = Cast.toString(args.NAME);

      const res = await Scratch.fetch(args.URL);
      const blob = await res.blob();

      if (!(this._typeIsBitmap(blob.type) || blob.type === "image/svg+xml")) {
        console.error(`Invalid MIME type: ${blob.type}`);
        return;
      }
      const assetType = this._typeIsBitmap(blob.type)
        ? runtime.storage.AssetType.ImageBitmap
        : runtime.storage.AssetType.ImageVector;

      const dataType =
        blob.type === "image/svg+xml"
          ? runtime.storage.DataFormat.SVG
          : runtime.storage.DataFormat.PNG;

      const arrayBuffer = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = () =>
          reject(new Error(`Failed to read as array buffer: ${fr.error}`));
        fr.readAsArrayBuffer(blob);
      });

      const asset = runtime.storage.createAsset(
        assetType,
        dataType,
        new Uint8Array(arrayBuffer),
        null,
        true
      );
      const md5ext = `${asset.assetId}.${asset.dataFormat}`;

      try {
        await vm.addCostume(
          md5ext,
          {
            asset,
            md5ext,
            name: assetName,
          },
          targetId
        );
      } catch (e) {
        console.error(e);
      }
    }

    async addSound(args, util) {
      const targetId = util.target.id;
      const assetName = Cast.toString(args.NAME);

      const res = await Scratch.fetch(args.URL);
      const buffer = await res.arrayBuffer();

      const storage = runtime.storage;
      const asset = storage.createAsset(
        storage.AssetType.Sound,
        storage.DataFormat.MP3,
        new Uint8Array(buffer),
        null,
        true
      );

      try {
        await vm.addSound(
          {
            asset,
            md5: asset.assetId + "." + asset.dataFormat,
            name: assetName,
          },
          targetId
        );
      } catch (e) {
        console.error(e);
      }
    }
    // End of PenguinMod's Code


    // Most of these are from Asset Manager
renameSprite(args, util) {
      const target = this._getTargetFromMenu(args.TARGET, util);
      if (!target || target.isStage) return;

      const name = Cast.toString(args.NAME);
      target.sprite.name = name;
    }

    renameCostume(args, util) {
      const target = util.target;
      const costumeName = Cast.toString(args.COSTUME);
      const costumeIndex = target.getCostumeIndexByName(costumeName);
      if (costumeIndex < 0) return;

      const name = Cast.toString(args.NAME);
      target.renameCostume(costumeIndex, name);
    }

    renameSound(args, util) {
      const target = util.target;
      const soundName = Cast.toString(args.SOUND);
      const soundIndex = this._getSoundIndexByName(soundName, util);
      if (soundIndex < 0) return;

      const name = Cast.toString(args.NAME);
      target.renameSound(soundIndex, name);
    }

    deleteSprite(args, util) {
      const target = this._getTargetFromMenu(args.TARGET, util);
      if (!target || target.isStage) return;

      Scratch.vm.deleteSprite(target.id);
    }

    deleteCostume(args, util) {
      const target = util.target;
      const costumeName = Cast.toString(args.COSTUME);
      const costumeIndex = target.getCostumeIndexByName(costumeName);
      if (costumeIndex < 0) return;

      if (target.sprite.costumes.length > 0) {
        target.deleteCostume(costumeIndex);
      }
    }

    deleteSound(args, util) {
      const target = util.target;
      const soundName = Cast.toString(args.SOUND);
      const soundIndex = this._getSoundIndexByName(soundName, util);
      if (soundIndex < 0) return;

      if (target.sprite.sounds.length > 0) {
        target.deleteSound(soundIndex);
      }
    }

    getAllSprites() {
      const spriteNames = [];
      const targets = Scratch.vm.runtime.targets;
      for (const target of targets) {
        // People reckoned the stage shouldn't be included
        if (target.isOriginal && !target.isStage) {
          spriteNames.push(target.sprite.name);
        }
      }
      return JSON.stringify(spriteNames);
    }

    getAllCostumes(args, util) {
      const costumeNames = [];
      const costumes = util.target.sprite.costumes;
      for (const costume of costumes) {
        costumeNames.push(costume.name);
      }
      return JSON.stringify(costumeNames);
    }

    getAllSounds(args, util) {
      const soundNames = [];
      const sounds = util.target.sprite.sounds;
      for (const sound of sounds) {
        soundNames.push(sound.name);
      }
      return JSON.stringify(soundNames);
    }

    getSpriteName(args, util) {
      return util.target.sprite.name ?? "";
    }

   getStageSize({ stagesize }) {
      if (stagesize === "width") {
        return Scratch.vm.runtime.stageWidth;
      } else if (stagesize === "height") {
        return Scratch.vm.runtime.stageHeight;
      }
      return 0;
    }

//...
	setStageSize(args) {
        if (vm) vm.setStageSize(
            Math.max(1, Scratch.Cast.toNumber(args.WIDTH)), Math.max(1, Scratch.Cast.toNumber(args.HEIGHT))
        );
    }
widescreen() {
        let width = 640;
        let height = 360;
        if (width <= 0) width = 1;
        if (height <= 0) height = 1;
        if (vm) vm.setStageSize(width, height);
    }
widescreenMobile() {
        let width = 360;
        let height = 640;
        if (width <= 0) width = 1;
        if (height <= 0) height = 1;
        if (vm) vm.setStageSize(width, height);
    }
    normal() {
        let width = 480;
        let height = 360;
        if (width <= 0) width = 1;
        if (height <= 0) height = 1;
        if (vm) vm.setStageSize(width, height);
    }
    normalMobile() {
        let width = 360;
        let height = 480;
        if (width <= 0) width = 1;
        if (height <= 0) height = 1;
        if (vm) vm.setStageSize(width, height);
    }
    renderscale({ X, Y }) {
      // The function normally expects a stage size and therefore scales by DPI.
      // However, this block is meant for a fixed pixel size
      // (usually used in conjunction with the pixelated resize rendering mode).
      // Therefore, scale it back according to the devicePixelRatio.
      const pixelRatio = window.devicePixelRatio || 1;
      Scratch.vm.renderer.resize(X / pixelRatio, Y / pixelRatio);
    }

setBackgroundColor(args) {
        let RGB;
        if (typeof args.COLOR === "number") {
            RGB = Scratch.Cast.toRgbColorObject(args.COLOR);
            this.runtime.renderer.setBackgroundColor(RGB.r / 255, RGB.g / 255, RGB.b / 255);
        } else {
            RGB = Scratch.Cast.toString(args.COLOR);
            RGB = RGB.startsWith("#") ? RGB.slice(1) : RGB;
            this.runtime.renderer.setBackgroundColor(
                parseInt(RGB.slice(0, 2), 16) / 255,
                parseInt(RGB.slice(2, 4), 16) / 255,
                parseInt(RGB.slice(4, 6), 16) / 255,
                RGB.length === 8 ? parseInt(RGB.slice(6, 8), 16) / 255 : 1
            )
        }
    }
	
	/* Utility Functions */

    _getSoundIndexByName(soundName, util) {
      const sounds = util.target.sprite.sounds;
      for (let i = 0; i < sounds.length; i++) {
        if (sounds[i].name === soundName) {
          return i;
        }
      }
      return -1;
    }

    // PenguinMod
    _typeIsBitmap(type) {
      return (
        type === "image/png" ||
        type === "image/bmp" ||
        type === "image/jpg" ||
        type === "image/jpeg" ||
        type === "image/jfif" ||
        type === "image/webp" ||
        type === "image/gif"
      );
    }

    _getTargetFromMenu(targetName, util) {
      let target = Scratch.vm.runtime.getSpriteTargetByName(targetName);
      if (targetName === "_myself_") target = util.target.sprite.clones[0];
      return target;
    }

    _getTargets() {
      const spriteNames = [];
      if (Scratch.vm.editingTarget && !Scratch.vm.editingTarget.isStage) {
        spriteNames.push({
          text: "myself",
          value: "_myself_",
        });
      }
      const targets = Scratch.vm.runtime.targets;
      for (let index = 1; index < targets.length; index++) {
        const target = targets[index];
        if (target.isOriginal) {
          spriteNames.push(target.getName());
        }
      }
      if (spriteNames.length > 0) {
        return spriteNames;
      } else {
        return [""];
      }
    }
}
    Scratch.extensions.register(new POTRuntime(Scratch.vm.runtime));
})(Scratch);