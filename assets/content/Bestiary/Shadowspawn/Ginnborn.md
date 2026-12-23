---
shortcode: ginnborn
name: {full: Ginnborn, en: [The Children of the Void]}
type: being
subType: creature
description: "The dead who freeze on the black ice of Dvilgvatan and stand up again with ice in their limbs, which the Nordmen name the children of the void."
tags: [shadowspawn, image-needed]
data:
  packFolder: shadowspawn
  icon: icon-delapouiteperson
  category: shadowspawn
  templatePriority: null
  archetypes: []
  occupation: null
  lore: []
  homes: []
  affiliations: {}
  gender: null
  species: null
  age: null
  frame: null
  appearance:
    eye_color: null
    hair_color: null
    skin_color: null
    complexion: []
    extra_features: []
sohl:
  attrRollFormula: {str: 1d6+10, end: 1d4+13, dex: 1d4+3, agl: 1d4+3, per: 1d4+3, pal: 1d6+7}
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-pal, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-bflkgrab}
    - {model: sohl-sohl-skill-bflkheadbutt}
    - {model: sohl-sohl-skill-bflkkick}
    - {model: sohl-sohl-skill-limbblock}
    - {model: sohl-sohl-skill-press}
    - {model: sohl-sohl-skill-bflkpunch}
    - {model: sohl-sohl-skill-trip}
    - name: Frozen Grasp
      type: skill
      system:
        shortcode: fgrasp
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: fgrasp
          name: Frozen Grasp
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 2, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 1}
          - {name: Arms, shortcode: armszone, probWeight: 4}
          - {name: Torso, shortcode: torsozone, probWeight: 4}
          - {name: Legs, shortcode: legszone, probWeight: 6}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 1
          - name: Right Arm
            shortcode: rarmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
          - name: Left Arm
            shortcode: larmpart
            bodyZoneCode: armszone
            roles: [manipulator]
            canHoldItem: true
            probWeight: 2
          - name: Torso
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 4
          - name: Right Leg
            shortcode: rlegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
          - name: Left Leg
            shortcode: llegpart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 3
        locations:
          - name: Skull
            shortcode: skullloc
            bodyPartCode: headpart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 5
            probWeight: 500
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
          - name: Nose
            shortcode: noseloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Cheek
            shortcode: lcheekloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Cheek
            shortcode: rcheekloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Ear
            shortcode: learloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Ear
            shortcode: rearloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 15
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Mouth
            shortcode: mouthloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Jaw
            shortcode: jawloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 60
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Neck
            shortcode: neckloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 200
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Shoulder
            shortcode: rshldloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Upper Arm
            shortcode: rupaloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Elbow
            shortcode: relbloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Forearm
            shortcode: rfraloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Hand
            shortcode: rhandloc
            bodyPartCode: rarmpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Shoulder
            shortcode: lshldloc
            bodyPartCode: larmpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Upper Arm
            shortcode: lupaloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Elbow
            shortcode: lelbloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Forearm
            shortcode: lfraloc
            bodyPartCode: larmpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Hand
            shortcode: lhandloc
            bodyPartCode: larmpart
            bleedingSusceptibility: none
            amputability: high
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Thorax
            shortcode: thrxloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Abdomen
            shortcode: abdmnloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Pelvis
            shortcode: plvisloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Thigh
            shortcode: rthghloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Knee
            shortcode: rkneeloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Calf
            shortcode: rcalfloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Right Foot
            shortcode: rfootloc
            bodyPartCode: rlegpart
            bleedingSusceptibility: none
            amputability: medium
            shockValue: 2
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Thigh
            shortcode: lthghloc
            bodyPartCode: llegpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 3
            probWeight: 40
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Knee
            shortcode: lkneeloc
            bodyPartCode: llegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Calf
            shortcode: lcalfloc
            bodyPartCode: llegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 1
            probWeight: 30
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Foot
            shortcode: lfootloc
            bodyPartCode: llegpart
            bleedingSusceptibility: none
            amputability: medium
            shockValue: 2
            probWeight: 20
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
      weight: {base: 150, calc: "150"}
      reachBase: 0
      bodyScaleBase: 1.17
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 30
        leaguesPerWatch: 2
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The ice at the shore is gray and holds your bootprints. Past the last of the shore ice it turns black, and the stars above it are fewer. Far out a figure stands with its face turned down, and it has not moved since you first saw it. As you come nearer you see a traveler's coat stiff with rime, and a hand at its side that is no longer a hand but a shape of clear ice with the fingers still bent. The face is the face of someone who was alive this winter.

# Dossier {#dossier}

The Ginnborn are the dead of [[place-dvilgvatan|Dvilgvatan]], the lake of black ice on the burned ground north of [[place-driskborg|Draskborg]]: travelers, raiders and refugees who died on the ice and stood up again. The Nordmen who know the lake call them Ginnborn, the children of the void, from the _ginn_ that the rune-priests of [[place-odholm|Odholm]] name as the yawning void beyond creation. They are [[lore-undead|undead]] of the plainest kind, driven bodies with a last hunger left in them, in the learned term [[being-damut|damutu]].

Those who hold the account of [[lore-theshadow|the Shadow]] say the Shadow drives them, and that the lake is where the corruption of [[lore-ginnauga|Ginnauga]], the Eye of the Void, comes through. The tradition of [[lore-nahilddty|Nahild]] says only that a caustic dread seeps from the Eye into the mortal world and does not say where. Nobody has shown that the seep and the Ginnborn are one thing. What the people of the burned bank can say is that the dead on the black do not stay down.

## Presentation

A body in the clothes it died in, stiff with frost. The limbs have gone to ice, clear at the edges and white at the core, and the joints still bend. The face keeps what it was in life, and the eyes are open and frosted over. No breath shows before it, though the air round it is the coldest on the lake. It leaves no print on the black ice, which holds none.

## In the Land

They stand on the black at Dvilgvatan and nowhere else that anyone has named. The black spreads outward a hand's breadth in a hard winter, and the ground a Ginnborn can stand on grows with it. A body left on the black does not rot, and those who die there rise, so the number on the ice only grows.

## Key Behaviors

A Ginnborn stands. It stays out on the black with its face down for as long as nothing living comes within its reach, and then it moves, and it moves faster than a frozen limb should. It takes hold and does not let go. The cold it carries goes into what it touches and kills slowly, so a person freed from one can walk away and still be dying.

## What the Draskborg Wardens and the Hunters Do

The wardens of Draskborg see the lake's dark from the beacon-tower and have been told to look away, and the beacon is set toward the river and not the lake. The hunters of the burned ground will not cross the black and say the old trails go around it. The shore ice is safe, and anyone who has to stand on it goes in company and keeps to the gray. The refugees who reach the fortress with tales of the lake are fed and not believed.

## Signs

- A figure on the black ice that has not moved between one look and the next.
- A stretch of northern sky with fewer stars over it than the stars either side.
- Black ice that holds no footprint, and a body on it, whole, with frost on the eyes.
- A traveler come back off the shore with a cold working inward from one hand or one shoulder that fire does not ease.
- The black ice a hand's breadth wider than at the first frost.

## Combat Strategy

A Ginnborn does not stalk. It waits until a living thing is within reach, closes in a few strides, takes hold and keeps hold. It does not call out, and it does not tire.

## Attack Methods

### Frozen Grasp

The ice-limbed hand closes on an arm or a throat and holds, and the cold goes in through the grip.

## Special Abilities

### The Cold That Stays

The cold a Ginnborn carries stays in the flesh it has touched after the grip is broken, and kills slowly.

### Standing Still

A Ginnborn stands without moving, however long it must, until something living comes into reach.

## Attributes

Strength
: 11-16 (1d6+10)

Endurance
: 14-17 (1d4+13)

Dexterity
: 4-7 (1d4+3)

Agility
: 4-7 (1d4+3)

Perception
: 4-7 (1d4+3)

Shadow
: 8-13 (1d6+7)

## Plot Hooks

1. **The hunter's partner.** A hunter's partner slipped from the shore ice onto the black and lies where he fell, whole. The hunter will not go out onto the black himself and wants the body carried off the ice before it rises.
2. **Not believed.** A refugee who came down from the lake with frost working up her arm is treated at the fortress as a woman who is shamming. The cold has not left her, and she wants someone to say where she was.
3. **A hand's breadth.** A hunter of the burned bank marked where the black ended at the first frost and finds it a pace further on. He wants it marked again by someone the fortress will not hear of.

:::secret

- **A name.** In [[scenario-lakelooksback|The Roof Beneath the Ice]], a Ginnborn spoken to by the name it had in life sometimes slows. Nothing in the notes says why.
- **Fire.** In the same scenario a burning brand makes them give ground. No note says whether fire turns one.
- **Who drives them.** Whether a Ginnborn answers to anyone, whether one can leave the ice and whether the thaw ends it are for the Game Master to decide. The Roof Beneath the Ice decides the first two for the lake: they move when [[being-thlmthrbrldmk|Thulmthira Braldumak]] lifts a hand, and masterless they walk.
  :::

## See Also

[[place-dvilgvatan|Dvilgvatan]]
: the lake where they stand

[[lore-ginnauga|Ginnauga]]
: the Eye of the Void, which the Nordmen hold the seep to come from

[[lore-theshadow|The Shadow]]
: the account that counts them among its work

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads

[[being-damut|Damut]]
: the driven dead, of which the Ginnborn are one kind
