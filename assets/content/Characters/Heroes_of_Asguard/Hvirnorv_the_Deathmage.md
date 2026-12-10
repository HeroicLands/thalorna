---
shortcode: hvrnrvdthmg
name: {full: Hvirnorv the Deathmage, given: Hvirnorv, en: [the Deathmage]}
type: being
subType: character
description: "A necromancer in Nahild's service who leads an army of Helspawn against a temple of Eidgar."
tags: [demigod, heroes-of-asguard, unguilded, mages]
data:
  icon: icon-person
  templatePriority: null
  archetypes: [mage]
  occupation: Necromancer
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {kngdmnrdhm: {rank: 0}}
  gender: male
  species: humanflk
  born: unknown
  height: 5' 10"
  weight: 168 lbs
  frame: scant
  appearance:
    eye_color: dark_brown
    hair_color: black
    skin_color: pale
    complexion: [sallow]
    hair_style: long
    nose: hooked
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 2}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 13}}
    - {model: affiliation-nahild}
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

Hvirnorv stands 5'10" with a gaunt, wasted frame. In undeath, his pale skin has become translucent, showing the dark veins that web beneath like cracks in old parchment. His black hair hangs lank and lifeless past his shoulders, and his black eyes seem to absorb the light around them. His features are sharp and cadaverous—sunken cheeks, a thin hooked nose, bloodless lips drawn tight over teeth, and brows like slashes of charcoal. A chill emanates from his presence that no cloak can ward against, and plants wilt visibly when he passes. Hvirnorv wears robes of black and deep violet, trimmed with silver thread that traces necromantic sigils. The corrupted [Heart of Judgment]{.name data-type="miscgear"} hangs from a chain at his chest, pulsing with a sickly light. His hands, once a scholar's, are now tipped with nails grown long and dark as talons.

# Dossier {#dossier}

Hvirnorv was once a powerful and malevolent human sorcerer dedicated to [[lore-nahilddty|Nahild]], feared across the lands for his mastery of dark magic. Obsessed with the secrets of death, he practiced forbidden rituals, sacrificing countless innocents in his quest for power, and his name became a byword for terror. Above all, Hvirnorv wanted to escape mortality. His saga tells how Nahild offered him a chance to become one of her favored servants—a Nightwight, a [[being-tereb|tereb]] in the learned word—in return for his immortal soul. Hvirnorv eagerly accepted, embracing his new existence as an [[lore-undead|Undead]] (Helspawn) sorcerer with even greater powers.

The most infamous saga of Hvirnorv the Deathmage recounts his assault on a grand temple of [[affiliation-eidgar|Eidgar]]. Nahild, desiring to undermine [[lore-eidgardty|Eidgar]]'s influence, tasked Hvirnorv with retrieving the Heart of Judgment, a relic said to discern and destroy evil. Hvirnorv created an army of [[lore-haugverdir|hrúmverdir]]—mindless Helspawn soldiers—and descended upon the temple under cover of night. The priests of Eidgar fought valiantly but were no match for Hvirnorv's necromantic powers. He confronted the High Priest, bound him in chains of shadow, desecrated the Heart of Judgment, and made the High Priest into the lowest of his hrúmverdir, leaving the temple in ruins.

## Where the Songs Leave It {#now}

The temple of Eidgar he razed stands burned, and its priests keep an empty niche where the Heart of Judgment stood and post a watch on it. The relic hangs at Hvirnorv's chest. His servants cross the northern lands gathering what his rites require, and agents of Eidgar race them to each piece.

## Psyche

### Personality

Hvirnorv plans coldly and feels no remorse. He views living beings as raw materials and dead ones as tools, and he counts his own followers expendable. He is brilliant and takes pleasure in the elegance of a well-executed plan, and what he calls elegant includes acts of extreme cruelty. The one vestige of his former humanity is a fascination with beautiful objects—he collects art, jewelry, and fine craftsmanship.

### Motivation

Hvirnorv seeks complete dominion over death itself, answering to no one—not even Nahild. His service to the goddess is a means to an end; he gathers power and knowledge in order to pass beyond undeath itself and become something entirely new. He is driven by a bottomless hunger for power and the conviction that mortality was a prison he has escaped only partially.

### Strengths

Hvirnorv can raise armies of the dead, bind spirits, drain life force, and project shadow magic. As a Nightwight, he is immune to most physical attacks and conventional weapons. His intellect and centuries of accumulated knowledge make him a cold and dangerous strategist. The Heart of Judgment, though corrupted, still retains some of its original power, which Hvirnorv has bent to his own purposes.

## Social

## Companions

### Patrons

**Nahild herself**—In the saga, the goddess of the underworld considers Hvirnorv her most effective mortal agent, though she is well aware of his ambitions. She provides him with dark power and commands while keeping a watchful eye on his loyalty.

**The [[affiliation-nghtwghtcncl|Nightwight Council]]**—A cabal of Helspawn lords who serve Nahild and recognize Hvirnorv as their most powerful member. They provide him with Helspawn servants and intelligence.

### Enemies

[The Temple of Eidgar]{.name data-type="place/structure"}—The entire faith of Eidgar has sworn to destroy Hvirnorv for the desecration of their temple. Their finest warriors and most powerful blessings are dedicated to this purpose.

**The [[lore-flksenali|Senali]] of [[place-haulonna|Haulonna]]**—The Senali whose sanctuary was later devastated by [[being-hlskmylsvrtrnr|Hlusmil]] under Hvirnorv's indirect influence seek to eliminate all of Nahild's champions.

The riding judges of [[place-logthul|Logthul]]—They hold the standing the songs give [[being-vrldrvonhnd|Vraldorv One-Hand]], who swore an oath to bring the necromancer to justice, and they count Hvirnorv the first quarry of that oath.

The healers of [[place-frodfjall|Frodfjall]]—The healers of the Temple of Frodvin, who count [[being-brldsldsnsblsng|Brildselda Sun-Blessed]] the most gifted of their line, keep a healing that threatens his Helspawn legions. Hvirnorv has marked the temple for destruction.

## Plot Hooks

The Dark Resurrection
: Hvirnorv's servants are gathering ritual components scattered across the northern lands, and agents of Eidgar race to destroy them before Hvirnorv can collect them all.

The Heart of Judgment
: The corrupted relic still contains a spark of its original divine power, and it hangs at Hvirnorv's chest. The faith of Eidgar wants it back in its ruined temple, and a riding judge of Logthul who holds Vraldorv One-Hand's standing seeks companions bold enough to take it from the Deathmage. Winning it means facing Hvirnorv at close quarters, and whoever carries it off draws the full weight of his hunt.

Nightwight Civil War
: Hvirnorv's ambition has drawn the suspicion of other Nightwight lords, who fear he plans to usurp Nahild's authority. A power struggle among the Helspawn could be exploited, but if Hvirnorv wins it, the Council is wholly his.

:::secret {title="What the Game Master knows"}
The ritual of the Dark Resurrection is Hvirnorv's attempt to raise an ancient dragon from death to serve as his weapon.

A vision suggests that if the Heart of Judgment can be reclaimed and purified, it could be the key to destroying Hvirnorv permanently.
:::
