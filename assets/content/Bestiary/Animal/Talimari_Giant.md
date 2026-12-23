---
shortcode: talimarignt
name: {full: Talimari Giant}
type: being
subType: creature
description: "A ten-armed beast of the open water, kin to the Talimari and many times larger, without speech, bands or craft, whose arms come over a ship's rail and pull it down by the stern."
tags: [animal]
data:
  packFolder: animals
  icon: icon-delapouiteperson
  category: animal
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
    str: 1d6+38
    end: 1d6+30
    dex: 1d6+5
    agl: 1d6+6
    per: 1d6+11
    aur: 1d4+7
    wil: 1d6+12
    rea: 1d4+5
    cre: 1d4+3
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 41}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 33}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 5}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 45}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 85}}
    - name: Arm Crush
      type: skill
      system:
        shortcode: armcrush
        subType: combattechnique
        masteryLevelBase: 60
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: armcrush
          name: Arm Crush
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 14, aspect: blunt}
          lengthBase: 10
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Reaching Arm
      type: skill
      system:
        shortcode: reacharm
        subType: combattechnique
        masteryLevelBase: 55
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: reacharm
          name: Reaching Arm
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 10, aspect: blunt}
          lengthBase: 25
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Mantle, shortcode: mantlezone, probWeight: 4}
          - {name: Head, shortcode: headzone, probWeight: 2}
          - {name: Arms, shortcode: armszone, probWeight: 4}
        parts:
          - name: Mantle
            shortcode: mantlepart
            bodyZoneCode: mantlezone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 8
          - name: Left Working Arms
            shortcode: lwrkarmspart
            bodyZoneCode: armszone
            roles: [manipulator, locomotor]
            canHoldItem: false
            probWeight: 5
          - name: Right Working Arms
            shortcode: rwrkarmspart
            bodyZoneCode: armszone
            roles: [manipulator, locomotor]
            canHoldItem: false
            probWeight: 5
          - name: Left Reaching Arm
            shortcode: lrcharmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: false
            probWeight: 2
          - name: Right Reaching Arm
            shortcode: rrcharmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: false
            probWeight: 2
        locations:
          - name: Mantle
            shortcode: mantleloc
            bodyPartCode: mantlepart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 14
            protectionBase: {blunt: 4, edged: 2, piercing: 1, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: mantlepart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Eye
            shortcode: leyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Eye
            shortcode: reyeloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Arm Ring
            shortcode: armringloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Working Arms
            shortcode: lwrkarmsloc
            bodyPartCode: lwrkarmspart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 4, edged: 2, piercing: 1, fire: 0}
          - name: Right Working Arms
            shortcode: rwrkarmsloc
            bodyPartCode: rwrkarmspart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 4, edged: 2, piercing: 1, fire: 0}
          - name: Left Reaching Arm
            shortcode: lrcharmloc
            bodyPartCode: lrcharmpart
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 4, edged: 2, piercing: 1, fire: 0}
          - name: Right Reaching Arm
            shortcode: rrcharmloc
            bodyPartCode: rrcharmpart
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 4, edged: 2, piercing: 1, fire: 0}
      weight: {base: 20000, calc: "20000"}
      reachBase: 0
      bodyScaleBase: 2.5
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 100
        leaguesPerWatch: 12
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

The wind has dropped, the sails hang, and there is no land in sight in any direction. The water off the stern swells without a wave to raise it. Then an arm comes over the rail, as thick as the mast, and a second beside it, and a third on the other quarter. They do not grope; they take hold. The deck tilts under your feet toward the stern, and the arms begin to pull.

# Dossier {#dossier}

The Talimari Giant is the beast of the sailors' tales of arms in open water: a ten-armed animal kin to the [[being-talimari|Talimari]], many times larger, without speech, without bands and without craft ([[lore-flktalimari#giants|Talimari Folk]]). It ranges the open water and pulls down whole ships. It is not the eight-armed [[being-gntoctps|Giant Octopus]] of the deep channels, which keeps a den and takes a small boat. The ports call it a giant, and to a crew that has seen arms come out of the water it and the Talimari are the same thing.

## Presentation

The giant has ten arms like the Talimari, and the arms that come over a ship's rail are as thick as a mast. No account a crew brings home gives more of it than the arms, the swell where it rises and the ship going down by the stern. The figures on this note set its full length at about sixty feet and its weight at about ten tons, for play.

## In the Land

It is met in open water, far from any coast. Sailors of [[place-vylarianse|the Vilérian Sea]] tell of it, the [[lore-seloweclt|Selowe]] tell of arms as thick as a mast coming up over the outrigger in the deep water between [[place-seloweislnds|their islands]] and of canoes that did not come home, and becalmed crews in [[place-dldrmsea|the Doldrum Sea]] see arms at the weed-line and cannot say whether they have seen a Talimari band or a giant.

## Key Behaviors

It comes up under a ship in open water, takes hold of the rail with its arms and pulls the ship down by the stern. The Talimari know it and do not agree what to do about it. Some bands fear it, and some avoid the waters it hunts. Some, sailors say, drive it against ships, and the Talimari who deal with humans neither confirm nor deny it. Some Selowe navigators say a band can keep it off a canoe, or drive it at one, and no band has said which.

## What the Ports Do

A harbor that hears of a ship lost to arms in the night pays for nets and spears to clear its river mouth, and clears it of whatever it catches there. The giant ranges the open water, and what the nets and spears of a river mouth catch are Talimari. The confusion costs the Talimari dearly.

## Signs

- A swell on flat water with no wind to raise it.
- A ship overdue on an open-water crossing, and a crew in the next ship in that speaks of arms in the water.
- Arms at the weed-line of a calm, which may be a Talimari band or a giant.

## At the Table

A giant is a disaster that befalls a ship, not a fight a crew wins at the rail. Its arms come over the rail from water no crew can reach into, and the ship goes down by the stern. A crew that sees the arms has the moments before the deck tilts too far: to cut at the arms that hold the rail, to take to the boats, or to have a Talimari band with it that knows the beast.

## Attack Methods

### Arm Crush

A working arm closes on the rail, a mast, a boat or a person and crushes. Several arms take hold at once, and the Arm Crush combat technique on this note gives the values of each.

### Reaching Arm

A reaching arm comes over the rail from far below and takes hold at a long reach, and the Reaching Arm combat technique on this note gives its values.

## Special Abilities

### Pulling a Ship Down

With its arms on the rail it pulls a large ship down by the stern. A ship it holds goes under unless the arms are cut free or let go.

### What It Lacks

It has no speech, no band and no craft. It cannot be bargained with, and it holds no ground a crew can avoid by asking leave.

## Attributes

Strength
: 39-44 (1d6+38)

Endurance
: 31-36 (1d6+30)

Dexterity
: 6-11 (1d6+5)

Agility
: 7-12 (1d6+6)

Perception
: 12-17 (1d6+11)

Aura
: 8-11 (1d4+7)

Will
: 13-18 (1d6+12)

Reasoning
: 6-9 (1d4+5)

Creativity
: 4-7 (1d4+3)

## Plot Hooks

:::secret {title="Hooks"}

1. **Clearing the nursery.** A ship went down off a river mouth, the crew of the next ship in speak of arms in the water, and the port is fitting out boats to clear the nursery with nets and spears. The band of the river mouth knows it did not sink the ship and has no way to make the port believe it.
2. **A pilot for the crossing.** A merchant who has lost one ship to arms on an open-water crossing wants a Talimari pilot band to bring the next one across, and the only band that takes the work is one whose kin are said to drive the giants against ships.
3. **The canoe that came home.** A Selowe canoe came through the deep water between the islands behind a Talimari band while arms rose off its outrigger and went down again, and its steersman wants to know whether the band kept the giant off or brought it.

:::

:::secret {title="What beats it"}

- **Staying out of open water.** Every account of the giant comes from open water. None places it in a river mouth, a harbor or the deep channels where the Giant Octopus keeps its den.
- **The bands that know it.** Some bands avoid the waters it hunts, so those bands know where it hunts. A ship whose Talimari pilot comes from such a band can be taken round those waters.
- **What the bands are said to do.** Sailors say some bands drive the giants against ships, and Selowe navigators say a band can keep one off a canoe. No band has confirmed either, and whether any band can lead the giants is something the Talimari keep closed. The Game Master decides what is true.
- **Cutting free.** A ship goes under only while the arms hold it. An arm cut through, or a giant hurt badly enough to let go, gives the ship back.

:::

## See Also

[[lore-flktalimari#giants|Talimari Folk]]
: the giants, and what the bands make of them

[[being-talimari|Talimari]]
: the people of the water, kin to the giant

[[being-gntoctps|Giant Octopus]]
: the eight-armed beast of the deep channels, which keeps a den and takes small boats

[[lore-seloweclt|Selowe]]
: the sea-road people, who tell of arms over the outrigger

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: the routes some bands bend round the waters the giants hunt
