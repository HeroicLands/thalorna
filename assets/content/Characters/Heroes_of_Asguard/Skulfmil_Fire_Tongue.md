---
shortcode: sklfmylfrtng
name: {full: Skulfmil Fire-Tongue, given: Skulfmil, en: [Fire-Tongue]}
type: being
subType: character
description: "An agitator and orator who brings the city of Tvurnholm to its knees with stories."
tags: [hero, heroes-of-asguard, underworld]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [courtier]
  occupation: Agitator and Orator
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: male
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 10"
  weight: 175 lbs
  frame: medium
  appearance:
    eye_color: green
    hair_color: brown
    skin_color: fair
    complexion: [sun_kissed]
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 17}}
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

Skulfmil stands 5'10" with a medium, energetic frame, weighing about 175 pounds. His fair skin is ruddy with health and frequent gesticulation, and his brown hair is worn in a fashionable style that he adjusts to match whatever audience he is playing to. His green eyes are bright and restless, sparking with the manic energy of a man who cannot stop thinking or talking. His features are mobile and expressive—a face built for performance, with an angular jaw, a sharp nose, an animated mouth, and brows that leap and furrow with every shift in his rhetoric. His most striking feature is his voice—rich, resonant, and capable of carrying across a crowded hall or dropping to an intimate whisper that draws listeners close. Skulfmil dresses well but not extravagantly, favoring traveling bard's garb that allows him to blend in at any social level. He carries a small hand drum and a sheaf of broadsheets tucked into his belt—the tools of his particular brand of chaos.

# Dossier {#dossier}

Skulfmil was born with a gift for words, a natural storyteller and orator whose speeches could rally the disheartened and inspire the downtrodden. But his talent for persuasion came with a darker side—he was just as adept at stirring up trouble and inciting chaos with his words. Skulfmil quickly realized that he could use his gift to manipulate those around him, turning friends against one another and causing unrest wherever he went. In his saga, under [[lore-velgrimurdty|Velgrimur]]'s guidance, Skulfmil embraced his role as a provocateur, using his fiery words to disrupt order and bring about change through chaos.

The saga of Skulfmil Fire-Tongue tells of how he brought the city of [[place-tvurnholm|Tvurnholm]] to its knees with nothing but his voice. Tvurnholm was known for its strict laws and rigid social order. Skulfmil entered the city disguised as a traveling bard and began telling stories that questioned the city's laws, mocking the rulers and encouraging the people to think for themselves. As his influence grew, the people began to rebel, and soon the city was engulfed in riots. When the rulers realized what had happened, it was too late—Skulfmil had already moved on, leaving the city in ruins.

## Where the Songs Leave It {#now}

The rulers of [[place-tvurnholm|Tvurnholm]] forbid the telling of his stories in the street, and the city's bards tell them in private houses with the shutters closed. A traveler who asks for a tale of the city is given a different one in each house.

## Psyche

### Personality

Skulfmil is charismatic and provocative, a man who believes that the existing social order is rotten and that chaos is the necessary first step toward something better. He is witty, passionate, and dangerously persuasive, with an ability to articulate the grievances that ordinary people feel but cannot express. He is also deeply irresponsible, rarely staying to see the consequences of the revolutions he sparks. He tells himself this is because his work is to light the fire, not tend it, but the truth is that he fears what he would see if he looked back.

### Motivation

Skulfmil believes that rigid social structures are prisons that benefit only those at the top, and that the common people deserve the freedom to shape their own destiny. He uses gifts he attributes to Velgrimur to tear down oppressive systems, believing that what rises from the ashes will be better. His deeper motivation is a need to matter—to prove that words alone can change the world and that the pen (or tongue) truly is mightier than the sword.

### Strengths

Skulfmil's oratory is supernaturally persuasive; his words can stir emotions, change minds, and incite crowds to action. He is a master of rhetoric who can argue any position convincingly and identify the fault lines in any society. His ability to disguise himself and blend in allows him to operate in hostile environments with ease. His network of sympathizers and agents in various cities gives him intelligence about political conditions and potential targets for revolution.

## Social

## Companions

### Patrons

[The Free Speakers]{.name data-type="affiliation"}—A loose network of revolutionary thinkers who share Skulfmil's belief that the current social order must be torn down. They provide him with safe houses, intelligence, and financial support.

[[lore-velgrimurdty|Velgrimur]]—In the saga, the god of chaos finds Skulfmil's work endlessly amusing and provides subtle supernatural assistance, ensuring that his words carry extra weight and that he always escapes just in time.

### Enemies

**The Rulers of [[place-tvurnholm|Tvurnholm]]**—The city's governing council places the largest bounty in northern history on Skulfmil's head, dead or alive.

[The Order of Stability]{.name data-type="affiliation"}—A secretive organization dedicated to maintaining the existing social order. They view Skulfmil as one of the most dangerous individuals in the north and employ agents specifically tasked with silencing him.

[[being-knlthnlwgvr|Knalthann Lawgiver]]—The champion of law sees Skulfmil's work as destructive anarchy that leaves ordinary people worse off than before. Their philosophical opposition is deeply personal for both men.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the council of [[place-tvurnholm|Tvurnholm]] reads his bounty into its rolls at every new year, and its registrar [[being-hvlgthrdvrnmk|Hvalgthira Dvurnumak]] keeps those rolls.

The City That Burned
: A city that Skulfmil destabilized years ago has descended into warlord rule that is far worse than the government he helped overthrow. He must face the consequences of his actions and decide whether to help—or move on as he always does.

The Silence Campaign
: The Order of Stability has developed a way to magically suppress Skulfmil's voice. Without his greatest weapon, he must find another way to survive and continue his work.

The Tyrant's Fall
: A terrible tyrant rules a northern city, and the oppressed people have begged Skulfmil for help. For once, the revolution seems justified—but the tyrant's spymaster is one step ahead, and the city is a trap.
