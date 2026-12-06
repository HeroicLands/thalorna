---
shortcode: straitmaw
name: {full: Thalimpothir, en: [The Strait-Maw]}
type: being
subType: creature
description: "A made thing that lies on the floor of a narrows off the Kostaros shore of Hellád, a hollow, ridged mass that draws the water into its mouth in turning rings and takes whatever small craft the rings carry down."
tags: [dreadspawn, image-needed]
data:
  packFolder: dreadspawn
  icon: icon-person
  templatePriority: null
  archetypes: []
  occupation: null
  lore: []
  homes: []
  affiliations: {}
  gender: null
  species: null
  age: null
  frame: null
  appearance:
    eye_color: null
    hair_color: null
    skin_color: null
    complexion: []
    extra_features: []
sohl:
  kbcat: dreadspawn
  attrRollFormula:
    str: 1d6+20
    end: 1d6+22
    dex: 1d6+2
    agl: 1d6+2
    per: 1d6+8
    aur: 1d6+6
    wil: 1d6+12
    rea: 1d6+2
    cre: 1d6+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 24}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 26}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 6}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 90}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 37}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 60}}
    - name: Closing Maw
      type: skill
      system:
        shortcode: maw
        subType: combattechnique
        masteryLevelBase: 60
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: maw
          name: Closing Maw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 16, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: 2, aspect: blunt}
          lengthBase: 8
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, constrict: true, impTA: 4}
    - name: Ridge Rasp
      type: skill
      system:
        shortcode: rasp
        subType: combattechnique
        masteryLevelBase: 55
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: rasp
          name: Ridge Rasp
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 8, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 5, aspect: edged}
          lengthBase: 6
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, armorReduction: 1}
  system:
    body:
      structure:
        zones:
          - {name: Rim, shortcode: rimzone, probWeight: 8}
          - {name: Maw, shortcode: mawzone, probWeight: 2}
          - {name: Mass, shortcode: masszone, probWeight: 6}
        parts:
          - name: Rim
            shortcode: rimpart
            bodyZoneCode: rimzone
            roles: [manipulator]
            canHoldItem: false
            probWeight: 10
          - name: Maw
            shortcode: mawpart
            bodyZoneCode: mawzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 10
          - name: Mass
            shortcode: masspart
            bodyZoneCode: masszone
            roles: [core, locomotor]
            canHoldItem: false
            probWeight: 10
        locations:
          - name: Rim Ridges
            shortcode: rimloc
            bodyPartCode: rimpart
            bleedingSusceptibility: low
            amputability: low
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 10, edged: 9, piercing: 8, fire: 10}
          - name: Inner Maw
            shortcode: mawloc
            bodyPartCode: mawpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 6
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 2, fire: 4}
          - name: Mass
            shortcode: massloc
            bodyPartCode: masspart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 3
            probWeight: 10
            protectionBase: {blunt: 10, edged: 9, piercing: 8, fire: 10}
      weight: {base: 40000, calc: "40000"}
      reachBase: 0
      bodyScaleBase: 2.5
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 5
        leaguesPerWatch: 1
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The narrows between the headland and the island is a quarter of a mile of blue water, and the coaster is halfway through it when the sea begins to turn. A ring of smooth water opens on the surface ahead, wide as a threshing floor, and then another inside it, and the wake behind the stern bends to follow them. The steersman leans on the tiller and the coaster goes on turning toward the middle of the rings. Down through the clear water the sailors can see the bottom where the rings point: a gray mound, ridged like a shell the size of a hill, and in the top of it a round black mouth, opening.

# Dossier {#dossier}

**Thalimpothir** (the Strait-Maw) is a dreadspawn of the narrows, named in the [[skill-helonclng|Helonik Language]] from _thálim-_, of the sea, and _poth-_, the stem of _potharin_, to drink, with the ending _-ir_ of one who is it: _the sea-drinker_. It lies on the floor of a narrows off the shore of the [[place-kostarosdst|Kostaros District]], on the coast of [[place-heladrgn|Hellád]], and it feeds by drawing the water into its mouth. While it draws, the surface above it turns in rings, and whatever floats in the rings is carried toward it: weed, fish, wreckage and boats. Small craft go down into its mouth. A larger ship is dragged onto its ridged rim and breaks her keel there. Then it rests, closed, and the narrows is calm until it draws again. Like every dreadspawn it was made, it is alive, and it does not breed. Only one is known, and it does not leave its narrows.

## Presentation

Nobody has seen a thalimpothir whole, because nothing of it rises above the bottom. From a boat in clear water it is a low, gray mound on the sand, sixty to eighty feet across, its surface ridged in rings like the outside of a cockle and crusted with weed and shell, so that at rest it looks like a reef. At its top is the mouth, a round opening fifteen or twenty feet wide, rimmed with hard, toothed ridges that close over it like the plates of a shut flower. When it draws, the plates fold back and the mouth stands open, black and deep, and the water pours into it. The inside of the mouth is soft, pale and fleshy. It has no eyes anyone has found, and it knows what comes by the weight of the water it draws.

## In the Land

The Kostaros shore is warm, rocky and cut into bays, with the terraced hills close behind it, and the coasting boats of [[place-myrtillos|Mirtelos]] work along it from bay to bay. A thalimpothir lies in a narrows where a coaster saves half a day by passing between the shore and an island instead of going round outside. The bottom there is sand over rock, at five to eight fathoms, and the narrows funnels the sea's movement over the spot where the thalimpothir lies. It does not move from that spot. It may shift on its bed a few yards in a year.

## Key Behaviors

A thalimpothir feeds on what its draw brings. It draws for about an hour, rests closed for several, and draws again, twice between one sunrise and the next, at hours that shift a little from day to day. While it draws, the water over it turns in rings that spread across most of the narrows, slow at the edges and fast and steep at the middle, and a boat in the rings is carried in toward the mouth faster than oars can pull her out. It takes fish and weed with the rest and spits what it cannot eat back out when it closes, so that broken planks, empty casks and bones come ashore on the beaches beyond the narrows. When it rests, its plates are shut and it lies as still as the reef it looks like. It does not draw when something large and hard fills its mouth, and it does not draw again until it has spat it out.

## What the Pilots Do

The pilots of Mirtelos keep a reckoning of its hours. A coaster that must pass the narrows waits outside it, under the island's lee, until the rings smooth over and the water stands slack, and then rows through with every oar. A pilot who knows the reckoning is paid for it, and the big ships of the grain trade do not use the narrows at all. The beaches beyond the narrows are combed after every draw by the shore people, who take the wood for fuel and the metal for sale, and who have, now and then, brought up a strongbox.

## Signs

- Rings of smooth water turning on the surface of a narrows on a still day, with weed and foam circling toward the middle.
- A reef in the middle of a narrows that no chart shows, with no surf breaking on it.
- Broken planks, empty casks and fish bones washed up after every draw, the planks crushed rather than broken.
- Pilots who wait under an island's lee for slack water with the wind fair for the crossing.
- A boat's lantern seen on the water at night, circling, then gone.

## Combat Strategy

A thalimpothir does not fight as a beast does. It draws, and whatever the draw brings to its mouth it closes on. A boat carried to the middle of the rings goes down into the mouth with her crew, and the plates close over them. A swimmer cast loose in the rings is carried to the mouth faster than he can swim. Its rim rasps and grinds anything held against it, and a ship dragged onto it is broken across the ridges. Weapons that reach its mass from above find shell and stone; only the soft inside of the open mouth can be hurt. Hurt there, it closes and lies shut until the pain passes, and then draws again.

## Attack Methods

### Closing Maw

The plates of the mouth close over whatever the draw has carried into it, crushing and holding, and pull it down into the soft throat.

### Ridge Rasp

The toothed ridges of the rim grind against anything held on them, a hull or a body, and strip it as a rasp strips wood.

## Special Abilities

### The Draw

While it draws, the narrows over it turns in rings, and anything floating within them is carried toward its mouth. A boat that is not anchored or rowed hard toward the edge of the rings reaches the middle in a few minutes.

### Slack Water

At rest it is shut and harmless, and the narrows over it is still. A boat that crosses between draws passes safely.

### Reef-Shell

Its mass and rim are hard as rock and are hurt only by blows that would break stone. Only the inside of its mouth, open while it draws, is soft.

## Attributes

Strength
: 21-26 (1d6+20)

Endurance
: 23-28 (1d6+22)

Dexterity
: 3-8 (1d6+2)

Agility
: 3-8 (1d6+2)

Perception
: 9-14 (1d6+8)

Aura
: 7-12 (1d6+6)

Will
: 13-18 (1d6+12)

Reasoning
: 3-8 (1d6+2)

Creativity
: 3-8 (1d6+2)

## Plot Hooks

1. **The lost reckoning.** The pilot who kept the reckoning of the narrows has died, and the coaster carrying the party must cross today. The master offers a share of the freight to whoever can read the rings and call the slack water.
2. **The strongbox on the beach.** A strongbox came ashore beyond the narrows after the last draw, with the seal of a Kostaros house on it. The shore people who found it, the house that lost it and a Mirtelos dealer who wants its contents each hire someone to get it first.
3. **Open the narrows.** The coasting masters of Mirtelos want the narrows open at every hour and offer a purse to anyone who can make it so. A party that takes the work must find out what the thalimpothir is and how to stop it.
4. **The diver.** A young diver of the shore went down at slack water to bring up what lies around the rim, and came up with a bronze helmet and a story of more. He wants a party to stand by with lines when he goes down again.

:::secret {title="What beats a thalimpothir"}

- **Slack water.** It cannot hurt anything that crosses while it is shut, and a crew that knows its hours can pass every time. This beats the narrows; it does not beat the thalimpothir.
- **A line to the island.** A boat made fast by a stout line to a ring or an anchor on the island's rocks holds against the draw, and a crew in her can watch the mouth open below them.
- **A fouled mouth.** A hulk weighted with stone and wrapped in a net, sent into the rings at the start of a draw, goes down into the open mouth and jams there. It cannot draw while its mouth is full, and it struggles to spit the hulk out for a day or more. While it lies jammed, its plates cannot close, and divers with spears, or boats with weighted blades let down on lines, can reach the soft inside. Nothing else kills it.

:::

:::secret {title="What lies around the rim"}

- **The heavy things stay.** It spits out what floats. What sinks, it lets fall beside it: anchors, ballast, iron, bronze, coin and the bones of crews. A ring of wreckage lies on the sand around its rim, and some of it is old. A diver can reach it only at slack water, and only for as long as the rest lasts.

:::

## See Also

[[lore-dreadspawncrtr|Dreadspawn]]
: the made creatures, and how they differ from constructs and undead

[[place-kostarosdst|Kostaros District]]
: the shore whose narrows it holds

[[place-myrtillos|Mirtelos]]
: the city whose coasters and pilots work the narrows

[[being-hullgripper|Qaturum]]
: another made thing of the shallow seas, which takes a ship's metal
