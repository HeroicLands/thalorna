---
shortcode: alethraornet
name: {full: Alethra Ornetis}
type: being
subType: npc
description: "A field priestess of Lizelas at Nebralis who blesses nets, attends births and mediates disputes for the fishing families, and whose hair grayed young."
tags: [clergy]
data:
  icon: icon-delapouiteperson
  templatePriority: null
  archetypes: [cleric]
  occupation: Priest
  lore: []
  culture: tarvenanclt
  homes: [nebralis]
  affiliations: {cnclnbrls: {rank: 2}, lizelas: {rank: 3}}
  gender: female
  species: humanflk
  born: "610.100"
  height: 5' 8"
  weight: 150 lbs
  frame: medium
  appearance:
    eye_color: hazel
    hair_color: grey
    skin_color: tanned
    complexion: [ruddy]
    face_shape: angular
    extra_features: [a scar on the right elbow]
  packFolder: aureldiatarvenia
sohl:
  items:
    - {model: sohl-sohl-attribute-str, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-end, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-dex, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-agl, system: {scoreBase: 10}}
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-cml, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 14}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 12}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 13}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 16}}
    - {model: sohl-sohl-attribute-emp, system: {scoreBase: 17}}
    - {model: sohl-sohl-attribute-elo, system: {scoreBase: 11}}
    - {model: sohl-sohl-attribute-mor, system: {scoreBase: 15}}
    - {model: sohl-sohl-attribute-voi, system: {scoreBase: 11}}
    - {model: sohl-sohl-skill-cook, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-embl, system: {masteryLevelBase: 70}}
    - {model: sohl-sohl-skill-folklr, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-law, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-pysn, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-ritual, system: {masteryLevelBase: 36}}
    - {model: skill-semrnscrpt, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-chrm, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-cmd, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-dscr, system: {masteryLevelBase: 48}}
    - {model: sohl-sohl-skill-guil, system: {masteryLevelBase: 51}}
    - {model: sohl-sohl-skill-intr, system: {masteryLevelBase: 45}}
    - {model: sohl-sohl-skill-sing, system: {masteryLevelBase: 39}}
    - {model: sohl-sohl-skill-thtcs, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-agri, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-anmcft, system: {masteryLevelBase: 60}}
    - {model: sohl-sohl-skill-fish, system: {masteryLevelBase: 28}}
    - {model: sohl-sohl-skill-herb, system: {masteryLevelBase: 56}}
    - {model: sohl-sohl-skill-pilt, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-srvl, system: {masteryLevelBase: 12}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 42}}
    - {model: sohl-sohl-skill-clmb, system: {masteryLevelBase: 40}}
    - {model: sohl-sohl-skill-dnce, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-jump, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-ridg, system: {masteryLevelBase: 14}}
    - {model: sohl-sohl-skill-stlth, system: {masteryLevelBase: 33}}
    - {model: sohl-sohl-skill-swim, system: {masteryLevelBase: 24}}
    - {model: sohl-sohl-skill-archery, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-init, system: {masteryLevelBase: 36}}
    - {model: sohl-sohl-skill-melee, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-slng, system: {masteryLevelBase: 13}}
    - {model: sohl-sohl-skill-thro, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-draw, system: {masteryLevelBase: 26}}
    - {model: sohl-sohl-skill-wood, system: {masteryLevelBase: 22}}
    - {model: sohl-sohl-skill-common, system: {masteryLevelBase: 36}}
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

Alethra Ornetis is twenty-nine, and her gray hair makes her look older, though nothing in her bearing is frail. She stands five feet eight inches, lean and muscular from daily work out of doors. Her face is angular and strong-boned, and her large hazel eyes are sharp and kind together, which puts common people at ease. A scar runs along her right elbow, and she rarely says how she got it: an accident, or perhaps something done to her on purpose, that could have ended her ability to work and did not. Her hands are calloused and stained with soil and with herbal preparations that never quite wash out. She wears the plain, sturdy robes of a field priest, usually under a worn linen mantle that has traveled the roads and harbors of the [[place-tarvenirgn|Tarvénia Region]]'s coast.

# Dossier {#dossier}

Alethra was born and raised in the coastal villages around [[place-nebralis|Nebralis]], the daughter of a fishing family that lived on what the season and the sea allowed. Her mother died in childbirth when Alethra was twelve, and her father and his sisters raised her among families who worked the water and the land together. She learned to fish before she learned formal prayer, to read the weather in wind and water, and to put up the year's food against the winter.

At sixteen she suffered the injury that scarred her elbow. She will not say how it happened, and the arm healed whole though marked. Through the months of her recovery an old priestess of [[affiliation-lizelas|Lizelas]], [Ulma]{.name data-type="being/npc"}, came to the village and stayed to nurse her, and Ulma saw in the girl a calling to the earth-work that is Lizelas's main charge in communities like Nebralis: blessing crops, attending births, preparing the dead, and settling disputes by mediation and good judgment, with no authority to compel anyone.

She joined the temple formally at eighteen and has spent the eleven years since as priestess, healer, elder and counselor at once. In Nebralis and the fishing villages around it she blesses the nets before the fishing season, sees mothers through childbirth, performs the rites that send the dead to [[lore-lizelasdty|Lizelas]], mediates when two families fall out over water rights or a boundary, and teaches her people that their work is a sacred part of the goddess's continuing creation.

Her hair began to gray seven years ago, after a run of harsh seasons brought drought, crop failure and hunger. She fasted with her community and kept long ritual petitions that nearly killed her, and she recovered visibly aged by the strain. Her villages are divided over whether the goddess marked her with a curse or a blessing, and she says nothing on the matter.

## Psyche

Alethra is honest and practical, and she has chosen a quieter life than her gifts would allow. She has the feeling for people and the imagination that would carry her to higher office in the priesthood, and she has declined advancement every time, to stay with the families and fishing crews of Nebralis and the country around it.

Her greatest strength is that she gives the whole round of a life the same attention: she tends gardens and animals, attends births and deaths, keeps the harvest feasts and mourns the famines, and brings the same care to each. She holds that sacred work is done in fields, kitchens and fishing boats, where a life is kept or lost, as much as on feast days in the temples. In a world where the formal priesthoods usually keep apart from such work, that is a radical teaching.

She is lonely. The work takes so much of her that she has never courted or kept a household of her own, and her relationships are deep but bounded: she is everyone's trusted adviser and nobody's intimate. The scar on her elbow, and her silence about it, point to an old wound she has not made peace with, and in some seasons she withdraws into herself in a way that troubles those who know her.

She is shrewder and quicker to smell intrigue than her plain manner suggests, and she has learned by experience to tread carefully. She understands more of the coast's politics than she lets anyone see, above all the strain between the old [[lore-tarvenanclt|Tarvenan]] ways and the merchant oligarchies that are reshaping the peninsula's coastal cities. She keeps her temple work useful to several of the town's powers without belonging wholly to any of them.

## Social

Alethra is a Sarnor of the [[affiliation-lizelas|Faith of Lizelas]], an ordained priestess of the goddess's temple at Nebralis, and her weight in Nebralis goes well beyond her rank in the priesthood. She is one of the few people in the town whom both the old fishing families and the increasingly powerful merchant houses that control the harbor respect. The [Freemen's Assembly of Nebralis]{.name data-type="affiliation/governmental"}, the communal assembly in which the free men of the town and its country decide matters of common concern, listens when she speaks. She has never sought office. The town trusts her because her decisions serve it and never serve her.

Her position grows more precarious every year. As Nebralis grows richer and the merchant oligarchy tightens its hold, there is quiet pressure to reform the town's institutions and make them more "orderly" and "accountable," and the temple is no exception. Some merchant leaders view her field work as antiquated, her mediation as slower than a magistrate's court, and her lack of interest in enlarging the temple's power as a failure of leadership. The more conservative priests of Tarvénia view her work among the dispossessed and the common folk as a violation of a priest's dignity.

## Companions

**Patrons:**

- **Alderman [[being-dorandaroort|Dorándaro Orthemandis]]**, leader of the fishing cooperative that represents the common fishermen of Nebralis. He has sat beside Alethra in the communal assembly for six years and trusts her completely.
- **The widow [Hurda]{.name data-type="being/npc"}**, an old woman who was Alethra's informal mentor and still consults with her on spiritual matters that touch the community.

**Enemies:**

- **Merchant-Captain [[being-gulmalenothel|Gulmaleno Thelvaris]]**, whose family is gathering Nebralis's harbor trade into its hands. He sees Alethra's hold on the common people as an obstacle to the changes he is bringing in, and he is quietly working to undermine her authority.
- **Bishop [[being-ornethoilthe|Ornetho Iltheris]]**, a high-ranking member of the formal priesthood who visited Nebralis two years ago and was scandalized by what he took for an informal, unstructured approach to her duties. He has recommended that she be placed under closer oversight and that her temple's funding go to more formally trained clergy.

## Plot Hooks

1. **The bishop's return.** [[being-ornethoilthe|Ornetho Iltheris]] is returning to [[place-nebralis|Nebralis]] with orders to reform the temple's work. Alethra asks a party to carry her answer to the assembly before the bishop arrives.
2. **The water-course.** The lord's steward has bought [[being-alvrkrnthl|Alvarik Árenthar]]'s notes, and his men have been seen at Alvarik's water-course. Both men have asked Alethra to settle the boundary before the harvest, and she asks a party to walk it with her and learn where the stone stood before anyone moved it.
3. **The old sailor.** An old sailor arrives in Nebralis, recognizes Alethra and hints that the scar on her elbow came from violence, not accident. She asks a party to learn what he knows and who sent him.
