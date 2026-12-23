---
shortcode: brunjarskathhel
name: {full: Brunjár ira Skathhelm wur Druthholt, given: Brunjár, clan: Skathhelm}
type: being
subType: character
description: "The youngest of the Blackpine Wolves, a freckle-faced Varokh lookout who signals the gang's ambushes with bird calls and carries a sling."
tags: [heroes-and-knaves, blackpine-wolves, brigand, vrystwald, underworld]
data:
  icon: icon-delapouiteperson
  category: npc
  templatePriority: null
  archetypes: [skirmisher]
  occupation: Brigand
  lore: []
  culture: varokhiclt
  homes: [vrystwald]
  affiliations: {blckpnwlvs: {rank: 1}, vrystwldtrbs: {rank: 0}}
  gender: male
  species: humanflk
  born: 617.277
  height: 5' 9"
  weight: 150 lbs
  frame: medium
  appearance:
    eye_color: hazel
    hair_color: brown
    skin_color: fair
    complexion: [freckled]
    face_shape: round
    extra_features: []
  packFolder: ankarisvrystwald
  items:
    - {key: clb, model: weapongear-clb, kind: weapon}
    - {key: dgr, model: weapongear-dgr, kind: weapon}
    - {key: slng, model: weapongear-slng, kind: weapon}
    - {key: hstunic, model: armorgear-hstunic, kind: clothing}
    - {key: ltshoe, model: armorgear-ltshoe, kind: clothing}
    - {key: bgsmcvs, model: containergear-bgsmcvs, kind: container}
    - {key: sston, model: projectilegear-sston, kind: projectile, system: {quantity: 2}}
    - {key: ard, model: miscgear-ard, kind: miscgear, system: {quantity: 2}}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 6}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 38}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-trak, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-slng, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 20}}
    - {key: clb, model: thalorna-sohl-weapongear-clb}
    - {key: dgr, model: thalorna-sohl-weapongear-dgr}
    - {key: slng, model: thalorna-sohl-weapongear-slng}
    - {key: hstunic, model: thalorna-sohl-armorgear-hstunic}
    - {key: ltshoe, model: thalorna-sohl-armorgear-ltshoe}
    - {key: bgsmcvs, model: thalorna-sohl-containergear-bgsmcvs}
    - {key: sston, model: thalorna-sohl-projectilegear-sston, system: {quantity: 2}}
    - {key: ard, model: thalorna-sohl-miscgear-ard, system: {quantity: 2}}
    - {model: sohl-sohl-skill-spirit, initSkillMult: 3}
    - {model: sohl-sohl-skill-bflkbite, initSkillMult: 2}
    - {model: sohl-sohl-skill-bflkgrab, initSkillMult: 2}
    - {model: sohl-sohl-skill-bflkheadbutt, initSkillMult: 2}
    - {model: sohl-sohl-skill-bflkkick, initSkillMult: 2}
    - {model: sohl-sohl-skill-limbblock, initSkillMult: 2}
    - {model: sohl-sohl-skill-press, initSkillMult: 2}
    - {model: sohl-sohl-skill-bflkpunch, initSkillMult: 2}
    - {model: sohl-sohl-skill-trip, initSkillMult: 2}
    - {model: thalorna-sohl-mysticalability-sprt}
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
      weight: {base: 150, calc: "(9 * str) + 50"}
      reachBase: 0
      bodyScaleBase: 1
      personalFatigue: enc + 5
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

![[brunjarskathhel|Brunjár ira Skathhelm wur Druthholt]]{float=top-left}

Brunjár ira Skathhelm wur Druthholt looks like what he is: a boy who ended up in a bad place and is in over his head. He has a round, freckled face that makes him look sixteen rather than twenty-two, with hazel eyes that dart nervously and never quite meet anyone's gaze. His brown hair is shaggy and unkempt, and he has the soft, unfinished look of someone who has not yet grown fully into his frame. He wears a homespun tunic and leather shoes—the worst-equipped member of the gang—and carries a club, a dagger, and a sling with a pouch of stones. He fidgets constantly, picking at his nails, shifting his weight, tugging at his sleeves. He is the member of [[affiliation-blckpnwlvs|the Blackpine Wolves]] that victims remember as "the one who looked like he didn't want to be there."

# Dossier {#dossier}

Brunjár grew up in a small [[lore-varokhiclt|Varokh]] village not far from [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]]'s own birthplace, the son of a herdsman and a weaver. His was an unremarkable childhood—poor but not desperate, with parents who tried their best and an older sister who looked out for him. He was never strong or brave, but he was observant, good with animals, and a fair hand with a sling from years of chasing crows out of the barley fields.

His trouble began when his father was accused of stealing a neighbor's ram—a charge that was true, as it happened, though born of desperation during a hard winter. The village's Other Chief ordered a beating that left his father crippled, and the family's small holding was forfeit. Brunjár's mother died of fever the following spring, and his sister married into another village to survive. At seventeen, alone and landless, Brunjár drifted into poaching, then petty theft, and finally stumbled into Dagbán's orbit when the gang raided a caravan Brunjár happened to be robbing at the same time.

Dagbán kept him because he was useful—a good lookout, quiet on his feet, and quick to obey. Brunjár has been with the Blackpine Wolves for two years.

# Skills and Abilities

Brunjár is the gang's primary lookout and scout. His perception is good, he moves quietly through the forest, and his sling work is the best in the group—he can drop a crow at forty paces. He has a knack with animals and can calm horses during an ambush, which is practically useful. He is a mediocre fighter at best, lacks confidence, and freezes under pressure.

## Psyche

### Personality

Brunjár is anxious, eager to please and quick to obey, which makes him useful to Dagbán but contemptible to [[being-skthldfrdbn|Skathilda ira Frodbán wur Vandgrund]]. He talks too much when nervous, apologizes compulsively, and sleeps badly.

### Motivation

Brunjár does what the gang asks of him and no more, and he is never heard to argue.

### Strengths

His perception and stealth make him a useful scout. His sling skill is underestimated by those who don't take the weapon seriously.

## Social

He keeps no house. Home is wherever [[affiliation-blckpnwlvs|the Blackpine Wolves]] camp among the Vristwald pines, and no village shelters him now.

## Companions

The Blackpine Wolves, reluctantly. [[being-thrwldhldskrn|Thrawald ira Hildskorn wur Thrastein]] ignores him. Skathilda openly despises him. Dagbán uses him. He finds the company of the gang's dogs and horses more tolerable than the company of its men.

### Patrons

None.

### Enemies

No personal enemies beyond those the gang has made collectively. His sister, [Hildara]{.name data-type="being/npc"}, married into a village two days' walk south and does not know what her brother has become.

## Plot Hooks

The Reluctant Informant
: Brunjár is captured during a botched ambush and, terrified, offers to lead the party to the Wolves' camp in exchange for mercy. What he tells them is true, but he knows only part of it, and if [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]] learns of the betrayal before the party moves, Brunjár's life is forfeit.

A Sister's Letter
: A Varokh woman on the road is searching for her younger brother. She carries a scrap of cloth he would recognize and asks strangers whether they have seen a young man with freckles and a sling. If the party has already dealt with the Wolves, they must decide what to tell her.

The Captive's Friend
: After a robbery, a captive reports that a freckle-faced young bandit loosened their bonds and whispered where to find help. The party can use the account to find a possible ally inside the gang, if they reach him before the gang's leader learns of it.

:::secret {title="What the Game Master knows"}
Brunjár hates every moment with the gang and sees no way out. He wants out. He dreams of a small farm, a wife and honest work, and cannot see how to get there. He fears Dagbán's retribution if he leaves and the law if he gives himself up, and he is guilt-ridden by what he has seen and done. He has hoarded a few coins and a plan to reach his sister [Hildara]{.name data-type="being/npc"}, two days' walk south, but he has never found a night when the camp sleeps and the dogs are quiet. He loosens captives' bonds when no one is watching, and he has done it often enough that Skathilda has begun to count heads after a robbery.

A Way Out
: Brunjár asks the party to carry a bundle of coin to Hildara and to tell her nothing about where it came from. If they agree, the bundle draws Dagbán's eye to the one member of the gang who has been leaving gaps in his ambushes.
:::
