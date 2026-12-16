---
shortcode: selatwagaru
name: {full: The Selat of Wagaru, demonym: Khelathi}
type: affiliation
subType: polity
description: "The southern gold-road; mines, caravan-stations, and tribute-collection—one of the border selatu of Au'Khelathu."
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
  seat: wagaru
  population: {actual: 260000}
  territorial_population: {actual: 260000}
  settlements:
    - settlement: Lut-Thalmur
      polity: affiliation-selatwagaru
      location: place-wagaruselat
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-psaqaru
      population: {actual: 900}
      market: local
      notes: "Estate of the Palm. A temple estate of Saq'aru beside the gold-road, whose dates and grain are sold to the caravans."
    - settlement: Yath-Qenuwa
      polity: affiliation-selatwagaru
      location: place-wagaruselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 700}
      market: local
      notes: "Mound of Gold. A mining village in the hills off the gold-road, whose ore goes down to be weighed at Wagaru."
    - settlement: Zel-Barqet
      polity: affiliation-selatwagaru
      location: place-wagaruselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "Place of Barley. A farm village on the cultivable ground, raising barley for the road's traffic, whose nearest customer is a caravan."
    - settlement: Zel-Zewaret
      polity: affiliation-selatwagaru
      location: place-wagaruselat
      type: village
      fortification: minimal
      stronghold: fort
      population: {actual: 500}
      market: local
      notes: "Place of the Caravan. A caravan-station on the gold-road, where the garrison counts, taxes and escorts each load and the drivers water their beasts."
  economy: [affiliation-garhalzi, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [borderselatu]
  relations: {khelathpnthn: aligned, psaqaru: aligned}
  packFolder: regkhpol
sohl: {system: {commonSkills: [khelathlng]}}
---

## Overview {#overview}

**The Selat of Wagaru** holds the southern gold-road, with its mines, its caravan-stations and its tribute-collection. Its hereditary [[affiliation-empireakhlth#titles-and-forms-of-address|Halzi'a]] commands the garrison, taxes and escorts the traffic of the road, dispenses the selat's justice, and answers to the [[lore-garauu|Gar-Au]] at a distance that varies with the strength of the throne. His patron is [[lore-psaqarudty|Saq'aru]], god of creation and craft, and the selat's religious life runs through that cult's temples and their estates. The land he holds is [[place-wagaruselat|Wagaru Selat]].

## Character

A caravan-master puts the Halzi'a's work to a driver on his first run north. "On the gold-road three things happen to your load in [[place-wagaru|Wagaru]]: it is counted, it is taxed, and it is escorted. Do not argue with the first, do not hide anything from the second, and be glad of the third." The garrison is both the collector and the guard, and the stations along the road are the places where each takes place. The Halzi'a's seat is Wagaru, where his court sits and the selat's chief temple of [[affiliation-psaqaru|Saq'aru]] stands.

## Current Situation {#present}

The gold-road through Wagaru is counted, taxed and escorted, and in a short-flood year the counting is where the selat's quiet resistance lives. The garrison weighs every load that passes the seat; the Halzi'a's share of the gold and the crown's share are weighed in the same house, and the capital's clerks remark that the figure sent to them is low for the road's traffic, and the Halzi'a answers with the garrison's weights. The temple of Saq'aru keeps the assayers' ledger. The caravans still arrive, escorted, because gold is what the factions at court want most. The Halzi'a keeps the road safe for everyone.

:::secret {title="The assayers' ledger"}
The ledger records the true weights, and the gap between the figure sent to the capital and the metal that remains in Wagaru's strong-room is wider than the road's traffic explains. The Halzi'a keeps the best of the road's cargo for himself until the throne decides who it is, and the priests of Saq'aru know the true figures.
:::

## Commerce and Currency {#commerce}

Wagaru uses the [[lore-aukhlthcrncy|Au'Khelathu currency]], and the gold-road is where the empire's weighed metal moves most. The [[affiliation-garhalzi|Gar-Hálzi]] chapter attached to the chief temple attests the weight-pieces and keeps the granary accounts; its agents follow the garrisons and the caravans. See the currency note for the full system.

## History {#history}

Wagaru stands among the fourteen selatu whose standards the victory stela of [Kuz'Uqa]{.name data-type="being/npc"} at [[place-zelhalzi|Zel-Halzi]] counts as taken up from the field where the Tha'Ulgau broke the army of [[place-galezkara|Galezkara]] ([[lore-stelaquzuqa|The Stela of Kuz'Uqa at Zel-Halzi]]). The seat keeps the account in [[place-wagaru#history|Wagaru's history]].

## See Also {#see-also}

[[affiliation-borderselatu|The Border Selatu]]
: Parent selat-class

[[affiliation-empireakhlth|Empire of Au'Khelathu]]
: Imperial overview

[[place-wagaru|Wagaru]]
: Selat capital

[[affiliation-psaqaru|Faith of Saq'aru]]
: Patron cult

[[affiliation-garhalzi|Gar-Hálzi]]
: Temple-treasuries

[[place-wagaruselat|Wagaru Selat]]
: The land the selat holds
