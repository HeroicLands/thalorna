---
shortcode: bimigrbdrnt
name: {full: Bimig Rabad-runát}
type: being
subType: npc
description: "Elder of the house of the reckoning of the vein and Speaker at the Gate of Tanv-durákh Hold, who gives the stronghold's answer to the terrace villages and the caravan masters of the western pass and keeps its tally of what the gate costs."
tags: []
data:
  icon: icon-person
  templatePriority: null
  archetypes: [trader, courtier]
  occupation: Speaker at the Gate
  lore: []
  culture: khazariclt
  homes: [tanvdurakh]
  affiliations:
    tanvdurakhhld: {rank: 3, office: [Elder of a House, Speaker at the Gate]}
    tantsouempr: {rank: 3}
  socialTies: {being-zamdangnvhmk: rival, being-murugvldskr: friend}
  gender: female
  species: flkkhazar
  born: "304.198"
  died: null
  height: 5' 0"
  weight: 122 lbs
  frame: medium
  appearance:
    skin_color: pale
    complexion: [weathered, clear]
    ears: fan
    nose: none
    mouth: slit
    gill_slits: 3
    extra_features:
      - digits callused flat by wire and knots
      - a tally-cord of knotted copper wire wound about the right forearm
  packFolder: ankaristantsou
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 66}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 14}}
    - {model: skill-khazarlng, system: {masteryLevelBase: 84}}
    - {model: skill-tantsoulng, system: {masteryLevelBase: 76}}
    - {model: skill-drthrkscrpt, system: {masteryLevelBase: 70}}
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
      weight: {base: 122, calc: "122"}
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

Bimig Rabad-runát (_BEE-meeg rah-bahd-roo-NAHT_) is a Khazár woman of 5'0" and medium build, with clear pale skin, fan ears, a slit for a mouth and three slits on each side of her neck. Her digits are callused flat by wire and knots. A tally-cord of knotted copper wire is wound about her right forearm, and she runs her digits along it when she is counting. She dresses as a prosperous artisan of the basins, in dark wool with a plain belt, and carries no weapon.

# Dossier {#dossier}

**Speaker at the Gate of [[affiliation-tanvdurakhhld|Tanv-durákh Hold]]. Wants the caravans that pass the gate to pay what the gate costs, and the stronghold's answer to the pass given without anger.**

Bimig is an elder of the house of [Rabad-runát]{.name data-type="affiliation/lineage"}, the reckoning of the vein, and sits for it at the council of Tanv-durákh Hold. The council sends her to the gate as its Speaker, to hear the heads of the terrace villages, the caravan masters who climb up from the western pass and the officers of the garrison, and to give each the stronghold's answer. The empire carries her as [[lore-tsaihuo|Tsaihwo]]. Her house keeps the reckoning of the stronghold's ore and the tally of its stores.

## Background

Bimig kept her house's ledgers for a century before the council sent her to the gate. She knows what the stronghold's iron fetches in the basins, what the villages owe it and what the caravans pay the oasis-holders beyond the pass, and she has never been caught in a sum.

The gate on the western pass is the one the stronghold's people keep, and she has followed the oasis-holders' tolls as they rose with every thin season of the garrison. She holds that the tolls are a measure of how thin the frontier is, and she has begun sending her tally to the council in place of her opinion.

## Psyche

### Personality

Bimig is courteous, dry and exact, and she makes her point with a figure.

### Motivation

She wants the pass held at a cost the stronghold can bear, and the caravan masters who deal honestly at the gate remembered.

### Strengths

She knows every caravan master who has climbed to the gate in sixty years, what each carries and what each owes.

### Weaknesses

She reduces everything to a tally, and she misses the reason behind a man who will not be counted.

## Social

### Companions

- The ledger-keepers of her house.
- [[being-murugvldskr|Murug Vald-sukár]]: a friend, the Warden of the Watch of Tanv-durákh Hold.

### Patrons

None.

### Enemies

- The oasis-holders of [[place-idwkrrgn|Idvaqor]], whose tolls she has tallied against the gate.
- [[being-zamdangnvhmk|Zamdan Ganv-humák]]: a rival on the council, who thinks she gives the villages too much.

### Affiliations

- **[[affiliation-tanvdurakhhld|Tanv-durákh Hold]]**: Bimig is an elder of the council and its Speaker at the Gate.
- **[[affiliation-tantsouempr|The Empire of Tantsou]]**: the empire's rolls carry Bimig as [[lore-tsaihuo|Tsaihwo]].

## Plot Hooks

1. **The tally that does not close.** The silk that passes the gate is fewer bolts than the caravans declare. Bimig wants a party that can ride with a caravan to learn where the difference is lost.
2. **The master who stopped coming.** A caravan master who has climbed to the gate every spring for fifty years has not come. Bimig wants someone to learn at the oases what became of him.
3. **The toll.** An oasis-holder has offered the stronghold a share of the tolls in return for the garrison keeping the pass open at night. Bimig wants an honest broker to carry the stronghold's answer.

:::secret
Bimig has not refused the oasis-holder's offer. She has let the offer stand for a season, because the share would pay for the second turn the stronghold's people need to send north, and she has not told the council that she is counting on it.
:::
