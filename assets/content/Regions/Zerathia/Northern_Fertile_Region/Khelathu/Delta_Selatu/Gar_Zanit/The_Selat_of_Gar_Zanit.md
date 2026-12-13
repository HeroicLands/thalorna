---
shortcode: selatgarzant
name: {full: The Selat of Gar-Zanit}
type: affiliation
subType: polity
description: "Flax fields and the linen-weaving towns whose cloth clothes the empire—one of the delta selatu of Au'Khelathu."
data:
  banner: khelathubnr
  templatePriority: null
  governance:
    model: monarchy
    summary: >-
      A selat of the delta selatu governed by a hereditary Halzi'a, who commands its levies, collects its taxes and dispenses its justice under the Gar-Au's distant authority.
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
  seat: garzanit
  settlements:
    - settlement: Lut-Githar
      polity: affiliation-selatgarzant
      location: place-garzanitselt
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-psaqaru
      population: {actual: 2600}
      market: local
      notes: "Estate of the Loom. A weaving estate-town on the estates of the chief temple of Saq'aru, whose looms turn the selat's flax into linen bolts sold up and down the river."
    - settlement: Yath-Shenin
      polity: affiliation-selatgarzant
      location: place-garzanitselt
      type: town
      fortification: minimal
      stronghold: null
      population: {actual: 1700}
      market: local
      notes: "Mound of Thread. A linen town on a mound above the flax fields, where the beaten fiber is spun into thread for the looms of Gar-Zanit."
    - settlement: Zel-Qalthur
      polity: affiliation-selatgarzant
      location: place-garzanitselt
      type: village
      fortification: none
      stronghold: null
      population: {actual: 780}
      market: local
      notes: "Canal Place. A flax village beside a canal, whose growers pull the plants by hand and ret the stems in the channel water."
  population: {actual: 450000}
  territorial_population: {actual: 450000}
  economy: [affiliation-garhalzi, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [deltaselatu]
  relations: {khelathpnthn: aligned, psaqaru: aligned}
  packFolder: regkhpol
sohl: {system: {commonSkills: [khelathlng]}}
---

## Overview {#overview}

Look at the hem of your own tunic: if it is linen and it came from the delta, it probably began in [[place-garzanit|Gar-Zanit]]. The selat is one of the delta selatu of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], a country of flax fields and linen-weaving towns whose cloth clothes the empire. A hereditary [[affiliation-empireakhlth#titles-and-forms-of-address|Halzi'a]] (governor) holds it, commanding its levies, collecting its taxes and dispensing its justice, and answers to the [[lore-garauu|Gar-Au]] at a distance that varies with the strength of the throne. The patron is [[lore-psaqarudty|Saq'aru]], and the selat's religious life runs through his temples and their estates. The land it holds is [[place-garzanitselt|Gar-Zanit Selat]].

"A flax field is a promise made in the flood season," says a Canal-Warden, kicking a sluice-gate that has just been shut. "Too much water and the stems rot. Too little and the fibers are short and the weavers curse my name. I keep the number of days between the two."

## Character

The seat is Gar-Zanit, where the Halzi'a [[being-zarapisletre|Zarapis Let'Rethetu]] keeps court and the selat's chief temple of [[affiliation-psaqaru|Saq'aru]] stands. Saq'aru is the god of creation and craftsmanship, and a selat of weavers keeps his name for the work of the hands.

## Current Situation {#present}

The flax fields of Gar-Zanit depend on wet ground, and two low floods leave the retting pits and the flax beds short of water. The cloth that clothes the empire is thinner this year, the weavers of the linen towns work for fewer wages, and the Halzi'a's tax in cloth comes in lighter than the rolls expect. He pays the throne in the cloth he has and enters the missing bolts as a failed crop. The temple of Saq'aru at the seat holds the weavers' guild-stores, and in a year of idle looms those stores feed the weavers' families. The funerary trades upriver are buying linen for their wrappings, and the Halzi'a sells to them first, since they pay in silver and the throne pays in promises.

## Commerce and Currency {#commerce}

Gar-Zanit uses the [[lore-aukhlthcrncy|Au'Khelathu Currency]]. The local chapter of [[affiliation-garhalzi|Gar-Hálzi]] attached to the chief temple attests the weight-pieces and holds the granary accounts, which means a weaver's bolt of linen and a farmer's sack of grain are measured against the same attested standard. See [[lore-aukhlthcrncy|Au'Khelathu Currency]] for the full system.

## History {#history}

**The Selat of Gar-Zanit** is one of [[affiliation-deltaselatu|the Delta Selatu]] of the [[affiliation-empireakhlth|Empire of Au'Khelathu]]. Its seat, [[place-garzanit|Gar-Zanit]], records the same membership ([[place-garzanit#history|Gar-Zanit's history]]). The delta's recorded events are told in the histories of [[affiliation-selatchathu#history|Chathu]] and [[affiliation-selatkhelaga#history|Khelaga]].

## Hooks {#hooks}

- **Water for flax.** [[being-zarapisletre|Zarapis Let'Rethetu]] wants the retting pits wet and the looms working; a party can help the linen towns find water for the pits.

## See Also {#see-also}

[[affiliation-deltaselatu|The Delta Selatu]]
: Parent selat-class

[[affiliation-empireakhlth|Empire of Au'Khelathu]]
: Imperial overview

[[place-garzanit|Gar-Zanit]]
: Selat capital

[[affiliation-psaqaru|Faith of Saq'aru]]
: Patron cult

[[affiliation-garhalzi|Gar-Hálzi]]
: Temple-treasuries

[[place-garzanitselt|Gar-Zanit Selat]]
: The land the selat holds
