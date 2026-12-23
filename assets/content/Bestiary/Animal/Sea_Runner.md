---
shortcode: searnr
name: {full: Sea Runner}
type: being
subType: creature
description: "A long, lean, silver-backed fish of the open sea that ocean bands of the Talimari ride across open water faster than a ship sails, kept in ones and twos and guarded as a band's most prized animal."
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
    str: 1d6+14
    end: 1d6+20
    dex: 1d4+3
    agl: 1d6+14
    per: 1d6+10
    aur: 1d4+6
    wil: 1d6+8
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 23}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 40}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 50}}
    - name: Slashing Bite
      type: skill
      system:
        shortcode: slash
        subType: combattechnique
        masteryLevelBase: 45
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: slash
          name: Slashing Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 2, aspect: edged}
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
          - name: Left Fin
            shortcode: lfinpart
            bodyZoneCode: bodyzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Right Fin
            shortcode: rfinpart
            bodyZoneCode: bodyzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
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
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Back
            shortcode: backloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 7
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Flank
            shortcode: flankloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 3
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Left Fin
            shortcode: lfinloc
            bodyPartCode: lfinpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Right Fin
            shortcode: rfinloc
            bodyPartCode: rfinpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 5
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 8
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
      weight: {base: 450, calc: "450"}
      reachBase: 0
      bodyScaleBase: 1.3
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 120
        leaguesPerWatch: 12
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

A silver line on the sea, far ahead of the ship and closing, with a white feather of spray behind it. It is a fish, long and lean, cutting the swell faster than any ship sails, and on its back, flat along the length of it, a Talimari is holding two lines of braided cord in the arms of its ring and showing the pale side of its mantle to the sun. The fish and its rider pass the ship's quarter without turning and are small again within a few breaths.

# Dossier {#dossier}

The Sea Runner is the riding animal of the ocean bands of the [[being-talimari|Talimari]]: a long, lean, silver-backed fish of the open sea, fast enough to carry a rider across open water far faster than any ship sails ([[lore-tlmrrounds|Talimari Rounds and Transport]]). It is rare, it is hard to keep, and a band that has one counts it among the things it will fight for. Whether runners are bred in captivity, taken young or only tamed grown is for the Game Master to decide.

## Presentation

A sea runner is about nine feet long and built as a blade: a narrow head with a long jaw of small, sharp teeth, a back of dark silver-blue, a pale belly, a stiff tall fin on the back and a crescent tail. A harnessed runner wears a loop of braided cord behind the gills and a pair of hand-lines that run back from the loop, and the scales behind the loop are scuffed in two bands where a rider's arms have held it.

## In the Land

It lives in open water far from any coast, and the ocean bands keep it where the banks are deep and the passages are long: [[place-dldrmsea|the Doldrum Sea]], the reaches round [[place-seloweislnds|the Selowe Islands]] and the deep water of [[place-surtasamdra|the Surta-samedra]]. Crews of ships becalmed in the Doldrum Sea tell of a silver line on the water that no ship could outrun.

## Key Behaviors

A runner swims fast and far, and hunts the shoals it passes on the way. It feeds hard and often, and an unfed runner is a runner that goes back to the open water. Harnessed, it takes a rider along its back and answers the lines on the rider's two arms, rolling, turning and slowing to them, and it will run until it has to feed. It rests badly, and it cannot be kept in a pen.

## What the Talimari Do

A band keeps one runner or two, never more, and feeds them from its own catch. A rider sends word that must beat a ship, carries a wounded Talimari to the river mouth in time for the gathering or runs ahead of the band's round to tell the grounds it is coming. A band that has a runner reaches the river mouth before the bands that do not. Raiding bands covet runners, and a runner taken is a feud between the two bands for as long as there is anyone to carry it on. A riderless runner is a rider lost.

## Signs

- A white feather of spray moving in a straight line across the open sea, faster than a ship.
- A silver fish shape beside a Talimari lying flat along its back.
- A fish lying along the bottom of a calm bay, fed by a Talimari from its own catch, with a loop of braided cord behind its gills.
- A fish lying in the shallows of a river mouth in spring with a loop of braided cord behind its gills and nobody near.
- A ship overtaken on open water by a rider that did not hail her, and a band waiting at her next landfall.

## At the Table

A runner is built to outrun trouble and does not stay for a fight. It will not wait for a ship to turn, and a boat cannot close with it. If it is held or boxed in against a rail or a net, it bites hard and twists and tries to cut its way out. The rider decides whether it fights, and a rider rarely wants it to.

## Attack Methods

### Slashing Bite

The long jaw snaps sideways at whatever holds the runner, and the teeth cut where they close.

## Special Abilities

### Open-Water Speed

A runner carries a rider across open water at a speed no ship under sail or oars holds for long, and it keeps the pace for as long as the rider can hold on.

### Answering the Lines

The runner turns, rolls and slows to the pull of its rider's lines, so that a rider holds its course by hand.

## Attributes

Strength
: 15-20 (1d6+14)

Endurance
: 21-26 (1d6+20)

Dexterity
: 4-7 (1d4+3)

Agility
: 15-20 (1d6+14)

Perception
: 11-16 (1d6+10)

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

1. **Who tells the bands.** A shipping house has been overtaken twice on open water by a rider on a runner, and each time the ship that followed met a band at the next landfall. The house's agent wants to know who in its ports tells the bands when a ship sails.
2. **The riderless runner.** A runner has followed a Selowe canoe for three days with no rider on it. The canoe's steersman wants to know whether it is a band's lost rider or a band's signal, and the band that would know has not come to the waterline.
3. **A runner for a season.** A war-band offers a ship's master a season's work in escort for a runner it has taken, and the band it was taken from has sent word by its reader that taking it is the start of a feud between the two bands.

:::

:::secret

- **Held.** A runner that is held tires quickly, because it has nothing in reserve.
- **Whose.** Whether the cord a runner wears carries its band's mark, and what that mark says, is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: the routes of the open sea and how a band keeps a rider

[[being-talimari|Talimari]]
: the people who ride it

[[place-dldrmsea|The Doldrum Sea]]
: the calms where crews see a silver line on the water
