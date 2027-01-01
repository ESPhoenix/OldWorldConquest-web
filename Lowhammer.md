# TOP LEVEL GOALS
Goal is to create a limited-scope Old-World modification to make it more compatible with Mordheim

## Old world roster limitations
Max 500 pts, or the campaign's starting strength
No Characters
Min 2 core
Max 1 special 
No Rare (to begin with; see Campaigns and escalation)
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


## Armies
There are two tabs: **Campaign Map** and **Armies**. Armies shows a tile for each army and one for "Muster New Army". Opening an army shows its list and its warband.

- **Every army names a general**, who must be one of its unit champions or its level 0 Wizard. A war can't begin and a challenge can't be made until both armies have one. An older army with a full character can still have that character as general.
- The general can't change while a campaign is being fought, unless they are lost. Then a new one is named.
- **Every army has an icon and a colour**, chosen when it is mustered and changeable later. The icon is one of the presets, which starts as one to suit the faction, or an uploaded picture. No two armies share a colour. Both are used on the campaign map, the standings, the score and battle mode.
- Import adds an army from a backup file, rather than replacing the open one.
- **Manual mode**, on an open army during a campaign, lifts the locks to correct that army by hand: its units, models, options, casualties, injuries and general. Points and roster limits only warn. "Also change its starting list" carries the changes into the list that a reset goes back to. It starts ticked until the first escalation. Manual mode ends with Done, or on going back to the map.

## Arm for Skirmish
On an army's list,  Arm for Skirmish sets the Mordheim weapons, armour and equipment of each unit's hero and of the henchmen drawn from it, from their warband's equipment list. It doesn't change their Old World gear.

Each champion and each unit's rank and file starts as the closest Mordheim model. "Fights as" swaps it for any other hero or henchman of any published warband, with the unit's own race listed first, and the cost, characteristics, skills and equipment list follow. Henchmen already in the warband change with their unit.

Units, heroes and henchmen can all be named here. The names carry over to the army list, the warband and battle mode.

## Campaigns and escalation
This replaces Conquest's progression, along with its gold and its domain of strongholds, barracks, outposts and territories. `Conquest.md` is kept as the original rulebook, so ignore those parts of it. The version that still had gold and the domain is on the `old-gold` branch.

**New campaign**, on the Campaign Map tab, sets:
- the map
- every army's starting strength: 500, 750 or 1,000 points
- campaign special rules: still to be decided
- the experience Old World units need for each of their four advances: 4, 8, 12 and 16 by default
- the extra points at each escalation: 250, 300, 400 or 500
- how many claimed provinces bring on each escalation

One campaign runs at a time. Starting a new one returns the armies that fought in the last one to their starting lists.

**Before the war begins** armies are built on the Armies tab as usual, with the roster limits above and the campaign's points limit. An army with no units or no general, or over the limit, has to be fixed or sit out. Once the war begins, armies are locked until the next escalation. They can still retire units.

**Escalations** come twice:

| | Provinces claimed, by default |
|---|---|
| First | 2 |
| Second | 4 |

- One bar on the Campaign Map tab counts towards both, with a mark where each escalation comes.
- A province counts each time an army takes it in a campaign, whether it was unclaimed or another army's. Every army's claims add up. Starting regions, provinces successfully defended and changes made by hand don't count.
- Campaigns set up when battles were counted use the default numbers, and count the provinces already claimed in them.
- When an escalation is due, no more battles are fought until every army has mustered. Results from before it can't be undone.
- Every army's points limit goes up by the same amount. It is a limit on the whole army, so a lost unit's points are refunded: they can be spent again on new units or upgrades, by the same recruiting rules. The new unit starts without the old one's experience and progression.
- Core units are always available. Everything else needs a boon, or for the level-0 wizard, at least one region.
- Boons are for that escalation only. Unused ones are lost, and regions still held at the second escalation give their boon again.

**Boons.** Every region has one fixed boon, shown with its lore on the region's card. Whoever holds the region at an escalation gets it:

| Boon | Allows |
|---|---|
| Rare slot | One more Rare unit |
| Special slot | One more Special unit |
| Magic weapon or armour | One such item |
| Enchanted or arcane item | One enchanted item, arcane item or talisman |
| Magic banner | One banner |

Runes count as the item they are carved on, however many there are. Points for units and items still count towards the limit. Magic items in a starting army aren't affected. The map shows each region's boon in a circle by its name: a star for a Special slot, a dragon for a Rare slot, a sword and shield for a weapon or armour, a tower for an enchanted or arcane item and a banner for a magic banner. Edit boons and lore in `scripts/campaign-map-boons.mjs`, then run `npm run maps`.

**Gone from Conquest's progression:** army sizes and their unit limits, free hiring and upgrades between battles, renown, veteran ranks and veteran abilities. Unit experience works differently now: see Old World unit advances. Injuries and casualties stay.
- **Nobody recuperates between the battles of a campaign.** Casualties add up until the campaign for that region is over and its last aftermath is done. Then every unit of both armies recovers all its casualties and injuries. A unit that was killed or lost all its models is gone for good, and its points come back at the next escalation. Nothing is refunded after the second escalation. Heroes keep their Mordheim injuries.
- **Quests** are replaced by secret ambitions. See below.
- Mordheim gold crowns are only a model's price, used to match two warbands' values.

## Old World unit advances
This replaces Conquest's unit experience. Units gain experience in the aftermath of each Old World battle:

| The unit | Experience |
|---|---|
| Took part and survived the battle | +1 |
| Captured a banner | +1 |
| Panicked a unit with a ranged attack | +1 |
| Completed an objective | +1 |

- Each counts once per battle. Survival is worked out from the losses entered. A unit that was destroyed but isn't lost for good still keeps what else it earned.
- A unit advances at 4, 8, 12 and 16 experience, or at the numbers set for the campaign. Roll 2D6 in the aftermath, or later from the unit's details:

| 2D6 | Advance |
|---|---|
| 2 | Frenzy |
| 3 | Impetuous and Furious Charge |
| 4 | Hatred (all enemies) |
| 5 | +1 Strength |
| 6 | +1 Weapon Skill or Ballistic Skill |
| 7 | +1 Leadership |
| 8 | +1 Initiative |
| 9 | +1 Toughness |
| 10 | Stubborn |
| 11 | Veteran |
| 12 | Unbreakable |

- **A unit can't take the same result twice**, a rule it already has, or a characteristic that is already 10. Move the roll up or down by 1 until it reaches an advance the unit can take. A unit with only one of Impetuous and Furious Charge can keep a 3 or move.
- Characteristics go up for riders and crew, not their mounts. Detachments don't share their parent unit's advances.
- **The unit's champion gets the characteristics too, in both games.** They stack with the champion's Mordheim advances and injuries. Each special rule becomes a Mordheim one there, for the champion only:

| Old World rule | In Mordheim | Effect |
|---|---|---|
| Frenzy | Frenzy | Must charge, and doubles its Attacks in close combat |
| Impetuous | Impetuous | Must charge unless it passes a Leadership test |
| Furious Charge | Unstoppable Charge | +1 Weapon Skill when charging |
| Hatred (all enemies) | Unlimited Hatred | Hates every enemy |
| Stubborn | Stubborn | Re-rolls failed Leadership tests |
| Veteran | Grizzled Veteran | Immune to all psychology |
| Unbreakable | Immune to Psychology | Not affected by psychology, and never leaves combat |

- A champion can't learn a Mordheim skill that its unit's advances already give it.
- **Nothing raises a champion or level 0 Wizard above its racial maximum**, in either game. One that starts above it stays as it is. A Mordheim advance that would go over gives the other characteristic instead or, if both are at their maximum, a choice of any other. The maximums, and which one each model uses, are in `Mord-World/racial-maximums.json`. Kroxigors, trolls and other models without a published maximum only have the limit of 10.

## Winning a region
A campaign for a region is scored in campaign points.

| Old World result | Winner scores |
|---|---|
| Major victory: at least twice the loser's Victory Points (the rulebook's crushing victory) | 100 |
| Minor victory: any other win | 50 |
| Draw | 0 |

Winning a Mordheim battle changes an Old World score:

| The Mordheim battle came | Effect |
|---|---|
| Straight after an Old World battle its winner won | × 1.5 to that score |
| Straight after an Old World battle its winner lost | × 0.5 to the opponent's score |
| First, or straight after another Mordheim battle | × 1.5 to its winner's score in the next Old World battle |
| Straight after an Old World draw, or with nothing to modify | 10 points |

- "Nothing to modify" covers a Mordheim battle with no Old World battle left to come, and one whose winner then doesn't win the next Old World battle.
- **Achieving a secret ambition gives 25 campaign points**, whoever wins the battle. Mordheim wins don't change it.
- Modifiers stack: two Mordheim wins before a major victory make it 225. Halves round up.
- A drawn Mordheim battle changes nothing.
- Battles recorded before this rule count as major victories. Campaigns that had already ended keep their result.

## Secret ambitions
When a campaign is accepted, the order of its battles is rolled. Then each player draws three ambitions, keeps one and hides it. Achieving it is worth 25 campaign points, once per campaign.

| Ambition | How to achieve it | Battle | Title |
|---|---|---|---|
| Regicide | Kill the enemy general in a challenge | Old World | Kingslayer |
| Relic Bearer | Win a Mordheim battle, then secretly give the relic to one of your units. It must survive the next Old World battle | Old World | Relic Bearer |
| Blood Feud | Name an enemy hero. One of your heroes must take them out of action in Mordheim, or kill them in an Old World battle | Either | the Avenger |
| Hold the Shrine | Pick a location in the province. A Mordheim battle of the campaign is fought there, and you must win it | Mordheim | Shrine Warden |
| Against the Odds | Win a battle straight after losing the one before it | Either | the Unbroken |
| Forbidden Ritual | Cast a spell with a Wizard who is within 12" of the enemy general | Old World | the Forbidden |
| Big Game | Destroy the enemy's most expensive unit that isn't a character | Old World | Giant-Killers |
| Steal the Colours | Capture an enemy standard | Old World | Standard Takers |
| Plant the Flag | End the battle with your general alive and wholly inside the enemy's deployment zone | Old World | the Conqueror |
| Last One Standing | Win a battle in which at least half of your warband was taken out of action | Mordheim | the Survivor |
| Not a Scratch | Win a battle without any of your warband being taken out of action | Mordheim | the Untouched |
| Leader's Duel | Your leader takes the enemy leader out of action in close combat | Mordheim | the Usurper |

- **Every ambition you draw can be achieved** by your army, against this enemy, in this campaign's battles. For example, only an army with a Wizard can draw Forbidden Ritual. The two hands never share an ambition.
- **Both players use one screen.** The app asks the other player to look away before it shows anything secret. "Look" shows a player their own again.
- **Reveal it by ticking "Secret ambition achieved" when the battle's result is recorded.** If that battle can't have achieved it, the app says so and keeps it secret. The app can't see dice or models, so players vouch for the rest.
- Whoever achieved it earns the title, which stays on their unit or hero after the campaign.
- Ambitions still hidden when the campaign ends are shown in Score details.
- Campaigns that were under way with quests keep their score, and draw ambitions for the battles they have left.

## Campaign maps
The Campaign Map tab comes first, and the war is run from it: starting regions, challenges, the campaign and battle mode. It fits a laptop screen without scrolling: the panel beside the map shows both armies' campaign points throughout a campaign, and switches between the next battle, the score details and the selected region. An army's name and faction are at the top of its army list.

- **Reset campaign** removes all campaign progress, for one army or every army, after asking if you're sure. Armies go back to how they stood before their first campaign battle. Resetting every army keeps the campaign's map and settings.
- **Delete campaign**, under Options on the Campaign Map tab, removes the campaign with its map and settings, after asking if you're sure. Armies are kept, and go back to how they stood before their first battle. Then a new campaign can be set up.
- Eight maps traced from the Total War: Warhammer III Immortal Empires map, which joins the lands of all three games. Each is split into 8–10 regions, and each region is one or more of the game's provinces.
- **Every army on a map chooses a different starting region before anyone can issue a challenge.** Select a region on the map, then confirm it in the Starting regions box. Armies that aren't playing can sit out and join later.
- **Select a region to challenge for it.** The challenger must border it, unless it has lost all its land. The holder defends; for an unclaimed region, the challenger names an opponent.
- The other side accepts or declines in the same panel, and an accepted challenge starts a campaign for that one region.
- Battle mode opens with the scenario, how to win and who attacks.
- **Every Old World battle has a deployment map and an objective.** The scenario is drawn when the battle comes up: one in four is a plain Open Battle, one in four is another scenario from the main rulebook, and half come from the Arcane Journals. A scenario isn't repeated in a campaign until the others run out.
- Games of 1,000 points or fewer use a 44" × 30" table, and the printed distances shrink to fit. Bigger games use 72" × 48".
- Old World battle mode outside a campaign starts on a plain battle, where you can pick or draw any scenario.
- Game rules a scenario mentions are links, and are listed below it with a link to the full rule. They're in `Mord-World/Old_World_Scenario_Terms.json`.
- Scenarios are in `Mord-World/Old_World_Rulebook_Scenarios.json` and `Mord-World/Old_World_Arcane_Scenarios.json`, and their maps in `Mord-World/Old_World_Deployment_Maps.json`.
- **Before each Mordheim battle, round up some mooks.** The app rolls random henchmen for both warbands until each is worth the same number of gold crowns. Heroes who miss the battle aren't counted. "Send them home" clears every henchman from both warbands.
- **Campaigns run side by side.** Each army fights one at a time, and each region hosts one at a time.
- Arrows show each army's march to its first battle in a region, in the army's colour. From there both armies share one thin ink trail from battle to battle. The next leg moves, and an army's arrow turns dotted if it loses the campaign. The arrowhead is green on the way to a Mordheim skirmish and red on the way to an Old World battle. Crossed swords mark past battles, ringed in the same two colours. Once a campaign is finished, its arrows and marks turn thin and faint, and selecting its region brings them forward.
- **Whoever has the most campaign points when the campaign ends holds the region.** Level scores leave it as it was. See Winning a region.
- **Mordheim battles are fought at a location inside the region.** Each location type (woodland, city, tomb, ...) hosts certain scenarios. The location is drawn first, then one of its scenarios.

Edit `scripts/campaign-map-sources.mjs` and run `npm run maps` to change names and locations. To move borders, edit the markers in `scripts/trace-campaign-maps.py` and trace again.
