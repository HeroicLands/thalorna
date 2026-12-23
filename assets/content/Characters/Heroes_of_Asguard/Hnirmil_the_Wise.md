---
shortcode: hnirvmylwise
name: {full: Hnirmil the Wise, given: Hnirmil, en: [the Wise]}
type: being
subType: character
description: "A seer and runemaster of Odvar who stops a war between two jarls with a single rune."
tags: [paragon, heroes-of-asguard, mages]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [scholar, mage]
  occupation: Seer and Runemaster
  lore: []
  culture: nordheimnclt
  homes: [nrdlndsrgn]
  affiliations: {}
  gender: male
  species: humanflk
  born: unknown
  died: unknown
  height: 6' 1"
  weight: 215 lbs
  frame: heavy
  appearance:
    eye_color: green
    hair_color: grey
    skin_color: light
    complexion: [freckled]
    hair_style: knotted
    nose: aquiline
    brow: heavy
    mouth: thin
    extra_features: []
  packFolder: ankarisnordlands
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 8}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 9}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 18}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 13}}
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

Hnirmil stands 6'1" with a heavy, slightly stooped frame, weighing around 215 pounds. His light skin is lined with age, and his steel gray hair is pulled back in a warrior's knot. His green eyes are sharp and penetrating, set deep beneath a furrowed brow. His features are long and angular, with a prominent aquiline nose, a thin-lipped mouth, and heavy brows that arch like a hawk's wings. Deep creases frame his eyes and mouth, carved by decades of squinting at ancient texts and furrowing his brow in thought. A pair of ravens are often seen nearby, perching on his shoulders or circling overhead. Hnirmil dresses in layered woolen robes of muted grays and deep blues, with a heavy fur-lined cloak against the northern cold. A leather satchel at his hip is stuffed with rune-carved bones, bark scrolls, and fragments of ancient texts. His gnarled hands are stained with ink and the residue of ritual pigments.

# Dossier {#dossier}

Hnirmil was born under a sky darkened by ravens, taken as a sign that [[lore-odvardty|Odvar]] himself was watching over his birth. As a child, he displayed an insatiable curiosity, often wandering far from his village to explore ancient ruins and forgotten forests. He claimed to hear the whispers of [[lore-hugvin|Hugvin]] and [[lore-munvin|Munvin]] in the wind, guiding him to hidden knowledge and lost lore. By the time he reached adulthood, Hnirmil had become a seer and runemaster whose counsel kings and warriors alike sought.

The most famous saga of Hnirmil the Wise tells of the time he was called upon to save his people from an impending war. Two powerful jarls were on the brink of battle, their armies ready to clash, when Hnirmil, guided by Odvar's ravens, discovered an ancient rune that foretold the doom of both kingdoms if they went to war. With this knowledge, Hnirmil ventured into the heart of the enemy camp alone, using his mastery of runes to weave illusions and speak directly to the jarl's fears and ambitions. He revealed the prophecy, convincing both leaders to lay down their arms and unite against a common enemy—a monstrous jotunn that threatened their lands. Hnirmil averted the war and forged an alliance that saved countless lives, and it earned him the favor of Odvar forever.

## Where the Songs Leave It {#now}

Each hall's skalds keep a rune-staff they call his and pass it from the oldest skald of the hall to the next on the winter nights. No two halls agree on the rune carved on it, and each insists that the other's staff is the copy.

## Psyche

### Personality

Hnirmil is contemplative and measured, speaking only when his words carry weight. He possesses a dry wit that surfaces unexpectedly, and his long silences can unsettle those who mistake stillness for inattention. He is deeply patient, willing to sit with a problem for days before acting. Though he projects calm authority, he struggles with the burden of foresight—knowing what may come yet being unable to prevent all suffering. He treats knowledge as sacred and keeps secrets close, convinced that truth revealed too early can be as destructive as any blade.

### Motivation

Hnirmil seeks to preserve the accumulated wisdom of the northern peoples and to avert catastrophes before they unfold. He fears that the old lore is dying as younger generations turn from the runes, and he quietly searches for an apprentice worthy of inheriting his knowledge. Above all he longs to know the will of Odvar: whether the god truly speaks to him, or whether his visions are only an old man's hopes.

### Strengths

Hnirmil is a master of the runes: he can read omens in bird flight, weather, and the casting of carved bones. His diplomatic skill has ended conflicts that seemed intractable, and his name alone admits him to halls that would turn a warrior away. He possesses a near-eidetic memory for sagas, genealogies, and treaties, and a jarl wise enough to listen to him has all of it at call.

## Social

## Companions

### Patrons

**Jarl [[being-hvurnvir|Hvurnvir]] of [[place-snarvfjord|Snarvfjord]]**—A cautious ruler who relies on Hnirmil's counsel before making any major decision. Hvurnvir provides Hnirmil with shelter, resources, and access to his court in exchange for guidance on matters of war and diplomacy.

[The Raven Circle]{.name data-type="affiliation"}—A secretive fellowship of runemasters and seers scattered across the northern realms who share forbidden knowledge through coded messages carved into waymarker stones.

### Enemies

[Gnildurmil Iron-Eye]{.name data-type="being/npc"}—A rival seer who claims Hnirmil is a fraud and that his prophecies are fabrications designed to manipulate jarls. Gnildurmil has placed bounties on Hnirmil's head among mercenary bands.

[[affiliation-sekran|The Arcane Inquisition]] (the Sekran)—The [[affiliation-ordoarcanis|Thordimalon]] (the Arcane Order) enforcement arm takes an interest in Hnirmil's runic practices, viewing his unsanctioned magic as a potential threat to their monopoly on arcane knowledge.

## Plot Hooks

These hooks are episodes of the songs, for a tale told at the table or a game set in [The Age of Halls]{.name data-type="lore/calendar"}. In the present, the seat beside the jarl's at [[place-snarvfjord|Snarvfjord]] is held by the counselor [[being-nlthrvfrstwrd|Nalthorv Firstword]].

The Shattered Rune
: Hnirmil has discovered fragments of an ancient rune that, when assembled, could reveal the location of Odvar's lost eye. Rival factions—including Gnildurmil Iron-Eye and agents of the Thordimalon—are also hunting the fragments. The party must help Hnirmil recover the pieces before his rivals do.

The Silent Ravens
: [[lore-hugvin|Hugvin]] and [[lore-munvin|Munvin]] have gone silent. Hnirmil can no longer hear their whispers and fears something terrible has happened in the spirit realm. He needs companions to journey to the [World Tree]{.name data-type="place/feature"}'s roots and investigate what has disrupted the ravens' flight.

The Accused Son
: Jarl Hvurnvir's son has been accused of murder, and the evidence is damning. Hvurnvir begs Hnirmil to use his sight to uncover the truth, but what Hnirmil sees in the runes implicates someone far more dangerous than anyone suspected.

The Apprentice's Betrayal
: A former student of Hnirmil has begun using corrupted runes to enslave the minds of villagers. Hnirmil must confront his own failure as a teacher while stopping the apprentice before the corruption spreads.
