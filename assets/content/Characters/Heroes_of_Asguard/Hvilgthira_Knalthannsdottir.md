---
shortcode: hvlgthyrknlthnsdtr
name: {full: Hvilgthira Knalthannsdottir, given: Hvilgthira, nord: {full: knalthannsdottir}}
type: being
subType: character
description: "A shieldmaiden and rune-student of Odvar who breaks the warlock Svulthorv's hold on a village."
tags: [paragon, heroes-of-asguard, soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior, scholar]
  occupation: Shieldmaiden
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: female
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 7"
  weight: 160 lbs
  frame: medium
  appearance:
    eye_color: blue
    hair_color: dark_blonde
    skin_color: fair
    complexion: [weathered]
    hair_style: braided
    nose: straight
    mouth: wide
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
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

Hvilgthira stands 5'7" with an athletic, well-muscled frame, weighing about 160 pounds. Her fair skin is weathered from years of campaigning, and her dark blonde hair is arranged in tight warrior's braids close to her scalp. Her blue eyes are cool and assessing, revealing nothing she does not wish to show. Her features are strong and symmetrical, with high cheekbones, a straight nose, a firm jaw, and a wide mouth that rarely smiles. Battle scars mark her forearms and the backs of her hands, earned in countless engagements. She wears well-maintained mail over a quilted tunic and carries a shield covered in intricate runic engravings that seem to shift and glow in certain lights. A longsword hangs at her hip, and a carved bone pendant of [[lore-odvardty|Odvar]]'s ravens rests against her collarbone.

# Dossier {#dossier}

Hvilgthira Knalthannsdottir was the daughter of a mighty warrior, raised in the traditions of battle and the wisdom of the runes. From a young age, she was taught to balance the blade with the mind, learning the art of combat alongside the deeper mysteries of [[affiliation-odvar|Odvar]]'s teachings. Known for her fierce spirit and sharp intellect, Hvilgthira became a shieldmaiden feared by her enemies and respected by her allies. She carries a shield inscribed with powerful runes, which she believes to be a gift from Odvar himself, guiding her through the chaos of battle.

The saga of Hvilgthira Knalthannsdottir tells of her confrontation with the dread warlock [Svulthorv]{.name data-type="being/npc"}, who had enslaved a village with dark magic. The warlock's power was said to be unassailable, his knowledge of the dark arts unmatched. Hvilgthira, however, knew that brute strength alone would not defeat such an opponent. She spent seven days and nights in meditation, seeking Odvar's guidance, until she received a vision of the runes that could shatter Svulthorv's spell. Armed with this knowledge, Hvilgthira faced the warlock, using her shield to deflect his sorcery and her runes to break his hold over the village. She freed the villagers and banished Svulthorv to the shadowy depths.

## Where the Songs Leave It {#now}

A shield bearing her rune hangs in a hall whose keepers will not say how it came there, and a guest who lifts it is made to learn the banishing song before he leaves. Villages near the warlock's old ground teach the song to their children, since Svulthorv was banished, not killed.

## Psyche

### Personality

Hvilgthira is disciplined and composed, and she speaks with the calm of someone who has faced death and walked away unchanged. She is intensely private about her inner life, deflecting personal questions with practiced ease. In battle she becomes a different creature entirely—focused, relentless, and utterly without mercy. Off the battlefield, she shows unexpected tenderness toward children and animals, and she has a habit of humming old sagas while cleaning her weapons.

### Motivation

Hvilgthira seeks to prove that wisdom and martial prowess belong together. She means to surpass her father, [[being-knlthngry|Knalthann the Gray]], in the one field he never mastered: the runes. She hunts the remnants of Svulthorv's dark influence, suspecting the warlock was merely a servant of a greater evil.

### Strengths

Hvilgthira's runic shield turns sorcery as well as blades, and her martial skill joined to her knowledge of the runes makes her a dangerous opponent for any sorcerer. She is an expert tracker and can survive in the wilderness for weeks on end. Her reputation as the woman who broke Svulthorv's spell earns her respect and hospitality in villages throughout the north.

## Social

## Companions

### Patrons

[[being-knlthngry|Knalthann the Gray]]—Her father, now retired from active combat but still influential among the northern clans. He provides counsel and connections, though their relationship is complicated by his disappointment that she chose the path of the runes over pure warriorship.

[The Shrine of Odvar at Odfell]{.name data-type="place/structure"}—The high priestess of this sacred site has taken a personal interest in Hvilgthira's runic abilities and provides her with access to ancient texts and ritual spaces.

### Enemies

**Remnants of [Svulthorv's Coven]{.name data-type="affiliation"}**—The warlock's apprentices and allies have sworn vengeance against Hvilgthira for their master's defeat. They operate in secret, placing curses and sending assassins.

**Hersvald [Gnurthmil Gnirthvirsen]{.name data-type="being/npc"}**—A powerful northern lord who believes women should not bear arms or practice the runes. He has publicly declared Hvilgthira an abomination and has forbidden her from entering his lands.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}.

The Warlock's Return
: Strange signs suggest that Svulthorv's banishment may not have been permanent. Villagers near the site of his defeat report hearing whispers in the dark and seeing shadows that move against the wind. Hvilgthira needs allies to investigate before the warlock can rebuild his power.

The Shield's Secret
: The runes on Hvilgthira's shield have begun to glow with an unfamiliar light, and new symbols are appearing that she cannot read. An ancient text suggests the shield may be one of several artifacts that, when united, could open a gate to Odvar's hall.

Blood Feud
: Hersvald Gnurthmil has kidnapped a young girl who showed talent for the runes, intending to "correct" her. Hvilgthira must rescue the girl from lands the hersvald has forbidden her to enter, without handing a powerful lord the grounds for a feud.
