---
shortcode: jrldmstrmvld
name: {full: Jarldom of Stormveld, demonym: Stormveldan}
type: affiliation
subType: polity
description: "Loose confederation of Nordmen jarldoms on Eilwìth's fjord-like northern coast—Asguardian-worshipping settlements with strong ties to the Kingdom of Nordheim."
data:
  lang: nord
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: >-
      A loose confederation of jarldoms, each ruled by its own jarl, owing nominal allegiance to a High Jarl elected from among their number.
    ranks:
      - level: 0
        title: Niding
        lore: nidingrnk
        description: >-
          Cast beyond the moot's protection for an offense no payment settles: killing him draws no penalty, and a hall that shelters him answers to the assembly for it.
      - level: 1
        title: Thrall
        lore: thrallrnk
        description: >-
          Owned outright rather than born free, owing labor itself rather than rent, and holding no voice when the moot decides.
      - level: 2
        title: Lidmadur
        lore: lidmadurrnk
        description: >-
          Free but answering through a following rather than a clan, so his word carries no weight on the moot's floor until some captain or former master vouches for him.
      - level: 3
        title: Bundi
        lore: bondirnk
        description: >-
          Holds his own odel land by inheritance rather than any jarl's grant, bears arms, and speaks at his jarldom's moot in a ruling that binds the jarl over him as much as any free man.
      - level: 4
        title: Hringberi
        lore: hringberirnk
        description: >-
          Given a named seat by a hall—at a lord's table, the high seat, or the door nearest the fell—and heard before a common bundi when the hall is deciding.
      - level: 5
        title: Jarl
        lore: jarlrnk
        description: >-
          Rules a jarldom in his own right, owing the High Jarl the confederation's nominal allegiance and nothing more.
    offices:
      High Jarl:
        description: >-
          Elected by the jarls from among their number, holding only the authority they lend him, to coordinate the confederation's defense and settle disputes between the jarldoms. Held by a Jarl.
        heldBy: 5
      Hersvald:
        description: >-
          Chieftain of a district, leading its men to the muster. Held by a Bundi or a Hringberi.
        heldBy: 3
      Lawspeaker:
        description: >-
          Keeper of the law in memory, who recites it at the moot and declares what it is. Held by a Bundi or a Hringberi.
        heldBy: 3
      Hirvstjori:
        description: >-
          Marshal of the High Jarl's household men and master of the common muster. Held by a Hringberi.
        heldBy: 4
      Skald:
        description: >-
          Poet of a hall, whose verse is its memory and whose scorn is a weapon. Held by a Bundi or a Hringberi.
        heldBy: 3
      Skipstjori:
        description: >-
          Master of a ship, commanding her crew at sea and answering for her in the levy. Held by a Bundi or a Hringberi.
        heldBy: 3
      Harbor-reeve:
        description: >-
          Keeper of a haven, its tolls and its disputes. Held by a Bundi or a Hringberi.
        heldBy: 3
      Truce-Warden:
        description: >-
          Holder of the peace declared for the moot, empowered to kill to keep it. Held by a Hringberi.
        heldBy: 4
      Host-Caller:
        description: >-
          Bearer of the war-arrow that summons the jarldoms to a common muster. Held by a Hringberi.
        heldBy: 4
  seat: stormveil
  population: {actual: 150000}
  territorial_population: {actual: 150000}
  settlements:
    - settlement: Hlarthgard
      polity: affiliation-jrldmstrmvld
      location: place-stormplain
      type: village
      fortification: none
      stronghold: null
      holder: "A sworn man of the High Jarl"
      population: {actual: 560}
      market: local
      notes: "Hall-Slope Yard. A thrall-worked holding of the plain near Stormveil, whose barley and oats go north out of the haven to the Nordlands."
    - settlement: Vuldgard
      polity: affiliation-jrldmstrmvld
      location: place-stormplain
      type: village
      fortification: none
      stronghold: null
      holder: "A sworn man of the High Jarl"
      population: {actual: 610}
      market: local
      notes: "Grain Yard. A holding in the heart of the plain, where the jarls have doubled the harvest watch since the thralls heard what the Kelgar captives say of the forest."
    - settlement: Hrundheim
      polity: affiliation-jrldmstrmvld
      location: place-stormplain
      type: village
      fortification: none
      stronghold: null
      holder: "A sworn man of a jarl of the plain"
      population: {actual: 480}
      market: local
      notes: "Fast-Set Home. A cattle holding of the open plain, whose thralls herd the beasts and cut the turf that heats the hall."
    - settlement: Thulmstead
      polity: affiliation-jrldmstrmvld
      location: place-stormplain
      type: village
      fortification: none
      stronghold: null
      holder: "A sworn man of a jarl of the plain"
      population: {actual: 390}
      market: local
      notes: "Snow-Lee Farmstead. A rye holding of the wind-scoured plain, worked by its holder's household and the thralls of the land."
    - settlement: Althmark
      polity: affiliation-jrldmstrmvld
      location: place-stormplain
      type: village
      fortification: none
      stronghold: null
      holder: "A sworn man of the jarl of Vuldstead"
      population: {actual: 420}
      market: local
      notes: "Claim's-Edge March. A holding on the plain's western edge under Vuldstead, whose steadings are kept armed against the Kelgar's answer."
    - settlement: Snalthfell
      polity: affiliation-jrldmstrmvld
      location: place-nordfells
      type: hamlet
      fortification: none
      stronghold: null
      population: {actual: 70}
      market: subsistence
      notes: "Frost-Line Fell. A hard upland steading of shepherds and turf-cutters in the central fells, whose sheep the last winter killed."
    - settlement: Hvilgvík
      polity: affiliation-jrldmstrmvld
      location: place-nordfells
      type: village
      fortification: none
      stronghold: null
      population: {actual: 150}
      market: local
      notes: "Sheltering-Bay Inlet. A fishing village on a northern inlet of the Nordfells where the free coasters put in, which the inlet pact's ships now watch."
    - settlement: Flarndal
      polity: affiliation-jrldmstrmvld
      location: place-sunderfells
      type: village
      fortification: none
      stronghold: null
      population: {actual: 140}
      market: local
      notes: "Frost-Flake Dale. A steading in a high, wet valley of the Sùndòrfells, whose men raid over the passes into Aldorath when the snow allows."
    - settlement: Anthmark
      polity: affiliation-jrldmstrmvld
      location: place-sunderfells
      type: hamlet
      fortification: minimal
      stronghold: fort
      population: {actual: 60}
      market: subsistence
      notes: "Far-Side March. The garrison at the northern head of a Sùndòrfells pass, kept by whichever of its jarl's men is out of favor and shut in by snow for months."
  economy: [affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: []
  relations:
    asguardian: aligned
    kngdmnrdhm: aligned
    kngdmldrth: nemesis
    kingdmdnvr: unaligned
    repblcndrth: unaligned
  packFolder: eilwith
  events:
    - id: ulthorv
      when: 629
      kind: accession
      depth: region
      sources: [being-ulthorvhrnd, place-stormveil]
      summary: >-
        At the Midsomar moot at Stormveil the jarls elect Ulthorv Hrindaruk, jarl of Stormveil and its plain, High Jarl of Stormveld, after his household men hold the moot-field against a rival's. He is the present High Jarl.
      standing: attested
      where: {locus: [place-stormveil]}
      who: [{ref: being-ulthorvhrnd, role: ruler}]
sohl: {system: {commonSkills: [nordmalng]}}

# terran_analog: "Northern Scotland—the fjord-cut Highland coast (Caithness, Sutherland, Orkney-and-Shetland-analog islands). The mountainous north-center of the compact Eilwìthan island."
---

## Overview

Sixty years ago this was somebody else's plain; now it feeds the hall at [[place-stormveil|Stormveil]], and the hall feeds the kinsfolk who cross from [[place-nordheim|Nordheim]] to take service in it, who are advised to learn to like barley.

The Jarldom of Stormveld holds the land of [[place-stormveld|Stormveld]], the north of [[place-eilwith|Eilwìth]], and it is not, in the sense the other realms of the island are, an Eilwìthan polity at all. Nordmen took it about sixty years ago and hold it still. About 150,000 people live in it, around 30,000 of them Nordmen and around 120,000 native Eilwìthan thralls. It is the one place on the island where the north rules.

## The Conquest

Seen from the [[place-nrdlndsrgn|Nordlands]], Stormveld is arithmetic: a people whose land cannot feed them crossed the water and took the plain, the one large body of good arable on the island. Seen from the plain, it is a conquest. The country was [[place-vardanreach|Vardanriich]], and its people were [[lore-vardain|the Vardain]], a nation for thousands of years before the Nordmen came.

The conquest was quick and thorough. The existing population was not driven out; it was enslaved, and the arrangement has hardened into the ordinary structure of the country. Around 30,000 of the Jarldom's people are Nordmen: the jarl, his housed men, their families and holdings. Around 120,000 are native Eilwìthan thralls, worked on the land and holding nothing. Four in five people in Stormveld are the property of the remaining fifth. The jarls do not describe it that way and see no reason to describe it any other.

The thralls have risen twice, and neither rising reached its second year. About nine thousand free Vardain live in the high valleys of [[place-ironfells|the Aiòrnfells]], under [[lore-flkkhazar|Khazari]] protection, and the thralls of the plain know they exist.

## How Stormveld Is Ruled {#how-it-is-ruled}

Stormveld is a loose confederation of jarldoms. Each jarl rules his own territory with near-complete autonomy, with his own hall, levy and moot, and owes nominal allegiance to a [[lore-highjarlrnk|High Jarl]] (_Hofudvald_) elected from among their number. The High Jarl holds only the authority the jarls lend him. His chief work is to coordinate defense and to settle disputes between the jarldoms, and an election for the post sometimes ends in armed contests.

The common offices are the Nordmen's own. A hersvald leads a district's men to the muster. A Lawspeaker recites the law at the moot and declares what it is. A skald keeps a hall's memory, and a _skipstjori_ commands a ship and answers for her in the levy, and a _harbor-reeve_ keeps a haven's tolls and disputes. Three offices belong to the confederation's common life: the _Hirvstjori_ is marshal of the High Jarl's household men and master of the common muster, the _Truce-Warden_ holds the peace declared for the moot and may kill to keep it, and the _Host-Caller_ bears the war-arrow that summons the jarldoms to a common muster.

A free bundi speaks at his jarldom's moot, and a ruling there binds the jarl over him as much as any free man. A thrall holds no voice when the moot decides. The jarls and their free men meet at the common moot at [[place-stormveil|Stormveil]] each Midsomar, where the Lawspeaker recites the law, disputes between the jarldoms are heard, and the jarls elect a High Jarl when the seat is put to them.

### The Officers

High Jarl
: [[being-ulthorvhrnd|Ulthorv Hrindaruk]], who is also jarl of Stormveil and its plain.

Jarl
: [[being-vrithorvmrvd|Vrithorv Marvidrok]], jarl of [[place-vuldstead|Vuldstead]] on the plain's western edge, and [[being-draskmilglrv|Draskmil Glarvendik]], jarl of [[place-drasknes|Drasknes]] on the northern coast, among the jarls of the plain and the fells.

Hersvald
: [[being-anthorvrlthr|Anthorv Rultharuk]], who leads the men of the forest-edge district under Vuldstead.

Lawspeaker
: [[being-knilthndbrld|Knilthinda Brildendik]], who recites the law at the common moot.

Hirvstjori
: [[being-althmilhrnd|Althmil Hrindaruk]], the High Jarl's son, marshal of his household men.

Skald
: [[being-skraldrnnlth|Skraldrinna Nulthumak]], skald of the hall at Drasknes.

Skipstjori
: [[being-thraskvrsvlt|Thraskvir Svalthendik]], master of the jarl of Drasknes's ship.

Harbor-reeve
: [[being-thalmthrvrld|Thalmthira Vruldaruk]], who keeps the haven at Stormveil.

Truce-Warden
: [[being-gnarthrvdvlg|Gnarthorv Dvalgidrok]], who holds the moot's peace.

Host-Caller
: [[being-ralthannsnrv|Ralthann Snarvidrok]], who bears the war-arrow.

### The Jarls' Pacts

A jarl rules his own ground and makes his own war and peace, and two jarls may swear a pact between them without the High Jarl or the moot. The two swear it at a hall before witnesses, name what they will do together and how they will share what they take, and it binds them and nobody else. The pacts are made against what is weaker than either jarl alone: a tribe of the forest edge, a trade with no hall behind it, a stretch of coast nobody guards. The law makes a jarl answer for what his own men do on another jarl's ground. It makes him answer for nothing that follows from his pact on ground that is not his, and the jarls who are not party to a pact pay for that.

## Current Situation {#present}

- **The cattle pact.** In the spring of 638 Vrithorv Marvidrok of Vuldstead and Draskmil Glarvendik of Drasknes swore a pact against [[affiliation-kelgar|the Kelgar]], a tribe of the forest west of the plain. That summer their men raided the tribe's pastures together and divided some five hundred cattle and thirty captives, who are thralls at Vuldstead and Drasknes now. In the spring of 639 the tribe answered, not at Vuldstead but in the western Nordfells, and burned four steadings held by the High Jarl's sworn men. Ulthorv Hrindaruk brought it to the moot at Midsomar. The Lawspeaker declared that the pact bound only its two jarls and that the burned steadings were not on their ground, and the moot awarded nothing. Ulthorv paid his men's losses himself.
- **The inlet pact.** In the autumn of 639 Ulthorv answered with a pact of his own, sworn with Vrithorv Marvidrok, to close the northern inlets to the coasters who put in along the Nordfells without calling at Stormveil, and to share what they take. Their ships took a Thornburi coaster off the Nordfells within the month, and its crew is held at Stormveil for ransom ([[affiliation-repblcndrth|Republic of Ondareth]]). The coasters are the trade Drasknes lives on, and the pact strikes at Draskmil Glarvendik as much as at them.
- **The seat.** Draskmil has called for the High Jarl's seat to be put to the jarls at the coming Midsomar moot. He says Ulthorv has made the High Jarl's household his son's, since Althmil Hrindaruk is the marshal of it, and no law of the jarldoms ties the seat to a man's children. The Truce-Warden has said he will hold the moot's peace against any hall, and the Host-Caller keeps the war-arrow at Stormveil.
- **The Lawspeaker.** Knilthinda Brildendik declares the law at the common moot, and her declaration on the cattle pact cost the High Jarl his claim at the moot. Whether the seat must be put to the jarls turns on what she declares next. Neither hall can order her ruling. She is bound into [[lore-kinhalcrdt|hall credit]] like every free family, through gifts given, debts carried and kin placed in a jarl's household. Both halls are looking for what her kin owe. The Truce-Warden can keep the peace only with the men who follow him, and the war-arrow sits in the High Jarl's own hall.
- **The passes.** The southern jarls' men raid across [[place-sunderfells|the Sùndòrfells]] passes into [[affiliation-kngdmldrth|Aldorath]] when the snow allows, and Aldorath's Warden at [[place-caerwynd|Kaerwiind]] has fewer men each season to answer them.

:::secret
[[being-vrithorvmrvd|Vrithorv Marvidrok]] means to be on the winning side at the moot whichever way it goes. He swore the inlet pact so that the High Jarl would count on him, and he has sent word to Draskmil Glarvendik that Vuldstead will speak for putting the seat to the jarls if Drasknes leaves the inlet ships alone until Midsomar. Neither Ulthorv nor Draskmil knows what he has promised the other.
:::

## Hall and Culture

The Nordmen of Stormveld worship the [[affiliation-asguardian|Asguardian Pantheon]], speak [[skill-nordmalng|Nordmal]], and keep strong cultural ties to the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]] across the sea. Everything that matters in Stormveld is decided in a hall, in the Nordmen's manner, with the drinking and the giving and the disputes settled in front of everybody. Warriors and traders move freely between Stormveld and Nordheim, and some jarls hold lands on both sides of the water.

## Relations

Relations with the southern Eilwìthan kingdoms swing between peace and open raiding, depending on the temperament of whoever holds the High Jarl's seat. The [[affiliation-kngdmldrth|Kingdom of Aldorath]] suffers most from Stormveld's raids, with the mountain ranges between the two polities forming a contested frontier. The [[lore-flkkhazar|Khazari]] holds hidden in those same mountains are a cause of wonder and some friction: the Nordmen respect the Deep Folk's craft but covet the mountain passes they control.

A Nordmen foothold under four hundred sea-miles from the Élavendren coast is a fact every realm on the island understands, and none has been willing or able to do anything about it. It is much of why [[affiliation-kingdmdnvr|Dúnavarre]] keeps the [[affiliation-justbladeordr|Order of the Just Blade]] at strength, and it is why the island's quarrels between Aldorath and Dúnavarre look so parochial to outsiders. It is a standing reason for [[affiliation-kngdmlvndr|Élavendre]]'s implacable hostility to the Nordmen, since the nearest large island to its coast is now an eighth occupied by them.

## Facing North

Stormveld looks north to the Nordlands. It has little to do with the Aureldian mainland. Its commerce and its wars both run north to the Nordlands, where its ruling class came from and where its kin and rivals are. The Nordlands are not one power, and Stormveld's northern dealings are mixed: steady trade with some kingdoms, raiding and open fighting with others, and shifting alliance and grudge among jarls who regard the Eilwìthan holding as an outpost of their own world.

This is also why the **[[affiliation-dunavarsynod|Synod]]**'s compulsory call at [[place-ravenmoor|Reivònmuur]] does not touch the Jarldom. Stormveld's shipping crosses north, into the water the Nordmen have always used, and has never presented itself for inspection. Dúnavarre permits it because the Synod's concern is the channel between Eilwìth and the Aureldian world, the knowledge, the relics and the visitors that come by it, and a Nordmen hull carrying iron south and timber north bears on none of it. The mages watch the eastern water and ignore the northern, and the distinction is deliberate. It makes the Jarldom the one realm on the island whose dealings with the outside are nobody's business but its own, and it explains why the Jarldom endures: the other realms are islands unto themselves, and Stormveld has a mainland of its own behind it.

## Commerce and Currency

The Jarldom strikes no coin, and where a deal is made in money it is made in the same [[lore-vylrncrncy|Vilérian]] coinage (Solden, Ardin and Bit) that the five kingdoms use, because the jarls brought their purses and their habits across the water together. A hall's real wealth is counted the northern way, in cattle, hulls, thralls and the running obligations of [[lore-kinhalcrdt|hall credit]], and a Nordheim kinsman settling a debt at Stormveil is as likely to be paid in barley as in silver. The one difference from home is the island itself: the moneylenders of the southern Eilwìthan realms are chartered under [[affiliation-danvar|the Danvar]], so a jarl selling a season's grain south can take Vilérian paper for it when the sum is too large to carry, and turn it into coin before it goes north, where no hall honors it.

## Holdings {#holdings}

[[place-stormveil|Stormveil]]
: the seat, the High Jarl's hall and the haven facing north.

[[place-vuldstead|Vuldstead]]
: Vrithorv Marvidrok's hall-town on the western edge of the plain, against the forest.

[[place-drasknes|Drasknes]]
: Draskmil Glarvendik's harbor in the Nordfells, on the northern coast.

[[place-stormplain|The Stormplein]], [[place-nordfells|the Nordfells]] and [[place-sunderfells|the Sùndòrfells]]
: the Jarldom's three countries.

## History {#history}

The fleets of Nordheim, Norgaad and Vithgard took the Vardain plain in one season in 580 AF, and the jarls who took it have held it since under a High Jarl they elect ([[lore-stormveldtkn|the Taking of Stormveld]]). Ulthorv Hrindaruk, born on the plain the year after the taking, was elected High Jarl at the Midsomar moot of 629 AF, after an election his men won by holding the moot-field. Since 638 the jarls of the plain's edges have made pacts with one another against the tribes of the forest and the free coasters of the north shore.

### The High Jarls

| High Jarl                                | Held the seat | Remembered for                                                                                | Source                                         | Standing |
| ---------------------------------------- | ------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------- | -------- |
| Not recorded                             | 580 to 629 AF | The jarls have elected a High Jarl since the taking; the holders before Ulthorv are not named | [[lore-stormveldtkn\|The Taking of Stormveld]] | —        |
| [[being-ulthorvhrnd\|Ulthorv Hrindaruk]] | from 629 AF   | Jarl of Stormveil, elected at the Midsomar moot after his household men held the moot-field   | [[being-ulthorvhrnd\|Ulthorv Hrindaruk]]       | attested |

## See Also

[[place-eilwith|Eilwìth]]
: the island

[[place-stormveld|Stormveld]]
: the land the Jarldom holds

[[place-stormveil|Stormveil]]
: the seat

[[place-stormplain|The Stormplein]]
: the thrall-worked plain

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]]
: ancestral homeland

[[affiliation-kngdmldrth|Kingdom of Aldorath]]
: southern neighbor and frequent target

[[lore-flkkhazar|Khazari]]
: elder race in the mountains east of the Jarldom

[[lore-highjarlrnk|High Jarl]]
: the confederation's elected head

[[being-ulthorvhrnd|Ulthorv Hrindaruk]]
: the High Jarl

[[affiliation-asguardian|Asguardian Pantheon]]
: the Ten of the north
