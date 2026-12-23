---
shortcode: grkrhshk
name: {full: Grukar-Hushk}
type: being
subType: creature
description: "A towering six-limbed Grukar insect, the fighting caste: bladed forelimbs, violent and in love with control, not clever, and an excellent tactician that commands the Uk in battle."
tags: [folk]
data:
  packFolder: folk
  icon: icon-delapouiteperson
  category: grukar
  templatePriority: null
  archetypes: []
  occupation: null
  lore: []
  homes: []
  affiliations: {}
  gender: null
  species: null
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
    str: 1d6+13
    end: 1d6+14
    dex: 1d4+6
    agl: 1d4+5
    per: 1d4+8
    aur: 1d4+8
    wil: 1d4+14
    rea: 1d4+4
    cre: 1d4+3
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 6}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 60}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 43}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - name: Mandibles
      type: skill
      system:
        shortcode: mandibles
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [vital]
        strikeMode:
          type: melee
          shortcode: mandibles
          name: Mandibles
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 1, aspect: edged}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Forelimb Blade
      type: skill
      system:
        shortcode: foreblade
        subType: combattechnique
        masteryLevelBase: 60
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: foreblade
          name: Forelimb Blade
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: 0, aspect: edged}
          lengthBase: 3
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 1}
          - {name: Forelimbs, shortcode: armszone, probWeight: 3}
          - {name: Fore-body, shortcode: torsozone, probWeight: 3}
          - {name: Hind-body, shortcode: hindzone, probWeight: 3}
          - {name: Legs, shortcode: legszone, probWeight: 4}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 10
          - name: Left Forelimb
            shortcode: lfrlmbpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 6
          - name: Right Forelimb
            shortcode: rfrlmbpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 6
          - name: Fore-body
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 12
          - name: Hind-body
            shortcode: hindpart
            bodyZoneCode: hindzone
            roles: [core]
            canHoldItem: false
            probWeight: 12
          - name: Left Front Leg
            shortcode: lflegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Right Front Leg
            shortcode: rflegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Left Hind Leg
            shortcode: lhlegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Right Hind Leg
            shortcode: rhlegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
        locations:
          - name: Head-Shell
            shortcode: skullloc
            bodyPartCode: headpart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 5
            probWeight: 40
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Left Feeler
            shortcode: lfeelerloc
            bodyPartCode: headpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 3
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Feeler
            shortcode: rfeelerloc
            bodyPartCode: headpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 3
            probWeight: 10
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
          - name: Mandibles
            shortcode: mandloc
            bodyPartCode: headpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 4
            probWeight: 30
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Neck Joint
            shortcode: neckloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Shoulder Joint
            shortcode: lshldloc
            bodyPartCode: lfrlmbpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Forelimb
            shortcode: lfrlmbloc
            bodyPartCode: lfrlmbpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 30
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Left Claw
            shortcode: lclawloc
            bodyPartCode: lfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Right Shoulder Joint
            shortcode: rshldloc
            bodyPartCode: rfrlmbpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Forelimb
            shortcode: rfrlmbloc
            bodyPartCode: rfrlmbpart
            isFumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 30
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Right Claw
            shortcode: rclawloc
            bodyPartCode: rfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Back Plate
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Breast Plate
            shortcode: chestloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Waist
            shortcode: waistloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Hind-body Plates
            shortcode: hindloc
            bodyPartCode: hindpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 50
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: hindpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 30
            protectionBase: {blunt: 1, edged: 2, piercing: 1, fire: 0}
          - name: Vents
            shortcode: ventsloc
            bodyPartCode: hindpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Front Leg
            shortcode: lflegloc
            bodyPartCode: lflegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Right Front Leg
            shortcode: rflegloc
            bodyPartCode: rflegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Left Hind Leg
            shortcode: lhlegloc
            bodyPartCode: lhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
          - name: Right Hind Leg
            shortcode: rhlegloc
            bodyPartCode: rhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 3, edged: 4, piercing: 3, fire: 1}
      weight: {base: 300, calc: "300"}
      reachBase: 0
      bodyScaleBase: 1.28
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 50
        leaguesPerWatch: 5
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

![[grkrhshk|Grukar-Hushk]]{float=top-left}

The thing in the doorway has to drop its fore-body to come through it, and then it rears again inside, and its head is above yours. It is one of the [[lore-grukarfolk|Grukar Folk]], but built on another scale: four legs braced under a long hind-body, a fore-body standing six feet and more, all of it cased in dark, scratched plates and patched with glossy black seals where old cracks have closed. Its two forelimbs hang folded, and the inside edge of each is a row of saw-teeth as long as your forearm. Its mandibles open and close once. Behind it, in the dark of the passage, the smaller ones wait, and every one of them stands still until it moves. Its feelers sweep the room and stop on you. It has already decided what you are. It is only deciding where to begin.

# Dossier {#dossier}

The Grukar-Hushk is the fighting caste of the Grukar: the largest, the strongest and by far the most dangerous in a fight, five and a half to six and a half feet tall standing reared and massively built, and perhaps one Grukar in twenty. It is violent and in love with control, and it is not clever. It commands the [[being-grukaruk|Grukar-Uk]] in battle and enjoys nothing more, and it fights everything, other Hushk most of all, because it cannot abide a rival for command; two Hushk who meet fight until one yields or is dead. That fratricide keeps the Hushk few and fierce, and it is no accident: the colony's [[being-grkrahk|Grukar-ahk]] spawns her Hushk in numbers that guarantee it, because a single Hushk holding all the colony's Uk is a weapon any scheming [[being-grkrsh|Grukar-Sha]] could turn on the chamber. A Hushk clutch takes twelve weeks and costs the colony more food than any other laying, and word that the spawn-chamber has laid Hushk runs through a colony like a declaration of war, which is what it is.

The name Grukar-Hushk is an old human convention. The [[lore-pelwarpepl|Pelwar]] and the folk before them coined the caste names for the four kinds of Grukar they see. Nobody knows whether the Grukar recognize the distinction themselves.

## Presentation

A Grukar-Hushk is a great six-limbed insect with the fore-body carried upright, the head at the height of a tall man's or above it, and a hind-body behind it as long as a pony, on four thick legs. Its shell is the heaviest of any caste, plates of dark horn-brown to black, scratched dull and crossed with the dark, glossy, scentless seals of cracks it has survived, every one a fight it won. Its forelimbs are long and heavy, bladed along the inner edge with saw-teeth and ending in a hook, and they are its weapons; it carries nothing in them but what it means to kill. Its mandibles are broad and short. Its eyes, large and dark at the sides of the head, see as well at midnight as at noon. It is deaf, like every Grukar but the Sha, and it speaks no tongue and takes nothing from one. It converses, as every Grukar does, by scent, posture and a thrum felt through the ground, and it directs a mass of Uk across a field with that thrum and never a sound a human can hear.

## In the Land

Every Grukar colony has its Hushk, a handful at a time and seldom more, in [[place-grkrhlmrgn|Grukarholm]], in the eastern [[place-vrystwald|Vristwald]], on [[place-targud|Targud]]'s burned eastern border, and in the empty interior of [[place-eilwith|Eilwìth]]. The Hushk leads the raids that come out of those places, at the head of its Uk. It is the Hushk, more than any other Grukar, that the frontier peoples remember. In [[lore-burningeast|the Burning of the East]], which laid waste Targud's eastern districts a little over a century ago, a [[being-grkrsh|Sha]] did the planning, and a Hushk led what the Sha planned.

## Key Behaviors

A Hushk recognizes one law, that the strong command and the weak serve or die. With other Hushk there is no hierarchy but the question of who can kill whom, settled by display if possible and by a fight if not, and the colony's spawner lets those fights happen. Over the Uk it rules absolutely, and the Uk are what it wants: a Hushk with no Uk to command is restless and quarrelsome until it has some. It tolerates the Sha that make themselves useful to it, and a clever Sha at a Hushk's side is often the real mind of the warband; the Hushk never sees it, because a Sha's suggestion smells to a Hushk like its own idea. It defers to one thing above any Sha, the spawner's scent, and when the two disagree it follows the spawner and turns on the Sha if the chamber wants it. A Hushk is not taught; it hatches knowing how to fight. Within that one field it learns, and learns well, and it needs no one to direct it: which shield-wall gives on the left, what a crossbow does at forty paces and cannot do at ten, which neighbor's warband breaks under pressure and which only pretends to, where to send its Uk round a flank. An old Hushk is much more dangerous than a young one. But it learns tactics and nothing else. It cannot imagine a situation it has not stood in, or trace a consequence more than one step, and it wins the battle in front of it while losing the war it never understood it was in.

## What the Watch Does

Commanders who face Grukar learn first to find the Hushk, because the Hushk is the warband. The Uk stop once their Hushk is dead, and a raiding party whose Hushk has been killed is a crowd of Grukar standing still or wandering home. Frontier levies in [[place-auldalon|Áuldalon]] and [[place-wyndmarch|the Wiindmarch]] of [[place-aldorathrgn|Aldorath Region]] keep their best spearmen and their crossbows for the big one. They learn the second lesson too: a warband with two Hushk in it is a civil war waiting for an excuse, and a commander who can give the Hushk that excuse, a wound, a retreat that looks like cowardice, a captured standard, may see them settle it themselves. They learn the third from losses: a Hushk feels a column's footfalls through the ground long before it sees the column, and it sees the column well in the dark, so a night march toward a nest is a march into an ambush the Hushk has already laid. A Hushk taken alive is no prize: kept from its nest, it stops eating and fights whatever holds it until it dies, and its spawner makes no terms to have it back unless the capture takes a large share of the colony.

## Signs

- Deep, narrow pointed prints, four to a stride and deeper than an ox's, among the smaller tracks of a raiding party.
- Trophies left on stakes at the edge of a raided steading: heads, a broken banner, shields cut through.
- The body of a Grukar-Hushk, killed by another Hushk, left where it fell, its plates split along the old seals.
- A raiding party that moves with a single purpose and does not stop to plunder until its target is taken.
- Fence-posts and saplings sheared through at a single height by something with a saw-edge.

## Combat Strategy

A Hushk fights head-on and without let-up, but never blindly. It wades into the enemy line, cutting with both bladed forelimbs and snapping with its mandibles, and keeps pressing until the line breaks or it dies, while its thrum sends its Uk at the flank it has already found. It uses its bulk to control the ground, sweeping a space clear round itself. It uses the Uk as a weapon and a shield, driving them in ahead of it and over the bodies. What it has learned from earlier fights it uses: the gap in a shield-wall, the place an archer cannot reach, the hour when a watch is tired and blind and the Grukar are not. It does not plan beyond the fight in front of it, it does not retreat while it can stand, and it does not forgive. It does not cooperate with another Hushk, and two Hushk on one field fight beside each other only until the enemy breaks.

## Special Abilities

### Tremendous Strength

The Hushk's strength is far beyond a man's. Its bladed forelimbs shear through shields and limbs, and its grip is very hard to break.

### Battle-Learned Tactics

A Hushk remembers every fight it survived and what worked in it, and an old Hushk fights and commands with a veteran's cunning within the narrow field of the battle in front of it, without anyone to direct it.

### Command of the Uk

A Hushk directs the Uk around it by thrum, scent and posture, silently, in the dark and out of sight, so that a mass of Uk moves as one under it.

### Dark Sight and Ground Sense

It sees very well in darkness and feels footfalls through the ground at a distance, and it is never surprised by a party that walks.

### Will to Fight

It keeps fighting through wounds that would drop anyone else, until it is dead or can no longer stand.

### Fratricidal Rivalry

A Hushk cannot abide another Hushk in command. Two in the same warband fight each other given any excuse, and that rivalry is the surest weakness of a Grukar force.

## Attributes

Strength
: 14-19 (1d6+13)

Endurance
: 15-20 (1d6+14)

Dexterity
: 7-10 (1d4+6)

Agility
: 6-9 (1d4+5)

Perception
: 9-12 (1d4+8)

Aura
: 9-12 (1d4+8)

Will
: 15-18 (1d4+14)

Reasoning
: 5-8 (1d4+4)

Creativity
: 4-7 (1d4+3)
