---
shortcode: vndrcgrwld
name: {full: Vandarik ira Garwald wur Fródhaven, given: Vandarik, clan: Garwald, en: [the Liar]}
type: being
subType: character
description: "A smooth-spoken Varokh confidence man and gambler who gathers word of caravans for the Blackpine Wolves in the taverns of the border towns."
tags: [heroes-and-knaves, blackpine-wolves, brigand, vrystwald, underworld]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [infiltrator]
  occupation: Brigand
  lore: []
  culture: varokhiclt
  homes: [vrystwald]
  affiliations: {blckpnwlvs: {rank: 1}, vrystwldtrbs: {rank: 0}}
  gender: male
  species: humanflk
  born: "604.110"
  height: 5' 10"
  weight: 165 lbs
  frame: medium
  appearance:
    eye_color: grey
    hair_color: dark_brown
    skin_color: light
    complexion: [sallow]
    extra_features: [tattoo of a serpent on his forearm]
  packFolder: ankarisvrystwald
  items:
    - {key: dgr, model: weapongear-dgr, kind: weapon}
    - {key: shrtswd, model: weapongear-shrtswd, kind: weapon}
    - {key: ctunic, model: armorgear-ctunic, kind: armor}
    - {key: cleg, model: armorgear-cleg, kind: armor}
    - {key: ltvest, model: armorgear-ltvest, kind: clothing}
    - {key: ltshoe, model: armorgear-ltshoe, kind: clothing}
    - {key: bpchmd, model: containergear-bpchmd, kind: container}
    - {key: ard, model: miscgear-ard, kind: miscgear, system: {quantity: 31}}
    - {key: tndrbx, model: miscgear-tndrbx, kind: miscgear}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 3}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 72}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 50}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 58}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-mrcn, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-hrld, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 18}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-lgdm, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 35}}
    - {key: dgr, model: thalorna-sohl-weapongear-dgr}
    - {key: shrtswd, model: thalorna-sohl-weapongear-shrtswd}
    - {key: ctunic, model: thalorna-sohl-armorgear-ctunic}
    - {key: cleg, model: thalorna-sohl-armorgear-cleg}
    - {key: ltvest, model: thalorna-sohl-armorgear-ltvest}
    - {key: ltshoe, model: thalorna-sohl-armorgear-ltshoe}
    - {key: bpchmd, model: thalorna-sohl-containergear-bpchmd}
    - {key: ard, model: thalorna-sohl-miscgear-ard, system: {quantity: 31}}
    - {key: tndrbx, model: thalorna-sohl-miscgear-tndrbx}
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

![[vndrcgrwld|Vandarik ira Garwald wur Fródhaven]]{float=top-left}

Vandarik ira Garwald wur Fródhaven does not look like a bandit, which is precisely the point. He is of middling height and medium build, with dark brown hair kept suspiciously clean for a forest outlaw, and gray eyes that sparkle with warmth and humor—neither of which is real. His face is lean and sallow, but handsome enough to be trusted at a glance, and he has a disarming smile that he deploys the way other men deploy weapons: quickly, precisely, and to lethal effect. A tattooed serpent coils around his left forearm, half-hidden by his sleeve. He dresses better than the rest of the gang—a cloth tunic and leggings under a leather vest, maintained with a care the others find baffling. He carries a shortsword and dagger but fights only as a last resort, preferring to talk his way out of—or into—any situation.

# Dossier {#dossier}

Vandarik was born to a [[lore-varokhiclt|Varokh]] family that operated a roadside inn on the imperial trade road—a legitimate business, or so it appeared. In truth, his father worked as a fence for stolen goods, his mother ran a confidence game on wealthy travelers, and young Vandarik grew up learning that every interaction was a transaction and every smile was a tool. He was charming, clever, and without scruple by the time he was twelve.

He left home at eighteen—not fleeing, but seeking bigger marks. He spent a decade drifting through the border towns between [[place-vrystwald|Vristwald]] and [[place-vylariargn|Viléria]], running scams, selling fraudulent goods, impersonating minor officials, and always staying one step ahead of the consequences. He was good enough that he might have made a comfortable living indefinitely, but he had a weakness for gambling and a worse one for drink, and both caught up with him in a border town called [[place-edrenburg|Edrenburg]]. He cheated the wrong man at dice—a [[lore-vylarianclt|Vilérian]] merchant with connections to the local garrison—and fled into the pines with soldiers on his heels and a price on his head.

He found [[affiliation-blckpnwlvs|the Blackpine Wolves]] a year ago and attached himself to [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]] through sheer usefulness. He is the gang's voice—the one who scouts potential targets in taverns, learns caravan schedules, identifies which merchants carry the most coin, and occasionally talks guards into looking the other way. Dagbán dislikes him personally but recognizes that Vandarik brings in more intelligence in a week of tavern talk than the rest of the gang manages in a month of skulking.

# Skills and Abilities

Vandarik is the gang's talker, schemer, and intelligence gatherer. His eloquence, creativity, and guile make him a superb liar and confidence man. He can read people quickly, adjust his approach on the fly, and maintain a false identity for weeks at a time. He has passable mercantile knowledge and can assess the value of stolen goods accurately. His combat skills are adequate but unexceptional—he can defend himself with sword and dagger, but he is no warrior and he knows it.

## Psyche

### Personality

Vandarik is glib, charming, and fundamentally hollow. He relates to other people as marks, tools, or obstacles, and he can mimic warmth, sympathy, and friendship with disturbing precision without feeling any of them. He is not needlessly cruel—cruelty is bad for business—but he will betray anyone without hesitation if the calculation favors it. He enjoys the craft of deception, taking pride in a well-executed con the way an artisan takes pride in fine work. He drinks too much and gambles compulsively, which are the cracks in an otherwise polished surface.

### Motivation

Vandarik wants comfort, excitement, and the satisfaction of outwitting others. He has no loyalty to the gang, to Vristwald, or to any cause larger than himself. He stays with the Blackpine Wolves because it currently suits him, but he is always calculating his next move. He dreams of pulling off one magnificent score—enough to buy a new identity and a comfortable life in a [[lore-provenzianclt|Provénzian]] city far from the pines.

### Strengths

His social skills are outstanding. He can talk his way into guarded camps, extract information from wary merchants, and charm serving girls into sharing caravan gossip. His creativity and reasoning make him the gang's best planner, and Dagbán reluctantly relies on his intelligence for ambush timing and target selection.

## Social

He keeps no house. Home is wherever [[affiliation-blckpnwlvs|the Blackpine Wolves]] camp among the Vristwald pines, and no village shelters him now.

## Companions

The Blackpine Wolves, by convenience. He maintains a surface friendliness with everyone and closeness with no one. [[being-skthldfrdbn|Skathilda ira Frodbán wur Vandgrund]] sees through him completely, which makes him nervous.

### Patrons

None currently. He maintains a few contacts in border towns who fence stolen goods, but these are transactional relationships.

### Enemies

The Vilérian merchant he cheated in Edrenburg has not forgotten. There may be outstanding warrants in two or three border towns under various names. His own parents, if still alive, would not be surprised by his career.

## Plot Hooks

The Helpful Merchant
: A traveling merchant in a border tavern is charming, well informed and generous with directions. He knows which inns are clean, which patrols are lazy and which stretch of the road has been quiet this season, and his advice costs the party nothing.

A Man with Three Names
: The [[lore-vylarianclt|Vilérian]] merchant Vandarik cheated at dice at [[place-edrenburg|Edrenburg]] posts a reward, and two other border towns have warrants under different names for a man who fits the same description. The party is hired to run the man down, and no two descriptions agree.

The Gambler's Debt
: A criminal syndicate in a border town sends enforcers to collect a dangerous gambling debt. The man they want offers the party a share of a hidden cache if they deal with the enforcers.

:::secret {title="What the Game Master knows"}
The merchant in the tavern is Vandarik, and the advice is true for the first stretch of the road. After that, it steers the party onto the stretch where [[affiliation-blckpnwlvs|the Blackpine Wolves]] wait. If the party sees through him, he sells what he knows about the gang, at a price. The cache he offers exists, and so does his second plan for it.

The Double Cross
: Vandarik offers a Vilérian merchant guild the gang's camp for gold and safe passage, and the same week feeds [[being-dagulfvthr|Dagbán ira Vethar wur Thrareth]] the guild's caravan routes. The party, hired by the guild, walks into a situation far more tangled than a bandit hunt.
:::
