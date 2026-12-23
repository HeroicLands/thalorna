---
shortcode: gabrschdrs
name: {full: Gáberos Khaddaris}
type: being
subType: npc
description: "A town guard of Ghenthos who polices the agorin under the magistrate and respects the scholars of the Epistémion."
tags: [soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior]
  occupation: Town Guard
  lore: []
  culture: helioniteclt
  homes: [athenikos2]
  affiliations: {athenikos: {rank: 4}, arldnpnthn: {rank: 1}}
  gender: male
  species: humanflk
  born: 601.74
  height: 5' 9"
  weight: 139 lbs
  frame: light
  appearance:
    eye_color: brown
    hair_color: dark_brown
    skin_color: tawny
    complexion: [sun_kissed]
    hair_style: cropped
    facial_hair: none
    nose: hooked
    mouth: thin
    extra_features: []
  packFolder: helladhelionis
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 57}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 32}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 31}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 27}}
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

Gáberos stands 5'9" with a light, lean build—narrow in the shoulders and spare in the limbs, the frame of a runner rather than a brawler. His dark brown hair is thinning at the crown and kept cropped close, and his warm brown eyes are set in a bronzed, warm-skinned face that carries the permanent squint of a man who has spent decades patrolling sun-baked [[lore-helioniteclt|Helionite]] streets. His features are sharp and angular: a hawkish nose, prominent cheekbones, a thin-lipped mouth above a clean-shaven chin. At thirty-eight, he moves with a careful economy that suggests old injuries he does not discuss. He wears a light linen tunic over padded armor, sandals rather than boots in the Helionite fashion, and carries a short sword and wooden truncheon on a worn leather belt.

# Dossier {#dossier}

Gáberos was born into a scholarly family in [[place-helionis|Helionis]] and grew up among philosophy and rhetoric; his father was a minor scholar at the [[affiliation-panepistmm|Epistémion]]. He was better educated than most soldiers, but study alone did not satisfy him, and he wanted to put what he knew to use. At twenty he joined the agorin patrol, the city guard detail that keeps order in Helionis's central marketplace and the places where its scholars gather to argue.

The agorin is not ordinary guard work. A patrolman there must follow a commercial dispute to its point, see when a debate is turning into incitement, and hold merchants and philosophers to the same law. Gáberos was good at it, and he became known as the guard who explains the law before he enforces it and will argue a case with the man he has stopped.

At thirty-eight he is the senior patrol commander of the agorin. Merchants respect him because he understands a contract, and scholars because he can follow an argument. He keeps order by persuasion and uses force last. He keeps himself clean-shaven and neat, as Helionite custom expects of a man in public office.

## Psyche

### Personality

Gáberos is patient and thoughtful, and treats a conflict as a problem to solve. He enjoys a discussion and meets merchants and philosophers on their own terms, without condescension, and he learns from the people he polices. When he believes he is right he is stubborn, but his stubbornness takes the form of argument.

### Motivation

Gáberos wants the agorin to remain a place where trade and debate go on side by side, each strengthening the other, as he believes Helionite life requires. He also wants to prove that a guard who understands the people he polices keeps better order than one who only commands them, which is why the pressure to silence protesters weighs on him.

### Strengths

He grasps a tangled dispute quickly and can talk a conflict down. He is fit and experienced in a fight, though he avoids one when he can, and he knows Helionite custom thoroughly.

## Social

Gáberos is at home among both the scholars and the merchants of Helionis, and is respected by both, which is rare in a town where the two often quarrel. That double respect gives him more authority than his rank alone.

## Companions

### Patrons

**Master Academician [Theron Philosophos]{.name data-type="being/npc"}**—A senior scholar at the Epistémion (the Academy of Knowledge) who has mentored Gáberos and is his patron within the academy. Theron keeps the academy's resources open to him, so that his studies continue alongside his guard work.

### Enemies

**Merchant Lord [[being-dokharesfadi|Dókhares Fadiros]]**—A wealthy merchant who systematically defrauds buyers in the agorin marketplace, misrepresenting his goods. Gáberos knows of the fraud but lacks the evidence to prosecute. Dókhares sees Gáberos as an obstacle and is spreading rumors that the commander is biased against him.

## Plot Hooks

Speeches in the Agorin That Stop Short of a Crime
: A charismatic philosopher gathers followers in the agorin with speeches that stay within the law but stir the crowd toward unrest and possibly violence against the merchant community. Gáberos cannot arrest a man for speech alone, and he can see the crowd moving toward a fight. Stopping the speeches keeps order at the cost of the agorin's freedom of debate; letting them go on risks blood.

A Student and a Slaving Merchant
: A young scholar, [Kevia]{.name data-type="being/npc"}, becomes involved with a merchant who deals in slaves. Gáberos sees where it leads, but she is an adult and the choice is hers. When he warns her she resents it and spreads word that he abuses his authority to run her private life, which feeds the rumors of bias Dókhares is already spreading.

Orders to Silence the Protesters
: The merchant council presses Gáberos to deal harder with the workers and philosophers protesting merchant practices, and threatens to have him reassigned if he does not. He believes the protesters' grievances are just, and the council wants the patrol to silence them.

:::secret {title="Hooks: the patron and the Epistémion"}
A Prosecution His Patron Asks Him to Delay
: Gáberos at last has the evidence to prosecute Merchant Lord Dókhares for fraud, and the case is strong enough to put before the magistrate. Preparing it, he learns that Master Academician Theron, his patron, borrowed money from Dókhares years ago and is still paying it back. Theron, knowing the prosecution will damage Dókhares and could upset the loan, asks Gáberos to delay the case or drop it.

Falsified Arguments at the Epistémion
: Gáberos finds evidence that some scholars of the Epistémion (the Academy) are manipulating agorin merchants with falsified arguments, building philosophical justifications for harmful trade practices. Master Academician Theron knows of the scheme and may be part of it. Exposing it damages the academy Gáberos respects and the patron who has supported him; keeping quiet lets it go on.
:::
