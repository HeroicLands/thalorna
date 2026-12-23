---
shortcode: shelempuqem
name: {full: "Shelem Puq'em"}
type: being
subType: npc
description: "A mason of Lishep'ikum who repairs cistern mouths, lays drain covers and insists on a clear way out before work begins."
tags: []
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [artisan]
  occupation: Mason
  lore: []
  culture: kiichchikclt
  homes: [lishepikum]
  affiliations: {}
  gender: male
  species: humanflk
  born: "601.120"
  height: 5' 5"
  weight: 176 lbs
  frame: medium
  appearance:
    eye_color: dark_brown
    hair_color: black
    skin_color: brown
    complexion: [weathered]
    hair_texture: straight
    hair_style: short
    facial_hair: none
    face_shape: square
    nose: broad
    brow: heavy
    mouth: wide
    extra_features: [white stone dust in the creases of his hands]
  packFolder: kiichchikkankul
  items:
    - key: masonrytools
      name: Mason's hammer, chisel and wedges
      kind: miscgear
      system: {weight: 3}
    - {key: workrope, name: Work rope, kind: miscgear, system: {weight: 2}}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-masn, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-eng, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-mnrl, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-wood, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 35}}
    - {model: skill-kiichek, system: {masteryLevelBase: 75}}
    - key: masonrytools
      name: Mason's hammer, chisel and wedges
      type: miscgear
      system: {shortcode: masonrytools, weight: 3, value: 5, durability: 4}
    - key: workrope
      name: Work rope
      type: miscgear
      system: {shortcode: workrope, weight: 2, value: 2, durability: 3}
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
      weight: {base: 176, calc: "(9 * str) + 50"}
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

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Appearance {#appearance}

Shelem Puq'em is a broad-handed man with short black hair and a square face. White dust sits in his knuckles even when his arms are wet. He carries wedges in a cloth roll, tests a step with his heel before putting his weight on it, and speaks in short instructions followed by a pause for an answer. His work clothes have patches at both knees.

# Dossier {#dossier}

Shelem Puq'em repairs the cistern mouths and drain covers of [[place-lishepikum|Lishep'ikum]]. Households hire him for small stonework; the platform's builder-priests hire him when water finds its way through joints they cannot see. He asks who holds the other end of a rope before he agrees to descend. He knows how to seat a timber frame and how to recognize fill carried by a drain, but does not claim to survey the whole platform.

## Background

### Cistern work

His household's trade is stonework at the level where water collects. He learned it through narrow cistern mouths, passing chips up in baskets and checking plaster in lamplight. He treats the person hauling the basket as a partner in the job.

### Platform contracts

Short contracts with the builder-priests give him access to the cisterns at the platform foot. He works on the facing and exposed drains, with no authority over shrines or the buried temples. His familiarity is with the stone he can reach, not a hidden plan of the city.

### A household trade

He divides his time between public contracts and small repairs that pay in grain. A household without cacao can still get a cracked cistern mouth inspected; replacing its lining costs materials he cannot give away. He is trying to teach the younger carriers enough to refuse an unsafe descent.

## Psyche

### Personality

He repeats an instruction exactly when he thinks someone has not heard it. Praise embarrasses him; a soundly seated wedge pleases him. He thanks the rope holder before the person who pays.

### Motivation

He wants reliable water, wages his household can live on and workers who come back from the hole. He accepts losing a stone cover to save a carrier, even when the cost comes out of his pay.

### Strengths

He explains a repair in terms of what to touch, brace and leave alone. He can work from another person's description when he cannot see the joint himself. In danger he names an exit before naming the work.

### Weaknesses

He tends to remain beside a repair until someone takes responsibility for it. A client who promises another carrier can persuade him to wait too long. He is a capable mason, not a fighter; a weapon in his hands is an attempt to make room to escape.

## Social

### Companions

The carriers who lower tools and lift spoil share his work. He treats a novice who asks for a second line more warmly than one who claims never to feel fear.

### Patrons

- The builder-priests of Lishep'ikum: They provide platform contracts and stored timber.
- The cistern households: Their small repairs sustain him between public jobs, and he cannot afford to lose their trust.

### Affiliations

He holds no priestly office. Service to the platform is paid craft work, not permission to speak for its rulers.

:::secret
When the storm exposes a flooded stretch of buried drain in [[scenario-waterunderthethrice|Water Under the Thrice-Built]], Shelem Puq'em inspects it and is stranded beyond a tipped slab. He knows the pier beside his refuge carries weight. His objection to an abrupt release comes from the loose fill he can touch, not a theory about the whole platform.
:::

## Plot Hooks

1. **A second line.** Shelem Puq'em wants help hauling tools into a household cistern whose owner insists one carrier is enough. He offers to teach the party the work if it brings another pair of hands.
2. **The borrowed wedges.** A crew takes his best wedges for a public job and offers payment instead of returning them. He asks the party to fetch them so a household repair can proceed.
3. **Water through a joint.** Shelem Puq'em asks the party to watch a repaired cistern mouth through a rain and mark each place where the water escapes. The owner wants the marks washed off before a prospective buyer arrives.
