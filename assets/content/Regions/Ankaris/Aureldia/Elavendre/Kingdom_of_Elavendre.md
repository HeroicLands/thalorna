---
shortcode: kngdmlvndr
name: {full: Kingdom of Élavendre, demonym: Élavendrian}
type: affiliation
subType: polity
description: "Woodland kingdom of forests, music, and ancient magic—center of Elavendri culture, and the human realm with the longest contact with the Senali, who deal with it only through the Áelendan who carry."
data:
  lang: elav
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      Hereditary monarchy of the house of Kírethel, crowned at Péravel on the oath that the crown stops at the tree line, ruling the cities, farms and coast through a chancery, a treasury, royal courts and sheriffs, with the Bardic Circle and the Grove Council at its side.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          Walked past the tree line and known to the realm only as one it has excluded: owed protection by no court of the crown, no grove-elder and no house.
      - level: 1
        title: Tenant
        description: >-
          Holding land, a boat or a bed of the crown or of a house for rent and the levy, and fed by the house in a bad year.
      - level: 2
        title: Freeman
        description: >-
          Free to hold, trade and go where they will, and answerable to the royal court of the city or shire or to the grove-elder of the village.
      - level: 3
        title: Gentry
        description: >-
          Of a landed family that keeps a harper or sends a child to the art, whose descent the Colleges have not proved, so that its claim to the old blood is sung and not recorded.
      - level: 4
        title: Knight
        description: >-
          Holding land of a house or of the crown for service in arms, and owing the levy and the muster in person.
      - level: 5
        title: Noble
        description: >-
          Of a noble house whose descent the Colleges have proved, held to the stricter account of the Aureldian temples, and expected to steward its land and patronize the arts.
      - level: 6
        title: Of the First Rank
        description: >-
          Of a house counted in the first rank: its descent proved before the Colleges, artists and mages in each of the last two generations, a chair at court, and a lord's people who eat.
      - level: 7
        title: Prince or Princess of the Blood
        description: >-
          Of the blood of Kírethel and sung in its line at the feast, standing above every house in precedence and in claim to the crown, but not crowned.
      - level: 8
        title: Sovereign
        description: >-
          The crown of Élavendre, held in the house of Kírethel, from which every other standing derives and which swears at its crowning that it stops at the tree line.
    offices:
      Sovereign:
        description: >-
          Held by a Sovereign. Reigns in his or her own right from the court at Péravel, styled King or Queen as the holder is a man or a woman. Is crowned in the hall there and swears the Tree-Line oath with both hands open. The crown passes to the monarch's eldest child, son or daughter.
        heldBy: 8
      Heir:
        description: >-
          Held by a Prince or Princess of the Blood. The monarch's eldest child, son or daughter, styled Prince or Princess, who is crowned in the hall at Péravel on the monarch's death.
        heldBy: 7
      Chancellor:
        description: >-
          Held by Gentry or above. Heads the chancery, which keeps the crown's writs and the charters of its towns, its pilots and its University.
        heldBy: 3
      Treasurer:
        description: >-
          Held by Gentry or above. Heads the treasury at Péravel, which takes the toll on the river traffic through the capital, a share of every pilot's fee and the road tolls the sheriffs collect.
        heldBy: 3
      Justiciar:
        description: >-
          Held by one Of the First Rank. Heads the royal courts of the cities and shires, whose magistrates the University trains.
        heldBy: 6
      Magistrate:
        description: >-
          Held by a Freeman or above. Sits in a royal court of a city or shire. Asks first whether a complainant was warned, and hears no complaint against the tribes, none from anyone hurt at an Araelwen and none from anyone who entered sacred ground unauthorized.
        heldBy: 2
      Councilor of the Crown:
        description: >-
          Held by a Noble or above. Holds a chair at court on the royal advisory council, where the Bardic Circle's, the Grove Council's and the Order's voices are all heard.
        heldBy: 5
      Sheriff:
        description: >-
          Held by Gentry or above. The crown's officer over a shire or a coast. Tries the crown's pleas, holds the posse, and collects the levy, the road toll and the duty entered at the tally-house through clerks and reeves.
        heldBy: 3
      Coroner:
        description: >-
          Held by a Freeman or above. Holds the crown's inquest on a sudden death or a wreck within a sheriff's district.
        heldBy: 2
      Butler:
        description: >-
          Held by Gentry or above. Holds the crown's right in wine and cider and its levy on them, which his levy-clerks collect at the quay.
        heldBy: 3
      Harbor-Clerk:
        description: >-
          Held by a Freeman or above. The crown's clerk at a pilots' harbor, who counts every hull that enters with its flag, tonnage and cargo and files the count with the sheriff at Péravel.
        heldBy: 2
      Forester:
        description: >-
          Held by Gentry or above. Holds the crown's forest court at Liranel, which licenses every stem cut in the licensed belt of the inner coast and has it measured at the tally-house.
        heldBy: 3
      Admiral:
        description: >-
          Held by a Knight or above. Commands the crown's ships and coast-cutters as its supreme naval commander, through Lieutenants who keep its cutters at the harbors.
        heldBy: 4
      Lieutenant of the Admiral:
        description: >-
          Held by a Knight. Keeps the crown's cutters at one harbor, as at the mole of Sarmelis, and answers to the Admiral for the coast.
        heldBy: 4
      Castellan:
        description: >-
          Held by a Knight, named by the crown. Holds a crown fort, as Durmelen at the head of Lísere Bay, and answers to the crown for its wall, its garrison, its stores and its beacon.
        heldBy: 4
      Captain of the Border Militia:
        description: >-
          Held by a Freeman or above. A professional soldier who commands the crown's border militia.
        heldBy: 2
      Liaison to the Tribes:
        description: >-
          Held by a Freeman or above. A captain of the crown's forces who carries the crown's word to the Áelendan tribes and theirs back.
        heldBy: 2
      Royal Loremaster:
        description: >-
          Held by a Freeman or above. Keeps the scrolls the court holds and speaks for the crown's learning, and sends the crown's parties after what the scrolls describe.
        heldBy: 2
      Crown Guide:
        description: >-
          Held by a Freeman. Provided by the crown to every licensed expedition out of Liranel, and conducts it to the margins of the tribal country and back.
        heldBy: 2
  seat: beravel
  population: {actual: 1850000}
  territorial_population: {actual: 1900000}
  settlements:
    - settlement: Athrilmis
      polity: affiliation-kngdmlvndr
      location: place-ellive
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-hsehalvireth
      population: {actual: 760}
      market: local
      notes: "Hay Field. A village of the river-meadows of the Berav below Péravel, held by the House of Hálvireth, whose tenants cut the meadows for hay and graze the house's cattle on the aftermath."
    - settlement: Tarnaulde
      polity: affiliation-kngdmlvndr
      location: place-ellive
      type: village
      fortification: none
      stronghold: null
      population: {actual: 640}
      market: local
      notes: "Grain Hill. A grain village of the upper basin, which sends its harvest down to the market at Ruthelmar."
    - settlement: Omrilthon
      polity: affiliation-kngdmlvndr
      location: place-ellive
      type: village
      fortification: none
      stronghold: null
      population: {actual: 880}
      market: local
      notes: "Wool House. A weaving village of the basin, which spins the wool driven down from the hills of Áuldalon and sends its cloth to the workshops of Péravel."
    - settlement: Lánthemar
      polity: affiliation-kngdmlvndr
      location: place-ellive
      type: town
      fortification: none
      stronghold: null
      population: {actual: 2200}
      market: local
      notes: "River Town. A market town of the lower basin where the barges stop, which sells the grain and cattle of its stretch of the Berav to the capital's factors."
    - settlement: Lámaulde
      polity: affiliation-kngdmlvndr
      location: place-ellive
      type: village
      fortification: none
      stronghold: null
      population: {actual: 720}
      market: local
      notes: "Apple Hill. An orchard village of the middle basin, whose apples go by cart to the presses at Lámanis."
    - settlement: Selkemar
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: town
      fortification: none
      stronghold: null
      population: {actual: 1800}
      market: local
      notes: "Fish Town. A coastal town on a cove of Lirve, which lives on the cold western fishery and salts its catch for the wharves of Port Aelion."
    - settlement: Kerlirve
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: village
      fortification: none
      stronghold: null
      population: {actual: 460}
      market: local
      notes: "Stone Shore. A fishing village under the cliffs, whose boats are hauled up a cove too narrow for anything larger."
    - settlement: Sulmilmis
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: village
      fortification: none
      stronghold: null
      population: {actual: 340}
      market: local
      notes: "Salt Field. A village of salt pans on a drowned river-mouth, which makes the salt the coast's fish is cured in."
    - settlement: Ryedaulde
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: village
      fortification: none
      stronghold: null
      population: {actual: 400}
      market: local
      notes: "Red Hill. A village on the cleared ground behind the cliffs, which grows woad and gathers the coastal lichens for the dyers of Éllive."
    - settlement: Saldyelve
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: village
      fortification: none
      stronghold: null
      population: {actual: 320}
      market: local
      notes: "Timber Fold. A woodcutters' village of the licensed belt at the margin of Siralonke, whose every stem is measured at the tally-house at Liranel."
    - settlement: Yelnaulde
      polity: affiliation-kngdmlvndr
      location: place-lirve
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-hsekardeth
      population: {actual: 360}
      market: local
      notes: "Yew Hill. One of the estates of the House of Kardeth, inland of Port Aelion on the road toward Elanmere."
    - settlement: Auldemar
      polity: affiliation-kngdmlvndr
      location: place-auldalon
      type: town
      fortification: palisade
      stronghold: null
      population: {actual: 1600}
      market: local
      notes: "Hill Town. A ditched market town on a drove road west to Éllive, where the wool and cattle of its valleys are gathered for the drove."
    - settlement: Gerdyelve
      polity: affiliation-kngdmlvndr
      location: place-auldalon
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 540}
      market: local
      notes: "Metal Fold. An iron village of the hills, whose bloomeries smelt the ordinary iron of Áuldalon that arms the kingdom."
    - settlement: Hendyelve
      polity: affiliation-kngdmlvndr
      location: place-auldalon
      type: village
      fortification: none
      stronghold: null
      population: {actual: 280}
      market: local
      notes: "Fire Fold. A charcoal village of the lower slopes, which burns their timber for the bloomeries."
    - settlement: Drunilmis
      polity: affiliation-kngdmlvndr
      location: place-auldalon
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 320}
      market: local
      notes: "Pony Field. A palisaded village that breeds the hill ponies sold across Aureldia for baggage and border patrol."
    - settlement: Omruthon
      polity: affiliation-kngdmlvndr
      location: place-auldalon
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 460}
      market: local
      notes: "Sheep Ford. A village of clustered steadings at a ford of a drove road, whose stock grazes within a day's drive of its palisade."
    - settlement: Mirlagorth
      polity: affiliation-kngdmlvndr
      location: place-morthalmrch
      type: village
      fortification: none
      stronghold: null
      population: {actual: 240}
      market: local
      notes: "High Steading. One of the hill steadings of the Morthal March above the bay road, whose families feed the riders of the Morthal Watch."
    - settlement: Selkalthon
      polity: affiliation-kngdmlvndr
      location: place-lisere
      type: village
      fortification: none
      stronghold: null
      population: {actual: 500}
      market: local
      notes: "Fish House. A fishing village of the Lísere shore, set back from the shingle, with its boats drawn up where they can be got away."
    - settlement: Herselthon
      polity: affiliation-kngdmlvndr
      location: place-lisere
      type: village
      fortification: none
      stronghold: null
      population: {actual: 380}
      market: local
      notes: "Pine House. A village of the coastal forest that cuts timber and boils pitch for the shipyards."
    - settlement: Ilmirve
      polity: affiliation-kngdmlvndr
      location: place-lisere
      type: village
      fortification: none
      stronghold: null
      population: {actual: 440}
      market: local
      notes: "Shore Field. A farming village of the low ground behind the shore, which sends its men up to the fort at Durmelen when the levy rolls call its turn."
    - settlement: Dulnilmis
      polity: affiliation-kngdmlvndr
      location: place-sorvanda
      type: hamlet
      fortification: none
      stronghold: null
      holder: affiliation-hseveldarin
      population: {actual: 90}
      market: local
      notes: "Lake Field. The lake-shore farms of the House of Véldarin below its hall at Elanmere, let to tenants."
    - settlement: Karnalthon
      polity: affiliation-kngdmlvndr
      location: place-sorvanda
      type: village
      fortification: none
      stronghold: null
      population: {actual: 280}
      market: local
      notes: "Cheese House. A village of the high pasture at the foot of the mountains, whose cheeses come down to the autumn fairs."
    - settlement: Gerkerlon
      polity: affiliation-kngdmlvndr
      location: place-sorvanda
      type: hamlet
      fortification: none
      stronghold: null
      population: {actual: 90}
      market: local
      notes: "Metal Cave. A mining hamlet at the fringe of the mountains, worked on ground released by arrangement with the tribes."
  economy: [lore-vylrncrncy, affiliation-danvar, affiliation-tevran]
  lore: [humanflk]
  parents: []
  relations:
    arldnpnthn: aligned
    aelndntrbs: aligned
    alndnwrdns: aligned
    ordoarcanis: rival
    panepistmm: rival
    vylarinmpr: unaligned
  packFolder: elavendre
sohl: {system: {commonSkills: [elvndrlng]}}

# terran_analog: "Northern France and Switzerland—the Pelwar kingdom proper, with Senali diplomatic relations."
---

## Overview

The Kingdom of Élavendre is one of the oldest continuously governed realms in the western part of the [[place-ankrscntnnt|Ankaris Continent]], predating the [[affiliation-vylarinmpr|Vilérian Empire]] by centuries ([[lore-firstcrown|The First Crowning of Élavendre]]). It was never fully conquered by the empire—Vilérian legions penetrated the outer territories but the deep forests and the strange powers that dwell within them proved impossible to subdue. The empire settled for a tributary relationship that allowed Élavendre to maintain its own laws, customs, and ruling line ([[lore-elvtribute|The Tribute of Élavendre]]). The kingdom holds the land of [[place-elavendre|Élavendre]].

## Government

The monarch of Élavendre rules with the counsel of two ancient institutions: [[affiliation-bardicolgs|The Bardic Colleges]] (the Bardic Circle) and the [[affiliation-groveconcl|Grove Council]]. The Bardic Circle is the kingdom's memory and conscience—bards are historians, lawmakers, diplomats, and (when necessary) the voice of public opinion expressed in song and satire that can make or break a ruler's reputation. The Grove Council is a body of grove-elders and wise-women who advise on matters touching the natural and supernatural worlds, which in Élavendre is nearly everything.

This system produces governance that is slow, deliberate, and deeply attuned to tradition. Decisions of consequence are debated at length, with attention to precedent, prophecy, and the counsel of [[lore-faecourts|the fae courts]]. The Élavendri count the slowness a virtue.

## The Crown

The crown is held by the [[affiliation-hsekirethel|House of Kírethel]], which the Bardic Circle chose when the line of Orethan, the house of the First Crowned, ended without an heir ([[lore-sorvandaclose|The Sórvanda Closing]]). The reigning monarch is [[being-aurenthekir|Queen Áurenthe Kírethel]], who reigns in her own right from the court at [[place-beravel|Péravel]], and her heir is her only son, [[being-ielaraskir|Prince Yélaras]].

The crown is one office, the Sovereign's, and its holder is styled King or Queen as the holder is a man or a woman; the heir is styled Prince or Princess the same way. The crown passes to the monarch's eldest child, son or daughter. Every monarch is crowned in the hall at Péravel, stands bareheaded through [[lore-treelinelay|the Lay of the Tree Line]], and swears that the crown stops at the tree line ([[lore-firstcrown|The First Crowning of Élavendre]]). When a line ends without an heir, the Bardic Circle chooses the next monarch from a house whose descent the Colleges have proved. Below the royal house stand the noble houses, each with its proof, among them the [[affiliation-hsehalvireth|House of Hálvireth]] of the river-meadows below the capital.

## The Crown's Officers {#officers}

The crown rules the cities, the farms and the coast through its officers. The chancery issues its writs and charters, the treasury at [[place-beravel|Péravel]] takes the river toll and a share of every pilot's fee, and the royal courts of the cities and shires sit under magistrates, the University's graduates, who ask first whether a complainant was warned. The crown's sheriffs hold its pleas and collect what the shires owe, the Butler holds its right in wine and cider, and the crown's forest court at [[place-liranel|Liranel]] licenses the cutting of the inner coast's timber.

The great officers sit at Péravel. [[being-hlvlnsrdlnd|Hálvilon Sérdalnde]] is Chancellor, [[being-nsvrskelvas|Ánsevirsa Kélvasende]] is Treasurer, and [[being-nyevrnsmrth|Lady Nyevarne Sémrothende]], of a house of the first rank, is Justiciar over the royal courts, where magistrates such as [[being-ilseviletirv|Ílsevile Tírvalnde]] at Valdun sit. [[being-urthvnossln|Úrthaven Ósselnde]] is the Butler, and [[being-thrndlsrnd|Thaurand Lísernde]] holds the forest court at Liranel as Forester. [[being-taerenhalvir|Teiren of Hálvireth]] holds a chair on the royal council as a Councilor of the Crown. [[being-aelithraenewyn|Áelithra Énevin]] is the Royal Loremaster at court.

Each of the four quarters has its sheriff. [[being-irvlhrsnd|Írvale Háresende]] is sheriff of Éllive, with her hall at Péravel. [[being-trvlulmrnd|Tírvale Úlmernde]] is sheriff of Lirve, at [[place-portaelion|Port Aelion]]. [[being-lotrenilther|Lotren Ílthernde]] is sheriff of Áuldalon, at [[place-valdun|Valdun]], and [[being-saltenelarve|Salten Elarven]] is sheriff of Lísere, with his hall at [[place-sarmelis|Sarmelis]], where [[being-olthemrlnth|Olthe Mórlineth]] is the coroner of the shore. The harbor-clerk at [[place-sirlathen|Sirlathen]] is [[being-adrlslrth|Adrila Salreth]].

[[being-tenralsaltha|Captain-Commander Tenral Salthar]] commands the crown's ships as Admiral, and his Lieutenant [[being-hrsndothrl|Háresand Othral]] keeps the cutters at Sarmelis. [[being-morenothral|Moren Othral]], a knight, holds [[place-durmelen|Durmelen]] as its Castellan. [[being-elenorthaurn|Captain Élenor Thaurnde]] commands [[affiliation-brdrmltia|the border militia]], [[being-chenirahares|Captain Chénira Háresende]] is the crown's liaison with the tribes, and [[being-lenirasrdln|Lénira Sérdalnde]] is among the crown's guides at Liranel.

The Áelendan Wardens hold no office of the crown. They answer to the tribes, the crown recognizes their authority over the sacred ground, and no royal court hears a complaint against the tribes. The crown's guides out of Liranel take licensed expeditions to the margins of the tribal country and no further.

## Character

In Élavendre encounters with fae beings are not legend: they are a routine hazard (and an occasional blessing) of daily life.

## The Thordimalon in Élavendre {#present}

The [[affiliation-ordoarcanis|Thordimalon]] maintains a substantial and deeply entrenched presence in Élavendre. The [[affiliation-univperavel|University of Péravel]], the largest [[affiliation-panepistmm|Epistémion]] campus outside of Viléria itself, dominates the intellectual life of the capital. Multiple Zulen (fellowship) chapterhouses stand on the university grounds, and the Order's scholars, administrators, and agents have been part of urban Élavendri society for centuries. In [[place-beravel|Péravel]] and the kingdom's other major towns, the Order wields influence that equals or exceeds that of the Bardic Circle and Grove Council—its schools educate the children of the nobility, its scholars advise the courts, and its patron networks reach into every significant merchant house and noble family.

This was not achieved by conquest. The Vilérian legions that failed to subdue the deep forests nevertheless established the tributary relationship that opened a diplomatic channel, and the Order exploited it with characteristic patience. Where soldiers could not go, scholars could. The Epistémion (the Academy) offered education, administrative expertise, and the prestige of the most learned institution in western Ankaris. Noble houses that traded with the Empire, that sought imperial favor, that wanted their children educated to the highest standard—these became the Order's natural allies. Over generations, the chapter houses grew from modest scholarly outposts into the institutional pillars they are today.

### The Struggle for the Soul of Élavendre

The result is a kingdom at war with itself—not by sword, but by influence, prestige, and competing claims to authority over the supernatural.

In the cities, the Order and the traditional institutions—the Bardic Circle and the Grove Council—maintain a veneer of civilized coexistence. They attend the same court functions, sit on the same royal advisory councils, and address each other with elaborate courtesy. Beneath this surface, they can barely contain their mutual contempt. The Order views the Bardic Circle as sentimental antiquarians clinging to folk superstition, and the Grove Council as dangerously naive custodians of powers they do not properly understand. The Bardic Circle and Grove Council, for their part, regard the Order as arrogant colonizers who reduce the living magic of Élavendre to dead theory in service of a foreign empire's ambitions. Both sides believe they are fighting for the soul of the kingdom, and both sides are probably right.

The monarchy navigates this rivalry with varying degrees of skill. A wise monarch plays the factions against each other, using the Order's administrative resources and diplomatic connections while relying on the Bardic Circle's popular legitimacy and the Grove Council's knowledge of the fae. A weak monarch becomes a puppet of whichever faction gains the upper hand. The current balance is precarious: a significant shift in royal favor could tip the kingdom toward one side or the other.

### Beyond the City Walls

Outside the urban centers, the conflict loses its veneer of civility entirely. The Order's agents—scholars, surveyors, and operatives of [[affiliation-sekran|The Arcane Inquisition]] (the Sekran)—probe constantly into the rural territories, seeking to map, catalog, and ultimately control the fae-touched landscapes that make Élavendre so magically rich. They investigate sacred groves, attempt to study the thin places, collect specimens, and recruit informants among the rural population. Much of this work is conducted in secret, under the cover of academic research or the guise of traveling scholars.

The Bardic Circle, the Grove Council, and above all the [[lore-aelendnppl|Áelendan]] work relentlessly to counter these incursions. Order surveyors who venture too deep into the forests sometimes do not return. Research camps are found abandoned, notes scattered, equipment destroyed. Informants recant or vanish. The [[affiliation-alndnwrdns|Áelendan Wardens]] regard Order intrusions into sacred territory as violations of the oldest pacts of the land, and they respond accordingly—with warnings first, and with lethal force when warnings are ignored. The Order publicly deplores these "incidents" as barbarism; privately, it tallies its losses and sends more agents.

### The Crown and the Araelwen

What the Order most wants beyond the walls is the [[lore-aralwen|Araelwen]], the sacred thin places of the mountains and deep forests, and the crown stands squarely between the Order and the [[lore-aelendnppl|Áelendan]] over them. Every monarch swears at the crowning that the crown stops at the tree line ([[lore-firstcrown|The First Crowning of Élavendre]]), and the Araelwen lie beyond it. The crown recognizes the Wardens' authority over them, its magistrates hear no complaint from anyone hurt at one, and it cannot govern the interior at all except through Wardens who answer to the tribes.

It also licenses the Order to survey, receives its scholars at court and gives its expeditions guides. The guides lead nowhere that matters, and the Order answers by **hiring mercenaries and guards** to protect the scholars it sends past them. The crown neither forbids the hiring nor asks where the guards go. [[being-aurenthekir|Queen Áurenthe]] keeps the balance as her house has always kept it, warm to the Order inside the walls and guided beyond them. [[being-ielaraskir|Prince Yélaras]], schooled by the Order, says in company that the old blood and the Order's books are not enemies, and the Áelendan hear in that the thing they count as the real offense: the kingdom's permission for the Order, more than any single theft from an Araelwen.

The rural population is caught between these forces. Most commoners respect the old traditions and distrust the Order's intentions, but the chapter houses also provide what the traditional institutions cannot always match: education, healing and legal scholarship. A village that turns away the Order's traveling scholars may find itself without access to the medical and administrative resources those scholars quietly provided.

## The Áelendan

The kingdom shares its territory with the Áelendan—the People of the Pact—tribal communities in the mountainous interior who maintain the old ways of the original Pelwar settlers. The Áelendan are the ancestor people from whom the Élavendri descend, and the crown recognizes their sovereignty over their [[place-alndntrblnds|tribal lands]] by ancient law. The nobility of Élavendre hold the Áelendan in high regard, and many noble houses claim Áelendan ancestry as a mark of prestige.

The [[affiliation-alndnwrdns|Áelendan Wardens]]—guardians of the sacred sites, particularly those connected to the fae—operate independently within the kingdom's borders with the full sanction of the crown. Their jurisdiction over the mountain sanctuaries and deep forest shrines is unchallenged.

## Holdings {#holdings}

The crown holds the four lowland and coastal quarters of the land, [[place-ellive|Éllive]], [[place-lirve|Lirve]], [[place-auldalon|Áuldalon]] and [[place-lisere|Lísere]], through its sheriffs and royal courts, and the town of [[place-elanmere|Elanmere]] at the foot of [[place-sorvanda|Sórvanda]]. The capital, [[place-beravel|Péravel]], is its seat. The [[place-alndntrblnds|Áelendan Tribal Lands]] are the tribes', and the three [[lore-flksenali|Senali]] enclaves are their own.

Below the crown stand bodies that govern their own ground under it:

- [[affiliation-twncnclprtaln|The Town Council of Port Aelion]], the freemen and older families of the chief harbor.
- [[affiliation-sarmelisconcl|The Quay Council of Sarmelis]], the boat-masters who hold the bay's one harbor.
- [[affiliation-beaconfamlys|The Beacon Families]], the lines that keep the lamps of the Lísere shore.
- [[affiliation-durmelengrsn|The Garrison of Durmelen]], the crown's fort at the head of Lísere Bay under its Castellan.
- [[affiliation-morthalwtch|The Morthal Watch]], which holds the bay road through [[place-morthalmrch|the Morthal March]].
- [[affiliation-brdrmltia|The Border Militia]], the crown's sworn companies and the levy.
- [[affiliation-thrglnklps|The Thárgalon of Kélpasi]], the council of hearth-heads of a hill village of Áuldalon.

The noble houses hold their seats of the crown: the royal [[affiliation-hsekirethel|House of Kírethel]] at Péravel, the [[affiliation-hsehalvireth|House of Hálvireth]] in the river-meadows below it, the [[affiliation-hsekardeth|House of Kardeth]] at [[place-cardeth|Kardeth]] in Lirve, and the [[affiliation-hseveldarin|House of Véldarin]], a house of border service, at [[place-elanmere|Elanmere]].

## Commerce and Currency

The Kingdom of Élavendre uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The kingdom is a post-imperial commonwealth member—it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

The lowland houses of the Berav basin acclaimed Táldoren of the house of Orethan as the first king about 560 BF, and he swore at Ésalosa that the crown stops at the tree line ([[lore-firstcrown|The First Crowning of Élavendre]]). When the legions came into the hills of Áuldalon, Queen Réidane of Orethan treated at Valdun and bought the kingdom's law and line with a yearly tribute in silver ([[lore-elvtribute|The Tribute of Élavendre]]). The line of Orethan ended without an heir, the Bardic Circle chose Hóuradel of the [[affiliation-hsekirethel|House of Kírethel]], and his workings above the tree line were closed by the Wardens about 240 AF ([[lore-sorvandaclose|The Sórvanda Closing]]). The tribute lapsed with [[lore-crownssettle|the Settlement of the Crowns]] about 539 AF, and the kingdom stood free of the Empire's treasury and inside its trade.

In the century since, the monarchs of Kírethel kept the balance their house had set: the Order's scholars were taken into the University, the chancery and the courts, and the crown kept the tree line. The Order went on asking for the interior and was given guides who showed it nothing, and it began sending its scholars past them with hired guards, and the crown neither forbade the hiring nor asked where the guards went. [[being-aurenthekir|Áurenthe Kírethel]] was crowned in the hall at Péravel about 618 AF, at thirty, on her father's death, and stood bareheaded through the Lay of the Tree Line as every monarch before her. Her son [[being-ielaraskir|Yélaras]] was born the year before her crowning. He was sent to the University at twelve and came back to court at twenty with friends among its fellows, and the House of Kírethel holds the crown under a queen who keeps the balance and an heir who doubts it.

### Reigns {#reigns}

The monarchs of Élavendre as the histories name them. Where a monarch, a house or a year is not recorded, the row says so.

| Monarch                                  | Reign                                                                                                             | Source                                                  | Standing      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------- |
| Táldoren of Orethan                      | acclaimed the first king about 560 BF; end not recorded                                                           | [[lore-firstcrown\|The First Crowning of Élavendre]]    | attested      |
| not recorded                             | the kings of Orethan after Táldoren                                                                               | [[affiliation-hsekirethel\|House of Kírethel]]          | not recorded  |
| Réidane of Orethan                       | queen during the legion's war of about 86 to 91 AF; accession and end not recorded                                | [[lore-elvtribute\|The Tribute of Élavendre]]           | attested      |
| not recorded                             | the monarchs of Orethan after Réidane, until the line ended without an heir; the year it ended is not recorded    | [[lore-sorvandaclose\|The Sórvanda Closing]]            | not recorded  |
| Hóuradel of Kírethel                     | chosen by the Bardic Circle when the line of Orethan ended; reigning about 240 AF; accession and end not recorded | [[lore-sorvandaclose\|The Sórvanda Closing]]            | reconstructed |
| not recorded                             | the monarchs after Hóuradel                                                                                       | —                                                       | not recorded  |
| Thélmoren                                | king during the burning of the north shore, 439 to 450 AF; house, accession and end not recorded                  | [[lore-northshorefire\|The Burning of the North Shore]] | attested      |
| not recorded                             | the monarchs after Thélmoren                                                                                      | —                                                       | not recorded  |
| name not recorded, Áurenthe's father     | to his death about 618 AF; accession not recorded                                                                 | [[affiliation-hsekirethel\|House of Kírethel]]          | attested      |
| [[being-aurenthekir\|Áurenthe Kírethel]] | crowned about 618 AF, at thirty, on her father's death                                                            | [[affiliation-hsekirethel\|House of Kírethel]]          | attested      |

## Hooks {#hooks}

- **The guides and the guarded.** The queen grants an Order expedition guides out of [[place-liranel|Liranel]] at once, and the expedition has quietly hired guards to go where the guides do not. She wants to know where it means to go.
- **A complaint the court does not hear.** A noble house's son, hired as a guard by the Order, comes back from an [[lore-aralwen|Araelwen]] with a Warden's arrow in him, and his father petitions the magistrates, who ask only whether he was warned. The court gives him no judgment, so the father looks for other roads to the queen. He can try the Order's patrons, a Councilor of the Crown, or a bard willing to satirize the Wardens at court.
- **The proved houses.** Yélaras is the queen's only child. If the line of Kírethel ended, the Bardic Circle would choose the next monarch from the houses whose descent the Colleges have proved. The houses that hope for that choice court the bards who keep the proofs.
- **The prince's friends.** Yélaras's friends at the University are planning a survey of the thin places for the summer, and he means to go with them.

## See Also

[[place-elavendre|Élavendre]]
: Regional overview

[[place-eilwith|Eilwìth]]
: Cultural cousin across the water

[[affiliation-arldnpnthn|Aureldian]]
: Formal pantheon (layered with older traditions)
