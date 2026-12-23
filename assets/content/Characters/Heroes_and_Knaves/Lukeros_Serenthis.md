---
shortcode: lucernsrnt
name: {full: Lukeros Serenthis, given: Lukeros, clan: Serenthis}
type: being
subType: character
description: "A physician of a wealthy Belekos family who stole his sister Kivella out of the Thordimalon's hands and now pays for their passage aboard the Tamzir with his skill and his dwindling gold."
tags: [heroes-and-knaves, tamzir-crew, tradesfolk]
data:
  banner: tamzirbnr
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [healer, scholar]
  occupation: Physician
  lore: []
  culture: vylarianclt
  homes: [belekos]
  affiliations: {thetamzir: {rank: 2}, vylarinmpr: {rank: 5}}
  gender: male
  species: humanflk
  born: 613.282
  height: 5' 10"
  weight: 160 lbs
  frame: medium
  appearance:
    eye_color: green
    hair_color: brown
    skin_color: fair
    complexion: [clear]
    extra_features: []
  packFolder: midhalionvylaria
  items:
    - {key: dgr, model: weapongear-dgr, kind: weapon}
    - {key: ctunic, model: armorgear-ctunic, kind: armor}
    - {key: cleg, model: armorgear-cleg, kind: armor}
    - {key: wclk, model: armorgear-wclk, kind: clothing}
    - {key: ltshoe, model: armorgear-ltshoe, kind: clothing}
    - {key: bpchmd, model: containergear-bpchmd, kind: container}
    - {key: surgkit, model: miscgear-surgkit, kind: miscgear}
    - {key: ard, model: miscgear-ard, kind: miscgear, system: {quantity: 233}}
    - {key: solden, model: miscgear-solden, kind: miscgear, system: {quantity: 3}}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 46}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 47}}
    - {model: sohl-sohl-skill-shok, system: {masteryLevelBase: 69}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 119}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 68}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 41}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 66}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 62}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 59}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 17}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 58}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 55}}
    - {model: thalorna-sohl-mysticalability-alch, system: {masteryLevelBase: 74}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 77}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 39}}
    - {key: dgr, model: thalorna-sohl-weapongear-dgr}
    - {key: ctunic, model: thalorna-sohl-armorgear-ctunic}
    - {key: cleg, model: thalorna-sohl-armorgear-cleg}
    - {key: wclk, model: thalorna-sohl-armorgear-wclk}
    - {key: ltshoe, model: thalorna-sohl-armorgear-ltshoe}
    - {key: bpchmd, model: thalorna-sohl-containergear-bpchmd}
    - {key: surgkit, model: thalorna-sohl-miscgear-surgkit}
    - {key: ard, model: thalorna-sohl-miscgear-ard, system: {quantity: 233}}
    - {key: solden, model: thalorna-sohl-miscgear-solden, system: {quantity: 3}}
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

![[lucernsrnt|Lukeros Serenthis]]{float=top-left}

Lukeros Serenthis is a handsome young man whose appearance screams wealth and education in an environment that has neither. His brown hair is neatly trimmed, his green eyes are sharp and analytical behind an expression of perpetual, slightly anxious alertness, and his clothing—though travel-worn—is of noticeably finer quality than anything else aboard [[affiliation-thetamzir|the Tamzir]]. He maintains his grooming with fastidious care, a habit his crewmates find equal parts admirable and irritating. He carries a large leather medical bag of exquisite craftsmanship, containing surgical instruments of the finest quality and an extensive supply of drugs and herbs. He also carries an eating fork, which the crew considers the height of pretension.

# Dossier {#dossier}

## Background

### Origin

Lukeros was born in the [[lore-vylarianclt|Vilérian]] city of [[place-belekos|Belekos]], the son of a wealthy and successful guild merchant. His family occupied the comfortable upper tiers of Vilérian society—not nobility, but close enough to move in those circles. Lukeros was brilliant from childhood, excelling in every academic pursuit, and his parents had every expectation that he would enter the imperial civil service or perhaps the university. Instead, at sixteen, he chose medicine.

### Training

Lukeros apprenticed to a surgeon-physician in [[place-orzara|Orzara]], among the best in the capital. He proved to be a prodigy—his hands were supernaturally steady, his mind was sharp as a scalpel, and his capacity for absorbing complex medical knowledge was extraordinary. By twenty-two he had completed his training and was poised for a brilliant career in the Vilérian medical establishment.

### The Rescue

Everything changed when Lukeros's younger sister, [[being-cibelasrnt|Kivella Serenthis]], was taken by the [[affiliation-ordoarcanis|Thordimalon]].

Kivella had always been different—brilliant, mercurial, with an extraordinary arcane aura that drew attention from the moment it manifested. The Order identified her at thirteen and invited her to study at one of their academies. The family was honored. For two years, Kivella wrote glowing letters home. Then the letters stopped. When Lukeros finally gained access to the academy, what he found destroyed his world. The Order had been experimenting on his sister, pushing her abilities beyond safe limits, and the process had left her damaged—erratic, traumatized, and partially broken.

Lukeros sacrificed everything to get her out. He used his family's wealth, called in every favor he had, and ultimately resorted to outright theft and deception to extract Kivella from the Order's facility. In doing so, he made himself a fugitive. The Order does not forgive theft of their property, and they consider Kivella exactly that—their property.

### Aboard the Tamzir

Lukeros and Kivella boarded the Tamzir eighteen months ago in a desperate arrangement brokered through the contact network of [[being-zbzmjkdn|Zabuzum Jakuduni]], known as Bu. Lukeros pays well for their passage and provides the crew with medical care they could never otherwise afford. In return, the Tamzir's constant movement and the crew's discretion keep the siblings one step ahead of the Order's agents. It is a fragile arrangement, and Lukeros lives in constant fear that it will collapse. The family house in Belekos is still the siblings' home, and Lukeros cannot safely set foot in it while the Order hunts them.

## Psyche

### Personality

Lukeros is brilliant, anxious, and deeply out of his depth in the world he now inhabits. He was raised for drawing rooms and lecture halls, not smuggling ships and dockside brawls. He can be prickly, condescending, and socially clumsy—not out of malice but out of a fundamental inability to calibrate his behavior to his surroundings. He is fiercely protective of his sister to the point of obsession, and this protectiveness sometimes makes him rigid, controlling, and blind to Kivella's own agency.

### Motivation

Kivella. Everything Lukeros does is for his sister. He gave up his career, his family, his wealth, and his future to save her, and he would do it again without hesitation. Beyond her safety, he harbors a growing anger toward the Thordimalon (the Arcane Order)—not the hot anger of a revolutionary, but the cold fury of a man who has seen what institutional power does when it operates without accountability.

### Strengths

Lukeros is one of the finest physicians alive. His surgical skill is extraordinary, his pharmacological knowledge is encyclopedic, and his diagnostic ability borders on the intuitive. He is also brilliant—able to learn quickly, think clearly under pressure, and solve complex problems.

### Weaknesses

He is arrogant about his intelligence and dismissive of people he considers less educated. He has poor social skills in casual settings and can be maddeningly rigid about etiquette and propriety. His obsessive focus on protecting Kivella sometimes blinds him to her needs as a person rather than a patient. He is also physically unimposing and nearly useless in a fight.

## Social

### Patrons

Lukeros's family wealth has been largely spent on the escape and subsequent flight. He still has enough gold to pay for passage, but his resources are dwindling. He has no patrons—the Order has made sure that anyone who might help him knows the cost.

### Enemies

The **Thordimalon** wants Kivella back, and they want Lukeros punished for taking her. They operate through Vilérian imperial channels—court agents, bounty hunters, political leverage—making every Vilérian port a potential trap. The deeper danger is that the Order's interest in Kivella is not merely proprietary; the experiments they conducted suggest they believe she possesses abilities of extraordinary value in war.

### Affiliations

Passenger aboard the **Tamzir**. Brother and guardian of [[being-cibelasrnt|Kivella Serenthis]]. He has formed a grudging mutual respect with **Captain Zabuzum Jakuduni**, who reminds him—uncomfortably—that principle and pragmatism are not always compatible.

## Plot Hooks

The Physician of the Helionite Quarter
: Lukeros hears of a physician in the Helionite Quarter of [[place-mercavia|Delalara]] who claims to have treated patients with damage like Kivella's. The treatment is untried and risky, and it offers hope where there has been none. Reaching her means bringing the Tamzir into an imperial harbor where every ship is chalked at the Customs House and the Order's agents read the sailing-lists.

The Quiet Passenger
: An agent of the Order comes aboard the Tamzir as a paying passenger. Lukeros recognizes the signs too late, after the agent has sent word of the ship's course from the last port. The crew has hours to decide whether to run, fight or bargain with an Order that does neither in good faith.

The Post Ashore
: Lukeros's gold is nearly gone, and without it he cannot pay for passage or for the drugs that keep Kivella calm. A shipping house offers him a post as its physician, with a house and a salary, in a port where he would have to stay long enough for the Order to find him.

Kivella's Wish
: In a lucid hour Kivella tells her brother that she does not want his protection. She wants to understand what was done to her and to use her abilities on her own terms. Lukeros asks a party he trusts to tell him whether she means it, because he cannot bring himself to believe her.
