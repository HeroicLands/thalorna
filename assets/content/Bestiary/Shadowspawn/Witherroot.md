---
shortcode: wthrroot
name: {full: Witherroot}
type: being
subType: creature
description: "A gray-white root said to run under the dead ground of a withering blood-field and carry the withering a few yards further out in a bad decade."
tags: [shadowspawn, image-needed]
data:
  packFolder: shadowspawn
  icon: icon-delapouiteperson
  category: shadowspawn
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
  attrRollFormula:
    str: 1d6+10
    end: 1d6+10
    dex: 1d4+9
    agl: 1d6+6
    per: 1d4+9
    aur: 1d4+9
    wil: 1d6+6
    rea: 1d6+4
    cre: 1d6+6
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 10}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 50}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 35}}
    - name: Root Grasp
      type: skill
      system:
        shortcode: grab
        subType: combattechnique
        masteryLevelBase: 65
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: grab
          name: Root Grasp
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 14, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, constrict: true, impTA: 4}
  system:
    body:
      structure:
        zones:
          - {name: Crown, shortcode: crownzone, probWeight: 2}
          - {name: Stem, shortcode: stemzone, probWeight: 4}
          - {name: Tendrils, shortcode: tendrilzone, probWeight: 3}
        parts:
          - name: Crown
            shortcode: crownpart
            bodyZoneCode: crownzone
            roles: [vital]
            canHoldItem: false
            probWeight: 10
          - name: Stem
            shortcode: stempart
            bodyZoneCode: stemzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Left Tendrils
            shortcode: ltendrilpart
            bodyZoneCode: tendrilzone
            roles: [locomotor, manipulator]
            canHoldItem: false
            probWeight: 5
          - name: Right Tendrils
            shortcode: rtendrilpart
            bodyZoneCode: tendrilzone
            roles: [locomotor, manipulator]
            canHoldItem: false
            probWeight: 5
        locations:
          - name: Crown
            shortcode: crownloc
            bodyPartCode: crownpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 10
            protectionBase: {blunt: 4, edged: 3, piercing: 2, fire: 4}
          - name: Stem
            shortcode: stemloc
            bodyPartCode: stempart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 10
            protectionBase: {blunt: 4, edged: 3, piercing: 2, fire: 4}
          - name: Left Tendrils
            shortcode: ltendrilloc
            bodyPartCode: ltendrilpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 4, edged: 3, piercing: 2, fire: 4}
          - name: Right Tendrils
            shortcode: rtendrilloc
            bodyPartCode: rtendrilpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 4, edged: 3, piercing: 2, fire: 4}
      weight: {base: 150, calc: "150"}
      reachBase: 0
      bodyScaleBase: 1.17
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 20
        leaguesPerWatch: 1
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors:
          - {scope: surface_cover, key: mixed_forest, mode: add, textValue: "0"}
          - {scope: surface_cover, key: needleleaf_forest, mode: add, textValue: "0"}
          - {scope: surface_cover, key: woodland, mode: add, textValue: "0"}
        disabled: false
---

# Appearance {#appearance}

The grass stops at a line as clean as a plowman's furrow, and past it the soil is gray and the bare ground is crusted white. At the line the edge has been dug away by someone who gave up, and in the cut bank, as thick as a wrist and the color of bleached bone, a root runs through the soil toward the living grass. Where the spade nicked it, a thin sour-smelling sap has beaded and dried gray.

# Dossier {#dossier}

The Witherroot is a root that the farmers at the edge of a withering say they find. A **withering** is the rarest kind of [[lore-bloodfield|blood-field]], where the land dies outward: crops fail, beasts sicken, the soil sours and the dead ground spreads. [[place-sourplain|The Sour Plain]] in Helionis and [[place-bldfldyharvalen|Yarvalen]] in [[place-provenzrgn|Provénzia]] are two, and the ring of stones round the Sour Plain has been reset outward three times.

The farmers say the spread follows the root and that where a root was cut the ground held for a season. Nobody has shown it: the farmers dig and cut along the line, and no note records anyone digging to learn whether the spread follows the root. Those who hold the account of [[lore-theshadow|the Shadow]] count it among the Shadow's workings.

## Presentation

A root as thick as a wrist, gray-white and dry on the outside and soft and wet in the heart, that runs through the soil a hand's breadth under the surface. A cut end weeps a thin sap that smells of old milk and turns gray in the air. Leaves, where there are any, are small, pale and curled. Beside a thick root runs a fringe of thread-fine ones that spread through the soil toward living roots.

## In the Land

It is reported at the edge of a withering and nowhere inside it, where the grass ends. The people who live beside the Sour Plain and Yarvalen name it between themselves and rarely to strangers. The dead ground near the Sour Plain has spread a few yards in a bad decade, and round Yarvalen it spreads so that the farms nearest are being given up.

## Key Behaviors

The farmers say a Witherroot grows toward living roots and sours the soil it touches, so that crops fail in a ring round the place where it lies. By their account it spreads slowly, a few yards in a bad decade, and faster in a wet year, and it does not move above ground. They say a person who walks on dead ground over a root and stands still may find a thread-root round an ankle, and that a wound it makes sours.

## What the Farmers at the Edge Do

The farmers who work the last rows beside a withering cut the root where they find it and say it grows back. They dig a trench along the line of the dead grass each spring and mark the cut ends with a peeled stake. The families that give up a farm leave the stakes standing, and a farm sold cheap is sometimes sold with a deed that does not say where the line of the dead ground runs.

## Signs

- A line where the grass stops, as sharp as a furrow, with gray soil on one side and white crust on the other.
- A thick gray-white root in a cut bank, running toward the living grass.
- Beasts that will not graze within a stone's throw of the edge, and sicken when they do.
- A peeled stake in the ground with a cut root-end beside it.
- A well gone bitter in a farm that had a sweet one last year.

## Combat Strategy

A Witherroot does not hunt. It takes hold of a person who stands still on dead ground over it, and it holds, so that the harm is done by the time it is noticed.

## Attack Methods

### Root Grasp

A thread-root closes round an ankle or a leg and holds, and the wound it makes sours.

## Special Abilities

### Souring the Ground

The soil round a Witherroot turns sour, the water bitter and the grass gray, and the ring widens as the root grows.

### Weeping Sap

A cut root weeps a sap that sours whatever it falls on and turns gray in a few breaths.

## Attributes

Strength
: 11-16 (1d6+10)

Endurance
: 11-16 (1d6+10)

Dexterity
: 10-13 (1d4+9)

Agility
: 7-12 (1d6+6)

Perception
: 10-13 (1d4+9)

Aura
: 10-13 (1d4+9)

Will
: 7-12 (1d6+6)

Reasoning
: 5-10 (1d6+4)

Creativity
: 7-12 (1d6+6)

## Plot Hooks

1. **The last row.** A farmer at the edge of Yarvalen has found a gray root under his last row and will pay to have it traced before he gives up the farm. The priests of the Sacred Forge want the root brought to them as proof for what they preach against the Black Flame, and the farmer has not decided whom to sell it to.
2. **The peeled stakes.** A Marthelean carter has found a line of peeled stakes with cut roots beside them along the road round the Sour Plain, set outside the ring of boundary stones. Somebody has been digging where the temple's judge does not walk.
3. **The ankle.** A shepherd's boy stood still on the dead ground at the edge of Yarvalen and came home with a sour wound round his ankle that will not close. His father wants to know what took hold of him and whether the wound spreads as the ground does.

:::secret

- **A burned end.** A Game Master may let a cut end that is burned stay cut, where an unburned end grows back. Whether burning also stops the thread-roots already under the living ground, and whether the root carries a direction, is for the Game Master to decide.
  :::

## See Also

[[lore-bloodfield|Blood-fields]]
: what a withering is

[[place-sourplain|The Sour Plain]]
: a withering that spreads

[[place-bldfldyharvalen|Yarvalen]]
: a withering that has woken

[[lore-theshadow|The Shadow]]
: the account that counts it as the Shadow's working

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads
