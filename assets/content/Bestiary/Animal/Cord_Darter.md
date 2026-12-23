---
shortcode: crddrtr
name: {full: Cord Darter}
type: being
subType: creature
description: "A hand-long, silver-banded fish of rivers, lakes and river mouths that Talimari bands release with a knotted cord to carry a count and a mark to the band that raised it, and that bands exchange at the gatherings."
tags: [animal]
data:
  packFolder: animals
  icon: sohl-none-icon-lorcpawprint
  category: talimari-animal
  templatePriority: null
  archetypes: []
  occupation: null
  lore: [flktalimari]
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
    str: 1d4+1
    end: 1d4+4
    dex: 1d4+3
    agl: 1d6+14
    per: 1d6+10
    aur: 1d4+5
    wil: 1d6+6
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 55}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 20}}
    - name: Nip
      type: skill
      system:
        shortcode: nip
        subType: combattechnique
        masteryLevelBase: 25
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: nip
          name: Nip
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 4, modifier: -2, aspect: piercing}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 3}
          - {name: Body, shortcode: bodyzone, probWeight: 5}
          - {name: Tail, shortcode: tailzone, probWeight: 2}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 8
          - name: Body
            shortcode: bodypart
            bodyZoneCode: bodyzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 8
        locations:
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 6
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Body
            shortcode: bodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 12
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 6
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
      weight: {base: 1, calc: "1"}
      reachBase: 0
      bodyScaleBase: 0.1
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 90
        leaguesPerWatch: 9
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

A flash of silver bands in the shallows beside the slate stone, there and gone, and then back, circling your boot. It is a fish no longer than your hand. Round its middle, where a belt would sit, is a loop of fine twisted cord, and at the loop hangs a short string with three knots in it and a bead of cut shell. The fish holds a moment in front of you, as if it were waiting to be read, and then it is gone down the stream.

# Dossier {#dossier}

The Cord Darter is the messenger animal of the river and lake bands of the [[being-talimari|Talimari]]: a hand-long, silver-banded fish of rivers, lakes and river mouths, small enough to pass through a weir and quick enough to cross a lake in a morning. A band hangs a short knotted cord on it and lets it go, and the darter takes the cord home, to the band that raised it ([[lore-tlmrrounds|Talimari Rounds and Transport]]). It is the one Talimari animal that works only in one direction. Whether darters are raised from spawn in a band's pools or caught young from the river is for the Game Master to decide.

## Presentation

A cord darter is about the length of a hand, narrow, with a flat head, large eyes and bright silver bands across a dark back. Its tail is long and forked. A darter on an errand wears a loop of twisted cord round its middle, tied so that it does not slow the fish, and a short string hangs from the loop with knots and a bead or two of cut shell on it.

## In the Land

It lives in rivers, lakes and the brackish channels of river mouths, in clear, quick water, and it is found in the feeder streams of [[place-eilissa|Lake Eilìssa]], in the lower [[place-vylarisrvr|River Vilaris]] and in the channels of [[place-vylarismths|the Mouths]]. The river bands, who carry word between the lake bands and the sea, keep most of them. A darter's home is where it was raised, and nothing else moves it.

## Key Behaviors

A darter swims fast and straight and keeps to cover, going from weed to rock to root. It returns, whatever the distance and whatever lies between, to the pool or reach where it was raised, and a darter that has been moved never settles. It takes the cord on its middle without fighting it. It is shy of boats, bright light and anything that moves over it.

## What the Talimari Do

At the spring gatherings, bands exchange darters, each handing the other young ones it has raised, so that a band holds another band's darters and sends word to that band by letting one go. The cord carries a count, a mark and a direction: how many, whose, which way. A cord holds no more than the knotted cord of a band's records holds, so a fine matter waits for a rider or for the next gathering. A band keeps another's darters only while the two are at peace. A band that returns a darter has broken with the other, and the darter goes home with an empty cord. Darters are lost to nets and in weirs, and a lost cord is a lost word, which bands lay at the door of the nearest village.

## Signs

- A flash of silver bands in clear, quick water, and a loop of cord round the fish's middle.
- A short cord with three or four knots and a bead of cut shell, in a boat's net or on a bank.
- A pool by a band's route where small, banded fish crowd, held there by a rope of weed across the outlet.
- A fisher's net torn in a channel the bands use, and a string of knots snagged in the mesh.

## At the Table

A cord darter does not fight. It flees, and it will bite a hand that holds it.

## Attack Methods

### Nip

The darter bites a hand that holds it, with teeth that break the skin and no more.

## Special Abilities

### Going Home

A darter finds its way back to the water it was raised in through any current, weir or lake, however far it has been taken.

### Carrying the Cord

A darter carries its cord without losing it for as long as the cord holds, and a loop of twisted cord is tied so that the fish can be neither slowed nor snagged.

## Attributes

Strength
: 2-5 (1d4+1)

Endurance
: 5-8 (1d4+4)

Dexterity
: 4-7 (1d4+3)

Agility
: 15-20 (1d6+14)

Perception
: 11-16 (1d6+10)

Aura
: 6-9 (1d4+5)

Will
: 7-12 (1d6+6)

Reasoning
: 5-8 (1d4+4)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **Netted words.** A band says a village's fishers have been netting darters in a channel the band uses and reading the cords, and says that each time the village's trade has gone to the band's rival. The headman says his fishers cannot read a cord and have never seen one.
2. **The empty cord.** A river band returns a lake band's darter without a cord, and the lake band, which trades with a village on the shore, asks the village whether the river band has broken with it before the village stocks for the spring.
3. **The darter that did not go home.** A fisher's boy netted a darter with a cord on it and has kept it in a basin for a week. His father has heard that a held darter means a stopped word and that the band that sent it knows, and he asks a party to carry it to the water it came from before the band comes to the village to ask.

:::

:::secret

- **Stopped.** A person who holds a darter, in a net, a basin or a hand, has stopped a word. Whether the band that sent it can tell that the word has not arrived is for the Game Master to decide.
- **Reading a cord.** Whether anyone outside the bands can read a cord is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: how word, goods and marriages travel along a band's routes

[[being-talimari|Talimari]]
: the people whose records the cord holds

[[skill-talimarilng|Talimari Pattern-Speech]]
: the speech a darter's cord stands for, in its plainest form
