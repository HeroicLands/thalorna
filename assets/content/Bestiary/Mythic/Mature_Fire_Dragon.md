---
shortcode: mtrfrdrg
name: {full: Mature Fire Dragon}
type: being
subType: creature
description: "A fire dragon of two to four centuries, twenty-four to thirty-six feet long, in the full of its strength: it holds its ground, keeps a household of Wyrmhands and a treasury, and chooses its fights."
tags: [mythic, image-needed]
data:
  packFolder: mythic
  icon: icon-faithtokendragonhead
  category: mythic
  templatePriority: null
  archetypes: []
  occupation: null
  lore: []
  homes: []
  affiliations: {}
  gender: null
  species: flkdragon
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
    str: 1d6+45
    end: 1d6+33
    dex: 1d4+5
    agl: 1d4+7
    per: 1d6+12
    snt: 1d4+1
    aur: 1d6+10
    wil: 1d6+16
    rea: 1d6+10
    cre: 1d6+8
    emp: 1d6+7
    elo: 1d6+10
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 48}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 36}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-snt, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 85}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 80}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 85}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 84}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 66}}
    - name: Bite
      type: skill
      system:
        shortcode: bite
        subType: combattechnique
        masteryLevelBase: 80
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: bite
          name: Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 6, modifier: 0}
          impactBase: {numDice: 1, die: 8, modifier: 19, aspect: piercing}
          lengthBase: 8
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, armorReduction: 3}
    - name: Claw
      type: skill
      system:
        shortcode: claw
        subType: combattechnique
        masteryLevelBase: 75
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: claw
          name: Claw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 12, modifier: 0}
          impactBase: {numDice: 1, die: 10, modifier: 18, aspect: edged}
          lengthBase: 7
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Tail
      type: skill
      system:
        shortcode: tail
        subType: combattechnique
        masteryLevelBase: 70
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: tail
          name: Tail
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 16, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 17, aspect: blunt}
          lengthBase: 9
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Breath
      type: skill
      system:
        shortcode: breath
        subType: combattechnique
        masteryLevelBase: 84
        combatCategory: missile
        impairedByRoles: [manipulator]
        strikeMode:
          type: missile
          shortcode: breath
          name: Breath
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 0, modifier: 0}
          impactBase: {numDice: 1, die: 4, modifier: 15, aspect: fire}
          projectileType: none
          maxVolleyMult: 1
          baseRangeBase: 60
          drawBase: 0
          traits: {breath: true, impactBands: 15 · 11 · 7}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 8}
          - {name: Forelegs, shortcode: forelegszone, probWeight: 8}
          - {name: Left Wing, shortcode: lwingzone, probWeight: 6}
          - {name: Torso, shortcode: torsozone, probWeight: 8}
          - {name: Right Wing, shortcode: rwingzone, probWeight: 6}
          - {name: Hindquarters, shortcode: hindqtrzone, probWeight: 8}
          - {name: Tail, shortcode: tailzone, probWeight: 6}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 10
          - name: Left Foreleg
            shortcode: lforelegpart
            bodyZoneCode: forelegszone
            roles: [locomotor, manipulator]
            canHoldItem: false
            probWeight: 1
          - name: Right Foreleg
            shortcode: rforelegpart
            bodyZoneCode: forelegszone
            roles: [locomotor, manipulator]
            canHoldItem: false
            probWeight: 1
          - name: Left Wing
            shortcode: lwingpart
            bodyZoneCode: lwingzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 10
          - name: Torso
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Right Wing
            shortcode: rwingpart
            bodyZoneCode: rwingzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 10
          - name: Left Hind Leg
            shortcode: lhindlegpart
            bodyZoneCode: hindqtrzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 1
          - name: Right Hind Leg
            shortcode: rhindlegpart
            bodyZoneCode: hindqtrzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 1
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: tailzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 10
        locations:
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: &a1 {blunt: 22, edged: 24, piercing: 23, fire: 21}
          - name: Neck
            shortcode: neckloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 7
            protectionBase: *a1
          - name: Left Foreleg
            shortcode: lforelegloc
            bodyPartCode: lforelegpart
            bleedingSusceptibility: medium
            amputability: medium
            shockValue: 3
            probWeight: 7
            protectionBase: &a2 {blunt: 22, edged: 24, piercing: 23, fire: 21}
          - name: Left Fore Foot
            shortcode: lfftloc
            bodyPartCode: lforelegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 3
            protectionBase: &a3 {blunt: 20, edged: 22, piercing: 21, fire: 19}
          - name: Right Foreleg
            shortcode: rforelegloc
            bodyPartCode: rforelegpart
            bleedingSusceptibility: medium
            amputability: medium
            shockValue: 3
            probWeight: 7
            protectionBase: *a2
          - name: Right Fore Foot
            shortcode: rfftloc
            bodyPartCode: rforelegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 3
            protectionBase: *a3
          - name: Left Wing
            shortcode: lwingloc
            bodyPartCode: lwingpart
            bleedingSusceptibility: none
            amputability: low
            shockValue: 1
            probWeight: 10
            protectionBase: &a5 {blunt: 16, edged: 18, piercing: 17, fire: 15}
          - name: Thorax
            shortcode: thoraxloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 7
            protectionBase: &a4 {blunt: 22, edged: 24, piercing: 23, fire: 21}
          - name: Abdomen
            shortcode: abdloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 3
            protectionBase: *a4
          - name: Right Wing
            shortcode: rwingloc
            bodyPartCode: rwingpart
            bleedingSusceptibility: none
            amputability: low
            shockValue: 1
            probWeight: 10
            protectionBase: *a5
          - name: Left Hind Leg
            shortcode: lhindlegloc
            bodyPartCode: lhindlegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 7
            protectionBase: &a6 {blunt: 22, edged: 24, piercing: 23, fire: 21}
          - name: Left Hind Foot
            shortcode: lhftloc
            bodyPartCode: lhindlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 3
            protectionBase: &a7 {blunt: 20, edged: 22, piercing: 21, fire: 19}
          - name: Right Hind Leg
            shortcode: rhindlegloc
            bodyPartCode: rhindlegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 7
            protectionBase: *a6
          - name: Right Hind Foot
            shortcode: rhftloc
            bodyPartCode: rhindlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 3
            protectionBase: *a7
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            bleedingSusceptibility: none
            amputability: medium
            shockValue: 1
            probWeight: 10
            protectionBase: {blunt: 20, edged: 22, piercing: 21, fire: 19}
      weight: {base: 3000, calc: "3000"}
      reachBase: 0
      bodyScaleBase: 2.61
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 65
        leaguesPerWatch: 4
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
      - medium: aerial
        feetPerRound: 190
        leaguesPerWatch: 16
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The mesa stands alone above the salt flat, and the scouts said it was empty. It is not. On its rim, against the white glare of the flat, lies a dragon, still as a carving: twenty-four feet of crimson and black scale, its wings folded like a cloak, its head resting on its forelegs. It has watched you cross the whole flat. When it lifts its head the air above it wavers with heat, and its eyes, deep orange and patient, move from one of you to the next and settle on the one at the back, the one with the water-skins. It does not roar. It yawns, showing teeth like spearheads, and the heat of its breath reaches you across a hundred yards of salt.

# Dossier {#dossier}

The Mature Fire Dragon is a dragon of two to four centuries that has grown up in fire country: twenty-four to thirty-six feet from snout to rump, with a wingspan of thirty-six to fifty feet, in the full of its strength and its cunning, with its ground held and its household gathered. Like every dragon ([[lore-flkdragon|Dragon Folk]]) it is mortal, with a soul of vast scale, and its instinctive channeling floods the magic round it and makes a mage's spells come apart in his hands. It was hatched in the centuries after the [Vilérian Republic]{.name data-type="affiliation/polity"} refused the dragons their dead, and it has heard from its elders, and from what it says its dead tell it, what was done. [[being-nalukkanul|Nal'uk K'anul]], of the badlands of [[place-chakultzklrgn|Ch'akul Tsa'kul]], is one.

## Presentation

A mature fire dragon is massive and heavily muscled, its scales thick, overlapping and dark, crimson going to black at the edges and along the spine, with a dull red glow between them when it is roused. Its wings are broad and powerful, strong enough to carry off a horse. Its tail is thick and scarred from centuries of fighting. Its head is long and heavy, crowned with backswept horns, and its eyes are deep orange and steady. The heat round it is fierce; vegetation wilts and water steams within sixty feet. It moves slowly when it chooses and very fast when it means to, and it makes no unnecessary sound.

## In the Land

A mature fire dragon holds a range of hot country, badlands, ash or volcanic hills, with lairs in several places and its treasury in the deepest of them. Its household of [[lore-flkwyrmhand|Wyrmhands]] lives in the galleries round its lair, its human clients in a village or a few camps at the edge of the range that pay tax to nobody else, and it chose its dying place long ago and keeps it secret. It hunts wild herds and the herds of people who are not its clients, and it takes what crosses its ground without leave. It tolerates no rival large enough to be one.

## Key Behaviors

A mature fire dragon is a strategist. It studies its prey before it strikes, chooses the weakest point, and strikes once, decisively. It holds grudges for centuries and seeks its revenge when the revenge will be complete. It speaks to its household in its own low voice, and through its seneschal to everyone else. It does not trust humans who are not its clients, and it does not forget that it has reason not to. It is preparing its death, slowly, and the store at its door grows with every year.

## What Its Household and Its Neighbors Do

A mature dragon's household does its talking. Its seneschal meets strangers at the edge of the range and decides whether the dragon hears of them, its traders sell what the household makes in the markets round the range, and its death-guards keep away from everyone. The peoples round the range cross it by the routes the household allows, or go far round it, and caravans that cross without leave cross in the season after the dragon has fed. A mage is turned back at the edge of the range, and one who will not turn is the dragon's business.

## Signs

- A mesa-top or ridge whose rocks are glazed and fused, as if from great heat.
- Bones of large animals, horses among them, at the foot of a cliff, and ash.
- A village at the edge of the badlands that pays tax to nobody, whose people go armed and work no magic.
- A heat-shimmer over a box canyon at dawn, before the sun is high.
- Caravan routes that go far round a stretch of country for no reason the land explains.

## Combat Strategy

A mature fire dragon chooses its fights. It strikes from the air out of the sun, takes the most dangerous enemy or the most valuable prey first, and does not waste breath on the rest until it must. It burns its enemies in their formation, scatters them, and picks them off. It uses its wings to batter and its tail to sweep men off ledges. It retreats from a fight it is losing, deliberately, and comes back when the odds are better, and it remembers the faces. It knows the tricks men use against dragons and has seen most of them.

## Attack Methods

### Bite

The jaws close with crushing force, severing limbs and crushing armor, and the dragon shakes and flings what it holds.

### Claw

The forefeet rake in combination, each claw piercing armor, and the dragon pins a victim under one foot while it strikes with the other.

### Tail

The heavy tail sweeps in a wide arc that knocks several men down at once, or crushes one, and throws men off ledges and walls.

### Breath

It breathes a spreading gout of flame thirty feet long, hot enough to melt stone, that sets every combustible alight. It paces its breath and can breathe many times before it tires.

## Special Abilities

### Wing Buffet

It snaps its wings outward and the blast of air knocks everyone near it off their feet, scatters a formation and blows out torches.

### Flight

A powerful flier, it can carry off a horse and fight in the air for as long as it chooses.

### Armored Scales

Its scales are all but proof against ordinary weapons; it takes enchanted weapons or great force to hurt it.

### Heat Aura

The air within sixty feet is fiercely hot. Plants wilt, water steams away, and those who stay near tire quickly and burn.

### Draconic Presence

Within sixty feet, intelligent creatures feel its overwhelming power as dread, and horses and dogs panic.

### Fire Immunity

Fire does not harm it.

### Unraveling Presence

Its channeling floods the currents of magic round it, and a mage near it finds his workings coming apart: spells misfire, wards fail, and partly channeled power discharges wildly, often on the mage.

## Attributes

Strength
: 46-51 (1d6+45)

Endurance
: 34-39 (1d6+33)

Dexterity
: 6-9 (1d4+5)

Agility
: 8-11 (1d4+7)

Perception
: 13-18 (1d6+12)

Scent
: 2-5 (1d4+1)

Aura
: 11-16 (1d6+10)

Will
: 17-22 (1d6+16)

Reasoning
: 11-16 (1d6+10)

Creativity
: 9-14 (1d6+8)

Empathy
: 8-13 (1d6+7)

Eloquence
: 11-16 (1d6+10)
