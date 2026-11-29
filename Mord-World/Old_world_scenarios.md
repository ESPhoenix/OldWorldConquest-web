# New Old World Scenarios: Matched Play Guide

> **Source:** [New Scenarios Old World Explained — The Old Warrior](https://theoldwarrior.com/new-old-world-scenarios-matched-play-guide/)  
> **Secondary missions:** [The Old World Missions & Victory Conditions — The Old Warrior](https://theoldwarrior.com/new-missions-matched-play-guide/)  
> **Battle March optional secondaries:** [Warhammer Battle March: All the New OPTIONAL Content](https://theoldwarrior.com/warhammer-battle-march-optional-content-2026/)  
> This is a Markdown conversion of the article, with its deployment diagrams linked from the original site. The article is a third-party summary; consult the official *Old World Matched Play Guide* for the complete rules.

In July 2025, the *Old World Matched Play Guide* was released. This article summarizes its six scenarios, deployments, recommended game duration, and suggested secondary objectives.

For all maps, the player who wins the roll chooses a deployment zone and starts deploying. They cannot choose to let their opponent deploy first.

![New Scenarios Old World Explained](https://theoldwarrior.com/wp-content/uploads/2025/06/new-scenarios-old-world-theoldwarrior-1024x683.jpg)

## Scenario 1: Upon the Field of Glory

A classic pitched battle: deploy along the full length of your long board edge, at least 24 inches from the enemy (12 inches from the centre line). The article calls this a straightforward choice for a final tournament round.

- **Recommended duration:** Fixed, variable, or break point.
- **Deployment:** Classic; 12 inches from the centre.
- **Suggested secondary objectives:** Any.
- **Special rules:** None.

![Scenario 1 deployment: Upon the Field of Glory](https://theoldwarrior.com/wp-content/uploads/2025/06/image.jpg)

## Scenario 2: King of the Hill

A single hill, up to 12 × 18 inches, is placed in the centre. Unlike normal objectives, it can be controlled from 9 inches from the hill's centre. The article notes that this makes the control area quite small relative to the hill.

- **Recommended duration:** Random or break point.
- **Deployment:** Long board edges, centred 8 inches from the flanks, with 20 inches between players.
- **Suggested secondary objectives:** Supply Trains and Special Element (impassable terrain in the centre, on the hill).
- **Vanguard:** Not allowed.
- **Who can control the hill?** Core units with Unit Strength 10 or more, that are not fleeing or suffering from Stupidity.
- **Scoring:** At the end of each player's turn, the side whose eligible unit is closest to the hill's centre scores 100 victory points.

![Scenario 2 deployment: King of the Hill](https://theoldwarrior.com/wp-content/uploads/2025/06/image-1.jpg)

## Scenario 3: Drawn Battlelines

Roll two dice. If either shows a 1, both players select one Infantry or Cavalry unit to be placed in reserve. Characters may be attached to these units and go into reserve with them. Reserved units enter automatically from turn 2 through their controlling player's deployment zone, which includes the long edge and half of a short edge.

- **Recommended duration:** Do not use break point.
- **Deployment:** Diagonal, from one short board edge to the opposite corner.
- **Secondary objectives:** Three Objectives are mandatory; Domination (quadrant control) and/or Supply Trains are optional.
- **Notes:** The article suggests Ambushers may work well with the reserve rule.

![Scenario 3 deployment: Drawn Battlelines](https://theoldwarrior.com/wp-content/uploads/2025/06/image-2.jpg)

## Scenario 4: Close Quarters

The short edges of the board are impassable. Units cannot flee or enter from those edges. The article notes this prevents flank entry by Ambushers.

- **Recommended duration:** Fixed turns or break point.
- **Deployment:** Centred, 6 inches from the flanks and 12 inches from the centre (24 inches between players).
- **Secondary objectives:** Two Objectives are mandatory; Domination is optional.
- **Notes:** No flank ambushes; the article describes this as a slight disadvantage for Ambushers.

![Scenario 4 deployment: Close Quarters](https://theoldwarrior.com/wp-content/uploads/2025/06/image.png)

## Scenario 5: A Chance Encounter

The player who wins the roll chooses a quadrant to deploy in; the opponent deploys in the diagonally opposite quadrant. The Special Element—a central terrain feature with random bonuses for its controller—is mandatory. The article notes that the central no-deployment area and terrain can make the usable deployment space tight. The armies begin close enough that first-turn charges may be possible.

- **Recommended duration:** Random or break point.
- **Deployment:** Diagonally opposite quadrants, with a no-go area in the centre.
- **Suggested secondary objectives:** Special Element is mandatory; Domination and/or Supply Trains are optional.
- **Notes:** Tight deployment zones; the central terrain feature matters, and early aggression may be possible.

![Scenario 5 deployment: A Chance Encounter](https://theoldwarrior.com/wp-content/uploads/2025/06/image-1-1.jpg)

## Scenario 6: Encirclement

This is similar to the classic pitched battle, with one change: you cannot deploy within 12 inches of your left flank. The article notes that a central Impassable Terrain feature combined with this restriction can create unusual movement patterns.

- **Recommended duration:** Fixed or variable; not break point.
- **Deployment:** Classic, except no deployment within 12 inches of the left flank.
- **Secondary objectives:** Four Objectives are mandatory; Supply Trains and/or Special Element are optional.
- **Notes:** Terrain and the flank restriction can make the battle play quite differently from a standard setup.

![Scenario 6 deployment: Encirclement](https://theoldwarrior.com/wp-content/uploads/2025/06/image-1-2.jpg)

## Secondary missions

The companion guide describes four secondary missions. The scenario-specific mandatory/suggested combinations are encoded in [`Conquest_Old_World_Scenario_Pools.json`](Conquest_Old_World_Scenario_Pools.json); mandatory scenario missions are included automatically alongside the selected mission.

### Baggage Train (Supply Trains)

Each player places a 100 × 60 mm baggage train in their deployment zone, more than 3 inches from the board edge and not touching terrain. It is impassable but does not block line of sight. At the end of the battle, each controlled train is worth 100 victory points; destroying the enemy train is worth 250.

- **Control:** The closest unit within 6 inches, with Unit Strength 10+, controls it if it is not fleeing or suffering from Stupidity. It does not have to be a Core unit.
- **Destroying the enemy train:** A Unit Strength 5+ unit must be in base contact during Remaining Moves. At the start of its next turn it destroys the train if it is still in contact, not in combat, not fleeing, and still Unit Strength 5+. You cannot destroy your own train.

### Special Features (Special Element)

Place an impassable terrain feature no wider than 6 inches in the centre; it cannot scatter and blocks line of sight. Its controller scores 200 victory points at the end of the battle.

- **Control:** The closest Core unit within 6 inches, with Unit Strength 10+, controls it if it is not fleeing or suffering from Stupidity.
- **Random benefit:** At the start of each player's turn, roll for the controlling unit's benefit until the next roll: 1–2 Magic Resistance (3), 3–4 Hatred (all enemies), 5–6 Unbreakable.

### Domination

At the end of the battle, compare each player's non-fleeing Unit Strength in each quadrant. A controlled quadrant is worth 100 points, plus 50 if your total is at least double the enemy's, plus 100 if the enemy has no Unit Strength there.

### Strategic Locations (Objectives)

Use 40 mm objective markers at the fixed locations for the scenario's required objective count; keep terrain at least 3 inches from them. Each controlled objective scores 30 victory points at the end of each player's turn.

- **Control:** The closest Core unit within 6 inches, with Unit Strength 10+, controls it if it is not fleeing or suffering from Stupidity.

## Thematic deployment × secondary pools

Each of the 16 pairings of the four Conquest quests has **three possible combinations** in [`Conquest_Old_World_Scenario_Pools.json`](Conquest_Old_World_Scenario_Pools.json). The generator draws one combination from that quest-pair pool and avoids repeating combinations when possible. For example, artefact hunts favor a Special Feature or strategic objective; defending a realm leans toward hills, locations, or supply lines; scouting favors diagonal deployments, quadrant control, and baggage trains.

When a deployment requires Strategic Locations or Special Features, that mission is included automatically—even when the selected pairing adds a different secondary. The pool limits each deployment to secondaries recommended or required for it in the scenario guide.

## Battle March optional secondaries

These optional rules are **Battle March-only** and are added on top of Battle March's own objective layouts; they do not replace Treasure Troves or the Strategic Landmark. The challenge generator therefore keeps Battle March as a separate format from the six Matched Play deployments. Its quest matrix selects one of three Battle March objective-layout × deployment × secondary combinations per quest pairing. Selecting a combination preselects a deployment instead of using the normal deployment D6 roll.

Battle March has three objective layouts: two Treasure Troves, three Treasure Troves, or a Strategic Landmark. Treasure Trove layouts use 40 mm markers; the Strategic Landmark is a 100 mm impassable, line-of-sight-blocking feature in the centre. Keep objectives at least 3 inches from terrain. In this format, objectives score 10 victory points per player turn (25 for the Strategic Landmark) and are controlled within 3 inches by Unit Strength 5+ units that are not fleeing or Stupid. The Landmark's benefit is rolled once at battle start: 1–2 Magic Resistance (2), 3–4 Frenzy, 5–6 Stubborn.

### Raid and Burn

A Unit Strength 5+ unit can destroy a Treasure Trove by moving into base contact during Remaining Moves and remaining there until the start of its next turn. It must still have Unit Strength 5+, not be fleeing or in combat, and must not have shot or cast spells (except spells with a range of Combat or Self). Remove the Trove and score 30 victory points for the destroying unit. This secondary is paired only with Treasure Trove layouts.

### Baggage Carts

Either or both players may add a free Baggage Cart to their army list. If the cart survives, its owner scores 25 victory points; if destroyed, the opponent scores those points. Score another 25 if it ends inside the enemy deployment zone or escapes by touching a battlefield edge that forms part of that zone. A cart cannot charge, pursue, overrun, Give Ground, use Inspiring Presence, or benefit from Hold Your Ground.

### Battle March deployment diagrams

The D6 deployment diagrams are preserved from the Battle March guide. In challenge campaigns, the themed matrix preselects one instead of rolling for it.

![Battle March deployment 1](https://theoldwarrior.com/wp-content/uploads/2025/10/image-19.png)

![Battle March deployment 2](https://theoldwarrior.com/wp-content/uploads/2025/10/image-20.png)

![Battle March deployment 3](https://theoldwarrior.com/wp-content/uploads/2025/10/image-21.png)

![Battle March deployment 4](https://theoldwarrior.com/wp-content/uploads/2025/10/image-22.png)

![Battle March deployment 5](https://theoldwarrior.com/wp-content/uploads/2025/10/image-23.png)

![Battle March deployment 6](https://theoldwarrior.com/wp-content/uploads/2025/10/image-24.png)

## Article notes

The article points out that **King of the Hill** is the only one of these six scenarios that directly awards victory points for board control. In the others, scoring comes from secondary objectives, destroying enemy units, and other bonuses.

It also notes that under the 1.5 rules, a unit that fails a Stupidity test cannot take objectives or control the hill in Scenario 2, among other restrictions.

The *Battle March* mode has different scenarios and rules; see [The Old Warrior's Battle March guide](https://theoldwarrior.com/warhammer-the-old-world-battle-march-english/).

For mission details and victory conditions, see the article's companion guide: [The Old World Missions & Victory Conditions](https://theoldwarrior.com/new-missions-matched-play-guide/).
