---
shortcode: zamdangnvhmk
name: {full: Zamdan Ganv-humák}
type: being
subType: npc
description: "Elder of the house of the note of the delving and Master of Works of Tanv-durákh Hold, who keeps the terraces, the stronghold's works and the Khazari stone of the gate on the western pass, and wants the gate rebuilt before the thaw."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [artisan, scholar]
  occupation: Master of Works
  lore: []
  culture: khazariclt
  homes: [tanvdurakh]
  affiliations:
    tanvdurakhhld: {rank: 3, office: [Elder of a House, Master of Works]}
    tantsouempr: {rank: 4}
  socialTies: {being-bimigrbdrnt: rival, being-murugvldskr: friend}
  gender: male
  species: flkkhazar
  born: "268.301"
  died: null
  height: 5' 4"
  weight: 162 lbs
  frame: heavy
  appearance:
    skin_color: pale
    complexion: [leathery, rough]
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - the fourth digit of the left hand gone to a falling block
      - a carved bone band on each upper arm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 38}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 84}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 58}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 72}}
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
      weight: {base: 162, calc: "162"}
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

Zamdan Ganv-humák (_ZAHM-dahn gahnv-hoo-MAHK_) is a Khazár man of 5'4" and heavy build, with pale, thick, leathery skin and a carved bone band on each upper arm. He has no eyes and no nose, and he turns his fan ears toward a wall as he works it. The slits on each side of his neck carry the dust of the stone he cuts, and the whiskers at their edges are stiff with it. He has lost the fourth digit of his left hand to a falling block. He wears a leather apron over a work coat and carries a hammer whose head is worn to a rounded wedge.

# Dossier {#dossier}

**Master of Works of [[affiliation-tanvdurakhhld|Tanv-durákh Hold]]. Wants the gate on the western pass sound before the thaw, and the villages' channels mended before they are asked for.**

Zamdan is an elder of the house of [Ganv-humák]{.name data-type="affiliation/lineage"}, the note of the delving, and sits for it at the council of Tanv-durákh Hold. As Master of Works he keeps the terraces' water-works, the stronghold's own works and the Khazari stone of the gate on the western pass. The empire carries him as [[lore-tanchei|Tanchei]], a master of engineering. When the garrison asks the stronghold to mend the gate, it asks him.

## Background

Zamdan cut the stair into the gate's tower in his second century and has mended it since. He knows which courses are Khazári stone and which are imperial patching, and he can tell by the ring of a hammer which is which.

He is the council's plainest voice on the gate. He holds that the stronghold's people have kept the western gate too long on too few turns, and that the stone will tell the council so before the garrison does.

## Psyche

### Personality

Zamdan is blunt, practical and fond of a short argument won by pointing at the wall.

### Motivation

He wants the gate on the western pass sound and the stronghold's turns there made long enough to keep it sound.

### Strengths

He reads stone and weather as a sailor reads wind, and the garrison's Wohou captains send for him before they send for anyone.

### Weaknesses

He underrates a threat that cannot be struck with a hammer.

## Social

### Companions

- The masons of his house and the Wohou captains of the gate, who trust his word on its condition.
- [[being-murugvldskr|Murug Vald-sukár]]: a friend, the Warden of the Watch of Tanv-durákh Hold.

### Patrons

None.

### Enemies

- None he would name.
- [[being-bimigrbdrnt|Bimig Rabad-runát]]: a rival on the council, who thinks he spends the stronghold's iron faster than the tally allows.

### Affiliations

- **[[affiliation-tanvdurakhhld|Tanv-durákh Hold]]**: Zamdan is an elder of the council and its Master of Works.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Zamdan as [[lore-tanchei|Tanchei]].

## Plot Hooks

1. **The cracked course.** A course of the gate's tower has cracked in the night, with no frost to cause it. Zamdan wants a party to watch the tower from below the next night.
2. **The imperial patching.** A garrison captain has had the gate patched with imperial brick over Khazári stone. Zamdan wants the brick out before the thaw and cannot say so to the captain without being heard as a refusal to cooperate.
3. **Iron for the gate.** The new bars for the gate need iron from the basins, and the road is not safe. Zamdan wants a party to bring it up.

:::secret
Zamdan has found a cut in the gate's lowest course, set before the tower was raised, that carries the same sigil the wall's northern stretch bears. He has told no one, because the gate was not supposed to have a sigil, and a council that learns of one will want to know who set it.
:::
