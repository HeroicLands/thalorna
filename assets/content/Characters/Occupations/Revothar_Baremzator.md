---
shortcode: rvthrbrmztr
name: {full: Revothar Baremzator}
type: being
subType: npc
description: A circuit priest of Lizelas who walks twelve tenant villages around Polthara, healing the sick and keeping the villages supplied with food and medicines.
tags: [clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric]
  occupation: Priest
  lore: []
  culture: vylarianclt
  homes: [polthara]
  affiliations: {vylarinmpr: {rank: 3}, lizelas: {rank: 3}}
  gender: male
  species: humanflk
  born: 606.167
  height: 5' 8"
  weight: 157 lbs
  frame: medium
  appearance:
    eye_color: brown
    hair_color: brown
    skin_color: light
    complexion: [sun_kissed]
    hair_style: short
    nose: hooked
    brow: arched
    extra_features: []
  packFolder: midhalionvylaria
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-embl, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 39}}
    - {model: skill-semrnscrpt, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-agri, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 75}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-lgdm, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-cmcs, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 11}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 39}}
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

Revothar Baremzator is a 33-year-old man who stands 5'8" tall and is of moderate build. He has a diamond face with sharp cheekbones, a lined forehead, and a square jaw that leads to a prominent chin. His round brown eyes sit beneath arched brows and give him a candid gaze. He has a hawkish nose and firm lips. He has light skin with a sun-tanned complexion. His brown hair is kept practical and short.

Revothar gives whoever is in front of him his whole attention. His hawkish nose and sharp cheekbones look severe, and his round, earnest eyes soften them. He is a little birdlike, always half turned toward anyone in distress. The lines on his forehead come from concentration and worry, not age. His hands are often stained with earth or herbal powders, and they are gentle with the sick and the frightened. He dresses in plain robes of undyed linen, reinforced at the hems for travel, and his bundle holds little beyond what his healing work needs.

# Dossier {#dossier}

Revothar was born in a village near [[place-polthara|Polthara]] to a family of tenant farmers who sank as the [[affiliation-vylarinmpr|Vilérian Empire]] declined. He grew up on good harvests followed by lean years, with taxes rising while the yields fell, in an empire that could no longer keep the order it had once guaranteed. When a blight destroyed the village's fields in his twelfth year, his parents could not pay their tithes. His mother and younger sister went to the capital to look for work, and his father stayed on the land, broken by more than hunger.

Revothar might have followed his mother into the capital's lower wards, but at fourteen he met a visiting priestess of [[affiliation-lizelas|Lizelas]] who saw what he had: an unusual capacity for feeling with others, a gift for sitting with the dying, and a hand for herbal medicine. She offered him a place among the Temple's novices, and he took it with relief.

His training was demanding and suited him. He excelled at the practical crafts of herbal remedy, animal husbandry and the care of soil, and at the harder work of tending the suffering. He struggled with formal theology, with the Temple's hierarchy and with the politics that took up much of its energy. Worse, he came to see the Temple as indifferent to the crisis spreading through rural Viléria: it kept its traditions and defended its prerogatives, and he believed it should spend every resource it had to keep the countryside from starving.

In his early thirties Revothar petitioned to leave the Temple's settled hierarchy and become a traveling circuit priest, largely his own master but working under the Temple's sanction and with its resources. The Temple granted it more to be rid of a persistent critic than because it shared his aims. He walks a circuit of twelve villages around Polthara in a fixed order, watching the crops, visiting the sick, giving the seasonal blessings and carrying messages between villages that see few other travelers. On market days he comes into Polthara itself, to buy medicines at the town's dispensary and to carry the villages' messages to the stewards in the square.

At thirty-three, Revothar is the man the Polthara villages can least do without. He has brought them to rotate their crops and keep their soil from wearing out, though the empire does nothing for it. His herbal remedies are talked of across the region, and mothers hold their children out to him as if he were a relic of [[lore-lizelasdty|Lizelas]] herself. He delivers babies, tends the dying and settles disputes, and he judges more gently than the settled priests. He knows he cannot stop the decline: every year more families leave their farms, and every season the scarcity deepens. He keeps working because he holds that giving up hope would be a death of the spirit he will not accept.

## Psyche

Revothar feels other people's suffering, sometimes to the point of pain. He does not only know that others suffer; he feels it in his body. Tending a dying child, he feels something very close to the child's pain, and a farmer's field failing for the third year running hits him as if it were his own ruin. It makes him an effective healer and a beloved figure in his villages, and it wears his compassion down and leaves him feeling helpless.

He is stubborn about what compassion demands. He believes that care for the poor needs justice as well as comfort, and the treating of causes as well as symptoms. That sets him ever further from the Temple, which he sees as accepting the decline of Viléria as inevitable and guarding the priesthood's own security and prestige instead. When he is most frustrated, he sees the Temple as complicit in the suffering it claims to relieve.

What drives Revothar is a growing conviction that the empire's collapse gives anyone with the will for it the chance to build something better. The Temple is too bound to the old order to do it, and the local lords are too busy keeping their own advantage. The villages, organized for mutual aid and led by someone who cares whether they live, might come through what is coming. He is coming to believe that he cannot keep both his loyalty to the Temple and real help for his people, and he has begun to suspect that no institution will matter once the empire breaks.

## Social

Officially, Revothar holds the rank of Circuit Priest of Lizelas for the Polthara region, answerable to the regional Temple hierarchy and largely free in his daily work. The Temple is content with this, because he asks it for little and because villages kept calm and fed serve its interests.

Unofficially, he leads the villages of his circuit. Their councils consult him on anything that matters and bring him their disputes to settle, and villages that have learned not to trust imperial authority trust him with their secrets, their stores and their real worries. Among the common people his standing is nearly unassailable.

His relations with the rest of the priesthood are strained. Conservative priests think his radical charity and his challenges to Temple orthodoxy dangerous. Liberal priests, who might be his allies, are wary of how far he has gone his own way. The hierarchy tolerates him only because removing him would raise an outcry in his villages.

## Companions

**Patrons:** Mother [[being-siremalinthi|Sirema]], an elderly priestess of Lizelas in the Temple hierarchy, maintains institutional support for Revothar's circuit, despite her private reservations about his radical sympathies.

**Enemies:** The Temple's conservative faction views Revothar as a threat to institutional stability and would remove him if they could do so without generating rural unrest. [[being-varelanebral|Varela Nebralandis]], an ambitious _sarnor_ (ordained priestess) of the Temple in the capital, has marked Revothar as a heretic-in-waiting and gathers evidence against him. Greedy regional lords see his charitable work as an obstacle to their own squeezing of the villages. A grain merchant named [Euthares]{.name data-type="being/npc"}, who has profited from village scarcity, despises Revothar for disrupting the desperation that makes the poor easy prey.

## Plot Hooks

The Unannounced Inspection
: Soldiers arrive on Revothar’s circuit to inspect stores and receipts. The villages seek witnesses to the search, and the Temple expects the priest to account for its goods.

The Plague From the Capital
: A fever arrives in the Polthara circuit on the carts of the market, spreading through the already-weakened villages. Revothar finds that it is a natural sickness, but rumor blames the buyers from the capital who crowd the market square, and the villagers turn on every stranger with a city accent. He must nurse the sick, hold the villages back from violence against the buyers and their carters, and find the supplies for a quarantine from a Temple and a province that would rather the matter stayed quiet.

The Offer of Support
: A messenger offers resources and protection for Revothar’s villages and asks for a private meeting about the terms. Revothar needs someone he trusts to learn whom the messenger represents.

The Heir Apparent
: A brilliant young woman from one of Revothar's villages shows a rare aptitude for both priestly work and for organizing village aid. She asks him to train her to take over his circuit, which would free him to work at a larger scale. But Revothar realizes that if he removes himself from day-to-day community work, he will inevitably be drawn into the larger political conflicts he has been managing to avoid.

The Imperial Inspection
: A new imperial auditor, aggressively reforming Viléria's administration, arrives in Polthara and immediately begins investigating where the Temple's goods go and its charitable works. The auditor is neither corrupt nor sympathetic; she simply wants to understand where resources are going. Revothar wants her to see the villages’ needs as closely as she examines their accounts. Her report could secure help or bring the circuit under tighter supervision.

:::secret {title="The grain outside the Temple’s accounts"}
Revothar has begun to work outside the Temple's authority. He keeps a network of hidden grain caches, moves the grain by channels that blur the line between charity and theft, and writes to radical reforming movements within the priesthood that the hierarchy would suppress if it knew of them. He is not yet a rebel, and he is becoming one.

He is not naive. There is cunning under the gentleness: he understands power, knows how to work the Temple's hierarchy, and lies when he judges it necessary. He supplies his herbal remedies partly from his own growing and partly by careful theft and the black-market contacts he has built up over years.

Radical reform movements within the priesthood and lay communities organizing outside the Temple's sanction have both noticed him, and some of them see in him a leader for a worship of Lizelas rooted in the villages and owing nothing to the Temple. He has committed to none of them. He is listening, and his resistance is weakening.

Someone known only as "[the Gathering]{.name data-type="affiliation/faithtradition"}" works with Revothar on moving the grain, and even Revothar cannot tell whether it is an ally or is using him.

The Hidden Cache Discovered
: Soldiers making an unannounced inspection discover one of Revothar's hidden grain caches, establishing proof that he has been stealing from Temple resources and redistributing them illegally. The Temple hierarchy demands his arrest; his villages threaten armed resistance. Revothar can flee, submit, or escalate into open rebellion against both the Temple and imperial authority.

The Radical Ultimatum
: The "[Gathering]{.name data-type="affiliation/faithtradition"}" reveals itself to be a network seeking to establish autonomous communities independent of both the Temple and imperial authority. They want Revothar to be the spiritual leader of their movement and are willing to provide resources and protection—but only if he commits to breaking entirely with the Temple. His villages would support such a move, but it would mean sacrificing everything he has built within the institutional structure.

Sirema does not know about the stores, the redistribution or the Gathering’s demands. The imperial auditor’s inquiry threatens to expose this network, though an honest account of the countryside’s failures might also win her help.
:::
