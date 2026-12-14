---
shortcode: okharis
name: {full: Okharis}
type: affiliation
subType: polity
description: "An independent hereditary kingdom of three temple-cities and the village tribes that owe tribute to its King."
tags: []
data:
  templatePriority: null
  english: {demonym: "Okharyn", reading: "oh-KAR-in", plural: "Okharyn"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      Hereditary kingship over three great temple-cities (Zarhanis, Kaljekor, Vuthraka) and surrounding rural tribes.
    ranks:
      - level: 0
        title: Outcast
        description: >-
          Struck from the temple and village rolls and denied its rites, its grain and its justice.
      - level: 1
        title: Bondsman
        description: >-
          Bound to a temple's estates or villages, owing labor for its granaries and holding nothing of his own.
      - level: 2
        title: Villager/Townsman
        description: >-
          Resident of one of the rural tribes or temple-cities, entitled to protection, markets, and courts of the temple-cities.
      - level: 3
        title: Honored One
        description: >-
          Low retainer, courtier, or village elder trusted with official duties of the temple or villages.
      - level: 4
        title: Exalted One
        description: >-
          A trusted retainer or of the king's house by blood or marriage, with significant control over the operation of the temple-cities.
      - level: 5
        title: King
        description: >-
          Hereditary sovereign over the three temple-cities, holding them by descent and by the gods' sanction alike.
    offices:
      High Priest:
        description: >-
          Head of one of the three great temple-cities, ruling its lands, its granaries and its people. Held by an Exalted One.
        heldBy: 4
      Temple Steward:
        description: >-
          Administrator of a temple's estates, herds and workshops. Held by an Honored One or an Exalted One.
        heldBy: 3
      Granary-Keeper:
        description: >-
          Warden of the stores on which the cities live between harvests, and the realm's true measure of power. Held by an Honored One or an Exalted One.
        heldBy: 3
      Priest:
        description: >-
          Ordained to the rites of a temple, holding authority over its dependents and its lands. Held by an Honored One or an Exalted One.
        heldBy: 3
      Chief Scribe:
        description: >-
          Keeper of the temple registers—tribute owed, labor due, land held. Held by an Honored One.
        heldBy: 3
      Captain of the Host:
        description: >-
          Commander of the king's armed men, drawn from the cities and the tribes together. Held by an Exalted One.
        heldBy: 4
      Tribute-Warden:
        description: >-
          Collector of the rural tribes' dues, traveling with an escort and a scribe. Held by an Honored One.
        heldBy: 3
      Oracle:
        description: >-
          Speaker of the god's answer, consulted before any royal undertaking of consequence. Held by an Honored One or an Exalted One.
        heldBy: 3
      Warden of the Frontier:
        description: >-
          Holder of a border district, charged with the tribes beyond it. Held by an Exalted One.
        heldBy: 4
  seat: zarhanis
  population: {actual: 4000000}
  territorial_population: {actual: 4000000}
  settlements:
    - settlement: Thokili Zheking
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 900}
      market: local
      notes: "Hill of Light. A barley-and-sorghum village on the crown lands of Zarhanis, on a rise from which the temple pyramid shows over the fields."
    - settlement: Yenor Zhabing
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "Way of the Market. A village on the coast road, where the grain carts from Sembari pass on their way to the granaries of Kaljekor."
    - settlement: Ngorelku Ngweloring
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 700}
      market: local
      notes: "Shore of Fish. A fishing village on the north coast, with orchards behind the beach, whose boats sell their catch at the quays of Kaljekor."
    - settlement: Ombe Vuthring
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 400}
      market: local
      notes: "Forest of Battle. A village of the crown lands near Vuthraka, where the track south into the forest leaves the grassland."
    - settlement: Ndozhoru Nkaring
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-nkaruthar
      population: {actual: 200}
      market: local
      notes: "Gate of the Flame. The temple estate of Shuremis, the Ash-Fold, on the grazing country east of Zarhanis, with a granary for the tribute-grain, pens for the temple's herds, a yard of bondsmen and the flame-marked cairn at its gate. The temple of Shuremis holds it under the Eternal Flame, and the temple answers to the faith in doctrine only."
    - settlement: Ombelu Shimbing
      polity: affiliation-okharis
      location: place-okharisrgn
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-nkaruthar
      population: {actual: 250}
      market: local
      notes: "House of Gold. The estate of the Golden Flame temple at Kaljekor, behind the coast, whose bondsmen work its fields and herds for the temple's granaries. The Golden Flame temple holds it under the Eternal Flame, and the temple answers to the faith in doctrine only."
  economy: [lore-aukhlthcrncy, affiliation-crwntrdskhrs, affiliation-garhalzi]
  lore: [humanflk]
  parents: []
  relations: {nkaruthar: aligned, empireakhlth: unaligned}
  packFolder: okharis
sohl: {system: {commonSkills: [okharclng]}}

# terran_analog: "A rain-fed North Africa in the west, the Sahel (pastoral savanna with temple-city trading centers) in the east"
---

## Overview {#overview}

Okharis holds the western end of the [[place-nrthrnfrtlrgn|Northern Fertile Region]], with a long north coast on the [[place-vylarianse|Vilérian Sea]] and its harbor at [[place-kaljekor|Kaljekor]]. West of the [[affiliation-mtrrchybth|Matriarchy of Bethua]], with the [[affiliation-empireakhlth|Empire of Au'Khelathu]] beyond Bethua to the east, and bounded on the south by the [[place-cntrlrnfrsts|Central Rainforests]], trackless except by its rivers, Okharis is a hot kingdom of rain-fed forest, river valleys and grassland in the west, drying eastward to savanna, held by three great temple-cities. Where its eastern neighbors built civilization on aqueducts and irrigation, Okharis built it on rain-fed land and the herds.

## Geography

Okharis is hot throughout and wettest in the west. There regular rains keep the grasslands green and the rivers running year-round, forest follows the watercourses and thickens southward toward the rainforest, and the land is fertile without canals—barley, sorghum, flax, dates and figs grow on rain and river water. The rains lessen moving east: the forest thins to scattered acacia and baobab groves, the rivers become seasonal, and by the border with Bethua the country is semi-arid savanna, rolling grassland broken by seasonal streams and outcrops of red sandstone. The kingdom's north coast on the Vilérian Sea is the wet-coastal strip that runs the length of the northern shore, and from that coast the land runs south to the edge of the rainforest.

The southern border of the kingdom is the northern edge of the Central Rainforests—dense tropical jungle, trackless except by its rivers, that neither Okharik nor foreign powers have seriously attempted to penetrate. Okharik knowledge labels the country beyond the jungle margin only as "the green wall" and leaves it uncharted.

## Character

Unlike Bethua or Au'Khelathu, Okharis did not build its civilization through hydraulic engineering. The Okharik peoples do not maintain aqueducts, irrigation canals, or qanats—in the west the rain does that work, and in the east the herds provide an economy far better suited to the terrain. In the wet west, village tribes hold fixed seats and live by farming, fishing, orchards, timber and craft. In the drier east, Okharik live as semi-nomadic pastoralists, moving cattle, sheep, goats, and the small sturdy Okharik horses between seasonal grazing lands in annual cycles so ancient they carry the weight of religious obligation; between migrations, families tend small plots of sorghum, millet, pulses and native tubers to supplement the herds' meat and milk. Wild game and river fish round out the diet across the kingdom.

The three great temple-cities—[[place-zarhanis|Zarhanis]], [[place-kaljekor|Kaljekor]], and [[place-vuthraka|Vuthraka]]—are the fixed points around which the nomadic cycles turn. Each is a permanent religious, political, and trade center, a place of pilgrimage, council, and crafts. Tribal leaders of the grazing clans converge on the temple-cities during the major festivals; the cities' priestly-royal establishments rule by managing the relationship between the settled urban few and the nomadic many. This dual urban-rural structure is sometimes called the [Three-Flame Settlement]{.name data-type="lore/law"}, an ancient compact in which the cities provide religious legitimacy, metal-craft, and entrepôt trade, while the clans provide the herds that feed the realm, the wool and leather that clothe it, and the warriors who defend it.

## Challenges

- Kaljekor and Vuthraka are said to be drawing apart, as trade wealth fuels Kaljekor's ambitions while Vuthraka demands more resources for defense.
- [[being-takorozanethar|Tákoro]] must keep the rural tribes, who often feel neglected, from rebelling or seeking autonomy.

## Central Religion

The people of Okharis worship [[lore-nkaruthardty|Nkaru'thar]] as the eternal flame of creation, destruction, and renewal, with its power manifesting in three aspects, symbolized by the three city-states:

Zarhanis (Spirit)
: The flame of faith and wisdom.

Kaljekor (Wealth)
: The flame of abundance and prosperity.

Vuthraka (Strength)
: The flame of war and protection.

Demi-gods, tied to specific aspects of life (e.g., fertility, storms, or death), act as intermediaries between mortals and Nkaru'thar, their shrines scattered across the kingdom.

## Cultural Notes

- The rural tribes view the pyramidal temples as sacred and their tribal leaders often act as mediators between the nobles and common folk.
- Annual festivals at each temple complex draw pilgrims from across the kingdom, reinforcing cultural unity.

## Current Situation {#present}

The [Three-Flame Settlement]{.name data-type="lore/law"} still binds the realm, and every season it binds less. Its terms are what they always were: the cities give the clans legitimacy, metal and a market, and the clans give the cities herds, wool and warriors. What has shifted is the sum the clans are asked to carry. The tribute that the village tribes bring to the temple-cities rose again at this year's festivals. The Warden of the Flame at Vuthraka asks more grain, cattle and riders for the frontier, the council at Kaljekor asks more out of the wealth that feeds its ambitions, and the Tribute-Wardens who collect both travel with larger escorts and more scribes. The chieftains who carry it up to the moots count what they pay against what the cities return, and the count comes out short. The tribes do not refuse. They pay late, they pay in the poorer animals, and they say at the moots that the cities rarely notice what they are doing.

The [[affiliation-empireakhlth|Empire of Au'Khelathu]] gives them something to compare it with. Okharis owes the empire nothing and trades with it freely, so the Khelathi houses do not ask for tribute. They ask for horsemen: riders for a general who needs a force he trusts, escorts for a temple that distrusts its garrison, an ally against a governor who holds back his render. Their embassies and gifts go to the cities, which receive each one as a request, and then past the cities to the chieftains, where the terms are better than the cities' own. The tribes take what is offered and commit to none of it. A Tálumeng telling, [[lore-guestprice|the Guest-Price]], remembers a Khelathi embassy whose hospitality at the fold was booked as tribute, and the chieftains keep that account while they count the gifts.

The question that would settle the matter has no answer. Before any undertaking of consequence the King puts it to the Oracle, who speaks the god's answer. The question carried up this year, whether the King calls the Host, on whose terms and for whom, has come back with nothing. The silence is not a refusal. Each faction reads it for its own purpose: the priests of Zarhanis hold that the Flame asks the realm to wait, the council of Kaljekor that no one has forbidden the realm to trade, the Warden of Vuthraka that the frontier must be armed against whatever the Oracle will not say, and the chieftains that the god has no wish to stand behind the cities' ledgers.

[[being-takorozanethar|Tákoro Zanethar]] holds the three temple-cities and the tribes together by ceremony, by the cooperation of the High Pyremant, the council and the chieftains, and by the gods' sanction he holds beside his descent. He cannot act on the strength of that sanction while the Oracle is silent. He will not call the Host, answer an embassy or set the tribute against the silence, and the Captain of the Host, [[being-ngaluromara|Ngalu Rómara]], who commands men drawn from the cities and the tribes together, waits for a summons that the King cannot give. The realm's harvests are rain-fed and untouched by the failing Khelathi flood, so the realm is not hungry. It is divided, and the divisions run along the line of the Settlement: the cities on one side, the clans on the other, and the King between them with nothing to say.

## Commerce and Currency {#commerce}

Okharis uses the [[lore-aukhlthcrncy|Au'Khelathu Currency]]—temple-attested weight-pieces of copper, silver, and gold in gezan and qelu units. Okharis has no native coinage; the Khelathi pieces serve as the standard medium of exchange. Credit and large-value commerce flow through [[affiliation-crwntrdskhrs|the crown-chartered trades]], whose Crown Moneylenders maintain correspondent accounts with [[affiliation-garhalzi|Gar-Hálzi]] chapters and issue letters of credit redeemable through those accounts. See [[lore-aukhlthcrncy|Au'Khelathu Currency]] for the full monetary system and [[affiliation-crwntrdskhrs|the Crown Trades of Okharis]] for the Okharik institutional arrangements.

## History {#history}

The kingdom grew from rain-fed country and the herds, under a compact between three temple-cities and the clans, and took the empire's count and coin without its government. The one recorded attempt to make its eastern cities tributary to the empire collapsed within a generation ([[lore-okharishist|the History of Okharis]], [[lore-templetrib|the Tribute of the Temple-Cities]]).

## Hooks {#hooks}

- **The envoy in the outer court.** [[being-takorozanethar|Tákoro Zanethar]] cannot grant a Khelathi envoy an audience and wants an honest guide to take the envoy to a chieftain's fold.
- **The late count.** [[being-takorozanethar|Tákoro Zanethar]] wants a party that can ride out and count the herds of the clans that pay late and short, and bring him the true figure before the next moot.
- **The held-back riders.** [[being-ngaluromara|Ngalu Rómara]] wants someone to ride the grazing country and learn which clans are keeping their horsemen at home.

## See Also {#see-also}

[[affiliation-kirofatrb|Kirofa Tribe]]
: the river tribe of the date palms and fig orchards

[[affiliation-magaratrb|Magara Tribe]]
: the warlike horse-breeders of the plains

[[affiliation-khamundatrb|Khamunda Tribe]]
: the clay-diggers who fire the storage jars of the temple granaries

[[affiliation-dongarutrb|Dóngaru Tribe]]
: the forest tribe of timber and charcoal

[[affiliation-talumengtrb|Tálumeng Tribe]]
: the cattle-herders of the open plains, largest of the village tribes

[[affiliation-shokumatrb|Shókuma Tribe]]
: the forest and river tribe of wild honey, beeswax and spirit communion

[[affiliation-ngorashatrb|Ngorasha Tribe]]
: the river tribe that nets and smokes fish

[[affiliation-wambuchitrb|Wámbuchi Tribe]]
: the farmers of barley and sorghum on the plains

[[affiliation-yeshirotrb|Yéshiro Tribe]]
: the forest tribe that tans hides with acacia bark

[[affiliation-zhikandetrb|Zhíkande Tribe]]
: the river tribe of flax and linen
