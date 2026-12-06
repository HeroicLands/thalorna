---
shortcode: shokumatrb
name: {full: Shókuma Tribe}
type: affiliation
subType: polity
description: A forest and river tribe of the Okharis that gathers wild honey and beeswax and keeps a tradition of spirit communion.
tags: []
data:
  templatePriority: null
  demonym: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      A chieftain by descent and consent, with the lineage elders, over a honey-gathering tribe of the forest rivers; its shamans speak with the zohira, and the tribe's dues are the beeswax the temples burn. The tribe owes fealty to Okharis, and its chieftain and elders attend the moots in the temple-cities; every member holds standing in Okharis as well, most as Villager/Townsman and the elders and chieftain as Honored One.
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
      Shaman:
        description: >-
          Communes with the zohira of the winds, rivers and wildlife on the tribe's behalf, and is asked before a canopy is climbed or a river followed toward the rainforest. Held by a Kinsman or above.
        heldBy: 2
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
  seat: shokumavlg
  population: {actual: 120000}
  territorial_population: {actual: 120000}
  settlements:
    - settlement: Thangelu Lemin
      polity: affiliation-shokumatrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 150}
      market: local
      notes: "The Sweet Tree. A forest village of honey-gatherers who climb the canopy for wild comb and render it into the beeswax the temples burn."
    - settlement: Ngoru Ombing
      polity: affiliation-shokumatrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 120}
      market: local
      notes: "River of the Forest. A village of dugout canoes on a river that winds through the forest toward the rainforest."
  economy: [lore-bartercnmy, lore-kinhalcrdt]
  lore: [humanflk, zohira]
  parents: [okharis]
  relations: {}
  packFolder: tribes
  english: {demonym: "Shokuma", reading: "SHOH-koo-muh", plural: "Shokuma"}
sohl: {system: {commonSkills: [okharclng]}}
---

## The Shókuma

The Shókuma Tribe owes fealty to [[affiliation-okharis|Okharis]]. Their seat is
[[place-shokumavlg|Shókuma Village]], one of the settled villages of
[[place-okharisrgn|Okharis]].

They travel the rivers that wind through the forest toward the rainforests, climb for wild honey in the canopy, and render the comb into the beeswax the temples burn at their rites. Their shamans commune with the [[lore-zohira|zohira]] of the winds, rivers and wildlife.

A chieftain who holds by descent and consent leads the tribe with the lineage elders, and a shaman is asked before a canopy is climbed or a river followed toward the rainforest. The chieftain and elders attend the moots in the temple-cities, and every Shókuma belongs to Okharis as well as to the tribe.

## History {#history}

The Óbamba lineage of the Shókuma tells of a woman put out of the Flame for a downriver god, and of her brother's journey to the Oracle of Bones to ask one question ([[lore-bonesanswer|The Answer from the Bones]]). Honey and wax from the market town of [[place-bokaru|Bokaru]], upriver from the village, go on to [[place-vuthraka|Vuthraka]].
