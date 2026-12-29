// Name: Platform Detector
// ID: POTPlatformDetector
// Description: Detects whenever the platform was a Scratch mod or not.
// By: GaiaWindWave90
// License: MPL-2.0
/**
 * Based on the ElectraMod Detector extension
 *
 */
(function (Scratch) {
    "use strict";
class platformDetector {
    getInfo() {
      return {
        id: 'platformDetector',
        name: 'Platform Detector',
        color1: '#96619A',
        blocks: [
          {
            opcode: 'isPotentiaMod',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is PotentiaMod?'
          },
		  {
            opcode: 'isGaiaMod',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is GaiaMod?'
          },
		  {
            opcode: 'isNitroBolt',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is NitroBolt?'
          },
          {
            opcode: 'isSpinachMod',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is SpinachMod?'
          },
		  {
            opcode: 'isDash',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is Dash?'
          },
		  {
            opcode: 'isMistWarp',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is MistWarp?'
          },
		  {
            opcode: 'isElectraMod',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is ElectraMod?'
          },
		  {
            opcode: 'isPenguinMod',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'Is a PenguinMod fork?'
          }
        ]
      };
    }
  
    isPotentiaMod() {
      this.ispot = Scratch.extensions.isPotentiaMod
    ? "true"  : "false";
  return this.ispot
    }
    isGaiaMod() {
      this.isgm = Scratch.extensions.isGaiaMod
    ? "true"  : "false";
  return this.isgm
    }
    isNitroBolt() {
      this.isnb = Scratch.extensions.isNitroBolt
    ? "true"  : "false";
  return this.isnb
    }
    isSpinachMod() {
      this.issm = Scratch.extensions.isSpinachMod
    ? "true"  : "false";
  return this.issm
    }
    isDash() {
      this.isdash = Scratch.extensions.isDash
    ? "true"  : "false";
  return this.isdash
    }
	    isMistWarp() {
      this.ismw = Scratch.extensions.isMistWarp
    ? "true"  : "false";
  return this.ismw
    }
    isElectraMod() {
      this.isem = Scratch.extensions.isElectraMod
    ? "true"  : "false";
  return this.isem
    }
    isPenguinMod() {
      this.ispm = Scratch.extensions.isPenguinMod
    ? "true"  : "false";
  return this.ispm
    }
  }
  
  Scratch.extensions.register(new platformDetector());
})(Scratch);