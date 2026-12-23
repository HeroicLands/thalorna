---
shortcode: grkrsh
name: {full: Grukar-Sha}
type: being
subType: creature
description: "A frail, many-legged Grukar schemer, the colony's mind and the only caste that hears and talks, which speaks to outsiders in borrowed voices and never inside the nest."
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
    str: 1d4+7
    end: 1d4+4
    dex: 1d4+10
    agl: 1d4+10
    per: 1d4+13
    aur: 1d4+10
    wil: 1d4+10
    rea: 1d4+14
    cre: 1d4+14
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 17}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 65}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - name: Mandibles
      type: skill
      system:
        shortcode: mandibles
        subType: combattechnique
        masteryLevelBase: 35
        combatCategory: melee
        impairedByRoles: [vital]
        strikeMode:
          type: melee
          shortcode: mandibles
          name: Mandibles
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: -2, aspect: edged}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Left Claw
            shortcode: lclawloc
            bodyPartCode: lfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Right Claw
            shortcode: rclawloc
            bodyPartCode: rfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Back Plate
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Breast Plate
            shortcode: chestloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: hindpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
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
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Right Front Leg
            shortcode: rflegloc
            bodyPartCode: rflegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Left Hind Leg
            shortcode: lhlegloc
            bodyPartCode: lhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
          - name: Right Hind Leg
            shortcode: rhlegloc
            bodyPartCode: rhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 1, edged: 1, piercing: 1, fire: 0}
      weight: {base: 85, calc: "85"}
      reachBase: 0
      bodyScaleBase: 0.88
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

![[grkrsh|Grukar-Sha]]{float=top-left}

You almost missed it. At the edge of the firelight, half turned as if already leaving, stands something that barely reads as one of the [[lore-grukarfolk|Grukar Folk]]: a fore-body thin to the point of gauntness rising from a narrow hind-body on four long, fine legs, the plates pale and dulled with mud, about as tall as the squat ones and built like a blade on its edge. Its feelers are very long and never still. On each side of its fore-body a pale, taut skin catches the light and trembles when anyone speaks. Its forelimbs end in three fine fingers that keep moving. Then it speaks, in your own tongue, in the voice of the man who held the gate at the last steading it watched, and its mandibles do not move at all. The huge Hushk beside it has not moved since it began.

# Dossier {#dossier}

The Grukar-Sha is the thinker of the Grukar, roughly one Grukar in ten: four and a half to five feet tall standing reared, thin, physically the weakest of its kind, and the only Grukar that can think forward. [[being-grukaruk|An Uk]] hatches with everything it will ever know and a [[being-grkrhshk|Hushk]] learns only what a fight teaches; a Sha sees what a course will cost several moves on, what another creature wants and how that wanting can be turned. The colony's intelligence lives in its Sha. To other Grukar this looks very nearly like sorcery. The Sha are the colony's scouts, spies, counselors and poisoners, the only Grukar that can hear, its only voice to outsiders, and the only Grukar that can see that a colony is finished. They scheme against rival Sha, against the Hushk and, when their own ends run another way, against their own colony and spawner, and the [[being-grkrahk|Grukar-ahk]] uses them every day and watches them every day. They survive by being too useful to kill, until the day the spawn-chamber decides they are too useful to leave alive.

The name Grukar-Sha is an old human convention. The [[lore-pelwarpepl|Pelwar]] and the folk before them coined the caste names for the four kinds of Grukar they see. Nobody knows whether the Grukar recognize the distinction themselves.

## Presentation

A Sha is a six-limbed insect built light: a narrow hind-body on four long, fine legs, a thin fore-body carried high, and the thinnest shell of any caste, pale and faintly banded. Its feelers are the longest of any Grukar and its eyes the largest, and like every Grukar it sees as well in darkness as by day. Its forelimbs end in three long, jointed fingers, the only Grukar fingers fine enough for a needle, a knife, a lock or a pen. Two things no other caste has mark it. On each side of the fore-body is a pale, taut membrane with which it hears, and behind its breast-plate is a second drum, finer than the thrum-plate every Grukar has, which it can tighten and shape across a wide range of sound. A Sha daubs its feeler-bases and joints with mud and ash, in the nest and out of it, because what a Grukar gives off there the chamber reads, and a Sha gives off only what it chooses. It carries small, hidden weapons, blades, bone needles, poison. It moves with a nervous economy and always stands near a way out, a shadow or a protector.

## Voices

A Sha talks only to outsiders, and never inside the nest. With its own kind, the other Sha included, it converses as every Grukar does, by scent, posture and thrum.

To an outsider it can say a great deal. Its voice-drum makes the speech sounds of other peoples and the voices of particular speakers: a herder's, a child's, a sentry's, any voice it has heard long enough. It grasps that a human language is a language almost always within a week of hearing one, and speaks it rudimentarily within a month, faster when it has a captive to learn from. Most Sha never pass basic fluency, but many know several human languages at a basic to modest level, picked up from every road and wall they have watched. A Sha that has heard the [[lore-flkcharvad|Charvad]] could speak with them in their own sounds as readily as with a human. A few especially intelligent Sha read and write simple human scripts. The Grukar have no script of their own, so a Sha that writes writes a human tongue in human letters. The sound comes from the fore-body, not the mouth, and the mandibles stay still while it talks.

## In the Land

Every Grukar colony keeps its Sha, in [[place-grkrhlmrgn|Grukarholm]], the eastern [[place-vrystwald|Vristwald]] and the empty interior of [[place-eilwith|Eilwìth]], and the Sha go farther from the nest than any other Grukar. They spend seasons watching human roads, walls and rivalries from the forest edge, and the [[lore-varokhiclt|Varokh]] villages of [[place-skathwald|Skathwald]], the steadings of [[place-auldalon|Áuldalon]] and the frontier forts of [[place-targud|Targud]] all have stories of a thin, pale, many-legged figure seen at dusk watching a gate, and of a voice at the gate after dark that belonged to someone already dead. What a Sha learns it carries home, because it is the only Grukar that can carry an idea home at all. A Sha clutch takes eighteen weeks to hatch, the longest of any, and a colony that loses a Sha feels it for a season and more.

## Key Behaviors

A Sha reads the room before anything else: who holds power, who wants it, who can be used, who is about to become dangerous. Beside a Hushk it is the counselor whose strategy the Hushk's temperament cannot supply, and its suggestion smells to the Hushk like the Hushk's own idea; among the Uk it is the overseer that coaxes a stubborn one back to work. Its deepest art is the management of conflict, seeding quarrels between rival Hushk so that the colony always needs a Sha to keep its balance, and it often carries the spawner's intent while appearing to serve the Hushk, and its own intent while appearing to carry the spawner's. It has one check it cannot get round: every Hushk defers to the spawner's scent over any Sha's, and a Sha that has steered too far finds the Hushk it steered turned on it by the chamber's word. A Sha that comes to know something the colony cannot afford to lose is invited to dinner: its brain is fed to the Grukar-ahk, and she writes what it knew into the next laying. There is no refusing, and the cleverest Sha spend their lives being exactly useful enough and never more. And when a colony is dying in good order, its spawner managing the decline to the end, it is a Sha that sees the end coming, finds a second Sha and an aggrieved Hushk, and steals a proto-Ahk to found a new colony elsewhere.

## What the Frontier Does

A Sha met alone is scouting, spying, carrying a warning home or opening terms. It is the colony's only negotiator: it can listen, learn a road, deliver a threat in a human tongue and carry an offer to its spawner, while an Uk cannot make terms and a Hushk war party holds its hand only when a Sha with it brings them. The spawner decides, and the colony keeps what is agreed only while it pays the colony. The Sha shades the terms in both directions when its own ends run another way, and its spawner knows it and sends it anyway. No Sha can promise for another colony, and the time a Sha spends talking is also time spent studying the walls. A Sha that holds a person taken in a raid names a price in what the colony needs, almost never in coin. A captured Sha stops eating, turns violent and dies within days if it is kept from its nest, like any Grukar; its spawner bargains to have it back only when it carries a skill or knowledge she cannot spare, or when the capture takes a large share of the colony, and then she bargains quickly. The Varokh and the Élavendri hill levies kill a Sha on sight when they can, because taking one out of a raiding party may take that nest's only planner, and they watch their wells, because a poisoned well is a Sha's work. They do not open a gate at night to a known voice without a sign agreed beforehand, because a Sha's planted rumor, false message or borrowed voice that sends defenders away from a gate is the commonest way a raid gets in.

## Signs

- A thin, pale figure watching a gate or a road from the forest edge at dusk, gone when approached.
- Narrow, light prints, four to a stride, that keep to cover and circle a settlement without coming close.
- A well or a cistern that sickens those who drink from it, a day before a raid.
- A message, a rumor or a familiar voice that draws a garrison away from its post and turns out to be false.
- Raids that come where the walls are weakest and the watch is thinnest, as if someone knew.

## Combat Strategy

A Sha avoids open fighting. It strikes from darkness, which it sees through as well as by day, from an unexpected angle, at an isolated target, and it uses poison freely, on blades, needles and darts. It divides its enemies with lies, false alarms and borrowed voices and lets the Uk and the Hushk do the fighting. Forced into a fight, it relies on speed, agility and precision, striking for the vital places, and it is more dangerous than its frailty suggests, because it has prepared. Several Sha together coordinate their strikes by thrum and scent no human can read. Its first choice is always to escape, and it is very good at it.

## Special Abilities

### Poisoned Blades

The Sha fights with small, hidden weapons, held in its fine fingers: short blades and thrown needles and darts, coated with poisons chosen for the work: pain, paralysis or sickness.

### Shadow Mastery

In dim light and darkness the Sha sees perfectly, is very hard to see and moves through cover with uncanny ease.

### Silent Movement

It moves without sound, even over ground that should betray it.

### Precision Strike

Its strikes go for the vital places, and a blow from hiding is deadly.

### Poison Knowledge

It knows poisons thoroughly and chooses them for the effect it wants.

### Escape Artist

It climbs, swims, leaps and runs over ground no one else can, and when it chooses to flee, it is almost always gone.

### Borrowed Voices

Alone among Grukar it hears and talks. It speaks the tongues of other peoples, seldom past basic fluency, and in the voice of any speaker it has heard long enough, from its fore-body with its mandibles still. It never speaks inside the nest.

## Attributes

Strength
: 8-11 (1d4+7)

Endurance
: 5-8 (1d4+4)

Dexterity
: 11-14 (1d4+10)

Agility
: 11-14 (1d4+10)

Perception
: 14-17 (1d4+13)

Aura
: 11-14 (1d4+10)

Will
: 11-14 (1d4+10)

Reasoning
: 15-18 (1d4+14)

Creativity
: 15-18 (1d4+14)
