---
shortcode: lersaissaaqt
name: {full: Lersais Sa'Akutu}
type: being
subType: npc
description: "The Halzi'a of the selat of Gar-Qeztu, a retired general of the imperial army and head of the Sa'Akutu family, who governs the town of the officer schools and the chariot-corps' drill-grounds as a hereditary military governor."
tags: [heroes-and-knaves, administration]
data:
  banner: khelathubnr
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior, courtier]
  occupation: Nobility (Tenant-in-chief)
  lore: []
  culture: khelathiclt
  homes: [garqeztu]
  affiliations:
    selatgarqezt: {rank: 3, office: Halzi'a}
    empireakhlth: {rank: 3}
    uznera: {rank: 1}
    genzetpalu: {rank: 1, office: Halzi'a}
    genzethalzia: {rank: 1}
    genzetqeztu: {rank: 1}
    genzetzabu: {rank: 1}
  gender: male
  species: humanflk
  born: 592.111
  height: 6' 2"
  weight: 188 lbs
  frame: heavy
  appearance:
    eye_color: amber
    hair_color: black
    skin_color: olive
    complexion: [weathered]
    brow: arched
    extra_features: []
  packFolder: regkhhk
  items:
    - {key: falcstra, model: weapongear-falcstra, kind: weapon}
    - {key: spr, model: weapongear-spr, kind: weapon}
    - {key: cbw100, model: weapongear-cbw100, kind: weapon}
    - {key: arwstd, model: projectilegear-arwstd, kind: projectile, system: {quantity: 20}}
    - {key: sslbyrn, model: armorgear-sslbyrn, kind: armor}
    - {key: rhtunic, model: armorgear-rhtunic, kind: armor}
    - {key: ltkboot, model: armorgear-ltkboot, kind: clothing}
    - {key: twrsh, model: weapongear-twrsh, kind: weapon}
    - key: largecommandchest
      name: Large command chest for documents and seals
      kind: miscgear
      system: {weight: 3}
    - key: militarycampaignmaps
      name: Military campaign maps (leather case)
      kind: miscgear
      system: {weight: 1}
    - key: battlestandard
      name: "Battle standard (folded, ceremonial)"
      kind: miscgear
      system: {weight: 0.5}
    - key: goldheadedmace
      name: Gold-headed mace (symbol of command authority)
      kind: miscgear
      system: {weight: 1}
    - key: goldpectoralcollar
      name: Gold pectoral collar of rank (rank insignia)
      kind: miscgear
      system: {weight: 1}
    - key: bronzeandgold
      name: Bronze and gold ceremonial sickle-sword (court occasions)
      kind: miscgear
      system: {weight: 1}
    - {key: stdrtns, model: miscgear-stdrtns, kind: miscgear, system: {quantity: 3}}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
    - key: quiver
      name: "Quiver (leather, reinforced military grade)"
      kind: container
      system: {quantity: 1, weight: 1}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-skill-brew, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-hrld, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 52}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 10}}
    - {model: sohl-sohl-skill-agri, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-fish, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 15}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 20}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 65}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 11}}
    - {model: sohl-sohl-skill-fltch, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-mtlc, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-musc, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-wpnc, system: {masteryLevelBase: 56}}
    - {key: falcstra, model: thalorna-sohl-weapongear-falcstra}
    - {key: spr, model: thalorna-sohl-weapongear-spr}
    - {key: cbw100, model: thalorna-sohl-weapongear-cbw100}
    - {key: arwstd, model: thalorna-sohl-projectilegear-arwstd, system: {quantity: 20}}
    - {key: sslbyrn, model: thalorna-sohl-armorgear-sslbyrn}
    - {key: rhtunic, model: thalorna-sohl-armorgear-rhtunic}
    - {key: ltkboot, model: thalorna-sohl-armorgear-ltkboot}
    - {key: twrsh, model: thalorna-sohl-weapongear-twrsh}
    - key: largecommandchest
      name: Large command chest for documents and seals
      type: miscgear
      system: {shortcode: largecommandchest, weight: 3, value: 100, durability: 3}
    - key: militarycampaignmaps
      name: Military campaign maps (leather case)
      type: miscgear
      system: {shortcode: militarycampaignmaps, weight: 1, value: 100, durability: 3}
    - key: battlestandard
      name: Battle standard (folded, ceremonial)
      type: miscgear
      system: {shortcode: battlestandard, weight: 0.5, value: 100, durability: 3}
    - key: goldheadedmace
      name: Gold-headed mace (symbol of command authority)
      type: miscgear
      system: {shortcode: goldheadedmace, value: 35, weight: 1, durability: 3}
    - key: goldpectoralcollar
      name: Gold pectoral collar of rank (rank insignia)
      type: miscgear
      system: {shortcode: goldpectoralcollar, value: 50, weight: 1, durability: 3}
    - key: bronzeandgold
      name: Bronze and gold ceremonial sickle-sword (court occasions)
      type: miscgear
      system: {shortcode: bronzeandgold, value: 25, weight: 1, durability: 3}
    - {key: stdrtns, model: thalorna-sohl-miscgear-stdrtns, system: {quantity: 3}}
    - {key: wtrskin, model: thalorna-sohl-containergear-wtrskin}
    - key: quiver
      name: Quiver (leather, reinforced military grade)
      type: containergear
      system: {shortcode: quiver, quantity: 1, weight: 1, value: 100, durability: 3}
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

**Home:** [[place-garqeztu|Gar-Qeztu]]

# Appearance {#appearance}

![[lersaissaaqt|Lersais Sa'Akutu]]{float=top-left}

Lersais is a big, heavy-framed man of 6'2" with weathered olive skin, black hair and dark amber eyes under arched brows. His cheekbones are high, his nose straight and narrow and his chin pointed, and he holds his face still enough that other men fill the silence for him. In the drill-grounds he wears a plain soldier's kilt and breastplate and carries nothing he does not use. At court he wears the gold pectoral collar of his rank and a gold-headed mace, and the ceremonial bronze-and-gold sickle-sword hangs at his side on formal days. A large chest of documents and seals goes with him, with a leather case of campaign maps, a folded battle standard and a reinforced quiver.

# Dossier {#dossier}

Lersais was born into [[affiliation-garsaaqutu|Gar-Sa'Akutu]], the Sa'Akutu family, as the eldest son of a tenant-in-chief of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], a position that carried with it both significant lands and significant responsibilities. From his earliest childhood, he was groomed for military leadership, trained in swordplay by masters of the craft and educated in the art of command necessary to lead warriors in actual combat. His father died when Lersais was eighteen, and he inherited both the family's lands and their obligation to provide soldiers for the Empire's armies. The lands are [[affiliation-selatgarqezt|the Selat of Gar-Qeztu]], whose drill-grounds and officer schools train the officers of those armies, and he governs it as its Halzi'a.

The young Lersais threw himself into military service, earning a reputation for tactical brilliance and unfailing devotion to the [[lore-garauu|Gar-Au]]. He fought in three major campaigns against the Empire's neighbors, rising to the rank of general by his mid-thirties. His reputation became such that Gar-Auu sought his counsel on military matters, and he became one of the most influential voices in the Gar-Au's court regarding questions of defense and national security.

At forty-five, Lersais retired from active military command but retained his position as a tenant-in-chief and maintained an unofficial advisory role regarding military matters. He married late, at age thirty-eight, to Zabet [Mesheget]{.name data-type="being/npc"}, a woman from a major merchant family whose union strengthened his political position significantly. The marriage has produced one son, now eight years old, whom Lersais is training with the same rigorous discipline with which he was trained. His wife is politically astute and has become an important advisor on her own account, though she remains secondary to Lersais's authority in all important matters.

## Psyche

### Personality

Lersais is a man of few words, but those words carry weight because everyone understands that they come from a position of absolute confidence in his own judgment. He does not question himself, does not apologize, and does not explain his decisions unless he believes explanation will improve future compliance with his orders. He views the world through a military lens, seeing everything as a matter of hierarchy, chain of command, and the proper maintenance of order through discipline and respect for authority.

He is not cruel, but he is wholly indifferent to personal comfort or emotional satisfaction. He believes that the path of duty is more important than the path of happiness, and he extends this belief to everyone around him—his soldiers, his household staff, his wife, and especially his son. He respects competence above all other qualities and has no patience for incompetence, weakness, or failure to keep to established form.

Lersais is incapable of understanding why people would put personal feeling before duty, and he views such a choice as a kind of moral failure. He is loyal to the Gar-Au above all other commitments, and he believes that the stability of the Empire depends on the maintenance of proper hierarchy and strict adherence to established law. However, this loyalty is not sentimental; it is practical and conditional. He serves the Gar-Au because the Gar-Au represents the principle of ordered authority, and he would transfer his loyalty immediately should the Gar-Au prove incapable of maintaining that authority.

### Motivation

Lersais is motivated by a conviction, developed through a lifetime of military service, that order is the greatest good and that the price of maintaining order—including the individual sacrifices that order sometimes demands—is always justified. He seeks to preserve and strengthen the Empire through the maintenance of military readiness and through the establishment of alliances that will prevent future wars. His secondary motivation is dynastic: he wishes to establish the Sa'Akutu family as one of the Empire's permanent ruling houses, capable of exercising authority for generations to come.

At a deeper level, Lersais fears chaos and loss of control, and he has organized his entire life as a defense against these fears. He desperately wants to believe that his system of discipline, hierarchy, and rigid adherence to regulation can prevent the arbitrary suffering that befell others he has known. This fear drives him to create increasingly elaborate structures of control, and he is incapable of recognizing that his attempts to prevent chaos sometimes create the conditions for it.

### Strengths

Military Genius
: Lersais possesses an intuitive understanding of strategy, tactics, and the practical application of force that is of the first rank; he can analyze complex military situations and develop solutions that surprise even experienced commanders.

Extraordinary Physical Prowess
: His strength, endurance, and combat skill are far above the common, allowing him to engage in direct combat with warriors significantly younger and still prevail through superior technique and tactical awareness.

Unshakable Authority
: When Lersais speaks, people listen; his command presence and the earned respect of his position allow him to motivate warriors and direct complex military operations through sheer force of personality and reputation.

Strategic Foresight
: His reasoning and perception allow him to anticipate problems before they become obvious and to design preventive solutions that address threats long before they manifest.

Ritual Mastery
: As a devoted follower of [[affiliation-uznera|Uzn'era]] and as a man of rank, Lersais has learned the rituals, observances, and ceremonial forms necessary to move through both military and religious settings with perfect precision.

### Weaknesses

Emotional Distance
: Lersais's inability or unwillingness to connect emotionally with others has left his marriage somewhat cold and his relationship with his son focused more on the transmission of duty than on affection; these relationships are functional but lack warmth.

Rigidity
: His commitment to established hierarchy and regulation means that he struggles to recognize when situations require adaptation or when new circumstances demand new approaches; he tends to apply old solutions to new problems.

Fear of Loss of Control
: Lersais fears circumstances and people he cannot control, making him suspicious of those who operate outside normal hierarchies and potentially hostile to those who demonstrate independence.

Limited Diplomatic Skill
: While he can command respect, Lersais struggles with the subtlety required in diplomatic negotiation and tends to view negotiation as a form of weakness; this limits his effectiveness in situations requiring compromise.

Vulnerability to Moral Uncertainty
: In situations where right and wrong are not clear, where duty conflicts with compassion, or where established rules do not clearly apply, Lersais becomes indecisive and potentially unstable.

## Social

### Patrons

[[lore-garauu|The Gar-Au]]
: Lersais serves the Gar-Au directly and is one of her most trusted military advisors; the Gar-Au has rewarded his service with lands, authority, and respect.

[[affiliation-genzetqeztu|Genzet'Qeztu]]
: Lersais remains influential within the military hierarchy and maintains relationships with younger commanders whom he has trained and who seek his counsel.

Zabet [Mesheget]{.name data-type="being/npc"}
: His wife, a politically astute woman, has aligned herself with Lersais and works to advance their family's interests through her own network of merchant relationships.

The [[affiliation-lutuznera|Lut-Uzn'era]]
: As a devoted follower, Lersais maintains strong relationships with the priesthood and is a major financial supporter of the temple, earning their support in his endeavors.

### Enemies

Iru'palu [[being-anlaghur|Anlaghur]]
: The Gar-Au's nephew, who views Lersais as an obstacle to his own political ambitions and who has begun cultivating alternative sources of military influence.

Zemelu [Qeltiri]{.name data-type="being/npc"}
: A rival courtier who sees Lersais's military authority as a threat to his own influence over the Gar-Au and who works to position civilian authority over military matters.

Halzi'a [[being-thulmosis2|Thulmosis]]
: A fellow Halzi'a who harbors deep resentment that Lersais's military reputation earned him greater honors and authority than Thulmosis's more traditional approach to nobility.

[[affiliation-lethunu2|The Lethunu]]
: A loose alliance of reforming voices that views Lersais as the symbol of imperial rigidity and militarism, arguing that his influence perpetuates unnecessary military spending.

### Affiliations

The Imperial Military
: Lersais maintains deep connections throughout the military hierarchy and exercises influence far beyond his formal position.

[[affiliation-genzetzabu|Genzet'Zabu]]
: He is a member and often the voice of traditionalist, militarily-oriented thinking.

[[affiliation-lutuznera|The Lut-Uzn'era]]
: He is a major supporter and participant in religious ceremonies and maintains a formal relationship with the priesthood.

[[affiliation-garsaaqutu|The Gar-Sa'Akutu]]
: As the family's patriarch, he seeks to elevate the Sa'Akutu to permanent prominence in the imperial hierarchy.

## Plot Hooks

The Letters to the Graduates
: Every year the schools turn out young officers, and every year their families write from court. The Halzi'a sees which letters the graduates receive, and this year the letters come from the faction of the Gar-Au's nephew Anlaghur, who promises campaigns and commands. Lersais can let the graduates take their posts without saying whose they are, or read the letters aloud on the drill-ground and name the author.

The Order to Trim the Chariots
: A directive from the throne cuts the corps' rolls and sends the fodder money to hire Okharik horsemen, whom the officers of his own schools already prefer to chariots. Lersais thinks the order unwise and cannot say so without appearing to question the throne. He can obey and train the schools to the new way, delay in the name of the flood and the short fodder, or trim the schools' rolls before the corps'.

The Breached Bank
: A canal bank breaks in the flood season and strands the stores at Yath-Qeztu for a month, and the quartermasters say the corps cannot wait for the repair. Lersais can order the cadets onto the bank and lose a season's drill, or let the stores wait and the chariot-works starve of timber and axle-iron.

The Lieutenant's Letters
: His most trusted lieutenant, a man he trained and promoted, is found to be passing the corps' rolls to someone who pays for them. Lersais must learn how much has gone and to whom before the matter reaches the Gar-Au, who will take the failure as his.

:::secret {title="What the Game Master knows"}
The lieutenant is passing the rolls to an Okharik chief who is hiring out horsemen, and he does it because he believes the chariots are finished and that Lersais cannot say so. He is right about the chariots.

Lersais's wife Mesheget has already made terms with Anlaghur's faction. The fodder shortage is partly her family's work: her grain-factors sell to the horse-dealers who supply the Okharik, and Lersais has not asked.
:::
