---
shortcode: selatchathu
name: {full: The Selat of Chathu}
type: affiliation
subType: polity
description: "The sea-margin; salt-pans, natron flats, and the curing of the lesser villages' catch—one of the delta selatu of Au'Khelathu."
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
  seat: chathu
  settlements:
    - settlement: Yath-Qezun
      polity: affiliation-selatchathu
      location: place-chathuselat
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-wethur
      population: {actual: 620}
      market: local
      notes: "Salt Mound. A village of salt-rakers on the shore pans, on the estates of the chief temple of Weth'ur that hold much of the shore, with its white heaps drying beside the brine beds."
    - settlement: Zel-Qalgen
      polity: affiliation-selatchathu
      location: place-chathuselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 450}
      market: local
      notes: "Shore Place. One of the lesser coast villages, whose boats bring their catch to Zma-Chathu to be salted."
    - settlement: Zel-Theqet
      polity: affiliation-selatchathu
      location: place-chathuselat
      type: village
      fortification: none
      stronghold: null
      population: {actual: 840}
      market: local
      notes: "Wheat Place. A grain village of the inland fields, beside the carters' road on which the natron goes upriver and the grain comes back."
  population: {actual: 550000}
  territorial_population: {actual: 550000}
  economy: [affiliation-garhalzi, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [deltaselatu]
  relations: {khelathpnthn: aligned, wethur: aligned}
  packFolder: regkhpol
sohl: {system: {commonSkills: [khelathlng]}}
---

## Overview {#overview}

[[place-chathu|Chathu]] is the delta's sea-margin, and the salt in it is the reason every embalmer in the empire knows the name. The selat is one of the delta selatu of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], a country of salt-pans, natron flats and the curing of the lesser villages' catch. [[being-thafushathue|Thafu Shathu'Egu]] holds it as hereditary [[affiliation-empireakhlth#titles-and-forms-of-address|Halzi'a]] (governor), commanding its levies, collecting its taxes and dispensing its justice, and answers to the [[lore-garauu|Gar-Au]] at a distance that varies with the strength of the throne. The patron is [[lore-wethurdty|Weth'ur]], and the selat's religious life runs through his temples and their estates. The land it holds is [[place-chathuselat|Chathu Selat]].

"Salt is the easiest thing in the empire to weigh and the hardest to weigh honestly," says the Halzi'a's steward of revenue, tapping a ledger. "Every pan swears its heap is lighter than my scales say, and every pan is wrong in the same direction."

## Character

The seat is Chathu, where the Halzi'a keeps court and the selat's chief temple of [[affiliation-wethur|Weth'ur]] stands. Weth'ur is the god held to guide souls through the underworld and keep the tombs, and a selat whose natron dries the dead has a natural claim on him.

The selat's coast is where the sea-raiders landed in 1960 ST (151 BF) and burned the port of [[place-zelamqelu|Zel-Amqelu]], which the selat never rebuilt ([[lore-searaiders|the Sea-Raiders' Throne]]).

## Current Situation {#present}

The salt-pans and natron flats of Chathu profit from a low river, since less fresh water runs into the margin and the brine concentrates. The Halzi'a sells salt and natron upriver at a better price than he has had, and sells them for grain, which he stores in the temple vaults of Weth'ur. The embalmers of the upper river need the natron more as the dead multiply, and the lesser villages' catch is cured in the extra salt and carried up the delta channels. The selat's tribute is in salt, and the accounts enter part of the pans' yield as damp spoilage. The Halzi'a is one of the few delta Halzi'a with grain in his own vaults.

:::secret
The spoilage is invented. The Halzi'a sends less salt than the pans yield and enters the difference as damp spoilage, because nobody in the capital can prove a salt-pan's yield from the capital.

**The pan ledgers.** Compare the yield at the pans with [[being-thafushathue|Thafu Shathu'Egu]]'s tribute accounts to establish how much salt is entered as spoilage.
:::

## Commerce and Currency {#commerce}

Chathu uses the [[lore-aukhlthcrncy|Au'Khelathu Currency]]. The local chapter of [[affiliation-garhalzi|Gar-Hálzi]] attached to the chief temple attests the weight-pieces and holds the granary accounts, and in a selat that sells salt and natron by weight, the chapter's scales settle most disputes. See [[lore-aukhlthcrncy|Au'Khelathu Currency]] for the full system.

## History {#history}

The sea-raiders' landing is told in [[place-chathu#history|Chathu's history]] ([[lore-searaiders|The Sea-Raiders' Throne]]).

## Hooks {#hooks}

- **Salt for grain.** Find an upriver route for [[being-thafushathue|Thafu Shathu'Egu]]'s salt and natron, and negotiate an exchange for grain.

## See Also {#see-also}

[[affiliation-deltaselatu|The Delta Selatu]]
: Parent selat-class

[[affiliation-empireakhlth|Empire of Au'Khelathu]]
: Imperial overview

[[place-chathu|Chathu]]
: Selat capital

[[affiliation-wethur|Faith of Weth'ur]]
: Patron cult

[[affiliation-garhalzi|Gar-Hálzi]]
: Temple-treasuries

[[place-chathuselat|Chathu Selat]]
: The land the selat holds
