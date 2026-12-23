---
shortcode: bdbrr
name: {full: Bed Borer}
type: being
subType: creature
description: "A hand-long whelk of the coasts that bores through the shells of the shellfish beds Talimari bands tend and eats the animals inside, so that a bed it reaches goes barren within a season."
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
    dex: 1d4+2
    agl: 1d4+1
    per: 1d6+6
    aur: 1d4+3
    wil: 1d6+6
    rea: 1d4+2
    cre: 1d4+1
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 4}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 4}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 3}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 50}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 25}}
    - name: Boring Drill
      type: skill
      system:
        shortcode: drill
        subType: combattechnique
        masteryLevelBase: 30
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: drill
          name: Boring Drill
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 4, modifier: -1, aspect: piercing}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Shell, shortcode: shellzone, probWeight: 5}
          - {name: Head, shortcode: headzone, probWeight: 2}
          - {name: Foot, shortcode: footzone, probWeight: 3}
        parts:
          - name: Shell
            shortcode: shellpart
            bodyZoneCode: shellzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 6
          - name: Foot
            shortcode: footpart
            bodyZoneCode: footzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
        locations:
          - name: Shell
            shortcode: shellloc
            bodyPartCode: shellpart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 3
            probWeight: 12
            protectionBase: {blunt: 4, edged: 3, piercing: 2, fire: 1}
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Foot
            shortcode: footloc
            bodyPartCode: footpart
            isStumble: true
            bleedingSusceptibility: medium
            amputability: none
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
        feetPerRound: 5
        leaguesPerWatch: 1
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

The cockles of the bed lie open on the sand with nothing in them, a whole row, and each has a clean round hole punched through the shell a finger's width from the hinge. At the end of the row, a dull gray whelk as long as your hand is settled on a living cockle, its foot gripping the shell and its head worked down into the hole. Nothing in the bed is moving.

# Dossier {#dossier}

The Bed Borer is the pest of the shellfish beds that the [[being-talimari|Talimari]] tend: a hand-long whelk of the coasts that bores a round hole through a shell and eats what lives inside, so that a bed it reaches goes barren within a season ([[lore-tlmrgrnds|Talimari Tended Grounds]]). It is not a creature anyone fears for their life. It is the creature that ends a band's season when it comes to a bed.

## Presentation

A bed borer is a sea snail about the length of a hand, with a thick, dull gray, spiral shell ridged along its whorls and a pale, muscular foot. Its head ends in a short proboscis tipped with a rasping tongue, and it uses it to cut a perfect round hole, a finger's width across, in a shell. A shell with such a hole in it is a bed borer's work.

## In the Land

It lives on the rock, sand and mud of the coast and the shallow banks off river mouths, wherever the shellfish are. The beds of the outer lagoons of [[place-vylarismths|the Mouths]], the banks along [[place-vylarianse|the Vilérian Sea]] and the lagoons of [[place-seloweislnds|the Selowe Islands]] all hold it, and a bed it has reached is known by the holes. It spreads from bed to bed along a coast over a few seasons.

## Key Behaviors

A borer settles on a shellfish, rasps through the shell and eats the animal, then goes on to the next. It breeds in the bed it has emptied, and the young are small, gray and few at first and more with each season. It is slow, and a bed it has reached may be picked clean of it, by hand, if the picking is done in the first season.

## What the Talimari Do

Every band that has a bed picks borers off it by hand at every tide through the season, and drops them on the bank above the tide-line, where they die. A band does not use fire or poison, because it cannot and because the water is its home. A bed gone barren is a bed lost, and a band that has lost its bed takes from its neighbor's, so a borer in one band's bed is a quarrel with another. Bands accuse each other of putting borers on their beds, and nobody has shown it done. Human oyster-layers on the same coast lose beds to the borer as the bands do. Where a village's lay lies beside a band's bed, the band's picking keeps both cleaner than either would be alone, and some villages pay the band in steel for the tide-keeping.

## Signs

- Cockles, clams or oysters lying open on a bed with a round hole near the hinge of each shell.
- A hand-long gray whelk with a spiral shell and its head worked into a shell.
- A heap of gray shells, dead and drying, on the bank above the tide-line below a band's bed.
- A Talimari wading a bed at every tide with a basket on its arms.
- A band that moves onto a neighbor's bed in the autumn.

## At the Table

A bed borer is a pest and not a fighter. It will not attack a person. Its drill bites a hand that holds it, shallowly, and the bite is the whole of its defense. A bed it has reached is the danger, and it is dealt with by hands, by tide and by weeks of work.

## Attack Methods

### Boring Drill

The rasping tongue cuts a small round hole in whatever the borer is set on, and the hand that holds one feels it.

## Special Abilities

### Boring Through Shell

A borer cuts a clean round hole through a shell as thick as a thumb in a tide, and so reaches the animal inside.

### Spreading

Its young settle in the bed it has emptied and move out along the coast to the next, and a bed it has reached grows more of it each season.

## Attributes

Strength
: 2-5 (1d4+1)

Endurance
: 5-8 (1d4+4)

Dexterity
: 3-6 (1d4+2)

Agility
: 2-5 (1d4+1)

Perception
: 7-12 (1d6+6)

Aura
: 4-7 (1d4+3)

Will
: 7-12 (1d6+6)

Reasoning
: 3-6 (1d4+2)

Creativity
: 2-5 (1d4+1)

## Plot Hooks

:::secret {title="Hooks"}

1. **Seeded.** A band's best bed was bored through in one season, and the band says its neighbor put the borers there, and has told the neighbor's elders so in the movement-speech. Nobody has shown it done, and the band will go to the neighbor's bed in the autumn.
2. **The clean bed.** A village's oyster-lay is bored through, and the bed of the band beside it is clean. The headman wants to know how the band keeps it so, and the band wants steel for a share of the tide-keeping.
3. **A bed worth a war.** Two bands have moved onto the same neighbor's bed after losing their own, and the neighbor has asked a party to count the shells on it and say who has taken how many.

:::

:::secret

- **A later season.** Whether picking after the first season can clear a bed is for the Game Master to decide.
- **The seeding.** Whether a band has ever put borers on another's bed is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrgrnds|Talimari Tended Grounds]]
: the shellfish beds a band tends by rule, and what happens to a bed that is lost

[[being-talimari|Talimari]]
: the people whose beds it ends

[[place-vylarismths|The Mouths]]
: the outer lagoons whose beds a band keeps
