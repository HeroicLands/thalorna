---
shortcode: gisvinprnsmd
name: {full: Gisvin Parn-sumád}
type: being
subType: npc
description: "Elder of the house of the raising from deep ground and Master of Works of Garn-guráz Hold, who keeps the terraces' water-works and the stronghold's own and wants the fortress the empire asks him to design built where the rock will bear it."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [artisan, scholar]
  occupation: Master of Works
  lore: []
  culture: khazariclt
  homes: [garnguraz]
  affiliations:
    garngurazhld: {rank: 3, office: [Elder of a House, Master of Works]}
    tantsouempr: {rank: 4}
  socialTies: {being-khardanbntkhbn: friend}
  gender: male
  species: flkkhazar
  born: "222.063"
  died: null
  height: 5' 4"
  weight: 160 lbs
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
      - forearms and the ridge of each hand grey with stone dust that no washing clears
      - a carved band of the house on the left upper arm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 20}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 86}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 66}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 78}}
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
      weight: {base: 160, calc: "160"}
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

Gisvin Parn-sumád (_GEES-veen pahrn-soo-MAHD_) is a Khazár man of 5'4" and heavy build, with pale, deeply lined skin, fanned ears and the three slits at each side of his neck. His forearms and the ridge of each hand are gray with stone dust that no washing clears, and a band carved with his house's mark circles his left upper arm. He carries a plumb-line and a pair of bronze dividers in his belt, and he stops at every wall to lay the pads of his hand against it and learn what the stone holds. He knows a visitor by scent before the visitor is at the door, and the rumble of his chest runs low and slow when he is at ease.

# Dossier {#dossier}

**Master of Works of [[affiliation-garngurazhld|Garn-guráz Hold]]. Wants the terraces' water-works sound and every fortress he designs for the empire raised on rock that will bear it.**

Gisvin is an elder of the house of [Parn-sumád]{.name data-type="affiliation/lineage"}, the raising from deep ground, and sits for it at the council of Garn-guráz Hold. As Master of Works he keeps the water-works of the terrace villages and the stronghold's own, and he sends the stronghold's engineers down to mend them. The empire carries him as [[lore-tanchei|Tanchei]], a master of engineering who designs its fortresses and mines, and the commissions it sends him come from the Ministry of Works in the capital.

## Background

Gisvin has laid the foundation of every wall the stronghold has raised for the empire in four centuries, and he refuses a commission for any ground he has not walked. He has laid out the terraces below the cliff twice over, once in his youth and once after the Earthshatter shifted the springs.

He has no taste for the north. The fortresses the court wants raised in the broken country stand on ground the Earthshatter has cracked, and he has said so in writing, in the dry language a Tanchei clerk can file.

## Psyche

### Personality

Gisvin is patient, dry and thorough, and he explains a stone to anyone who will stand still for it.

### Motivation

He wants the terraces' water-works mended before the next thaw, and the court's fortresses raised only where the rock will carry them.

### Strengths

He reads a slope for its faults and a spring for its season, and the Nouwen of the terraces bring their quarrels over water to him before they bring them to the gate.

### Weaknesses

He will not compromise on a foundation, and the court's officers hear a refusal where he means a delay.

## Social

### Companions

- The engineers of his house and the headmen of the terrace villages, who send for him when a channel fails.
- [[being-khardanbntkhbn|Khardan Bant-khubán]]: a friend, the Speaker at the Gate of Garn-guráz Hold.

### Patrons

None.

### Enemies

None he would name. The Ministry of Works in the capital sends commissions he refuses.

### Affiliations

- **[[affiliation-garngurazhld|Garn-guráz Hold]]**: Gisvin is an elder of the council and its Master of Works.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Gisvin as [[lore-tanchei|Tanchei]].

## Plot Hooks

1. **The failed channel.** A terrace channel has failed for the second time this season. Gisvin wants to know whether the rock has moved or someone has opened it from above, and he wants a party that can climb to look.
2. **The commission.** The Ministry of Works has sent plans for a fortress in the broken country. Gisvin has marked each footing he will not build on, and the ministry's clerk wants a go-between who can carry the marks to the capital without the answer sounding like a refusal.
3. **The old courses.** Gisvin has found cut stone in a fissure that no Khazár of the stronghold laid. He wants a party to take a rubbing of the marks to a Tanchei of the capital who reads old Khazárian cuts.

:::secret
The cut stone in the fissure belongs to the sigil-wall's first raising, brought south for the Elder engravers and never used. Gisvin has not told the council, because the archive says the stones were all accounted for and he would have to say which account is wrong.
:::
