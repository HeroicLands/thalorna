---
shortcode: chalkuliq
name: {full: "Ch'al Kul'iq", en: [The Strength Beneath]}
type: being
subType: creature
description: "A single made guardian set by the serpent-keepers over the sealed chamber of the Red Steps, which lies upon what it takes and crushes it inside unbroken skin."
tags: [dreadspawn]
data:
  category: dreadspawn
  packFolder: dreadspawn
  icon: icon-person
  templatePriority: null
  archetypes: []
  occupation: null
  lore: [dreadspawncrtr]
  homes: [kulqattzumul]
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
  kbcat: dreadspawn
  attrRollFormula:
    end: 1d4+16
    dex: 1d4+3
    per: 1d4+9
    aur: 1d4+5
    wil: 1d4+13
    rea: 1d6+6
    cre: 1d4+5
    str: 1d6+47
    agl: 1d4+3
  items:
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 50}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 5}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 20}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 88}}
    - name: Crushing Hold
      type: skill
      system:
        shortcode: grab
        subType: combattechnique
        masteryLevelBase: 40
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: grab
          name: Crushing Hold
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 8, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 17, aspect: blunt}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true, constrict: true, impTA: 4}
  system:
    body:
      structure:
        zones: [{name: Body, shortcode: bodyzone, probWeight: 1}]
        parts:
          - name: Body
            shortcode: bodypart
            bodyZoneCode: bodyzone
            roles: [core, vital, locomotor, manipulator]
            canHoldItem: false
            probWeight: 1
        locations:
          - name: Plated Body
            shortcode: bodyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 1
            protectionBase: {blunt: 14, edged: 13, piercing: 11, fire: 13}
      weight: {base: 27000, calc: "27000"}
      reachBase: 0
      bodyScaleBase: 2.68
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 40
        leaguesPerWatch: 3
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The carvings of the Red Steps show Ch'al Kul'iq only in part: a weight, a reaching, a shape under a lowering stone. A witness who has seen it by lightning describes a curve of gray hide plated like river-stone, wider than the doorway it came through, and nothing that could be called a face.

# Dossier {#dossier}

Ch'al Kul'iq, the strength beneath, is the guardian the serpent-keepers of the [[affiliation-puqilchaqun|Faith of P'uqil Ch'akun]] set over the sealed chamber of [[place-kulqattzumul|The Red Steps]], a binding temple on the eastern slopes of [[place-neokbaatergn|Ne'ok Ba'ate]]. The builder-priests of [[affiliation-piqalkulqat|Faith of P'iqal Kul'qat]] hold that the continent's [[lore-dreadspawncrtr|khezmelu]] are the Builder's own work, the Living Works, and they recorded this one as they would a building: its design, its purpose and its failure. The register kept at [[place-netsumul|Ne' Ts'umul]] by the Warden of the Ruins records it as failed, its offerings ended and its works presumed dead.

**Maker and purpose (as told).** The builders' register files it as one of the [[lore-dreadspawncrtr#living-works|Living Works of the Builder]], set over the chamber by the serpent-keepers to guard it. Scholars outside the builders' branch who have read the entry hold otherwise: that the serpent-keepers [[lore-dreadspawncrtr#mortal-hands|made it themselves]], with their own hands, for the chamber they meant it to keep. Scholars class it a single.

## Presentation

It is heard before anything else: the long scrape of stone dragged on stone, from below. Lamp flames lean toward it before it arrives, as if the air were being drawn after it. It does not strike. It lies upon what it takes.

## In the Land

It is known only at the Red Steps, and only from the builders' register and the temple's carvings.

:::secret

It keeps to the stone the builders laid at the Red Steps: the platform, the sanctuary, the barrier stair, the culvert that runs beneath the sanctuary to the chamber, and the paved processional way that runs from the foot of the stair down to the river landing. It has never been seen off that stone.

:::

## Key Behaviors

The builders' entry describes what it does. It is heavy enough to crack a stair it crosses. It can pass through a gap a hand high, and it takes what it catches into passages no person could follow it through.

:::secret
It is drawn to blood spilled on stone.

The register is wrong. The guardian never failed: with the [[miscgear-stormseye|Storm's Eye]] lying in its box and no offerings coming down the shaft, it lay still in the chamber for so long that the builders who last looked in took the stillness for death. It wakes when the Eye is moved, and it is hungry.

The Eye is its lure. It follows the Eye wherever it is carried on the builders' stone, at its own pace, and goes for whoever holds it; when it reaches the Eye it lies upon it, and upon its holder, and stays. Blood on stone draws it weakly and slowly, the Eye at once and every time. It feels a tread on stone, and a still body on stone is hard for it to find. It has wits of its own, and it does not cross the shaft lid twice in the same way. Once it has fed it draws back below and lies still for a long while.
:::

## What the Valley Does

The hunters of the valley below the Red Steps do not walk on old paving anywhere on the slope, and they say so as a rule of the forest rather than as a story.

## Signs

- A line of ferns pressed flat along buried paving, the way grass bends under a dragged weight, with nothing seen making it.
- Lamp flames leaning toward a stair or a shaft.
- The smell of wet stone, and cold air breathing from a culvert mouth.
- A body crushed flat under an armor that is scarcely marked.

## Combat Strategy

:::secret
It goes for whoever holds the Storm's Eye and takes whoever is in its way, lies upon them, and draws back into a passage too narrow to follow, dragging the victim with it. It returns, toward the Eye. Bare earth is safe from it, and so are the landslide mud and the bank at the river landing: it waits at the edge of the paving, as close to the Eye as the stone allows. Its weight lands as a crushing hold on a victim it lies upon rather than as a blow.
:::

## Special Abilities

:::secret

### The builders' stone

It cannot leave the stone the builders laid, and a victim who reaches bare earth is beyond it.

### The lure and the lid

Laid on the shaft lid, the Storm's Eye brings it across the lid, and a person in the gate gallery can draw the pin, turn the lid under it and drop the pit gate behind it. Thrown down the shaft, the Eye sends it home to its chamber. The choices at the temple are in [[scenario-redstepsrainfst|The Red Steps in the Eastern Rainforest]]{.show}.
:::

## Attributes

A heavy, low, plated body of gray hide, wider than a doorway, that passes through gaps a hand high.

## Plot Hooks

1. **The shut guardian fee.** The Warden of the Ruins at Ne' Ts'umul keeps the builders' register of the Red Steps, and pays a builder's fee to a party that brings back a true account of any shut temple's guardian.
2. **The valley hunters' warning.** The hunters of the valley will not say why they keep off the old paving. A party that asks them hears the rule, and nothing else.

## See Also

[[place-kulqattzumul|The Red Steps]]
: the temple it guards

[[lore-dreadspawncrtr|Khezmelu]]
: the Living Works of the Builder
