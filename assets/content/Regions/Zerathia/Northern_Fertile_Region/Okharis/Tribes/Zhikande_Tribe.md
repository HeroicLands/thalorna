---
shortcode: zhikandetrb
name: {full: Zhíkande Tribe}
type: affiliation
subType: polity
description: A river tribe of the Okharis that grows flax and weaves linen.
tags: []
data:
  templatePriority: null
  demonym: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      A chieftain by descent and consent, with the lineage elders, over a flax and linen tribe of the river fields; the Keeper of the Looms judges the cloth, and fine linen is the tribe's trade with the temple-cities. The tribe owes fealty to Okharis, and its chieftain and elders attend the moots in the temple-cities; every member holds standing in Okharis as well, most as Villager/Townsman and the elders and chieftain as Honored One.
    ranks:
      - level: 0
        title: Kinless
        description: >-
          Cast out by their own kin and claimed by none; owed no hospitality, no water and no vengeance.
      - level: 1
        title: Bondservant
        description: >-
          Held in service or debt to a household, and answerable through its head rather than in their own name.
      - level: 2
        title: Kinsman
        description: >-
          Of a household's blood, entitled to its protection, its feud and its share.
      - level: 3
        title: Householder
        description: >-
          Head of a tent or hall, holding its herds and its people and speaking for them at the moot.
      - level: 4
        title: Elder
        description: >-
          Senior of a lineage, whose memory of custom and precedent settles what the young dispute.
    offices:
      Chieftain:
        description: >-
          Head of the tribe, holding by descent and consent together and losing it when either fails. Held by a Householder or an Elder.
        heldBy: 3
      Keeper of the Looms:
        description: >-
          Allots the retting shallows and judges the households' linen before it goes to the temple-cities, where the tribe's name on a bolt is worth a better price. Held by a Householder.
        heldBy: 3
      Delegate:
        description: >-
          The chieftain or an elder sent to the moots in the temple-cities, where matters affecting the tribes are decided. Held by an Elder.
        heldBy: 4
      Keeper of the Feud:
        description: >-
          Recorder of blood owed and blood paid between kindreds, without whom a settlement cannot be reckoned. Held by a Householder or an Elder.
        heldBy: 3
      Envoy:
        description: >-
          Sent to treat with the other tribes and with settled powers, and protected by custom while he carries the word. Held by a Householder or an Elder.
        heldBy: 3
  seat: zhikandevlg
  population: {actual: 300000}
  territorial_population: {actual: 300000}
  settlements:
    - settlement: Ngoru Ngemboring
      polity: affiliation-zhikandetrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 350}
      market: local
      notes: "River of Thread. A flax village on the river-watered fields, retting its flax in the shallows."
    - settlement: Ombelu Ngembeling
      polity: affiliation-zhikandetrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "House of Cloth. A weaving village whose looms are rarely idle once the harvest is in, and whose linen the Keeper of the Looms judges before it goes to Chivel."
  economy: [lore-bartercnmy, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [okharis]
  relations: {}
  packFolder: tribes
  english: {demonym: "Zhikande", reading: "ZHEE-kahn-day", plural: "Zhikande"}
sohl: {system: {commonSkills: [okharclng]}}
---

## The Zhíkande

The Zhíkande Tribe owes fealty to [[affiliation-okharis|Okharis]]. Their seat is
[[place-zhikandevlg|Zhíkande Village]], one of the settled villages of
[[place-okharisrgn|Okharis]].

They grow flax in the river-watered fields, ret it in the shallows and weave it into linen prized for its fineness in the temple-cities.

The chieftain holds by descent and consent, with the lineage elders, and the Keeper of the Looms allots the retting shallows and judges each household's linen before it leaves for the temple-cities, where a bolt that carries the Zhíkande name fetches a better price. The chieftain and elders attend the moots in the temple-cities, and every Zhíkande belongs to Okharis as well as to the tribe.

## History {#history}

Zhíkande linen woven at [[place-chivel|Chivel]] goes to [[place-zarhanis|Zarhanis]]. The Tálumeng telling of the Gar-Au's embassy reaches for the tribe's weaving as its standard of fine cloth: the envoy's white linen is finer than anything the Zhíkande weave ([[lore-guestprice|The Guest-Price]]).
