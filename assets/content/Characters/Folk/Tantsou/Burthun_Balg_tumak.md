---
shortcode: burthunblgtmk
name: {full: Burthun Balg-tumák}
type: being
subType: npc
description: "Elder of the house of the trust of copper and Speaker at the Gate of Nalp-nugár Hold, among the oldest living Khazari, who answers the garrisons below the hold and the villages of the valleys and wants the Wandwo kept out of the archive."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [scholar, courtier]
  occupation: Speaker at the Gate
  lore: []
  culture: khazariclt
  homes: [nalpnugar]
  affiliations:
    nalpnugarhld: {rank: 3, office: [Elder of a House, Speaker at the Gate]}
    tantsouempr: {rank: 3}
  socialTies: {being-halabhmkdnk: rival}
  gender: male
  species: flkkhazar
  born: "193.150"
  died: null
  height: 5' 4"
  weight: 140 lbs
  frame: medium
  appearance:
    skin_color: pale
    complexion: [wrinkled, weathered]
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - a back bent forward at the shoulders
      - a single copper bead on a thong at the throat
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 68}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 54}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 64}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 8}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 12}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 88}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 60}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 82}}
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
      weight: {base: 140, calc: "140"}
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

Burthun Balg-tumák (_BOOR-thoon bahlg-too-MAHK_) is a Khazár man of 5'4" and medium build, bent at the shoulders. His skin is pale and deeply lined, his ears are fanned and worn at the edges, and the slits at his neck are slow and deep. A single copper bead hangs on a thong at his throat. He leans on a plain blackthorn staff, taps the ground ahead of him with it, and moves slowly and without pause.

# Dossier {#dossier}

**Speaker at the Gate of [[affiliation-nalpnugarhld|Nalp-nugár Hold]]. Wants the garrisons below the hold answered fairly and the archive kept closed to every officer the Wandwo send.**

Burthun is an elder of the house of [Balg-tumák]{.name data-type="affiliation/lineage"}, the trust of copper, and sits for it at the council of Nalp-nugár Hold. The council sends him to the gate as its Speaker, to hear the valleys and the officers of the wall's garrisons and to give them the hold's answer. He is among the oldest Khazari living, past four hundred and forty years of the calendar: the long northern winters have stretched Nalp-nugár's slumbers past their twenty years more often than any other hold's on the line, and he is near the end of his years awake. The empire carries him as [[lore-tsaihuo|Tsaihwo]], an artisan.

## Background

Burthun has been Speaker for more years than the garrisons below the hold have had commanders. He has answered four generations of Wohou officers at the gate and remembers the first words of each. He has followed the garrisons below the hold as they changed hands more times than he can count, and he keeps what he has learned in his head and nowhere else.

The infighting among the Wohou lords of the north has thinned the garrisons, and he answers each new request for hands with the same courtesy and the same answer: the hold sends what its council has sent before.

## Psyche

### Personality

Burthun is courtly, slow-spoken and unmoved by urgency, and he treats every officer as a guest who has not said why he came.

### Motivation

He wants the hold to give the garrisons what it has always given and no more, and the archive kept closed.

### Strengths

He remembers every promise made at the gate for four centuries, and officers who have bargained with him leave sure they have been treated fairly.

### Weaknesses

He is old, and the council has begun to answer for him before he does.

## Social

### Companions

- The younger elders of the council, who defer to him on the gate.

### Patrons

None.

### Enemies

- [[being-halabhmkdnk|Halab Hamk-dunák]]: a rival on the council, who thinks he gives the garrisons more time than the north has.

### Affiliations

- **[[affiliation-nalpnugarhld|Nalp-nugár Hold]]**: Burthun is an elder of the council and its Speaker at the Gate.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Burthun as [[lore-tsaihuo|Tsaihwo]].

## Plot Hooks

1. **The request for hands.** A garrison captain below the hold has asked, in writing, for a hundred men. Burthun has not answered. The captain wants a party that can carry a second letter and learn why.
2. **The old officer.** A retired Wohou officer has climbed to the gate to ask for Burthun by his first name. Burthun wants to know what the man wants before he lets him in.
3. **The archive and the Wandwo.** A Wandwo serving his year below the hold has asked, in a clerk's hand, to see the hold's archive. Burthun wants the request answered by someone the hold is not.

:::secret
Burthun alone of the living remembers how the sigils were carved, and he has told the council less than he knows. The sigils must be renewed in his lifetime or not at all, and he has not decided to whom he can trust the knowledge.
:::
