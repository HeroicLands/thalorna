---
shortcode: palnsnrcth
name: {full: Pálina Sánriseth}
type: being
subType: npc
description: "A priestess of Ólvenia at Herthema, born to a minor noble house, who works among the town's poor and has won the respect of its fishing families and of women in hard circumstances."
tags: [clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric]
  occupation: Priest
  lore: []
  culture: tarvenanclt
  homes: [herthema]
  affiliations: {cnclhrthm: {rank: 2}, olvenia: {rank: 3}}
  gender: female
  species: humanflk
  born: 616.86
  height: 5' 10"
  weight: 154 lbs
  frame: medium
  appearance:
    eye_color: amber
    hair_color: dark_brown
    skin_color: tanned
    complexion: [weathered]
    hair_style: braided
    extra_features: [a scar running down the right leg]
  packFolder: aureldiatarvenia
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-embl, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-math, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 48}}
    - {model: skill-semrnscrpt, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 85}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 51}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 16}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-cmcs, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-hide, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-musc, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-pfmy, system: {masteryLevelBase: 70}}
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

Pálina Sánriseth is twenty-three and stands nearly six feet tall, with the lean, muscled frame of someone used to physical work and the carriage of a girl raised in a noble house. Her face is long-boned and strong-jawed, more striking than beautiful, and her amber eyes are warm without a courtier's calculation in them. The flowing ritual robes of [[affiliation-olvenia|Ólvenia]] show a scar running down her right leg, and it was neither an accident nor self-inflicted: someone gave it to her. Her dark brown hair is worn in a single thick braid and has never been dressed in the elaborate styles of the [[place-tarvenirgn|Tarvénia Region]]’s coastal nobility. She seems incapable of pretense, even when a ceremony calls for it.

# Dossier {#dossier}

Pálina is the eldest daughter of a minor noble house of [[place-herthema|Herthema]], a coastal town where the warrior traditions of Tarvénia hold sway and merchant wealth is reshaping the order of rank. Her family expected her to make an advantageous marriage, and she cared more for the gods than for a match. Worse in her family’s eyes, she cared about the lives and troubles of ordinary people—the fishing families, the dock workers, the dispossessed—an interest they considered dangerously idealistic.

At seventeen, after a violent incident in her family’s household left her scarred and, in her family’s word, disgraced, Pálina was permitted, perhaps encouraged, to take refuge in the temple of [[affiliation-olvenia|Ólvenia]] in Herthema. What happened is spoken of only in whispers. Her family meant it as a convenient exile, and Pálina made it a calling. She studied past the rituals of seduction and courtship that make up Ólvenia’s work, into the teaching beneath them: that human connection and physical love are sacred acts worthy of reverence.

Six years into her service, Pálina is a priestess of the goddess of seduction and sensual pleasure who goes about the work with an almost ascetic seriousness. She blesses marriage beds with a healer’s gravity, counsels couples with care for how they actually live, and works above all with women of the lower classes, seeing them through pregnancy, childbirth and the hardships of motherhood in a society that offers them little protection. That care is her own and not a rite of Ólvenia: births and the bearing of children are Lizelas's ground, and Pálina walks in it as a neighbor and not as a priestess of that faith. The region is suspicious of organized religion and skeptical of formal temple hierarchies, and she has earned real respect in it by being what she seems.

## Psyche

Pálina is entirely sincere, and the world has taught her that sincerity is dangerous. She believes that pleasure, desire and human connection are divine gifts, and that her work is to help people receive them with reverence and honesty. That belief is her greatest strength and the place where she is easiest to hurt.

She pairs a deep fellow-feeling with a sharp eye for the game. She sees what people need under what they say they want, and she moves through Tarvénia’s tangled politics and society without seeming to. Most people find her straightforward and guileless. She is careful and calculating, and every calculation she makes is for someone else’s good.

Her idealism causes real trouble. She sees the good in people and situations too compromised to deliver it, and she is slow to notice when she is being manipulated or her generosity exploited. She got the scar on her leg defending someone she believed in, and there are signs it was not the only time her trust went badly wrong.

Her greatest weakness is a spiritual perfectionism. She holds herself to standards of honesty and service that nobody can keep up for long, and when she falls short, as she must, she takes it as a deep failure. She can be judgmental toward those who do not share her commitment to honest connection, and she fights the habit knowingly.

## Social

Pálina holds an unusual place in Herthema’s religious life. Her ordination as a Priestess of the Temple in the [[affiliation-olvenia|Faith of Ólvenia]] gives her standing, but her way of working sets her apart from the temple's other authorities. The priestess-keeper, [[being-thelvaravolk|Thélvara Volkemis]], respects her and is exasperated by her: Pálina’s work among the poor and dispossessed brings in little money and a great many complications. Her results make her hard to dismiss or control: marriages that have held, births she has attended, and women whose lives are materially better for her help.

Herthema’s ordinary people speak of her almost as a saint. Fishing families seek her blessing before long voyages. Couples come to her for counsel and the blessing of the marriage bed, and she promises them no miracle; what they come for is the care she takes over them. Women in precarious circumstances—unmarried pregnant women, wives of absent sailors, widows—know they can come to her without being judged.

The coastal nobility and the merchant houses think her quaint, a priestess who has misunderstood her purpose. Some respect her commitment; others think her obvious gifts of charm and persuasion wasted. It is whispered that her family put her out of the way to avoid a scandal, and that she makes a virtue of necessity through her work with the lower classes.

## Companions

**Patrons:**

- [Nelma Thaluris]{.name data-type="being/npc"}, a widow who runs a small cloth-working shop employing a dozen women. She comes to Pálina monthly for blessings and counsel and has become something close to a friend.
- **Captain [[being-orthemotsuku|Orthemo Tsukurreta]]**, a merchant captain who credits Pálina’s counsel and blessing with his fathering a child after years of childlessness. His family is fiercely loyal to her.

**Enemies:**

- **Lord [[being-tharozobrazi|Tharozo Brazis]]**, a wealthy merchant who approached Pálina for intimate counsel and was refused. He took the refusal as an affront and has begun undermining her reputation in higher circles, suggesting that her work is beneath her station.
- **Father [[being-gaimelkorvat|Gaimel Korvathandis]]**, an older priest of Herthema's temple of Ólvenia whose austere view of the temple's work sets him against hers. He views Pálina as a corruptor of proper religious order and has been agitating for stricter oversight of the temple's work in Herthema.

## Plot Hooks

1. **The oversight.** [[being-gaimelkorvat|Gaimel Korvathandis]] wants witnesses to what Pálina does among the poor, and he will pay strangers to watch her. She can ask a party to take his purse and learn who gave it to him, or stop the visits his watchers report and lose the women who come to her.
2. **The merchant's slight.** [[being-tharozobrazi|Tharozo Brazis]] has told the council that her work is beneath her station. She asks a party to carry her answer to the council before the next sitting.
3. **The woman at the door.** A bonded servant from a merchant house comes to the temple door asking for the blessing that frees a woman's hands. Pálina asks a party to learn whom the servant serves, and to see her home safely.
