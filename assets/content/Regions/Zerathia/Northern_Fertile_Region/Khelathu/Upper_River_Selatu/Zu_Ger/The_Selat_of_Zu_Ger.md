---
shortcode: selatzuger
name: {full: The Selat of Zu-Ger, demonym: Khelathi}
type: affiliation
subType: polity
description: "“The Great Land”—an ancient royal selat and old burial-ground of the first dynasties—one of the upper-river selatu of Au'Khelathu."
data:
  lang: khel
  banner: khelathubnr
  templatePriority: null
  governance:
    model: monarchy
    summary: >-
      A selat of the upper-river selatu governed by a hereditary Halzi'a, who commands its levies, collects its taxes and dispenses its justice under the Gar-Au's distant authority.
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
  seat: chegu
  population: {actual: 520000}
  territorial_population: {actual: 520000}
  settlements:
    - settlement: Lut-Qalmar
      polity: affiliation-selatzuger
      location: place-zugernome
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-hezmuiri
      population: {actual: 730}
      market: local
      notes: "Estate of the Bowl. A temple estate of Hezmu'iri below the old burial-ground, rendering its harvest to the temple at Chegu."
    - settlement: Zu-Qalzeqat
      polity: affiliation-selatzuger
      location: place-zugernome
      type: village
      fortification: none
      stronghold: null
      population: {actual: 560}
      market: local
      notes: "Land of the Maintenance Dues. A village that carries the throne's offerings of grain and oil up to the tombs of the first kings."
  economy: [affiliation-garhalzi, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [upperrivrslt]
  relations: {khelathpnthn: aligned, hezmuiri: aligned}
  packFolder: regkhpol
sohl: {system: {commonSkills: [khelathlng]}}
---

## Overview {#overview}

"The first dynasties buried their kings in that ground," a Lem'Nelgir of [[affiliation-hezmuiri|Hezmu'iri]] tells a pilgrim at [[place-chegu|Chegu]], nodding at the fields beyond the temple wall. "That is why the selat is called the Great Land. Hezmu'iri keeps the passage, and in [[place-zugernome|Zu-Ger]] he keeps the oldest of the dead."

The Selat of Zu-Ger is one of the eighteen provinces of [[affiliation-upperrivrslt|the Upper River Selatu]] of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], and about 520,000 people live on its land, Zu-Ger. It is "the Great Land," an ancient royal selat and the old burial-ground of the first dynasties. The patron is [[lore-hezmuiridty|Hezmu'iri]], the Keeper of Transitions, and the cult's chief temple and estates anchor the selat's religious life.

## Character

The [[affiliation-empireakhlth#titles-and-forms-of-address|Halzi'a]] of Zu-Ger governs an ancient royal selat that holds the oldest dead of the empire in its ground. His seat is Chegu, where he keeps his court and the chief temple of Hezmu'iri stands.

## Current Situation {#present}

Zu-Ger is the Great Land, the ancient royal selat whose ground holds the oldest dead of the empire, and the offerings the throne sends to its tombs are part of the Gar-Au's duty to the first dynasties. This year the offerings are late. The temple of Hezmu'iri at Chegu keeps the tombs and reckons each omission; the Halzi'a, who governs the living around the dead, sends to the capital a respectful note about the unfinished rites. The throne's inability to feed the first kings is not a political matter that anyone can raise. The Halzi'a reads it as the clearest sign that the throne's claim of divinity is in trouble. He sends the tribute the selat owes and holds back nothing. The dead of Zu-Ger do not ask.

## Commerce and Currency {#commerce}

Zu-Ger uses the [[lore-aukhlthcrncy|Au'Khelathu Currency]], and the [[affiliation-garhalzi|Gar-Hálzi]] chapter at the chief temple attests the weight-pieces and holds the granary accounts. See [[lore-aukhlthcrncy|Au'Khelathu Currency]] for the full system.

## History {#history}

The first eleven Gar-Auu kept their court in the Great Land of [[place-zugernome|Zu-Ger]] and lie in [[place-firsttablets|the Ground of the First Tablets]] ([[lore-akhfirsttab|The First Tablets]]). The court crossed to the mound at Galezkara in 1006 ST (1105 BF), and the kings of the Great Land stayed where they lay ([[lore-crossmound|The Crossing to the Mound]]).

## See Also {#see-also}

[[affiliation-upperrivrslt|The Upper River Selatu]]
: Parent selat-class

[[affiliation-empireakhlth|Empire of Au'Khelathu]]
: Imperial overview

[[place-chegu|Chegu]]
: Selat capital

[[affiliation-hezmuiri|Faith of Hezmu'iri]]
: Patron cult

[[affiliation-garhalzi|Gar-Hálzi]]
: Temple-treasuries

[[place-zugernome|Zu-Ger]]
: The land the selat holds

[[place-firsttablets|The Ground of the First Tablets]]
: The burial-ground of the first two houses
