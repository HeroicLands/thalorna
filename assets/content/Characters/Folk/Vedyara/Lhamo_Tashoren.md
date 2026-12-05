---
shortcode: lhamotashor
name: {full: Lhamo Tashoren}
type: being
subType: npc
description: "Hearth-warden of the Osket, holder of the winter stores, who wants the winter stores kept and whoever reaches the door sheltered."
tags: [common-folk]
data:
  icon: icon-person
  templatePriority: null
  archetypes: [commoner, healer]
  occupation: Hearth-warden
  lore: []
  culture: osketclt
  homes: [oskhelt]
  affiliations: {osketguides: {rank: 3, office: Hearth-warden}}
  gender: female
  species: humanflk
  born: "663.115"
  height: 5' 3"
  weight: 120 lbs
  frame: medium
  appearance:
    eye_color: dark_brown
    hair_color: greying_black
    skin_color: medium
    complexion: [clear]
    hair_style: knotted
    extra_features: ["A broad kind face and a ladle-callus"]
  packFolder: ankarisvedyara
  items:
    - {key: pkaxe, model: weapongear-pkaxe, kind: weapon}
    - {key: rhtunic, model: armorgear-rhtunic, kind: armor}
    - {key: rhbrch, model: armorgear-rhbrch, kind: armor}
    - {key: ltkboot, model: armorgear-ltkboot, kind: clothing}
    - {key: rhmntl, model: armorgear-rhmntl, kind: armor}
    - {key: tndrbx, model: miscgear-tndrbx, kind: miscgear}
    - {key: frtns, model: miscgear-frtns, kind: miscgear, system: {quantity: 3}}
    - key: leathersatchel
      name: Leather satchel for personal items
      kind: miscgear
      system: {weight: 0.5}
    - {key: miningtools, name: Mining tools and chisels, kind: miscgear, system: {weight: 2}}
    - {key: safetygear, name: "Safety gear (padding, gloves)", kind: miscgear, system: {weight: 1}}
    - {key: lanternwithoil, name: Lantern with oil, kind: miscgear, system: {weight: 1}}
    - {key: whetstone, name: Whetstone, kind: miscgear, system: {weight: 1}}
    - {key: bglgcvs, model: containergear-bglgcvs, kind: container}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-skill-brew, system: {masteryLevelBase: 29}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-eng, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 5}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 7}}
    - {model: sohl-sohl-skill-mnrl, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 49}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 5}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 7}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 8}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 43}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 17}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 21}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-hide, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-jewl, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-mtlc, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-wood, system: {masteryLevelBase: 66}}
    - {key: pkaxe, model: thalorna-sohl-weapongear-pkaxe}
    - {key: rhtunic, model: thalorna-sohl-armorgear-rhtunic}
    - {key: rhbrch, model: thalorna-sohl-armorgear-rhbrch}
    - {key: ltkboot, model: thalorna-sohl-armorgear-ltkboot}
    - {key: rhmntl, model: thalorna-sohl-armorgear-rhmntl}
    - {key: tndrbx, model: thalorna-sohl-miscgear-tndrbx}
    - {key: frtns, model: thalorna-sohl-miscgear-frtns, system: {quantity: 3}}
    - key: leathersatchel
      name: Leather satchel for personal items
      type: miscgear
      system: {shortcode: leathersatchel, weight: 0.5, value: 100, durability: 3}
    - key: miningtools
      name: Mining tools and chisels
      type: miscgear
      system: {shortcode: miningtools, weight: 2, value: 100, durability: 3}
    - key: safetygear
      name: Safety gear (padding, gloves)
      type: miscgear
      system: {shortcode: safetygear, weight: 1, value: 100, durability: 3}
    - key: lanternwithoil
      name: Lantern with oil
      type: miscgear
      system: {shortcode: lanternwithoil, weight: 1, value: 100, durability: 3}
    - key: whetstone
      name: Whetstone
      type: miscgear
      system: {shortcode: whetstone, weight: 1, value: 100, durability: 3}
    - {key: bglgcvs, model: thalorna-sohl-containergear-bglgcvs}
    - {key: wtrskin, model: thalorna-sohl-containergear-wtrskin}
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
      weight: {base: null, calc: "(9 * str) + 50"}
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

Lhamo is a middle-sized woman of 57, 5' 3", with medium skin, greying black hair and dark brown eyes. She wears wool and an apron and keeps the winter stores in a stone cellar beneath the hearth.

# Dossier {#dossier}

## The Hearth-warden

Lhamo holds the office of **Hearth-warden** in [[affiliation-osketguides|The Osket]]. Its own account of the office: Holder of the winter stores and of the obligation to shelter whoever reaches the door.

## Background

Lhamo grew up in an Osket hearth at [[place-oskhelt|Oskhelt]] and became Hearth-warden after her aunt. She holds the winter stores and the obligation to shelter whoever reaches the door.

The Osket cannot go below the last Pass-Shrine in the closed months, so the hearth's stores are all that stand between a stranger and the snow.

## Psyche

### Personality

Lhamo is warm, generous and watchful of waste.

### Motivation

Lhamo wants the winter stores kept and whoever reaches the door sheltered.

### Strengths

The Winter Stores
: She has fed every stranger who reached the door.

### Weaknesses

The Open Door
: She cannot turn away anyone, even the unwelcome.

## Social

### Affiliations

[[affiliation-osketguides|The Osket]]
: Hearth-warden.

## Plot Hooks

The Stranger at the Door
: Lhamo asks the party to carry a load of wood to the hearth before a snowstorm.

A Stranger Welcomed
: A lowlander arrives at the door in the closed months by a way up no lowlander should know. Lhamo has fed him, as the rule requires, and asks the party to learn who he is before the other hearths learn he is there.

The Winter Count
: The stores are short. Lhamo asks the party to bring grain from the lowlands before the pass closes, without telling the hearths how short.
