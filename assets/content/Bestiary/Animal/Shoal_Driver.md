---
shortcode: shldrvr
name: {full: Shoal Driver}
type: being
subType: creature
description: "A lean, banded, pack-hunting fish of the coasts that ocean bands of the Talimari keep in packs of a dozen to drive shoals into stone traps and nets, and that follows its shoal into any harbor."
tags: [animal]
data:
  packFolder: animals
  icon: sohl-none-icon-lorcpawprint
  category: talimari-animal
  templatePriority: null
  archetypes: []
  occupation: null
  lore: [flktalimari]
  homes: []
  affiliations: {}
  gender: null
  species: null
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
    str: 1d6+8
    end: 1d6+9
    dex: 1d4+3
    agl: 1d6+12
    per: 1d6+10
    aur: 1d4+5
    wil: 1d6+8
    rea: 1d4+5
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 50}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 35}}
    - name: Snapping Bite
      type: skill
      system:
        shortcode: snap
        subType: combattechnique
        masteryLevelBase: 48
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: snap
          name: Snapping Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 0, aspect: piercing}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 3}
          - {name: Body, shortcode: bodyzone, probWeight: 5}
          - {name: Tail, shortcode: tailzone, probWeight: 2}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 8
          - name: Body
            shortcode: bodypart
            bodyZoneCode: bodyzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Left Fin
            shortcode: lfinpart
            bodyZoneCode: bodyzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Right Fin
            shortcode: rfinpart
            bodyZoneCode: bodyzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 8
        locations:
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 5
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Back
            shortcode: backloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 7
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Flank
            shortcode: flankloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Fin
            shortcode: lfinloc
            bodyPartCode: lfinpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Right Fin
            shortcode: rfinloc
            bodyPartCode: rfinpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 8
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
      weight: {base: 60, calc: "60"}
      reachBase: 0
      bodyScaleBase: 0.5
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 90
        leaguesPerWatch: 9
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

The herring boil and flash silver in the cove, and then the whole shoal swings round together as if on a rope and runs straight at the stone wall of a trap that was not there a moment ago, a bar under the waterline. Behind it a dozen long, lean, banded fish drive in, spread in a fan, each taking its place without a sound. On the shore side, a pale shape lies flat on the rocks with one arm raised, and the fan holds when the arm drops.

# Dossier {#dossier}

The Shoal Driver is the hunting animal of the ocean bands of the [[being-talimari|Talimari]]: a lean, banded, pack-hunting fish of the coasts, about four feet long, that a band keeps in packs of a dozen and sets to drive a shoal into a stone trap or a net held ready ([[lore-tlmrgrnds|Talimari Tended Grounds]]). A pack answers the band's plain movement-speech, and a pack on its own follows its shoal wherever the shoal runs. Whether packs are bred in a band's pools or taken young from wild packs is for the Game Master to decide.

## Presentation

A shoal driver is about four feet long, narrow and fast, with dark, dull bands across a silver back, a long snout and a mouth of small, sharp teeth. The fins are stiff and the tail is deep. Each fish of a band's pack wears a short cord round the base of the tail with a knot for its place in the fan, and the knots are tied by hand.

## In the Land

It lives in the shallow seas and bays of the coasts, over rock and sand where the shoals run, and the ocean bands keep it along [[place-liserebay|Lísere Bay]], where the herring run along both shores, and along the shores of [[place-vylarianse|the Vilérian Sea]] and [[place-batarengulf|the Gulf of Bataren]]. A wild pack follows the herring, the mullet and the sprat through their seasons. The stone traps of a coast stand where the shore narrows a shoal's run, and a pack drives a shoal into them.

## Key Behaviors

A pack hunts as a body: it spreads across the front of a shoal, turns it and presses it into the narrowest water, and takes what it drives. A harnessed pack answers a handler's raised arm and its plain movement-speech, which tells it to come, stop, go left or right and hold. A pack that is not called off follows its shoal wherever it runs, through a river mouth, a harbor and the nets of a fleet.

## What the Talimari Do

A band keeps a pack of a dozen and feeds it from the first of what it drives, and drives herring and mullet into its stone traps in the autumn when the traps are rebuilt. A handler stays on the shore or the shallows and works the pack with an arm. A band that follows its herring into a harbor takes its pack with it, and the pack goes through the nets with the shoal. Harbor fishers who lose nets to a pack blame the nearest band, whether it is the band's or a neighbor's, and a band's pack is as much a cause of the quarrel with a harbor as the band is. A pack of a neighbor's, loosed in a band's water, takes a season's fish.

## Signs

- A shoal that turns together on open water as though on a rope, and runs at a trap or a shore.
- Long, banded shapes in a fan across the front of a shoal, holding station.
- Nets torn from end to end in a harbor in the herring season, with small, neat bites in the mesh.
- A knotted cord about the base of a dead fish's tail, washed up on a beach.
- A handler's raised arm on a rock above a cove, and a shoal that does not leave it.

## At the Table

A driver is a hunting fish and does not fight what it cannot swallow. A single one flees. A pack that is attacked or cornered turns together on whatever threatens it.

## Attack Methods

### Snapping Bite

The long jaw snaps shut on whatever is nearest and tears at it. The bite is small, and a pack's bites together are not.

## Special Abilities

### The Fan

A pack spreads across the front of a shoal and turns it together, and a shoal driven by a pack goes where the pack's handler wants it.

### Answering the Arm

A pack obeys the plain movement-speech of the arm that works it, so that a handler on the shore can turn it from a distance.

## Attributes

Strength
: 9-14 (1d6+8)

Endurance
: 10-15 (1d6+9)

Dexterity
: 4-7 (1d4+3)

Agility
: 13-18 (1d6+12)

Perception
: 11-16 (1d6+10)

Aura
: 6-9 (1d4+5)

Will
: 9-14 (1d6+8)

Reasoning
: 6-9 (1d4+5)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **The torn nets.** A harbor's herring nets were torn through in one night in the middle of the run, with small, neat bites in the mesh. The harbor's headman blames the band whose water the shoal came from, and the band says the pack that did it is a neighbor's.
2. **Called off too late.** A pack has followed its shoal into the inner basin of a harbor and cannot be turned, and its handler cannot reach the basin's edge. The harbor master wants the pack killed before it clears the basin's nets, and the band that owns it says it will not leave a pack to be killed.
3. **A season's fish.** A band's stone trap has caught nothing in a run that fills every other trap on the coast, and its council says a neighbor's pack has been loosed in its water and has asked for a witness.

:::

:::secret

- **The handler.** A pack whose handler is out of sight or down has nobody to answer, and nothing else turns it.
- **Whose.** The tail cords do not show whose pack it is. Which band's pack it is is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrgrnds|Talimari Tended Grounds]]
: the traps and weirs that a pack drives its shoal into

[[being-talimari|Talimari]]
: the people who handle it

[[place-liserebay|Lísere Bay]]
: the bay whose herring the bands follow along both shores
