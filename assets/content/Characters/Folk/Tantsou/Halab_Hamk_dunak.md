---
shortcode: halabhmkdnk
name: {full: Halab Hamk-dunák}
type: being
subType: npc
description: "Elder of the house of the note of the hammer-fall and Warden of the Watch of Nalp-nugár Hold, who keeps the watch on the approaches and the sigil-carved stretch and wants the hold's turns sent to the wall before the garrisons break."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [warrior, woodsman]
  occupation: Warden of the Watch
  lore: []
  culture: khazariclt
  homes: [nalpnugar]
  affiliations:
    nalpnugarhld: {rank: 3, office: [Elder of a House, Warden of the Watch]}
    tantsouempr: {rank: 3}
  socialTies: {being-burthunblgtmk: rival}
  gender: female
  species: flkkhazar
  born: "339.275"
  died: null
  height: 5' 0"
  weight: 142 lbs
  frame: heavy
  appearance:
    skin_color: pale
    complexion: [weathered, scarred]
    face_shape: broad
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - three digits on the right hand set crooked by frost
      - a ring of braided iron on the left forearm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 58}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 62}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 80}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 62}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 34}}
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
      weight: {base: 142, calc: "142"}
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

Halab Hamk-dunák (_HAH-lahb hahmk-doo-NAHK_) is a Khazár woman of 5'0" and heavy build, with pale, scarred skin, fanned ears and the three slits at each side of her neck, whose whiskers stiffen at a smell on the wind. Frost has set three digits of her right hand crooked, and a ring of braided iron circles her left forearm. She wears furs over a mail shirt, and a hammer with a long haft hangs at her belt. On the wall she reads the ground through the pads of all four limbs, and the tremor of riders reaches her before any sound does.

# Dossier {#dossier}

**Warden of the Watch of [[affiliation-nalpnugarhld|Nalp-nugár Hold]]. Wants the hold's turns sent to the wall before the garrisons break, and the lights in the cliff not counted by the Wandwo.**

Halab is an elder of the house of [Hamk-dunák]{.name data-type="affiliation/lineage"}, the note of the hammer-fall, and sits for it at the council of Nalp-nugár Hold. As Warden of the Watch she keeps the watch on the approaches and the stretch of the wall below the hold, and she carries the council's word to the garrisons that hold it. The empire carries her as [[lore-tsaihuo|Tsaihwo]]. She holds no commission and takes orders from none of the garrisons' commanders.

## Background

Halab came to the watch when the riders of [[being-wogenhenzhuo|Wogen Henzhwo]] first reached the stretch below the hold, and she has kept it through three winters of raids and one of the undead. She fights the Grukar on first contact and is quick to start.

She has no use for the Wandwo posted in the garrisons and sees them as a second wall between the hold and the empire. She has told the council so in the council's own hearing, more than once.

## Psyche

### Personality

Halab is fierce, direct and short with anyone who treats the north as another man's trouble.

### Motivation

She wants more of the council's people on the wall before the garrisons fail, and the Wandwo kept from the hold's lights.

### Strengths

She knows the stretch of the wall below the hold stone by stone and rides the north in any weather.

### Weaknesses

She cannot bear delay, and the council has learned to watch her for it.

## Social

### Companions

- The watchers of her house, who go with her to the wall.

### Patrons

None.

### Enemies

- The [[lore-grukarfolk|Grukar]] and the Wandwo of the garrisons.
- [[being-wogenhenzhuo|Wogen Henzhwo]]: the lord whose riders raid the stretch below the hold.
- [[being-burthunblgtmk|Burthun Balg-tumák]]: a rival on the council, who thinks she moves too fast.

### Affiliations

- **[[affiliation-nalpnugarhld|Nalp-nugár Hold]]**: Halab is an elder of the council and its Warden of the Watch.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Halab as [[lore-tsaihuo|Tsaihwo]].

## Plot Hooks

1. **The light in the cliff.** A Wandwo below the hold has written down every light he has seen in the cliff. Halab wants the notes taken from him before they go south.
2. **The raid.** Riders have been seen at the edge of the marches in numbers the garrisons below the hold cannot meet. Halab wants a party to carry her warning to the nearest Wohou lord who will believe it.
3. **The turn.** Halab has asked the council to send more of the hold's people to the wall and been told to wait. She wants a party to carry the same request to the elders of Garn-guráz.

:::secret
Halab has already sent a turn to the wall without the council's leave, in the names of the hold's youngest watchers. If the Speaker learns of it before the turn comes home, the council names her for it, and she has decided to bear that.
:::
