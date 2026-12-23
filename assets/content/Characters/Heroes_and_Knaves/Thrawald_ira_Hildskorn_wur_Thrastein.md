---
shortcode: thrwldhldskrn
name: {full: Thrawald ira Hildskorn wur Thrastein, given: Thrawald, clan: Hildskorn}
type: being
subType: character
description: "The largest man in the Blackpine Wolves, a Varokh deserter from an imperial border garrison who swings a battleaxe for the gang on the old trade road."
tags: [heroes-and-knaves, blackpine-wolves, brigand, vrystwald, underworld]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [skirmisher, woodsman]
  occupation: Brigand
  lore: []
  culture: varokhiclt
  homes: [vrystwald]
  affiliations: {blckpnwlvs: {rank: 1}, vrystwldtrbs: {rank: 0}}
  gender: male
  species: humanflk
  born: 598.166
  height: 6' 3"
  weight: 225 lbs
  frame: heavy
  appearance:
    eye_color: brown
    hair_color: greying_brown
    skin_color: tanned
    complexion: [weathered]
    hair_style: cropped
    face_shape: broad
    nose: crooked
    brow: heavy
    extra_features: [missing two fingers on left hand, thick neck, nose broken multiple times]
  packFolder: ankarisvrystwald
  items:
    - {key: baxe, model: weapongear-baxe, kind: weapon}
    - {key: dgr, model: weapongear-dgr, kind: weapon}
    - {key: ltvest, model: armorgear-ltvest, kind: clothing}
    - {key: ltcboot, model: armorgear-ltcboot, kind: clothing}
    - {key: psht, model: armorgear-psht, kind: armor}
    - {key: rhcap, model: armorgear-rhcap, kind: armor}
    - {key: bpchmd, model: containergear-bpchmd, kind: container}
    - {key: ard, model: miscgear-ard, kind: miscgear, system: {quantity: 7}}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 7}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 5}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 72}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-trak, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 12}}
    - {key: baxe, model: thalorna-sohl-weapongear-baxe}
    - {key: dgr, model: thalorna-sohl-weapongear-dgr}
    - {key: ltvest, model: thalorna-sohl-armorgear-ltvest}
    - {key: ltcboot, model: thalorna-sohl-armorgear-ltcboot}
    - {key: psht, model: thalorna-sohl-armorgear-psht}
    - {key: rhcap, model: thalorna-sohl-armorgear-rhcap}
    - {key: bpchmd, model: thalorna-sohl-containergear-bpchmd}
    - {key: ard, model: thalorna-sohl-miscgear-ard, system: {quantity: 7}}
    - {key: wtrskin, model: thalorna-sohl-containergear-wtrskin}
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

![[thrwldhldskrn|Thrawald ira Hildskorn wur Thrastein]]{float=top-left}

Thrawald ira Hildskorn wur Thrastein is the largest man in [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]]'s gang and looks every year of the hard life he has led. He is tall and thick-bodied, with slablike shoulders and a barrel chest gone slightly soft around the middle. His graying brown hair is cropped close to the skull, and his broad, weathered face has been rearranged by violence—his nose has been broken so many times it sits crooked and flat, and two fingers are missing from his left hand, lost to the sword of a soldier of the [[affiliation-vylarinmpr|Vilérian Empire]] years ago. His brown eyes are dull and watchful, set deep beneath a heavy brow. He moves with a lumbering deliberateness that belies surprising quickness when the axe comes out. He wears a padded shirt under a scarred leather vest, rawhide cap, and heavy boots, and carries a battered battleaxe that he handles with grim familiarity.

# Dossier {#dossier}

Thrawald was born into the [Hildskorn]{.name data-type="affiliation/lineage"} clan, a minor [[lore-varokhiclt|Varokh]] family of shepherds and woodcutters in the deep pine country of [[place-vrystwald|Vristwald]]. He was always big—big enough that the [[lore-vylarianclt|Vilérian]] garrison conscripted him at sixteen to serve as labor on a border fortification. He spent three years hauling stone and timber, learned to hate the empire with a pure and uncomplicated fury, and deserted the first winter the garrison was short-handed enough to let discipline slip.

He drifted for years after that, hiring on as muscle for petty traders and cattle thieves. He killed his first man in a drunken brawl over a gambling debt and discovered he felt nothing about it. That emptiness defined his career. He joined Dagbán's band five years ago, when his previous gang was broken up by a Vilérian patrol—he was the only one who escaped, and only because he was relieving himself in the woods when the soldiers struck. He is now the longest-serving member of [[affiliation-blckpnwlvs|the Blackpine Wolves]] after Dagbán himself, and the closest thing the gang has to a second-in-command, though Dagbán trusts no one with real authority.

# Skills and Abilities

Thrawald is a brutal close-quarters fighter whose main asset is raw strength and endurance. He swings a battleaxe with terrible force, and his high shock resistance means he can absorb punishment that would drop smaller men. He is a passable woodsman—he can track, forage, and build a fire—but he has no subtlety whatsoever. He cannot read, has no head for planning, and his attempts at stealth are hampered by his size.

## Psyche

### Personality

Thrawald is quiet, incurious, and accepts the world as it is without complaint. He does not think about the future, harbors no ambitions beyond his next meal and his next drink, and follows Dagbán's orders because doing so requires less effort than making his own decisions. He is not cruel for cruelty's sake—he simply does not care. Violence is work, and he does the work. He occasionally shows a rough kindness to animals, particularly horses and dogs, which is the closest thing to tenderness anyone has observed in him.

### Motivation

Thrawald wants to be left alone. He has no grand desires, no grudges to settle, and no loyalties beyond the immediate practical value of the gang. He stays with Dagbán because the alternative is worse.

### Strengths

His strength and toughness are real assets in a fight. He is also calm under pressure—not brave, exactly, but too dull to panic. He can endure cold, hunger, and discomfort without complaint.

## Social

He keeps no house. Home is wherever [[affiliation-blckpnwlvs|the Blackpine Wolves]] camp among the Vristwald pines, and no village shelters him now.

## Companions

[[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]]'s gang, the Blackpine Wolves. He is nominally second-in-command by seniority and size, though Dagbán does not formally delegate authority.

### Patrons

None.

### Enemies

The Vilérian garrison he deserted from may still have his name on a list somewhere, though after twenty-five years it is unlikely anyone cares. A cattle merchant in a border town would very much like to see him hanged for a theft some years back.

## Plot Hooks

The Deserter's Price
: A retired Vilérian officer, now a magistrate in a border town, recognizes the largest of the Wolves in a tavern and sends word to the northern garrison. The party is hired to bring the deserter in alive for trial. He will not go willingly, and cornering him means meeting the whole gang.

The Mare in the Pines
: A merchant's mare is led off from a night camp on the old road, and nothing else is touched. The owner offers a reward, and the tracks run into the pines toward the Wolves' ground.

The Merchant's Grudge
: A cattle merchant in a border town has waited years to see Thrawald hanged for an old theft. He will pay the party well to deliver the man, and his evidence is thinner than his purse.

:::secret {title="What the Game Master knows"}
Thrawald took the mare because a drover had been beating her, and something in him gave way. He keeps her in a gully a mile from camp and feeds her before he feeds himself. Dagbán knows nothing of it, and would kill the animal to make the point that nothing leaves the gang's hands without his word.

The Slow Defection
: Thrawald is tired of [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]]'s erratic rule and wants steadier food and a warmer shelter. Offered both, he sells the camp's location. His loyalty follows the next better offer, and whoever buys it should not expect it to last.
:::
