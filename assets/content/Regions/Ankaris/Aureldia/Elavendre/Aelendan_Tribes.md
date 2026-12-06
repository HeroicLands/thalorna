---
shortcode: aelndntrbs
name: {full: Áelendan Tribes}
type: affiliation
subType: polity
description: ""
data:
  culture: aelendanclt
  templatePriority: null
  demonym: Áelendan
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: Confederation of independent tribes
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
        title: Dependent
        description: >-
          Sheltered by a household without being of its blood—a client, a widow's family, a taken-in stranger.
      - level: 3
        title: Kinsman
        description: >-
          Of a household's blood, entitled to its protection, its feud and its share.
      - level: 4
        title: Householder
        description: >-
          Head of a tent or hall, holding its herds and its people and speaking for them at the moot.
      - level: 5
        title: Elder
        description: >-
          Senior of a lineage, whose memory of custom and precedent settles what the young dispute.
    offices:
      Speaker of the Council:
        description: >-
          Presiding officer of the common council, keeper of its peace and of the order of speaking. Held by an Elder.
        heldBy: 5
      Delegate:
        description: >-
          Sent by a tribe to the common council, empowered to argue and not to bind. Held by an Elder.
        heldBy: 5
      Chieftain:
        description: >-
          Head of a clan or tribe, holding by descent and consent together. Held by an Elder of the clan's leading lineage.
        heldBy: 5
      Lawkeeper:
        description: >-
          Keeper of the customs the tribes hold in common, and arbiter where two tribes' customs differ. Held by an Elder.
        heldBy: 5
      Host-Caller:
        description: >-
          Summoner of the common muster when a threat concerns every tribe. Held by an Elder who holds a chieftainship.
        heldBy: 5
      Truce-Warden:
        description: >-
          Holder of the peace at the council and at the seasonal markets, empowered to enforce it. Held by an Elder.
        heldBy: 5
      Water-Warden:
        description: >-
          Keeper of the wells, springs or pastures the tribes share, and of the order in which they are used. Held by a Householder.
        heldBy: 4
      Guide:
        description: >-
          Holder of the routes—their water, their seasons and their dangers—and hired at a price accordingly. Held by a Kinsman.
        heldBy: 3
      Envoy:
        description: >-
          Sent to treat with a settled power, and protected by custom while he carries the word. Held by an Elder.
        heldBy: 5
      Keeper of the Feud:
        description: >-
          Recorder of blood owed and blood paid between kindreds, without whom a settlement cannot be reckoned. Held by an Elder.
        heldBy: 5
  seat: eshalshldg
  population: {actual: 150000}
  territorial_population: {actual: 150000}
  settlements:
    - settlement: Dharkhalon
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "Oath Lodge. The hall village of the Dhárgandi, the tribe of the Lodge, whose hall was kindled from the hearth of Ésalosa Lodge."
    - settlement: Kerdulis
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 420}
      market: local
      notes: "Stone Valley. The hall village of the Kháldendi in the gorge country about the Long Stair, whose carvers sell their work to the Stair's pilgrims."
    - settlement: Ilsegan
      polity: affiliation-aelndntrbs
      location: place-silvrfrsts
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "Deer Gate. The hall village of the Tírindi, the hunters of the outer margin of the Silver Forests, on the envoys' road toward Sóurimel."
    - settlement: Thanloren
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 380}
      market: local
      notes: "Dark Keeping. The hall village of the Thanandi on the lower Spine, where the wood climbs toward it, nearest the Owl Hollow."
    - settlement: Dulmiren
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 260}
      market: local
      notes: "Deep Ground. The hall village of the Dulundi, the herders of the high meadow below the Singing Tarn."
    - settlement: Neltirna
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: encampment
      fortification: none
      stronghold: null
      population: {actual: 60}
      market: subsistence
      notes: "Snow Steading. The summer huts of the Dulundi on the high meadow, below the line of cairns, from which the flocks are brought farther down each evening."
    - settlement: Ronelis
      polity: affiliation-aelndntrbs
      location: place-drenavrspn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "Snow Horn. The hall village of the Ronondi in the valley across the Wandering Ridge from the Dulundi."
    - settlement: Gansathi
      polity: affiliation-aelndntrbs
      location: place-alndntrblnds
      type: village
      fortification: none
      stronghold: null
      population: {actual: 450}
      market: local
      notes: "Ice-Wind Pass. The hall village of the Sáthandi below the eastern passes, where the Kervaron faces Viléria and the elders grant safe conduct to merchants who bring passage-gifts."
  economy: [lore-kinhalcrdt, affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: []
  relations: {firstgods: aligned, kngdmlvndr: aligned, alndnwrdns: aligned, ordoarcanis: nemesis}
  packFolder: elavendre
  english: {demonym: "Aelendan", reading: "ay-LEN-dun", plural: "Aelendan"}
sohl: {system: {commonSkills: [aelendlng]}}
---

The Áelendan Tribes have no central government of the [[place-alndntrblnds|Tribal Lands]]. Each tribal community governs itself through a **Council of Elders**, and coordination between tribes is handled through [[lore-seasnlcncls|seasonal councils]] and through runners who carry word between territories. The Crown of [[affiliation-kngdmlvndr|Élavendre]] recognizes this arrangement and treats the Áelendan as sovereign in their own land—the kingdom's courts will act against Élavendri who encroach, but they will not accept cases brought against the tribes themselves.

Sacred sites are a special category. Authority over them falls to the [[affiliation-alndnwrdns|Áelendan Wardens]], whose jurisdiction is unchallenged within the sacred territory. Where the Wardens' charge applies, no other authority holds sway—not the tribal councils, not the Crown, not outside observers. The Wardens' judgment on trespass, desecration, or disturbance of a sacred site is final.

## The Araelwen {#present}

The tribes' gravest common charge is the [[lore-aralwen|Araelwen]], the sacred thin places of their mountains and forests, which every tribe holds sacred and none admits an outsider to. A tribe whose valley holds one keeps its rules first among all its customs, sends its sons and daughters to the Wardens who watch it, and answers in council for any failure of the watch, as the tribe of the Lodge answered for [[lore-blacksnow|the Black Snow]]. The common council meets on the Araelwen more often than on anything else, because the [[affiliation-ordoarcanis|Thordimalon]] comes up the valleys for them every season with hired guards, and because the crown that licenses the Order is the crown the tribes acknowledge.

The council's delegates argue and do not bind, and they are divided. Some tribes hold that the Wardens' warning and their judgment are enough. Others want the council to tell the crown plainly that a guard hired by the Order and taken on an Araelwen is dealt with as a desecrator, so that no lowland father can say his son was not told.

## The Tribes {#tribes}

A tribe is the clans of a valley or a range, and it takes the name of its oldest clan with the ending that means "those of". Seven hold the interior between the Lodge and the passes. Each keeps its own Council of Elders, its own lodge hearth and its own Kindred, and each sends delegates to the common council that meets at [[place-eshalshldg|Ésalosa Lodge]], where [[being-khoradeldhrg|Khoradel]] of the Dhárgandi is its Speaker.

The [Dhárgandi]{.name data-type="affiliation/polity"}
: The tribe of the Lodge, whose hall was kindled from the Lodge's hearth. They hold that [Dhargan]{.name data-type="being/npc"}, who sat at the wood's edge, founded their line, and the chief who felled the birch in the Black Snow bore Dhargan's face ([[lore-blacksnow|The Black Snow]]). They send an ember back to the Lodge at each founding, send their young to its rites, and are heard first when it calls the tribes together. A Warden of the Dhárgandi keeps the watch at the Fen Door in Lísere.

The [Kháldendi]{.name data-type="affiliation/polity"}
: The line [[lore-theasking|The Asking]] calls cold-handed, descended from the man whose hands went numb on the birch. Their ground is the gorge country about [[place-longstair|the Long Stair]], and their craft is the carving the Stair's pilgrims buy. The lamb-line and the cold-handed line fell out for good over a pasture, and nine were buried. The Dhárgandi and the Kháldendi do not speak as kin, and the Keeper of the Feud reckons the blood between them.

The [Tírindi]{.name data-type="affiliation/polity"}
: The tribe of the outer margin of [[place-silvrfrsts|the Silver Forests]], along the envoys' road and the way to [[place-sourimael|Sóurimel]]. They are hunters, and many of the Wardens of the forest are of them, among them those who walk [[place-hntrsrng|the Hunter's Ring]] and escort travelers along the road below it. They seat a shaman at [[affiliation-mtslvrfrsts|the Moot]].

The [Thanandi]{.name data-type="affiliation/polity"}
: The tribe of the lower [[place-drenavrspn|Spine]] where the wood climbs toward it, nearest to [[place-owlhollow|the Owl Hollow]]. They keep its equinox rites and permit any Death-Speaker the asking without charge, on the principle that the answer is Óssenda's to give. They seat a shaman at the Moot.

The [Dulundi]{.name data-type="affiliation/polity"}
: The herders of the high meadow below [[place-sngngtrn|the Singing Tarn]], whose name is the word for the deep water. They keep their flocks below the line of cairns and bring them farther down in the evening, and the Keepers hold the list of those the water has taken.

The [Ronondi]{.name data-type="affiliation/polity"}
: The tribe of the valley across [[place-wndrngrdg|the Wandering Ridge]] from the Dulundi. The two valleys cross the ridge in summer by leave of the Wardens and the ridge's song, which every child of either learns.

The [Sáthandi]{.name data-type="affiliation/polity"}
: The tribe of the eastern passes, where the Kervaron faces Viléria. They take the passage-gifts of the Vilérian merchants who cross with goods, grant safe conduct in return, and send the war-bands that cross east and always return ([[place-alndntrblnds|the Tribal Lands]]).

[[affiliation-mtslvrfrsts|The Moot of the Silver Forests]] is the gathering of the shamen of the three tribes whose ground meets the forest, the Dhárgandi, the Tírindi and the Thanandi. It advises the elders on what the wood asks and binds none of the tribes.

## Commerce and Currency {#commerce}

Within the tribal communities, substantial commerce runs on [[lore-kinhalcrdt|kin credit]]: value extended between members of an extended family against the security of the relationship, repaid in time, and held in memory and custom rather than in writing or coin. An Áelendan who trades in the Élavendren cities can deal with the guilds chartered under [[affiliation-tevran|the Tevran Maldor]] and the moneylenders of [[affiliation-danvar|the Danvar]], but credit earned there does not carry into the tribal economy, where the relationship is what counts. See [[lore-kinhalcrdt|Kin and Hall Credit]] for the system.

## History {#history}

The tribes reckon themselves from the band that came over [[place-nelgan|Nelgan]] in the snow ([[lore-nelgancross|The Crossing of Nelgan]]) and from the Pact first sung at the lowest pool of the Long Stair in the generation after ([[lore-lowestpoolpct|The Pact at the Lowest Pool]]). The first watch was set on the fog-hollow at the wood's edge in that generation. In a killing winter the watch was pulled and something came through, and the people went back to the wood's edge to ask again ([[lore-blacksnow|The Black Snow]]). When a war-band came over the pass with brands, the people stood at the trees, and the wood was given over to them ([[lore-firesnelgan|The Fires on Nelgan]]). The lowland houses came down out of the hills and crowned a king, who swore that the crown stops at the tree line ([[lore-firstcrown|The First Crowning of Élavendre]]), and when a later king opened workings above it, the Wardens closed them in a season ([[lore-sorvandaclose|The Sórvanda Closing]]).
