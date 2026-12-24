---
shortcode: grosdrnrgd
name:
  full: Tvarninda the Seid of Norgaad
  en: [Tvarninda, the Seid of Norgaad]
  nord: {full: tvarninda}
type: being
subType: npc
description: "A seid raised near Gnaldurfjord in Norgaad, a wandering healer and seer who gathers companions to find relics she believes can bind Njorven, the Sea Wraith."
tags: [heroes-and-knaves, hero, clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric, mage]
  occupation: Shaman
  lore: []
  culture: nordheimnclt
  homes: [gnaldurfjord]
  affiliations: {kingdmnrgd: {rank: 4}, frodvin: {rank: 1}}
  gender: female
  species: humanflk
  born: 610.159
  height: 5' 8"
  weight: 140 lbs
  frame: light
  appearance:
    eye_color: blue
    hair_color: blonde
    skin_color: pale
    complexion: []
    hair_style: long
    nose: narrow
    mouth: thin
    extra_features: []
  packFolder: ankarisnordlands
  items:
    - {key: stf, model: weapongear-stf, kind: weapon}
    - {key: rhtunic, model: armorgear-rhtunic, kind: armor}
    - {key: rhmntl, model: armorgear-rhmntl, kind: armor}
    - {key: rhshoe, model: armorgear-rhshoe, kind: armor}
    - {key: tndrbx, model: miscgear-tndrbx, kind: miscgear}
    - {key: torch, model: miscgear-torch, kind: miscgear, system: {quantity: 3}}
    - {key: stdrtns, model: miscgear-stdrtns, kind: miscgear, system: {quantity: 2}}
    - key: bonerunes
      name: Bone runes for divination (carved set)
      kind: miscgear
      system: {weight: 1}
    - key: ritualbellsandcharms
      name: Ritual bells and charms
      kind: miscgear
      system: {weight: 0.3}
    - key: herbalbundleforsmoke
      name: Herbal bundle for smoke-calling
      kind: miscgear
      system: {weight: 0.5}
    - {key: offeringbowl, name: Offering bowl (pewter), kind: miscgear, system: {weight: 1}}
    - key: leatherjournal
      name: Leather journal of visions and omens
      kind: miscgear
      system: {weight: 1}
    - key: crowfeathers
      name: Crow feathers (collected tokens)
      kind: miscgear
      system: {quantity: 7, weight: 1}
    - {key: bgsmcvs, model: containergear-bgsmcvs, kind: container}
    - {key: wtrskin, model: containergear-wtrskin, kind: container}
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 17}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 30}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-smsh, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 44}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-mill, system: {masteryLevelBase: 12}}
    - {model: thalorna-sohl-mysticalability-trnc, system: {masteryLevelBase: 60}}
    - {key: stf, model: thalorna-sohl-weapongear-stf}
    - {key: rhtunic, model: thalorna-sohl-armorgear-rhtunic}
    - {key: rhmntl, model: thalorna-sohl-armorgear-rhmntl}
    - {key: rhshoe, model: thalorna-sohl-armorgear-rhshoe}
    - {key: tndrbx, model: thalorna-sohl-miscgear-tndrbx}
    - {key: torch, model: thalorna-sohl-miscgear-torch, system: {quantity: 3}}
    - {key: stdrtns, model: thalorna-sohl-miscgear-stdrtns, system: {quantity: 2}}
    - key: bonerunes
      name: Bone runes for divination (carved set)
      type: miscgear
      system: {shortcode: bonerunes, weight: 1, value: 100, durability: 3}
    - key: ritualbellsandcharms
      name: Ritual bells and charms
      type: miscgear
      system: {shortcode: ritualbellsandcharms, weight: 0.3, value: 100, durability: 3}
    - key: herbalbundleforsmoke
      name: Herbal bundle for smoke-calling
      type: miscgear
      system: {shortcode: herbalbundleforsmoke, weight: 0.5, value: 100, durability: 3}
    - key: offeringbowl
      name: Offering bowl (pewter)
      type: miscgear
      system: {shortcode: offeringbowl, weight: 1, value: 100, durability: 3}
    - key: leatherjournal
      name: Leather journal of visions and omens
      type: miscgear
      system: {shortcode: leatherjournal, weight: 1, value: 100, durability: 3}
    - key: crowfeathers
      name: Crow feathers (collected tokens)
      type: miscgear
      system: {shortcode: crowfeathers, quantity: 7, weight: 1, value: 100, durability: 3}
    - {key: bgsmcvs, model: thalorna-sohl-containergear-bgsmcvs}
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

![[grosdrnrgd|Tvarninda the Seid of Norgaad]]{float=top-left}

Tvarninda stands at 5’8" with a slender, wiry frame, weighing around 140 pounds. Her pale complexion and long, ashen-blonde hair give her an ethereal presence, often kept loose or in a simple braid. Her blue eyes often rest on empty corners of a room as if she were listening, a habit that matches her connection to the spirit realm. Her features are sharp and angular, with high cheekbones and a narrow nose, framed by thin, pale lips that often speak in a soft but commanding tone. Tvarninda dresses in dark, flowing robes, adorned with runes and charms, reflecting her role as a seid, and she carries a simple wooden staff inscribed with ancient symbols of power.

# Dossier {#dossier}

## Background

### Origin and Early Life

Tvarninda was born into the [Nalthendik clan]{.name data-type="affiliation/lineage"}, a small, isolated lesser free clan of [[place-norgaad|Norgaad]], a land of rugged fjords, deep forests, and frozen seas, home to fierce warriors and hardy seafarers. Growing up in the [[place-gnaldurfjord|Gnaldurfjord]] region, her family was primarily involved in fishing and hunting, eking out a living from the sea and the sparse lowlands that fringed the fjords. From a young age, Tvarninda exhibited signs of being different—she had strange dreams, could sense emotions in others, and felt a deep connection to the spirits of the natural world. Her village feared her, but they also recognized her gifts, for such powers were rare and valuable in [[place-nordheim|Nordheim]].

### The Awakening

As a young woman in Norgaad, Tvarninda’s talents were only just beginning to show. She was an apprentice healer, learning the herbs and chants from her village elder, with no inkling of the spiritual path that awaited her. One winter night, under the rare, brilliant display of the northern lights, Tvarninda felt an overwhelming urge to wander into the nearby forest alone, a compulsion she couldn’t explain.

In the quiet of the snow-covered woods, she heard whispers that seemed to dance with the lights above. These voices weren’t of this world but the spirits of the forest—ancestors and lost souls who had watched over Norgaad for generations. Trembling yet compelled, Tvarninda closed her eyes and listened as they spoke, guiding her to perform her first seid ritual. With the gestures and words that sprang unbidden to her mind, she called upon the spirits to heal a sick child back in the village, whom medicine alone couldn’t save.

By morning, word had spread that the child’s fever had broken, and Tvarninda’s fate as a seid was sealed. That night marked not only her initiation but also her first taste of the sacrifice required by the spirits; Tvarninda returned to the village exhausted, feeling the life force she had offered in exchange for the child’s healing. From that moment, she was bound to the spirits, forever marked by her first ritual under the northern lights.

The people called her a Seid, a wise woman with psychic abilities and a connection to the spirit world, akin to a shaman.

### Early Training

Tvarninda’s talent for Seid magic was recognized by the local village elders and she was sent to train with an older Seid who lived alone in the mountains. Her training was harsh and involved deep spiritual practices, fasting, and long journeys into the wild where she would commune with spirits. During these rites, she developed a unique bond with the [Crow Spirit]{.name data-type="being/creature"}, a creature known for its intelligence, cunning, and its ability to traverse both the physical and spiritual realms. Over time, Tvarninda began to adopt aspects of the crow herself, often staring at people intensely and developing a love for shiny objects, which she would collect obsessively.

Tvarninda became a mendicant, traveling from clan to clan, offering her services as a Seid. She would read the bones, summon spirits for advice, and perform powerful rituals to aid in battle or bring good fortune. The people of Nordheim both revered and feared her. Some saw her as a wise woman, a bridge between the mortal world and the spirits. Others whispered that she was cursed, for her association with the crow—a bird of death—was unsettling.

### The Transformation

Tvarninda’s transformation from a wandering Seid to a woman with a deeper purpose came when she received a powerful vision during a midwinter blet. In the vision, she was shown the unraveling threads of fate in Norgaad—her homeland would face internal strife, foreign invasions, but most of all the rise of an ancient evil from the depths of the sea. [[being-njorven|Njorven]], the Sea Wraith, a mythic creature said to have been overthrown long ago by **[[lore-thrunvalddty|Thrunvald]]**, was, in the vision, slowly awakening, his influence seeping back into the seas of Norgaad and causing unprecedented storms and sea unrest. The vision showed his goal as breaking free and exacting revenge on the mortal world, especially the coastal clans that once worshipped him but have since turned to [[affiliation-thrunvald|Thrunvald]]. The Crow Spirit guided her in the vision, showing her that she must acquire three ancient relics said to have been created by Thrunvald to seal away Njorven—**[[miscgear-sprsigrid|the Spear of Skraldthira]]**, **[[miscgear-crwnwyrm|the Crown of the Wyrm]]**, and **[[miscgear-hornnjordur|the Horn of Hafvald]]**—and use the ancient rite _[[lore-njordurritlbinding|The Ritual of Binding]]_ to either re-imprison the spirit or appease his wrath. Her powers, and those of key companions, will be the key to saving her people.

This singular event shook Tvarninda to her core and set her on a journey beyond the safety of her fjord-bound homeland. No longer content to be a wandering wise woman, Tvarninda knew she had to gather allies and confront the dangers that lay ahead, both physical and spiritual. Her mission now takes her into the heart of Nordheim and beyond, seeking to understand the forces at play and to restore balance before the darkness consumes Norgaad.

### Companions

- [[being-hlrthsldhrngsdtr|Hlirthselda Hringsdottir]]
- [[being-vrthmylfrhr|Vrathmil Firehair]]
- [[being-dagmrskaald|Ralthvir the Skald]]

### Skills and Abilities

Strength
: Tvarninda is more focused on magic and spiritual matters than physical strength.

Endurance
: She can handle long rituals but isn’t physically robust.

Dexterity
: Her hands are steady for ritual and spellcraft but not particularly nimble.

Agility
: Tvarninda moves with care and precision but isn’t especially quick.

Perception
: Her ability to read the spirit world and her surroundings is outstanding.

Comeliness
: Tvarninda’s appearance is plain, but her mystical presence adds a certain allure.

Aura
: Her deep connection to the spirit world gives her a powerful mystical aura.

Will
: Tvarninda is determined and focused on her magical path.

Reasoning
: She uses her intelligence to navigate the complexities of magic.

Creativity
: Tvarninda is inventive in her rituals and spells, drawing on both traditional and new ideas.

Empathy
: She has some understanding of emotions but remains detached due to her focus on the spiritual.

Eloquence
: Tvarninda speaks thoughtfully, though her words often carry weight in mystical contexts.

Morality
: Tvarninda follows the spiritual practices of her people, but she is pragmatic in her approach, balancing her personal ambitions with the need to uphold the traditions of her culture.

Voice
: Tvarninda’s voice is ethereal and otherworldly, with a soft, flowing tone that captivates those who hear it. Her songs and chants carry a mystic quality, soothing and enchanting all who listen.

Spirit Communion
: Tvarninda can communicate with spirits, summoning them for guidance, protection, or to learn hidden truths. She often calls upon the **Crow Spirit** for wisdom, though the spirits of the dead sometimes answer her as well.

Seer of Visions
: Tvarninda has the ability to see glimpses of the future, though these visions are often cryptic and filled with symbolism. She can read omens in the flight of birds, the alignment of stars, or even in the flames of a fire.

Psychic Powers
: Tvarninda possesses the ability to manipulate the minds of others, bending their will or clouding their thoughts. She can cast illusions or influence emotions, using her powers to guide or mislead those around her.

Shamanic Healing
: Tvarninda knows the healing arts, drawing upon the spirits and the natural world to mend wounds and cure sickness. Her healing methods are as mystical as they are practical, involving rituals, herbs, and chants.

## Psyche

### Personality

Tvarninda is quiet and hard to read, often lost in thought or staring into the distance. She is prone to bouts of eerie silence followed by cryptic statements, and her mannerisms reflect her deep connection to the crow totem. She tends to stare at people as if seeing something beyond them, and she sometimes shakes her body or fluffs her cloak as though ruffling feathers. Tvarninda also has an unusual fondness for shiny objects, often collecting small trinkets or tokens. Though she is kind at heart, her detached and strange behavior makes it difficult for others to truly understand her.

Tvarninda is wise beyond her years, with a deep understanding of the spiritual world and the forces that shape destiny. However, she carries the weight of her vision heavily, and she is constantly searching for answers. She fears that she may not be able to stop the coming doom and worries that the Crow Spirit’s warnings may not be enough.

### Strengths

Spirit Communion
: Tvarninda can communicate with spirits, summoning them for guidance, protection, or learning hidden truths.

Seer of Visions
: Tvarninda has the ability to see glimpses of the future, reading omens in the flight of birds or the alignment of stars.

Psychic Powers
: Tvarninda can manipulate the minds of others, casting illusions or influencing emotions.

Shamanic Healing
: Tvarninda uses rituals, herbs, and chants to heal wounds and cure sickness.

## In the Campaign

:::secret
[[scenario-groascmpgn|Tvarninda's Campaign]] uses Tvarninda as a supporting non-player character. She offers healing, testimony and ritual instruction while the party chooses its journeys and bargains. She can invoke the binding if asked, or prepare another willing invoker; her visions do not decide the relic trials or promise the clans' support.

The [[affiliation-grimvar|Grimvar]] permit a visit to [[miscgear-crwnwyrm|the Crown of the Wyrm]] at [[place-braldheim|Braldheim]], but removing it needs a separate bargain. A witnessed loan can reserve the Crown for the binding without endorsing a candidate or settling the wergild; both clans want safeguards against its use as a royal claim. [[scenario-crownhowe|Leave to Carry the Crown]] gives the negotiation.
:::

## Plot Hooks

The Boats That Went West
: Skeldvir Hafthannsen and the younger men of [[place-gnaldurfjord|Gnaldurfjord]] ask the seid they know best for an omen for a fourth western crossing, and the widows of the last one ask her for the opposite. An omen read for either side will send men to a voyage or hold them from one. Tvarninda can read what she sees, read what she is paid to see, or tell both parties that her own vision points to the sea nearer home.

The Crown in the Howe
: Tvarninda's vision says the Crown of the Wyrm is one of the three relics she needs, and the [[affiliation-grimvar|Grimvar]] keep it in a howe at [[place-braldheim|Braldheim]] in Malagna. The [[affiliation-hrafanvar|Hrafanvar]] say that fear and not piety keeps the Grimvar from wearing it. Asking the Grimvar means taking sides in the quarrel over the next king. Asking the Hrafanvar means a promise she cannot keep to either clan.

The Phantom Fleet
: Reports reach Tvarninda of longships with no crews raiding the coastal villages of [[place-norgaad|Norgaad]]. Her divination names the sea's old host. The clans of the coast want a seid to turn them away, and each wants the seid to start at its own shore. She can protect one village and leave the others, or follow the fleet to its source.

The Rival Seid
: A rival seid tells the clans that Tvarninda's visions are false and sends a malicious spirit to haunt her. The clans will follow whoever wins the contest of magic and will that settles the question. Tvarninda can fight and risk her bond with the Crow Spirit, or decline and watch her name fall.

:::secret {title="What the Game Master knows"}
During a midwinter ritual Tvarninda hears her ancestors warn her of an ancient betrayal tied to her bloodline in the Nalthendik clan. The truth is hidden in her family's history. It may be linked to the Crow Spirit's guidance, and Tvarninda must decide whether to trust a spirit whose counsel might be part of the betrayal.
:::
