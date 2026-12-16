---
shortcode: cnclslmr
name: {full: Council of Selímara, demonym: Selímarian}
type: affiliation
subType: polity
description: "The governing council of the market town of Selímara on the inland roads of Bizaria."
tags: []
data:
  lang: biza
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      The governing council of the market town of Selímara, which governs as a body under a councilor chosen by lot to preside each year.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          A resident struck from the market town's register, with no charter, protection or standing in its courts.
      - level: 1
        title: Resident
        description: >-
          Lives in Selímara under its council.
    offices:
      "Presiding Councilor":
        description: "Held by a Councilor, drawn by lot from among the councilors for a year and not drawn again until every councilor has held it. Presides over the council, keeps the town's toll ledger for the year and answers for it to the League's assessors; has one vote among the councilors."
        heldBy: 1
      Councilor:
        description: "Member of the council, held by a Resident; the councilors govern the market town together under the councilor the lot sets over them for the year."
        heldBy: 1
  seat: selimara
  population: {actual: null}
  territorial_population: {actual: 5000}
  economy: []
  lore: [humanflk]
  parents: [byzarianlg]
  relations: {}
  packFolder: byzaria
sohl: {system: {commonSkills: [byzarnlng]}}
---

The **Council of Selímara** governs the market town of [[place-selimara|Selímara]] on the inland roads of [[place-byzariargn|Bizaria]]. Its councilors govern the town together. Each year the lot sets one of them to preside and to keep the toll ledger, and [[being-guramkartala|Guramkar Talantakit]] is the Presiding Councilor.

## History {#history}

The council sits under the Bizarian League, whose Compact of the Five dates from about 157 BF and which the Eastern War annexed to the empire about 129 AF. The League's ledgers record the town only as tolls collected.
