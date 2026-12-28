/*
 * Hand-authored sources for the Low-Hammer campaign maps.
 *
 * Coordinates are map units on a 1000-wide canvas. `land` and `water` are rough outlines that the
 * generator roughens into coastlines, `sea` marks open water (anything else off the board is drawn as
 * neighbouring land), and each region grows outwards from its `seeds`. Run `npm run maps` after editing.
 *
 * `article` marks names that read as "the …" in a sentence.
 *
 * Locations are written as "type|Name"; the types are defined in LOCATION_TYPES.
 */

export const LOCATION_TYPES = {
  city:     { label:'City',            icon:'h-houses',  battle:'A street brawl in',        scenarios:['street-fight','hidden-treasure','occupy','item-lost','wyrdstone-hunt','great-library','rescue','protect-the-prince','defend-the-find'] },
  village:  { label:'Village',         icon:'h-house',   battle:'A raid on',                scenarios:['defend-the-village','occupy','finders-keepers','surprise-attack','protect-the-prince','hidden-treasure','defend-the-oasis','defend-the-find'] },
  port:     { label:'Port',            icon:'h-anchor',  battle:'A dockside fight at',      scenarios:['river-watch','street-fight','hidden-treasure','finders-keepers','item-lost','occupy'] },
  forest:   { label:'Woodland',        icon:'h-tree',    battle:'A skirmish in',            scenarios:['surprise-attack','encampment-raid','ogham-stones','breakthrough','finders-keepers','protect-the-prince','rescue','river-watch'] },
  marsh:    { label:'Marsh',           icon:'h-reeds',   battle:'A running fight through',  scenarios:['gift-of-truthsayers','river-watch','ogham-stones','finders-keepers','surprise-attack','haunted-treasure'] },
  pass:     { label:'Mountain pass',   icon:'h-peaks',   battle:'An ambush at',             scenarios:['through-black-fire-pass','breakthrough','surprise-attack','watchtower','encampment-raid','finders-keepers'] },
  crossing: { label:'River crossing',  icon:'h-bridge',  battle:'A stand at',               scenarios:['river-watch','breakthrough','surprise-attack','watchtower','occupy'] },
  mine:     { label:'Mine or hold',    icon:'h-pick',    battle:'A tunnel fight in',        scenarios:['the-gauntlet','defend-the-find','rescue','hidden-treasure','tomb-raid','item-lost'] },
  tomb:     { label:'Tomb',            icon:'h-tomb',    battle:'A tomb raid at',           scenarios:['tomb-raid','defend-the-tomb','haunted-treasure','the-gauntlet','item-lost','ogham-stones'] },
  ruins:    { label:'Ruins',           icon:'h-ruins',   battle:'A scavenging fight in',    scenarios:['haunted-treasure','wyrdstone-hunt','hidden-treasure','item-lost','the-gauntlet','defend-the-find','occupy','great-library'] },
  tower:    { label:"Wizard's tower",  icon:'h-tower',   battle:'A raid on',                scenarios:['wizards-tower','great-library','item-lost','defend-the-find'] },
  fort:     { label:'Fortress',        icon:'h-keep',    battle:'An assault on',            scenarios:['watchtower','breakthrough','rescue','defend-the-find','encampment-raid','protect-the-prince','occupy'] },
  stones:   { label:'Sacred site',     icon:'h-stones',  battle:'A clash of rites at',      scenarios:['ogham-stones','gift-of-truthsayers','item-lost','lost-temple-slann'] },
  temple:   { label:'Temple',          icon:'h-temple',  battle:'A desecration at',         scenarios:['lost-temple-slann','great-library','defend-the-find','tomb-raid','the-gauntlet','occupy','item-lost'] },
  oasis:    { label:'Oasis',           icon:'h-drop',    battle:'A fight for the water at', scenarios:['defend-the-oasis','encampment-raid','surprise-attack','finders-keepers','gift-of-truthsayers'] },
  camp:     { label:'Camp',            icon:'h-tent',    battle:'A night raid on',          scenarios:['encampment-raid','rescue','surprise-attack','protect-the-prince','defend-the-oasis','finders-keepers'] },
};

const FULL_SEA = [[[-40,-40],[1040,-40],[1040,800],[-40,800]]];

export const MAPS = [
  {
    id:'empire', name:'The Empire', game:'Total War: Warhammer', height:740, seed:11,
    blurb:'Elector counts, beastmen and things from Sylvania fight over the provinces of Sigmar.',
    sea:[[[-40,-40],[1040,-40],[1040,60],[880,120],[780,160],[600,140],[420,150],[250,170],[170,190],[90,240],[-40,260]]],
    land:[[[130,150],[250,105],[420,80],[600,60],[790,85],[850,170],[905,270],[930,380],[915,490],[900,590],[800,640],[720,700],[560,705],[400,715],[270,660],[190,560],[140,470],[120,350],[105,240]]],
    regions:[
      { id:'nordland', name:'Nordland', terrain:'forest', seeds:[[230,150],[350,130],[450,120]], blurb:'Fog-bound shores and the gloomy Forest of Shadows.', locations:['port|Salzenmund Quays','forest|The Forest of Shadows','stones|The Laurelorn Waystones','village|Dietershafen','tower|The Beacon Tower of Neues Emskrank'] },
      { id:'ostland', name:'Ostland & Ostermark', terrain:'forest', seeds:[[620,120],[740,150],[820,260],[850,350]], blurb:'The Empire’s eastern bulwark, where the cursed ruins of Mordheim still smoulder.', locations:['ruins|The Ruins of Mordheim','city|Wolfenburg','fort|Bechafen Keep','forest|The Deep Ostland Woods','tomb|The Barrows of the Bull'] },
      { id:'middenland', name:'Middenland', terrain:'forest', seeds:[[210,270],[330,260],[300,340]], blurb:'Wolf-worshippers hold the Fauschlag above the beast-haunted Drakwald.', locations:['forest|The Drakwald','city|Middenheim, the City of the White Wolf','fort|Carroburg Castle','temple|The Shrine of Ulric'] },
      { id:'hochland', name:'Hochland', terrain:'forest', seeds:[[530,240],[600,250]], blurb:'Hunters’ country, thick with game and with things that hunt back.', locations:['village|Hergig','forest|The Hunting Runs','pass|The Middle Mountain Trail','tower|Brass Keep Observatory'] },
      { id:'talabecland', name:'Talabecland', terrain:'forest', seeds:[[520,350],[650,360],[740,370]], blurb:'The Great Forest crowds the banks of the Talabec.', locations:['city|Talabheim, the Eye of the Forest','forest|The Great Forest','crossing|The Talabec Ferry','stones|Taal’s Clearing'] },
      { id:'reikland', name:'Reikland', terrain:'plain', seeds:[[210,440],[330,440],[270,540]], blurb:'Heartland of the Empire, seat of the Emperor and home of the Colleges of Magic.', locations:['city|The Back Alleys of Altdorf','forest|The Reikwald','tower|The Bright College','pass|Helmgart and Axe Bite Pass','mine|The Ubersreik Mines'] },
      { id:'stirland', name:'Stirland', terrain:'plain', seeds:[[520,480],[630,490]], blurb:'Rolling hills, ancient barrows and suspicious villagers.', locations:['village|Wurtbad','tomb|The Barrow Hills','crossing|The Stir Bridge','camp|The Halfling Muster in the Moot'] },
      { id:'sylvania', name:'Sylvania', terrain:'blight', seeds:[[790,490],[850,540]], blurb:'A blighted land where the dead outnumber the living and obey the von Carsteins.', locations:['fort|Castle Drakenhof','marsh|Hel Fenn','tomb|The Crypts of Waldenhof','forest|The Hunger Wood'] },
      { id:'averland', name:'Averland', terrain:'plain', seeds:[[620,610],[740,610]], blurb:'Horse-pastures and vineyards on the road to Black Fire Pass.', locations:['city|Averheim','pass|The Black Fire Road','village|The Long-Horn Pastures','ruins|The Burned Farms of Grenzstadt'] },
      { id:'wissenland', name:'Wissenland', terrain:'hills', seeds:[[360,620],[470,610]], blurb:'Foundry smoke rises from Nuln over a poor and stony province.', locations:['city|The Foundry Quarter of Nuln','mine|The Wissen Iron Pits','crossing|Pfeildorf Bridge','ruins|The Solland Ruins'] },
    ],
  },
  {
    id:'bretonnia', name:'Bretonnia', game:'Total War: Warhammer', height:740, seed:23,
    blurb:'Dukedoms, errant knights and the uncanny woods of Athel Loren.',
    sea:[[[-40,-40],[580,-40],[540,130],[400,140],[260,140],[190,200],[190,330],[230,450],[230,580],[220,680],[200,790],[-40,790]]],
    land:[[[140,95],[260,60],[400,70],[520,65],[640,110],[720,190],[780,290],[830,400],[850,520],[810,630],[690,680],[560,700],[400,710],[260,690],[180,640],[130,550],[190,480],[120,430],[80,370],[60,290],[150,250],[90,200]]],
    regions:[
      { id:'couronne', name:'Couronne', terrain:'plain', seeds:[[200,130],[320,120]], blurb:'The royal seat, with L’Anguille’s great lighthouse guarding the northern coast.', locations:['city|Couronne','port|The Lighthouse of L’Anguille','stones|The Grail Shrine of the Lady','camp|The Tourney Fields'] },
      { id:'lyonesse', name:'Lyonesse', terrain:'plain', seeds:[[130,290],[210,260]], blurb:'Storm-lashed castles and a long history of treachery.', locations:['port|Lyonesse Harbour','fort|Mousillon’s Border Keep','ruins|The Slums of Mousillon','marsh|The Grismerie Mire'] },
      { id:'arden', name:'Forest of Arden', article:true, terrain:'forest', seeds:[[370,220],[440,250]], blurb:'Artois’ dark forest, ruled by beastmen in all but name.', locations:['forest|The Heart of Arden','village|Artois','stones|The Herdstone Glade','mine|The Old Silver Workings','tower|The Hedge-Wizard’s Tower'] },
      { id:'gisoreux', name:'Gisoreux & Montfort', terrain:'hills', seeds:[[560,150],[650,230]], blurb:'Castles facing the Empire across the Grey Mountains.', locations:['fort|Castle Montfort','pass|The Gisoreux Gap','city|Gisoreux','tomb|The Cairns of the Grey Mountains'] },
      { id:'bordeleaux', name:'Bordeleaux', terrain:'plain', seeds:[[180,400],[250,430]], blurb:'Vineyards, merchant fleets and the first chapel of the Grail.', locations:['port|Bordeleaux Docks','village|The Vineyards of Bordeleaux','fort|Castle Bordeleaux','tower|The Enchantress’s Folly'] },
      { id:'bastonne', name:'Bastonne', terrain:'plain', seeds:[[380,370],[490,360]], blurb:'Birthplace of Gilles le Breton, and proud of it.', locations:['city|Bastonne','crossing|The Bridge at Grismerie','tomb|The Tomb of the Dragonslayer','village|Gilles’ Birthplace'] },
      { id:'parravon', name:'Parravon', terrain:'hills', seeds:[[640,340],[740,370]], blurb:'Clifftop eyries where the pegasus knights roost.', locations:['fort|The Eyries of Parravon','pass|The Vale of Pegasus','mine|The Grey Mountain Delvings','village|The Cliffs of Shadow','stones|The Lady’s Standing Stones'] },
      { id:'chalons', name:'Forest of Châlons', article:true, terrain:'forest', seeds:[[380,490],[480,500]], blurb:'A wood of ambushes, lost knights and greenskin war-trails.', locations:['forest|The Woods of Châlons','stones|The Ring of Lost Knights','camp|The Greenskin War-Camp','ruins|The Abandoned Abbey'] },
      { id:'carcassonne', name:'Brionne & Carcassonne', terrain:'plain', seeds:[[230,600],[340,630],[450,630]], blurb:'Shepherd-soldiers watch the southern passes for orcs.', locations:['port|Brionne','fort|The Watchtowers of Carcassonne','pass|The Irrana Trail','village|The Shepherd Villages','stones|The Shrine of the Shepherdess'] },
      { id:'athel-loren', name:'Athel Loren', terrain:'forest', seeds:[[650,540],[750,540],[610,620]], blurb:'The forest watches. Few who enter uninvited ever leave.', locations:['stones|The Oak of Ages','forest|The Wildwood','temple|The King’s Glade','crossing|The Waystone Ford at Quenelles'] },
    ],
  },
  {
    id:'badlands', name:'The Badlands', game:'Total War: Warhammer', height:720, seed:37,
    blurb:'Dwarf holds, renegade crowns and the greenskin tribes south of Black Fire Pass.',
    sea:[[[-40,200],[60,190],[170,230],[290,240],[400,310],[380,400],[310,450],[300,520],[330,600],[330,780],[-40,780]]],
    land:[[[70,110],[210,80],[370,60],[520,45],[680,60],[830,90],[880,210],[870,340],[890,470],[850,600],[730,660],[560,665],[400,660],[285,620],[230,520],[240,420],[310,380],[345,330],[290,285],[170,300],[60,250]]],
    regions:[
      { id:'border-princes', name:'Border Princes', article:true, terrain:'plain', seeds:[[140,180],[260,190]], blurb:'Every hill has a castle, and every castle a self-crowned prince.', locations:['fort|The Castle of the Latest Prince','village|Matorea','ruins|Myrmidens','camp|The Mercenary Wintering Grounds'] },
      { id:'black-fire-pass', name:'Black Fire Pass', terrain:'hills', seeds:[[420,110],[530,100]], blurb:'Where Sigmar broke the orcs, and where every invasion of the Empire still begins.', locations:['pass|Black Fire Pass','tomb|The Battlefield Cairns','fort|The Pass Fortress','mine|Karak Hirn’s Wind Tunnels'] },
      { id:'silver-road', name:'The Silver Road', terrain:'mountain', seeds:[[690,140],[790,170]], blurb:'The everlasting realm: Karaz-a-Karak and its watch-halls.', locations:['mine|The Under-Halls of Karaz-a-Karak','pass|The Silver Road','crossing|Black Water Dam','temple|The Shrine of Grungni'] },
      { id:'barak-varr', name:'Barak Varr', terrain:'plain', seeds:[[370,250],[390,330]], blurb:'The dwarf sea-gate at the head of the Black Gulf.', locations:['port|Barak Varr, Gate to the Gulf','crossing|The Blood River Mouth','camp|The Wreckers’ Camp','tower|The Dun Lighthouse'] },
      { id:'blood-river', name:'Blood River Valley', terrain:'waste', seeds:[[520,220],[540,290]], blurb:'Red silt, older battlefields and Varenka’s restless dead.', locations:['crossing|The Blood River Fords','tomb|The Varenka Barrows','village|Dok Karaz','ruins|The Broken Watch-Post'] },
      { id:'death-pass', name:'Death Pass', terrain:'mountain', seeds:[[720,290],[800,330]], blurb:'Karak Eight Peaks: contested by dwarfs, night goblins and skaven at once.', locations:['mine|The Depths of Karak Eight Peaks','pass|Death Pass','ruins|The Fallen Surface City','stones|The Night Goblin Idol'] },
      { id:'the-badlands', name:'The Badlands', terrain:'waste', seeds:[[490,410],[600,420],[420,440]], blurb:'Parched rock and roaming tribes. The biggest boss waters here.', locations:['camp|Ekrund War-Camp','oasis|The Stinking Waterhole','stones|The Rock of Gork (or Mork)','pass|The Dragonback Defile','ruins|The Half-Buried Dwarf Outpost'] },
      { id:'karak-azul', name:'Karak Azul', terrain:'mountain', seeds:[[740,470],[790,540]], blurb:'The Iron Peak endures, encircled by the goblins of Black Crag.', locations:['mine|The Iron Peak Forges','fort|Black Crag','pass|The Thunder Mountain Track','temple|The Ancestor Vault'] },
      { id:'marshes', name:'Marshes of Madness', article:true, terrain:'marsh', seeds:[[370,570],[520,580]], blurb:'Fever, will-o’-the-wisps and Morgheim’s silent streets.', locations:['marsh|The Marshes of Madness','ruins|Morgheim','tomb|The Drowned Necropolis','village|The Stilt Village'] },
    ],
  },
  {
    id:'kislev', name:'Kislev & the Northern Wastes', game:'Total War: Warhammer III', height:720, seed:41,
    blurb:'The Ice Court stands between the Realm of Chaos and everything south of it.',
    sea:[[[-40,40],[170,50],[270,170],[260,290],[220,380],[200,470],[190,560],[60,640],[-40,650]]],
    land:[[[150,80],[300,50],[470,40],[650,45],[820,70],[890,180],[900,310],[880,440],[840,560],[700,630],[540,660],[380,650],[240,630],[140,560],[130,470],[150,370],[200,280],[220,170]]],
    regions:[
      { id:'northern-wastes', name:'The Northern Wastes', terrain:'chaos', seeds:[[330,100],[480,90],[620,90]], blurb:'Mutated steppe beneath a sky that watches back.', locations:['stones|The Monolith of Skulls','camp|The Kurgan Horde-Camp','ruins|The Fallen Watch-Kremlin','temple|The Altar of the Four'] },
      { id:'troll-country', name:'Troll Country', terrain:'snow', seeds:[[300,230],[400,240]], blurb:'Empty, freezing and extremely well named.', locations:['marsh|The Frozen Mire','stones|The Ogham Ring of the Old Folk','mine|The Troll Caves','village|The Last Stanitsa','fort|The Border Watch-Kremlin'] },
      { id:'praag', name:'Praag', terrain:'snow', seeds:[[560,220],[640,250]], blurb:'The Cursed City, where the walls still scream from the Great War.', locations:['city|The Haunted Quarter of Praag','fort|The Mountain Gate','tomb|The Graves of the Great War','tower|The Opera House Spire','crossing|The Lynsk Bridge'] },
      { id:'goromadny', name:'Goromadny Mountains', article:true, terrain:'mountain', seeds:[[790,180],[820,290]], blurb:'Ogre trails and lost mines at the edge of the Dark Lands.', locations:['pass|High Pass','mine|The Goromadny Gold Seams','camp|The Ogre Feasting Ground','ruins|Karak Vlag, the Lost Hold'] },
      { id:'erengrad', name:'Erengrad', terrain:'snow', seeds:[[210,400],[290,440]], blurb:'Kislev’s only great port, fought over by Norscan raiders.', locations:['port|Erengrad Harbour','city|The Merchants’ Quarter','crossing|The Lynsk Ice Crossing','fort|The Norscan Beachhead'] },
      { id:'kislev-city', name:'City of Kislev', article:true, terrain:'snow', seeds:[[470,390],[560,390]], blurb:'The Bokha Palace and the Tzarina’s ice witches.', locations:['city|The Gospodar Square','temple|The Great Orthodoxy Cathedral','crossing|The Urskoy Bridges','tower|The Frozen Tower'] },
      { id:'eastern-oblast', name:'Eastern Oblast', article:true, terrain:'snow', seeds:[[720,400],[800,460]], blurb:'Ungol herders ride the open steppe.', locations:['village|Volksgrad','camp|The Ungol Horse-Camp','tomb|The Kurgans of the Khan-Queens','fort|Fort Jakova'] },
      { id:'southern-oblast', name:'Southern Oblast', article:true, terrain:'forest', seeds:[[330,560],[490,560],[630,560]], blurb:'Birch woods, bear-shrines and the road to the Empire.', locations:['forest|The Birchwood of Ursun','village|Zavastra','stones|Ursun’s Bear Shrine','crossing|The Ford on the Imperial Road'] },
    ],
  },
  {
    id:'ulthuan', name:'Ulthuan', game:'Total War: Warhammer II', height:760, seed:53,
    blurb:'Ten elven kingdoms ring the Inner Sea, with the Great Vortex turning at its heart.',
    sea:FULL_SEA,
    land:[[[230,150],[330,90],[430,110],[500,70],[620,60],[730,110],[790,190],[860,270],[880,380],[850,490],[780,580],[680,640],[560,690],[430,690],[310,670],[210,610],[150,510],[130,400],[150,280]]],
    water:[[[400,320],[480,290],[560,305],[600,370],[610,450],[570,530],[490,570],[420,540],[385,460],[380,380]]],
    regions:[
      { id:'nagarythe', name:'Nagarythe', terrain:'blight', seeds:[[260,190],[350,160]], blurb:'The Shadowlands: grim warriors, older grudges and dark elf landings.', locations:['ruins|The Ruins of Anlec','fort|Dragon Spine Outpost','tomb|The Tomb of the Shadow King’s Line','marsh|The Moors of Nagarythe'] },
      { id:'chrace', name:'Chrace', terrain:'forest', seeds:[[560,120],[660,130]], blurb:'Lion-haunted pines and the best axemen on the island.', locations:['forest|The White Lion Hunts','village|Tor Achare','pass|The Charandis Pass','port|The Elisia Landings'] },
      { id:'cothique', name:'Cothique', terrain:'hills', seeds:[[760,240],[800,300]], blurb:'Mariners and sea-monsters on the wild north-east shore.', locations:['port|Tor Koruali','ruins|Mistnar','crossing|The Sea-Arch Causeway','temple|The Temple of Mathlann'] },
      { id:'avelorn', name:'Avelorn', terrain:'forest', seeds:[[450,220],[540,220]], blurb:'The Everqueen’s enchanted forest.', locations:['forest|The Gaen Vale Woods','stones|The Shrine of Isha','camp|The Everqueen’s Pavilions','tower|The Silver Bower'] },
      { id:'saphery', name:'Saphery', terrain:'plain', seeds:[[670,330],[680,430]], blurb:'Land of mages, where the White Tower keeps every spell worth knowing.', locations:['tower|The White Tower of Hoeth','temple|The Library Vaults','stones|The Waystones of Saphery','village|Port Elistor'] },
      { id:'yvresse', name:'Yvresse', terrain:'hills', seeds:[[800,420],[770,510]], blurb:'Mist and wards still scarred by Grom’s invasion.', locations:['fort|Athel Tamarha','ruins|Tor Yvresse’s Broken Quarter','stones|The Warden’s Waystone','marsh|The Mists of Yvresse'] },
      { id:'eataine', name:'Eataine', terrain:'plain', seeds:[[460,630],[570,620],[640,580]], blurb:'Lothern’s sea gates and the Phoenix King’s throne.', locations:['port|The Emerald Gate of Lothern','city|The Foreign Quarter of Lothern','fort|The Glittering Lighthouse','temple|The Shrine of Asuryan'] },
      { id:'caledor', name:'Caledor', terrain:'mountain', seeds:[[260,570],[340,590]], blurb:'Volcanic peaks where the last dragons sleep.', locations:['mine|Vaul’s Anvil','pass|The Dragonspine','tomb|The Tombs of the Dragon Lords','fort|Tor Sethai'] },
      { id:'tiranoc', name:'Tiranoc', terrain:'plain', seeds:[[190,330],[200,440]], blurb:'Half-drowned by the Sundering; the chariot princes hold what remains.', locations:['ruins|The Drowned Palaces of Tor Anroc','pass|The Eagle Gate','port|Whitepeak Anchorage','camp|The Chariot Muster'] },
      { id:'ellyrion', name:'Ellyrion', terrain:'plain', seeds:[[320,320],[320,430]], blurb:'Sweeping grassland and the finest horses alive.', locations:['village|Whitefire Tor','camp|The Reaver Camp','fort|The Griffon Gate','stones|The Horse-Lords’ Circle'] },
    ],
  },
  {
    id:'lustria', name:'Lustria', game:'Total War: Warhammer II', height:760, seed:67,
    blurb:'Temple-cities, lost gold and a jungle that eats expeditions.',
    sea:FULL_SEA,
    land:[[[170,60],[290,45],[400,80],[480,130],[590,160],[700,180],[810,210],[880,280],[850,360],[790,430],[770,530],[700,620],[600,700],[480,715],[390,650],[320,560],[270,460],[290,360],[340,280],[310,210],[210,150]]],
    regions:[
      { id:'hexoatl', name:'Hexoatl & the Isthmus', terrain:'jungle', seeds:[[240,95],[330,120]], blurb:'Mazdamundi’s city of the sun commands the narrow neck of the continent.', locations:['temple|The Sun Pyramid of Hexoatl','pass|The Isthmus Trail','fort|The Dawn’s Light Outpost','port|The Smugglers’ Landing'] },
      { id:'skeggi', name:'The Skeggi Coast', terrain:'jungle', seeds:[[420,170],[530,210]], blurb:'Norse settlers who came for gold and stayed for more of it.', locations:['port|Skeggi','village|The Longhouse Clearing','ruins|The Plundered Ziggurat','camp|The Treasure Hunters’ Camp'] },
      { id:'vampire-coast', name:'The Vampire Coast', terrain:'blight', seeds:[[740,240],[810,310]], blurb:'Luthor Harkon’s zombie pirates rule the mangroves.', locations:['port|The Awakening','marsh|The Mangrove Coast','tomb|The Star Tower Crypts','ruins|The Wreck of the Heldenhammer'] },
      { id:'green-mist', name:'Jungles of Green Mist', article:true, terrain:'jungle', seeds:[[600,310],[680,360]], blurb:'Xlanhuapec, the City of Mists, can only be found by those it wants.', locations:['temple|Xlanhuapec, City of Mists','forest|The Green Mist','stones|The Star Stones','village|The Skink Spawning Pools'] },
      { id:'tlaxtlan', name:'Tlaxtlan', terrain:'jungle', seeds:[[410,310],[480,350]], blurb:'City of the moon, guarded by chameleon skinks.', locations:['temple|Tlaxtlan, City of the Moon','forest|The Chameleon Haunts','crossing|The River Qurveza','ruins|The Overgrown Observatory'] },
      { id:'spine-of-sotek', name:'Spine of Sotek', article:true, terrain:'mountain', seeds:[[330,430],[380,530]], blurb:'Clan Pestilens still festers beneath the serpent’s backbone.', locations:['pass|The Serpent Stair','mine|The Plague Burrows','temple|The Shrine of Sotek','fort|The Kroxigor Bastion'] },
      { id:'itza', name:'Itza', terrain:'jungle', seeds:[[520,450],[590,470]], blurb:'The first city, seat of Lord Kroak’s relic.', locations:['temple|Itza, the First City','tomb|Lord Kroak’s Reliquary','stones|The Geomantic Nexus','forest|The Cloud-Tree Canopy'] },
      { id:'headhunters', name:'Headhunter’s Jungle', terrain:'jungle', seeds:[[690,480],[670,570]], blurb:'Everything here collects trophies, including the plants.', locations:['forest|The Headhunters’ Trails','ruins|Chupayotl, the Sunken City','village|The Amazon Stockade','port|Port Reaver Moorings'] },
      { id:'quetza', name:'The Southern Jungles', terrain:'marsh', seeds:[[470,610],[540,660]], blurb:'Quetza, the Defiled City, and the plague-swamps around it.', locations:['ruins|Quetza, the Defiled City','marsh|The Plague Swamps','stones|The Broken Waystone','camp|The Last Expedition'] },
    ],
  },
  {
    id:'nehekhara', name:'Lands of the Dead', article:true, game:'Total War: Warhammer II', height:720, seed:71,
    blurb:'Tomb kings, corsairs and grave-robbers beneath a merciless sun.',
    sea:[[[-40,-40],[640,-40],[640,110],[520,190],[400,210],[290,210],[200,240],[140,310],[130,440],[90,500],[-40,540]],[[1040,90],[860,130],[790,260],[820,360],[800,470],[810,570],[1040,660]]],
    land:[[[100,250],[190,175],[290,145],[400,155],[500,125],[600,65],[720,50],[850,80],[900,155],[850,260],[880,360],[860,470],[870,560],[780,630],[620,660],[450,665],[280,650],[140,590],[75,470],[60,340]]],
    regions:[
      { id:'araby', name:'Coast of Araby', article:true, terrain:'desert', seeds:[[140,310],[130,430]], blurb:'Al Haikk’s souks and the corsairs’ hidden harbours.', locations:['city|The Souks of Al Haikk','port|Copher Harbour','camp|The Nomad Caravanserai','oasis|The Oasis of a Thousand Camels'] },
      { id:'zandri', name:'Zandri', terrain:'desert', seeds:[[290,200],[370,210]], blurb:'The bone fleets of King Amenemhetum lie at anchor.', locations:['port|Zandri, City of the Waves','marsh|The Mortis Delta','tomb|The Tombs of the Sea Kings','pass|The Zandri Road'] },
      { id:'khemri', name:'Khemri', terrain:'desert', seeds:[[330,340],[430,350]], blurb:'Settra’s capital. Settra does not serve; Settra rules.', locations:['tomb|The Great Pyramid of Settra','city|The Silent Streets of Khemri','temple|The Mortuary Temple','crossing|The Great Mortis Crossing'] },
      { id:'numas', name:'Numas', terrain:'desert', seeds:[[500,220],[570,250]], blurb:'The scarab city, tended by living nomads who worship its dead.', locations:['temple|The Scarab Temple of Numas','oasis|The Green Wells','village|The Devotees’ Village','tomb|The Sunken Mastabas'] },
      { id:'nagashizzar', name:'Nagashizzar', terrain:'blight', seeds:[[640,120],[720,160]], blurb:'The Cursed Pit of the Great Necromancer, and the poisoned Sour Sea.', locations:['mine|The Cursed Pit','fort|Nagashizzar','marsh|The Shores of the Sour Sea','ruins|The Warpstone Diggings'] },
      { id:'lahmia', name:'Lahmia', terrain:'desert', seeds:[[830,150],[800,240]], blurb:'Birthplace of vampires, abandoned to dust and regrets.', locations:['ruins|Lahmia, the Cursed City','temple|The Temple of Blood','port|The Bay of Silver','tomb|Neferata’s Empty Crypt','camp|The Grave-Robbers’ Camp'] },
      { id:'quatar', name:'Valley of Kings', article:true, terrain:'mountain', seeds:[[590,370],[660,340]], blurb:'Quatar, Mahrak and the colossi that guard the Charnel Valley.', locations:['pass|The Charnel Valley','temple|The Temple of Skulls','tomb|The Tombs of Mahrak','stones|The Colossus Gate'] },
      { id:'lybaras', name:'Lybaras & Rasetra', terrain:'jungle', seeds:[[780,390],[760,520]], blurb:'Queen Khalida’s realm meets the southern jungle.', locations:['tower|The Observatory of Lybaras','fort|Rasetra','forest|The Southland Fringe','oasis|The Asp Goddess’s Spring'] },
      { id:'ka-sabar', name:'Ka-Sabar', terrain:'desert', seeds:[[330,520],[500,540],[230,570]], blurb:'The bronze city on the edge of the Great Desert.', locations:['mine|The Bronze Mines','oasis|The Springs of Eternal Life','ruins|Bhagar, the Buried City','camp|The Bandit Dunes'] },
    ],
  },
  {
    id:'cathay', name:'Grand Cathay', game:'Total War: Warhammer III', height:720, seed:83,
    blurb:'The Celestial Dragon’s children hold the Great Bastion against the north.',
    sea:[[[1040,130],[880,150],[820,270],[840,360],[790,440],[730,530],[650,600],[600,780],[1040,780]]],
    land:[[[90,120],[240,90],[400,80],[560,85],[720,80],[860,100],[925,185],[880,270],[905,370],[850,465],[790,560],[700,645],[560,670],[410,660],[260,640],[150,560],[90,450],[70,320],[75,210]]],
    regions:[
      { id:'western-bastion', name:'Western Bastion', article:true, terrain:'hills', seeds:[[180,150],[290,140]], blurb:'The Snake Gate and the wind-scoured end of the wall.', locations:['fort|The Snake Gate','pass|The Bastion Road','camp|The Kurgan Siege Camp','tomb|The Sentinels’ Graves'] },
      { id:'nan-gau', name:'Nan-Gau', terrain:'hills', seeds:[[440,150],[560,150]], blurb:'Miao Ying’s fortress-city, armoury of the Bastion.', locations:['fort|The Turtle Gate','city|The Nan-Gau Foundries','temple|The Storm Dragon’s Temple','mine|The Alchemists’ Saltpetre Pits','crossing|The Bastion Canal'] },
      { id:'eastern-bastion', name:'Eastern Bastion', article:true, terrain:'hills', seeds:[[710,150],[830,170]], blurb:'The Dragon Gate meets the sea at Po Mei.', locations:['fort|The Dragon Gate','port|Po Mei','tower|The Sky-Lantern Tower','village|The Terraced Villages'] },
      { id:'warpstone-desert', name:'The Warpstone Desert', terrain:'desert', seeds:[[170,300],[170,410]], blurb:'Zhao Ming’s domain: Shang-Yang and its toxic, glowing dunes.', locations:['ruins|The Warpstone Fields','city|The Alchemists’ Row of Shang-Yang','oasis|The Ivory Road Well','camp|The Caravan Halt'] },
      { id:'nongchang', name:'Nongchang Basin', article:true, terrain:'plain', seeds:[[360,290],[430,350]], blurb:'The rice-bowl of the empire.', locations:['village|Nongchang','crossing|The Basin Dykes','marsh|The Flooded Paddies','stones|The Harvest Shrine','mine|The Clay Pits'] },
      { id:'imperial-road', name:'The Imperial Road', terrain:'plain', seeds:[[580,310],[680,320]], blurb:'All roads lead to Wei-Jin and the Celestial Court.', locations:['city|The Outer Wards of Wei-Jin','tower|The Celestial Observatory','temple|The Hall of Ancestors','crossing|The Moon Bridge'] },
      { id:'haichai', name:'Serpent Estuary', article:true, terrain:'marsh', seeds:[[820,330],[790,420]], blurb:'Haichai’s merchants, Yin-Yin’s sailors and a good many pirates.', locations:['port|Haichai','marsh|The Serpent Estuary','ruins|The Sunken Junk Fleet','stones|The Sea Dragon’s Shrine'] },
      { id:'celestial-lake', name:'Mountains of Heaven', article:true, terrain:'mountain', seeds:[[440,480],[330,500]], blurb:'Li Dao’s peaks, where the Monkey King’s followers hide.', locations:['pass|The Thousand Steps','temple|The Monastery of the Dragon-Blooded','mine|The Jade Quarries','stones|The Celestial Lake'] },
      { id:'fu-hung', name:'Jade River Delta', article:true, terrain:'jungle', seeds:[[600,500],[670,560],[530,600]], blurb:'Fu-Hung and the steaming jungles of the south.', locations:['city|Fu-Hung','forest|The Jungles of Chian','crossing|The Jade River Locks','tomb|The Terracotta Vaults'] },
    ],
  },
];
