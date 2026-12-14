---
shortcode: kngdmnrdhm
name: {full: Kingdom of Nordheim}
type: affiliation
subType: polity
description: "Vast Nordmen kingdom of the far north, dominated by Asguardian worship and seafaring tradition—realm of harsh winters, fearless raiders, and deep-rooted clan honor."
data:
  templatePriority: null
  english: {demonym: Nordman, reading: NORD-mun, plural: Nordmen}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: Hereditary monarchy whose king holds his hall at Knalthstead and convenes the septennial ting on Domsei.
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
          The king's marshal at Knalthstead, commander of his household men and master of the muster that sails for Domsei. Held by a Hringberi.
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
          Keeper of a haven, collecting its tolls and adjudicating disputes on its wharves. Held by a Bundi or a Hringberi.
        heldBy: 3
  seat: knalthstead
  population: {actual: 650000}
  territorial_population: {actual: 650000}
  economy: [lore-vylrncrncy, lore-bartercnmy, lore-kinhalcrdt]
  lore: [nordheimnclt]
  parents: []
  relations:
    asguardian: aligned
    kingdomlgn: rival
    kingdmnrgd: unaligned
    kingdmtrgd: unaligned
    kngdmvthgrd: unaligned
    vrystwldtrbs: rival
  packFolder: nordheim
  events:
    - id: svalthorv
      when: ~190
      kind: accession
      depth: local
      sources: [lore-nordfirstsit, place-knalthstead]
      summary: >-
        Nordheim's ting acclaims Svalthorv of the Knalthidrok, the first king acclaimed in the north, and the first royal hall is raised at Knalthstead. He reigns until he is killed on the strand of Domsei at the first sitting in 207.
      standing: reconstructed
      where: {locus: [place-knalthstead]}
    - id: snilthorv
      when: 207
      kind: accession
      depth: local
      sources: [lore-nordfirstsit, lore-domseycount]
      summary: >-
        Snilthorv, Svalthorv's son, takes the crown after his father's death on the strand, keeps Domsei as the wergild given to Nordheim, and convenes the sittings from then on. He reigns until 238.
      standing: single-source
      follows:
        - event: lore-nordfirstsit#slaughter
          how: caused
          note: his father died in the killing on the strand
    - id: thrildorv
      when: ~375
      kind: accession
      depth: region
      sources: [lore-nordkinwars]
      summary: >-
        Thrildorv takes the crown of Nordheim in the Kin-Wars. He holds the far shore of Skalfvatan in 386 when Malagna's host goes through the ice, and reigns until about 401.
      standing: single-source
    - id: bruldmil
      when: ~423
      kind: accession
      depth: local
      sources: [lore-threewinters, lore-nrdhmhstry]
      summary: >-
        Bruldmil takes the crown of Nordheim. He is king through the Three Winters and swears the door-seat oath at the sitting of 438, and reigns until 439.
      standing: single-source
    - id: thraskmil
      when: 439
      kind: accession
      depth: region
      sources: [lore-southrnfleets, lore-nrdhmhstry]
      summary: >-
        Thraskmil, Bruldmil's son, takes the crown of Nordheim and sends the fleets south that summer. He reigns until 469.
      standing: attested
    - id: vruthorv
      when: ~570
      kind: accession
      depth: region
      sources: [lore-stormveldtkn]
      summary: >-
        Vruthorv takes the crown of Nordheim. In 580 he sends the fleets of three kingdoms to the north of Eilwìth and takes the plain of Stormveld, and he reigns until 609.
      standing: single-source
    - id: hvarnorv
      when: 609
      kind: accession
      depth: region
      sources: [being-hvrnrvknlthdrk, lore-nrdhmhstry]
      summary: >-
        Hvarnorv Knalthidrok is acclaimed king of Nordheim. He is the present king, and he has named neither of his two grown grandsons as his heir.
      standing: attested
      who: [{ref: being-hvrnrvknlthdrk, role: ruler}]
sohl: {system: {commonSkills: [nordmalng]}}
---

## Overview

"The king owns less than you think and answers for more," a landvordur (king's reeve) tells the Vilérian factor riding the dues circuit with him out of [[place-knalthstead|Knalthstead]] for the first time. "He holds the realm while the ting keeps handing back his arm-ring. Every hall we stop at tonight knows that, and every one of them will tell me whether he is still worth the dues."

The Kingdom of Nordheim holds the land of [[place-nordheim|Nordheim]], on the northwestern coast of the [[place-nrdlndsrgn|Nordlands]], and it is the largest and first-ranked of the five [[lore-nordheimnclt|Nordmen]] kingdoms. About 650,000 people live under its crown, more than half again as many as in any of its sister kingdoms—the [[affiliation-kingdomlgn|Kingdom of Malagna]], the [[affiliation-kingdmnrgd|Kingdom of Norgaad]], the [[affiliation-kingdmtrgd|Kingdom of Targud]] and the [[affiliation-kngdmvthgrd|Kingdom of Vithgard]]. Nordheim holds [[place-domsey|Domsei]], the island where all five meet every seventh year, and its king usually convenes them. An outsider knows it for its longship fleets.

## How Nordheim Is Ruled

Nordheim is a hereditary monarchy with a ting tradition, and the second half of that phrase limits the first. The _king_ is chosen from the royal clans and acclaimed at the ting, and he holds the realm on the assembly's continuing consent; the same assembly can refuse to hand back his arm-ring. He rules from his hall at Knalthstead, where fifteen hundred people live inside and hard against the timber ramparts, and where the court names a niding, reckons a wergild and keeps a man in the cell below until the ting decides his case.

Under the king the realm is held in layers, and the landvordur can recite them on horseback:

- A jarl holds a province by the king's grant, commands its levies and answers for its dues. The grant is the crown's to move, and seven jarls' seats stand behind the king's on Domsei.
- A hersvald answers for a district, leading its men to the muster and speaking for them at the ting by their consent rather than by a king's grant. The district that raised him can set him aside.
- A bundi holds his odel land by inheritance, bears arms and speaks at the ting, and a ruling there binds the jarl over him as much as any free man.
- A _landvordur_ is the king's reeve in a district, collecting the dues and holding the king's courts.

The king's household carries the rest of the work. The Lawspeaker keeps the law in memory and recites it at the assembly. The _Hirvstjori_ is the king's marshal and master of the muster; the _hirvmen_ are the sworn men of his household troop, fed at his table and bound to his person. The _Buvordur_ stewards a royal estate and seats the hall's honored old at [[lore-veturnetur|Veturnetur]]. The _Hringvordur_ keeps the rings the king gives and the silver of his hall. The _Merkberi_ carries the king's standard in battle, a post of the highest honor and the shortest life. The court skald, whose standing belongs to the [[affiliation-skaldscrcl|Skalds' Circle]], makes and unmakes reputations in verse. At sea the _skipstjori_ commands a ship and answers for her in the levy, and in every haven a _harbor-reeve_ takes the tolls and settles disputes on the wharves. The _queen_ keeps the hall's keys, household and stores.

"Say you want a ruling against a jarl," the landvordur says. "You do not come to me, and you do not go to the king. You bring it to the ting, with your kin standing behind you and a skald who heard the last judgment on the point. If the ting finds for you, the jarl is bound. If he ignores it, he has quarreled with every bundi in his province, and he knows what that costs."

The standings run from [[lore-nidingrnk|niding]], the outlaw beyond the ting's peace, through [[lore-thrallrnk|thrall]], [[lore-lidmadurrnk|lidmadur]] (a free person who answers through a following rather than a clan), [[lore-bondirnk|bundi]] and [[lore-hringberirnk|hringberi]] (one given a named seat in a hall), to [[lore-konungrnk|king]]. A [[lore-jarlrnk|jarl]] holding a province by the king's grant and a [[lore-hersvaldrnk|hersvald]] leading a district by its consent hold posts rather than standings. The [[lore-nordheimnclt|Nordheimn]] culture note sets out what each owes and is owed.

## The Royal Line

The crown has stayed in one clan since the acclamations: the [Knalthidrok]{.name data-type="affiliation/lineage"}, who keep the hall at Knalthstead and the royal howes on the slope below it. The ting chooses each king from among them, and a king's name rings the generations in its vowels as every Nordmal name does. The skalds recite the whole line at a sitting; these are the kings a newcomer hears of first, and the years whose kings the histories do not name stand as not recorded.

### Reigns

| King                                           | Reign            | Remembered for                                                                              | Source                                                 | Standing      |
| ---------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------- |
| [Svalthorv]{.name data-type="being/npc"}       | about 190 to 207 | The first king acclaimed, killed on the strand of Domsei at the first sitting               | [[lore-nordfirstsit\|The First Sitting on Domsei]]     | reconstructed |
| [Snilthorv]{.name data-type="being/npc"}       | 207 to 238       | His son, who took Domsei's keeping as his father's wergild and first convened the sittings  | [[lore-domseycount\|The Domsei Count]]                 | single source |
| Not recorded                                   | 238 to about 375 | Nordheim's fifth king, who died in 340, is not named                                        | [[lore-hstrynrdlnds\|The History of the Nordlands]]    | —             |
| [Thrildorv]{.name data-type="being/npc"}       | about 375 to 401 | Held the shore at [[place-skalfvatan\|Skalfvatan]] when Malagna's host went through the ice | [[lore-nordkinwars\|The Kin-Wars]]                     | single source |
| Not recorded                                   | about 401 to 423 | —                                                                                           | —                                                      | —             |
| [Bruldmil]{.name data-type="being/npc"}        | about 423 to 439 | King of the Three Winters, who swore the door-seat oath at the sitting of 438               | [[lore-threewinters\|The Three Winters]]               | single source |
| [Thraskmil]{.name data-type="being/npc"}       | 439 to 469       | Sent the hulls south                                                                        | [[lore-southrnfleets\|The Southern Fleets]]            | attested      |
| Not recorded                                   | 469 to about 570 | —                                                                                           | —                                                      | —             |
| [Vruthorv]{.name data-type="being/npc"}        | about 570 to 609 | Sent three kingdoms' fleets to [[place-eilwith\|Eilwìth]]                                   | [[lore-stormveldtkn\|The Taking of Stormveld]]         | single source |
| [[being-hvrnrvknlthdrk\|Hvarnorv Knalthidrok]] | from 609         | The present king                                                                            | [[lore-nrdhmhstry\|Histories and Legends of Nordheim]] | attested      |

Hvarnorv is old. He has grown grandsons and has named neither, and the ting at Knalthstead will not be asked to choose between them while he lives. Each grandson has jarls who would sit behind him at the sixty-third sitting, and each knows which seats those are.

## The People and the Halls

Nordheim's people are the Nordmen at their most typical, and the other kingdoms say so with mixed feelings. Clans gather under jarls who hold their followers through strength, judgment and generosity, and the clans meet at the regional tings where disputes are settled, laws proclaimed and alliances made. Honor comes first: a Nordman's reputation is the most valuable thing he owns, and an insult or a betrayal can begin a feud that outlives everyone present at it.

The kingdom's shipwrights and sailors are its pride. Its longships draw little enough water for rivers and coastlines and are seaworthy enough for open ocean, and its fleets run from a few raiding ships to armadas that can threaten coastal cities across [[place-ankrscntnnt|Ankaris]]. The same crews carry amber, furs and whale ivory to the markets of [[place-midhalnrgn|Midhalión]]. Raiding is a respected trade here, and so is trading.

Women manage the estates while the ships are away, own property and may initiate divorce. Shield-maidens are uncommon but not unheard of, and they are respected as warriors.

The kingdom's places show its range. [[place-odholm|Odholm]] on the northern coast has grown around an ancient temple of [[affiliation-odvar|Odvar]]; [[place-horgsvangur|Horgsvangur]] in the interior is the oldest inhabited settlement in Nordheim, an altar-field said to be older than any present kingdom; the seamount of [[place-thrumufjall|Thrumufjall]] holds a temple of [[affiliation-thrunvald|Thrunvald]] and the mother-hall of the [[affiliation-ordrstrmspkrs|Storm-Speakers]]. [[place-raltholm|Raltholm]]'s hersvald calls the levy with a horn, the hill fort of [[place-skraldborg|Skraldborg]] watches the water, and [[place-nalthmark|Nalthmark]] marks where the kingdom's reckoned claim runs out. Below it, [[place-hrindstead|Hrindstead]] stands in an oak grove the [[lore-varokhiclt|Varokh]] claim as their own. In the forested interior lies [[place-haulonna|Thalmdal]], a destroyed [[lore-flksenali|Senali]] enclave whose blight is spreading into the highland clans' hunting grounds.

## Faith and the Velvur

Nordheim worships the [[affiliation-asguardian|Asguardian Pantheon]], a company of powerful and often capricious gods said to govern the forces of nature and the virtues the Nordmen prize. [[lore-odvardty|Odvar]] is the All-Father, god of knowledge and wisdom; [[lore-bjarturdty|Bjart]] is the god of light, dreams and the elder races; and [[lore-nahilddty|Nahild]] is the dreaded goddess of the underworld, whose cult, the [[affiliation-nahild|Faith of Nahild]], is feared and reviled.

Worship is practical and personal. People make offerings at standing stones, in sacred groves and at household altars. Four blets mark the turns of the year. The midwinter feast of [[lore-jol|Jel]] and the midsummer bonfires of [[lore-midsumar|Midsomar]] are the great communal celebrations; [[lore-sumarmal|Somarmál]] opens the assembly season, and Veturnetur closes the year's slaughter. The velvur, seeresses and spirit-workers, read omens, work seid and stand between the living and the divine.

## Magic

Magic in Nordheim takes two forms. _Seid_ is the velvur's craft of trance, spirit journeys and divination. It is powerful and socially fraught: respected in a woman, it is called _ergi_ (unmanly) in a man, though some men practice it anyway. _Rúnagaldur_ is the craft of cutting runes with intent, kept by specialists called _rúnstjori_ (rune-masters). It is accepted in either sex and closely tied to the worship of Odvar, who, in the rune-masters' teaching, paid an eye at [[lore-minnir|Minnir]]'s well for the runes. The rune-masters teach that the eye was the only price he paid and the well the only place he paid it: he drank, the runes stood in the water, and the first thing they spelled for him was his own death at [[lore-aldarlok|Aldarlok]].

The [[affiliation-ordoarcanis|Thordimalon]] has almost no presence in Nordheim. The Nordmen distrust foreign institutions, and their own traditions were old centuries before the Arcane Order existed.

## Relations

Raiding, trade and migration set Nordheim's dealings with the rest of Ankaris. Its longships have struck as far south as the [[place-vylarianse|Vilérian Sea]], and its mercenaries serve in armies across the continent.

Among the five kingdoms, Malagna is Nordheim's rival: the two have long vied for leadership of the Nordmen, and their dealings are fraternal and competitive at once. Norgaad, Targud and Vithgard stand neither with Nordheim nor against it, and meet it as equals on Domsei.

Beyond the north, the [[lore-grukarfolk|Grukar]] to the southeast share the hard climate and little else, and the two peoples are often hostile. To the south, the forests of [[place-vrystwald|Vristwald]] are a contested frontier where Nordheim's settlers and the Varokh [[affiliation-vrystwldtrbs|tribes]] compete for ground.

## Commerce and Currency

Nordheim strikes no coin. Where a deal is made in money, the money is [[lore-vylrncrncy|Vilérian]] (Solden, Ardin and Bit), and no chapter of [[affiliation-danvar|the Danvar]] operates in the Nordlands. Vilérian paper is _not_ honored here: a traveler's note has to be turned into coin before it crosses the border. Anything larger than a purse can carry moves by [[lore-bartercnmy|barter]] in furs, sealskins, smoked meat, ale and iron tools, and by the running obligations of [[lore-kinhalcrdt|hall credit]], which owe nothing to the Vilérian banking houses.

## Current Situation {#present}

The succession is the kingdom's open question. Hvarnorv is old, has two grown grandsons and has named neither, and the ting at Knalthstead will not be asked to choose between them while he lives. Each grandson has jarls who would sit behind him at the next sitting on [[place-domsey|Domsei]], and each knows which seats those are.

The edges of the kingdom press as well. Inland, the blight from [[place-haulonna|Thalmdal]] spreads into the highland clans' hunting grounds. To the south, [[place-hrindstead|Hrindstead]] stands in an oak grove the [[lore-varokhiclt|Varokh]] claim as their own, and the forests of [[place-vrystwald|Vristwald]] remain ground where Nordheim's settlers and the Varokh tribes compete. [[affiliation-kingdomlgn|Malagna]] stays the rival for leadership of the Nordmen, and the landvordur ride the dues circuit through halls that weigh each season whether the king is still worth what they pay.

Through all of it the longship fleets sail, the court at Knalthstead names its nidings and reckons its wergilds, and the king keeps his realm for as long as the ting keeps handing back his arm-ring.

## History {#history}

Nordheim's crown comes from the acclamations of the generation around 180 to 210, when the district tings of the five old land-names each chose a king. Nordheim acclaimed first, about 190, and chose Svalthorv of the Knalthidrok ([[lore-nordfirstsit|The First Sitting on Domsei]]). At Somarmál of 207 Svalthorv landed on [[place-domsey|Domsei]] with the other four kings for the first common assembly and was killed in the afternoon's fighting on the strand. The survivors gave the island to Nordheim's keeping as the wergild nobody else could pay, and his son Snilthorv, who reigned from 207 to 238, convened the sittings from then on.

From 340 to 391 Nordheim and [[affiliation-kingdomlgn|Malagna]] fought over the first place in the north. In 386 Thrildorv held the far shore of [[place-skalfvatan|Skalfvatan]] while Malagna's host went through the ice, and the peace brokered at [[place-asgarthul|Asgarthul]] in 391 left Nordheim the island and the first seat ([[lore-nordkinwars|The Kin-Wars]]). Three winters of failed thaw, 432 to 434, emptied the byres and sent the old of the poorest halls over the death-fell, and King Bruldmil swore the door-seat oath at the sitting of 438 ([[lore-threewinters|The Three Winters]]).

From 439 King Thraskmil sent the fleets south every summer for eleven years, and the southern silver they brought home filled the royal howes ([[lore-southrnfleets|The Southern Fleets]]). About 480 the captains of the free companies signed the Compact at Hringstead ([[lore-compactsignd|The Signing of the Compact]]). In 580 King Vruthorv sent the fleets of Nordheim, Norgaad and Vithgard to the north of Eilwìth and took the plain of Stormveld ([[lore-stormveldtkn|The Taking of Stormveld]]). In 628 settlers from halls with more sons than land planted their hall-posts at Hrindstead ([[lore-nalthmrktkng|The Nalthmark Land-Taking]]). Hvarnorv has held the crown since 609. [[lore-nrdhmhstry|Histories and Legends of Nordheim]] keeps the tellings that no sitting has settled.

## See Also

[[place-nordheim|Nordheim]]
: the land the kingdom holds

[[place-knalthstead|Knalthstead]]
: the seat and the king's hall

[[place-domsey|Domsei]]
: the ting island the kingdom holds, where the King of All Clans sits

[[lore-nrdhmhstry|Histories and Legends of Nordheim]]
: the kingdom's remembered past

[[lore-nordheimnclt|Nordheimn]]
: the culture, the ting and the hov

[[lore-nrdlndsfnrl|The Pyre, the Ship and the Howe]]
: how the Nordmen bury their dead

[[affiliation-asguardian|Asguardian Pantheon]]
: the Ten of the north

[[skill-nordmalng|Nordmal]]
: the tongue and how a name is built in it

[[place-grkrhlmrgn|Grukarholm]]
: southeastern neighbors, the Grukar

[[place-vrystwald|Vristwald]]
: southern frontier

[[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], [[affiliation-kngdmvthgrd|Kingdom of Vithgard]]
: the sister kingdoms
