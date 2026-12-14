---
shortcode: khardanbntkhbn
name: {full: Khardan Bant-khubán}
type: being
subType: npc
description: "Elder of the house of the chanting of the oath and Speaker at the Gate of Garn-guráz Hold, who gives the stronghold's answer to the Nouwen of the terraces and to the empire's officers, and wants the companies marching north kept out of the valleys."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [courtier, scholar]
  occupation: Speaker at the Gate
  lore: []
  culture: khazariclt
  homes: [garnguraz]
  affiliations:
    garngurazhld: {rank: 3, office: [Elder of a House, Speaker at the Gate]}
    tantsouempr: {rank: 3}
  socialTies: {being-khiridkhrdvrn: rival, being-gisvinprnsmd: friend}
  gender: male
  species: flkkhazar
  born: "249.112"
  died: null
  height: 5' 6"
  weight: 170 lbs
  frame: heavy
  appearance:
    skin_color: pale
    complexion: [weathered, wrinkled]
    face_shape: broad
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - the digit joints thickened by decades of carving
      - a hammered iron ring worn smooth on the left forearm
      - an iron clasp on the right upper arm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 62}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 54}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 26}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 85}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 62}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 74}}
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
      weight: {base: 170, calc: "170"}
      reachBase: 0
      bodyScaleBase: 1
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 50
        leaguesPerWatch: 5
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
    defaultCombatGroup: null
---

# Appearance {#appearance}

Khardan Bant-khubán (_KHAHR-dahn bahnt-khoo-BAHN_) is a Khazár man of 5'6" and heavy build, with pale, weathered skin, fanned ears and the three slits at each side of his neck, the whiskers at their edges gray. The joints of his digits are thickened by decades of carving. A hammered iron ring, worn smooth, circles his left forearm, and an iron clasp binds the sleeve above his right elbow. At the gate he wears a plain gray coat of the stronghold's felt and nothing that marks his office. He receives an officer outdoors at the gate and not in a room, and what the officer's scent says of his words is part of the answer he gives.

# Dossier {#dossier}

**Speaker at the Gate of [[affiliation-garngurazhld|Garn-guráz Hold]]. Wants the stronghold's answer given to the empire in as few words as the answer needs, and the imperial companies kept out of the valleys.**

Khardan is an elder of the house of [Bant-khubán]{.name data-type="affiliation/lineage"}, the chanting of the oath, and sits for it at the council of Garn-guráz Hold, where no elder sits first. His house keeps the oaths the stronghold has sworn and the record of how each was kept. The council sends him to the gate as its Speaker, to hear the heads of the terrace villages and the empire's officers and to give them the stronghold's answer. He holds the empire's tablet of a [[lore-tsaihuo|Tsaihwo]], an artisan, because the rolls had no other place for a man who carves oath-stones.

## Background

Khardan was an oath-carver for the house for two hundred years before the council made him Speaker. He cut the stones that mark the stronghold's bounds, and he knows each one by the hand that set it. He came to the gate when the Speaker before him asked to go back inside the rock, and he has answered every officer who has climbed to it since, in the same four sentences.

The imperial companies that have begun to come north are the first soldiers he has had to answer who carry Khazárian-forged weapons. He holds that a weapon the stronghold made and sold has bound the stronghold to nothing.

## Psyche

### Personality

Khardan is grave, exact and unhurried, and he answers a long question with a short sentence.

### Motivation

He wants the stronghold to promise the empire nothing it has not already given, and to keep the promises it has made to the letter.

### Strengths

He remembers every word the stronghold has said to the empire, in the order it was said, and no officer has caught him in a contradiction.

### Weaknesses

He cannot lie, and he has no patience for an officer who asks the stronghold to.

## Social

### Companions

- The carvers of his house, who set the bounds and keep the stones.
- [[being-gisvinprnsmd|Gisvin Parn-sumád]]: a friend, the Master of Works of Garn-guráz Hold.

### Patrons

None. The council sends him.

### Enemies

- None he would name.
- [[being-khiridkhrdvrn|Khirid Khard-vurán]]: a rival on the council, who disagrees with him over whether the companies are welcomed at the gate or kept below it.

### Affiliations

- **[[affiliation-garngurazhld|Garn-guráz Hold]]**: Khardan is an elder of the council and its Speaker at the Gate.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Khardan as [[lore-tsaihuo|Tsaihwo]].

## Plot Hooks

1. **The company at the gate.** A Wohou officer has brought an imperial company up the valley and asks to be received. Khardan will hear him at the gate and give an answer, and the officer wants someone who can tell him what the answer means.
2. **The oath-stone.** One of the stones that marks the stronghold's bound has been moved a stride into a terrace village's field. Khardan wants to know who moved it before the council hears that a village did.
3. **The ask.** A terrace village has asked, for the first time in his tenure, to send a man up to the council. Khardan wants a party that knows the village to learn what the village means by it.

:::secret
The council has not told Khardan that it is considering a refusal to forge the heaviest weapons for the northern companies, and he has not asked. If it decides, he is the one who says it at the gate, and he has begun cutting the stone that records it.
:::
