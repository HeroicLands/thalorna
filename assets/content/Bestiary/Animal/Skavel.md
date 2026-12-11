---
shortcode: skavel
name: {full: Skavel, en: [Night-Rat]}
type: being
subType: creature
description: "The blind, six-limbed glider of Velanthia's oak groves and wooded ravines, a hunter by ear that the farmers call a night-rat, and the animal of which four to eight make one Charvad person."
tags: [animal, creature]
data: {packFolder: animals, icon: sohl-none-icon-pawprint, category: animal, templatePriority: 0}
sohl:
  attrRollFormula:
    str: 1d4+3
    end: 1d4+6
    dex: 1d6+9
    agl: 1d6+11
    per: 1d6+19
    snt: 1d4+4
    aur: 1d4+4
    wil: 1d6+7
    rea: 1d4+3
    cre: 1d4+3
    voi: 1d6+11
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 22}}
    - {model: sohl-sohl-attribute-snt, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 85}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 70}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-acro, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 15}}
    - name: Claw
      type: skill
      system:
        shortcode: claw
        subType: combattechnique
        masteryLevelBase: 45
        combatCategory: melee
        impairedByRoles: [locomotor]
        strikeMode:
          type: melee
          shortcode: claw
          name: Claw
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: -5, aspect: edged}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
    - name: Bite
      type: skill
      system:
        shortcode: bite
        subType: combattechnique
        masteryLevelBase: 50
        combatCategory: melee
        impairedByRoles: [vital]
        strikeMode:
          type: melee
          shortcode: bite
          name: Bite
          minParts: 1
          assocSkillCode: null
          attack: {disabled: false, spread: 1, modifier: 0}
          impactBase: {numDice: 1, die: 6, modifier: -4, aspect: piercing}
          lengthBase: 0
          defense:
            block: {disabled: true, modifier: 0, successLevelMod: 0}
            counterstrike: {disabled: false, modifier: 0, successLevelMod: 0}
          traits: {noBlock: true}
  system:
    body:
      structure:
        zones:
          - {name: Ear, shortcode: earzone, probWeight: 1}
          - {name: Body, shortcode: torsozone, probWeight: 2}
          - {name: Limbs, shortcode: limbszone, probWeight: 3}
        parts:
          - name: Ear
            shortcode: earpart
            bodyZoneCode: earzone
            roles: [vital, manipulator]
            canHoldItem: false
            probWeight: 10
          - name: Body
            shortcode: torsopart
            bodyZoneCode: torsozone
            roles: [core]
            canHoldItem: false
            probWeight: 20
          - name: First Limb
            shortcode: limb1part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
          - name: Second Limb
            shortcode: limb2part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
          - name: Third Limb
            shortcode: limb3part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
          - name: Fourth Limb
            shortcode: limb4part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
          - name: Fifth Limb
            shortcode: limb5part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
          - name: Sixth Limb
            shortcode: limb6part
            bodyZoneCode: limbszone
            roles: [locomotor, manipulator]
            canHoldItem: true
            probWeight: 5
        locations:
          - name: Ear
            shortcode: earloc
            bodyPartCode: earpart
            isFumble: true
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 5
            probWeight: 6
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Neck
            shortcode: neckloc
            bodyPartCode: earpart
            isFumble: true
            bleedingSusceptibility: high
            amputability: low
            shockValue: 5
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Back
            shortcode: backloc
            bodyPartCode: torsopart
            bleedingSusceptibility: medium
            amputability: none
            shockValue: 4
            probWeight: 8
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Belly
            shortcode: bellyloc
            bodyPartCode: torsopart
            bleedingSusceptibility: high
            amputability: none
            shockValue: 4
            probWeight: 6
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Sail
            shortcode: sailloc
            bodyPartCode: torsopart
            isStumble: true
            bleedingSusceptibility: low
            amputability: none
            shockValue: 1
            probWeight: 10
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: First Foot
            shortcode: limb1loc
            bodyPartCode: limb1part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Second Foot
            shortcode: limb2loc
            bodyPartCode: limb2part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Third Foot
            shortcode: limb3loc
            bodyPartCode: limb3part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Fourth Foot
            shortcode: limb4loc
            bodyPartCode: limb4part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Fifth Foot
            shortcode: limb5loc
            bodyPartCode: limb5part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
          - name: Sixth Foot
            shortcode: limb6loc
            bodyPartCode: limb6part
            isStumble: true
            bleedingSusceptibility: low
            amputability: medium
            shockValue: 2
            probWeight: 4
            protectionBase: {blunt: 1, edged: 0, piercing: 0, fire: 0}
      weight: {base: 10, calc: "10"}
      reachBase: 0
      bodyScaleBase: 0.45
      personalFatigue: enc + 5
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 30
        leaguesPerWatch: 2
        encumbrance: floor(wt/4)
        strMod: -5 * floor((str - 10) / 2)
        disabled: false
      - medium: aerial
        feetPerRound: 100
        leaguesPerWatch: 1
        encumbrance: floor(wt/4)
        strMod: -5 * floor((str - 10) / 2)
        disabled: false
---

# Appearance {#appearance}

Something drops from the high branches of the oak above you and does not fall. It spreads as it comes, six thin limbs flung out evenly around a round, furred body, and the gray-brown skin between them pulls taut into a sail with six corners. It slides across the clearing without a sound and lands on a fallen trunk on all six feet at once. It has no face. Where a head should be, a short neck rises from the top of the body and carries a great pale ear like the bell of a horn, and the ear swings round to you, all the way round, as you shift your weight. Three more of them are already on the trunk, each ear turned on you, and somewhere behind you, in the grass, a fifth is waiting. Then one of them speaks, in a slow, level voice: "Stand still, stranger. You are on our game-path, and the deer are coming."

# Dossier {#dossier}

The Skavel is the night hunter of [[place-velanthrgn|Velanthia]]'s forest-steppe, an animal of the old oak groves, the wooded ravines and the open plateaux between them that is found nowhere else. It is about the size of a large cat, seven to twelve pounds, with six limbs set evenly around a rounded body, a sail of skin between each pair of neighboring limbs, and in place of a head one great ear on a neck that turns half round. It has no eyes. The farmers call it a night-rat, a name the persons take as an insult. Alone it is an animal, a silent hunter of mice, small birds and large insects. Four to eight of them, raised to trust one another, make one [[lore-flkcharvad|Charvad]] person, and the animal is then a body of that person and no longer a creature of its own; persons hunt and herd deer, boar and wild cattle together. This note is about the animal; Charvad Folk is about the persons.

## Presentation

A skavel at rest looks like a fur bag the size of a cat, clinging to a trunk or a rock with six feet, with a pale funnel standing up out of it. It has no front and no back: it walks, climbs or turns any way without turning its body, and each of its six feet grips bark, stone or rope. The ear turns to every sound, and turns all the way round to follow one behind it.

Spread, it is a six-cornered sail. A skavel climbs a tall tree or a rock face, launches, and glides down and across, steering by flexing its limbs, to land on all six feet at once on a trunk a hundred yards off. A fringe of longer fur along the edges of the sail makes the glide silent. It cannot fly upward; every glide is paid for by a climb, which is why it keeps to country with tall trees and high rock, and crosses open ground low and on foot.

**The ear and the guards.** The ear is extraordinarily sensitive, and inside its rim lie thin membranes that close over it, partly or wholly, when the animal is among loud noise. A skavel with its ear guarded hears less and moves more slowly and more carelessly, and a person whose bodies are all guarded, at a forge, a human market or in a storm, is a duller person while it lasts.

**The beads and the threads.** Under the fur of the back lies a ring of small hard lumps the size of a barley grain, close under the skin, and from them a fine pale thread runs under the skin along the edge of each of the six sails. A trapper who skins one finds both. The persons say they hear one another's bodies through them; what they are, beyond that, no one has shown.

**Telling a person's body from a wild skavel.**

- **The thread.** A person that comes into a human town ties a red wool thread round one limb of each of its bodies. A grove person mostly does not.
- **The knot.** A cord of undyed flax round a limb, knotted once for each crossing of the Velanthian [[lore-velanthclt#the-turn|turn]] the body has heard, marks a body of a caller, a person that keeps a field's count of harvests.
- **The company.** A person's bodies keep within about forty paces of one another, and there are never fewer than four or more than eight. Wild skavels hunt alone or in a mother's family of two or three.
- **The single mind.** A person's bodies turn their ears together and do not glide off from one human walking up to them. Several may be doing different work at once: one listening down the path, two holding a net, one carrying a sling.
- **The voice.** A person speaks, in Velanthian, in several voices at once if it likes. A wild skavel mimics a sound it has heard often, a dog, a bell, a word, and does not answer.

A body cut off from its person, by distance, a cellar or a metal cage, behaves as an animal, but a tame one: it comes to a hand, takes food from it, and repeats words the person said in its hearing.

## In the Land

The skavel lives in the forest-steppe of Velanthia, wherever there is height to launch from and cover to den in: the old oak groves along the rivers, the wooded ravines and lone trees of [[place-longbalks|the Long Balks]], and the rock outcrops at the ravine heads. It hunts the open plateaux and meadows between, where the deer, the wild cattle and the hares graze, crossing open ground on foot at night, low in the grass, and gliding wherever a tree or a rock gives it height. It keeps to its own country and comes to the human towns only as a body of a person on its own business.

## Key Behaviors

A skavel hunts by ear, mostly at night and in the half-light, which are nothing to an animal that cannot see. It hears a mouse under leaves or a beetle in bark, climbs above it, and drops on it in a silent glide. Wild skavels den alone in hollow trees and rock clefts. They pair in late winter, and the female bears two or three young in a hollow high in an oak in spring and nurses them through the summer. A skavel lives about twelve years in the wild and up to twenty in a person's care. Young taken from the den and fed by hand grow tame and trusting, and that trust is how a person takes one in.

## What the Farmers Do

The villages of the lowland call the skavel a night-rat. A wild one takes chicks and eggs from a yard at the edge of a wood, it talks in human voices from the trees at night, and the farmers say it brings bad luck. They keep dogs against it, set box-traps at their own wood margins, and some villages still nail a bounty board on the headman's door, a copper an ear. A farmer cannot tell a wild skavel from a person's body by looking, and the persons do not accept that as an excuse: a house that kills a person's body pays the body-price, first in voices at its windows, then in its beasts, and last in a hunt for the man, unless the village pays for him. The villages nearest the ravines have let the bounty drop and warn off trappers who come from elsewhere. The bounty is field law, spoken again by each generation that comes to rule a field, and no field pays it on a body with a knotted flax cord round a limb; the field answers that killing itself. Their children learn not to whistle in the ravines at night and never to trap what answers, and their men do not walk a ravine after dusk.

## Signs

- A short, close-cropped track of six round feet in a ring, in mud or snow, pointing every way at once.
- A deer down in the grass at a ravine's lip with six-toed tracks all round it and no wolf track among them.
- A voice in the trees at night saying a word in a neighbor's voice, and the neighbor at home.
- A pale ear standing up from a high branch, turning as a rider passes below.
- A woven fence closing the mouth of a side-valley, and deer grazing behind it with no herdsman in sight.
- A bounty board on a headman's door with nothing nailed to it, and an old row of nail holes.
- A red wool thread caught on a bramble.

## Combat Strategy

A lone skavel does not fight a human. It climbs out of reach and glides off, and comes back when the human has gone. A mother drives off a marten or a wildcat from her young by dropping on it from above. A lone skavel uses no tools; a body cut off from its person only clings to whatever it was holding.

A person is another matter, and the [[lore-flkcharvad#fighting|Charvad Folk]] note sets out how persons hunt and fight. Its bodies divide the work: some drive with mimicked voices from two or three sides, some wait silent on a roof or a ravine lip, and all of them drop together, out of the dark, with blades lashed to their limbs. It places every foe exactly by ear and needs no light. Loud noise, which makes it guard its ears, metal around a body, lightning, and anything that splits its bodies are what work against it.

## Attack Methods

### Claw

The skavel drops onto its target with all six feet and rakes with the claws, and a blow from above lands on the scalp, the neck or the back of the hand.

### Bite

The small mouth under the rim of the ear bites hard and holds, as it holds a hare.

## Special Abilities

### The Ear

A skavel hears the faintest sound and turns its ear to it, so a human who moves near one is heard however quietly he moves. A person, hearing through four to eight ears at once, places a sound exactly: a mouse under leaves, a footstep behind a wall, a whisper across a courtyard.

### Silent Glide

The fringed sail makes no sound, and a skavel gliding at a target in the dark is not heard until it lands. A glide is rolled with Acrobatics, and a glide from a branch or a rock onto a foe below ends in a Claw strike with every foot at once.

### Tools

As a body of a person, a skavel holds a tool in two or three of its feet while it clings or glides with the rest, and several bodies work one tool together. A lone skavel uses no tools, and a body cut off from its person only clings to what it held.

### Mimicry

A skavel repeats any sound it hears often: a word, a bell, a dog, a voice. A person can make several sounds at once, one through each body, and sound like a crowd, a kennel of hounds or a band of players; it drives prey that way, from several sides together, toward bodies waiting silent.

### The Beads

Through the beads under its skin and the threads along its sails, a skavel joins the other bodies of its person, and the joining is cut by distance beyond about forty paces, by earth, stone and water, and above all by metal. A lone skavel carries the beads and joins nothing.

### As a Person {#as-a-person}

When a party meets a person as an opponent, it is run as one mind with several bodies. Each body is a Skavel actor of its own, with this note's attributes, strike modes and body for its own wounds. A GM who wants a sheet for the whole person builds a cohort by hand, since this content builds no cohort: one actor for the mind alone, with the mind's attributes and its learned skills, holding no gear, weapons, armor or carried goods, as director and leader; each body its own Skavel actor and a member, with its physical attributes, its wounds, its bodily skills and the items it carries, shared with the cohort. Each body is a separate actor with a shortcode of its own, since the system refuses a second actor of the same kind with the same shortcode: name the bodies after the person and number them, as Teshosvel One to Teshosvel Four, with shortcodes to match. The [[doc-charvadadvguide#playing-a-charvad|Charvad Adventurer's Guide]] sets it out. The person as a whole adds:

Bodies
: 4–8 (roll 1d4+4 for a person met at random), counted from the cohort's roster as its living body members; a body killed, caged or carried out of reach leaves the count, and below four the person ends and its last bodies flee as wild skavels

Reach
: All bodies within about forty paces; a body beyond it acts as a lone skavel

Hearing
: Places every sound in reach exactly; Awareness is the mind's skill, its base set by the GM from the keenest body's Perception and the mind's Will, rolled once for the whole person with the penalty of any body whose ears are guarded or wounded, and it is never surprised in the dark

Arms
: Each body may hold one of: a [[weapongear-kni|knife]] or a flint blade lashed to a limb; a [[weapongear-slng|sling]] and stones; a [[weapongear-bgun|blowgun]] and darts. Two bodies together work a [[weapongear-spr|spear]] or a [[weapongear-snwbkbow|sinew-backed bow]], with a third aiming it by ear. Four bodies together carry and drop a [[weapongear-net|net]]

Mimicry
: Any sound it has heard, from several bodies at once

Weaknesses
: Loud noise forces its ears guarded, and its hearing falls to a human's; metal around a body cuts it out; lightning disorders it; it cannot see, read or climb a smooth wall

## Attributes

Strength
: 4-7 (1d4+3)

Endurance
: 7-10 (1d4+6)

Dexterity
: 10-15 (1d6+9)

Agility
: 12-17 (1d6+11)

Perception
: 20-25 (1d6+19)

Scent
: 5-8 (1d4+4)

Aura
: 5-8 (1d4+4)

Will
: 8-13 (1d6+7)

Reasoning
: 4-7 (1d4+3)

Creativity
: 4-7 (1d4+3)

Voice
: 12-17 (1d6+11)
