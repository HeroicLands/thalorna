---
shortcode: talimari
name: {full: Talimari, en: [The Sea's Crew]}
type: being
subType: creature
description: "The body of a common Talimari, the voiceless people of the water: a boneless mantle with two large eyes and a ring of ten arms, gills in the water and some hours of breath ashore, with the figures for play."
tags: [folk]
data:
  packFolder: folk
  icon: icon-delapouiteperson
  category: talimari
  templatePriority: null
  archetypes: []
  occupation: null
  lore: [flktalimari]
  homes: []
  affiliations: {}
  gender: null
  species: flktalimari
  age: null
  born: "unknown"
  frame: null
  appearance:
    eye_color: null
    hair_color: null
    skin_color: null
    complexion: []
    extra_features: []
sohl:
  attrRollFormula:
    str: 1d4+8
    end: 1d4+8
    dex: 1d4+12
    agl: 1d4+12
    per: 1d4+12
    aur: 1d4+8
    wil: 1d4+8
    rea: 1d4+8
    cre: 1d4+8
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 80}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-press}
    - name: Arm Grip
      type: skill
      system:
        shortcode: armgrip
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: armgrip
          name: Arm Grip
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 4, modifier: 0, aspect: blunt}
          lengthBase: 3
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Mantle, shortcode: mantlezone, probWeight: 4}
          - {name: Head, shortcode: headzone, probWeight: 2}
          - {name: Arms, shortcode: armszone, probWeight: 4}
        parts:
          - name: Mantle
            shortcode: mantlepart
            bodyZoneCode: mantlezone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 8
          - name: Left Working Arms
            shortcode: lwrkarmspart
            bodyZoneCode: armszone
            roles: [manipulator, locomotor]
            canHoldItem: true
            probWeight: 5
          - name: Right Working Arms
            shortcode: rwrkarmspart
            bodyZoneCode: armszone
            roles: [manipulator, locomotor]
            canHoldItem: true
            probWeight: 5
          - name: Left Reaching Arm
            shortcode: lrcharmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
          - name: Right Reaching Arm
            shortcode: rrcharmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
        locations:
          - name: Mantle
            shortcode: mantleloc
            bodyPartCode: mantlepart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 14
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: mantlepart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Eye
            shortcode: leyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Eye
            shortcode: reyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Arm Ring
            shortcode: armringloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Working Arms
            shortcode: lwrkarmsloc
            bodyPartCode: lwrkarmspart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Working Arms
            shortcode: rwrkarmsloc
            bodyPartCode: rwrkarmspart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Reaching Arm
            shortcode: lrcharmloc
            bodyPartCode: lrcharmpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Reaching Arm
            shortcode: rrcharmloc
            bodyPartCode: rrcharmpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
      weight: {base: 120, calc: "120"}
      reachBase: 0
      bodyScaleBase: 0.95
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 80
        leaguesPerWatch: 8
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
      - medium: terrestrial
        feetPerRound: 60
        leaguesPerWatch: 1
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

The bottom step of the quay is under an inch of water, and the heap of weed on it is the same green-brown as the stone. Then two large dark eyes open in it. The heap lifts out of the water: a long, soft body with no face, and below the eyes a ring of arms that come up over the step one after another, tasting it. Copper color runs down the body from its tip to the ends of the arms, and two white flickers show at the tips of the two longest. One arm lies across the step toward your boots, tip upturned, and stays there.

# Dossier {#dossier}

The Talimari are the voiceless people of the water, every one of them born where a river runs out into the sea ([[lore-flktalimari|Talimari Folk]]). Their name is the dock-talk of the ports, from [[skill-valtarlng|Valtari]] _talimu_, the sea, and _-ari_, a crew: _the sea's crew_. This note gives the body of a common Talimari and its figures for play. A pilot, a nursery-keeper, a raider in the reeds or a trader at a village slate is made from it, with its own skills and gear. A band's warriors have a note of their own, [[being-talimariwar|Talimari Warrior]], and so do the giant beasts kin to them, [[being-talimarignt|Talimari Giant]].

## Presentation

A common Talimari is a soft, boneless mantle about three feet long, with two large eyes at its base and a ring of ten arms below them. Eight are working arms, as long as the mantle or a little longer; the other two are reaching arms that stretch to twice that, so a Talimari measures about seven feet from the mantle's tip to the end of the long arms. The arms grip, taste and do fine work, and three arm-tips together thread a needle or tie a net-knot. It breathes with gills in the water, and ashore its mantle cavity works as a lung for some hours while the skin stays wet. It has no voice. Color and pattern move across its skin in bands, spots, ripples and flushes, and by night or in murky water the skin glows faintly. It carries ink.

## In the Land

Talimari live in every water that a river joins to the sea: the coasts, the open ocean, the great rivers and the lakes that drain to the sea. Each lives in a band of a dozen to forty that follows its fish, its seals and its shellfish along a route it holds. Every spring the bands come in to the river mouths, where the human ports stand. A human meets one at a river mouth in spring, on a lake whose villages trade with a band, aboard a ship that has hired a pilot, or at the slate of a fishing village.

## Key Behaviors

A Talimari keeps out of sight unless it means to be seen. It matches its skin to whatever lies behind it, in the water and ashore, and a band that does not wish to be seen is not seen. A hidden Talimari speaks with movement alone, because its color is busy hiding it. It trades at the waterline, on wet steps, in tide pools and at docks with a water-trough set into them, because it cannot stay long on dry stone. It tires in water it was not raised in: a lake-raised Talimari is slow and short of breath in the open sea, and an ocean-raised one labors in a river.

## What the Ports Do

A port that deals with a band hires a reader, and a fishing village keeps a slate at the waterline with the marks it shares with its band. Every helmsman of a port that hires Talimari pilots learns the movement-speech, because a pilot swimming ahead of the bow speaks to the helm in no other way. A port that keeps faith with its band closes its inner water to keels in the nursery season. A port that does not keep it pays in cut cables, fouled moorings and holed boats, and its pilots stop coming.

## Signs

- A dark, curling mark on stone, hide, shell or wood above the tide line, taken for a stain or mold.
- Reeds at dusk that move against the wind.
- A net cut clean in the night, or a mooring fouled.
- A slate at the waterline scratched with marks no stranger reads.
- A carved stone in the shallows: a boundary cairn, or a bearing-stone with a mother's mark cut on it.

## At the Table

A Talimari fights from cover and from the water. It strikes with a blade held in its working arms, an edge of flaked stone, ground shell or traded steel, and takes hold with its reaching arms. Out of the water it is quick and short-lived: on dry stone in the sun it dries, cracks and sickens in an afternoon. Hurt in the water, it looses ink and is gone. A band raids at night, crosses a quay faster than a running man and is back in the water before anyone on the far side reaches the edge.

## Attack Methods

### Weapons in the Arms

Each side of the ring of working arms holds a weapon, and each reaching arm can hold one more. The body structure on this note gives each of those parts a place to hold an item. A Talimari fights with blades of flaked stone and ground shell, and with traded steel where its band has it. Nothing it carries was made with fire unless it came from the land.

### Arm Grip

A reaching arm takes hold of a limb, an oar or a gunwale at a few feet and pulls, and the Arm Grip combat technique on this note gives its values.

## Special Abilities

### Two Kinds of Breath

It breathes water with gills and air for some hours ashore, so long as its skin stays wet. Its time on land is measured by the water it carries or can reach.

### Hiding Skin

It takes the color and pattern of rock, weed, mud, reeds, wet timber or dressed stone, in the water and ashore. While it hides it can speak only by movement.

### Ink

In the water it looses ink in a cloud to cover a retreat. Ashore it writes with the same ink on hide, shell, wood and stone, in marks that last for years.

### Fast Ashore

Out of the water it moves in a low, sliding rush with its arms gathered under the mantle, faster than a running man.

### Pattern-Speech

It speaks with color, pattern and the movement of its arms and mantle together ([[skill-talimarilng|Talimari Pattern-Speech]]), and with movement alone when it must. Every band speaks its own dialect.

### What It Cannot Do

It cannot use fire, cannot come near one long enough to tend it, and does not smelt, fire clay or bake. It cannot stay long on dry ground, and it has no voice.

## Attributes

Strength
: 9-12 (1d4+8)

Endurance
: 9-12 (1d4+8)

Dexterity
: 13-16 (1d4+12)

Agility
: 13-16 (1d4+12)

Perception
: 13-16 (1d4+12)

Aura
: 9-12 (1d4+8)

Will
: 9-12 (1d4+8)

Reasoning
: 9-12 (1d4+8)

Creativity
: 9-12 (1d4+8)

## Plot Hooks

:::secret {title="Hooks"}

1. **The steps at dawn.** A reader of a port's quay has fallen ill the week a pilot band asks for a new price in steel, and the harbor master wants someone at the wet steps who can at least read the movement-speech before the band stops bringing ships in.
2. **The nursery shallows.** A merchant's boat dragged its anchor through brooding ground in the spring, and every night since that it has lain in the harbor its cables have been cut. The merchant wants it stopped and does not want to pay what the band asks.
3. **The mark on the slate.** A fishing village's slate carries a new mark one morning that nobody in the village knows, and the band that shares the slate has not come to the waterline since.

:::

:::secret {title="What beats it"}

- **Dry ground and sun.** A Talimari ashore lasts as long as its skin stays wet. On dry stone in the sun it dries and sickens in an afternoon, so a fight carried away from the water, or a chase across dry ground, ends in its favor only if it is short.
- **Fire.** Its skin dries and blisters near a fire's heat. A brazier kept at the waterline holds a band off, and a torch held over the water at a meeting is taken as a threat.
- **The wrong water.** A lake Talimari is slow and short of breath in the open sea, and an ocean Talimari labors in a river.
- **Hiding costs it speech.** A hidden band talks by movement alone, and plain messages are all movement carries. A band that must coordinate in detail has to show its color.
- **Steel and the port.** A band that has come to rely on steel needs a human port, and a port can close its iron trade. A band refusing metal has no such need.
- **Custom.** Guest-right binds a band to a guest who passes through its water by its leave: the guest is fed, left unharmed and shown the hazards of the water. A band that breaks guest-right is remembered for generations, so a party traveling with a band's leave is safe by that band's own law.

:::

## See Also

[[lore-flktalimari|Talimari Folk]]
: the body, the speech, the brood, the bands and their waters

[[lore-talimariclt|Talimari]]
: a band's year, the gathering, the law between bands and the courtesies of the waterline

[[doc-talimariadvguide|Talimari Adventurer's Guide]]
: a first meeting at the waterline

[[being-talimariwar|Talimari Warrior]]
: the larger, hook-clawed Talimari that any brood may hatch

[[being-talimarignt|Talimari Giant]]
: the ten-armed beast of the open water kin to the Talimari
