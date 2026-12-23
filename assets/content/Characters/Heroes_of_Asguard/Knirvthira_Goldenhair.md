---
shortcode: knrvthyrgldnhr
name: {full: Knirvthira Goldenhair, given: Knirvthira, en: [Goldenhair]}
type: being
subType: character
description: "A courtesan and power broker who rises from a brothel to the city's elite."
tags: [hero, heroes-of-asguard, administration]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [courtier]
  occupation: Courtesan and Power Broker
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: female
  species: humanflk
  born: unknown
  died: unknown
  height: 5' 8"
  weight: 150 lbs
  frame: medium
  appearance:
    eye_color: blue
    hair_color: blonde
    skin_color: fair
    complexion: [clear]
    hair_texture: wavy
    hair_style: long
    nose: straight
    mouth: full
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 15}}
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

Knirvthira stands 5'8" with a medium, curvaceous frame, weighing about 150 pounds. Her fair skin is luminous and carefully tended, and her golden blonde hair—her most famous feature—cascades past her shoulders in shining waves that catch the light even in dim rooms. Her blue eyes are large, bright, and dangerously perceptive, missing nothing while revealing only what she chooses. Her features are beautiful in a way that stops conversations—high cheekbones, a straight nose, a full mouth, and delicate brows over eyes that can shift from inviting warmth to arctic coldness in an instant. Despite the hardship of her past, she carries herself with regal poise, every movement deliberate and assured. Knirvthira dresses in rich fabrics—deep reds, golds, and midnight blue—cut to flatter and command attention. Gold rings and a choker of garnets accent her throat, and she wears a subtle perfume of rose and amber that lingers after she has left a room.

# Dossier {#dossier}

Knirvthira was born into poverty, her family struggling to make ends meet in a small, barren village. Despite her humble beginnings, Knirvthira possessed a radiant beauty that turned heads wherever she went. Her fortunes seemed to change when a wealthy merchant promised her a life of comfort and abundance, but his true intentions were far darker. Instead of luxury, Knirvthira found herself sold to a brothel in the city of [[place-gnaldurholm|Gnaldurholm]]. Knirvthira refused to be broken and set out to turn the brothel to her own advantage. With determination and what she believed to be [[lore-solrundty|Solrún]]'s blessing, she rose within the establishment, eventually taking control and transforming the [Gilded Cage]{.name data-type="affiliation/venture"} from a brothel into a luxurious salon where the city's most influential figures came for both pleasure and guidance.

The saga of Knirvthira Goldenhair tells how she learned the art of persuasion and business from [Snirvinda the Silver-Tongued]{.name data-type="being/npc"}, the brothel's madam, and used her beauty and intelligence to captivate the city's elite. Her most famous achievement came when she orchestrated the downfall of [Vruldmil]{.name data-type="being/npc"}, the very merchant who had sold her. Using her network of clients, she uncovered his illicit dealings and brought about his disgrace. When the destitute merchant came to the brothel seeking solace, Knirvthira offered him a place—not as a lover, but as a servant in the house he had sold her to. Under her guidance, powerful men like **Jarl [Hrundvir Blackwood]{.name data-type="being/npc"}** and [Tvarnmil Ironfist]{.name data-type="being/npc"} prospered, while she accumulated wealth and influence that rivaled any noble house.

## Where the Songs Leave It {#now}

A house in a southern port is shown to visitors as hers, and the families of two jarls trace their patronage to her counsel. Freedwomen who bought their release say her name in the contract hall as a witness-oath.

## Psyche

### Personality

Knirvthira is magnetic and dangerous. She is pragmatic to the bone, having learned early that sentiment is a luxury the poor cannot afford. She is warm and charming when it serves her purpose and cold as northern steel when it does not. Hard as she is, she is fiercely protective of the exploited, and she uses her power to shelter women caught where she once was and to set them on their feet. She never forgets a slight, and her patience in pursuing vengeance is famous.

### Motivation

Knirvthira seeks to build an empire of influence that will protect her and those she cares about from ever being vulnerable again. She uses wealth, information, and alliances to keep anyone from threatening her position. Under the ambition lies a need to prove that neither her birth nor the people who exploited her decided what she is worth. She also quietly seeks the merchant Vruldmil's network of contacts in the slave trade, working to dismantle it from within.

### Strengths

In the songs, Knirvthira's network of informants and clients spans the highest levels of Gnaldurholm society, giving her access to secrets that can make or break fortunes. Her salon, the Gilded Cage, is the most exclusive gathering place in the city, and its invitations are fought over. She is a master of reading people and situations, and her business acumen has turned her establishment into one of the most profitable enterprises in the north. Her personal guard, drawn from women she has rescued from exploitation, is fiercely loyal and surprisingly well-trained.

## Social

## Companions

### Patrons

**Jarl Hrundvir Blackwood**—A powerful noble whose political fortunes Knirvthira guides for years. He provides political protection and legitimate business connections.

**Tvarnmil Ironfist**—A wealthy merchant who owes much of his success to Knirvthira's counsel. He funds her operations and provides commercial intelligence.

### Enemies

**Vruldmil's Surviving Allies**—The slave trader's former associates who fear Knirvthira's growing power and the exposure of their own crimes.

The [[affiliation-mrltycncl|Morality Council of Gnaldurholm]]—A group of religious conservatives in [[place-gnaldurholm|Gnaldurholm]] who view Knirvthira's establishment as a den of sin and her influence as a corruption of the city's values. In the songs, they seek to shut down the Gilded Cage and exile Knirvthira. The Council still presses for the same against the salon's present mistress, [[being-krldsldslvrltch|Kraldselda Silverlatch]].

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the mistress of the Gilded Cage is [[being-krldsldslvrltch|Kraldselda Silverlatch]], and a party that wants the salon's help deals with her.

The Slave Ring
: Knirvthira discovers that Vruldmil's slave trading network is still operating under new management, and children are among the victims. She needs agents who can infiltrate the ring and destroy it from within.

The Gilded Cage's Secret
: One of Knirvthira's most trusted allies has been turned by the Morality Council and is feeding them information. Knirvthira must identify the traitor before her enemies have enough evidence to move against her.

The Noble's Proposal
: Jarl Hrundvir has proposed marriage, which would give Knirvthira legitimate noble status but could also make her a target for his political enemies. The decision is complicated by the arrival of a figure from her past who offers a very different kind of future.
