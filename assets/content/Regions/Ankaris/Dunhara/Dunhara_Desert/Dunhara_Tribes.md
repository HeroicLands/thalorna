---
shortcode: dunhartrbs
name: {full: Dunhara Tribes}
type: affiliation
subType: polity
description: "The nomadic confederations of the Dunhara Desert—riders, guides and caravan-masters under their own sheikhs, joined by a common council at Ghavulavad, the Laws of the Well and the code of salt."
data:
  templatePriority: null
  english: {demonym: "Dunharan", reading: "dun-HAR-un"}
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: Tribal chiefs with seasonal gatherings; no central authority.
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
      Delegate:
        description: >-
          Sent by a tribe to the common council, empowered to argue and not to bind. Held by an Elder.
        heldBy: 5
  seat: ghavulavad
  population: {actual: 1000000}
  territorial_population: {actual: 1000000}
  settlements:
    - settlement: Revnarakhem
      polity: affiliation-dunhartrbs
      location: place-dunhardsrtrgn
      type: encampment
      fortification: none
      stronghold: null
      population: {actual: 800}
      market: local
      notes: "The Meeting Camp. A half-permanent camp of one of the richest tribes at a great oasis, which serves the caravans as a caravanserai and a market for the season."
    - settlement: Sevnemakhem
      polity: affiliation-dunhartrbs
      location: place-dunhardsrtrgn
      type: encampment
      fortification: none
      stronghold: null
      population: {actual: 120}
      market: local
      notes: "The Waiting Camp. A camp of black tents at the last well of the Amradi road, where guides fill every skin twice before leading a caravan into the open desert."
    - settlement: Shamvarakhem
      polity: affiliation-dunhartrbs
      location: place-dunhardsrtrgn
      type: encampment
      fortification: none
      stronghold: null
      population: {actual: 250}
      market: local
      notes: "The Wool Camp. A herding camp on the northern margin, pitched where the winter rain greens the grazing for a month or two."
    - settlement: Qazramavad
      polity: affiliation-dunhartrbs
      location: place-dunhardsrtrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "The Black Spring. A small oasis of date palms on the March Road, where caravans water on the way round the end of the Grazian wall."
  economy: [lore-bartercnmy, lore-kinhalcrdt]
  lore: [humanflk]
  parents: []
  relations:
    ashanpnthn: aligned
    kngdmmrdd: unaligned
    bhumipal: rival
    cnfdrtntrzlnstts: unaligned
    khzrncnfdrtn: unaligned
  packFolder: dunharadesert
sohl: {system: {commonSkills: [dunharlng]}}
---

## Overview {#overview}

In the desert the well rules, and with it whoever reaches it first in the right season. The Dunhara Tribes are the nomadic and half-nomadic peoples of the [[place-dunhardsrtrgn|Dunhara Desert]], perhaps a dozen great confederations and many smaller tribes who ride their seasonal circuits between the oases of the south-central reaches of the [[place-ankrscntnnt|Ankaris Continent]]. They are not one realm. Each tribe governs itself under its sheikh and its elders, and what joins them is a shared tongue, a shared faith and a shared law of the desert: welcome for the guest, ferocity for the enemy, and respect for the water every life depends on. Their seat, so far as they have one, is the oasis of [[place-ghavulavad|Ghavulavad]], where caravans hire their guides and the common council meets.

## Character

Every tribe traces its descent from an ancestor of legend, and every tribe is a web of kinship: households, lineages, clans. Relations between tribes change with the seasons. The tribe that trades with you in spring may raid you in autumn, and the only rules that never change are the [Laws of the Well]{.name data-type="lore/law"}, the duties of hospitality at oases and springs that even blood enemies keep. Two tribes at feud water their herds at the same well in turn, and neither draws a blade within sight of it.

The Dunhari are master riders and pathfinders. They know where the hidden water lies, which pastures green in which month and which sand seas swallow the careless, and they hand that knowledge down by word of mouth and guard it closely. A Dunhari guide is the most valuable thing a caravan crossing the desert can hire, and his price says so.

## The Confederations

Four confederations are the ones a caravan or a stranger meets first, three of them among the great and one among the poorest. The [[affiliation-gvndrcnfd|Gavandar]] of the northern circuits sell their lambs at the Amradi pens, eat the Kingdom's grain every winter and want its compact sworn. The [[affiliation-drkrncnfd|Darkaran]] below [[place-tahrodan|Tahrodan]] are bound together by a tally of blood the Kingdom owes them and has no way to pay. The [[affiliation-shvndcnfd|Shavend]] graze the edges of the [[place-palefloor|Pale Floor]], hold no well, and lose their own people onto the salt in the storm season. The [[affiliation-shzdcnfd|Ashazad]] water at the walled wells of [[place-khuqetmiglet|Khuqet-Miglet]] and renew a peace with the garrison of [[affiliation-empireakhlth|Au'Khelathu]] every year. Each is divided within itself as sharply as it is set against its neighbors.

## Governance {#how-it-is-ruled}

No one rules the tribes. A tribe is led by its **sheikh**, who holds his place by descent and by the consent of his elders together, and loses it when either fails. Beneath him the **householders** speak for their tents and herds, the **elders** settle what the young dispute by their memory of custom, and the **Keeper of the Feud** records blood owed and blood paid, without whom no settlement can be reckoned.

Matters that touch more than one tribe go to the **common council** at Ghavulavad. Each tribe sends delegates who may argue and may not bind, and the **Speaker of the Council**, [[being-shrnzkhnsh|Sharanaz Khonash]], keeps the peace of the meeting and the order of speaking and has no other power. The council takes its Speaker from the palm-garden families of Ghavulavad, who follow no tribe's circuit, and the delegates give the Speaker's staff only to one whom every tribe accepts. The council's offices serve the tribes in common: the **Lawkeeper** holds the customs the tribes share and arbitrates where two tribes' customs differ; the **Truce-Warden** keeps the peace at the council and the seasonal markets; the **Water-Warden** keeps the wells and pastures the tribes share and the order in which they are used; the **Host-Caller** summons the common muster when a threat concerns them all; and an **Envoy** carries the council's word to a settled power, protected by custom while he carries it.

Two bodies stand beside the council and answer to none of the sheikhs. The [[affiliation-wrrscrcldnhrtrbs|Warrior's Circle]] gathers the acclaimed warriors of every tribe at the [[place-stoneofranaz|Stone of Ranaz]] at the season-turns, and its word carries moral weight in every camp. The [[affiliation-strmcltsbzhrms|Storm Cults of Bazhrámish]] keep a practitioner in every camp of consequence, read the weather for council and warband alike, and recognize those they hold to be vessels for the storm god. A sheikh who defies either of them can do it once.

## The Kingdom's Compact {#present}

The common council's sitting at Ghavulavad turns this year on the Kingdom of Amradad. Amradi envoys offer grain and iron for escort on the roads into the Kingdom, and the offer divides the tribes along old lines. The tribes of the northern circuits, who sell their herds in Amradi markets every year and eat Amradi bread every winter, want the compact sworn. The tribes whose Keepers of the Feud carry a tally of blood the Amradi owe from past raids refuse to sit at a fire with the envoys at all. [[being-shadznkmrz|Shadezan Kamruz]], whose confederation rides more escorts than any other, accepts the compact only if his riders hold the whole road, and the smaller tribes fear his terms more than they want the grain. The Speaker keeps the order of speaking and has no power to end the argument, so each sitting takes up the compact again and binds nobody.

## History {#history}

The tribes keep their history in verse, and the poets' account is of tribes, not of a realm. Confederations gather under a strong sheikh, ride together for a generation or three and break apart, and the genealogies record each joining and each parting. The poets hold the [[affiliation-wrrscrcldnhrtrbs|Warrior's Circle]] older than any tribe of the present day, founded when wandering bands swore the Old Promise before they had territories to claim.

About 140 AF one confederation of the northern circuits stopped walking. It walled the springs of the great oases behind the shore and became the [[affiliation-kngdmmrdd|Kingdom of Amradad]], and the tribes have traded with it, married into it and held its walled wells against it since ([[lore-amradfndng|The Founding of Amradad]]). In 235 [[lore-hndrdbnnrs|the Storm of the Hundred Banners]] came round the end of the Grazian wall and crossed the desert westward. The families in its path fled ahead of it onto the garrisoned wells of [[affiliation-empireakhlth|Au'Khelathu]]'s eastern road, and some western clans raided in its wake ([[lore-eastroad|The Storm on the Eastern Road]]). The march it emptied became [[affiliation-bhumipal|Bhumipal]] about 245, and the tribes have contested the margin between their last wells and its first ones since.

Twice the Circle was asked to ride against a Dunhari tribe, about 495 against a sheikh who killed his salt-guests and about 585 against a tribe that fouled a shared well, and twice it refused under the Old Promise ([[lore-circlrefusl|The Two Refusals of the Circle]]). The common council at Ghavulavad, which binds nobody, has handled everything else that touches more than one tribe, and the compacts the Kingdom offers come before it one sitting at a time.

## Relations {#relations}

The tribes keep the [[affiliation-ashanpnthn|Ashaian faith]] and are bound to it in every rite. Toward the [[affiliation-kngdmmrdd|Kingdom of Amradad]], the settled kingdom of their own blood in the northwest, they are neither friend nor enemy: they trade with its cities, marry into its houses, admire its wealth and despise its softness. Toward the [[affiliation-cnfdrtntrzlnstts|Taruzelian States]] across the strait, kin in tongue and faith, they are partners in trade. Their rival is [[affiliation-bhumipal|Bhumipal]], the Vedyaran march kingdom at the end of the Grazian wall, whose last wells lie a two-day ride from the first Dunhari ones across a desert margin nobody holds and everybody crosses.

## Trade and Routes

The tribes hold the overland roads that run east from Taruzel and the coast of the [[place-byzariargn|Bizaria Region]] to the [[place-vedyarargn|Vedyara Region]], the one road into the subcontinent that crosses no mountain, since it passes round the western end of [[place-graznmntns|the Grazian wall]]. Every tribe lives partly on that road: tolls, guide fees and the price of protection. The rest of its living walks with it. The herds give milk, meat, wool and hides, the oases give dates, and the grain the oasis gardens cannot grow enough of is bought from the caravans and from the markets of Amradad with camels, sheep and the fees of the road. A caravan carries the goods of many owners under one escort, and responsibility for it passes from tribe to tribe as it crosses their lands. The richest tribes keep half-permanent camps at the great oases, which serve as caravanserais and market towns for the season.

## Commerce and Currency

The tribes trade almost entirely through [[lore-bartercnmy|the Barter Economy]] and through [[lore-kinhalcrdt|Kin and Hall Credit]]: livestock, goods and the obligations of kinship carry nearly every bargain, and the desert economy has never taken up coin. Foreign money reaches the tribes through the caravans—Vilérian argos from the western trade, Khelathi gezan from the south—and is valued for its metal, as a good among goods, not as currency.

## See Also

[[place-dunharargn|Dunhara Region]]
: the desert and its two countries

[[place-dunhardsrtrgn|Dunhara Desert Region]]
: the open desert the tribes range

[[place-ghavulavad|Ghavulavad]]
: the oasis seat of the common council

[[lore-dunhariclt|Dunhari]]
: the people and their customs

[[affiliation-wrrscrcldnhrtrbs|Warrior's Circle]]
: the warriors' gathering at the Stone of Ranaz

[[affiliation-strmcltsbzhrms|Storm Cults of Bazhrámish]]
: the storm-readers of the camps

[[affiliation-kngdmmrdd|Kingdom of Amradad]]
: the settled Dunhari realm

[[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the western trade terminus

[[place-khzryndsrtrgn|Khazrin Desert Region]]
: the northern neighbor

[[place-vedyarargn|Vedyara Region]]
: the eastern trade terminus, reached round the wall's end

[[affiliation-ashanpnthn|Ashaian Pantheon]]
: the faith of fire and light

[[affiliation-gvndrcnfd|Gavandar Confederation]]
: the sheep people of the northern circuits, who want the compact

[[affiliation-drkrncnfd|Darkaran Confederation]]
: the camel tribes below Tahrodan and their tally of Amradi blood

[[affiliation-shvndcnfd|Shavend Confederation]]
: the goat-herders of the Pale Floor's edges

[[affiliation-shzdcnfd|Ashazad Confederation]]
: the western clans of the Khuqet-Miglet wells

[[affiliation-trbtvrzvd|Tribe of Tevrazavad]]
: the tribe that holds the [[place-oasistvrzvd|Oasis of Tevrazavad]] and governs itself through a council

[[lore-amradfndng|The Founding of Amradad]]
: the confederation that settled

[[lore-circlrefusl|The Two Refusals of the Circle]]
: the Old Promise kept twice against a Dunhari tribe
