---
shortcode: aghrzrpyrgkt
name: {full: Ághrazur Pirgikot}
type: being
subType: npc
description: "A Bizarian caravan escort of enormous size and long field service, who sells his sword to merchants crossing the Bizarian lands and works free of any army."
tags: [soldiery]
data:
  icon: icon-person
  templatePriority: null
  archetypes: [warrior]
  occupation: Man-at-Arms
  lore: []
  culture: byzarianclt
  homes: [byzariargn]
  affiliations: {byzarianlg: {rank: 3}, arldnpnthn: {rank: 1}}
  gender: male
  species: humanflk
  born: "690.350"
  height: 6' 5"
  weight: 247 lbs
  frame: massive
  appearance:
    eye_color: brown
    hair_color: dark_brown
    skin_color: fair
    complexion: [smooth]
    hair_texture: curly
    facial_hair: short_beard
    nose: broad
    extra_features: [tattoo on arm]
  packFolder: helladbyzaria
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 9}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 27}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 43}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 47}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 25}}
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

Ághrazur Pirgikot is striking in his proportions—6'5" tall with a massive, heavily muscled frame that makes him the largest man in most rooms he enters. His dark brown hair is thick and curling, worn to his collar in the [[lore-byzarianclt|Bizarian]] style, and his brown eyes are unexpectedly gentle in a face built for war. A sprawling serpent tattoo in dark ink covers his right shoulder and upper arm, the mark of the Black Serpent Company. His features are broad and heavy-boned, with a wide nose and a strong chin softened by a neatly trimmed black beard. He wears a polished mail hauberk over a padded coat, kurbul greaves, and a broadsword that looks almost proportional in his enormous grip.

# Dossier {#dossier}

Ághrazur was born into a Bizarian trading family and never wanted its counting-house. At sixteen, instead of taking a position in his father's company, he joined the Black Serpent Company, a private military company that guarded merchant convoys through the crossroads of the [[place-byzariargn|Bizaria Region]]. The company had no great name, but it brought its convoys through, and in eight years Ághrazur rose to a senior post by doing well the work others thought beneath them.

When he was twenty-four, the Black Serpent Company disbanded after a disastrous campaign against bandits who had political protection. Ághrazur was left with no company and a serpent tattoo that marks him as a soldier wherever he goes. He has since hired himself out as a caravan escort to merchants moving goods across the Bizarian territories and toward the western realms. Most contracts ask him to walk beside a wagon and look too large to rob; a few end in a fight against men trained as soldiers.

Now twenty-nine, Ághrazur is known as reliable and expensive. He has saved enough to think of retiring within a decade, and the thought of a settled civilian life unsettles him more than the roads do. He keeps to himself, and the end of his company stays with him: its commanders gave way to political pressure and abandoned their soldiers in the field.

## Psyche

### Personality

Ághrazur is quiet, a man whose size has long done his talking for him. He watches before he acts and is patient with anyone struggling to explain themselves. His humor is dry and rare, and an employer's account of his own cargo is its favorite target.

### Motivation

Ághrazur wants to answer to nobody. The commanders who spent his company under political orders taught him that institutional loyalty is a debt only the soldier pays, and he means to have enough money that he never again has to follow an order he judges wrong. He admits his second want less readily: to keep other soldiers from being betrayed as the Black Serpents were.

### Strengths

He learned to fight in eight years of convoy work with the company and five on his own since, and he reads a threat quickly and correctly. He is hard to intimidate and keeps his head under pressure.

## Social

Soldiers and merchants both respect Ághrazur, and he belongs fully to neither. His Bizarian origin shows and matters little to him. He keeps no fixed home: his home is the [[place-byzariargn|Bizaria Region]] at large, wherever the caravan roads take him, and the Game Master places him where the campaign needs him.

## Companions

### Patrons

**Master Merchant [Storon Kantakouzenios]{.name data-type="being/npc"}**—A wealthy merchant who has hired Ághrazur for his larger shipments over the past five years. Storon pays generously and, which Ághrazur values more, does not dictate every step or ask for needless risks. Their dealings are business only, but Storon has begun suggesting that Ághrazur take permanent employment with his merchant house, with wealth and security that freelance work does not offer.

### Enemies

[Nikómarzan Varakazur]{.name data-type="being/npc"}—The military officer whose orders broke the Black Serpent Company. Nikómarzan acted under political pressure and knew what the orders would cost; he sacrificed soldiers he commanded to satisfy higher authorities. Ághrazur has heard rumors that Nikómarzan was promoted for his "effective command" of a difficult situation, and that promotion is what he cannot forgive.

## Plot Hooks

Sealed Crates at Double Rates
: Master Merchant Storon Kantakouzenios hires Ághrazur at twice his usual rate to escort a caravan of sealed crates that nobody may open. Bandits then strike with exact knowledge of the route and the day. Ághrazur suspects the route was sold and wants to learn how the bandits knew it before the next stage, while the contract still forbids him to look inside the crates.

The Lieutenant Who Was Reported Dead
: An injured man staggers into a caravan camp and proves to be [[being-mazhreliongh|Mazhrelion Ghotidek]], Ághrazur's lieutenant, reported killed five years ago. He says the official report is false and asks Ághrazur to help him carry his evidence against Nikómarzan Varakazur to a public hearing, at the risk of both their lives.

A Place in the House
: Storon Kantakouzenios offers Ághrazur permanent employment with his merchant house, with wealth and security no freelance contract gives. Taking it binds him to one master again, and refusing risks the best patron he has had in five years.

:::secret {title="Further hooks"}
What Kantakouzenios Moves
: The sealed crates Kantakouzenios has Ághrazur guard hold restricted military supplies bound for a political faction, and the bandits are soldiers sent to seize them. The patron Ághrazur respects most is arming a political faction, and political pressure is what ruined his company.

The Report Mazhrelion Carries
: The Black Serpent soldiers listed as killed in action were executed on command to cover the political corruption behind the disaster. Mazhrelion holds evidence of it, and his life is in danger for it.

:::
