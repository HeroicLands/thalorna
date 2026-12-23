---
shortcode: wrdeel
name: {full: Ward Eel}
type: being
subType: creature
description: "A thick, dark eel of eight feet that Talimari bands keep in stone-walled pools beside their shellfish beds, weirs and nurseries to strike at what comes near, and the one animal of the Talimari that some villages keep."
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
    str: 1d6+13
    end: 1d6+13
    dex: 1d4+3
    agl: 1d6+9
    per: 1d6+9
    aur: 1d4+5
    wil: 1d6+10
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 60}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 45}}
    - name: Gripping Bite
      type: skill
      system:
        shortcode: grip
        subType: combattechnique
        masteryLevelBase: 52
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: grip
          name: Gripping Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 3, aspect: piercing}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, clench: true}
    - name: Eel Coil
      type: skill
      system:
        shortcode: coil
        subType: combattechnique
        masteryLevelBase: 48
        combatCategory: melee
        impairedByRoles: [core]
        strikeMode:
          type: melee
          shortcode: coil
          name: Eel Coil
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 1, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, constrict: true, impTA: 4}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 3}
          - {name: Body, shortcode: bodyzone, probWeight: 6}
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
            roles: [core, locomotor]
            canHoldItem: false
            probWeight: 12
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 4
        locations:
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Gills
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 2
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Neck
            shortcode: neckloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Fore Body
            shortcode: forebodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 8
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Mid Body
            shortcode: midbodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 8
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Hind Body
            shortcode: hindbodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 6
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 2, edged: 1, piercing: 1, fire: 0}
      weight: {base: 180, calc: "180"}
      reachBase: 0
      bodyScaleBase: 1.1
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 60
        leaguesPerWatch: 6
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

Beside the stake wall of the shellfish bed the water is still, and dark, and deeper than the bed it guards. A hollow has been scooped under the wall, lined with stones, and something in it moves when your shadow crosses the water: a dark coil as thick as a thigh, slowly, and then a head rising, flat, with small pale eyes and a mouth that opens a little way and closes. It does not strike. It has seen that you have not come over the wall.

# Dossier {#dossier}

The Ward Eel is the guard animal of the [[being-talimari|Talimari]]: a thick, dark eel of about eight feet that a band keeps in a stone-walled hollow beside a shellfish bed, a weir or a nursery, to strike at what comes near the thing it guards ([[lore-tlmrgrnds|Talimari Tended Grounds]]). Lake bands, river bands and ocean bands keep it alike. It is the one animal of the Talimari that some villages that trade with a band keep for themselves. Whether wards are raised from elvers in a band's pools or taken full-grown from the river is for the Game Master to decide.

## Presentation

A ward eel is about eight feet long and as thick as a man's thigh at the middle, dark olive-brown above and a dirty yellow beneath, with a long dorsal fin that runs the length of the back and a flat head with small pale eyes. The mouth is wide and holds rows of small, hooked teeth. The skin is slimed, and the animal smells of mud.

## In the Land

It lives in mud and gravel, in holes under banks and stones, in rivers, in the lakes they drain, and in the brackish channels and mud-flats of the coast. Bands keep wards at the beds of the shallows of [[place-vylarismths|the Mouths]] and at the weirs the lake band of [[place-eilissa|Lake Eilìssa]] keeps on its feeder streams. A ward is found where there is a thing worth guarding and a hollow to guard it from.

## Key Behaviors

An eel lies in its hollow in the day and goes out to feed at night, but a ward is fed at its hollow and seldom goes far from it. It strikes at what comes within its reach, and holds on with its teeth and coils to hold what it has bitten. It is patient, and it will lie in a hollow for days waiting for a thing to come within reach. In a flood, when the water over the wall rises, a ward is free to go.

## What the Talimari Do

A band digs a hollow beside the bed, the weir or the nursery it guards, lines it with stones and sets a ward in it, and feeds the ward from the band's own catch at the hollow's edge, so that it knows the hand and the smell of the band. A band says its wards know its own. Some say they do not, and keep a stake wall between any child of the band and the pool. A loose eel is nobody's, and floods let eels out of their hollows, so a band whose ward has gone says nothing of the ward and watches the water. A band will sell a young ward to a village that has traded with it for generations, for steel, to guard the village's weir, and it is the only animal the Talimari sell.

## Signs

- A stone-lined hollow in the mud beside a stake wall, with a smear of slime on the rim.
- A dark, thick coil under a bank that does not move when a boat goes over.
- Fish heads and shell laid in a line at a hollow's edge, fresh each morning.
- A net torn from its stakes near a band's bed, with a coil of slime across the mesh.
- A ring of small, hooked teeth marks in the leg of a man who was wading.

## At the Table

A ward eel is a patient ambusher. It strikes at whatever comes within its reach, takes hold with its teeth and coils round the limb it has hold of.

## Attack Methods

### Gripping Bite

The wide mouth closes on a limb and holds, and the hooked teeth hold harder the more the limb pulls.

### Eel Coil

The body winds round whatever the eel has bitten and squeezes, so that a limb that has been caught cannot be drawn out.

## Special Abilities

### Lying in Wait

A ward eel lies still in its hollow for as long as it takes, and it shows no more of itself than its eyes until its prey is in reach.

### Slimed Skin

The skin is coated in slime, and a hand or a weapon that slides on it can find no hold.

## Attributes

Strength
: 14-19 (1d6+13)

Endurance
: 14-19 (1d6+13)

Dexterity
: 4-7 (1d4+3)

Agility
: 10-15 (1d6+9)

Perception
: 10-15 (1d6+9)

Aura
: 6-9 (1d4+5)

Will
: 11-16 (1d6+10)

Reasoning
: 5-8 (1d4+4)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **A loose eel.** A village's boy was bitten at the ford, and the headman says it was a band's ward let out by the spring flood. The band says it has lost no ward and the eel is nobody's, and wants the village to say so before the spring gathering.
2. **The village's ward.** A village that bought a young ward from a band for its weir says the ward has bitten a band's pilot at the wet steps below the weir. The band says it sold the eel to guard the weir and nothing else, and the pilot's family wants a price for the bite.
3. **The stake wall.** A child of a band has gone into the water by a ward's hollow, and the band's elders will not say whether it was taken. They ask a party to find the child, with an eel they cannot go near.

:::

:::secret

- **Out of its hollow.** A ward eel is at a disadvantage out of its hollow and in the open, where it has no wall to fight from.
- **The coil.** An eel that has taken hold does not let go for a wound. It lets go when it is killed.
- **The hand.** Whether a ward knows its band's hand and smell is for the Game Master to decide.
  :::

## See Also

[[lore-tlmrgrnds|Talimari Tended Grounds]]
: the beds, weirs and nurseries a ward guards

[[being-talimari|Talimari]]
: the people who keep it

[[place-vylarismths|The Mouths]]
: a river mouth whose beds a band guards
