---
shortcode: quietdead
name: {full: Quiet Dead}
type: being
subType: creature
description: "The silent dead that rise from the gray soil of the Silent Clearing at dusk and walk the game trails outward until the sun puts them down."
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
    - name: Cold Grasp
      type: skill
      system:
        shortcode: cgrasp
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: cgrasp
          name: Cold Grasp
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

No bird has called for an hour, and then you notice that you have stopped hearing your own boots. At the edge of the torchlight something stands up out of the gray soil: a man in a hunter's leathers, soil sliding from his shoulders, his mouth working on a word that makes no sound. A second rises behind him. Neither looks at you. They turn to the nearest game trail and begin to walk.

# Dossier {#dossier}

The Quiet Dead are the dead of the forest that rise out of [[place-slntclrng|the Silent Clearing]] in the [[place-cntrlrnfrsts|Central Rainforests]]: the undead that roam the forest and that the tribes tell apart from the bound dead of ruins and the restless dead of their own graves. They rise at dusk, walk outward along the game trails, and are put down by the sun. The tribes call them the Quiet Dead because they make no sound.

They are [[being-damut|damutu]], the driven dead, and those who hold the account of [[lore-theshadow|the Shadow]] say the Shadow binds them and gives them one purpose. The tribes who know the Clearing tell of a star that fell silent, a sorcerer's rite that went wrong and a god's folly, and none of the tellings is verified. The Kubindo elders say the place has no manners and so no patron to bargain with.

## Presentation

A body of any age or kind: a hunter, a woman of the river tribes, a child. Each is gray with the soil it rose from and moves with the unhurried walk of someone going somewhere known. The mouth opens and shuts on speech with no breath behind it. Nothing in the air round them stirs, and a few paces from one the sound of the forest goes dead.

## In the Land

They rise inside the circle, three hundred paces of bare gray soil in the heart of the forest, and walk out along the game trails. The trails that lead away from the Clearing carry them farthest, and a traveler who follows the game trails against the flow of their tracks finds the Clearing. They are seldom met away from a trail. At sunrise they stop where they stand.

## Key Behaviors

A Quiet Dead walks. It keeps to the trail, it does not turn aside for what is on it, and it takes hold of whatever living thing is in its way. It makes no sound whether it is walking or fighting. It is drawn to light, and in the open it moves slowly, but in the dark it is fast. When the sun comes it ends its walk where it is, and it does not move again until the next dusk.

## What the Forest Tribes Do

The forest tribes teach their children to turn back at the first silence, and a hunter who loses his birdsong turns around and does not discuss the reason. Hunters patrol the rim by the bell-posts and carry torches and oil as readily as spears, and the ring of burned earth outside the posts is scorched each season. A camp within a day's walk of the Clearing is struck before dusk and pitched where no game trail passes.

## Signs

- No birdsong, then no insects, then bare ground under the trees where the leaf-litter was.
- Tracks of walkers on a game trail that end in the open at first light.
- A camp or a torch left at the rim by someone who did not come back for it.
- A stretch of forest where sound goes flat a few paces off.
- Gray soil on a body found on a trail at dawn, with a deep cold in a bite or a scratch.

## Combat Strategy

The Quiet Dead come along the trail in numbers and in silence. Nothing warns a party before the first hand closes, and they take hold and drag. They do not retreat and do not call out.

## Attack Methods

### Cold Grasp

The gray hand takes hold of an arm or a leg and drags, and a bite or a scratch from it leaves a cold in the wound.

## Special Abilities

### Rising at Dusk

At dusk the Quiet Dead rise out of the gray soil of the Clearing, and at first light they stop where they stand.

### Dead Air

Sound goes flat around them, so that they make none and a party near them hears little of its own.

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

1. **The trail that ends at dawn.** A river-factor's party has found fresh tracks on a game trail two days from the Clearing that stop in the open at first light. The tribes of the nearest camp will not say whether they have counted them.
2. **The rim.** A northern scholar wants a guide past the bell-posts. The hunters who patrol the rim keep out of the sight of strangers, and the warden whom strangers seldom see is the only one who could say yes.
3. **The camp on the trail.** A Khelathi salt-factor's party has made camp on a game trail a day from the Clearing, and the guide it hired insists on striking the camp before dusk and will not say why.

:::secret

- **Darkness.** In [[scenario-hshcrclslnt|The Hush at the Heart of the Wood]] the dead pass over people who put out their lights and lie still on the dead ground.
- **Burning.** The Ash-Warden of that scenario burns them where they rise. Whether a burned one stays down, and whether any of the dead are people the Clearing took in life, is for the Game Master to decide.
- **The call.** Whether something at the heart of the circle calls them back as the night deepens is for the Game Master to decide. The Hush at the Heart of the Wood decides it for that circle.
  :::

## See Also

[[place-slntclrng|The Silent Clearing]]
: the circle they rise from

[[lore-theshadow|The Shadow]]
: the account that counts them among its work

[[lore-shadowspawn|Shadow-spawn]]
: the creatures the account of the Shadow gathers, and the marks it reads

[[being-damut|Damut]]
: the driven dead, of which the Quiet Dead are one kind
