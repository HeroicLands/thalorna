---
shortcode: skrldmylstrmbrn
name: {full: Skrilmil Stormborn, given: Skrilmil, en: [Stormborn]}
type: being
subType: character
description: "A warrior and clan leader who keeps his village's faith in Thrunvald through a winter of storms."
tags: [paragon, heroes-of-asguard, administration]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior, courtier]
  occupation: Warrior and Clan Leader
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: male
  species: humanflk
  born: unknown
  died: unknown
  height: 6' 1"
  weight: 220 lbs
  frame: heavy
  appearance:
    eye_color: blue
    hair_color: dark_blonde
    skin_color: fair
    complexion: [weathered]
    hair_style: braided
    facial_hair: stubble
    nose: straight
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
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

Skrilmil stands 6'1" with a heavy, solid frame, weighing around 220 pounds. His fair skin is weathered from decades of northern campaigning, and his dark blonde hair is worn long and braided in the fashion of a northern chieftain. His eyes are blue, and a faint haze of static seems to cling to him, causing his hair to rise slightly in dry weather. His features are strong and commanding, with a broad forehead, a straight nose, a heavy jaw shadowed with stubble, and deep-set eyes framed by crow's feet. His bearing is that of a man accustomed to being obeyed. He wears a fine mail hauberk beneath a heavy fur cloak pinned with a silver thunderbolt brooch, and carries a warhammer and a round shield bearing his clan's emblem.

# Dossier {#dossier}

Skrilmil was born to a warrior clan that had long worshiped [[lore-thrunvalddty|Thrunvald]] as their protector. From a young age, he was taught the ways of battle, learning to wield a hammer and shield in honor of the thunder god. Skrilmil was known for his indomitable spirit and his ability to rally his fellow warriors even in the face of overwhelming odds. His connection to Thrunvald was evident to all who knew him; lightning seemed to follow him wherever he went, and his war cry was said to echo like thunder across the battlefield.

During a brutal winter, Skrilmil's village was beset by devastating storms that threatened to destroy everything they held dear. The people, fearing that Thrunvald had forsaken them, turned to Skrilmil for guidance. Skrilmil, believing that Thrunvald was testing their faith, led his people in a desperate journey to the sacred mountain of [[place-thrumufjall|Thrumufjall]], where it was said Thrunvald had struck the earth with [[lore-thrunhamarr|Thrúnhamarr]]. Through blizzards and freezing winds, Skrilmil led his people, never faltering in his belief that Thrunvald would protect them. At the peak of the mountain, Skrilmil called out to Thrunvald, and in response, the storms ceased, and the skies cleared.

## Where the Songs Leave It {#now}

Pilgrims of Thrunvald walk the road to [[place-thrumufjall|Thrumufjall]] each winter, and the hov that tends the seamount records every storm that breaks on their passage. The jarls who stood against him are named in toasts at the winter feast, and each hall that names them claims them as its own forebears.

## Psyche

### Personality

Skrilmil is charismatic, decisive, and unyielding in adversity. He leads by example, always the first into danger and the last to retreat. He carries himself with a quiet confidence that inspires trust, though he can be stubborn to the point of recklessness when he believes he is right. He is deeply devoted to his clan and considers their welfare his sacred responsibility. In private moments, he worries constantly about living up to the expectations placed upon him.

### Motivation

Skrilmil seeks to unite the fractious northern clans under a common purpose, believing that their constant feuding weakens them all. He draws inspiration from the ancient alliance that [[being-hnirvmylwise|Hnirmil the Wise]]'s wisdom once forged and dreams of creating something lasting. He also struggles with the burden of leadership—every decision he makes affects his people's lives, and the weight of that responsibility grows heavier with each passing year.

### Strengths

Skrilmil is a natural leader whose presence on the battlefield can turn the tide of a fight. His tactical skill in both open field and defensive warfare is widely respected. The lightning that accompanies him in battle is more than superstition—his strikes carry an electrical force that can stun and disorient opponents. His reputation as the man who walked to [[place-thrumufjall|Thrumufjall]] and brought back the sun makes him a legend among the common folk.

## Social

## Companions

### Patrons

[The Council of Elders]{.name data-type="affiliation/governmental"}—The governing body of his clan, who support Skrilmil's leadership and provide him with warriors, resources, and political backing.

[[being-hnirvmylwise|Hnirmil the Wise]]—The seer is Skrilmil's advisor, providing prophetic guidance and diplomatic counsel that complements Skrilmil's martial approach.

### Enemies

**Jarl [Vrathann Skalfidrok]{.name data-type="being/npc"}**—A rival clan leader who views Skrilmil's unification efforts as a threat to his own power. Vrathann has been building alliances with other jarls to oppose Skrilmil.

[The Winter Witch]{.name data-type="being/npc"}—A mysterious sorceress who claims the storms that beset Skrilmil's village were her doing, not Thrunvald's test. She hints at darker plans for the northern lands.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}.

The Great Moot
: Skrilmil has called a gathering of all the northern jarls to discuss unification. Political intrigue, assassination attempts, and old grudges threaten to derail the proceedings. The party must help Skrilmil through the moot and keep him alive.

The Winter Witch
: The sorceress who claims responsibility for the devastating storms has issued a challenge to Skrilmil. She offers peace in exchange for something Skrilmil cannot give—and war if he refuses.

The Lightning Mark
: Skrilmil's son has been born with a lightning-shaped birthmark, and both [The Storm Temple of Thrumufjall]{.name data-type="place/structure"} and rival clans interpret this as an omen. Some see it as a sign of divine favor; others as a curse that must be eliminated.

## Epic Recital

The [[lore-sagaskrildmyl|Saga of Skrilmil Stormborn]] gives an attributed oral telling of this hero's central ordeal. Its verse preserves the legendary account without establishing it as history.
