// Name: Accent Theme Changer
// ID: POTAccentThemeChanger
// Description: Allow you to change color themes of the Accent.
// By: GaiaWindWave90
// License: MPL-2.0

/* Edited version of Block Theme Changer */
(function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error('This extension must be run unsandboxed!');
    }
	
	const isPot = Scratch.extensions.isPotentiaMod;
	const isPM = Scratch.extensions.isPenguinMod;
	const isMW = Scratch.extensions.isMistWarp;
	const isNB = Scratch.extensions.isNitroBolt;
	const isSM = Scratch.extensions.isSpinachMod;
	const isDB = Scratch.extensions.isDash;
	const isPM = Scratch.extensions.isPenguinMod; //only on PenguinMod built on newer TurboWarp
	const isGM = Scratch.extensions.isGaiaMod; //only on GaiaMod built on newer TurboWarp

    class POTAccentThemeChanger {
        getInfo() {
            return {
                id: 'POTAccentThemeChanger',
                name: 'Accent Theme Changer',
				color1: '#4973AD',
                blocks: [
                    {
                        opcode: 'setRedColor',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'set Accent color to red'
                    },
                    {
                        opcode: 'setBlueColor',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'set Accent color to blue'
                    },
                    {
                        opcode: 'setPurpleColor',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'set Accent color to purple'
                    },
                    {
                        opcode: 'setRainbowColor',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'set Accent color to rainbow'
                    },
                    {
                        blockType: BlockType.LABEL,
                        text: 'PenguinMod'
                    },
					{
                        opcode: 'setPMOrangeColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isPM,
                        text: 'set Accent color to orange'
                    },
                    {
                        opcode: 'setPMGreenColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isPM,
                        text: 'set Accent color to green'
                    },
                    {
                        opcode: 'setPMCyanColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isPM,
                        text: 'set Accent color to cyan'
                    },
                    {
                        blockType: BlockType.LABEL,
                        text: 'GaiaMod'
                    },
					{
                        opcode: 'setGMOrangeColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to orange'
                    },
                    {
                        opcode: 'setGMGreenColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to green'
                    },
                    {
                        opcode: 'setGMCyanColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to cyan'
                    },
                    {
                        opcode: 'setGMGaiaBlueColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to Gaia Blue'
                    },
                    {
                        opcode: 'setGMLimeColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to lime'
                    },
                    {
                        opcode: 'setGMSereneBlueColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to serene blue'
                    },
                    {
                        opcode: 'setGMMagentaColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to magenta'
                    },
                    {
                        opcode: 'setGMCorruptedBlueColor',
                        blockType: Scratch.BlockType.COMMAND,
						hideFromPalette: !isGM,
                        text: 'set Accent color to corrupted blue'
                    }
                ]
            };
        }

        _dispatchTheme(themeMode) {
            try {
                const store = window.ReduxStore;
                if (!store || typeof store.dispatch !== 'function') {
                    console.error("A ReduxStore object could not be found!");
                    return;
                }

                // Get the current immutable Theme object from the Redux state
                const currentState = store.getState();
                const currentThemeObj = currentState.scratchGui && currentState.scratchGui.theme && currentState.scratchGui.theme.theme;

                if (currentThemeObj && typeof currentThemeObj.set === 'function') {
                    const newThemeObj = currentThemeObj.set('accent', themeMode);

                    store.dispatch({
                        type: 'scratch-gui/theme/SET_THEME',
                        theme: newThemeObj
                    });
                } else {
                    console.error("Could not read the active immutable theme object from state.");
                }
            } catch (e) {
                console.error("Failed to update theme via ReduxStore:", e);
            }
        }

        setRedColor() {
            this._dispatchTheme('red');
          }
        setBlueColor() {
            this._dispatchTheme('blue');
          }
        setPurpleColor() {
            this._dispatchTheme('purple');
          }
        setRainbowColor() {
            this._dispatchTheme('rainbow');
          }


    }

    Scratch.extensions.register(new POTAccentThemeChanger());
})(Scratch);