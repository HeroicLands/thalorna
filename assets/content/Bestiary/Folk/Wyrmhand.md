---
shortcode: wyrmhand
name: {full: Wyrmhand, en: [Dragon's Seneschal]}
type: being
subType: creature
description: "The body of a Wyrmhand, the folk who hold the dragons' households: four clawed legs, bat-like wings, two fine hands and two great arms with scythe-claws, with the figures for play."
tags: [folk]
data:
  packFolder: folk
  icon: icon-delapouiteperson
  category: folk
  templatePriority: null
  archetypes: []
  occupation: null
  lore: [flkwyrmhand]
  homes: []
  affiliations: {}
  gender: null
  species: flkwyrmhand
  age: null
  born: "unknown"
  frame: null
  appearance:
    eye_color: null
    hair_color: null
    skin_color: null
    complexion: []
    extra_features: []
sohl:
  attrRollFormula:
    str: 3d6+4
    end: 3d6+1
    dex: 3d6
    agl: 3d6+2
    per: 3d6
    snt: 3d6
    aur: 3d6
    wil: 3d6
    rea: 3d6
    cre: 3d6
    emp: 3d6
    elo: 3d6
    voi: 3d6
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-snt, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-acro, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 40}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 30}}
    - name: Scythe-Claw
      type: skill
      system:
        shortcode: scytheclaw
        subType: combattechnique
        masteryLevelBase: 55
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: scytheclaw
          name: Scythe-Claw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: 0, aspect: edged}
          lengthBase: 5
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 1}
          - {name: Arms, shortcode: armszone, probWeight: 3}
          - {name: Wings, shortcode: wingzone, probWeight: 2}
          - {name: Body, shortcode: torsozone, probWeight: 3}
          - {name: Legs, shortcode: legzone, probWeight: 3}
          - {name: Tail, shortcode: tailzone, probWeight: 1}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 10
          - name: Left Great Arm
            shortcode: grtarmlpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 6
          - name: Right Great Arm
            shortcode: grtarmrpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 6
          - name: Left Fine Hand
            shortcode: finehndlpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 3
          - name: Right Fine Hand
            shortcode: finehndrpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 3
          - name: Wings
            shortcode: wingspart
            bodyZoneCode: wingzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 8
          - name: Body
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 20
          - name: Forelegs
            shortcode: forelegspart
            bodyZoneCode: legzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
          - name: Hind Legs
            shortcode: hindlegspart
            bodyZoneCode: legzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 4
        locations:
          - name: Skull
            shortcode: skullloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Face
            shortcode: faceloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Throat
            shortcode: throatloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Great Arm
            shortcode: grtarmlloc
            bodyPartCode: grtarmlpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: medium
            shockValue: 3
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Scythe-Claw
            shortcode: clawlloc
            bodyPartCode: grtarmlpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 2
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Great Arm
            shortcode: grtarmrloc
            bodyPartCode: grtarmrpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: medium
            shockValue: 3
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Scythe-Claw
            shortcode: clawrloc
            bodyPartCode: grtarmrpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 2
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Fine Hand
            shortcode: finehndlloc
            bodyPartCode: finehndlpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 3
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Fine Hand
            shortcode: finehndrloc
            bodyPartCode: finehndrpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 3
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Wing
            shortcode: winglloc
            bodyPartCode: wingspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Wing
            shortcode: wingrloc
            bodyPartCode: wingspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Chest
            shortcode: chestloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 7
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Back
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 8
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Foreleg
            shortcode: forelglloc
            bodyPartCode: forelegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Foreleg
            shortcode: forelgrloc
            bodyPartCode: forelegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Left Hind Leg
            shortcode: hindlglloc
            bodyPartCode: hindlegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Hind Leg
            shortcode: hindlgrloc
            bodyPartCode: hindlegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
      weight: {base: 375, calc: "375"}
      reachBase: 1
      bodyScaleBase: 1.3
      personalFatigue: enc + 5
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 50
        leaguesPerWatch: 5
        encumbrance: floor(wt/4)
        strMod: -5 * floor((str - 10) / 2)
        disabled: false
---

# Appearance {#appearance}

Something comes down the cliff head first, on four clawed legs, as easily as you would come down a stair: a long, dark-hided body the length of a cart, with folded wings along its flanks and a crest of black bristles down its neck. At the foot of the cliff it rears up on its hind legs and its heavy tail until its head is above yours. Two great arms hang from its shoulders, thick as a man's thigh and ending in curved claws as long as your forearm, and two small hands rest folded on its chest. Its throat swells under the jaw, and you feel more than hear a low sound pass through the rock.

# Dossier {#dossier}

The Wyrmhand is the body of the folk who hold the dragons' households as their seneschals ([[lore-flkwyrmhand|Wyrmhand Folk]]). This note gives the figures for play: a Wyrmhand character or a Wyrmhand of a household is made from it, with its own name, skills and gear.

## Presentation

A Wyrmhand is eight to ten feet from snout to tail-tip on four clawed legs, and rears on its hind legs and tail to stand five to seven feet tall. It weighs three hundred to four hundred and fifty pounds. Two fine hands at the chest have four clawed fingers each, one set against the others. Two thick, boneless great arms from the shoulders end in scythe-claws a foot and a half long. Bat-like wings fold along its flanks. The head is broad and flat, with large dark eyes, big movable ears and a throat sac under the jaw; the hide is leathery, dusky olive to dark brown.

## In the Land

Wyrmhands live in the galleries and caves round a dragon's lair, in fire country and ice country, and travel the roads as their households' messengers, traders and interpreters.

## Key Behaviors

A Wyrmhand rears to work, talk or fight, and drops to all four legs to run or climb. It works with the fine hands and carries or fights with the great arms, and does both at once. It listens before it speaks.

## What Its Neighbors Do

The humans round a dragon's ground deal with its household as with a lord's officers. Elsewhere a Wyrmhand is taken for a monster, and inns turn it away.

## Signs

- Claw-script cut on a boundary-stone at the edge of a dragon's ground.
- Four-clawed tracks that go straight up a cliff and stop at the top.
- A low sound felt through the rock, with nothing to be seen.

## Combat Strategy

A Wyrmhand fights reared, with a weapon or the bare claw in each great arm, and keeps its fine hands back. It fights from above when it can, dropping from a cliff or gliding down onto an enemy, and it climbs away from a fight it is losing where no one on two legs can follow.

## Attack Methods

### Scythe-Claw

Each great arm ends in a long hooked claw that strikes as a natural weapon, an edged blow at the reach of a short spear; the Scythe-Claw combat technique on this note gives its values. A great arm that holds a weapon locks the haft with the claw and strikes with the weapon's own skill instead.

### Weapons in the Great Arms

Each great arm holds one weapon: a spear, an axe, a polearm or a heavy blade, and a two-handed weapon takes both. The fine hands hold a knife and nothing heavier. The body structure on this note gives each great arm and each fine hand a part that can hold an item, so a Wyrmhand carries four held items at once.

## Special Abilities

### Climbing

A Wyrmhand climbs any rock face with a crack in it, carrying a load in its great arms, and rolls Climbing at +20 on rock. A sheer face with no crack still needs a rope.

### Glide

From a height a Wyrmhand glides a mile and more in still air, with a light load in its great arms, about one foot down for every six forward; it rolls Acrobatics for distance, landing and steering in wind. It cannot rise into the air on its wings beyond a few yards, and a heavy load, a wet wing or a strong wind brings it down short.

### The Low Voice

A Wyrmhand hears the low voice of a dragon through its throat sac and its claws on the rock, and answers it in a thinner form of the same voice ([[skill-dragonlng|Dragon Speech]]).

### What It Cannot Do

It cannot ride a horse, sit a human chair, wear human armor or boots, or climb into the air, and it swims badly, because the wings drag. Its armor is made in its household, cut for four legs, two kinds of arm and folded wings.

## Playing a Wyrmhand

A Wyrmhand character is made from this note's body, attributes and techniques, and [[doc-wyrmhandadvguide|Wyrmhand Adventurer's Guide]] sets out the rest.

## Attributes

Strength
: 7-22 (3d6+4)

Endurance
: 4-19 (3d6+1)

Dexterity
: 3-18 (3d6)

Agility
: 5-20 (3d6+2)

Perception
: 3-18 (3d6)

Scent
: 3-18 (3d6)

Aura
: 3-18 (3d6)

Will
: 3-18 (3d6)

Reasoning
: 3-18 (3d6)

Creativity
: 3-18 (3d6)

Empathy
: 3-18 (3d6)

Eloquence
: 3-18 (3d6)

Voice
: 3-18 (3d6)
