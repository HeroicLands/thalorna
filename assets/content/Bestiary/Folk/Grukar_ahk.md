---
shortcode: grkrahk
name: {full: Grukar-ahk}
type: being
subType: creature
description: "The female Grukar spawner, one per colony, immobile in her chamber once fertile, who chooses the caste of each clutch and holds her guardian Ahks back from becoming spawners with her hormones."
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
    str: 1d6+9
    end: 1d6+13
    dex: 1d6+7
    agl: 1d4+6
    per: 1d6+11
    aur: 1d6+12
    wil: 1d6+13
    rea: 1d4+16
    cre: 1d6+8
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 80}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 65}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 64}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - name: Mandibles
      type: skill
      system:
        shortcode: mandibles
        subType: combattechnique
        masteryLevelBase: 45
        combatCategory: melee
        impairedByRoles: [vital]
        strikeMode:
          type: melee
          shortcode: mandibles
          name: Mandibles
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: -1, aspect: edged}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Forelimb Claw
      type: skill
      system:
        shortcode: foreclaw
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: foreclaw
          name: Forelimb Claw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 0, aspect: edged}
          lengthBase: 0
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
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
      weight: {base: 220, calc: "220"}
      reachBase: 0
      bodyScaleBase: 1.11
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

The last of the guards is down in the passage, and the chamber beyond it is warm, warmer than any cave should be, and smells of damp earth and of something sweet and rancid underneath that catches in your throat. There is no light, and the Grukar have never needed one. By your own lamp you see her. One of the [[lore-grukarfolk|Grukar Folk]] rises from the floor as tall as a woman, a fore-body of smooth, dark plates with two short, careful forelimbs folded in front of it, and behind it, filling the chamber to its far wall, lies what she has become: a pale, swollen egg-sac ringed with soft plates, longer than a cart, on legs too small to lift it. Round her, in hollows in the floor, lie eggs: dull gray ones, pale ridged ones, and two or three that are larger and darker than the rest. Her feelers turn toward you. She cannot come to you and she cannot go anywhere, and she looks at you with a slow, considering calm, as if you were a problem she has already begun to solve.

# Dossier {#dossier}

The Grukar-ahk is the spawner of the Grukar, the caste on which every colony's existence depends, and the only female Grukar. She is self-fertilizing, and every Grukar of her colony hatched from her eggs. She chooses what each clutch will become, [[being-grukaruk|Grukar-Uk]], [[being-grkrsh|Grukar-Sha]] or [[being-grkrhshk|Grukar-Hushk]], by what she feeds into the eggs as she lays them, and the clutch hatches on the schedule of whatever it was told to become: six weeks for Uk, twelve for Hushk, eighteen for Sha and for Ahk alike. A colony has one spawner and three to six guardian Ahks, which the frontier calls proto-Ahk: her guards and her reserves. She is the most intelligent Grukar of her colony and the only one that cannot move. She has no ambition of her own. The welfare and increase of her colony is her whole purpose, and every cruelty and calculation in a Grukar colony serves it.

The name Grukar-ahk is an old human convention. The [[lore-pelwarpepl|Pelwar]] and the folk before them coined the caste names for the four kinds of Grukar they see, the Ahk among them. Nobody knows whether the Grukar recognize the distinction themselves.

## Presentation

A guardian Ahk is a six-limbed insect standing about five to five and a half feet tall with her fore-body reared, shorter than a Hushk and broader through the hind-body, heavy-shelled in smooth, dark plates, with short forelimbs, strong mandibles and large dark eyes that see in the dark as every Grukar's do. The spawner is the same body changed. When a guardian becomes a spawner her hind-body swells over the following months into an egg-sac many times the size of the rest of her, pale and soft between its spread plates, and her four legs can no longer carry it. From then on she does not move. Her fore-body still rears, her feelers still sweep the chamber, and her forelimbs turn the eggs, but the chamber she lies in is the one she will die in. Her plates, the joints of her forelimbs and the underside of the egg-sac are marked with darker whorls, the densest gland-fields in the colony, from which her hormones come. Like every Grukar but the Sha she is deaf, and she knows her colony by scent, by the thrum of every Grukar through the floor, and through the Sha. The spawn-chamber always smells of her.

## In the Land

A Grukar colony is a place with a spawner in it, and the Ahk is the reason the colony is where it is. She lives in the spawn-chamber at the heart of the nest, in [[place-grkrhlmrgn|Grukarholm]], the eastern [[place-vrystwald|Vristwald]] and [[place-skathwald|Skathwald]], the borderland of [[place-targud|Targud]], and the empty interior of [[place-eilwith|Eilwìth]], and she never leaves it. Her guardians cannot leave either. Her hormones hold every guardian back from becoming a spawner, and they reach a chamber or two and no more; a guardian carried beyond that reach changes, her hind-body begins to swell, and she wakes a spawner and founds a new colony. That is how the Grukar spread. They do not migrate; they bud, a faction stealing a guardian and running with her into unclaimed land, and so the nests move outward one theft at a time.

## Key Behaviors

The Ahk cultivates her colony the way a farmer works a field. She reads the reports of her Hushk and the counsel of her Sha and decides what the next clutches will be: Uk when the colony needs digging and labor or is short of food, Sha when it needs minds, Hushk, rarely and at great cost, when it means war. She spawns Hushk in numbers that keep them fighting each other for command, so that no Hushk ever holds enough of the colony for a Sha to turn on her. She protects the Sha, uses them and watches them, because they are her colony's minds and they scheme against her; the Hushk, who defer to her scent over any Sha's, are how she keeps the Sha in line. She is careful with her land, pacing the hunting and the raids so that game and neighbors recover, and she chooses weak targets and leaves alone those that could bring an army down on the nest. She is the colony's memory: a Grukar that knows something the colony cannot lose is invited to dinner, and its brain and nerve-cord are fed to her, and she writes the knowledge into the next laying. She watches her own guardians more closely than any enemy. Terms with outsiders are hers to make: a Sha opens and carries them, she weighs them against the colony's success and nothing else, and she drops them the season they stop paying. She knows the Sha shades what it carries, and sends it anyway, and what a bargain costs in single Uk or Hushk does not enter her sum. She dismisses a captured member without a second thought, unless the capture takes a large share of the colony or a Sha whose skill or knowledge she cannot spare. A human captive is worth a ransom to her only in what the colony needs: a herd, ground, passage, a rival's harm or silence about her paths, almost never coin. When the land fails, she does not leave, because she cannot; she manages the decline in good order to the end, and only a conspiracy of Sha saves any part of the colony.

## What the Frontier Peoples Do

Few people outside the Grukar have met a spawner and lived, and those who have are mostly [[lore-flkkhazar|Khazari]], who smell a nest and kill Grukar where they find them, and veterans of the rare raids that reached a spawn-chamber. Those raids are the frontier's great ambition and its great disappointment. The chamber is the deepest place in the nest, in galleries with no light, where every Grukar sees and no human does, and where every Grukar feels the raiders' footfalls through the floor from the moment they enter. The Grukar are smelled and not heard, and they feel the Khazari sounding through the rock as vibration. A colony whose spawner dies with no guardian near to wake in her place collapses; but the guardians wake, the chamber is defended by the toughest Grukar of the colony, and a raid that kills the spawner and leaves a guardian alive has only made a new colony. The commanders who have studied the matter in [[place-wyndmarch|the Wiindmarch]] of [[place-aldorathrgn|Aldorath Region]] and on Targud's wall say the only raid worth the cost is one that kills every Ahk in the chamber, and that it has been done perhaps twice. More often, what a frontier sees of the Ahk is her work: a nest that has been quiet for years suddenly sending out Hushk, because the spawner decided on war a season ago.

## Signs

- A sudden increase in the number of Hushk in raiding parties, a season after the nest last suffered a loss.
- A new nest appearing far from any other, which means a guardian was stolen and has woken.
- A sweet, rancid musk in the deepest passages of a Grukar nest, and the air growing warm.
- Raids that stop short of strong targets and keep coming against weak ones, paced like a harvest.
- Grukar whose head-shells have been opened, laid in a chamber with honor.

## Combat Strategy

The Ahk is not a fighter, and the spawner cannot fight except where she lies. When the guards have failed and the chamber itself is breached, the spawner strikes with mandibles and forelimbs at anything that comes within reach of her fore-body, and every Grukar left in the nest comes to the chamber at the thrum she sends through the floor. Her guardians, whom the colony expects to die before she does, fight as a tight guard at the chamber door, hard to put down and slow to bleed. They do not fight well, but they hatched knowing how to hold a door, and they hold it. A party that has fought through the Hushk to reach the chamber usually finds the guardians the hardest part.

## Special Abilities

### Mandibles and Grapple

A guardian that fights closes, holds and pins an intruder with her forelimbs and her weight for the other defenders to kill, and bites with heavy mandibles. Her low, broad build makes her a strong grappler.

### Immobile (spawner only)

The spawner cannot move from the place she lies. She fights only what comes within reach of her fore-body.

### Demographic Spawning (spawner only)

The spawner chooses at the moment of laying which caste each clutch will hatch as. The effect shows only months later, when the clutch hatches and grows, but it is the most important power in any Grukar colony.

### Latent Fertility (guardian only)

A guardian carried beyond the reach of the spawner's hormones changes over weeks to months, swells and begins at once to lay a clutch shaped to her new ground. This is how new colonies are made.

### Colony Awareness

A spawner knows, by scent and by the thrum of every Grukar through the floor, the state of her colony within the nest: its numbers, its deaths, the maturing of each clutch. What lies beyond the nest she knows only through what her Hushk and Sha bring home, and the Sha decide much of what that is.

### Resilient Constitution

An Ahk is slow but very hard to kill, resistant to bleeding, shock and ordinary wounds, which makes assassinating a spawner much harder than her helplessness suggests.

## Attributes

Strength
: 10-15 (1d6+9)

Endurance
: 14-19 (1d6+13)

Dexterity
: 8-13 (1d6+7)

Agility
: 7-10 (1d4+6)

Perception
: 12-17 (1d6+11)

Aura
: 13-18 (1d6+12)

Will
: 14-19 (1d6+13)

Reasoning
: 17-20 (1d4+16)

Creativity
: 9-14 (1d6+8)
