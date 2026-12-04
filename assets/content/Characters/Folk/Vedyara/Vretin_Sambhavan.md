---
shortcode: vretinsambha
name: {full: Vretin Sambhavan}
type: being
subType: npc
description: "Vreta-Holder, a pilgrim under a named Ordeal of the Varnuka Pantheon, who wants the Ordeal for the god's favor completed on the day appointed."
tags: [common-folk]
data:
  icon: icon-person
  templatePriority: null
  archetypes: [commoner, cleric]
  occupation: Vreta-Holder
  lore: []
  culture: vedyariclt
  homes: [naughat]
  affiliations: {vrnkpnthn: {rank: 2, office: Vreta-Holder}}
  gender: male
  species: humanflk
  born: "681.313"
  height: 5' 9"
  weight: 181 lbs
  frame: heavy
  appearance:
    eye_color: hazel
    hair_color: dark_brown
    skin_color: tanned
    complexion: [smooth]
    hair_style: short
    extra_features: ["A pilgrim's staff and the patched robe of a man under an ordeal"]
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
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 9}}
    - {model: sohl-sohl-skill-brew, system: {masteryLevelBase: 29}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-eng, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 5}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 29}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 8}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 17}}
    - {model: sohl-sohl-skill-mnrl, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 37}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 49}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 7}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 8}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 23}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 21}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 5}}
    - {model: sohl-sohl-skill-hide, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-jewl, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-mtlc, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-wood, system: {masteryLevelBase: 61}}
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

Vretin is a heavily built man of 39, 5' 9", with tanned skin, dark brown hair and hazel eyes. He walks the pilgrim road barefoot in a patched gray robe and carries nothing but a staff.

# Dossier {#dossier}

## Background

Vretin is a Vreta-Holder, a pilgrim under a named Ordeal of the Varnuka Pantheon, and walks the pilgrim road barefoot in a patched gray robe with a staff and nothing else. He is thirty-nine, heavily built and tanned. The Ordeal for the god's favor is a vow with terms, and he has kept its terms through two hard winters. He is bound to complete it on the day appointed.

He has reached [[place-naughat|Naughat]] on the last stages of the road, and the rains close the bar for four months. The pilgrim does not turn aside, and the road has ceased to be a road he chose.

## Psyche

### Personality

Vretin is quiet, stubborn and honest. He answers a question with the terms of his Ordeal.

### Motivation

He wants the Ordeal for the god's favor completed on the day appointed. A vow broken is a god's favor lost.

### Strengths

The Ordeal
: He has kept the Ordeal's terms through two hard winters.

The Road
: He reads a pilgrim road without a map.

### Weaknesses

The Weight of the Vow
: He cannot turn aside from the road, even to help.

The Honest Word
: He will not lie to spare a stranger's feelings.

## Social

### Affiliations

[[affiliation-vrnkpnthn|Varnuka Pantheon]]
: Vreta-Holder, a pilgrim under a named Ordeal.

## Plot Hooks

The Ordeal's Road
: Vretin asks the party to walk the last stage of the Ordeal with him and stand witness at its end.

The Closed Bar
: The rains have closed the bar. He asks the party to carry a message to the temple to be read at the pilgrims' hostel.

The Unfinished Stage
: A bridge on the last stage has washed away. He asks a party to find a crossing that does not break the Ordeal's terms.
