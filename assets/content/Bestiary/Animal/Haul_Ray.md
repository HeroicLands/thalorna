---
shortcode: hlray
name: {full: Haul Ray}
type: being
subType: creature
description: "A broad, flat ray of the sand and mud bottoms that ocean bands of the Talimari harness to tow sledges and net-frames along the sea floor, and that crushes shellfish from any bed it crosses."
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
    str: 1d6+22
    end: 1d6+18
    dex: 1d4+3
    agl: 1d6+5
    per: 1d6+9
    aur: 1d4+6
    wil: 1d6+8
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 25}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 21}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 70}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 50}}
    - name: Crushing Bite
      type: skill
      system:
        shortcode: crush
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: crush
          name: Crushing Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 3, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Wing Buffet
      type: skill
      system:
        shortcode: buffet
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: buffet
          name: Wing Buffet
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 2, aspect: blunt}
          lengthBase: 2
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Body, shortcode: bodyzone, probWeight: 5}
          - {name: Head, shortcode: headzone, probWeight: 2}
          - {name: Wings, shortcode: wingszone, probWeight: 4}
          - {name: Tail, shortcode: tailzone, probWeight: 1}
        parts:
          - name: Body
            shortcode: bodypart
            bodyZoneCode: bodyzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 8
          - name: Left Wing
            shortcode: lwingpart
            bodyZoneCode: wingszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
          - name: Right Wing
            shortcode: rwingpart
            bodyZoneCode: wingszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 2
        locations:
          - name: Body
            shortcode: bodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 12
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Underside
            shortcode: undersideloc
            bodyPartCode: bodypart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 4
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 5
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Gill Slits
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Wing
            shortcode: lwingloc
            bodyPartCode: lwingpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Right Wing
            shortcode: rwingloc
            bodyPartCode: rwingpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            bleedingSusceptibility: low
            amputability: high
            shockValue: 1
            probWeight: 3
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
      weight: {base: 1200, calc: "1200"}
      reachBase: 0
      bodyScaleBase: 1.6
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 45
        leaguesPerWatch: 5
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

Over the clear sand below the boat a patch of the bottom lifts and glides. It is a ray, broad as a cart is long, drab on the back and pale beneath, and a harness of braided cord runs across its shoulders to a sledge of woven weed that skids behind it piled with nets. Beside the ray a Talimari the color of the sand keeps one arm on the harness cord, and neither of them looks up.

# Dossier {#dossier}

The Haul Ray is the beast of burden of the ocean bands of the [[being-talimari|Talimari]]: a broad ray of the sand and mud bottoms that tows sledges, net-frames and bundles of cut weed along the sea floor in a harness of cordage ([[lore-tlmrrounds|Talimari Rounds and Transport]]). A wild ray is a shellfish-eater that lies buried and is seen by almost nobody. A harnessed one is what an ocean band moves its goods with, and it is the animal a band is least willing to part with. Whether a band breeds its rays or takes them young from the sand is for the Game Master to decide.

## Presentation

A haul ray is about fourteen feet across the wings and flat as a table, drab gray-brown on the back and pale on the underside. Its small eyes and breathing slits sit on top of the head, and its broad, plated mouth sits underneath. The tail is long and thin and carries no sting. A harnessed ray wears a collar of braided cordage behind the head and a pair of traces of the same cord, and the back is rubbed bare in two stripes where the traces run.

## In the Land

It keeps to sand and mud bottoms in shallow water, on the banks off river mouths and along the coasts of [[place-vylarianse|the Vilérian Sea]] and [[place-batarengulf|the Gulf of Bataren]], and the ocean bands of those waters keep it. A wild ray wants a bottom soft enough to bury itself in and shellfish beds to feed on, so it is found where the Talimari tend their grounds ([[lore-tlmrgrnds|Talimari Tended Grounds]]). Fishers of the coast know it only by the furrows it leaves.

## Key Behaviors

Wild, it lies buried with only its eyes and slits showing and takes shellfish that it crushes between its mouth plates, moving on when a patch is empty. Harnessed, it draws a loaded sledge at a slow, steady glide a hand's breadth above the bottom, stops when the sledge catches and does not back. A ray fights only when it is cornered or hurt, and then it beats with its wings and crushes with its mouth.

## What the Talimari Do

A band harnesses a ray with the cordage it makes for everything else and walks beside it, a handler keeping an arm on the trace. A band that keeps rays keeps them off its own beds, because a ray in a shellfish bed eats a season's harvest, and feeds them on beds it has left to rest. A ray loosed in a neighbor's bed is an act of war, and bands that have lost a bed in that way count the loss in steel. A band does not leave a ray standing alone in harness. Its lanes run along the cairn-marked trails of a band's round, and moving a cairn is a declaration of war.

## Signs

- Two broad, parallel furrows in the sand with a deeper line between them, running straight for a long way.
- A patch of bottom that lifts and moves while the sand around it stays still.
- Crushed shell scattered over a shellfish bed that was whole the day before.
- A length of braided weed cord caught in a net hauled up from the banks.
- A cairn of stones on the bottom with a band's mark on it, beside the furrows.

## At the Table

A haul ray is a draft animal and a poor fighter. It breaks away from a threat, and it fights only when something has hold of it or hems it in.

## Attack Methods

### Crushing Bite

The plated mouth on the underside closes on whatever is held against the bottom, and it is made to break shell.

### Wing Buffet

A wing sweeps up and over against whatever is beside the ray, a heavy blow with the flat of the wing.

## Special Abilities

### Harness Pull

Harnessed to a sledge, a haul ray draws a load across the bottom that a boat's crew could not move, at a steady pace and for hours together.

### Buried on the Bottom

A ray lying in the sand shows only its eyes, and the sand colors the back, so a diver passes within an arm's length without seeing it.

## Attributes

Strength
: 23-28 (1d6+22)

Endurance
: 19-24 (1d6+18)

Dexterity
: 4-7 (1d4+3)

Agility
: 6-11 (1d6+5)

Perception
: 10-15 (1d6+9)

Aura
: 7-10 (1d4+6)

Will
: 9-14 (1d6+8)

Reasoning
: 5-8 (1d4+4)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **The eaten bed.** A band's resting bed was stripped of shellfish in one night, a furrow runs from it into a neighbor's water, and the band says the neighbor's ray did it. The band wants a witness from neither side who can read the furrows, before the autumn harvest and before it counts the loss in blood.
2. **The ray in harness.** A ray stands alone in harness in the shallows below a river mouth, its sledge empty. No band stands alone with its ray, and the harbor master wants to know whose it is before the nursery season closes his inner water.
3. **The sledge lane.** A harbor has dumped dredged stone across the sledge lane of a band, and the only way round for the band's ray lies across a cairn of another band, which has said what moving it means. The band asks the harbor master to clear its lane before the autumn harvest.

:::

:::secret

- **The traces.** A ray whose traces are cut goes to ground in the sand at once and stays there.
- **Handlers.** Only a Talimari who has handled the ray can quiet it.
- **Whose ray.** Where the collar cord carries a band's mark, a reader can say which band's ray it is. What the mark says is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: the routes, trails and portages a band's animals work

[[lore-tlmrgrnds|Talimari Tended Grounds]]
: the beds, traps and weirs a ray must be kept off

[[being-talimari|Talimari]]
: the people who harness it
