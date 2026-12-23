---
shortcode: chaizhobst
name: {full: Chaizho}
type: being
subType: creature
description: "A plated reptilian pack-hunter of Tantsou's broken northwest, tall as a man at the shoulder, that came up out of the Earthshatter's fissures and turns ordinary steel."
tags: [dreadspawn, image-needed]
data:
  packFolder: dreadspawn
  icon: icon-delapouiteperson
  category: dreadspawn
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
  attrRollFormula:
    str: 1d6+14
    end: 1d6+13
    dex: 1d6+8
    agl: 1d6+11
    per: 1d6+10
    aur: 1d6+6
    wil: 1d6+11
    rea: 1d6+6
    cre: 1d4+4
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 7}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 72}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 64}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 62}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 52}}
    - name: Shearing Bite
      type: skill
      system:
        shortcode: bite
        subType: combattechnique
        masteryLevelBase: 64
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: bite
          name: Shearing Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 2, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 4, aspect: piercing}
          lengthBase: 2
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Raking Claws
      type: skill
      system:
        shortcode: claw
        subType: combattechnique
        masteryLevelBase: 68
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: claw
          name: Raking Claws
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: 2, aspect: edged}
          lengthBase: 2
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 2}
          - {name: Forelegs, shortcode: forelegszone, probWeight: 2}
          - {name: Torso, shortcode: torsozone, probWeight: 4}
          - {name: Hindquarters, shortcode: hindqtrzone, probWeight: 2}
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
            roles: &a1 [locomotor, manipulator]
            canHoldItem: false
            probWeight: 1
          - name: Right Foreleg
            shortcode: rforelegpart
            bodyZoneCode: forelegszone
            roles: *a1
            canHoldItem: false
            probWeight: 1
          - name: Torso
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 10
          - name: Left Hind Leg
            shortcode: lhindlegpart
            bodyZoneCode: hindqtrzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 9
          - name: Right Hind Leg
            shortcode: rhindlegpart
            bodyZoneCode: hindqtrzone
            roles: [locomotor]
            canHoldItem: false
            probWeight: 9
          - name: Tail
            shortcode: tailpart
            bodyZoneCode: hindqtrzone
            roles: []
            canHoldItem: false
            probWeight: 2
        locations:
          - name: Head
            shortcode: headloc
            bodyPartCode: headpart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 6
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Throat
            shortcode: throatloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 6, edged: 6, piercing: 6, fire: 5}
          - name: Left Foreleg
            shortcode: lforelegloc
            bodyPartCode: lforelegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Right Foreleg
            shortcode: rforelegloc
            bodyPartCode: rforelegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Back
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: low
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 4
            protectionBase: {blunt: 6, edged: 6, piercing: 6, fire: 5}
          - name: Left Hind Leg
            shortcode: lhindlegloc
            bodyPartCode: lhindlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Right Hind Leg
            shortcode: rhindlegloc
            bodyPartCode: rhindlegpart
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            bleedingSusceptibility: low
            amputability: high
            shockValue: 1
            probWeight: 10
            protectionBase: {blunt: 9, edged: 11, piercing: 11, fire: 8}
      weight: {base: 700, calc: "700"}
      reachBase: 0
      bodyScaleBase: 1.35
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 75
        leaguesPerWatch: 5
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The fallen trunks ahead lie in a jackstraw heap, pale bark and black roots, and something gray-green is standing on the highest of them. It is the height of a man at the shoulder and longer than a horse, low-headed, with a heavy tail held straight out behind it, and its hide is scaled over ridges of plate like a mail coat laid over armor. It looks at you and does not move. Then the brush on your left shifts, and on your right, and behind you a trunk creaks under a weight you did not see arrive.

# Dossier {#dossier}

The **Chaizho** is a pack-hunter of the remote northwest of the [[affiliation-tantsouempr|Empire of Tantsou]]: a long, low reptile the height of a man at the shoulder and seven hundred pounds in weight, armored in scale over plates of bone, with claws that open a man in mail and a hide that turns ordinary steel. It hunts in packs of four to eight through the country the Earthshatter broke, the torn Senalian woods and the fallen Khazari holds inside [[place-tantsouwall|the Palewall]]. It came up out of the earthquake's fissures, and nobody has seen a young one. The [[lore-chaizho|Chaizho]] threat note gives what the line has counted and what the empire argues about them.

**Maker and purpose (as told).** The registrars of the capital file it as an open commission of the [[lore-dreadspawncrtr#open-commissions|Bureau of Creation]], and a party of provincial [[lore-tanchei|Tanchei]] as old work the Earthshatter woke. The [[lore-wanduo|Wandwo]] who have gone north hold that it was never made or sorted at all, and the [[lore-flkkhazar|Khazari]] of the line name no maker. Scholars class the Chaizho a company, with one reservation: a company never grows, and the count of the Chaizho rises every season.

## Presentation

A Chaizho holds still where a wolf would pace, and that stillness is the first thing a party sees. It shows itself on purpose: one animal on a ridge or a fallen trunk, in plain sight, watching, while the rest of the pack moves in out of sight. Its hide is gray-green and dull, the color of wet slate and lichen, and it disappears against broken stone. Up close the scales are as broad as a palm, and under them the plates of bone stand in ridges along the back, the flanks and the legs. The throat and the belly are scaled and unplated, and show only when one rears to strike. It makes almost no sound in the hunt. A wounded one hisses, and the rest of the pack answers with a low clicking that carries through the trees.

## In the Land

The Chaizho hold the broken country of the northwest: the fallen pale wood of [[place-kalpisto|Kalpisto]], the torn half of [[place-orvakkasto|Orvakkasto]]'s forest, and the open halls of [[place-sarvrumak|Sarv-rumák]], where they den. They range up to the ridges below [[place-garnguraz|Garn-guráz]] and test its walls at night. They den in the fissures and in the ruined halls, and they hunt deer, boar, mountain goats, the stock of the edge villages and anything else that walks into the broken ground. They keep to the ground the earthquake cracked, and a lone animal that strays to the edge of the standing woods turns back into it.

## Key Behaviors

A pack plans. It reads a group of people for the weakest member, and it sets one animal where it will be seen while the rest come in from two or three sides. It tests a defended place one point at a time over several nights, as if looking for the weak course in a wall, and it remembers what it learns: a gate that held one night is not tried the next, and a stretch that gave way is tried again. A pack that loses two animals breaks off and comes back another night. The Chaizho eat what they kill on the spot and leave the bones scattered. They are never seen to drink at the same place twice in a row.

## What the Line Does

The [[lore-flksenali|Senali]] of Orvakkasto hold the edge of their standing wood with archers and with the arrowheads of [[being-kalpittilvnt|Kalpitti Lovanto]]'s forge, the few that pierce a Chaizho's hide reliably, and they burn the Chaizho they kill. The Khazari of Garn-guráz hold the ridges with the heaviest weapons their smiths make, keep a tally of the packs they see, and keep a watch on the walls every night, because the packs come at night. The imperial companies marching north carry Khazárian-forged weapons and want guides who have been into Chaizho country and come out. A Chaizho hide is worth more to the empire's armorers than to any furrier, and the Khazari will not sell one.

## Signs

- Clawed tracks the size of a big man's hand, four toes forward and one back, with the drag-line of a heavy tail between them.
- Bones of deer and stock scattered over a wide patch of ground, cracked and gnawed where they fell, with no den nearby.
- Fresh deep scores at the foot of a wall or a palisade, at one point only, with the scores renewed each night a little farther along.
- A single gray-green shape on a ridge or a fallen trunk, watching and not moving.
- A low clicking among the trees at dusk, from more than one direction.
- A fissure in the ground, closed after the earthquake and opened again after an aftershock, with tracks coming out of it and none going in.

## Combat Strategy

The pack surrounds. One animal draws the eye while the others close from the flanks and the rear, and they strike at once from several sides at the one they have chosen. Each Chaizho rakes and pulls back, and another comes in while its target turns. A Chaizho goes for the legs to bring a man down and then for the throat. It avoids a tight shield wall and circles it looking for a gap, and it waits for the line to break. Arrows and spears that skid off the plates do not drive it off. A Chaizho that rears to strike shows its throat and belly, and the Senali archers and the Khazari with their heavy blades wait for that moment.

## Attack Methods

### Shearing Bite

The jaws are long and set with ranks of hooked teeth. A Chaizho bites at a downed man's throat or at a limb it has pinned, and holds and tears.

### Raking Claws

The forefeet carry four claws as long as a man's fingers. One rake opens a man in mail from shoulder to hip, and a Chaizho rakes and springs clear before the target can answer.

## Special Abilities

### Plated Hide

Arrows, spear points and the cuts of ordinary steel skid off the scale and the plates under it. Only the best Senalian blades and arrowheads and the heaviest Khazárian weapons pierce it reliably. The throat and the belly carry no plate, and a strike there lands as on any animal.

### The Pack's Plan

Within sight or hearing of one another, the Chaizho of a pack fight as one. While its packmates are drawing the target's attention, a Chaizho that attacks from the flank or the rear strikes more surely and is harder to see coming. A pack that loses two of its number breaks off and withdraws.

### Testing the Wall

Over several nights a pack learns a defended place: which gate holds, where the watch is thin, which course of a wall is weak. Each night it tests a new point, and on the night it attacks in earnest it comes at the weakest point it has found.

### Festering Wounds

The wounds a Chaizho makes fester. They are slow to close, and the ordinary dressings of a camp or a company surgeon do not ease them.

### Shifting Affinities

A Wandwo's assessment of a Chaizho does not hold. Its affinities read differently from one animal to the next and from one day to the next, and a petition framed on one reading does not bite on the next.

## Attributes

Strength
: 15-20 (1d6+14)

Endurance
: 14-19 (1d6+13)

Dexterity
: 9-14 (1d6+8)

Agility
: 12-17 (1d6+11)

Perception
: 11-16 (1d6+10)

Aura
: 7-12 (1d6+6)

Will
: 12-17 (1d6+11)

Reasoning
: 7-12 (1d6+6)

Creativity
: 5-8 (1d4+4)
