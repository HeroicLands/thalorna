---
shortcode: kngdmvthgrd
name: {full: Kingdom of Vithgard, en: [Vithgard]}
type: affiliation
subType: polity
description: "Western coastal Nordmen kingdom of long winter nights, drift-ice coasts, and ivory-walled longhouses—whalers and seal-hunters whose shamanic tradition treats the long dark winter as the season when the worlds touch."
data:
  templatePriority: null
  english: {demonym: "Vithgardian", reading: "vith-GAR-dee-un"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: Hereditary monarchy of a scattered western coast, with the ting at Logstead and the king's court at Thrunborg.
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
          Keeper of the law in memory, who recites it at the ting at Logstead and declares what it is. Held by a Bundi or a Hringberi.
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
          The king's reeve in a district, collecting his dues and holding his courts. Held by a Hringberi.
        heldBy: 4
      Skipstjori:
        description: >-
          Master of a ship, commanding her crew at sea and answering for her in the levy. Held by a Bundi or a Hringberi.
        heldBy: 3
      Harbor-reeve:
        description: >-
          Keeper of a drift-ice haven, collecting its tolls and adjudicating disputes on the wharves where the whalers land. Held by a Bundi or a Hringberi.
        heldBy: 3
  seat: thrunborg
  population: {actual: 300000}
  territorial_population: {actual: 300000}
  economy: [lore-vylrncrncy, lore-bartercnmy, lore-kinhalcrdt]
  lore: [nordheimnclt]
  parents: []
  relations:
    asguardian: aligned
    kngdmnrdhm: unaligned
    kingdomlgn: unaligned
    kingdmnrgd: unaligned
    kingdmtrgd: unaligned
  packFolder: vithgard
  events:
    - id: tvarnthann
      when: ~588
      kind: accession
      depth: region
      sources: [lore-vthgrdsccwrs, lore-vthgdhstry]
      summary: >-
        Tvarnthann of the Thalmidrok takes the crown of Vithgard. He reigns through the failed whaling winter that ends in the burning at Askholm, and dies in the winter dark of 614 with no heir the ting has acclaimed.
      standing: attested
    - id: snirvmil
      when: 621
      kind: accession
      depth: region
      sources: [lore-vthgrdsccwrs, being-snrvmlthlmdrk]
      summary: >-
        After the truce sworn at Logstead, Snirvmil Thalmidrok, the elder son of Tvarnthann, is acclaimed king at the kingdom's ting, and his half-brother Glirvorv keeps Hrandstead as its jarl for his life. Snirvmil is the present king.
      standing: attested
      where: {locus: [place-logstead]}
      who: [{ref: being-snrvmlthlmdrk, role: ruler}]
      follows:
        - {event: lore-vthgrdsccwrs#truce, how: caused, note: the truce gave Snirvmil the crown}
sohl: {system: {commonSkills: [nordmalng]}}
---

## Overview

"Come back when the sun is gone," a seer's steward tells the messenger a [[lore-jarlrnk|jarl]] of [[affiliation-kingdmnrgd|Norgaad]] has sent to ask her a question. "She sees clearest then. Bring your patience and a warm cloak."

The Kingdom of Vithgard holds the land of [[place-vithgard|Vithgard]], a small coastal realm on the western edge of the [[place-nrdlndsrgn|Nordlands]], and about 300,000 people live under its crown, scattered along the coast and linked by sea routes. An outsider knows it for its whaling and sealing and for its seers, whom all five kingdoms seek out. Its whale-oil lamps light halls across the north, and Vithgard holds that it feeds half of them.

## How Vithgard Is Ruled

Vithgard is a monarchy with a ting, like its sister kingdoms: the king is acclaimed there and holds the realm on its consent. He keeps court at [[place-thrunborg|Thrunborg]], a fortified town of about seven hundred people where the kingdom's jarls gather to settle disputes and plan its defense, and where the kingdom's hersvaldar come within the walls for the long dark. Three jarls' seats stand behind his on [[place-domsey|Domsei]].

Law is kept in more than one place. The kingdom's own ting sits at [[place-logstead|Logstead]], where the hov of [[affiliation-eidgar|Eidgar]] binds the offerings and the assembly's oath into one hearth and [[affiliation-eidhond|the Order of the Sworn Hand]] keeps its mother-hall. [[place-hrandstead|Hrandstead]], the seat of its own province under a jarl of the [Bjarnaett]{.name data-type="affiliation/lineage"}, has a ting of its own. [[place-dvarnvik|Dvarnvík]]'s ting once accused eleven people of working the winds, and the ruling of a [[lore-swornhandrnk|Sworn Hand]] that foretelling alone is no working against a named person is the reason a seer's prophecy in Vithgard is not treated as proof of sorcery.

## The Royal Line

Vithgard's kings come from the [Thalmidrok]{.name data-type="affiliation/lineage"} at Thrunborg. [Tvarnthann]{.name data-type="being/npc"} reigned from about 588 to 614, through the failed whaling winter that ended in the burning at [[place-askholm|Askholm]], and died in the winter dark without an heir the ting had acclaimed. His two sons by two wives fought seven summers for the crown, and in 621 a Sworn Hand brought them to Logstead to swear the truce the kingdom lives under ([[lore-vthgrdsccwrs|The Vithgard Succession Wars]]).

### Reigns

| King                                         | Reign                                                  | Remembered for                                                                               | Source                                              | Standing |
| -------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------- |
| Not recorded                                 | from the acclamations, around 180 to 210, to about 588 | Vithgard's first king, the last of the five acclaimed, and the kings after him are not named | [[lore-nordfirstsit\|The First Sitting on Domsei]]  | —        |
| [Tvarnthann]{.name data-type="being/npc"}    | about 588 to 614                                       | Reigned through the failed whaling winter and died with no heir acclaimed                    | [[lore-vthgrdsccwrs\|The Vithgard Succession Wars]] | attested |
| Contested                                    | 614 to 621                                             | His two sons, each a king to one ting, fought seven summers for the crown                    | [[lore-vthgrdsccwrs\|The Vithgard Succession Wars]] | attested |
| [[being-snrvmlthlmdrk\|Snirvmil Thalmidrok]] | from 621                                               | The elder son, king at Thrunborg, acclaimed by the kingdom's ting after the truce            | [[lore-vthgrdsccwrs\|The Vithgard Succession Wars]] | attested |

[[being-glrvrvthlmdrk|Glirvorv Thalmidrok]], Snirvmil's half-brother, holds the Hrandstead district as its jarl for his life, with his own ting under him and no voice in the succession.

The truce says nothing of what becomes of Hrandstead when Glirvorv dies, and both brothers' halls have been counting the years since 621.

## Whalers, Sealers and Craftsmen

The people of Vithgard are renowned for whaling and sealing. The hunt produces the oil, bone, blubber and hides that are the kingdom's chief trade goods, and Vithgard whale-oil is prized across the north for lamps and waterproofing. Walrus and narwhal ivory commands high prices among craftsmen as far south as the [[place-midhalnrgn|Midhalión Region]]. [[lore-nrdlndswhal|The Whale Strand]] and [[lore-nrdlndsseal|the Ice-Edge and the Rookery]] follow both hunts from the water to the lamp.

The coast has trades that grow from the hunt. [[place-marvstead|Marvstead]]'s carvers turn tusk and antler into the goods that carry the kingdom's name south. [[place-knarvik|Knarvík]] reinforces a ship's ribs and strakes before a whaling run or a winter crossing. Dvarnvík keeps a harbor door that never bars a ship, and [[place-hnarvdal|Hnarvdal]] keeps the kingdom's oldest reckoning-post, notched every midwinter.

## Seers and the Long Dark

Vithgard's shamanic traditions are the strongest of any [[lore-nordheimnclt|Nordmen]] realm. The long dark winters are sacred time, when Vithgard holds that the veil between worlds thins and the velvur commune most clearly with the spirits, and Vithgard's seers are sought out by all five kingdoms for their prophetic gifts. The kingdom tells a story of a seer, Velva [Aldurhildur]{.name data-type="being/npc"}, who as a child vanished into the fell above Hnarvdal and returned seven winters later with older words. The tale explains why Vithgard seeks her sight; it does not open a public path into the fell.

The kingdom has also burned people accused of working the winds. [[place-askholm|Askholm]], the bare skerry off Dvarnvík, is where eleven were burned after a winter of failed whaling. Aldurhildur was accused with them and never tried, and the Sworn Hand's ruling that followed binds every ting in the kingdom. The deaths remain a grievance, and some plateau clans still avoid Dvarnvík.

## The Border and the Warriors

Vithgard has fought border conflicts, and its places remember them. The levies of the kingdom have camped near [[place-inthstead|Inthstead]], where one night's fire took a company's tent-lines with the men inside, and [[place-snilthborg|Snilthborg]], a fortress-barracks on a height, takes boys from families with more sons than holdings and returns warriors-for-hire. [[place-isdal|Isdal]], a dale emptied by sickness, stands empty because the Hrandstead ting holds its farms for their dead. Neutral [[place-hringstead|Hringstead]] lies on the border with [[place-nordheim|Nordheim]], guaranteed by all five kingdoms.

## Relations

Vithgard's sister kingdoms, the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], the [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Norgaad]] and [[affiliation-kingdmtrgd|Targud]], stand neither with it nor against it. It sits beside Nordheim on the western coast, and the two meet at Hringstead on equal ground.

## Commerce and Currency

Vithgard strikes no coin. Where a deal is made in money, the money is [[lore-vylrncrncy|Vilérian]] (Solden, Ardin and Bit), and no chapter of [[affiliation-danvar|the Danvar]] operates in the Nordlands. Vilérian paper is _not_ honored: a traveler's note or any other paper instrument has to be turned into coin before it crosses the border. Anything larger than a purse can carry moves by [[lore-bartercnmy|barter]] in furs, sealskins, smoked meat, ale and iron tools, and by the running obligations of [[lore-kinhalcrdt|hall credit]], which have no connection to the Vilérian banking houses.

## Current Situation {#present}

Vithgard lives under a truce. Snirvmil is king at [[place-thrunborg|Thrunborg]], acclaimed by the kingdom's ting, and his half-brother Glirvorv holds the [[place-hrandstead|Hrandstead]] district as jarl for his life, with a ting of his own and no voice in the succession. The truce is silent on what becomes of Hrandstead when Glirvorv dies, and both halls watch that silence.

The coast works to the hunt's calendar. Whalers and sealers bring in the oil, bone and hides that light halls across the north, the carvers of [[place-marvstead|Marvstead]] turn tusk and antler into trade goods, and [[place-knarvik|Knarvík]] reinforces ships before a whaling run or a winter crossing. In the long dark the hersvaldar come within the walls at Thrunborg, and the kingdom's seers are consulted by messengers from all five kingdoms. A prophecy alone is not treated as sorcery, because the Sworn Hand's ruling binds every ting. The burning at [[place-askholm|Askholm]] remains a grievance, and some plateau clans still avoid [[place-dvarnvik|Dvarnvík]]. On the border the levies camp near [[place-inthstead|Inthstead]], and [[place-hringstead|Hringstead]] stays neutral ground where Vithgard and Nordheim meet as equals.

## History {#history}

Vithgard was the last of the five land-names to acclaim a king, within the generation of the acclamations around 180 to 210, and its king sat on [[place-domsey|Domsei]] in 207 ([[lore-nordfirstsit|The First Sitting on Domsei]]). In the winter of 432 to 434 the old of the poorest halls went over the death-fell above [[place-marvstead|Marvstead]] ([[lore-threewinters|The Three Winters]]). About 550 a sickness killed every household but one child in [[place-isdal|Isdal]], and the Hrandstead ting has held the empty farms for the dead since. In 580 Vithgard's fleet sailed to Stormveld with Nordheim's and Norgaad's ([[lore-stormveldtkn|The Taking of Stormveld]]).

In 599, after a winter of failed whaling, the ting at [[place-dvarnvik|Dvarnvík]] burned eleven people on [[place-askholm|Askholm]] for working the winds, and a Sworn Hand ruled that foretelling alone is no working against a named person. King Tvarnthann died in the winter dark of 614 with no heir acclaimed, and his sons fought seven summers until a Sworn Hand brought them to [[place-logstead|Logstead]] in 621 to swear the truce the kingdom lives under ([[lore-vthgrdsccwrs|The Vithgard Succession Wars]]). [[lore-vthgdhstry|Histories and Legends of Vithgard]] keeps the rest.

## See Also

[[place-vithgard|Vithgard]]
: the land the kingdom holds

[[place-thrunborg|Thrunborg]]
: the seat

[[lore-vthgdhstry|Histories and Legends of Vithgard]]
: the kingdom's remembered past

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]]
: the sister kingdoms

[[affiliation-asguardian|Asguardian Pantheon]]
: the Ten of the north

[[lore-nrdlndswhal|The Whale Strand]]
: the whale hunt the kingdom lives by, and the law of the stranded whale

[[lore-nrdlndsseal|The Ice-Edge and the Rookery]]
: the seal hunt

[[place-domsey|Domsei]]
: the ting island, where Vithgard's king and three jarls hold seats
