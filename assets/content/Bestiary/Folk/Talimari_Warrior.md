---
shortcode: talimariwar
name: {full: Talimari Warrior}
type: being
subType: creature
description: "A Talimari warrior, one of the few of any brood that grow to ten feet with hooked claws along the arms, who serve their bands, gather in war-bands or hire out to humans, with the figures for play."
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
    str: 1d6+14
    end: 1d4+11
    dex: 1d4+11
    agl: 1d4+11
    per: 1d4+12
    aur: 1d4+8
    wil: 1d4+9
    rea: 1d4+8
    cre: 1d4+8
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 70}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-press}
    - name: Hooked Arms
      type: skill
      system:
        shortcode: hookedarms
        subType: combattechnique
        masteryLevelBase: 60
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: hookedarms
          name: Hooked Arms
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 2, aspect: edged}
          lengthBase: 5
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
      weight: {base: 450, calc: "450"}
      reachBase: 0
      bodyScaleBase: 1.4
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

The lagoon is flat and gray under the moon, and the eel-fisher at the bow of your skiff has stopped poling. Something rises alongside, longer than the skiff is wide: a soft body as long as a man is tall, two large eyes at its base, and a ring of arms below them. Along the underside of each arm, among the suckers, there are hooked claws. Two of the arms hold a blade of flaked stone and a net. A third lies across the gunwale, and the claws close on the wood.

# Dossier {#dossier}

A Talimari warrior is one of the few in any brood that grow larger than the rest ([[lore-flktalimari#brood|Talimari Folk]]). Nobody can tell which hatchlings they will be until they grow, and no line breeds them true, so every band has warriors and every warrior is kin to ordinary [[being-talimari|Talimari]]. In war a band's warriors decide how a fight is fought, and in a band whose warriors are many they decide more than that. This note gives the warrior's body and its figures for play.

## Presentation

A warrior reaches ten feet from the mantle's tip to the end of the long arms, with a mantle of five. It has the body of every Talimari, two large eyes at the mantle's base and a ring of eight working arms and two reaching arms below them, and along the suckers of its arms grow hooked claws. It carries weapons of bone, shell and stone, traded steel where it can get it, and nets. It breathes, speaks and hides as every Talimari does.

## In the Land

Warriors live wherever the Talimari live, and they are as divided as the rest of their people. Some serve their bands. Some leave and gather in war-bands of their own, which hunt, raid and sell their strength. Some hire out to humans as guards for a harbor or as raiders against one. At [[place-vylarismths|the Mouths]] below [[place-aelissium|Elissara]] the warriors of the band that holds the river mouth hole or swamp, by night, any boat that rows through the outer lagoons in the nursery season, and they do not wait to ask what the boat intended.

## Key Behaviors

A warrior answers an attack on its band's grounds, its nursery shallows or its carved stones. In a band it serves, it keeps the grounds and the nursery and settles how the band fights. Outside a band, in a war-band of its own, it follows what pays: a hunt, a raid or a contract.

## What the Bands and the Ports Do

Some bands fear their own warriors more than they fear any human, because a band whose warriors are many is led by them. A war-band that guards one harbor for steel may raid another harbor for a different payer.

## Signs

- A boat holed or swamped at its mooring after a night in nursery shallows.
- A harbor that keeps Talimari among its guards, paid at the wet steps in steel.

## At the Table

A warrior fights as a common Talimari does, from cover and from the water, and harder. It holds a weapon or a net in each side of its working arms and rakes with the hooked claws of the rest. Several warriors together hole or swamp a boat by night. Out of the water it is still quick, and it dries in the sun as any Talimari does.

## Attack Methods

### Hooked Arms

The claws along a warrior's arms hook into flesh, wood or cloth and tear as the arm pulls back, an edged blow at a reach of several feet. The Hooked Arms combat technique on this note gives its values.

### Weapons and Nets

Each side of the ring of working arms holds a weapon or a net, and each reaching arm can hold one more. A warrior fights with bone, shell and stone, and with traded steel where it can get it.

## Special Abilities

### The Talimari Body

A warrior breathes in the water and for some hours ashore while its skin stays wet, hides with its skin, looses ink in the water, speaks with pattern and movement, and moves faster than a running man out of the water, as [[being-talimari|Talimari]] gives.

### What It Cannot Do

Like every Talimari, it cannot use fire, cannot stay long on dry ground and has no voice.

## Attributes

Strength
: 15-20 (1d6+14)

Endurance
: 12-15 (1d4+11)

Dexterity
: 12-15 (1d4+11)

Agility
: 12-15 (1d4+11)

Perception
: 13-16 (1d4+12)

Aura
: 9-12 (1d4+8)

Will
: 10-13 (1d4+9)

Reasoning
: 9-12 (1d4+8)

Creativity
: 9-12 (1d4+8)

## Plot Hooks

:::secret {title="Hooks"}

1. **The miller's guards.** A lord has finished a mill-dam on the only river out of a lake, and the lake band above it has one spring to get its brides down to the sea. The miller has hired guards, and the band's warriors have started on the miller.
2. **Guards for the harbor.** A harbor master hires a war-band to keep a rival band out of his river mouth, and the band he means to keep out is the one whose nursery his harbor stands in.
3. **A band afraid of its own.** A lake band asks a village it has traded with for generations to help it against its own warriors, who have begun to decide more for the band than the council does.

:::

:::secret {title="What beats it"}

- **Everything that beats a Talimari.** Dry ground in the sun, fire's heat and water it was not raised in tell against a warrior as against any Talimari ([[being-talimari|Talimari]]).
- **Pay.** A war-band sells its strength. A war-band that raids a harbor for one party can be outbid by another, and a war-band hired by a harbor has no stake in the band whose nursery that harbor stands in.
- **Its own band.** A band that fears its warriors may welcome help against them. The council of a band's adults makes its decisions, and the warriors decide only how a fight is fought unless they have taken more.
- **The river mouth.** No band raids another in the nursery shallows in the nursery season, and the breach is the one crime that every band of a river mouth punishes together. A war-band that fights there has every band of the gathering against it.

:::

## See Also

[[being-talimari|Talimari]]
: the common Talimari body, its breath, its skin and its figures

[[lore-flktalimari|Talimari Folk]]
: the body, the brood the warriors hatch from, the bands and their waters

[[lore-talimariclt|Talimari]]
: a band's council, its law and its feuds

[[place-vylarismths|The Mouths]]
: the river mouth below Elissara, whose band's warriors keep the nursery shallows
