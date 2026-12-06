---
shortcode: brnwldtnnt
name: {full: Lake-Shore Tenant of Brinwold}
type: being
subType: npc
description: "A tenant of the Brinwold manors at the north end of Lake Eilìssa, who fishes and cuts reed off the shore under the manor's old terms and answers Koldmere's boats from the shingle."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [mariner]
  occupation: Fisher and Reed-Cutter
  lore: []
  culture: aelwythanclt
  homes: [brynwold]
  affiliations: {kngdmldrth: {rank: 1}}
  socialTies: {}
  gender: male
  species: humanflk
  born: "675.110"
  died: null
  height: 5' 8"
  weight: 160 lbs
  frame: medium
  appearance:
    eye_color: grey
    hair_color: brown
    skin_color: fair
    complexion: [weathered, ruddy]
    hair_style: short
    extra_features: []
  packFolder: aureldiaaelwyth
  items:
    - {key: kni, model: weapongear-kni, kind: weapon}
    - {key: hcht, model: weapongear-hcht, kind: weapon}
    - {key: spr, model: weapongear-spr, kind: weapon}
    - {key: wtunic, model: armorgear-wtunic, kind: clothing}
    - {key: wtrsr, model: armorgear-wtrsr, kind: clothing}
    - {key: wclk, model: armorgear-wclk, kind: clothing}
    - {key: ltshoe, model: armorgear-ltshoe, kind: clothing}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-skill-fish, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-pilt, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-txtl, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-wood, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-agri, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 25}}
    - {key: kni, model: thalorna-sohl-weapongear-kni}
    - {key: hcht, model: thalorna-sohl-weapongear-hcht}
    - {key: spr, model: thalorna-sohl-weapongear-spr}
    - {key: wtunic, model: thalorna-sohl-armorgear-wtunic}
    - {key: wtrsr, model: thalorna-sohl-armorgear-wtrsr}
    - {key: wclk, model: thalorna-sohl-armorgear-wclk}
    - {key: ltshoe, model: thalorna-sohl-armorgear-ltshoe}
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

A Lake-Shore Tenant of Brinwold is a man of about forty-four, 5'8" and medium build, with weathered, ruddy skin, short brown hair and gray eyes, a weather-reddened upland man in a wool tunic and trousers, with a reed-hook and a knife at his belt and a fish-spear in his boat, who stands on his own shingle as though he owns it.

# Dossier {#dossier}

**Tenant of a [[place-brynwold|Brinwold]] manor on the north shore of [[place-eilissa|Lake Eilìssa]]. Fishes and cuts reed under the manor's old terms.**

At the northern end of Lake Eilìssa, where Brinwold's hills come down to the water under [[place-sunderfells|the Sunderfells]], the Brinwold manors hold the shore and claim the reed-beds and the fishing off it. Their tenants fish the bays, cut the reed and pay their lords rents in kind under terms older than the [[affiliation-kngdmldrth|Kingdom of Aldorath]]. Across the beds the reed-cutters of the free village of [[place-koldmere|Koldmere]] claim the same water, and nets are cut on both shores every summer.

## Background

**The terms.** He holds his strip of shore on the uplands' lighter and older terms: little labor service, heavy rents in kind and customs nobody has rewritten. He owes reed and fish to his lord, not service in arms.

**The beds.** He cuts reed and sets nets on beds Koldmere also claims, and he finds his own lines cut as often as he hears of Koldmere's.

**Now.** The manors have impounded two Koldmere boats taken on the disputed beds this winter and refuse to return them without the reed they claim. At the same time the vale's lords want men from the uplands for the levy of [[place-wyndmarch|the Wiindmarch]], and the hill parishes are waiting to see whether their lords press them.

## Psyche

### Personality

He is stubborn, close-mouthed and proud of his old terms, and he distrusts anything that comes across the beds under Koldmere's banner.

### Motivation

He wants the reed-beds kept for his manor, his nets left whole and his lord's demands kept to what the old terms allow.

### Strengths

He knows the bays, the beds and the weather on the water, and he handles a boat as well as any cutter on the lake.

### Weaknesses

He takes every cut line for Koldmere's work, and he does not believe a word a Koldmere reeve says.

## Social

### Affiliations

- **[[affiliation-kngdmldrth|Kingdom of Aldorath]]**: a tenant of an upland manor, holding his shore on Brinwold's old terms.

## Plot Hooks

1. **The impounded boats.** A tenant who helped take Koldmere's boats this winter wants a stranger to carry his manor's terms across the beds: the boats come back when the reed does.
2. **The night on the shingle.** A tenant whose moored boat had its line cut hires a party to sit a night watch over the shore and see who comes through the reeds.
3. **The levy and the terms.** A tenant whose lord is pressed for men for the Wiindmarch's levy wants witnesses who can say before his lord what the old terms of the shore require of him.

:::secret {title="The other cut lines"}
Not every cut net on Koldmere's beach is the work of the nest. Brinwold's tenants cut Koldmere's lines on the disputed beds in summer, as Koldmere's cutters cut theirs, and about half the damage on both shores is human. A tenant who has cut lines keeps it from his own lord as well as from Koldmere, and the clean cuts left by [[lore-grukaraelwyth|the Grukar of Eilwìth]] at [[place-reedgill|Reedgill]] cover his. See [[scenario-reedgillnets|Nets from Both Shores]]{.show}.

**Hook: the marked net.** A tenant who cut Koldmere lines last summer wants the party's evidence from the nest to show only the nest's work, and offers the party a safe landing on his shingle in return for leaving his share out of the account.
:::
