---
shortcode: gnrthnvtrdmr
name: {full: Gnirthann Veturdomur}
type: being
subType: npc
description: "The senior evening and night watch commander of the Knalthstead harbor, fair with the merchant captains who trade there and the trainer of its younger guards."
tags: [soldiery]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [warrior]
  occupation: Town Guard
  lore: []
  culture: nordheimnclt
  homes: [knalthstead]
  affiliations: {kngdmnrdhm: {rank: 3}, asguardian: {rank: 1}}
  gender: male
  species: humanflk
  born: 600.263
  height: 6'
  weight: 157 lbs
  frame: medium
  appearance:
    eye_color: hazel
    hair_color: auburn
    skin_color: olive
    complexion: [smooth]
    facial_hair: short_beard
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 55}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 34}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-dge, system: {masteryLevelBase: 25}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 35}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 18}}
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

Gnirthann Veturdomur stands 6'0" even, with a medium build that has gone slightly soft around the middle after twenty-two years of harbor watch rather than field combat. His auburn hair is beginning to thin on top, and he compensates with a thick beard that he keeps trimmed to regulation length. His hazel eyes are his most striking feature—pale and watchful in an olive-skinned face that has aged well for a man of thirty-nine. His skin is smooth and largely unscarred, the mark of a life spent minding docks rather than fighting wars. He wears the [[place-knalthstead|Knalthstead]] harbor watch uniform: a heavy wool tunic over quilted padding, leather knee boots, and a broadsword at his hip that sees more use as a visual deterrent than a weapon. A brass harbor-watch badge is pinned to his left breast.

# Dossier {#dossier}

Gnirthann joined the Knalthstead harbor watch at seventeen, soon after a coastal raid destroyed his family's trade. The watch gave him steady pay and a purpose, and he learned the work quickly and proved reliable and observant. For twenty-two years he has kept the port's watch: overseeing cargo, checking manifests, watching for contraband and settling vessel movements with the merchant captains.

Unusually for a harbor guard, he counts some of the captains and crew leaders who work Knalthstead regularly among his friends. He is known as fair and practical. He is not corrupt, and he is not naive about sea trade either: lawful business and shadow trade run side by side in the harbor, and he manages the border between them with care. Captains trust him to enforce the laws that matter and to overlook the minor infractions that are the ordinary cost of trade by sea.

At thirty-nine he is the senior watch commander for the evening and night shifts, and most of the younger guards on the Knalthstead quays learned the work from him. His way of working is giving ground as stricter rules come down from the king's hall.

## Psyche

### Personality

Gnirthann is unhurried and patient; he has learned that rushing rarely improves anything. He is sociable with merchants and guards alike, though his friendliness never blurs the line between friend and guard. He shows little of what he feels, but his few close friendships are deep. His humor is dry and understated, and older people enjoy it more than younger ones.

### Motivation

Gnirthann wants the Knalthstead harbor working, with lawful commerce moving and real threats kept out. He wants to provide for his family: he married a merchant's daughter fifteen years ago and has two children. Unspoken, he wants to prove that a port is better run by understanding the people in it than by rigid enforcement, which is exactly what the king's hall's new rules put to the test.

### Strengths

He knows sea trade and the movement of ships and cargo thoroughly. He is a good judge of character and reads intentions accurately. He is strong and can fight when he must, though he avoids it when he can. Twenty-two years on the quays have made him a practiced negotiator between conflicting interests.

## Social

Gnirthann sits between two worlds in Knalthstead society—too much a man of the sea to be fully accepted in the hierarchy ashore, too much a guard to be fully accepted by the merchants. His standing has risen through years of reliability.

## Companions

### Patrons

**Harbor-reeve [[being-hvlgthnhnrvndk|Hvalgthann Hnirvendik]]**—The harbor-reeve who tolls the Knalthstead wharves and runs the harbor. Hvalgthann is aging and relies on Gnirthann entirely for the working of the port's watch. He has shielded Gnirthann from the new directives coming down from the king's hall and lets him run the watch by his own methods instead of the stricter enforcement the hall wants.

### Enemies

**Merchant Captain [[being-hvalgmylsval|Hvalgmil Svaltharuk]]**—A pirate captain working Knalthstead waters under a thin cover of lawful merchant trade. Svaltharuk's vessel carries contraband that Gnirthann has documented many times but has never been able to seize lawfully. Svaltharuk is intelligent and careful, knows Gnirthann is the main obstacle to his trade, and has hinted at threats against Gnirthann's family.

## Plot Hooks

Rules from the King's Hall
: New orders from the king's hall demand strict enforcement and an end to the gray-market practices Gnirthann has managed with care. Harbor-reeve Hvalgthann retires before they take effect. Gnirthann can enforce rules that will disrupt lawful commerce and send him after infractions he has always overlooked, or keep his own methods and lose his post.

A Threat Carried Out
: [[being-hvalgmylsval|Hvalgmil Svaltharuk]] makes good on his implied threats, and Gnirthann's daughter [Erina]{.name data-type="being/npc"} is beaten by men Gnirthann has reason to think are Svaltharuk's, as a message. He now has cause to arrest Svaltharuk, but the captain is a skilled fighter with a loyal crew and Gnirthann's reflexes are slowing. He can risk his life for the arrest or accept that his family's safety may mean ignoring Svaltharuk's crimes.

A Cargo He Cannot Touch
: Svaltharuk's vessel lies in the Knalthstead harbor again with contraband aboard. Gnirthann must find a lawful way to seize the cargo, or bend the law to do it.

:::secret {title="Further hooks"}
Proof Against Two Captains
: Gnirthann finds solid, prosecutable proof that Svaltharuk runs a slave-trading operation through Knalthstead. The same evidence shows that [[being-anthyndathra|Anthinda Thraskaruk]], a captain he respects, is entangled in it through partnerships she did not know were connected to slavery. He can prosecute both or bury the evidence against her while he moves against Svaltharuk alone.

The Harbor-reeve's Confession
: Dying, Hvalgthann tells Gnirthann that he has known of Svaltharuk's cargo for years and let it run, because the tolls of Svaltharuk's lawful trade paid for the harbor's chain, quays and watch. He asks Gnirthann to keep the harbor solvent after his death, and the only purse that can do it is the one Gnirthann has spent a year trying to open.
:::
