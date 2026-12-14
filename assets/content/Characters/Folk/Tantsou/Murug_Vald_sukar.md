---
shortcode: murugvldskr
name: {full: Murug Vald-sukár}
type: being
subType: npc
description: "Elder of the house of the binding of iron and Warden of the Watch of Tanv-durákh Hold, a Wohou who commands the stronghold's people at the gate on the western pass and keeps the watch on the passes beyond it."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [warrior, woodsman]
  occupation: Warden of the Watch and Wohou captain of the gate
  lore: []
  culture: khazariclt
  homes: [tanvdurakh]
  affiliations:
    tanvdurakhhld: {rank: 3, office: [Elder of a House, Warden of the Watch]}
    tantsouempr: {rank: 5}
  socialTies: {being-khiridkhrdvrn: friend, being-bimigrbdrnt: friend}
  gender: female
  species: flkkhazar
  born: "382.020"
  died: null
  height: 5' 0"
  weight: 136 lbs
  frame: heavy
  appearance:
    skin_color: pale
    complexion: [leathery, scarred]
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - a dark weal of old rope-burn about the neck
      - a band of red paint on each forearm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 58}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 60}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 80}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 74}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 40}}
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
      weight: {base: 136, calc: "136"}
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

Murug Vald-sukár (_MOO-roog vahld-soo-KAHR_) is a Khazár woman of 5'0" and heavy build, with pale, leathery skin, a dark weal of old rope-burn about the neck and a band of red paint on each forearm. She has no eyes and no nose, and her face is smooth between the fan ears. The three slits on each side of her neck are edged with short whiskers, and she carries her head low to shelter them. She knows a visitor at the gate by smell before the footfall reaches her, and she reads the ground under the garrison's boots as she reads the pass. She wears the garrison's dark-red scarf over a mail shirt cut for a Khazár's frame, and a Wohou officer's sword hangs at her hip with its sheath bound in cord.

# Dossier {#dossier}

**Warden of the Watch of [[affiliation-tanvdurakhhld|Tanv-durákh Hold]] and Wohou captain of the gate on the western pass. Wants the pass held, the garrison kept to strength and the stronghold's turns made worth their cost.**

Murug is an elder of the house of [Vald-sukár]{.name data-type="affiliation/lineage"}, the binding of iron, and sits for it at the council of Tanv-durákh Hold. As Warden of the Watch she keeps the watch on the approaches and the passes. The empire carries her as [[lore-wohou|Wohou]], and when the stronghold's people serve their turn at the gate on the western pass they serve under her, with the garrison's human soldiers beside them.

## Background

Murug has commanded the gate for eleven turns, and the garrison's sergeants have learned to wait for the second sentence of an order, because the first is the one she gives to be overheard. She came to the gate young and has watched the oasis-holders raise their tolls a little with every captain the court has sent.

She holds the wall's western end against smugglers and fugitives, and she holds that a sorcerer who gets through is a loss the empire will feel for generations. She has turned back sorcerers and smugglers at the gate.

## Psyche

### Personality

Murug is quiet, watchful and fair, and she gives an order once.

### Motivation

She wants the gate manned by people who know the pass and the garrison kept to strength.

### Strengths

She knows the passes beyond the gate by season and by smuggler, and the garrison's sergeants follow her to the last.

### Weaknesses

She keeps her own counsel, and the council learns of her decisions after they are made.

## Social

### Companions

- The garrison's sergeants and the scouts of her house.
- [[being-khiridkhrdvrn|Khirid Khard-vurán]]: a friend, the Warden of the Watch of Garn-guráz Hold.
- [[being-bimigrbdrnt|Bimig Rabad-runát]]: a friend, the Speaker at the Gate of her hold.

### Patrons

None.

### Enemies

- The [[lore-wanduo|Wandwo]] posted at the garrison, who watch her as closely as they watch the pass. In the stronghold, she has no open enemy.

### Affiliations

- **[[affiliation-tanvdurakhhld|Tanv-durákh Hold]]**: Murug is an elder of the council and its Warden of the Watch.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Murug as [[lore-wohou|Wohou]].

## Plot Hooks

1. **The man at the gate.** A man in the dress of a caravan hand has asked the gate for shelter and given a name no caravan list carries. Murug wants to know who he is before the garrison's Wandwo question him.
2. **The thin turn.** The turn due at the gate is short of its numbers. Murug wants a party to carry word to the council that the gate cannot be held at that strength.
3. **The tolls.** An oasis-holder's riders have been seen testing the garrison's watch at night. Murug wants to know who paid them.

:::secret
Murug let two sorcerers through the gate and has told no one. She holds that the compounds the Wandwo keep are a worse thing than the wall is meant to guard against, and she is certain that one of the Wandwo posted at the garrison suspects.
:::
