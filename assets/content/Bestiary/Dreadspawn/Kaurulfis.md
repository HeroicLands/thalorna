---
shortcode: deepcoil
name: {full: Kaurulfis, en: [The Deep-Coil]}
type: being
subType: creature
description: "A long, dark made thing of the Salkalon fishing grounds that follows the night boats, rises under them to spill their nets and their crews into the sea, and eats the catch."
tags: [dreadspawn, image-needed]
data:
  packFolder: dreadspawn
  icon: icon-person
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
  kbcat: dreadspawn
  attrRollFormula:
    str: 1d6+18
    end: 1d6+16
    dex: 1d6+6
    agl: 1d6+10
    per: 1d6+12
    aur: 1d6+4
    wil: 1d6+10
    rea: 1d6+6
    cre: 1d6+4
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 22}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 20}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 80}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 75}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 50}}
    - name: Heaving Back
      type: skill
      system:
        shortcode: heave
        subType: combattechnique
        masteryLevelBase: 65
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: heave
          name: Heaving Back
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 16, modifier: 0}
          impactBase: {numDice: 2, die: 6, modifier: 2, aspect: blunt}
          lengthBase: 10
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Bite
      type: skill
      system:
        shortcode: bite
        subType: combattechnique
        masteryLevelBase: 65
        combatCategory: melee
        impairedByRoles: [manipulator]
        strikeMode:
          type: melee
          shortcode: bite
          name: Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 4, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: 5, aspect: piercing}
          lengthBase: 3
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Tail Sweep
      type: skill
      system:
        shortcode: tail
        subType: combattechnique
        masteryLevelBase: 60
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: tail
          name: Tail Sweep
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 8, modifier: 0}
          impactBase: {numDice: 1, die: 8, modifier: 3, aspect: blunt}
          lengthBase: 8
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Head, shortcode: headzone, probWeight: 3}
          - {name: Body, shortcode: bodyzone, probWeight: 10}
          - {name: Tail, shortcode: tailzone, probWeight: 5}
        parts:
          - name: Head
            shortcode: headpart
            bodyZoneCode: headzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 10
          - name: Body
            shortcode: bodypart
            bodyZoneCode: bodyzone
            roles: [core, locomotor]
            canHoldItem: false
            probWeight: 10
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
            probWeight: 7
            protectionBase: {blunt: 6, edged: 6, piercing: 5, fire: 6}
          - name: Gill Slits
            shortcode: gillloc
            bodyPartCode: headpart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 5
            probWeight: 3
            protectionBase: {blunt: 3, edged: 2, piercing: 2, fire: 3}
          - name: Back
            shortcode: backloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 12
            protectionBase: {blunt: 8, edged: 7, piercing: 6, fire: 7}
          - name: Flank
            shortcode: flankloc
            bodyPartCode: bodypart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 3
            probWeight: 6
            protectionBase: {blunt: 6, edged: 6, piercing: 5, fire: 6}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: bodypart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 2
            protectionBase: {blunt: 4, edged: 3, piercing: 3, fire: 4}
          - name: Tail
            shortcode: tailloc
            bodyPartCode: tailpart
            bleedingSusceptibility: medium
            amputability: low
            shockValue: 2
            probWeight: 10
            protectionBase: {blunt: 7, edged: 6, piercing: 5, fire: 6}
      weight: {base: 24000, calc: "24000"}
      reachBase: 0
      bodyScaleBase: 2.1
      personalFatigue: "enc + 5"
    currentMoveMedium: aquatic
    movementProfiles:
      - medium: aquatic
        feetPerRound: 110
        leaguesPerWatch: 14
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        factors: []
        disabled: false
---

# Appearance {#appearance}

The boats are out on the near grounds with their lanterns hung low over the water to draw the fish, a dozen lights in a loose line, and the nets are filling. A hundred paces off, between two of the lights, the sea lifts in a long, smooth swell where no wind has made one, and a back rolls through it: black and wet and very long, longer than any boat in the line, with no fin on it. It goes under without a splash. A while later, at the far end of the line, a lantern swings up high into the dark, as if the boat under it had been lifted, and goes out.

# Dossier {#dossier}

**Kaurulfis** (the Deep-Coil) is a dreadspawn of the fishing grounds, named by the fishermen of [[place-salkhalon|Salkalon]] in the [[skill-vylarilng|Vilari Language]] from _kauros_, black, and _ulfis_, a fish: _the black fish_. It is no fish, but a long, dark, finless beast as long as three fishing boats, and it lives by the catch. It follows the fishing boats onto the grounds, rises under one, lifts her on its back until she spills her nets and her crew into the sea, and eats the fish. It takes a drowning man as readily as a fish, and fights only what hurts it. Like every dreadspawn it was made, it is alive, and it does not breed. Only one is known on the coast, and the fishing towns know it as they know the weather.

## Presentation

The kaurulfis is a hundred feet long or more, a thick, rounded body tapering at both ends, black on the back and gray on the belly, with skin as smooth and hard as wet leather. It has no fins on its back and only two short paddles under its forequarters, and it drives itself with the flat of its long tail, which it beats up and down. Its head is blunt and heavy, with a wide mouth full of short, backward-curving teeth and three slits on either side of the throat that open and close as it breathes the water. Its eyes are small and set far forward, and they shine green in lantern light.

## In the Land

Salkalon's coast is a working shore of fishing towns and villages, and the boats go out every night of the season to the near grounds over the shelf and, from [[place-tholkezora|Tholkezora]], to the far grounds over deep water. The kaurulfis follows the boats. It lies in deep water off the shelf by day, comes in at dusk when the lanterns are lit, and works along the line of boats through the night. It moves up and down the coast with the shoals of fish and the fleets that follow them, and a town may lose three boats in a week and then not see it for a month.

## Key Behaviors

The kaurulfis wants the catch. It comes up under a boat whose nets are full, lifts her with its back until she lies over and spills, and turns to eat the fish that come out of the net in a silver cloud. It takes the men in the water too, when it is hungry, and it lets them drown when it is not. It does not attack a boat with empty nets. It comes back to a line of boats night after night while the fishing is good. When it is hurt it sounds and swims out to deep water, and it does not come back to the same line of boats for several nights.

## What the Fishing Towns Do

The fishing towns of Salkalon count its takings in boats and men. When it is on a stretch of coast, the crews fish in daylight, with less catch, or go out in pairs, one boat fishing while the other stands by with her lantern dark to pick up whoever goes into the water. Some towns keep their boats in harbor until it has moved on, and their fish-curers and the people they feed go short. The towns that hunt the great sea-beasts for their oil have the lances and lines to hunt it, and their captains are paid by the other towns to try. The towns have promised the captain who kills it his name cut in the harbor wall of his own town, with the date.

## Signs

- A fishing boat lying over on her side at dawn with her nets torn open and nobody aboard.
- A long, smooth swell on a windless night, with no fin and no splash.
- Fish heads and torn nets drifting on the grounds after a night's fishing.
- A fleet that fishes in pairs, with one boat in each pair dark.
- Harbors full of boats in the best of the season, and the curing-houses idle.

## Combat Strategy

The kaurulfis fights from under the water. It lifts or strikes a boat from below with its back or its tail, and bites at whatever falls into the sea. It never stays on the surface longer than a heartbeat, and a harpoon or a lance can reach it only in that heartbeat or from directly above it. A single boat cannot hold it. It sounds when it is hurt and drags any line made fast in it down with it, and a boat that will not cut the line goes under.

## Attack Methods

### Heaving Back

It rises under a boat and lifts her on its broad back until she capsizes, or rises under a man in the water and throws him clear.

### Bite

Its wide mouth of short, hooked teeth holds and drags under whatever it closes on.

### Tail Sweep

A blow of its long, flat tail, struck sideways or downward, staves in a boat's planking and breaks oars and men.

## Special Abilities

### Follows the Lanterns

It finds the boats by their light, from far off in the dark, and it knows a boat with full nets by the fish around her.

### Sounding

Hurt, it dives straight down into deep water and stays there, faster than a line can be paid out.

### Under the Boat

In the water under a boat it is hidden from the crew above, and a crew cannot strike it until it comes up.

## Attributes

Strength
: 19-24 (1d6+18)

Endurance
: 17-22 (1d6+16)

Dexterity
: 7-12 (1d6+6)

Agility
: 11-16 (1d6+10)

Perception
: 13-18 (1d6+12)

Aura
: 5-10 (1d6+4)

Will
: 11-16 (1d6+10)

Reasoning
: 7-12 (1d6+6)

Creativity
: 5-10 (1d6+4)

## Plot Hooks

1. **The empty curing-houses.** A fishing village has kept its boats in harbor for a month, and its people are going hungry. Its headman hires a party to go out with the one crew still willing to fish and to keep them alive until dawn.
2. **The hunt.** The captains of [[place-tholkezora|Tholkezora]] are fitting out a hunt of six boats with lances and lines, and they want fighters who can swim and do not mind the dark. The pay is a share of the oil and a place on the harbor wall.
3. **The boat that came back.** A fishing boat drifted back into harbor at dawn, upright and empty, with her nets torn and a broken tooth the length of a finger in her keel. The families of her crew want to know whether anyone is still alive out there.
4. **The decoy.** A shipwright says he can build a boat that the kaurulfis will take for a full one. He needs a crew to sail her out on the grounds at night, and he has not said how the crew gets off her.

:::secret {title="What beats the kaurulfis"}

- **Light.** It follows lanterns, not boats. A dark fleet is safe from it, and an old hull with a dozen lanterns on her and a net full of fish slung under her, towed out to the grounds and left there, draws it away from the boats and holds it at the decoy while the fleet goes home or the hunters close in.
- **Many lines.** One harpoon line drags its boat under. Six boats with a line each, made fast to one another and to a floating cask, hold it near the surface where the lances can reach its gill slits and belly. Fire on the water, burning oil poured from a boat, drives it up to the surface in pain for a moment, and the lances strike then.
- **The shelf.** It does not cross shallow water willingly. A fleet that fishes close inshore, over a bar or a shoal, is safe while it stays there, and a kaurulfis driven onto the shoal at a falling tide is stranded and can be killed.

:::

## See Also

[[lore-dreadspawncrtr|Dreadspawn]]
: the made creatures, and how they differ from constructs and undead

[[place-salkhalon|Salkalon]]
: the coast of fishing towns whose grounds it follows

[[place-tholkezora|Tholkezora]]
: the fishing town whose crews hunt the great sea-beasts

[[being-hullgripper|Qaturum]]
: another made thing of the sea, which strips a ship of her metal
