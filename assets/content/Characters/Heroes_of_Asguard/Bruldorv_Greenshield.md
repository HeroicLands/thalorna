---
shortcode: brldrvgrnshld
name: {full: Bruldorv Greenshield, given: Bruldorv, en: [Greenshield]}
type: being
subType: character
description: "A farmer and protector of the fields who goes into the ancient forest to end a drought."
tags: [paragon, heroes-of-asguard, soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric, woodsman]
  occupation: Farmer and Protector
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: male
  species: humanflk
  born: unknown
  died: unknown
  height: 6'
  weight: 210 lbs
  frame: heavy
  appearance:
    eye_color: green
    hair_color: brown
    skin_color: fair
    complexion: [ruddy]
    face_shape: broad
    brow: heavy
    mouth: full
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 13}}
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

Bruldorv stands 6'0" with a heavy, broad-shouldered frame, weighing about 210 pounds. His fair skin is deeply tanned from a lifetime working outdoors in all seasons, and his brown hair is thick and unruly, kept back with a simple leather cord. His green eyes are warm and steady, crinkling at the corners when he smiles, which is often. His features are broad and open, with a wide face, a blunt nose, full lips, and heavy brows above honest, uncomplicated eyes. Earth is always under his fingernails and worked into the creases of his weathered hands. Bruldorv wears practical farmer's clothing—a heavy linen tunic, leather breeches, and sturdy boots—with a green-painted wooden shield slung across his back and a worn oak staff in hand. Sprigs of fresh herbs are tucked into his belt, and the scent of turned earth follows him wherever he goes.

# Dossier {#dossier}

Bruldorv was born into a family of farmers who lived in harmony with the land. From an early age, he showed an innate connection to nature, able to coax life from even the most barren soil. As he grew, he became known as Greenshield, a protector of the fields and forests, and under his care the land stayed fertile and his people prospered. Bruldorv served [[lore-frodvindty|Frodvin]], the god of fertility, agriculture, peace, and healing, in all he did, and he became a leader in his community, teaching others to respect the earth and to live in harmony with it.

The saga of Bruldorv Greenshield tells of his battle against a terrible drought that threatened to starve his people. For months, no rain fell, and the crops withered. Bruldorv journeyed deep into the ancient forest to find the [Heart of the Wild]{.name data-type="place/site"}, a sacred grove where Frodvin himself had once walked. He found the grove guarded by a fearsome beast—a manifestation of the drought's anger. Unarmed, Bruldorv faced the beast with nothing but his faith in Frodvin, calming its rage with words of peace. In a final act of devotion, Bruldorv offered his own life in exchange for the return of the rains. Moved by his selflessness, Frodvin granted him the power to heal the land without sacrifice.

## Where the Songs Leave It {#now}

Farmers in the dry reaches leave the first sheaf at a ring of old oaks they call the Heart of the Wild, and the hov of Frodvin does not say which grove the song means. Two families claim descent from him, and each holds the other's grove to be a copy.

## Psyche

### Personality

Bruldorv is warm, patient, and deeply connected to the rhythms of the natural world. He speaks with the measured cadence of a man who has spent years observing the slow growth of crops and the patient turning of seasons. He is generous to a fault, often giving away more than he can afford to those in need. He avoids violence whenever possible but will fight with surprising ferocity when the land or its people are threatened. He has a deep, booming laugh and a talent for putting anxious people at ease.

### Motivation

Bruldorv wants the northern peoples to keep faith with the land that feeds them; he believes they have grown too focused on war and conquest and have forgotten their duty to it. He dreams of establishing a network of sacred groves throughout the north where Frodvin's blessings can protect the harvests and heal the wounded earth.

### Strengths

Bruldorv's connection to the earth gives him an intuitive understanding of agriculture, weather patterns, and natural cycles that borders on the supernatural. He can sense blight, drought, and corruption in the land and knows how to address each. His willingness to sacrifice himself for others inspires fierce loyalty in those who know him. In combat, he fights with a staff and shield, using a defensive style built on patience and endurance.

## Social

## Companions

### Patrons

[The Grove-Keepers of Frodvin]{.name data-type="affiliation"}—A network of priests and druids who tend sacred groves throughout the northern lands. They recognize Bruldorv's special connection to Frodvin and provide him with knowledge, supplies, and ritual support.

**The jarl of [[place-hvulgdal|Hvulgdal]]**—A wise ruler who values Bruldorv's counsel on agricultural matters and gives him authority over the management of the dale's harvests.

### Enemies

[The Ash Reavers]{.name data-type="affiliation"}—Raiders who practice scorched earth tactics, burning fields and salting the land as they go. Bruldorv has sworn to stop them.

[[being-svlthsldashnmdn|Svilthselda Ashenmaiden]]—Though Svilthselda serves [[affiliation-svartbrandur|Svartbrandur]] with nobler intentions than most, her belief in purifying fire sets her against Bruldorv, who works for growth and nurture. Their philosophical conflict has led to tense confrontations.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the steward of the dale's harvests at [[place-hvulgdal|Hvulgdal]] is [[being-flrnrvsdkpr|Flirnorv Seedkeeper]].

The Dying Grove
: One of Frodvin's sacred groves is withering for no apparent reason. Bruldorv must discover the source of the corruption before it spreads to the surrounding farmland.

The Harvest War
: Two settlements are fighting over a disputed tract of fertile land. Both claim Frodvin's blessing, and both are willing to kill to keep it. Bruldorv must find a way to resolve the dispute peacefully or choose a side.

The Seed of Life
: Bruldorv has learned of a legendary seed said to have been planted by Frodvin himself, capable of restoring life to any dead land. It is hidden in a place of great danger, and many forces seek it for their own purposes.
