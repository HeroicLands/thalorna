---
shortcode: kingdomlgn
name: {full: Kingdom of Malagna, nord: [malagna]}
type: affiliation
subType: polity
description: "Frost-realm of the far north, land of ice and stone—austere kingdom of hard men and women, surviving in one of the harshest climates on Ankaris."
data:
  templatePriority: null
  english: {demonym: "Malagnan", reading: "muh-LAG-nun"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: Hereditary monarchy in which the shipyards of Gnarthborg weigh as much as the levy, and the law reaches the farms through Málstead.
    ranks:
      - level: 0
        title: Niding
        lore: nidingrnk
        description: >-
          Cast beyond the ting's protection for an offense no wergild settles: killing him draws no penalty, and any hall that shelters him answers to the assembly for it.
      - level: 1
        title: Thrall
        lore: thrallrnk
        description: >-
          Owned outright rather than born free, owing his master labor itself rather than rent, and barred from bearing arms or being heard at the ting.
      - level: 2
        title: Lidmadur
        lore: lidmadurrnk
        description: >-
          Free but answering through a following rather than a clan—a freed thrall still bound to his former master, a hall-less dreng, or a settled outsider—so his word carries no weight on the assembly's floor.
      - level: 3
        title: Bundi
        lore: bondirnk
        description: >-
          Holds his own odel land by inheritance rather than a lord's grant, bears arms, and speaks at the ting in a ruling that binds the jarl over him as much as any free man.
      - level: 4
        title: Hringberi
        lore: hringberirnk
        description: >-
          Given a named seat by a hall—at the lord's table, the high seat, or the door nearest the fell—and heard before a common bundi when the hall is deciding.
      - level: 5
        title: King
        lore: konungrnk
        description: >-
          Chosen from the royal clans and acclaimed at the ting, holding the realm on the assembly's continuing consent; that same assembly can refuse to hand his arm-ring back.
    offices:
      Jarl:
        description: >-
          Holding a named province of the king, commanding its levies and answering for its dues. Held by a Hringberi.
        heldBy: 4
      Hersvald:
        description: >-
          Answers for a named district, leading its men to the muster and speaking for them at the ting. Held by a Bundi or a Hringberi.
        heldBy: 3
      Lawspeaker:
        description: >-
          Keeper of the law in memory, who recites it at the assembly and declares what it is. Held by a Bundi or a Hringberi.
        heldBy: 3
      Hirvstjori:
        description: >-
          The king's marshal, commander of his household men and master of the muster. Held by a Hringberi.
        heldBy: 4
      Buvordur:
        description: >-
          Steward of a royal estate, answerable for its yield and for the king's rights within it; the same office seats the hall's honored old at Veturnetur. Held by a Hringberi.
        heldBy: 4
      Hringvordur:
        description: >-
          Keeper of the rings the king gives, his tribute and the silver of his hall. Held by a Hringberi.
        heldBy: 4
      Merkberi:
        description: >-
          Bearer of the king's standard in battle, a post of the highest honor and shortest life. Held by a Hringberi.
        heldBy: 4
      Skald:
        description: >-
          Court poet, whose verse is the realm's memory and whose praise or scorn makes reputations; the standing behind the post belongs to the Skalds' Circle. Held by a Hringberi.
        heldBy: 4
      Hirvman:
        description: >-
          Sworn man of the king's household troop, fed at his table and bound to his person, and raised by that oath to Hringberi. Held by a Hringberi.
        heldBy: 4
      Landvordur:
        description: >-
          The king's reeve in a district, collecting his dues and holding his courts, at Málstead's marked stone among them. Held by a Hringberi.
        heldBy: 4
      Skipstjori:
        description: >-
          Master of a ship from the Gnarthborg yards, commanding her crew at sea and answering for her in the levy. Held by a Bundi or a Hringberi.
        heldBy: 3
      Harbor-reeve:
        description: >-
          Keeper of a haven, collecting its tolls and brokering disputes with foreign factors on its wharves. Held by a Bundi or a Hringberi.
        heldBy: 3
  seat: gnarthborg
  population: {actual: 340000}
  territorial_population: {actual: 340000}
  economy: [lore-vylrncrncy, lore-bartercnmy, lore-kinhalcrdt]
  lore: [nordheimnclt]
  parents: []
  relations:
    asguardian: aligned
    kngdmnrdhm: rival
    kingdmnrgd: unaligned
    kingdmtrgd: unaligned
    kngdmvthgrd: unaligned
    kngdmlvndr: unaligned
  packFolder: malagna
  events:
    - id: hlurthann1
      when: ~400
      kind: accession
      depth: region
      sources: [lore-nordkinwars, lore-mlgnahstry]
      summary: >-
        Hlurthann I, the younger son of the king who drowned at Skalfvatan, is king of Malagna. He turns the kingdom from the contested north to the western trade, the Hlurthidrok name themselves from him, and he reigns until about 443.
      standing: attested
      follows:
        - event: lore-nordkinwars#skalfvatan
          how: caused
          note: the crown passed to Gnirthorv's younger son after the king went through the ice
      unresolved:
        - whether Hlurthann I took the crown at his father's death in 386 or about 400, which the histories leave open
    - id: hlurthann2
      when: ~520
      kind: accession
      depth: local
      sources: [lore-mlgnahstry]
      summary: >-
        Hlurthann II takes the crown of Malagna. He marries the crown's daughters into the island families of Kalipsa, and reigns until about 552.
      standing: attested
    - id: gnaldrorv
      when: ~552
      kind: accession
      depth: region
      sources: [lore-mlgnahstry]
      summary: >-
        Gnaldrorv, Hlurthann II's son, takes the crown of Malagna. In his reign the Málstead wergild splits the Grimvar and the Hrafanvar and he chooses neither, and he reigns until about 582.
      standing: attested
    - id: hlurthann3
      when: ~606
      kind: accession
      depth: region
      sources: [lore-mlgnahstry, being-knghlrthni]
      summary: >-
        Hlurthann III is acclaimed king of Malagna. He is the present king, aging, with no heir the ting has acclaimed.
      standing: attested
      who: [{ref: being-knghlrthni, role: ruler}]
sohl: {system: {commonSkills: [nordmalng]}}
---

## Overview

"Run your hand down that keel," a master shipwright at [[place-gnarthborg|Gnarthborg]] tells the Vilérian buyer he is walking along the slip, "and then ask me how it was cut." The buyer asks. The shipwright smiles and shows him the next hull. "Look at anything in this yard you like," he says later. "The clans that work here have never given up a hull's lines or a keel's proportions to a stranger, and your price is not the first one offered."

The Kingdom of Malagna holds the land of [[place-malagna|Malagna]], and its crown is held by [[being-knghlrthni|King Hlurthann III]], acclaimed at the ting and seated at Gnarthborg. About 340,000 people live under him. Of all the [[lore-nordheimnclt|Nordmen]] realms, Malagna has the most contact with the western kingdoms and the most trade with the cultures of the [[place-midhalnrgn|Midhalión Region]]. Its sailors are explorers and merchants as much as raiders, and Malagnan longships have reached the furthest shores of the known world. An outsider knows it for its longships, the finest in the north.

## How Malagna Is Ruled

Malagna keeps the same law as its sister kingdoms: a crown that the ting can take back. Hlurthann III was acclaimed at the ting like every king before him and answers to the same assembly for every arm-ring he is handed back. He sits with the other four kings on [[place-domsey|Domsei]], and four [[lore-jarlrnk|jarls]]' seats stand behind his.

Below the king, a jarl holds a province by his grant, a [[lore-hersvaldrnk|hersvald]] answers for a district by its consent, and a bundi holds his odel land by inheritance. A _landvordur_ collects the king's dues and holds his courts, and in every haven a _harbor-reeve_ takes the tolls and settles disputes on the wharves. At Gnarthborg that second office is a diplomat's job as much as a collector's: the town's hersvaldar and harbor-reeves spend as much of their working lives brokering a toll dispute with a foreign factor as they do mustering men for the king.

"The king has the hall and the levy," the shipwright says. "The yards have the keels." A shipwright's skill is the one thing in the kingdom a hersvald's levy cannot muster by force, so a crown that leans too hard on one clan's yards risks a strike it has no way to compel. Hlurthann III does not try to rule Gnarthborg the way he rules the rest of Malagna.

Law reaches the farms through [[place-malstead|Málstead]]. When Gnarthborg's own ting is not sitting, a dispute from the western farms is heard at a marked stone in Málstead's market square before whichever Lawspeaker is riding circuit that season. A verdict given there binds until a losing party appeals it to the king's own ting.

## The Royal Line

Malagna's kings come from the [Hlurthidrok]{.name data-type="affiliation/lineage"}, who reckon their line from [Hlurthann I]{.name data-type="being/npc"} and not from the king before him. That king, [Gnirthorv]{.name data-type="being/npc"}, took the host across the frozen border lake of [[place-skalfvatan|Skalfvatan]] in 386 and went through the ice with eleven hundred men, and his arm-ring is still under it ([[lore-nordkinwars|The Kin-Wars]]).

### Reigns

| King                                        | Reign                                    | Remembered for                                                                                                                                                         | Source                                                | Standing      |
| ------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------- |
| Not recorded                                | from the acclamations, around 180 to 210 | Malagna's first king, who sat on Domsei in 207, and the kings after him are not named                                                                                  | [[lore-nordfirstsit\|The First Sitting on Domsei]]    | —             |
| Gnirthorv                                   | not recorded to 386                      | Took the host across the frozen lake of Skalfvatan and went through the ice                                                                                            | [[lore-nordkinwars\|The Kin-Wars]]                    | single source |
| Hlurthann I                                 | about 400 to 443                         | His younger son, who turned the kingdom to the western trade after Skalfvatan and built the hulls of [[lore-southrnfleets\|the Southern Fleets]] in Gnarthborg's yards | [[lore-mlgnahstry\|Histories and Legends of Malagna]] | attested      |
| Not recorded                                | about 443 to 520                         | —                                                                                                                                                                      | —                                                     | —             |
| [Hlurthann II]{.name data-type="being/npc"} | about 520 to 552                         | Married the crown's daughters into the island families of [[affiliation-calypsa\|Kalipsa]]                                                                             | [[lore-mlgnahstry\|Histories and Legends of Malagna]] | attested      |
| [Gnaldrorv]{.name data-type="being/npc"}    | about 552 to 582                         | Would not choose between the [[affiliation-grimvar\|Grimvar]] and the [[affiliation-hrafanvar\|Hrafanvar]] when the Málstead wergild split them                        | [[lore-mlgnahstry\|Histories and Legends of Malagna]] | attested      |
| Not recorded                                | about 582 to 606                         | —                                                                                                                                                                      | —                                                     | —             |
| [[being-knghlrthni\|Hlurthann III]]         | from about 606                           | The present king                                                                                                                                                       | [[lore-mlgnahstry\|Histories and Legends of Malagna]] | attested      |

Other notes say the crown passed to Gnirthorv's younger son, or to the line of Hlurthann I, right after the ice of 386, with no year after it: [[lore-nordkinwars|The Kin-Wars]] has "the crown passes to Gnirthorv's younger son, Hlurthann I" and "His younger son, Hlurthann I, took the crown", [[lore-hstrynrdlnds|The History of the Nordlands]] has "Malagna's crown passed to Gnirthorv's younger son", and the [[affiliation-grimvar|Grimvar]] and [[affiliation-hrafanvar|Hrafanvar]] notes both have "Malagna's crown passed to the line of Hlurthann I after the ice at Skalfvatan in 386". The histories of Malagna and the kingdom note give about 400, so whether he took the crown in 386 or about 400 is left open.

Hlurthann III is aging and has no acclaimed heir. The ting will choose among the Hlurthidrok when he dies, and the Grimvar and the Hrafanvar each mean to be the clan whose candidate it chooses.

## Two Clans and One Quarrel

Malagna's two great clans, the [[affiliation-grimvar|Grimvar]] and the [[affiliation-hrafanvar|Hrafanvar]], remember one broken settlement differently, and the difference runs beneath the kingdom's present division. It began three generations ago with a killing in a Gnarthborg shipyard, and the peace a priest of [[affiliation-frodvin|Frodvin]] sought by walking between [[place-braldheim|Braldheim]] and Málstead did not settle it. It is remembered as the Málstead wergild. The Grimvar keep [[miscgear-crwnwyrm|the Crown of the Wyrm]] in a howe at Braldheim, and the Hrafanvar say that fear, not piety, keeps their rivals from wearing it. [[lore-mlgnahstry|Histories and Legends of Malagna]] gives each side its account.

## The People and Their Ports

Malagna's western trade gives it a more cosmopolitan character than its sister kingdoms. The kingdom lies east of [[place-nordheim|Nordheim]], but its ships sail west, to [[place-elavendre|Élavendre]], [[place-eilwith|Eilwìth]] and [[place-calypsacity|Kalipsa]], and have done so for as long as Gnarthborg has had yards. Malagnan traders deal regularly with [[place-elavendre|Élavendrian]] and [[place-eilwith|Eilwìthan]] merchants, the merchant households of Gnarthborg keep standing arrangements with foreign traders that a more insular eastern kingdom would never tolerate, and the kingdom's port towns host small communities of foreign traders. The exposure has softened some of the harsher edges of Nordmen culture. Malagna's people are still warriors and sailors, and they are diplomats and deal-makers too.

The land shows the same range. Gnarthborg's forges run on charcoal that Braldheim's homesteads cut, bank and burn down slow through the long nights. Málstead is the second-busiest market in the kingdom, and it holds that rank by default, because the law sits there. [[place-hvalgvik|Hvalgvík]] holds a bay that gives shelter in any wind. [[place-glarvey|Glarvei]] is an island holding whose roofs are its hersvald's pride, and [[place-dvilgborg|Dvilgborg]] is the garrisoned height where recruits learn to keep a watch that does not sleep.

## Relations

Malagna trades with Élavendre, with the northern communities of Eilwìth, and occasionally with [[place-salkhalon|Salkalon]] and the ports of the [[place-vylarianse|Vilérian Sea]]. Its dealings with the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]] are fraternal and competitive at once: the two kingdoms have long vied for dominance among the Nordmen. Malagna's western orientation sometimes puts it at odds with the more insular eastern kingdoms. The [[affiliation-kingdmnrgd|Kingdom of Norgaad]], the [[affiliation-kingdmtrgd|Kingdom of Targud]] and the [[affiliation-kngdmvthgrd|Kingdom of Vithgard]] stand neither with Malagna nor against it.

## Commerce and Currency

Malagna strikes no coin. Where a deal is made in money, the money is [[lore-vylrncrncy|Vilérian]] (Solden, Ardin and Bit), and no chapter of [[affiliation-danvar|the Danvar]] operates in the [[place-nrdlndsrgn|Nordlands]]. Vilérian paper is _not_ honored: a traveler's note or any other paper instrument has to be turned into coin before it crosses the border. Anything larger than a purse can carry moves by [[lore-bartercnmy|barter]] in furs, sealskins, smoked meat, ale and iron tools, and by the running obligations of [[lore-kinhalcrdt|hall credit]], which have no connection to the Vilérian banking houses.

## Current Situation {#present}

The question of Malagna is who follows [[being-knghlrthni|King Hlurthann III]]. He is aging and has no acclaimed heir, the ting will choose among the [Hlurthidrok]{.name data-type="affiliation/lineage"} when he dies, and the [[affiliation-grimvar|Grimvar]] and the [[affiliation-hrafanvar|Hrafanvar]] each mean to be the clan whose candidate it chooses. The Málstead wergild still divides them, and the Grimvar's keeping of [[miscgear-crwnwyrm|the Crown of the Wyrm]] in the howe at [[place-braldheim|Braldheim]] feeds the argument.

Meanwhile the ships go west. The yards at [[place-gnarthborg|Gnarthborg]] work for buyers from Élavendre, Eilwìth and Kalipsa and keep their hulls' lines to themselves, and the king does not try to rule Gnarthborg the way he rules the rest of the kingdom, because a crown that leans on one clan's yards risks a strike it cannot compel. The merchant households of the port towns keep standing arrangements with foreign traders. In the farms, disputes are heard at the marked stone in [[place-malstead|Málstead]] before whichever Lawspeaker is riding circuit, and Nordheim stays the sister kingdom Malagna competes with for leadership of the Nordmen.

## History {#history}

Malagna acclaimed its first king in the generation of the acclamations, around 180 to 210, and its king sat on [[place-domsey|Domsei]] in 207 ([[lore-nordfirstsit|The First Sitting on Domsei]]). From 340 to 391 the kingdom fought Nordheim for the first place in the north, and in 386 King Gnirthorv took his host across the frozen lake of [[place-skalfvatan|Skalfvatan]] and went through the ice with about eleven hundred men. His younger son's line, the Hlurthidrok, takes its name from Hlurthann I, who reigned from about 400 to 443 and turned the kingdom to the western trade ([[lore-nordkinwars|The Kin-Wars]]).

From 439 the yards at [[place-gnarthborg|Gnarthborg]] built the hulls of the fleets that went south for eleven years ([[lore-southrnfleets|The Southern Fleets]]). About 565, in the reign of Gnaldrorv, a Hrafanvar shipwright killed a Grimvar boy in a Gnarthborg yard, and the quarrel that followed split the kingdom's two great clans ([[lore-mlgnahstry|Histories and Legends of Malagna]]). Hlurthann III has held the crown since about 606.

## See Also

[[place-malagna|Malagna]]
: the land the kingdom holds

[[place-gnarthborg|Gnarthborg]]
: the seat and the king's hall

[[lore-mlgnahstry|Histories and Legends of Malagna]]
: the kingdom's remembered past

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]]
: sister kingdom and chief rival

[[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], [[affiliation-kngdmvthgrd|Kingdom of Vithgard]]
: the other sister kingdoms

[[place-elavendre|Élavendre]]
: western trading partner

[[place-eilwith|Eilwìth]]
: maritime neighbor

[[affiliation-asguardian|Asguardian Pantheon]]
: the Ten of the north
