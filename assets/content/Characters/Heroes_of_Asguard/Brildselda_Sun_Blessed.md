---
shortcode: brldsldsnsblsng
name: {full: Brildselda Sun-Blessed, given: Brildselda, en: [Sun-Blessed]}
type: being
subType: character
description: "A priest of Frodvin born under a solar eclipse, who climbs Frodfjall to heal a land blighted by war."
tags: [paragon, heroes-of-asguard, clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric]
  occupation: Priest
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: female
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 6"
  weight: 140 lbs
  frame: medium
  appearance:
    eye_color: green
    hair_color: red
    skin_color: fair
    complexion: [freckled]
    hair_texture: wavy
    hair_style: long
    face_shape: round
    brow: arched
    mouth: full
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 16}}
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

Brildselda stands 5'6" with a medium, graceful frame, weighing about 140 pounds. Her fair skin has a warm, radiant quality, as though lit faintly from within, and her red hair falls in loose waves past her shoulders, catching the light like copper. Her green eyes are gentle and perceptive, the kind that notice suffering before it is spoken. Her features are soft and pleasant, with a round face, a scattering of freckles across a small nose, full lips quick to offer comfort, and delicate brows that arch expressively. Her hands bear the gentle calluses of an herbalist, stained faintly green from years of working with plants and poultices. Brildselda dresses in layered robes of warm gold and cream, with a healer's satchel at her hip stuffed with dried herbs, bandages, and small clay vials. A crystal phial of sacred water from [[place-frodfjall|Frodfjall]] hangs from a cord at her neck, catching the light with an inner radiance.

# Dossier {#dossier}

Brildselda was born during a solar eclipse, a sign of both great power and great responsibility. Her mother, a priestess of [[affiliation-frodvin|Frodvin]], believed that Brildselda was chosen by the god [[lore-frodvindty|]] to be a healer and bringer of light. As a child, Brildselda was taught the ways of healing, learning to use herbs, chants, and rituals to cure the sick and soothe the wounded. Her touch was said to bring warmth and life, and as she grew, she became known as the Sun-Blessed. Brildselda dedicated her life to serving Frodvin by healing both people and the land.

The saga of Brildselda Sun-Blessed tells of her quest to heal a land blighted by war. After a long and bloody conflict, the once fertile fields had turned to ash and the rivers ran dry. Brildselda embarked on a perilous journey to the sacred mountain of Frodfjall, where the waters of life were said to flow from the earth itself. Upon reaching the summit, she discovered the sacred waters guarded by a powerful spirit of the mountain. The spirit tested her resolve, and Brildselda, with humility and wisdom, offered her own life in exchange for the renewal of the land. Moved by her selflessness, the spirit allowed Brildselda to take the waters without harm. She returned to restore the land, and the fields bloomed once more.

## Where the Songs Leave It {#now}

Pilgrims climb [[place-frodfjall|Frodfjall]] each spring to draw water at the summit springs, and the healers of Frodvin keep a clay bowl they call hers. They cannot agree whether she died on the mountain or came down it, and no family claims her line.

## Psyche

### Personality

Brildselda radiates a quiet warmth that puts even the most troubled souls at ease. She is compassionate without being naive, and her years of tending to the wounded and dying have given her a realistic understanding of suffering. She feels the pain of others keenly, and she has learned to hold it at a distance so that it does not swallow her. She has a gentle humor that surfaces at unexpected moments and a stubborn streak that reveals itself when someone tries to prevent her from reaching those who need healing.

### Motivation

Brildselda seeks to heal the northern lands as well as their people, and to undo what war and hatred have done to both. She believes that Frodvin's power of renewal can mend even the most devastated landscapes and shattered communities. She is particularly driven to find ways to heal those affected by dark magic and [[lore-undead|Undead]] (Helspawn) corruption, having seen too many people left beyond the reach of ordinary healing.

### Strengths

Brildselda heals with a deep knowledge of herblore and medicine and with a divine blessing that speeds natural healing. She can purify tainted water and soil, and her presence seems to encourage growth in plants and calm in animals. Her reputation as a healer grants her safe passage even through hostile territories, as most warriors fear harming a healer of her renown. She carries sacred water from Frodfjall that retains some of its restorative power.

## Social

## Companions

### Patrons

[The Temple of Frodvin at Frodfjall]{.name data-type="place/structure"}—The temple at the sacred mountain of [[place-frodfjall|Frodfjall]] considers Brildselda its most gifted healer and provides her with supplies, training, and access to its most closely guarded healing knowledge.

[The Widows' Circle]{.name data-type="affiliation"}—An informal network of women across the northern settlements who have lost family to war. They shelter and supply Brildselda during her travels in exchange for her healing services.

### Enemies

[[being-hvrnrvdthmg|Hvirnorv the Deathmage]]—The necromancer views Brildselda's healing power as a direct threat to his Helspawn legions and has specifically targeted her for destruction.

[The Blood Cult of Svartbrandur]{.name data-type="affiliation/faithtradition"}—An extremist faction within [[affiliation-svartbrandur|Svartbrandur's faith]] that believes healing the land prevents the necessary purification by fire. They consider Brildselda a heretic against the natural order.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the healers of the Temple of Frodvin at [[place-frodfjall|Frodfjall]] keep the mountain's knowledge of healing and count Brildselda the most gifted of their line.

The Plague Bearer
: A mysterious illness is spreading through the northern settlements, and Brildselda's healing powers are the only thing slowing its advance. The disease has an unnatural origin, and tracking it to its source will require venturing into dangerous territory.

The Corrupted Waters
: The sacred waters of Frodfjall have been poisoned, and the temple's healing power is fading. Brildselda must ascend the mountain again and confront whatever force has tainted the source.

The Dying War Criminal
: A notorious war criminal lies dying, and only Brildselda can save him. Healing him would infuriate his many victims; letting him die would betray her oath as a healer. The situation is further complicated by what the criminal knows about an impending attack.
