---
shortcode: grukaruk
name: {full: Grukar-Uk}
type: being
subType: creature
description: "The common Grukar, a stocky, semi-intelligent six-limbed digging insect that builds the nest, does what it is told, and stops when nothing tells it."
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
    str: 1d6+8
    end: 1d4+9
    dex: 1d4+5
    agl: 1d4+4
    per: 1d4+8
    aur: 1d4+2
    wil: 1d4+3
    rea: 1d4+2
    cre: 1d4+3
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 6}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 30}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - name: Mandibles
      type: skill
      system:
        shortcode: mandibles
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [vital]
        strikeMode:
          type: melee
          shortcode: mandibles
          name: Mandibles
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 0, aspect: edged}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Digging Claw
      type: skill
      system:
        shortcode: digclaw
        subType: combattechnique
        masteryLevelBase: 35
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: digclaw
          name: Digging Claw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: -1, aspect: edged}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Left Claw
            shortcode: lclawloc
            bodyPartCode: lfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Right Claw
            shortcode: rclawloc
            bodyPartCode: rfrlmbpart
            isFumble: true
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 15
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Back Plate
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Breast Plate
            shortcode: chestloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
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
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Right Front Leg
            shortcode: rflegloc
            bodyPartCode: rflegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Left Hind Leg
            shortcode: lhlegloc
            bodyPartCode: lhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
          - name: Right Hind Leg
            shortcode: rhlegloc
            bodyPartCode: rhlegpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 25
            protectionBase: {blunt: 2, edged: 3, piercing: 2, fire: 1}
      weight: {base: 120, calc: "120"}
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
---

# Appearance {#appearance}

![[grukaruk|Grukar-Uk]]{float=top-left}

They come out of the tree-line low and fast, twenty or thirty of them, fore-bodies down and four legs working under each, and they make no sound you can hear. Each is about as tall as a boy when it rears, and broad, and cased in brown plates banded with the same faint stripe as all the rest. Their forelimbs are broad as shovels and hooked at the end. They do not look at one another or at you; their feelers point back at the big one behind them, and when the ground under your feet gives a single knock you feel in your teeth, they all change direction at once, like a flock of birds, toward the gate of the steading, where the cattle are.

# Dossier {#dossier}

The Grukar-Uk is the common member of the [[lore-grukarfolk|Grukar Folk]], the digger, laborer and foot soldier of its colony and roughly eighty-five percent of every colony's number: about four and a half feet tall standing reared, stocky, strong for its size, with an animal's mind, and spawned in such numbers that its death matters to no one, least of all to the [[being-grkrahk|Grukar-ahk]] that laid it. An Uk hatches knowing everything it will ever know, how to dig, which fungus is safe, where the colony's water lies, and it learns nothing afterward. It digs the galleries and chambers of the nest and builds everything the colony has. It understands a handful of plain commands, does what it is told and only that, and stops when nothing tells it anything. One Uk is a nuisance. Fifty, driven by a [[being-grkrhshk|Grukar-Hushk]] and aimed by a [[being-grkrsh|Grukar-Sha]], are a tide that burns farmsteads, empties folds and carries off the people it catches, to eat.

The name Grukar-Uk is an old human convention. The [[lore-pelwarpepl|Pelwar]] and the folk before them coined the caste names for the four kinds of Grukar they see. Nobody knows whether the Grukar recognize the distinction themselves.

## Presentation

A Grukar-Uk is a six-limbed insect, short and wide, about four and a half feet tall with its fore-body reared and as heavy as a lean man, its hind-body low and broad on four short, thick legs. Its shell is brown to dark brown, thick over the back and the fore-body and banded with its colony's stripe, which is boldest on the young. Its forelimbs are its tools: broad, spade-edged, each ending in a hooked claw and a blunt spur that grip a load, a pole or a canoe paddle. It digs through packed earth faster than a man with a spade, and it tunnels, shores and roofs a gallery from what it hatched knowing. Its mandibles are short and strong. Its eyes see as well by night as by day, and it is deaf, feeling every footfall and every thrum of its colony through its legs. It wears and carries nothing of its own. Uk converse as all Grukar do, by posture, scent and a thrum below hearing, and the clacks and rasps a human hears from them are noise. To a human a band of Uk looks restless and stinks.

## In the Land

Uk are wherever Grukar are: in the nests of [[place-grkrhlmrgn|Grukarholm]] and the eastern [[place-vrystwald|Vristwald]], in the forest and tundra on [[place-targud|Targud]]'s eastern border, and in the empty interior of [[place-eilwith|Eilwìth]], where [[lore-grukaraelwyth|the island's Grukar]] have been for seven centuries. A colony is a place with a spawner in it, and the Uk dig and build that place: the galleries and the chambers, the moats and the earthworks, the palisades round the nest. They gather the food, cut the wood, carry the loot home and die holding the pass. They go where they are driven. Raiding parties that come down on [[place-skathwald|Skathwald]]'s villages, [[place-auldalon|Áuldalon]]'s steadings and the forest-edge farms of [[place-wyndmarch|the Wiindmarch]] are mostly Uk.

## Key Behaviors

An Uk is semi-intelligent: it is no fool at its work, and it can tell one task from another, but it does not think beyond the task. It understands basic commands given by scent, by a touch of the feelers and by thrum, from a Hushk, a Sha or the spawner, and it does what it is told. Told nothing, it stops: it stands where it last worked, feeds if food is near, cleans its feelers and waits, and a gallery half dug stays half dug until something tells an Uk to finish it. It can be stubborn as a draft ox. Now and then an Uk sets its legs and will not do a task, for no reason a human can find, and a Hushk drives it with the flat of a forelimb or a Sha coaxes it with a scent until it goes. It does not scheme and does not rebel, and its quarrels rarely come to killing. An Uk cannot learn: shown a task a hundred times, it does it on the hundred and first exactly as on the first. It fights as it hatched knowing how, and that is all. A lone Uk with no Hushk is a wandering, aimless thing, more likely to stand or dig than fight. In a mob, with a Hushk behind it, it does not stop until the Hushk falls.

## What the Frontier Does

Every people that borders the Grukar deals with the Uk the same way, because the Uk is the same everywhere. Steadings near the forest are built inside a ditch and a palisade, stock is penned at night, and a horn or a beacon calls the neighbors when a raiding party is seen. A ditch is not enough by itself, because Uk dig, and a palisade with no stones at its foot is a palisade a raid goes under. Nobody takes a Grukar as a slave, because an Uk takes commands only in its colony's scent. An Uk kept from its nest stops eating, turns violent and dies within days. Nobody parleys with a party of Uk, because an Uk is deaf and cannot make terms; only a Sha with the party could carry them. The [[lore-varokhiclt|Varokh]] villages of Skathwald keep watches and walls and spend more labor on defense than on anything else. The hill levy at Áuldalon and the frontier garrisons of [[affiliation-kngdmldrth|Aldorath]] have learned the one rule every veteran teaches: kill the Hushk, and the Uk stop.

## Signs

- Narrow, pointed prints in mud, four to a stride, many of them together, in an orderly file.
- Stock gone from a fold in the night, the hurdles broken outward, and the guard dogs dead.
- A rank, musky smell on the edge of a wood, and fresh dung in a pile at a trail-side.
- Fresh spoil-heaps and dug earth at the edge of a forest, and a hole under a palisade nobody dug from inside.
- A pressure in the chest at night from a thrum too low to hear, and the ground knocking faintly underfoot.

## Combat Strategy

Uk fight in a mob under a Hushk's command, and the mob is their strength. They come on together, low and fast, rush from several sides when a Sha has planned it, dig under a wall when a Hushk sends them to, and press a target with numbers until it falls. They are strong for their size, and a blow of a digging claw is dangerous. They have no tactics of their own and no purpose of their own: a mob whose Hushk has been killed or has fled stops within moments, and the Uk stand, wander or turn for home, each by itself. One at a time, an Uk is no match for a trained soldier. They fight with mandibles and claws, with the plain competence they hatched with and never improved.

## Special Abilities

### Strength of Numbers

In a mob under a Hushk, Uk press harder and stand longer than any one of them would alone, and their coordinated rush can overwhelm trained soldiers by weight.

### Digger

An Uk digs through packed earth and turf faster than a man with a spade, and a party of Uk can undermine a palisade or open a gallery in a single night.

### Dark Sight and Ground Sense

It sees very well in darkness and feels footfalls through the ground at a distance.

### Stubborn

An Uk will now and then refuse a task outright, and nothing but a Hushk's goad or a Sha's coaxing moves it.

### Stops Without Leaders

When the Hushk driving a mob falls or flees, and nothing else tells the Uk what to do, they stop.

## Attributes

Strength
: 9-14 (1d6+8)

Endurance
: 10-13 (1d4+9)

Dexterity
: 6-9 (1d4+5)

Agility
: 5-8 (1d4+4)

Perception
: 9-12 (1d4+8)

Aura
: 3-6 (1d4+2)

Will
: 4-7 (1d4+3)

Reasoning
: 3-6 (1d4+2)

Creativity
: 4-7 (1d4+3)
