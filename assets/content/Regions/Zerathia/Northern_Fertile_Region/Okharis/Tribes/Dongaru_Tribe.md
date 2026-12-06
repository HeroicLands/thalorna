---
shortcode: dongarutrb
name: {full: Dóngaru Tribe}
type: affiliation
subType: polity
description: A forest tribe of the Okharis that fells timber and burns charcoal.
tags: []
data:
  templatePriority: null
  demonym: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      A chieftain by descent and consent, with the lineage elders, over a timber and charcoal tribe; the Master of the Stacks apportions the felling and the burning, and the tribe's dues are charcoal for the temple smithies. The tribe owes fealty to Okharis, and its chieftain and elders attend the moots in the temple-cities; every member holds standing in Okharis as well, most as Villager/Townsman and the elders and chieftain as Honored One.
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
      Master of the Stacks:
        description: >-
          Apportions the felling among the households and sets the burning of the earth-covered charcoal stacks, and answers to the temple-cities for the charcoal the tribe owes their smithies. Held by a Householder.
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
  seat: dongaruvlg
  population: {actual: 150000}
  territorial_population: {actual: 150000}
  settlements:
    - settlement: Ombe Nkarking
      polity: affiliation-dongarutrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 250}
      market: local
      notes: "Forest of the Coal. A charcoal-burners' village on the forest margin, whose earth-covered stacks smolder in the clearings and whose charcoal goes to the temple smithies by way of Mbuloro."
    - settlement: Ombe Thangoring
      polity: affiliation-dongarutrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 180}
      market: local
      notes: "Forest of Wood. A timber village on the southern forest edge, where the households fell the hardwoods for the building work of the temple-cities."
  economy: [lore-bartercnmy, lore-aukhlthcrncy]
  lore: [humanflk]
  parents: [okharis]
  relations: {}
  packFolder: tribes
  english: {demonym: "Dongaru", reading: "DONG-gah-roo", plural: "Dongaru"}
sohl: {system: {commonSkills: [okharclng]}}
---

## The Dóngaru

The Dóngaru Tribe owes fealty to [[affiliation-okharis|Okharis]]. Their seat is
[[place-dongaruvlg|Dóngaru Village]], one of the settled villages of
[[place-okharisrgn|Okharis]].

They fell the forest's hardwoods and burn charcoal in earth-covered stacks, supplying the smithies and the building work of the temple-cities.

The chieftain holds by descent and consent and governs with the lineage elders, and the Master of the Stacks shares out the felling and the burning among the households and answers for the charcoal the tribe owes the temple smithies. The chieftain and elders speak for the tribe at the moots in the temple-cities, and every Dóngaru holds standing in Okharis as well as in the tribe.

## History {#history}

Dóngaru charcoal goes from the forest margin through the market town of [[place-mbuloro|Mbuloro]] to [[place-vuthraka|Vuthraka]], and the fire-pots that carry the new ember home at the Rekindling are packed with it ([[lore-emberroad|The Ember on the Road]]).
