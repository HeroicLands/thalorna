---
shortcode: drdseep
name: {full: Dreadseep}
type: being
subType: creature
description: "A pool of dark in the hollows of the burned ground round Dvilgvatan, where dread and hopelessness gather and hold a traveler who stops to rest in it."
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
    str: 1d4+9
    end: 1d6+16
    dex: 1d6+6
    agl: 1d6+4
    per: 1d6+10
    aur: 1d6+16
    wil: 1d4+13
    rea: 1d6+6
    cre: 1d6+4
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 20}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 20}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 60}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 54}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 40}}
    - name: Smothering Rise
      type: skill
      system:
        shortcode: grab
        subType: combattechnique
        masteryLevelBase: 61
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: grab
          name: Smothering Rise
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 12, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, envelop: true}
  system:
    body:
      structure:
        zones:
          - {name: Core, shortcode: corezone, probWeight: 2}
          - {name: Mass, shortcode: masszone, probWeight: 4}
          - {name: Tendrils, shortcode: tendrilzone, probWeight: 2}
        parts:
          - name: Core
            shortcode: corepart
            bodyZoneCode: corezone
            roles: [vital]
            canHoldItem: false
            probWeight: 10
          - name: Mass
            shortcode: masspart
            bodyZoneCode: masszone
            roles: [core, locomotor]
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
          - name: Core
            shortcode: coreloc
            bodyPartCode: corepart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 3}
          - name: Mass
            shortcode: massloc
            bodyPartCode: masspart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 3}
          - name: Underside
            shortcode: underbellyloc
            bodyPartCode: masspart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 4
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 3}
          - name: Left Tendrils
            shortcode: ltendrilloc
            bodyPartCode: ltendrilpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 3}
          - name: Right Tendrils
            shortcode: rtendrilloc
            bodyPartCode: rtendrilpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 3}
      weight: {base: 500, calc: "500"}
      reachBase: 0
      bodyScaleBase: 1.06
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 20
        leaguesPerWatch: 1
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors:
          - {scope: surface_cover, key: wetlands, mode: add, textValue: "0"}
          - {scope: hydrology, key: shallow, mode: add, textValue: "0"}
        disabled: false
---

# Appearance {#appearance}

The hollow is a shallow dip in the burned bank, no wider than a threshing floor, and the day is clear and cold. The ash is the same gray as the ash beside it. But the light lies differently in it, as though it came a little too low, and the grass in it is bent flat the same way all over. Your pack feels heavier at the rim. The thought that you will not reach the river by dark arrives in your head with no feeling in it, and you are very tired.

# Dossier {#dossier}

The Dreadseep is a dark that gathers in low ground on the burned bank round [[place-dvilgvatan|Dvilgvatan]], the lake of black ice north of [[place-driskborg|Draskborg]]. The tradition of [[lore-nahilddty|Nahild]] holds that a caustic shadow of dread and hopelessness seeps from [[lore-ginnauga|Ginnauga]], the Eye of the Void, into the mortal world, and does not say where. Those who hold the account of [[lore-theshadow|the Shadow]] say the seep comes through at Dvilgvatan, and read a Dreadseep as that seep come to ground in a hollow.

The hunters who use the burned bank do not hold the account and say only that some hollows are to be crossed and not slept in. A Dreadseep is not a thing that hunts. It is a place that holds on.

## Presentation

A hollow in the ground a few paces across that looks like any other and is colder than the ground around it. The grass inside lies flat in one direction, ash does not blow out of it, and frost stays on its floor through the warmest part of the day. A lamp lit at its rim burns low and blue. Up close the dark in the hollow has depth, as of a pool that cannot be seen into, and where it reaches the light does not.

## In the Land

It lies in hollows on the burned bank between Draskborg and the lake, and where the ground dips toward the black. The people who live north of the river name a few hollows and do not name how many. No note says it is found anywhere else. The Faith of Nahild venerates the Eye in every one of its hidden hovs, and whether a hov that holds the Eye holds a seep of its own is a question that nobody who could answer will answer.

## Key Behaviors

A Dreadseep does not move across open ground. It spreads along the low places, a pace in a bad season, and it takes in a hollow that was clear the year before. It holds whoever stops in it: a traveler who sits down to rest in one loses the will to get up, and a sleeper in one does not wake of himself. It does not follow a person who leaves it. A person freed from one is slow to feel anything for some days.

## What the Hunters and the Fortress Do

The hunters of the burned bank name the hollows they know and do not camp in them. A newcomer from the fortress who stops to rest in one is the usual way a hollow's name is learned. The wardens of Draskborg look away from the lake, and they do not say whether they look away from the hollows as well. Nobody posts a watch on them.

## Signs

- A hollow where the ash does not blow and the grass lies flat in one direction.
- Frost on a hollow's floor in the warmest hour of the day.
- A lamp that burns low and blue at the rim of a dip in the ground.
- Pack animals that will not be led down into one and stand with their heads turned away.
- A traveler found at dusk sitting in a hollow with his pack beside him and no wish to move.

## Combat Strategy

A Dreadseep does not fight. It thickens round a person who is in it, at the legs and then the chest, and it holds. The danger is not a blow but the time it takes a person to want to leave.

## Attack Methods

### Smothering Rise

The dark rises round the legs and chest of a person in the hollow, cold and heavy, and holds there.

## Special Abilities

### Dread Without a Cause

A person in the hollow feels a hopelessness that has nothing to attach itself to, and feels it more the longer he stays.

### Held Light

Light that enters the hollow burns low, and a lamp at its rim gutters blue.

## Attributes

Strength
: 10-13 (1d4+9)

Endurance
: 17-22 (1d6+16)

Dexterity
: 7-12 (1d6+6)

Agility
: 5-10 (1d6+4)

Perception
: 11-16 (1d6+10)

Aura
: 17-22 (1d6+16)

Will
: 14-17 (1d4+13)

Reasoning
: 7-12 (1d6+6)

Creativity
: 5-10 (1d6+4)

## Plot Hooks

1. **The boy in the hollow.** A hunter's boy lay down to rest in a dip on the burned bank and is not waking. The hunter will not go back into the dip himself and asks a party to carry the boy out.
2. **The refugee's rest.** A refugee has settled on the burned bank in a dip that shelters from the wind and has stopped working his plot. His neighbors say he is not ill, and they ask a party to carry him to the fortress against his wish.
3. **The hollow that grew.** A hunter says a hollow on his old trail was a pace across last winter and is a threshing floor now, and wants somebody to tell him whether the trail is still safe to teach his son.

:::secret

- **A second voice.** A Game Master may let a sleeper in a hollow who is woken by another person go free, as a living name spoken aloud frees a person held on the stair in [[scenario-lakelooksback|The Roof Beneath the Ice]]. No note says whether fire keeps a hollow back.
- **The seep.** Whether a Dreadseep is the Eye's corruption or only gathers there is for the Game Master to decide, and so is whether it grows when the black at the lake grows.
  :::

## See Also

[[place-dvilgvatan|Dvilgvatan]]
: the lake of black ice it gathers round

[[lore-ginnauga|Ginnauga]]
: the Eye of the Void, and the dread the tradition says seeps from it

[[lore-theshadow|The Shadow]]
: the account that counts it as the Shadow's corruption at its quietest

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads
