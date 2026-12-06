---
shortcode: magaratrb
name: {full: Magara Tribe}
type: affiliation
subType: polity
description: A warlike horse-breeding tribe of the Okharis plains, keepers of the Spirit Blades.
tags: []
data:
  templatePriority: null
  demonym: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      A chieftain by descent and consent, with the lineage elders, over the most warlike of the village tribes; a War-Leader takes the riders out, and the families who keep the Spirit Blades carry weight at every council. The tribe owes fealty to Okharis, and its chieftain and elders attend the moots in the temple-cities; every member holds standing in Okharis as well, most as Villager/Townsman and the elders and chieftain as Honored One.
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
      War-Leader:
        description: >-
          Chosen by the chieftain and elders to lead the tribe's horsemen on a raid or in the King's host, and holding command only until the riders come home. Held by a Kinsman or above.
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
  seat: magaravlg
  population: {actual: 220000}
  territorial_population: {actual: 220000}
  settlements:
    - settlement: Khuthin Vuthring
      polity: affiliation-magaratrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "Plain of Battle. A horse-breeding village on the open grassland, whose riders go out under the War-Leader."
    - settlement: Thokili Ngorening
      polity: affiliation-magaratrb
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 200}
      market: local
      notes: "Hill of the Wind. A village whose paddocks run out onto the grassland, where the young horses are broken before they go to the fair at Zendari."
  economy: [lore-bartercnmy, lore-kinhalcrdt]
  lore: [humanflk, shengelspr]
  parents: [okharis]
  relations: {}
  packFolder: tribes
  english: {demonym: "Magara", reading: "muh-GAR-uh", plural: "Magara"}
sohl: {system: {commonSkills: [okharclng]}}
---

## The Magara

The Magara Tribe owes fealty to [[affiliation-okharis|Okharis]]. Their seat is
[[place-magaravlg|Magara Village]], one of the settled villages of
[[place-okharisrgn|Okharis]].

They breed and break horses on the open grassland and are the most warlike of the village tribes, given to raids and quarrels with their neighbors. Their families keep and hand down the [Spirit Blades]{.name data-type="weapongear"} in which [[lore-shengelspr|Zohu Shéngeling]] is seated.

The chieftain holds by descent and consent, and with the lineage elders chooses a War-Leader to take the riders out; the War-Leader's command ends when the riders come home. The families who keep the Spirit Blades carry weight at every council. The chieftain and elders sit at the moots in the temple-cities, and every Magara belongs to Okharis as well as to the tribe.

## History {#history}

Under the [[lore-okharishist|Three-Flame Settlement]], the clans bring the cities herds and warriors. The Ngáleza lineage of the Magara tells how it yielded the Valley of the Two Baobabs to the Sángweri at the moot in Zarhanis to pay for a coal of new fire ([[lore-emberroad|The Ember on the Road]]).
