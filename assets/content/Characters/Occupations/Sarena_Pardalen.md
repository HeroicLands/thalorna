---
shortcode: sarenprdln
name: {full: Sárena Párdalen}
type: being
subType: npc
description: "A young itinerant priestess of Lizelas who walks a healing circuit around Sóurimel."
tags: [clergy]
data:
  icon: icon-person
  templatePriority: null
  archetypes: [cleric, healer]
  occupation: Priest
  lore: []
  culture: elavendriclt
  homes: [sourimael]
  affiliations: {kngdmlvndr: {rank: 2}, lizelas: {rank: 3}}
  gender: female
  species: humanflk
  born: 697.64
  height: 5' 7"
  weight: 141 lbs
  frame: medium
  appearance:
    eye_color: hazel
    hair_color: brown
    skin_color: pale
    complexion: [clear]
    hair_style: long
    face_shape: heart
    nose: upturned
    brow: arched
    extra_features: []
  packFolder: aureldiaelavendre
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-brew, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-embl, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 36}}
    - {model: skill-thrvrdhscrpt, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 54}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-agri, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-timb, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-trak, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 11}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-musc, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 12}}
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

Sárena Párdalen is a 22-year-old woman who stands 5'7" tall and is of moderate build. She has a heart-shaped face with angular cheekbones, a narrow forehead, and a rounded jaw that leads to a firm chin. Her almond-shaped hazel eyes sit beneath arched brows and give her a measured gaze. She has a slightly upturned nose and curved lips. She has pale skin. Her brown hair flows past her shoulders, often woven with small dried flowers or sprigs of herbs in the manner common among the clergy of the [[affiliation-lizelas|Faith of Lizelas]]. She dresses simply—plain linen robes, leather sandals—and carries herself with the quiet, unhurried manner of someone accustomed to sitting at bedsides and waiting for fevers to break.

# Dossier {#dossier}

Sárena was born in [[place-sourimael|Sóurimel]] to a freeman family of modest means. Her father was a woodworker, and her mother kept a garden that supplied herbs to the local healer. The temple's herbalist met the girl in that garden, found that she could tell by smell and touch what others needed a reference text to distinguish, and asked for her as an apprentice. She entered the faith's service at fourteen.

The clergy of Lizelas are healers, midwives, and stewards of fertility and renewal. They tend the sick, assist in childbirth, bless the planting seasons, and maintain the small shrines and physic gardens that are the faith's presence in rural communities. A temple of Lizelas is a modest house in an herb garden, and its priestesses—most of the clergy are women, though there are men among them—spend more time with their hands in soil or wound-dressings than in prayer. Sárena took to the work so readily that her teachers called her aptitude a gift from [[lore-lizelasdty|Lizelas]] the Nurturer herself.

She completed her training at twenty and was assigned as an itinerant priestess—a healer who travels a circuit of villages and farmsteads too small or too remote to support a resident temple. For the past two years she has walked this circuit through the countryside around Sóurimel, arriving at each settlement on a roughly predictable schedule to treat the sick, check on expectant mothers, replenish the village herb stocks, and conduct the seasonal rites of renewal. She carries her supplies in a canvas sack, sleeps where she is offered a bed, and is paid in meals, lodging, and whatever small gifts the communities can spare.

She is good at the work. Her herblore runs ahead of her years, she has an instinct for combining remedies that more experienced physicians lack, and her feeling for others, which borders on the supernatural, lets her sense distress in people and animals before it becomes visible. She has delivered dozens of children, set bones, treated fevers and infections, and talked more than one despairing farmer back from the edge. The households on her circuit know her by name and watch the road for her.

At twenty-two she has reached the limit of what one itinerant priestess can do. The circuit is too large for one person: some villages see her only every few weeks, and between her visits people suffer and sometimes die of conditions she could have treated. She has petitioned the temple at Sóurimel for an assistant, but the faith's resources are stretched thin, and the rural circuits come last.

## Psyche

### Personality

Sárena is warm, patient and compassionate, by temperament and by faith. She listens more than she speaks and notices more than she says, and her quiet puts frightened people at ease. She does not judge the circumstances that bring people to need her help, and she turns nobody away for want of money or standing.

She is also more perceptive than her gentle manner suggests. Two years of traveling alone through rural communities have taught her to read situations quickly—to sense when a household's tensions run deeper than the illness she has been called to treat, to notice when a bruise was not caused by a fall, to understand what is not being said. She does not intervene in matters outside her role unless asked, but she remembers what she sees, and she carries a detailed picture of the households around Sóurimel in her head.

She gives too much of herself. She takes on the suffering of others as though it were her own and keeps none of the limits older healers set so that they can go on working. She lies awake after losing a patient and blames herself for outcomes that were never in her control. She skips meals when there is work to be done, walks through pain rather than rest, and counts her own exhaustion as nothing beside a patient's need. Her seniors in the faith have warned her, and she has not listened.

### Motivation

Sárena believes that suffering can be reduced and that reducing it is her duty. She has held dying children, dressed wounds that turned her stomach and walked through storms to reach a farmstead where a woman was giving birth alone, and none of it has shaken her conviction that the work matters and that she is meant to do it.

She also wants something that outlasts her: a trained healer in each village of her circuit who can give basic care between her visits. She teaches on her rounds, showing village women which herbs to keep, how to clean a wound, and when a fever needs treatment and when it will pass on its own. She believes this teaching is the most important thing she does.

### Strengths

Her feeling for others is almost preternatural: she senses the physical and emotional state of the people around her, and with her herblore and practical skill it makes her a very effective healer. Her remedies work better than her supplies and training would predict. The households she serves trust her and tell her what they would not tell a magistrate or a priest of a more formal faith, so she knows more of the countryside's business than her rank would suggest.

### Weaknesses

She cannot keep giving at this rate. She shows the signs of the exhaustion that breaks many young healers: broken sleep, no rest from the work, and the sense that every death on her circuit is hers. Her stamina is ordinary, and she drives her body harder than it can bear.

She is naive about power. She trusts people who are kind to her, assumes good faith in anyone who asks her help and gives no thought to her own position. Her reputation, her access to households and her knowledge of the communities make her worth using, and she is easy to use, because it does not occur to her that someone offering to help her work might want something else from it.

## Social

Sárena has no rank, no wealth, and no political influence, but she is welcome in every household on her circuit around Sóurimel and trusted with the most private details of people's lives. She delivers the babies of freemen and nobility alike, and at a birth her own standing never comes into it.

Within the Faith of Lizelas she is counted a capable and dedicated junior priestess. Her superiors at the temple in Sóurimel value her talent and worry that she overworks. Her name has come up for a permanent temple posting, which would bring standing and a settled life, and she resists it, because she thinks the rural circuit needs her more than the temple does.

### Patrons

Sárena's primary patron is the temple of Lizelas at Sóurimel, which provides her with basic supplies, a bed when she returns from her circuit, and the institutional authority to perform rites and administer healing in the goddess's name. The temple's senior priestess, Mother [[being-melvesaelarv|Mélvesa]], is her mentor and has gently but persistently urged Sárena to accept a more structured role within the faith.

### Enemies

Sárena has no true enemies, but the village apothecary, [Tírvale]{.name data-type="being/npc"}, resents her free healing as a theft of his trade. So far he only grumbles in the tavern, but he has friends among the Péravel factors who buy the village's herbs, and he could take his grievance to the royal court. Her knowledge of the private affairs of dozens of households also makes her dangerous to anyone with something to hide; she has never considered it, and someone else may have.

### Affiliations

- **[[affiliation-lizelas|Faith of Lizelas]]**: Sárena is a priestess of the faith, attached to the temple at Sóurimel.
- **[[affiliation-kngdmlvndr|Kingdom of Élavendre]]**: She is a Freeman of the crown.

## Plot Hooks

The Overburdened Circuit
: A wave of illness has struck two villages on Sárena's circuit at once. She cannot be in both, and the village she does not reach in time will suffer deaths she could have prevented. She asks a party to carry her remedies to the second village and to follow her instructions exactly.

The Wardens' Question
: The [[affiliation-alndnwrdns|Wardens]] want whoever cut the strip from [[place-wkngstnd|the Waking Stand]], and Mother [[being-melvesaelarv|Mélvesa]] has told the village to answer them plainly. Sárena walked her circuit through the farmsteads near the Stand that autumn, and the Wardens ask a party to learn whom she treated.

The Apothecary's Complaint
: Tírvale has taken a complaint to the royal court that the faith's itinerant healers sell remedies without paying the dues a trader owes. The complaint is weak, and the temple asks Sárena to answer it, which needs a patience with magistrates she has never had to learn.

The Household Secret
: On a visit to a prominent household Sárena sees signs that one of the family is being slowly poisoned by someone in the house. She has no proof and no authority, and no certainty that speaking would not put the victim in greater danger.

[[affiliation-groveconcl|The Grove Council]]'s Request
: The grovekeepers of a grove near Sóurimel have asked for Sárena's help: crops are failing, animals sickening, and the blessings are not taking. They suspect a corruption and want Lizelas's clergy involved, and Sárena's sensitivity to living things makes her the natural choice.

:::secret {title="The cut hands"}
In the autumn Sárena dressed the hands of a stranger at a farmstead on her circuit, a man with fresh cuts across both palms who said he had been stripping bark. She does not know whether a healer's silence is hers to break.
:::
