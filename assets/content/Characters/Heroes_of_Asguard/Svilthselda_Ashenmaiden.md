---
shortcode: svlthsldashnmdn
name: {full: Svilthselda Ashenmaiden, given: Svilthselda, en: [Ashenmaiden]}
type: being
subType: character
description: "A priest and warrior of Svartbrandur who leads a band into a volcano for the Ember of Eternity."
tags: [paragon, heroes-of-asguard, clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric, warrior]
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
  frame: light
  appearance:
    eye_color: grey
    hair_color: black
    skin_color: pale
    complexion: [weathered]
    hair_style: braided
    nose: narrow
    mouth: thin
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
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

Svilthselda stands 5'6" with a lean, sinewy frame, weighing about 140 pounds. Her pale skin is marked with fine ash-gray patterns—remnants of the fire from which she was pulled as an infant—giving her an otherworldly appearance. Her black hair is bound in a single intricate plait that reaches her waist. Her gray eyes are calm and distant, as though focused on something beyond the visible world. Her features are sharp and delicate, with high cheekbones, a narrow nose, thin lips, and dark brows that contrast strikingly with her pallid complexion. Her movements carry an unnatural stillness, as if the flames that forged her burned away all unnecessary motion. She wears layered robes of deep charcoal and rust, with a cuirass of blackened kurbul beneath, and carries a slender sword at her hip. An ember-shaped amulet of red gold hangs at her throat.

# Dossier {#dossier}

Svilthselda was found as a child amid the ashes of a great fire that had consumed her village. The only survivor, she was taken in by followers of [[affiliation-svartbrandur|Svartbrandur]] who saw her survival as a sign of divine favor. Raised in the harsh, fiery environment of Svartbrandur's worshippers, Svilthselda grew into a fierce and determined warrior, her skin forever marked by the ash from which she had emerged. She became known for her ability to move through fire unscathed, and for her calm, almost detached demeanor in the face of the most terrifying dangers.

Svilthselda's most famous saga tells of the time she led a band of warriors into the depths of a volcano to retrieve the [Ember of Eternity]{.name data-type="miscgear"}, a powerful relic of [[lore-svartbrandurdty|Svartbrandur]]. The volcano was said to be guarded by a massive fire serpent, a creature born of Svartbrandur's own flames. Many had attempted the journey before, but none had returned. Undeterred, Svilthselda led her warriors through rivers of lava and walls of flame, her presence calming their fears. When they finally confronted the fire serpent, Svilthselda alone stepped forward to face it. Calling upon Svartbrandur's power, she absorbed the serpent's flames into her own body, leaving the creature weakened and allowing her warriors to strike it down. With the Ember of Eternity in hand, Svilthselda returned home, her skin glowing with the power of the flames she had conquered.

## Where the Songs Leave It {#now}

The Ember of Eternity is said to be carried in a lidded iron cup by her successors, and followers of Svartbrandur say it has never gone cold. Her kin tend a hearth where no wood is burned, and visitors are told the hearth's fire arrived on its own.

## Psyche

### Personality

Svilthselda is eerily calm, her voice rarely rising above a measured tone even in the heat of battle. She views fire not as destruction but as purification, and this philosophical conviction gives her a serenity that others find unsettling. She is deeply spiritual and spends hours in meditation before the sacred flames. She rarely smiles but is not unkind—she simply views the world through a lens of inevitable transformation, where all things must burn to be renewed.

### Motivation

Svilthselda seeks to understand the deeper mysteries of Svartbrandur's flame—not as a weapon of destruction, but as a force of renewal. She believes her survival as a child was not mere luck but a calling, and she strives to become a vessel through which Svartbrandur's purifying fire can cleanse the world of corruption. She is troubled by visions of a great conflagration that she cannot determine is prophecy or warning.

### Strengths

Svilthselda's ability to absorb and redirect fire is extraordinary, making her nearly immune to flame-based attacks. Her calm leadership under pressure inspires confidence in those who follow her, and her spiritual authority among Svartbrandur's faithful is second only to the high priests. She is a skilled combatant who fights with deliberate precision rather than wild ferocity, making her more dangerous than warriors who rely on rage alone.

## Social

## Companions

### Patrons

[The Ember Sisterhood]{.name data-type="affiliation"}—A secretive order of Svartbrandur's priestesses who recognized Svilthselda's gifts and trained her in the deeper mysteries of fire magic. They provide her with sacred knowledge and ritual support.

**The Hofgudi of [[place-braldfjall|Braldfjall]]**—The ranking priest at Svartbrandur's primary temple, who views Svilthselda as a potential successor and protects her from political enemies within the faith.

### Enemies

[[being-vrthrvflmhrt|Vrithorv Flameheart]]—A fellow devotee of Svartbrandur whose reckless interpretation of the god's will Svilthselda considers heretical. Their rivalry threatens to split the faithful.

[The Verdant Order]{.name data-type="affiliation"}—A druidic circle that views all fire worship as an existential threat to the natural world. They have attempted to assassinate Svilthselda twice, seeing her growing power as particularly dangerous.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the ranking priest at [[place-braldfjall|Braldfjall]] is Hofgudi [[being-brildmyl|Brildmil]].

The Ember's Burden
: Since absorbing the fire serpent's flames, Svilthselda has felt a growing heat within her that she cannot control. The Ember Sisterhood believes she is becoming a living vessel of Svartbrandur's power, but the transformation may consume her entirely if she cannot master it.

The Ash Prophet
: A mysterious figure has appeared in the northern settlements, preaching that Svilthselda is the harbinger of the end times. Whether this prophet is an ally or enemy remains unclear, but their words are causing panic.

Schism of Flame
: The tension between Svilthselda's contemplative approach and Vrithorv's aggressive one has reached a breaking point. Both factions of Svartbrandur's faithful are arming for conflict, and someone must mediate before the faith tears itself apart.
