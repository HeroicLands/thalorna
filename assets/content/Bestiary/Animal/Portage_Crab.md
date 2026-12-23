---
shortcode: prtgcrb
name: {full: Portage Crab}
type: being
subType: creature
description: "A broad, armored crab of the estuaries and salt-meadows that Talimari bands harness in pairs to carry a wet sling over a long portage between waters, and that tires and dries in the same hours a Talimari does."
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
    str: 1d6+16
    end: 1d6+18
    dex: 1d4+4
    agl: 1d6+5
    per: 1d6+8
    aur: 1d4+5
    wil: 1d6+8
    rea: 1d4+4
    cre: 1d4+2
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 21}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 4}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 45}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 60}}
    - name: Pincer Crush
      type: skill
      system:
        shortcode: pincer
        subType: combattechnique
        masteryLevelBase: 48
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: pincer
          name: Pincer Crush
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 3, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, clench: true}
    - name: Shell Shove
      type: skill
      system:
        shortcode: shove
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [core]
        strikeMode:
          type: melee
          shortcode: shove
          name: Shell Shove
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 1, aspect: blunt}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Carapace, shortcode: shellzone, probWeight: 5}
          - {name: Head, shortcode: headzone, probWeight: 1}
          - {name: Claws, shortcode: clawszone, probWeight: 3}
          - {name: Legs, shortcode: legszone, probWeight: 4}
        parts:
          - name: Carapace
            shortcode: shellpart
            bodyZoneCode: shellzone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital]
            canHoldItem: false
            probWeight: 6
          - name: Left Claw
            shortcode: lclawpart
            bodyZoneCode: clawszone
            roles: [manipulator]
            canHoldItem: false
            probWeight: 4
          - name: Right Claw
            shortcode: rclawpart
            bodyZoneCode: clawszone
            roles: [manipulator]
            canHoldItem: false
            probWeight: 4
          - name: Left Legs
            shortcode: llegspart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
          - name: Right Legs
            shortcode: rlegspart
            bodyZoneCode: legszone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 6
        locations:
          - name: Carapace
            shortcode: shellloc
            bodyPartCode: shellpart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 3
            probWeight: 14
            protectionBase: {blunt: 7, edged: 6, piercing: 5, fire: 2}
          - name: Underside
            shortcode: undersideloc
            bodyPartCode: shellpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 4
            protectionBase: {blunt: 3, edged: 2, piercing: 1, fire: 0}
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 5, edged: 4, piercing: 3, fire: 1}
          - name: Eyestalks
            shortcode: eyesloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 2
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Left Claw
            shortcode: lclawloc
            bodyPartCode: lclawpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 6
            protectionBase: {blunt: 6, edged: 5, piercing: 4, fire: 1}
          - name: Right Claw
            shortcode: rclawloc
            bodyPartCode: rclawpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 6
            protectionBase: {blunt: 6, edged: 5, piercing: 4, fire: 1}
          - name: Left Legs
            shortcode: llegsloc
            bodyPartCode: llegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 8
            protectionBase: {blunt: 5, edged: 4, piercing: 3, fire: 1}
          - name: Right Legs
            shortcode: rlegsloc
            bodyPartCode: rlegspart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 8
            protectionBase: {blunt: 5, edged: 4, piercing: 3, fire: 1}
      weight: {base: 500, calc: "500"}
      reachBase: 0
      bodyScaleBase: 1.2
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 30
        leaguesPerWatch: 3
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
      - medium: terrestrial
        feetPerRound: 25
        leaguesPerWatch: 2
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
---

# Appearance {#appearance}

At dusk on the salt-meadow, two shapes the size of tubs come across the grass in step, side by side, with a low wet bundle slung between their backs. Eyes on stalks turn as the pair passes you. Each crab drips; each leaves a dark trail through the dry grass, and a Talimari the color of wet mud rides the bundle and keeps a hide cover drawn over its mantle.

# Dossier {#dossier}

The Portage Crab is the animal that carries a [[being-talimari|Talimari]] band across a long portage: a broad, armored crab of the estuaries and salt-meadows that is harnessed in pairs to a wet sling and walks the sling, and whoever lies in it, across the land between one water and the next ([[lore-tlmrrounds|Talimari Rounds and Transport]]). A short neck of land a Talimari crosses on its own, fast, and a long one it does not cross dry. The crabs are what make it possible to travel it wet.

## Presentation

A portage crab is about five feet across the carapace, a flat, broad, brown-green shell with a toothed rim, and it stands on four pairs of jointed legs with two heavy claws in front. The eyes ride on short stalks. The shell is chambered underneath, and the crab keeps the gills inside it wet, so that it can walk dry ground for a day or more where a Talimari can walk it for hours. A harnessed crab wears a ring of hooks along the shell's rim that the cords of the sling tie to.

## In the Land

It lives in estuaries, salt-marshes and brackish channels and it crosses the salt-meadows between channels on foot. The marshes and channels of [[affiliation-deltaselatu|the Delta Selatu]] and the salt-meadows of [[place-vylarismths|the Mouths]] hold wild crabs, and the bands that follow the portages across those meadows keep them. A portage with no water along it is a portage no crab will carry a band across in dry weather.

## Key Behaviors

A wild crab shelters in burrows in the mud and comes out at dusk to feed on carrion and shellfish. It tolerates the sun for a day if its gills stay wet and takes shelter at the first rain or the first dew. Harnessed, it walks in step with its pair at the pace of a man walking, keeps to a straight line and will not be turned at a gallop.

## What the Talimari Do

A band soaks a sling of woven weed and hide until it holds water, hangs it between two crabs by the cords at the shell rims, lays its goods and its Talimari in the sling and sets out at dusk, so that the long stretch of the crossing comes in the dark. Crab and sling are rewetted from every ditch and pool the portage passes. A band crosses where its routes have always crossed, whatever now stands on the ground, and a band that finds a portage plowed or fenced crosses it anyway. A band that loses a crab in the crossing has lost a long portage until it finds another.

## Signs

- A dark, wet trail across dry grass, as broad as a barrow and straight.
- Four pairs of leg-prints and the drag of a rim in soft mud at the edge of a ditch.
- A trodden line across a salt-meadow that is wet at dawn and dry again by noon.
- A sling of woven weed and hide, soaked and left in a ditch where a pair of crabs died.
- Hooked rings of horn, shed with the shell, in the mud of a burrow.

## At the Table

A portage crab is a draft animal that fights only when it is hurt, boxed in or driven from its burden. It grips with its claws and shoves with its shell.

## Attack Methods

### Pincer Crush

A claw closes on a limb or a weapon and holds, and it does not let go until it is forced or the crab is killed.

### Shell Shove

The crab rams with the front of the shell, a heavy, slow blow that is meant to push something out of the way.

## Special Abilities

### Wet Shell

The crab walks dry ground for a day or more on the water it carries in its shell chamber, and it must be wetted again after that.

### Carrying the Sling

A pair of crabs carries a sling and its load across a long portage at a walking pace and holds the sling level over rough ground.

## Attributes

Strength
: 17-22 (1d6+16)

Endurance
: 19-24 (1d6+18)

Dexterity
: 5-8 (1d4+4)

Agility
: 6-11 (1d6+5)

Perception
: 9-14 (1d6+8)

Aura
: 6-9 (1d4+5)

Will
: 9-14 (1d6+8)

Reasoning
: 5-8 (1d4+4)

Creativity
: 3-6 (1d4+2)

## Plot Hooks

:::secret {title="Hooks"}

1. **The plowed portage.** A landholder of the salt-meadows has put the crossing of a band under crops, and the band's crabs came through in the night with their sling and left a trail across the young barley that a hired watcher followed to the water. The landholder wants the band's name, and nobody in the village can read the band's pattern-speech.
2. **A pair short.** A band reaches the head of a long portage with one crab dead of the day's heat and no way to cross with the sling held level. The band offers a village a cord of its own braiding for the loan of a cart and a driver who can be trusted to go slowly in the dark.
3. **The dry year.** A drought has dried the ditches along a portage that bands have always used, and two bands that meet at its head each say the other should wait.

:::

:::secret

- **Soft underneath.** The shell is armored on top and soft underneath, and a blow from below finds the soft.
- **Cut loose.** A crab cut from its sling goes to ground in the first soft bank it comes to, so cutting the sling cords stops a crossing where it stands.
  :::

## See Also

[[lore-tlmrrounds|Talimari Rounds and Transport]]
: the routes between waters, and why a band crosses where it does

[[being-talimari|Talimari]]
: the people whose time on land the crab is for

[[place-vylarismths|The Mouths]]
: a river mouth whose salt-meadows a band crosses on its round
