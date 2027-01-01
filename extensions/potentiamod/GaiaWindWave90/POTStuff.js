// Name: PotentiaMod Stuff
// ID: POTStuff
// Description: Something that I will try to do stuff on. Inspired by the AcidMod Test extension. Some of the blocks comes from PenguinMod.
// By: GaiaWindWave90
// License: MPL-2.0
(function (Scratch) {
	"use strict";
	
	const vm = Scratch.vm;
  const runtime = vm.runtime
    const looksCore = runtime.ext_scratch3_looks;
  
  const degrees = Math.PI/180;
 
  
  const stopIcon =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAQlBMVEUAAAC/UFC8Q0OzTU24SEi4SEi3SEi4R0e4SEi4SEi4SEi4SEi7SUm8SUnMTk7MT0/OT0/PT0/gVVXiVVXsWVn///+CoOd2AAAAC3RSTlMAEBMUu7zLz9D8/dIXnJwAAAABYktHRBXl2PmjAAAAxklEQVRIx+3WwRKDIBAD0JWqVEOtWv7/W3twOqKwELzW3N9wYhORMMYiztgZUZMUAKxqmh5Kno/MG256nzI59Z2mB+BWH+XzUt5RhWoyQjFZkTQFkTBFERlCnAwlDoYUgaHFblpaeL86AK0MvNjMIABmT2cGIAAWniw3ucm/k9ovduEjXzgXtUfJmtrTt9VZzYH9FSB/xvfKZMsiLFmuko61zBTfucjL9RpXf6nEU2MhPxXS86J+kORmjz6V6seViOnG8oT7ApMcjsYZwhXCAAAAAElFTkSuQmCC";
	
	 if (!Scratch.extensions.unsandboxed) {
    throw new Error('This example must run unsandboxed');
  }
	
	const BlockType = Scratch.BlockType;
    const ArgumentType = Scratch.ArgumentType;
    const Cast = Scratch.Cast;
	
	var runTimer = 0;
	var lastValues = {};
	
	 const variables = {};

  const WaitFacts = [
    '1000 Milliseconds = 1 Second',
    '60 Seconds = 1 Minute',
    '100 Seconds = 1 Minute and 40 Seconds',
    '60 Minutes = 1 Hour',
    '24 Hours = 1 Day',
    '7 Day = 1 Week',
    '4 Weeks = 1 Month',
    '12 Months = 1 Year',
    '10 Years = 1 Decade',
    '10 Decades = 1 Century',
  ];
  let DAYMENU = [
    'days',
    'weeks',
    'months'
  ];
  let MATHMENU = [
    'plus',
    'minus',
    'times',
    'divided by',
    'to the power of'
  ];
    
	document.addEventListener("resize", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenResized");
  });

  document.addEventListener("wheel", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenScrolled");
  });
  
    document.addEventListener("message", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenMessagePosted");
  });
  
  document.addEventListener("contextmenu", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenContextMenuShows");
  });
  
    document.addEventListener("load", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenLoading");
  });
  
  document.addEventListener("unload", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenUnloading");
  });
  
    document.addEventListener("canplay", (event) => {
    Scratch.vm.runtime.startHats("POTStuff_whenAnyMediaPlays");
  });

    // Public JS
	class POTStuff {
		constructor() {
			//Taken from 'Lily's More Events'
      runtime.shouldExecuteStopClicked = true;
      runtime.on("BEFORE_EXECUTE", () => {
        runTimer++;
        runtime.shouldExecuteStopClicked = false;

        runtime.startHats("POTStuff_always");
      });
	  runtime.on("PROJECT_START", () => {
        runTimer = 0;
      });
      runtime.on("PROJECT_STOP_ALL", () => {
        runTimer = 0;
        if (runtime.shouldExecuteStopClicked)
          queueMicrotask(() =>
            runtime.startHats("POTStuff_whenstopclicked")
          );
      });
      runtime.on("AFTER_EXECUTE", () => {
        runtime.shouldExecuteStopClicked = true;
      });
      const originalGreenFlag = vm.greenFlag;
      vm.greenFlag = function () {
        runtime.shouldExecuteStopClicked = false;
        originalGreenFlag.call(this);
      };
    }
	 static get ROTATION_STYLE_LOOK_AT () {
        return 'look at';
    }
		
	  getInfo() {
		return {
		  id: "POTStuff",
		  name: "PotentiaMod Stuff Extension",
		  color1: "#4800cc",
		  color2: "#16008A",
		  color3: "#7241CC",
		  blocks: [
          {
          opcode: 'daysSincePokemonScarletViolet',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Days since Pokémon Scarlet and Violet',
		  disableMonitor: true,
		  extensions: ["colours_sensing"],
           },
		   {
           opcode: 'isMobile',
          blockType: Scratch.BlockType.BOOLEAN,
          text: 'Mobile?',
          disableMonitor: true,
           },
		   {
          opcode: 'projectURL',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Project URL',
          disableMonitor: true,
          extensions: ["colours_sensing"],
		   },
		   {
          opcode: 'openUrl',
          blockType: BlockType.COMMAND,
          text: 'Open URL: [URL]',
          arguments: {
          URL: {
          type: Scratch.ArgumentType.STRING,
           defaultValue: 'https://potentiamod.github.io/'
          }
          },
          extensions: ['colours_sensing']
          },
          {
          opcode: 'executeJavascript',
          blockType: BlockType.COMMAND,
          text: 'Execute Javascript: [SCRIPT]',
          arguments: {
           SCRIPT: {
          type: Scratch.ArgumentType.STRING,
          defaultValue: 'alert("It\'s not what you think!");'
          }
          },
          extensions: ['colours_sensing']
          },
		   "---",
          {
          opcode: "always",
          blockType: Scratch.BlockType.EVENT,
          text: 'Always',
          isEdgeActivated: false,
          extensions: ["colours_event"],
          },
		  {
          opcode: "whenScrolled",
          blockType: Scratch.BlockType.EVENT,
          text: 'When scrolled',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenAnyMediaPlays",
          blockType: Scratch.BlockType.EVENT,
          text: 'When any media plays',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenContextMenuShows",
          blockType: Scratch.BlockType.EVENT,
          text: 'When the context menu shows',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenLoading",
          blockType: Scratch.BlockType.EVENT,
          text: 'When loading',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenUnloading",
          blockType: Scratch.BlockType.EVENT,
          text: 'When unloading',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenMessagePosted",
          blockType: Scratch.BlockType.EVENT,
          text: 'When something is messaged',
          isEdgeActivated: false,
		  extensions: ["colours_event"],
          },
		  {
          opcode: "whenstopclicked",
          blockType: Scratch.BlockType.EVENT,
          text: 'When [STOP] clicked',
          isEdgeActivated: false,
		  arguments: {
            STOP: {
              type: Scratch.ArgumentType.IMAGE,
              dataURI: stopIcon,
            },
          },
          extensions: ["colours_event"],
          },
		   "---",
       //Copied from DinosaurMod			
	      {
          opcode: 'showAllsprites',
          text: 'show all sprites',
          blockType: Scratch.BlockType.COMMAND,
		  extensions: ["colours_looks"],
          arguments: {}
          },
          {
          opcode: 'hideAllsprites',
          text: 'hide all sprites',
          blockType: Scratch.BlockType.COMMAND,
		  extensions: ["colours_looks"],
          arguments: {}
          },
		  {
			  opcode: "stopTalking",
			  blockType: Scratch.BlockType.COMMAND,
			  text: 'Stop speaking',
	     	  extensions: ["colours_looks"],
			},
		    {
			  opcode: "previousCostume",
			  blockType: Scratch.BlockType.COMMAND,
			  text: 'Previous costume',
	     	  extensions: ["colours_looks"],
			},
			{
			  opcode: "previousBackdrop",
			  blockType: Scratch.BlockType.COMMAND,
			  text: 'Previous backdrop',
	     	  extensions: ["colours_looks"],
			},
		   "---",
          {
          opcode: 'middle',
          text: 'Go to the middle',
          extensions: ['colours_motion'],
          blockType: BlockType.COMMAND,
          disableMonitor: false,
          },
		  "---",
			{
			  opcode: "newLine",
			  blockType: Scratch.BlockType.REPORTER,
			  text: 'New line',
			  disableMonitor: true,
	     	  extensions: ["colours_operators"],
			},
			{
			  opcode: "readLineInMultilineText",
			  blockType: Scratch.BlockType.REPORTER,
			  text: 'Read [TEXT] in [LINE]',
			  disableMonitor: true,
			  arguments: {
                        LINE: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: '1'
                        },
						TEXT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'apple\nbanana'
                        }
                     },
	     	  extensions: ["colours_operators"],
			},
			{
			  opcode: "tabCharacter",
			  blockType: Scratch.BlockType.REPORTER,
			  text: 'Tab character',
			  disableMonitor: true,
	     	  extensions: ["colours_operators"],
			},
		   "---",
          {
          opcode: 'waitMinutes',
          text: 'Wait [MINS] minutes',
          blockType: Scratch.BlockType.COMMAND,
          arguments: {
           MINS: {
          type: Scratch.ArgumentType.NUMBER,
          defaultValue: '1'
                 }
              },
          extensions: ["colours_control"],
          },
          {
          opcode: 'waitHours',
          text: 'Wait [HR] hours',
          blockType: Scratch.BlockType.COMMAND,
          arguments: {
              HR: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: '1'
                  }
                },
          extensions: ["colours_control"],
          },
		  {
          opcode: 'waitDays',
          text: 'Wait [DAY] days',
          blockType: Scratch.BlockType.COMMAND,
          arguments: {
              DAY: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: '1'
                  }
                },
          extensions: ["colours_control"],
          },
		  {
            blockType: Scratch.BlockType.XML,
            xml: '<block type="control_get_counter"/>',
          },
          {
            blockType: Scratch.BlockType.XML,
            xml: '<block type="control_incr_counter"/>',
          },
          {
            blockType: Scratch.BlockType.XML,
            xml: '<block type="control_clear_counter"/>',
          },
		/////
			
		  ],
		  menus: {
              DAYMENU: {
                acceptReporters: false,
                items: DAYMENU
              },
              MATHMENU: {
                acceptReporters: false,
                items: MATHMENU
              },
		      DirectMenu: {
                acceptReporters: false,
                items: ['left','right']
              },
           }
		};
	  }
  
	  daysSincePokemonScarletViolet (args, util){
const msPerDay = 24 * 60 * 60 * 1000;
        const start = new Date(2022, 10, 18); // Months are 0-indexed.
        const today = new Date();
        const dstAdjust = today.getTimezoneOffset() - start.getTimezoneOffset();
        let mSecsSinceStart = today.valueOf() - start.valueOf();
        mSecsSinceStart += ((today.getTimezoneOffset() - dstAdjust) * 60 * 1000);
        return mSecsSinceStart / msPerDay;
      }
	  
	  
	    waitMinutes (args, util) {
          return new Promise((resolve, reject) => {
      const timeInMilliseconds = args.MINS * 60000;
      setTimeout(() => {
        resolve();
      }, timeInMilliseconds);
    });
    }
	
	waitHours (args, util) {
        return new Promise((resolve, reject) => {
      const timeInMilliseconds = args.HR * 3600000;
      setTimeout(() => {
        resolve();
      }, timeInMilliseconds);
    });
    }
	
	waitDays (args, util) {
        return new Promise((resolve, reject) => {
      const timeInMilliseconds = args.DAY * 86400000;
      setTimeout(() => {
        resolve();
      }, timeInMilliseconds);
    });
    }
	
	openUrl (args) {
        window.open(args.URL, '_blank');
    }
	
	isMobile () {
        return typeof window !== 'undefined' && 'ontouchstart' in window;
    }
	
	executeJavascript (args) {
        new Function(args.SCRIPT)();
    }
	
	projectURL() {
        return window.location.href;
    }
	
	newLine() {
		return "\n";
	  }
	  
	  tabCharacter() {
		return "\t";
	  }
	  
	  readLineInMultilineText (args) {
        const line = (Cast.toNumber(args.LINE) ? Cast.toNumber(args.LINE) : 1) - 1;
        const text = Cast.toString(args.TEXT);
        const readline = text.split("\n")[line] || "";
        return readline;
    }
	
	replaceAll (args) {
        return Cast.toString(args.text).replaceAll(args.TERM, args.RES);
    }
    replaceFirst (args) {
        return Cast.toString(args.text).replace(args.TERM, args.RES);
    }
	
	showAllsprites (args, util) {
    const targets = Scratch.vm.runtime.targets;
    for (const target of targets) {
      if (!target.isStage) {
        target.setVisible(true)
      }
    }
  }
  hideAllsprites (args, util) {
    const targets = Scratch.vm.runtime.targets;
    for (const target of targets) {
      if (!target.isStage) {
        target.setVisible(false)
      }
    }
  }
  
  previousCostume (args, util) {
        looksCore._setCostume(
            util.target, util.target.currentCostume - 1, true
        );
    }
	
	previousBackdrop() {
        const stage = looksCore.runtime.getTargetForStage();
        looksCore._setBackdrop(
            stage, stage.currentCostume - 1, true
        );
    }
	
	stopTalking (_, util) {
        looksCore.say({ MESSAGE: '' }, util);
    }
  
  middle(args, util) {
        util.target.setXY(0, 0);
    }

	}
	Scratch.extensions.register(new POTStuff(Scratch.vm.runtime));
  })(Scratch);
  