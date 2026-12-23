---
shortcode: knlthnlwgvr
name: {full: Knalthann Lawgiver, given: Knalthann, en: [Lawgiver]}
type: being
subType: character
description: "A judge and lawman who hears the trial of a hersvald accused of treason at Logthul."
tags: [paragon, heroes-of-asguard, administration]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric, scholar, courtier]
  occupation: Judge and Lawman
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: male
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 8"
  weight: 155 lbs
  frame: light
  appearance:
    eye_color: blue
    hair_color: grey
    skin_color: light
    complexion: [smooth]
    face_shape: long
    brow: arched
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 14}}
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

Knalthann stands 5'8" with a slight, scholarly frame, weighing about 155 pounds. His light skin is pale from long hours spent indoors reviewing testimony and drafting legal codes. His gray hair is thin and combed back from a high forehead, and his blue eyes are sharp and probing—the kind of gaze that makes liars instinctively look away. His features are narrow and precise, with a long face, a thin blade of a nose, pursed lips, and deeply arched brows that give him a permanently skeptical expression. He leans on a tall staff inscribed with [[lore-eidgardty|Eidgar]]'s runes, which is both walking stick and symbol of his legal authority. Knalthann dresses in simple robes of dark blue and gray, unadorned except for a silver brooch denoting his rank as Lawspeaker. His hands are ink-stained, and he carries a leather case of documents wherever he goes.

# Dossier {#dossier}

Knalthann was born into a family of judges and lawmen known for strict fairness. He understood the law from a young age and would not bend the truth for anyone. Knalthann traveled the lands, settling disputes and bringing justice to those who had been wronged. He was impartial and hard to deceive, and common folk and nobility alike trusted his judgments. Knalthann carried with him a staff inscribed with Eidgar's runes, which he used to administer justice and maintain order.

The saga of Knalthann Lawgiver turns on a great trial in the town of [[place-logthul|Logthul]]. A powerful hersvald was accused of treason against the king (the songs call him king, though the histories of the north know hall-lords and no kings in that age), but the evidence was scarce, and the witnesses were divided. Knalthann arrived and spent days listening to testimonies, examining evidence, and meditating on the principles of [[affiliation-eidgar|Eidgar]]. On the day of the verdict, Knalthann revealed that he had discovered a hidden piece of evidence—an incriminating rune hidden within the accused's personal items. The find reversed the course of the trial, and the hersvald was convicted. The verdict earned Knalthann the title of Lawgiver, and his staff became a symbol of justice throughout the land.

## Where the Songs Leave It {#now}

The keepers of the Court of Justice at [[place-logthul|Logthul]] show a staff they call his, and every new lawspeaker touches it at their first sitting. Other courts have asked to borrow it, and the keepers answer that the staff stays where the law began.

## Psyche

### Personality

Knalthann is methodical and patient, and a room falls silent when he speaks. He listens far more than he talks, and when he does speak, he chooses his words exactly. He remembers the details of trials he presided over decades ago. Stern as he is in court, Knalthann has a dry sense of humor and enjoys riddles and word games. He is deeply troubled by cases where the law produces unjust outcomes and lies awake over them.

### Motivation

Knalthann seeks to codify the scattered oral laws of the northern peoples into a written legal tradition that will outlast any individual ruler. He believes that without written law, justice is merely the whim of whoever holds power. His deeper fear is that the law itself can become a tool of oppression if administered without wisdom, and he strives to build safeguards against such corruption into every code he drafts.

### Strengths

Knalthann knows the legal traditions of dozens of clans and settlements. His runic staff can compel truth from witnesses, though he uses this power sparingly and only in the most serious cases. His reputation for absolute impartiality means that even bitter enemies will accept his judgments, making him one of the few people who can mediate between warring clans.

## Social

## Companions

### Patrons

[[being-vrldrvonhnd|Vraldorv One-Hand]]—His closest ally and the martial arm of their shared mission to bring lasting justice to the north.

[The Ting of Nordheim]{.name data-type="affiliation/governmental"}—The great assembly of northern leaders in [[place-nordheim|Nordheim]] appoints Knalthann as Lawspeaker, the highest legal authority recognized across clan boundaries.

### Enemies

**Hersvald [Snulthvir the Acquitted]{.name data-type="being/npc"}**—A powerful lord whom Knalthann suspects of treason but could not convict due to insufficient evidence. Snulthvir now uses his influence to undermine Knalthann's authority.

[The Rune Forgers]{.name data-type="affiliation/criminal"}—A criminal network that creates false runic evidence to manipulate trials. Knalthann has been dismantling their operation, and they have responded with threats against his family.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, his trial is the case the [[affiliation-crtfjstctlgt|Court of Justice at Logthul]] cites first, and its law-reciter [[being-vlgthrnlwrctr|Vilgthrun Lawreciter]] tells suitors which parts of it bear on their matters.

The Impossible Case
: Two clans each claim the same tract of land, and both have seemingly legitimate runic deeds. The losing side will almost certainly declare war. Knalthann must determine which deed is genuine before violence erupts.

The Lawspeaker's Kidnapping
: Knalthann has been abducted by the Rune Forgers, who plan to force him to authenticate their false evidence. The party must rescue him before the criminals can compel his cooperation.

Justice Undone
: A man Knalthann convicted years ago has escaped imprisonment and is murdering the witnesses who testified against him. Yet new evidence suggests the man may have been innocent all along.
