// Name: Anime Facts
// ID: POTAnimeFacts
// Description: Get facts about anime! Modified from the DOGS extension.
// By: GaiaWindWave90 <https://scratch.mit.edu/users/kinetaV/>
// Original: gabsthecuriouskid
// License: MPL-2.0

/**
 * Based on DOGS by gabsthecuriouskid
 *
 */
(function(Scratch) {
    const prefix = "ANIME_"
    const variables = {};

    if (!Scratch.extensions.unsandboxed) {
      throw new Error("this extension must be run unsandboxed");
    }

    let animeshows = [
	'Hamtaro',
	'Sailor Moon (TV series)',
	'Dragon Ball Z',
	'Naruto (TV series)',
	'One Piece (1999 TV series)',
	'Onegai My Melody',
	'Mr. Osomatsu',
	'Jankenman',
	'Corrector Yui',
	'Cardcaptor Sakura',
	'Doraemon (2005 TV series)',
	'Anpanman',
	'Pokémon (TV series)',
	'My Hero Academia (TV series)',
	'Digimon Adventure (1999 TV series)',
	'Kirby: Right Back at Ya!',
	'Flint the Time Detective',
	'Spy × Family (TV series)',
	'Sword Art Online (TV series)',
	'Chainsaw Man (TV series)',
	'JoJo\'s Bizarre Adventure'
	];

    class POTAnimeFacts {
        getInfo() {
            return {
              id: "POTAnimeFacts",
              name: "Anime Facts",
              color1: "#FF63E0",
              blocks: [
                {
                  opcode: prefix + 'great',
                  blockType: Scratch.BlockType.BOOLEAN,
                  text: 'Is anime great?',
                  disableMonitor: true,
                },
                {
                  opcode: prefix + 'info',
                  blockType: Scratch.BlockType.REPORTER,
                  text: 'Get anime series info: [ANISHOW]',
                  disableMonitor: true,
                  arguments: {
                    ANISHOW: {
                      type: Scratch.ArgumentType.STRING,
                      menu: 'ANISHOW_MENU'
                    }
                  }
                }
              ],
              menus: {
                ANISHOW_MENU: {
                  acceptReporters: true,
                  items: animeshows
                }
              }
            }
        }
        ANIME_great() {
          return true;
        }
        ANIME_info(args) {
          if (!animeshows.includes(args.ANISHOW)) {
            return "Please, no exploiting!"
          }
        
          let breed = args.ANISHOW
        
          return fetch("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exlimit=1&titles=" + encodeURIComponent(breed) + "&explaintext=1&exsectionformat=plain&format=json&origin=*")
            .then((response) => {
              if (response.ok) {
                return response.json();
              } else {
                throw new Error('Network response was not OK.');
              }
            })
            .then((data) => {
              // Extract the relevant information from the data object
              const pageId = Object.keys(data.query.pages)[0];
              let extract = data.query.pages[pageId].extract;
              extract = extract.replace(/\s{2,}/g, ' ');
              return extract.split('.').slice(0, 2).join('.') + '. (https://en.wikipedia.org/wiki/' + breed.replace(/\s/g, '_') + ")";
            })
            .catch((error) => {
              console.error(error);
              return 'Error!';
            });
        }
    }

    Scratch.extensions.register(new POTAnimeFacts());
})(Scratch);