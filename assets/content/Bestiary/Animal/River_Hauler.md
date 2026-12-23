---
shortcode: rvrhlr
name: {full: River Hauler}
type: being
subType: creature
description: "A long, plated freshwater fish of the great rivers and lakes that river and lake bands of the Talimari harness to tow rafts and net-frames, and the one animal that pulls against a river's current."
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
    str: 1d6+20
    end: 1d6+22
    dex: 1d4+3
    agl: 1d6+6
    per: 1d6+8
    aur: 1d4+6
    wil: 1d6+9
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 23}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 25}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 35}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 55}}
    - name: Plated Ram
      type: skill
      system:
        shortcode: ram
        subType: combattechnique
        masteryLevelBase: 38
        combatCategory: melee
        impairedByRoles: [core]
        strikeMode:
          type: melee
          shortcode: ram
          name: Plated Ram
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 3, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Tail Lash
      type: skill
      system:
        shortcode: lash
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: lash
          name: Tail Lash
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
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Back Plates
            shortcode: backloc
            bodyPartCode: bodypart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 3
            probWeight: 8
            protectionBase: {blunt: 6, edged: 5, piercing: 4, fire: 0}
          - name: Flank
            shortcode: flankloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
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
            probWeight: 6
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Right Fin
            shortcode: rfinloc
            bodyPartCode: rfinpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 6
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 8
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
      weight: {base: 900, calc: "900"}
      reachBase: 0
      bodyScaleBase: 1.5
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 40
        leaguesPerWatch: 4
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

Brown water, a current that shoves at your pole, and a raft of lashed reeds going upstream against it with nobody poling. A long dark back breaks the surface ahead of the raft, ridged with plates like the bottom of a rotten boat, and a braided cord runs from a collar behind its head to the raft's bow. A Talimari lies along the reeds with its arms trailing in the water and does nothing at all.

# Dossier {#dossier}

The River Hauler is the animal that the river and lake bands of the [[being-talimari|Talimari]] harness to pull against a river's current: a long, heavy fish of the great rivers and the lakes they drain, plated down the back, that tows rafts of cut reed, net-frames and loaded sledges upstream where nothing else of the Talimari's will go ([[lore-tlmrrounds|Talimari Rounds and Transport]]). It is the animal that makes a river a road for the Talimari in both directions. Whether bands breed haulers or take them young from the river is for the Game Master to decide.

## Presentation

A river hauler is about twelve feet long, thick-bodied and slow to turn, with a row of horny plates down each side of the back and a flat, whiskered snout that roots in the mud. The back is dark brown and the belly pale. A harnessed hauler wears a collar of braided cord behind the gills, and the plates behind the collar are polished where the trace lies.

## In the Land

It lives in the deep reaches of rivers and in the deep water of lakes, over mud and gravel, and it is found in the lower [[place-vylarisrvr|River Vilaris]] and in the gray river of [[place-eilwith|Eilwìth]] and [[place-eilissa|Lake Eilìssa]]. The lake band of Lake Eilìssa goes down the gray river each spring and comes back up with its yearlings in the summer, and a hauler is what takes the yearlings and the band's goods up against the current. A river that has been walled across by a weir or a mill-dam stops the animals that cannot be lifted over, and a hauler is one.

## Key Behaviors

A hauler feeds on the bottom, rooting snails, worms and small fish out of the mud, and spends the daylight lying in the deepest water it can find. Harnessed, it works against the current with an even, patient stroke, stops at a snag and cannot back. It will not leap, and a barrier it cannot swim through or round stops it.

## What the Talimari Do

River bands harness haulers to tow the goods and marriages of the river, and a band that owns a hauler takes a toll for the passage of anyone else's goods behind it, the goods of other Talimari and a village's barges alike. Lake bands keep haulers for the long haul up the feeder streams and for the return from the sea. A band that has lost its hauler loses its way up the river, and it walks the portages or waits for another band to carry it. Bands cut gaps in weirs and sluices by night to let their haulers through, and the miller or the lord who owns the weir mends the gap by day.

## Signs

- A raft of reed or lashed timber moving upstream against the current with no pole or sail.
- A wake of brown mud, and a long ridged back that breaks the surface and goes under.
- Plates, as long as a man's hand and horny, lying in the mud of a bank where a hauler has rubbed.
- A fresh gap cut in the sluice of a weir, with a broad furrow in the mud below.
- A braided cord trailing from the bank to the water at a ford where a band has halted.

## At the Table

A river hauler is a draft animal and a bad fighter. It runs from trouble by diving and holds to the bottom, and in the water it is far too heavy to be shoved or hauled. It fights when it is boxed in against a weir or a bank, with its head and its tail. Its back plates turn a blade that strikes them.

## Attack Methods

### Plated Ram

The hauler drives its head and shoulders into whatever is in its way, a blow with the weight of a loaded raft behind it.

### Tail Lash

The long tail sweeps sideways against whatever is beside it and knocks boats over and swimmers under.

## Special Abilities

### Against the Current

A harnessed hauler holds a steady pull against a river in spate that a team of men on a towpath could not hold, and it keeps it up through a day.

### Plated Back

The horny plates on the back turn most blows aimed at the top of the animal.

## Attributes

Strength
: 21-26 (1d6+20)

Endurance
: 23-28 (1d6+22)

Dexterity
: 4-7 (1d4+3)

Agility
: 7-12 (1d6+6)

Perception
: 9-14 (1d6+8)

Aura
: 7-10 (1d4+6)

Will
: 10-15 (1d6+9)

Reasoning
: 5-8 (1d4+4)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **The gap in the sluice.** A band's hauler was found dead in the gap the band had cut in a weir the night before, wedged where the gap had been closed. The miller says the band broke his weir, and the band says the miller closed the gap on the animal.
2. **A toll on the hauler.** A river band has begun taking a toll from a village's barges for towing behind its haulers. The village headman says no toll was ever agreed and asks a party to find out which band set it, and whether the band that towed his barges last year is the same band.
3. **No way up.** A lake band's hauler has died, and the band cannot get its yearlings up a river that no other band will tow it on. It asks a village that trades with it for help, in the one thing the village has, a team of horses.

:::

:::secret

- **Belly and gills.** The plates cover the back and nothing else. Its belly and its gills are soft, and a blow from below finds them.
- **In the gap.** A hauler that is in a gap in a weir when the gap is closed in front of it is held there until it is cut free or dies.
  :::

## See Also

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: the routes up and down the rivers, and the portages between them

[[being-talimari|Talimari]]
: the people who harness it

[[place-eilissa|Lake Eilìssa]]
: the lake whose band comes back up the gray river with its yearlings
