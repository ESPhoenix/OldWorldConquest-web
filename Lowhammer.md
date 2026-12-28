# TOP LEVEL GOALS
Goal is to create a limited-scope Old-World modification to make it more compatible with Mordheim

## Old world roster limitations
Max 500 pts
No Characters
Min 2 core
Max 1 special 
No Rare (to begin with)
Min 3 champions (a lvl 0 wizard counts as one)
0-1 lvl 0 wizard (see below)

## Mapping to Mordheim
Each champion of a unit becomes a mordheim hero (using existing mapping), whatever title the army list gives it. A lvl 0 wizard counts as a hero too
Lvl 0 wizards are treated specially (see below)
Need to add an "edit loadout" button to allow customisation of default loadout


## Level 0 Wizards
Old-World level 1 wizards are too powerful to be mapped to mordheim
Need to make a weaker version that can be used in the old world battles

### Features:
- Base stat line from mordheim
- Knows 3 spells from chosen lore
- At start of game, can create up to 3 scrolls (bound spell lvl 0) for any combo of known spells
- Can cast one of these scrolls once per turn
- dispel at 12" at +0  
- 1 Fated Dispel per game: a free dispel at unlimited range. It belongs to the army, so Battle mode shows it above the unit cards  
- Scrolls, casting and dispels are tracked in Battle mode

### Tasks:
For each army, go through mordheim rosters and find wizards that can be used to represent the lvl 0 wizards. 
Create option in Old world roster builder to add the lvl 0 wizard to the roster, and give appropriate mount options (cheapest only from old world equiv.)


## Arm for Skirmish
On the Army tab, Arm for Skirmish sets the Mordheim weapons, armour and equipment of each unit's hero and of the henchmen drawn from it, from their warband's equipment list. It doesn't change their Old World gear.

Each champion and each unit's rank and file starts as the closest Mordheim model. "Fights as" swaps it for any other hero or henchman of any published warband, with the unit's own race listed first, and the cost, characteristics, skills and equipment list follow. Henchmen already in the warband change with their unit.

Units, heroes and henchmen can all be named here. The names carry over to the Army and Warband tabs and to battle mode.

## No gold, no domain
Low-Hammer no longer uses Conquest's gold or its domain of strongholds, barracks, outposts and territories. `Conquest.md` is kept as the original rulebook, so ignore those parts of it. The version that still had them is on the `old-gold` branch.

- **Battles** pay no income, and gold can't buy re-rolls or quest points.
- **Hiring** is free on the Army tab, up to the unit limit for the army's size. New units join at 0 renown.
- **Upgrading** a unit is free. It opens the unit for changes until the next battle.
- **Recuperating** is free, once per unit per aftermath: a D6 for each casualty, back on a 4+, or a 2+ if the unit sat the battle out.
- **Unit type limits** are fixed, because territories no longer raise them.
- **Quests** that paid gold (Defend Your Realm) or exploration rolls (Scout Fertile Lands) have no set reward for now.
- The vault, muster and renown reference are on the Army tab.
- Mordheim gold crowns are only a model's price, used to match two warbands' values.

## Campaign maps
The war is run from the Map tab: starting regions, challenges, the campaign and battle mode.

- **Reset campaign** removes all campaign progress, for one army or every army, after asking if you're sure. Armies go back to how they stood before their first campaign battle.
- Eight maps traced from the Total War: Warhammer III Immortal Empires map, which joins the lands of all three games. Each is split into 8–10 regions, and each region is one or more of the game's provinces.
- **Every army on a map chooses a different starting region before anyone can issue a challenge.** Armies that aren't playing can sit out and join later.
- **Select a region to challenge for it.** The challenger must border it, unless it has lost all its land. The holder defends; for an unclaimed region, the challenger names an opponent.
- The other side accepts or declines in the same panel, and an accepted challenge starts a campaign for that one region.
- Battle mode opens with the scenario, how to win, who attacks and each side's quest.
- **Every Old World battle has a deployment map and an objective.** The scenario is drawn when the battle comes up: one in four is a plain Open Battle, one in four is another scenario from the main rulebook, and half come from the Arcane Journals, chosen to suit the two quests. A scenario isn't repeated in a campaign until the others run out.
- Games of 1,000 points or fewer use a 44" × 30" table, and the printed distances shrink to fit. Bigger games use 72" × 48".
- Old World battle mode outside a campaign starts on a plain battle, where you can pick or draw any scenario.
- Game rules a scenario mentions are links, and are listed below it with a link to the full rule. They're in `Mord-World/Old_World_Scenario_Terms.json`.
- Scenarios are in `Mord-World/Old_World_Rulebook_Scenarios.json` and `Mord-World/Old_World_Arcane_Scenarios.json`, and their maps in `Mord-World/Old_World_Deployment_Maps.json`.
- **Before each Mordheim battle, round up some mooks.** The app rolls random henchmen for both warbands until each is worth the same number of gold crowns. Heroes who miss the battle aren't counted. "Send them home" clears every henchman from both warbands.
- **Campaigns run side by side.** Each army fights one at a time, and each region hosts one at a time.
- Arrows show each army's march to its first battle in a region, in the army's colour. From there both armies share one thin ink trail from battle to battle. The next leg moves, and an army's arrow turns dotted if it loses the campaign. The arrowhead is green on the way to a Mordheim skirmish and red on the way to an Old World battle. Crossed swords mark past battles, ringed in the same two colours.
- **Whoever wins the campaign holds the region.** The last game decides the campaign. A draw leaves the region as it was.
- **Mordheim battles are fought at a location inside the region.** Each location type (woodland, city, tomb, ...) hosts certain scenarios, so a drawn scenario goes to a location that suits it.

Edit `scripts/campaign-map-sources.mjs` and run `npm run maps` to change names and locations. To move borders, edit the markers in `scripts/trace-campaign-maps.py` and trace again.
