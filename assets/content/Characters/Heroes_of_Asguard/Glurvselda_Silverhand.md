---
shortcode: glrvsldslvrhnd
name: {full: Glurvselda Silverhand, given: Glurvselda, en: [Silverhand]}
type: being
subType: character
description: "A merchant and diplomat who bargains with a dragon for a share of its hoard."
tags: [hero, heroes-of-asguard, tradesfolk]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [trader, courtier]
  occupation: Merchant and Diplomat
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: female
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 6"
  weight: 145 lbs
  frame: medium
  appearance:
    eye_color: hazel
    hair_color: silver
    skin_color: light
    complexion: [clear]
    hair_style: knotted
    face_shape: oval
    nose: aquiline
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 13}}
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

Glurvselda stands 5'6" with a medium, well-proportioned frame, weighing about 145 pounds. Her light skin is smooth and well-maintained, and her silver hair—prematurely colored, not from age—is her most distinctive feature, kept in a neat coil at the nape of her neck. Her hazel eyes are sharp and assessing, with the practiced warmth of someone who knows exactly what her smile is worth. Her features are attractive and shrewd, with an oval face, an aquiline nose, a pointed chin, and lips that purse thoughtfully when she is calculating. Her hands are adorned with rings of silver and trade-metal, each one a memento of a deal successfully closed. Glurvselda dresses in practical but expensive clothing—fine wool, good leather, discreet jewelry—projecting wealth without ostentation. She carries a ledger in a leather case and a weighted purse at her belt, and her boots are always immaculate despite constant travel.

# Dossier {#dossier}

Glurvselda was born into a family of merchants, raised amid the wealth and luxury of the trade routes. From a young age, she displayed an uncanny ability to turn even the smallest amount of silver into a fortune, earning her the nickname Silverhand. Glurvselda was as skilled in diplomacy as in commerce, using her charm and wit to negotiate deals that brought prosperity to her family and her people. She saw herself as an instrument of [[lore-solrundty|Solrún]], the goddess of love, beauty, and wealth, and dedicated her life to spreading the blessings of prosperity wherever she went.

The saga of Glurvselda Silverhand tells of her journey to a distant land where a great treasure was guarded by a dragon that had hoarded wealth for centuries. Glurvselda did not draw a sword; instead, she approached the dragon with an offer—a portion of her silver in exchange for a share of the treasure. Using her silver tongue, she convinced the dragon that by sharing its wealth, it could gain something even more valuable: respect and a lasting legacy. The dragon agreed, and Glurvselda used the shared treasure to rebuild towns, establish trade routes, and bring prosperity to the people.

## Where the Songs Leave It {#now}

Traders in the western markets pay a quarter-measure of silver into a common purse before the first sale of the season, in memory of her bargain with the dragon, and the purse funds road repair. Whether the hoard behind the bargain was ever real is a market-day argument.

## Psyche

### Personality

Glurvselda is shrewd and charismatic. She judges the worth of people, places and ideas as readily as the worth of goods, and she makes the most of each. She is generous with her wealth, but she gives where the gift will come back to her in goods or goodwill. She has a competitive streak and takes delight in outsmarting opponents in negotiation. Despite her wealth, she maintains simple personal habits and is happiest when closing a deal rather than spending its profits.

### Motivation

Glurvselda believes that prosperity is the foundation of peace and that trade connects people in ways that treaties and marriages cannot. She seeks to build a trade network that spans the known world, believing that mutual economic dependence will make war unprofitable and therefore unlikely. She also searches for the [Golden Market]{.name data-type="place/site"}, a bazaar said to appear once every century where anything can be bought or sold.

### Strengths

Glurvselda is one of the wealthiest individuals in the northern lands, and her trade network spans dozens of settlements. Her negotiation skills are famous—she convinced a dragon to share its hoard. She has an encyclopedic knowledge of goods, currencies, and trade routes, and can assess the value of any object at a glance. Her wealth gives her influence that rivals many jarls, and her merchant contacts provide intelligence that military scouts cannot match.

## Social

## Companions

### Patrons

[The Merchant Guild of the Northern Coast]{.name data-type="affiliation/guild"}—The most powerful trade organization in the north, which Glurvselda controls in practice through her investments, her alliances and the favors owed to her.

[The Dragon of the Northern Mountains]{.name data-type="being/creature"}—The dragon she negotiated with has become an unlikely ally, providing protection for her most valuable caravans in exchange for a share of the profits.

### Enemies

[The Pirate Lords of the Eastern Seas]{.name data-type="affiliation/criminal"}—Maritime raiders who target Glurvselda's trade ships and view her growing trade network as a threat to their control of the sea lanes.

**Jarl [Kralmil the Miser]{.name data-type="being/npc"}**—A lord who has built his power on controlling trade through his territory and views the routes Glurvselda has opened around his lands as a threat to the tolls his wealth rests on.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}.

The Golden Market
: Glurvselda has finally found evidence of the mythical Golden Market's next appearance. She needs an escort to reach its location, which lies in dangerous territory.

The Dragon's Demand
: Glurvselda's dragon ally has changed its terms, demanding something she cannot easily provide. Renegotiation is necessary, but the dragon's patience has limits.

The Trade War
: The Pirate Lords have blockaded a critical trade route, and Glurvselda must find a way to break the blockade—through force, negotiation, or cunning—before her trade network collapses.
