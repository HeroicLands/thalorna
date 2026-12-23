---
shortcode: sknlmpry
name: {full: Skin Lamprey}
type: being
subType: creature
description: "A round-mouthed, sucker-bodied fish of rivers and lakes that clings to the skin of fish and Talimari and drinks, whose spring run down the rivers to the river mouths coincides with the brooding season."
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
    str: 1d6+6
    end: 1d6+9
    dex: 1d4+2
    agl: 1d6+8
    per: 1d6+10
    aur: 1d4+4
    wil: 1d6+10
    rea: 1d4+3
    cre: 1d4+1
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 4}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 3}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 60}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 50}}
    - name: Rasping Sucker
      type: skill
      system:
        shortcode: rasp
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: rasp
          name: Rasping Sucker
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 4, modifier: 1, aspect: piercing}
          lengthBase: 1
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, clench: true}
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
          - name: Sucker Mouth
            shortcode: mouthloc
            bodyPartCode: headpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 5
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Gill Pores
            shortcode: gillsloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 0, edged: 0, piercing: 0, fire: 0}
          - name: Fore Body
            shortcode: forebodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 8
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Hind Body
            shortcode: hindbodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 8
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            isStumble: true
            bleedingSusceptibility: low
            amputability: high
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 1, piercing: 0, fire: 0}
      weight: {base: 6, calc: "6"}
      reachBase: 0
      bodyScaleBase: 0.3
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

In the lamplight on the nursery shallows the water is clear to the sand, and on the flank of the brooding mother lying over her eggs there is a gray stripe that was not there at dusk. It is as long as your forearm and as thick as two fingers, and it is fastened to her mantle at one end by a round, toothed mouth, and it sways with the water. There are three more on her arms. She does not move, because she does not leave her eggs, and the pale patches where they have been lie ringed round her.

# Dossier {#dossier}

The Skin Lamprey is the predator of the [[being-talimari|Talimari]] in fresh water: a round-mouthed, sucker-bodied fish of rivers and lakes, about two feet long, that fastens to the skin of fish and of Talimari and rasps through it and drinks. It runs down the rivers to the river mouths in the spring, which is the season the mothers brood there. The Talimari know it as a pest of their nurseries and beds ([[lore-tlmrgrnds|Talimari Tended Grounds]]). It is not a sea terror and humans do not fear it.

## Presentation

A skin lamprey is about two feet long and as thick as two fingers, gray-brown above and paler below, with no jaws and no scales. Its head ends in a round sucker lined with rings of small, hooked teeth and a rasping tongue in the middle, and a row of round gill pores runs down each side behind the head. It moves by waving its whole body. An old animal is mottled with the scars of its own earlier holds.

## In the Land

It lives in the rivers and lakes of the lands that drain to the sea, among the roots of banks and under stones, and in spring it runs down to the river mouths. [[place-eilissa|Lake Eilìssa]] and the gray river below it hold it, and the lower [[place-vylarisrvr|River Vilaris]] and the channels of [[place-vylarismths|the Mouths]] are where it meets the brooding mothers in spring. It does not live in the open sea.

## Key Behaviors

A lamprey fastens to a fish, or to anything with a living skin, and rasps a hole through it, and it drinks for hours or days before it lets go. It takes a host that cannot move or will not, and a brooding mother, who guards her eggs with her own body and does not leave them, is such a host. It is slow to be shaken off once it has fastened and is not hard to pull off by hand if a hand can be spared.

## What the Talimari Do

The nursery-keepers of a river mouth wade the shallows round the mothers at every tide in the spring and pull lampreys off by hand, and a band lays a fence of weed cord across the nursery channel at its upper end to turn a run. The Talimari do not foul the water they live in, so the work is done by hand. An elder of a band often carries rings of old scars from a lamprey on the arm that held a mother steady. A run that comes before the visiting bands have gathered finds only the band that stays the year at the river mouth and its nursery-keepers, who are too few for it, and they must call the others in.

## Signs

- A gray stripe, as long as a forearm, fastened to the mantle of a brooding mother and swaying with the water.
- A ring of round, rasped scars on a fish's flank in a market of the river mouth.
- Dead lampreys left in a line on the stones above the nursery shallows by the nursery-keepers.
- A fence of weed cord across the upper end of a nursery channel, taut against the run.
- Pale, ringed patches on the mantle of an old Talimari, in rows.

## At the Table

A skin lamprey is not a fighter. It fastens to a host and drinks, and a host that is too occupied to fight back is its meal. A party that wades a lamprey run is bitten in the legs.

## Attack Methods

### Rasping Sucker

The lamprey fastens by its round, toothed mouth and rasps through skin, and it holds on while it drinks.

## Special Abilities

### Fastening On

Once fastened, a lamprey hangs on through a struggle, and a host that thrashes loosens it less than a hand that pulls.

### Slow Drinking

It drinks for hours or days from one hold, and the host weakens through the drinking.

## Attributes

Strength
: 7-12 (1d6+6)

Endurance
: 10-15 (1d6+9)

Dexterity
: 3-6 (1d4+2)

Agility
: 9-14 (1d6+8)

Perception
: 11-16 (1d6+10)

Aura
: 5-8 (1d4+4)

Will
: 11-16 (1d6+10)

Reasoning
: 4-7 (1d4+3)

Creativity
: 2-5 (1d4+1)

## Plot Hooks

:::secret {title="Hooks"}

1. **The scarred mother.** A brooding mother at a river mouth is scarred over half her mantle, and the nursery-keepers cannot keep pace with the run. The band cannot spare the keepers from the hatchlings, and asks a party to wade the shallows through the nursery season.
2. **The fence.** A band's fence of weed cord across a nursery channel has been cut in the night, and the lampreys of the run are in the shallows. The band says a rival cut it, and the rival says the band has hung the fence across its own route.
3. **An early run.** A run of lampreys has come down the river before most of the bands have gathered, and the keepers who stay the year at the river mouth are too few for it. They send word upriver asking the others to come early, the bands upriver disagree about whether to come, and the mothers who came in with the first bands are already brooding.

:::

:::secret

- **The cut fence.** A fence that is cut in the night lets the whole run into the nursery shallows at once, more than the keepers can pull off by hand.
- **A host that dies.** A lamprey lets go of a host that dies and fastens on the next, so a run that kills one mother moves on to the mothers beside her.
  :::

## See Also

[[lore-tlmrgrnds|Talimari Tended Grounds]]
: the nurseries and beds a band keeps, and the pests that come to them

[[being-talimari|Talimari]]
: the people it preys on

[[place-vylarismths|The Mouths]]
: a river mouth with a nursery and a run
