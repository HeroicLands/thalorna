---
shortcode: ixbaltzaku
name: {full: Ish'bal Tsa'ku, demonym: Ish'bal Tsa'kualil}
type: affiliation
subType: polity
description: "Jewel of the southern Kì'ìch'chik: volcanic peaks, terraced valleys, and a coast of metals, cacao, and feathered luxury."
tags: [polity]
data:
  culture: southkiichchikclt
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: theocracy
    summary: >-
      The Ts'enmah of Ish'bal Tsa'ku is a priest-king who holds every field and herd of the realm in the sun's name and lends them to its kin groups. Each valley's fields are divided three ways, for the temples, for the Ts'enmah and for the kin groups, and each kin group works all three in its labor turn. Households are counted in twenties under a Ts'obmah and in four hundreds under a hereditary Pel'ushmah, the cord-keepers knot the count, and inspectors sent by the Ts'enmah walk the valleys to check it. Every town has an upper and a lower half, each with its own lord. The coastal cities are held by lords of the sea who keep their own fleets and guard their autonomy, and the rulers of Ne' P'ashel take tribute from the trade that passes them.
    ranks:
      - level: 0
        title: Shaq'bal
        description: >-
          A stranger: counted in no kin group, so that no field is allotted him, no storehouse feeds him and no cord-keeper knots a cord for him.
      - level: 1
        title: Ch'upbal
        description: >-
          A bound servant: taken out of his kin group for life to serve a temple or a lord's house, who works its fields, is fed from its stores, and whose children serve after him.
      - level: 2
        title: Nalashbal
        description: >-
          A kin member: of a household of a kin group, allotted fields each year by the size of the household, owing the labor turn, and fed from the storehouses in a bad year.
      - level: 3
        title: Puq'em
        description: >-
          Highborn: of a house that holds a valley, or part of one, by inheritance, free of the labor turn, from which the Pel'ushmah come.
      - level: 4
        title: Ch'alishbal
        description: >-
          A priest: ordained in the Itsani faith, who in the south takes precedence over every lay lord but the Sun's kin.
      - level: 5
        title: Ts'en Nalash
        description: >-
          The Sun's kin: of a line descended from a past Ts'enmah. Each line keeps its founder's body, house and lands after his death, brings him to the great rites and speaks for him in council.
      - level: 6
        title: Ts'enmah
        description: >-
          Sun Lord: ordained a priest before he is raised, who holds every field and herd of the realm in the sun's name and lends them to the kin groups.
    offices:
      Ts'enmah:
        description: >-
          Sun Lord: named by the last Sun Lord from among his sons, confirmed by the Presiding Ch'alish Tq'an and ordained a priest before he is raised. He holds every field and herd of the realm in the sun's name. Held by a Ts'enmah.
        heldBy: 6
      Ts'ikmah:
        description: >-
          Lord of the upper half: every town is two halves, upper and lower, each with its own lord, kin groups and fields. The lord of the upper half takes precedence, leads in the rites and speaks first. Held by a Puq'em or a Ts'en Nalash.
        heldBy: 3
      Ch'almah:
        description: >-
          Lord of the lower half: rules the lower half of a town as the Ts'ikmah rules the upper, and leads its kin groups in the labor turn and in war. Held by a Puq'em or a Ts'en Nalash.
        heldBy: 3
      Nalashmah:
        description: >-
          Head of a kin group: allots its fields each year by the size of each household, calls its members to the labor turn and answers for them. Held by a Nalashbal.
        heldBy: 2
      Ts'obmah:
        description: >-
          Head of twenty households: chosen from among them, who counts them each year for the cord-keepers and leads them in the labor turn. Held by a Nalashbal.
        heldBy: 2
      Pel'ushmah:
        description: >-
          Lord of four hundred households: a Puq'em who holds the office by inheritance, has twenty Ts'obmah under him, and answers to the Sun Lord for his valley's count and its labor. Held by a Puq'em.
        heldBy: 3
      K'ayalbal:
        description: >-
          Inspector: sent by the Sun Lord to walk a province without warning, count its storehouses against the cords, hear complaints against its lords, and put out of office a Pel'ushmah whose count is false. Held by a Puq'em or a Ts'en Nalash.
        heldBy: 3
      K'otselbal:
        description: >-
          Cord-keeper: knots a valley's households, harvests, herds and stores into the k'otsel, and reads them aloud to the inspector. Held by a Nalashbal.
        heldBy: 2
      Ts'opilbal:
        description: >-
          Keeper of the storehouses: keeps the rows of storehouses above each town, the temple's, the Sun Lord's and the kin groups', and opens them in a bad year or to feed an army on the march. Held by a Nalashbal.
        heldBy: 2
      Ne'kalmah:
        description: >-
          Lord of the sea: rules a coastal city such as Ts'alam Ne' under the Ts'enmah, keeps its fleet, and pays its tribute in metal, cacao and feathers. Held by a Puq'em or a Ts'en Nalash.
        heldBy: 3
  seat: ixbaltzaku2
  population: {actual: null}
  territorial_population: {actual: 150000}
  settlements:
    - settlement: "Ts'amik Ul'om"
      polity: affiliation-ixbaltzaku
      location: place-ixbaltzakurgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 900}
      market: local
      notes: "Plateau of Maize. A highland farming village of two halves, upper and lower, with its rows of storehouses above it."
    - settlement: "Ch'imik Ts'umul"
      polity: affiliation-ixbaltzaku
      location: place-ixbaltzakurgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 700}
      market: local
      notes: "Red Hill. A village of the highlands above the rivers, each of its halves with its own kin groups and fields."
    - settlement: "Ilkan Ne'chek"
      polity: affiliation-ixbaltzaku
      location: place-ixbaltzakurgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "Shore of Fish. A fishing village on the realm's coast."
  economy: []
  lore: [southkiichchikclt]
  parents: []
  relations: {itsanpnthn: aligned, stormfleet: rival}
  packFolder: ixbaltzaku
sohl: {system: {commonSkills: []}}

# terran_analog: Equador, Peru, western Brazil
# terran_analog: the governance takes the shape of the Inca state: the Ts'enmah is the Sapa Inca, the Ts'en Nalash the royal panaqa that kept a dead ruler's body and estates, the kin groups the ayllu, the two halves hanan and hurin, the labor turn the mit'a, the Ts'obmah and Pel'ushmah the decimal officials counted here in twenties, the hereditary Pel'ushmah the curaca, the K'ayalbal the inspectors, the K'otselbal the quipu keepers and the storehouses the qollqa; no title is an Inca word
---

## Overview {#overview}

Ish'bal Tsa'ku holds the land of the [[place-ixbaltzakurgn|Ish'bal Tsa'ku Region]], the mountains, terraced valleys, jungle rivers and western coast that are the richest country of the south. Its cities rival the great ones of [[affiliation-ixilankul|Ish'ilankul]] in grandeur, and its forges make much of the steel the warriors of [[place-kiichchik|Kì'ìch'chik Continent]] carry. The jaguar is its emblem, revered as the spotted image of divine power.

The realm is fully part of the unified priesthood of the [[affiliation-itsanpnthn|Itsani Pantheon]] and bound to the heartland by the _ish'lan k'aitsik_, the Ember Roads. The [[affiliation-chumishlan|P'alik Shilkunik]] reaches it in three to four days from Ish'ilankul, routed through [[affiliation-neokbaate|Ne'ok Ba'ate]] along the great southern Ember Road, and the way-stations on the highland road are well kept. The celestial calendar governs planting and harvest, pilgrimage and sacrifice, and the great pyramids cast their shadows across the terraces.

## Cities and Towns

The realm's seat is the city of [[place-ixbaltzaku2|Ish'bal Tsa'ku]], about 4,500 people in the mountains. Four towns carry most of the rest of its business:

[[place-nepaxel|Ne' P'ashel]]
: the market town at the junction of the highland and jungle rivers, whose two halves toll every cargo that passes

[[place-nekiahkul|Ne' Ki'ahkul]]
: the forge town on a smoking mountain, where the smith kin make the realm's steel and obsidian

[[place-tzalamne|Ts'alam Ne']]
: the great port on the western ocean, held by a lord of the sea who keeps his own fleet

[[place-tzalamtzltl|Ts'alam Ts'ultel]]
: the fortress of the high pass, garrisoned by the valleys in their labor turn

## The Coast

The cities of the western shore, Ts'alam Ne' first among them, belong to the realm and to the unified priesthood, but their lords of the sea keep their own fleets and guard their autonomy closely. The Ts'enmah's inspectors walk the inland valleys without warning and visit the coast by appointment. The ocean beyond the line of shore shrines is a boundary that even the priest-kings approach with caution, because out of sight of a shrine the day cannot be read.

Inland, the highland towns command the rivers. Ne' P'ashel stands where the mountain and jungle routes meet, and its lords take their toll from every merchant passing through to the coast.

## The Levy and the Seat

Tribute flows constantly to the temples: the finest goods, the most precious offerings, a share of every cargo. The priesthood's control of trade is absolute, and no large transaction takes place without a priestly assessor present to take the levy.

The Ts'enmah of Ish'bal Tsa'ku chafes at one thing. The Q'emul Tq'an, head of [[affiliation-itsanihierarchy|the Itsani Hierarchy]] and supreme high priest of the whole faith, sits at Kul'taq'an in Ish'ilankul, and the Sun Lords of Ish'ilankul's cities treat him as their own. At each conclave the Presiding Ch'alish Tq'an of Ish'bal Tsa'ku goes north with his city's coal and his Ts'enmah's instruction to press for a Q'emul Tq'an from the south, and at each conclave the heartland's high priests choose one of their own. The Ts'enmah's court says openly that a realm whose cities rival Ish'ilankul's deserves a voice at the top of the ladder.

## Current Situation {#present}

The round of sixty-eight years is near its turning, and the realm's Presiding Ch'alish Tq'an goes north to the conclave again with the old instruction, which the heartland's high priests have never granted. On the coast, [[being-chakulish|Ch'akul Ish]] is Ne'kalmah of [[place-tzalamne|Ts'alam Ne']] and keeps the city's fleet and its cords himself. The Ts'enmah's inspectors count what he shows them, while the temple's [[affiliation-stormfleet|Storm Fleet]] counts what it sees. [[being-penqalqaptl|P'enqal Q'aptel]] is Ts'ikmah of the upper half of the pass-fortress of [[place-tzalamtzltl|Ts'alam Ts'ultel]], which the valleys garrison in their labor turn, and the two halves of [[place-nepaxel|Ne' P'ashel]] quarrel over every wharf.

## History {#history}

Ish'bal Tsa'ku is bound to the heartland by the great southern Ember Road through Ne'ok Ba'ate and by the one priesthood, and its priests have taken the levy on every cargo for as long as the realm's cords record. No conclave has chosen a Q'emul Tq'an from the south. The six smith kin of Ne' Ki'ahkul have kept the making of the south's steel among themselves, marrying only one another, and owe the Sun Lord a set weight of it each year.

## See Also {#see-also}

[[place-ixbaltzakurgn|Ish'bal Tsa'ku Region]]
: the land Ish'bal Tsa'ku holds

[[place-ixbaltzaku2|Ish'bal Tsa'ku]]
: the realm's seat

[[affiliation-kuxiixbal|K'ushi Ish'bal]]
: the plateau realm to the south

[[affiliation-itsanpnthn|Itsani Pantheon]]
: the faith whose priesthood binds the realm

[[affiliation-steelkin|The Steel Kin]]
: the smith kin of Ne' Ki'ahkul who alone know how the south's steel is made
