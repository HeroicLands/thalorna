---
shortcode: khiridkhrdvrn
name: {full: Khirid Khard-vurán}
type: being
subType: npc
description: "Elder of the house of the hold set to the rock's line, Warden of the Watch of Garn-guráz Hold and the Wohou commander of the Khazari who keep the wall's gates and the north, who counts the packs on the ridges and wants the court to believe her count."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [warrior, skirmisher]
  occupation: Warden of the Watch and Wohou commander
  lore: []
  culture: khazariclt
  homes: [garnguraz]
  affiliations:
    garngurazhld: {rank: 3, office: [Elder of a House, Warden of the Watch]}
    tantsouempr: {rank: 5}
  socialTies: {being-khardanbntkhbn: rival, being-murugvldskr: friend}
  gender: female
  species: flkkhazar
  born: "426.241"
  died: null
  height: 5' 2"
  weight: 175 lbs
  frame: massive
  appearance:
    skin_color: pale
    complexion: [weathered, scarred]
    face_shape: broad
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - a healed Chaizho claw-score across the left forearm
      - bands of black paint on both upper arms
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 64}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 54}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 58}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 66}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 80}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 70}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 36}}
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
      weight: {base: 175, calc: "175"}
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

Khirid Khard-vurán (_KHEE-reed khahrd-voo-RAHN_) is a Khazár woman of 5'2" and massive build, with pale skin burned by wind, fanned ears and the three slits at each side of her neck. A healed claw-score runs the length of her left forearm, and bands of black paint circle both upper arms. On the ridges she wears mail under a white felt cloak, and at the wall she wears the dark coat of a Wohou officer over it, buttoned to the throat. She climbs the ridges on all four limbs, carries her gear in a pack, and reads a pack of the Chaizho by its smell and by the tremor of its running before it is near.

# Dossier {#dossier}

**Warden of the Watch of [[affiliation-garngurazhld|Garn-guráz Hold]] and Wohou commander of the Khazari on the wall. Wants the court to believe the count of the packs, and the stronghold's turns on the wall not cut for the sake of the north.**

Khirid is an elder of the house of [Khard-vurán]{.name data-type="affiliation/lineage"}, the hold set to the rock's line, and sits for it at the council of Garn-guráz Hold. The council made her Warden of the Watch, over the approaches and the broken country at the stronghold's edge, and the empire's rolls carry her as [[lore-wohou|Wohou]]. She commands the stronghold's people on the wall, who serve there by turns with those of [[affiliation-tanvdurakhhld|Tanv-durákh Hold]], and the human soldiers of the garrisons at the gates and in the north take her orders.

## Background

Khirid is the youngest elder on the council and the only one who has fought the [[lore-chaizho|Chaizho]] with her own hands. She was a sentry on the ridges when the first pack was counted, and her house raised her to the council in the year the count passed forty. Her Wohou rank came from the empire, which wanted a name to send its orders to.

She keeps two counts, the one the Warden gives the council and the one the court asks for, and the second is always the lower. She has stopped correcting it.

## Psyche

### Personality

Khirid is blunt, tireless and impatient with anyone who has not stood on the ridge in the dark.

### Motivation

She wants the council to send more of its people to the ridges before the packs outgrow the ridges, and the north kept without the ridges being stripped to do it.

### Strengths

She reads broken country as a map, and the sentries of the ridges and the human garrisons follow her without argument.

### Weaknesses

She trusts no count she did not make, and she is slow to hand the watch to anyone else.

## Social

### Companions

- The sentries of the ridges, who are her house's younger members.
- [[being-murugvldskr|Murug Vald-sukár]]: a friend, the Warden of the Watch of Tanv-durákh Hold.

### Patrons

None. The council raised her and the empire named her.

### Enemies

- The [[lore-chaizho|Chaizho]].
- [[being-khardanbntkhbn|Khardan Bant-khubán]]: a rival on the council, who disagrees with her over the companies from the south.

### Affiliations

- **[[affiliation-garngurazhld|Garn-guráz Hold]]**: Khirid is an elder of the council and its Warden of the Watch.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Khirid as [[lore-wohou|Wohou]].

## Plot Hooks

1. **The witnesses.** Khirid wants a party that can be believed at court to see the packs from the ridge and carry the count south in its own words, because hers is not believed.
2. **The turn that did not come.** A turn of the stronghold's people due at the northern stretch has not arrived, and the garrison there asks Khirid why. She wants to find out before she answers.
3. **The officer.** A young Wohou officer has asked to serve under her. Khirid does not know whether he is a student, a spy for the court party that wants the Elders fighting, or both.

:::secret
Khirid's count of the packs is the figure for the ridges her senses reach. She has told the council that the packs have also begun to move along the foot of the cliff by night, within a long bowshot of the terraces, and that the council has not decided to tell the Nouwen.
:::
