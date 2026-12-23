---
shortcode: lntrnbrr
name: {full: Lanternbearer}
type: being
subType: creature
description: "A single steady light, carried at hand height by a figure that walks ahead of a lost traveler on a thin blood-field and leads him back to the ground he started from."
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
    str: 1d6+4
    end: 1d6+6
    dex: 1d4+13
    agl: 1d6+14
    per: 1d6+10
    aur: 1d4+13
    wil: 1d4+9
    rea: 1d6+6
    cre: 1d4+9
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 75}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 64}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 23}}
    - name: Lantern Swing
      type: skill
      system:
        shortcode: punch
        subType: combattechnique
        masteryLevelBase: 76
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: punch
          name: Lantern Swing
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: -2, aspect: blunt}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Core, shortcode: corezone, probWeight: 1}
          - {name: Shroud, shortcode: shroudzone, probWeight: 2}
        parts:
          - name: Core
            shortcode: corepart
            bodyZoneCode: corezone
            roles: [vital, core]
            canHoldItem: false
            probWeight: 10
          - name: Shroud
            shortcode: shroudpart
            bodyZoneCode: shroudzone
            roles: [locomotor, manipulator]
            canHoldItem: false
            probWeight: 10
        locations:
          - name: Core
            shortcode: coreloc
            bodyPartCode: corepart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Shroud
            shortcode: shroudloc
            bodyPartCode: shroudpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
      weight: {base: 0, calc: "0"}
      reachBase: 0
      bodyScaleBase: 0.81
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: aerial
        feetPerRound: 50
        leaguesPerWatch: 3
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

You have been walking since dusk, and the reeds have not changed. Then a light comes on ahead of you, a single steady light at the height of a hand, with no flicker in it and no drift. A figure carries it, tall, gray, with its face turned away. It walks ahead of you at your pace, and when you stop it stops. Between its steps the path comes up firm under your feet.

# Dossier {#dossier}

The Lanternbearer is a light on a [[lore-bloodfield|blood-field]] that offers a lost traveler the way out. It is met on thin fields, where it comes to a person alone, walks ahead at his own pace and leads him all night. At dawn the traveler stands where he lay down. The Blood-fields note records the habit without naming a creature: no living traveler who follows what a field shows reaches anywhere else, and a boat that follows a second bank comes back to the same reach at dawn.

The traditions that sort the fields' presences do not list it, and no tradition says it is the Shadow's. It is gathered with [[lore-shadowspawn|the Shadow-spawn]] only because it is met on a thin field and shows the mark of a road that goes nowhere. Whether those who hold the account of [[lore-theshadow|the Shadow]] would claim it is for the Game Master to decide.

## Presentation

A single steady light at the height of a hand and a tall gray figure that holds it, seen from behind. The light is white or faintly yellow and casts no shadow. The figure never turns. It makes no sound, and the ground near it does not take a print. Where it walks the reeds lie back, or the mist parts, or the ground is firm, and behind it the way closes.

## In the Land

It is met at the Black Marsh in [[place-moktur|Moktur]], where the lights that move in the reeds on windless nights are the dead of the Varokh host and the Lanternbearer is a different light: one, steady and carried. Deserters who lie in the reeds tell of it, and none of them reports being led onto the Firm Ground where the host stood last. Whether it is met on other thin fields, and which, is for the Game Master to decide.

## Key Behaviors

It comes to a person who is alone and tired, lost or afraid, and walks ahead of him at his own pace. It does not speak. It stops when he stops. It leads along the firmest ground and keeps him from the black water, and in the morning the traveler is where he started. It does not harm him. The harm is the night he has lost and the rest he did not take, and a traveler led three nights running is not able to walk by the fourth.

## What the Deserters Do

The deserters who sleep in the reeds of the Black Marsh keep a light of their own burning in a pot in the lee of a bank and do not follow any other. They hold that a man who has been led once will be led again, and that the second time is worse. Patrols of the march follow a deserter to the edge of the reeds and no farther.

## Signs

- A single steady light on the marsh that does not drift in a wind.
- A path through the reeds that is firm underfoot, and that was not firm on the way in.
- A man found asleep at dawn on the ground where he lay down the night before, with mud to the knees.
- A pot of lamp-oil burned dry beside a sleeper who did not remember lighting it.
- A tall gray shape at the edge of lamplight with its back to the watcher.

## Combat Strategy

The Lanternbearer does not fight. A traveler who turns on it finds the light swung into his face, and then the light is gone and the dark is complete.

## Attack Methods

### Lantern Swing

The lantern swings in an arc at a person who has turned on its carrier, and where it touches the cold goes in.

## Special Abilities

### The Road That Returns

A person who follows the Lanternbearer all night comes to dawn where he started, however far he thinks he has walked.

### A Light That Casts No Shadow

The light is steady and gives no shadow, and does not gutter in a wind.

### Firm Ground

The ground firms under the Lanternbearer's feet and the reeds lie back, and the way behind it closes.

## Attributes

Strength
: 5-10 (1d6+4)

Endurance
: 7-12 (1d6+6)

Dexterity
: 14-17 (1d4+13)

Agility
: 15-20 (1d6+14)

Perception
: 11-16 (1d6+10)

Aura
: 14-17 (1d4+13)

Will
: 10-13 (1d4+9)

Reasoning
: 7-12 (1d6+6)

Creativity
: 10-13 (1d4+9)

## Plot Hooks

1. **The deserter who was led.** A deserter in the reeds has been led two nights running and cannot stand a third. He wants a party to sit the night beside him and say where he is when the light comes.
2. **The pot of oil.** A garrison officer at Dolvar has found a burned-out oil pot beside a sleeper in the reeds and wants to know who is lighting lamps on the marsh that the march did not set.
3. **The swung light.** A deserter who turned on the light came to dawn with a cold burn across his face. His companions, who keep their own lamp in the reeds, want to know whether a man who turned on it will be led again.

:::secret

- **Turning away.** A traveler who turns his back on the light and keeps walking the way he came reaches the edge of the field. The Lanternbearer does not follow a turned back.
- **What it is.** Whether the Lanternbearer is one of the dead the marsh holds, or a thing the field makes, or a fault in the traveler's own sense of the ground, is for the Game Master to decide.
  :::

## See Also

[[place-blackmarshfld|The Black Marsh]]
: the thin field where deserters meet it

[[lore-bloodfield|Blood-fields]]
: the road that returns to the same ground

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads
