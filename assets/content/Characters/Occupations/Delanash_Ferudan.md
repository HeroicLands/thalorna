---
shortcode: delnshfrdn
name: {full: Delanash Ferudan}
type: being
subType: npc
description: "A freckled officer of the barred fort at Gharzadez, born to the Dunhari tribes, who rose from volunteer to the commander's second by merit."
tags: [soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior]
  occupation: Man-at-Arms
  lore: []
  culture: dunhariclt
  homes: [gharzadez]
  affiliations: {kngdmmrdd: {rank: 4}, dunhartrbs: {rank: 3}, mizhara: {rank: 1}}
  gender: female
  species: humanflk
  born: 599.325
  height: 6' 3"
  weight: 262 lbs
  frame: massive
  appearance:
    eye_color: amber
    hair_color: chestnut
    skin_color: medium
    complexion: [freckled]
    face_shape: square
    brow: heavy
    extra_features: []
  packFolder: dunharatribes
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 31}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 34}}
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

Delanash is an imposing woman—6'3" with a massive, powerfully built frame that carries 262 pounds with the settled weight of a veteran who has spent decades in harness. Her chestnut hair is thick and unruly, usually bound beneath a linen headwrap against the desert sun, and her honey-brown eyes are sharp and knowing beneath heavy brows. Her medium-toned skin is freckled across the nose and cheeks—unusual for a [[lore-dunhariclt|Dunhari]] woman. Her face is square-jawed and strong-featured, and her hands are broad and scarred from years of weapons drill. She wears a desert garrison's kit: a long padded coat over linen, leather bracers and greaves, and a curved scimitar on her hip that she maintains with the close care of a woman who trusts her blade above all other weapons.

# Dossier {#dossier}

Delanash was born among the Dunhari desert tribes, the daughter of a Dunhari warrior and a settlement-keeper whose family was of mixed descent. Her freckles marked her as an outsider even in her birth tribe, where the pure-blood families read them as a sign of weakness or taint. The tribes never counted her wholly Dunhari, and the settled lands never took her for one of their own.

At nineteen, she presented herself to the garrison of the barred fort at [[place-gharzadez|Gharzadez]] as a volunteer. The commander saw a very tall, very strong young woman who owed no tribe anything, and a garrison that promotes without asking about bloodline took her. In twenty-one years she has risen from the ranks to senior officer, and most of the desert-born soldiers on the walls learned their drill from her.

Her coloring identifies her at a glance. The young soldiers call her "The Freckled Guard" and mean it as praise. To them she is the proof of the garrison's rule that a soldier rises by merit alone, and that has made her a political figure she never meant to be: the tribal elders who resent the rule resent her first.

## Psyche

### Personality

Delanash is matter-of-fact and practical, with little patience for ornamentation in language or action. She is kind to soldiers who do their work well and stands by them. She is harsh with shirkers, and her criticism is blunt enough to wound. Her humor is the barracks kind, short and dry, and she uses it to end an argument.

### Motivation

Delanash wants the garrison to work and its soldiers to come home from their tours alive. The fort gave a tribal outsider a place, and she has given it her whole loyalty in return. She also wants to show that desert-born warriors make disciplined soldiers, not mercenaries who ride for whichever chief pays, and she wants forts like Gharzadez across [[place-dunharargn|Dunhara]].

### Strengths

She has fought in the open desert and on the fort's walls for twenty-one years, and she is a strong tactical commander who knows how heat, water and sand decide a fight. Her strength is great enough that soldiers obey her before she raises her voice. She is shrewder in politics than her plain manner suggests.

## Social

The garrison respects Delanash, the pure-blood Dunhari tribes distrust her, and the settled merchants scarcely know she exists. Her freckles make her known on sight along the road, and the garrison's stories have made her larger than life.

## Companions

### Patrons

**Fortress Commander [[being-bashvarddarv|Bashvard Darvani]]**—The garrison's senior officer. Bashvard respects Delanash completely and has made her his effective second-in-command. He is aging and expects to hand the fort over soon.

### Enemies

**Tribal Elder [[being-zarvashkaver|Zarvash Kaveran]]**—A pure-blood Dunhari tribal leader who views the fortress's advancement by merit as a threat to traditional tribal hierarchy. He has begun spreading rumors that Delanash is an outsider unfit for command and is being used by foreign interests to weaken Dunhari warrior culture. The conservative tribal families have begun to listen to him.

## Plot Hooks

The Recommendation
: The garrison's senior officers talk of Delanash as Bashvard's heir, and the talk reaches the tribes. Some tribes refuse to accept a woman and a tribal outsider commanding the fort, and Zarvash Kaveran puts forward a pure-blood Dunhari rider of great skill. The compromise on offer strips her of authority, and refusing it invites the tribes to move against the fort openly.

The Freckle Prejudice
: Zarvash's rumors that she is an outsider unfit for command reach the garrison's stables and the Gharzadez market. Answering them in the open would bear out his charge that she wields power unfairly, and leaving them alone lets them take root among her own soldiers.

The Family at the Gate
: A household arrives at the barred fort calling itself a trading family, though its women carry the marks of a tribe in flight from a feud. Zarvash Kaveran demands they be turned out, and Delanash asks a party to learn who follows them before she decides whether to refuse him.

The Face on the March Road
: Kinless raiders have begun to turn back from the [[place-marchroad|March Road]] when Delanash rides out, and the garrison credits her face. Zarvash calls her a foreign symbol leading the fort from Dunhari ways, and she asks a party to learn what the raiders say of her, since the story that guards the road is the one he uses against her.
