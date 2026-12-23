---
shortcode: gatedead
name: {full: Gate-dead}
type: being
subType: creature
description: "The thing that knocks at the Barred Gate of Veshkunvartun every night and asks to be let in, which the priest of the settlement says has the oath in its mouth and nothing behind it."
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
  attrRollFormula: {str: 1d6+10, end: 1d4+13, dex: 1d4+3, agl: 1d4+3, per: 1d4+3, pal: 1d6+7}
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-pal, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-bflkheadbutt}
    - {model: sohl-sohl-skill-bflkkick}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - {model: sohl-sohl-skill-bflkpunch}
    - {model: sohl-sohl-skill-trip}
    - name: Door Blow
      type: skill
      system:
        shortcode: dblow
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: dblow
          name: Door Blow
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 2, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 1}
          - {name: Arms, shortcode: armszone, probWeight: 4}
          - {name: Torso, shortcode: torsozone, probWeight: 4}
          - {name: Legs, shortcode: legszone, probWeight: 6}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 1
          - name: Right Arm
            shortcode: rarmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
          - name: Left Arm
            shortcode: larmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
          - name: Torso
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 4
          - name: Right Leg
            shortcode: rlegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Left Leg
            shortcode: llegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
        locations:
          - name: Skull
            shortcode: skullloc
            bodyPartCode: headpart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 5
            probWeight: 500
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Eye
            shortcode: leyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Eye
            shortcode: reyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Nose
            shortcode: noseloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Cheek
            shortcode: lcheekloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Cheek
            shortcode: rcheekloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Ear
            shortcode: learloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Ear
            shortcode: rearloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Mouth
            shortcode: mouthloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Jaw
            shortcode: jawloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Neck
            shortcode: neckloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 200
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Shoulder
            shortcode: rshldloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Upper Arm
            shortcode: rupaloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Elbow
            shortcode: relbloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Forearm
            shortcode: rfraloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Hand
            shortcode: rhandloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Shoulder
            shortcode: lshldloc
            bodyPartCode: larmpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Upper Arm
            shortcode: lupaloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Elbow
            shortcode: lelbloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Forearm
            shortcode: lfraloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Hand
            shortcode: lhandloc
            bodyPartCode: larmpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Thorax
            shortcode: thrxloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Abdomen
            shortcode: abdmnloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Pelvis
            shortcode: plvisloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Thigh
            shortcode: rthghloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Knee
            shortcode: rkneeloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Calf
            shortcode: rcalfloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Foot
            shortcode: rfootloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: none
            amputability: medium
            shockValue: 2
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Thigh
            shortcode: lthghloc
            bodyPartCode: llegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Knee
            shortcode: lkneeloc
            bodyPartCode: llegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Calf
            shortcode: lcalfloc
            bodyPartCode: llegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Foot
            shortcode: lfootloc
            bodyPartCode: llegpart
            bleedingSusceptibility: none
            amputability: medium
            shockValue: 2
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
      weight: {base: 150, calc: "150"}
      reachBase: 0
      bodyScaleBase: 1.17
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 30
        leaguesPerWatch: 2
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The last light leaves the western wall and the settlers drop the bar across the cedar. You stand inside it with your back to the lamp. At full dark three blows land on the outer face of the door, spaced like the butt of a spear, then a pause long enough for a sentence, then three more. A voice speaks through the wood, low and hoarse, as if from a mouth full of dust, and the lamp does not flicker. No one in the room looks at the door.

# Dossier {#dossier}

The Gate-dead, _Vartunnilvur_ in the Tellumi word, is what knocks at the Barred Gate of [[place-velkunar|Veshkun]] between full dark and the first gray, every night since the door was rehung. The warden's account holds that it is the champion of [[lore-velkunsong|the Song of the Lost Town]] come back to wake the house. The Shekhul of the settlement holds that it is a thing that learned words from the dead and wears them, with the oath in its mouth and nothing behind it, and that the champion died in his bed with his name read.

The note on the gate, [[place-velkunvartun|Veshkunvartun]], tells what the knocking does. This note tells what the settlers can say of the thing, and that is little. Those who hold the account of [[lore-theshadow|the Shadow]] count it as they count every undead, and the Shekhul's reading does not depend on theirs.

## Presentation

Nobody describes it, because nobody who has seen it has said. The settlers know a voice through the cedar and two dents in the wood, one at the height of a man's chest and one at the height of a boy's. The words are always the same.

## In the Land

It knocks at one gate, the Barred Gate of the settlement among the ruins of Veshkun, and no note reports it anywhere else in the old city.

## Key Behaviors

It knocks, it speaks and it waits. It cannot come through a barred door, and it can be answered. The settlers' whole defense is that the door is not opened and nobody answers, and the one danger of the gate is a person who does either. Those who have gone out to it were found in the gray hour walking north into the sand in single file with their eyes open, saying nothing.

## What the Settlers Do

The settlers bar the gate before the last light has left the western wall, and the bar is the whole of their defense. They do not open the door in the dark and they do not answer the voice, and they do not sleep deeply. They say it with the flat patience of people who have said it many times.

## Signs

- Three blows spaced like the butt of a spear, a pause, three more.
- Fresh dents at the height of a man's chest and a boy's on the outer face of the door in the morning.
- A voice that speaks the same words every night, hoarse as if from a mouth full of dust.
- Tracks of a single file of walkers leading north into the sand from the gate.
- A settler who has sat the night watch and will not say what he heard.

## Combat Strategy

The Gate-dead does not fight. It strikes the door and speaks, and it waits for an answer. A person who has answered it and gone out is not fought for; he is led.

## Attack Methods

### Door Blow

The blow lands on the cedar at the height of a man's chest or a boy's, and the wood dents.

## Special Abilities

### Words From the Dead

It speaks the same words every night in a voice that sounds as if it came from a mouth full of dust, and a hearer who knows the song knows them.

### Barred Out

It cannot come through a barred door.

### Leading North

A person who answers it, or opens to it, walks out with it into the sand with open eyes, and does not turn when called.

## Attributes

Strength
: 11-16 (1d6+10)

Endurance
: 14-17 (1d4+13)

Dexterity
: 4-7 (1d4+3)

Agility
: 4-7 (1d4+3)

Perception
: 4-7 (1d4+3)

Shadow
: 8-13 (1d6+7)

## Plot Hooks

1. **The night watch.** A settler who sat the night watch inside the bar has not slept since and will not say what he heard. His wife wants a party to sit the next watch beside him and learn what keeps him silent.
2. **The single file.** One of the two settlers carried back from the sand has a sister who will not accept that he died without speaking. She wants a party to follow the tracks north in the gray hour, and will not say who will keep the gate while they are gone.
3. **The boy's height.** A settler's son has stood against the outer face of the door in daylight and found that the lower dent is level with his chest. His mother wants a party to learn, without opening the door, why the lower dent sits at her son's height.

:::secret

- **Two heights.** Whether the two dents mean two things at the door, a man and a boy, or one thing that strikes at two heights, is for the Game Master to decide.
- **Where north goes.** Whether the file of walkers reaches anything, and whether a person led out can be called back by his name, is for the Game Master to decide.
- **One gate.** Whether it keeps to the gate because it was made to or because the gate is the only door left is for the Game Master to decide.
- **An end.** Whether a name read over the gate, or the song finished, would end it is for the Game Master to decide.
  :::

## See Also

[[place-velkunvartun|Veshkunvartun]]
: the gate it knocks at

[[lore-velkunsong|The Song of the Lost Town]]
: the champion and the oath

[[lore-theshadow|The Shadow]]
: the account that counts the dead among its work

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads
