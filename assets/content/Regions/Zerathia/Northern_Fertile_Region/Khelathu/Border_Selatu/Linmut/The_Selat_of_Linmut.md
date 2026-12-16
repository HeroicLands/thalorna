---
shortcode: selatlinmut
name: {full: The Selat of Linmut, demonym: Khelathi}
type: affiliation
subType: polity
description: "A river-island fortress-selat at the second cataract; gateway and toll-gate—one of the border selatu of Au'Khelathu."
data:
  lang: khel
  banner: khelathubnr
  templatePriority: null
  governance:
    model: monarchy
    summary: >-
      A selat of the border selatu governed by a hereditary Halzi'a, who commands its levies, collects its taxes and dispenses its justice under the Gar-Au's distant authority.
    ranks:
      - level: 0
        title: Outcast
        description: >-
          Driven from the selatu and denied burial, which is the true sentence: without a tomb there is no continuation.
      - level: 1
        title: Bondsman
        description: >-
          Bound to an estate or a temple, owing labor on its fields and its works and holding nothing of his own.
      - level: 2
        title: Zelar
        description: >-
          A commoner, the free rank of no house: farmer, artisan, merchant and scribe alike. A Zelar owes a share of the harvest, labor on the canals and tax on his work, and a talented child may enter the scribal schools, which are the empire's principal path upward.
      - level: 3
        title: Zabu
        description: >-
          A noble, the rank of one born or married into a titled house. Estate-rulers, ladies of the court and the hereditary governors of a selat are all Zabu, and the standing descends with the house.
    offices:
      Halzi'a:
        description: >-
          Halzi'a, governing a selat with armies, taxes and courts of his own. Held by a Zabu.
        heldBy: 3
      Legha'lutu:
        description: >-
          Ruler of an estate—manor, fields and village—answerable to the Halzi'a. Held by a Zabu.
        heldBy: 3
      Zabet'lutu:
        description: >-
          Mistress of an estate, holding the same authority in her own right. Held by a Zabu.
        heldBy: 3
      Zabet:
        description: >-
          Lady of the court, whose standing comes from position rather than from land. Held by a Zabu.
        heldBy: 3
      Zemelu:
        description: >-
          Companion of the Gar-Au: a title of royal favor and access rather than territorial authority. Held by a Zabu.
        heldBy: 3
      Overseer of Scribes:
        description: >-
          Head of a bureau of the administration, commanding the lettered men who actually govern. Held by a Zelar.
        heldBy: 2
      Halzi'a's Steward:
        description: >-
          Administrator of the selat's revenue, its granaries and its corvée. Held by a Zabu.
        heldBy: 3
      Canal-Warden:
        description: >-
          Keeper of the irrigation works on which the selat's harvest—and its tax—depends. Held by a Zabu.
        heldBy: 3
  seat: linmut
  population: {actual: 200000}
  territorial_population: {actual: 200000}
  settlements:
    - settlement: Lut-Galthar
      polity: affiliation-selatlinmut
      location: place-linmutselat
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-wethur
      population: {actual: 700}
      market: local
      notes: "Estate of the River-Bank. A temple estate of Weth'ur on the river's bank below the island fortress."
    - settlement: Zel-Qaltaru
      polity: affiliation-selatlinmut
      location: place-linmutselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "Place of the Barge. A boatmen's village below the cataract, where the barges tie up to wait for the toll and the boatmen who shoot the rapids."
    - settlement: Zel-Mazqat
      polity: affiliation-selatlinmut
      location: place-linmutselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 500}
      market: local
      notes: "Place of the Threshing Floor. A farm village on the river's banks, whose farmers owe a share of the harvest and labor on the canals."
    - settlement: Yath-Qalnar
      polity: affiliation-selatlinmut
      location: place-linmutselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "Mound of Fish. A fishing village on a mound above the cataract, whose catch goes to the fortress and the landing town."
  economy: [affiliation-garhalzi, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [borderselatu]
  relations: {khelathpnthn: aligned, wethur: aligned}
  packFolder: regkhpol
sohl: {system: {commonSkills: [khelathlng]}}
---

## Overview {#overview}

**The Selat of Linmut** is a river-island fortress at the second cataract, and it is both the gateway to the south and its toll-gate. Its hereditary [[affiliation-empireakhlth#titles-and-forms-of-address|Halzi'a]] commands the fortress and the levies, collects the toll along with the selat's other taxes, dispenses its justice, and answers to the [[lore-garauu|Gar-Au]] at a distance that varies with the strength of the throne. His patron is [[lore-wethurdty|Weth'ur]], Lord of Silent Passage, and the selat's religious life runs through that cult's temples and their estates. The land he holds is [[place-linmutselat|Linmut Selat]].

## Character

"You are all one thing at the second cataract: somebody going through," a toll-clerk tells a boatman new to the crossing. The fortress on its island commands the passage, and the toll is collected under its walls. Weth'ur, held to keep the passage from life to death orderly, is an apt patron for a selat whose whole business is who may pass. The Halzi'a's seat is [[place-linmut|Linmut]], where his court sits and the selat's chief temple of [[affiliation-wethur|Weth'ur]] stands.

## Current Situation {#present}

Linmut sits on a river-island at the second cataract and counts the river's traffic before the capital does: the boatmen who shoot the rapids report the stage to the toll-house before any priest reads the Measure. The Halzi'a has known for two years that the river was short, and the toll he collects on the southern traffic is the revenue he can keep or send. He enters a part of it against the fortress's upkeep. The boats below the cataract carry less silt, the boats above it carry less ivory and gold because the southern road is thin, and the Halzi'a, as the gateway and toll-gate of the south, is the first governor who can say what the whole river's traffic is doing. The capital asks him to say it in writing. He sends the stage and leaves out the sum.

:::secret {title="The toll-house books"}
The part entered against the fortress's upkeep is larger than the upkeep costs. The Halzi'a keeps the difference, and leaves out the sum because the sum would show it.
:::

## Commerce and Currency {#commerce}

Linmut uses the [[lore-aukhlthcrncy|Au'Khelathu currency]]. Tolls on the frontier run on weighed silver and gold, and the [[affiliation-garhalzi|Gar-Hálzi]] chapter attached to the chief temple attests the weight-pieces and keeps the granary accounts. See the currency note for the full system.

## History {#history}

The toll-gate selat's standard is one of the fourteen the victory stela of [Kuz'Uqa]{.name data-type="being/npc"} at [[place-zelhalzi|Zel-Halzi]] counts after the field below [[place-lenennezut|Lenen-Nezut]] ([[lore-stelaquzuqa|The Stela of Kuz'Uqa at Zel-Halzi]]). [[place-linmut#history|Linmut's history]] records it.

## See Also {#see-also}

[[affiliation-borderselatu|The Border Selatu]]
: Parent selat-class

[[affiliation-empireakhlth|Empire of Au'Khelathu]]
: Imperial overview

[[place-linmut|Linmut]]
: Selat capital

[[affiliation-wethur|Faith of Weth'ur]]
: Patron cult

[[affiliation-garhalzi|Gar-Hálzi]]
: Temple-treasuries

[[place-linmutselat|Linmut Selat]]
: The land the selat holds
