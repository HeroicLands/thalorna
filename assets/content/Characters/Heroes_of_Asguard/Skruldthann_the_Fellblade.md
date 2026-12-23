---
shortcode: skrldthnflbld
name: {full: Skruldthann the Fellblade, given: Skruldthann, en: [the Fellblade]}
type: being
subType: character
description: "A raider turned Helspawn warlord in Nahild's service who hunts a holy order of Eidgar."
tags: [demigod, heroes-of-asguard, unguilded, soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior]
  occupation: Helspawn Warlord
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {kngdmnrdhm: {rank: 0}}
  gender: male
  species: humanflk
  born: unknown
  height: 6' 4"
  weight: 250 lbs
  frame: heavy
  appearance:
    eye_color: grey
    hair_color: brown
    skin_color: pale
    complexion: [scarred]
    hair_style: locked
    face_shape: broad
    nose: crooked
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 4}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: affiliation-nahild}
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
      weight: {base: null, calc: "(9 * str) + 50"}
      reachBase: 0
      bodyScaleBase: 1
      personalFatigue: "enc + 5"
    currentMoveMedium: terrestrial
    movementProfiles:
      - medium: terrestrial
        feetPerRound: 50
        leaguesPerWatch: 5
        encumbrance: "floor(wt/4)"
        strMod: "-5 * floor((str - 10) / 2)"
        disabled: false
    defaultCombatGroup: null
---

# Appearance {#appearance}

Skruldthann stands 6'4" with a towering, heavily muscled frame, weighing well over 250 pounds even in undeath. His pale skin has a terrible deathly pallor, stretched tight over slabs of muscle that should not function without living blood. His brown hair is matted into thick locks caked with old blood, and his gray eyes are flat and predatory, devoid of warmth or mercy. His features are brutal—a broad face, a heavy jaw, a nose broken in life and never set, thick scarred brows, and a mouth that curls in a permanent sneer. The ragged wound across his throat that killed him as a mortal remains visible and unhealed, a grim reminder of the violence that birthed his undeath. He wears battered plate armor blackened with soot and blood, draped with trophies taken from slain knights. His cursed fellblade—a massive, dark-edged sword—is always in hand or within reach.

# Dossier {#dossier}

Skruldthann was once a brutal and savage warrior, known for his unmatched strength and his love of slaughter. Born into a clan of raiders, he quickly rose to prominence through sheer ferocity, leading his people in bloody campaigns across the land. Skruldthann's insatiable hunger for violence eventually led him to worship [[lore-nahilddty|Nahild]], drawn to her promise of eternal chaos. In his final battle as a mortal, Skruldthann was mortally wounded, but instead of succumbing to his injuries, he was reborn as a Nightwight—a [[being-tereb|tereb]], in the learned word—a towering figure of undeath with an unquenchable thirst for blood. In his saga, now empowered by Nahild's dark magic, Skruldthann set out to create a legion of warriors as deadly and ruthless as he was.

The saga of Skruldthann the Fellblade tells of his campaign against a holy order of knights dedicated to [[affiliation-eidgar|Eidgar]]. Seeking to destroy those who upheld justice and order, Skruldthann began hunting the knights one by one, turning their bodies into [[lore-undead|Undead]] (Helspawn) warriors who served his will. The climax of his campaign came when he laid siege to the knights' stronghold, wielding a cursed blade that could shatter steel. He led his forces in a relentless assault, slew the leader of the knights, and claimed the fortress as his own—a citadel of death from which he and his Nightwights launched raids on the surrounding lands.

## Where the Songs Leave It {#now}

His citadel is the fortress he took from the knights of Eidgar, and the land around it is dying. His raiders, living and dead, ride out from it against the surrounding lands, and the knights who raised a new order from the ashes of the one he destroyed are sworn to take the fortress back.

## Psyche

### Personality

Skruldthann is savage and direct, lacking the intellectual sophistication of [[being-hvrnrvdthmg|Hvirnorv]] but compensating with raw brutality and an animal cunning that makes him unpredictable. He revels in violence and takes visceral pleasure in the fear he inspires. Unlike Hvirnorv, who schemes from the shadows, Skruldthann leads from the front, his cursed blade singing through the air. He has a twisted sense of honor—he respects worthy opponents and sometimes spares those who fight bravely, adding them to his retinue rather than his army of thralls.

### Motivation

Skruldthann seeks to build an army that will conquer the entire northern coast, creating a kingdom of the dead where strength is the only law. He has no interest in transcendence or philosophical questions about death—he simply wants to fight, conquer, and dominate, forever. The endless nature of undeath appeals to him precisely because it means the war never has to end.

### Strengths

Skruldthann is a devastating melee combatant whose cursed fellblade can shatter enchanted steel and drain the life force of those it wounds. As a Nightwight, he possesses supernatural strength, speed, and resilience. His army of [[lore-haugverdir|hrúmverdir]] and living raiders is the most organized military force in Nahild's service, capable of conducting sustained campaigns rather than mere raids. Years of raiding have honed his tactical instincts, and they make him a dangerous commander in the field.

## Social

## Companions

### Patrons

[[lore-nahilddty|Nahild]]—In the saga, the goddess finds Skruldthann useful as a blunt instrument of destruction and provides him with the dark energy to maintain and expand his Helspawn army.

[[being-hvrnrvdthmg|Hvirnorv the Deathmage]]—Though their relationship is tense, Hvirnorv provides Skruldthann with necromantic support and intelligence in exchange for military cooperation against mutual enemies.

### Enemies

[The Order of the Shining Shield]{.name data-type="affiliation/order"}—A new knightly order risen from the ashes of the one Skruldthann destroyed. They have sworn to reclaim their lost fortress and avenge their fallen brothers.

The hov of [[lore-thrunvalddty|Thrunvald]]—The god's priests hold the Helspawn an affront to the natural order, and their songs set [[being-sklfrvthndrstrk|Skalforv Thunderstrike]] against Skruldthann's forces more than once. They count the fellblade's raiders among their enemies.

## Plot Hooks

The Fortress of Bones
: Skruldthann's captured fortress has become a nexus of dark energy, and the land around it is dying. A coalition of forces must assault the fortress and destroy its dark heart before the corruption spreads further.

The Living Generals
: Several of Skruldthann's most effective commanders are living warriors who serve him willingly. Turning them against their master could cripple his army from within.

The Fell Blade's Origin
: Skruldthann's cursed weapon has a history that predates him. Discovering its origin and weakness could provide the key to defeating him in combat.
