---
shortcode: khelathuadvguide
name: {full: Au'Khelathu Adventurer's Guide}
type: doc
subType: settingguide
description: A player and GM introduction to the river empire of Au'Khelathu, covering its flood, its writing, its gods, and the ways a campaign begins there.
tags: []
data: {packFolder: adventurersguides, culture: khelathiclt}
---

> At dawn, after days upriver from the sea, the air smells of wet rope and river mud. The flood has fallen; people walk the black silt where their fields are coming back to light. Then [[place-galezkara|Galezkara]] rises ahead of you: mudbrick houses crowd the banks, but across the water the sacred island's white walls catch the first gold of the sun. Behind them, stone pylons frame temple courts, and obelisks rise above the walls. Dry desert begins beyond the green riverbanks.
>
> At the landing, [[place-amqelger|Amqel-Ger]], the Great Quay, heaves with people. Barges knock against the docks; porters shout cargo weights over the splash of oars and the calls of traders in several tongues. A dark-brown boatman in a white linen wrap shoulders a grain sack past a pale foreign factor in a blue cloak. Ochre and indigo cloth hangs from the stalls. A woman with deep brown skin, black hair braided close to her head, and a blue-edged linen mantle steps forward with a young clerk at her side. "Khelathu elu anlagh," she says, a greeting that wishes you life in the Khelathi way. "Welcome to Galezkara. I am [Litaris]{.name data-type="being/npc"}, a trader of [[affiliation-linzwrtglzk3|Lin'Zuwaret elu Galezkara]], the city's Merchants' Circle. This is [Qelseta]{.name data-type="being/npc"}, my clerk. Have you had water?" Only when you answer does she offer to pay you to carry cargo farther upriver. A temple witness can enter your agreement; Qelseta knows the way to the archive.

[[place-zumeleshrvr|The Zumelesh]] runs north through a desert for a thousand miles and makes a country. Once a year it rises, drowns the fields, and goes down again leaving black silt on them, and everything the [[lore-khelathiclt|Khelathi]] have built stands on that one fact. Their calendar counts the water. Their gods are argued about in terms of it. Their surveyors re-walk the fields every spring because the flood has taken the boundary stones away again, and the scribes who record what the surveyors find are the most powerful commoners in the world.

The [[affiliation-empireakhlth|Empire of Au'Khelathu]] counts its rulers back farther than any neighboring realm, and the Khelathi hold theirs to be the oldest civilization in the world. It has been conquered by hill-nomads, by sea-raiders and by a Vilérian occupation at the height of Viléria's reach. Each time it has done the same thing: handed the conqueror a scribe, a temple appointment, and a throne name, and waited. Before long the conquerors are Khelathi. In the crowded valley and delta, people speak of outlasting history as readily as surviving it.

**The one thing to understand before anything else: in Au'Khelathu, a written promise can follow you anywhere.** A witnessed entry gives strangers a way to hold one another to their word, and an entry left open follows its maker toward death. Unwritten duties to kin and household matter just as deeply, though no court can read them back. Come looking for a lost record, a disputed witness, or a name missing from an archive, and you have an adventure before you ever leave the city.

## A History in Brief

The Khelathi count their years from the first coronation, [[lore-qettelgu|the Qet Telgu]], and the present is 2750 ST, which the western kingdoms call 640 AF. The temple teachers divide that count into ages, set out in [[lore-khelathclndr|the calendar]]: god-kings of impossible length in [[lore-akhfirsttab|the First Tablets]], then houses at Galezkara, a river divided between two thrones, conquerors from the hills, the sea and Viléria, and a king so proud that his name was struck from every wall. Three of those wars left their dead unread, and the fields where they lie are still cursed ground that the roads bend round. The house of [[affiliation-zumeku|Zu'Meku]] has reigned since 390 AF, longer than any house of the near past. Every ruin, feud and law in the valley has an age behind it, and the [[affiliation-empireakhlth|Empire]] note lists them.

## The Flood and the Year

The year runs in three seasons of four months, each named for what the water is doing, beginning with the inundation. A farmer reckons everything by that cycle; tax rolls and contracts carry the regnal year of the reigning [[lore-garauu|Gar-Au]], and temple chronicles count from a beginning so far back that the counting itself is an argument. The full reckoning is in [[lore-khelathclndr|the Khelathi calendar]].

Choose the season and you choose the journey. During the inundation, fields disappear beneath the water, labor shifts to canals and monuments, and boats carry travelers between settlements. When the water recedes, surveyors walk the fields and old boundary claims return with them. A party might ferry a witness through the flood, guard a survey crew, or discover that two temples hold different records for the same field.

## Who Holds Power

The Gar-Au is addressed as divine, and the empire's order rests on that claim. Daily power passes through scribes and the hereditary Halzi'a who govern its selatu, or provinces. A decree from the throne still needs a provincial governor to act and a clerk to enter what was done. A traveler with a petition may have to win over all three.

The priesthood is the other power, and on a bad century the greater one. A major temple holds land, lends money, teaches scribes, hears disputes, and employs the people who keep it running. Its high priest speaks to the throne as something between a subject and a rival. The throne needs the temples to affirm its divinity; the temples need the throne to confirm their land. A party carrying news between them can find that both sides want the message delivered differently.

```sql
SELECT address.slug AS _ref,
       name.full AS "Body",
       data.governance.model AS "Government"
FROM notes
WHERE type = 'affiliation'
  AND subType = 'governmental'
  AND data.culture = 'thalorna-note-lore-khelathiclt'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

:::secret {title="How a decree is stalled"}
**For the GM:** A Halzi'a can stall a decree for a season by sending it back to be witnessed and entered properly. A temple can misplace a record. The throne can appoint an auditor. Each move can draw a party into a dispute where everyone invokes the law and nobody agrees on what should happen next.
:::

## The Two Ledgers

A Khelathi keeps two accounts, and only one of them can be written. Understanding the difference gives a visitor a way into nearly every temple, household, and quarrel in the valley.

The first is the temple account: contracts, leases, debts, and other undertakings a witness saw and a scribe entered. A temple holds them and reads them back for a fee. The second holds what a person owes a parent, a teacher, or the house that raised them. No witness entered those duties; Khelathi teaching holds that the gods keep them regardless.

An unwritten promise opens no entry for a court to hear, but it still matters to the people involved and, in Khelathi teaching, to the gods. A written one belongs in the archive. If your character needs an answer, the difference tells you whether to seek a scribe, a priest, or the person you made the promise to.

The rule is distance. Kin and neighbors can hold one another to a promise through the relationship itself; putting it in writing can be an insult. **Strangers** need a witness and an entry. The temple holds their word, which makes its archive as important to daily life as its shrine.

An entry **opens** when a promise is witnessed and written down. It **closes** when the outcome is witnessed and entered. An open entry can follow its maker for years; a character asked to close one has a reason to cross the empire.

> At the archive, you and the merchant agree on the terms a scribe enters. You can carry the cargo to its destination, agree to other terms, or ask the merchant to release you. Whichever path you choose, you will want a witness there when the account is closed.

An entry closes by **performance**, **settlement** on other agreed terms, **release** by the person owed, or **assumption** by someone else. A shipwrecked merchant who cannot deliver a cargo might settle with the buyer or find someone to take up the debt. Either choice can send a party after a missing shipment, a reluctant creditor, or a willing heir. The [[lore-khelathiclt|culture note]] explains which promises another person may assume. Every scribal pupil copies the rule from [[lore-rethetkhlyu|the Instruction of Khelayu]]: [Four doors shut an entry, and there is no fifth./You will be offered a fifth every year of your life. It is called "let it lie."]{.verse}

Two consequences matter at the table. **A person owed a release may refuse it**, even at a dying person's bedside, and a feud can outlast both parties. In Khelathi teaching, at the judgment after death, both of a person's accounts are opened and weighed: falsehood, cruelty, theft, and cowardice matter, and wealth buys no verdict. The [[lore-khelathiclt|culture note]] follows these obligations through the deathbed, the burial, and the lives of those left behind.

## The Gods

The [[affiliation-khelathpnthn|Khelathi Pantheon]] is large enough to meet a traveler at every turn. Its gods hold domains such as order, knowledge, creation, storms, decay, and voyages; each selat honors a patron of its own as well. A visitor can learn the great gods in an evening, then spend a journey discovering what a river village asks of its patron that the capital does not.

Household offerings and crowded festivals make worship visible throughout the year. In the major temples, a high priest leads the ordained priests who perform the rites and keep the accounts, while acolytes learn in the temple school. Those schools train the scribes and scholars a party may need as often as it needs a priest.

The gods are also where the doctrine bites. In Khelathi teaching, they witness promises and weigh a person's heart after death; no offering erases an open entry. A god is asked to be present when it closes.

## What the Valley Reads and Sings

The Khelathi learn their great works by copying them and hearing them read, and their lines turn up at counters, feasts and funerals. These are the ones a visitor meets soonest:

- [[lore-readingweigh|The Reading at the Weighing]] is the litany read over a dead person's account, and its Asking, put to each creditor at an open entry, is heard at every Reading in the valley.
- [[lore-rethetkhlyu|The Instruction of Khelayu]] is the Keeper's advice to his son that every scribal pupil copies, and it teaches the two hands and the two ledgers in maxims short enough to quote.
- [[lore-zamletuqaa|The Hymn of the Sun-Lord]] is sung at the Great Temple before the Festival of the Coming-Forth, and it carries the law that nothing may stand in the sun's line and the denials said at noon.
- [[lore-suitscribe|The Suit of the Scribe and the Builder]] is the comedy played at the Harvest feasts of Thuba'i, two gods suing over the first house, and its drinking song is the one every hall joins.
- [[lore-stelaquzuqa|The Stela of Kuz'Uqa at Zel-Halzi]] stands on a cursed field below Lenen-Nezut over an army whose dead were never named, and a priest reads it there each year.
- [[lore-qethgezerker|The Tale of Gezerker]] is the burial clubs' tale of a scribe who wrote the flood false for a king who called himself a god and came home forty years later to be asked at his Reading.

## Lekhau

Khelathi magic is priestly, and the line between priest and mage barely exists. Sacred power is trained in temple schools, licensed by temple authority, and practiced as an extension of liturgy rather than as a separate craft; [[lore-khelunulekha|Khelunu Lekhau]] is the tradition and the houses that keep it. The [[affiliation-ordoarcanis|Thordimalon]] has no presence in the empire and no prospect of one, and its factors are received with the courtesy owed to a foreign scholar who has misunderstood something fundamental.

:::secret {title="Why a syndicate is condemned as heresy"}
**For the GM:** The stranger rule is what makes organized crime here unlike organized crime anywhere else. A criminal family is nobody's doctrinal business: its obligations are held by kinship, as everyone's are. A body that takes in strangers and writes down what they owe is doing the one thing temples exist to do, and the priesthood answers that as heresy rather than theft. So growth is what condemns a syndicate, not violence or money, and its serious enemy is a priest rather than a magistrate. A party can be hired by either.
:::

:::secret {title="Unlicensed practice and crime by entering"}
**For the GM:** Because power is licensed, the interesting practitioners are the unlicensed ones, and the interesting crime is not casting but _entering_: a rite performed without attestation, a working done for someone whose name is not in the record. A party that wants magical help outside the temples is buying from people whose whole risk is documentary.
:::

## The Valley and Its Cities

Choose Galezkara if you want to work in the shadow of the throne, the great temples, and the central archives. Across the water stands [[place-zugezer|Zu-Gezer]], the royal necropolis. Choose [[place-amqelmiglet|Amqel-Miglet]] if you want a delta port where foreigners, money, and unfamiliar papers arrive together. Upriver, old temple-cities guard records and privileges older than the reigning dynasty. On the southern and eastern frontiers, soldiers govern provinces where a journey can turn into a military assignment.

```sql
SELECT address.slug AS _ref,
       name.full AS "Settlement",
       data.population.apparent AS "People"
FROM notes
WHERE type = 'place'
  AND subType = 'settlement'
  AND data.culture = 'thalorna-note-lore-khelathiclt'
  AND data.population.apparent >= 20000
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY data.population.apparent DESC, name.full COLLATE NOCASE
```

The provinces are grouped four ways, and the grouping is most of what a traveler needs: [[affiliation-deltaselatu|the Delta Selatu]] are rich and cosmopolitan, [[affiliation-upperrivrslt|the Upper River Selatu]] are the grain and the old religion, [[affiliation-borderselatu|the Border Selatu]] are a military frontier, and [[affiliation-capitalselat|the Capital Selat]] is a province-sized city that thinks it is the empire.

The empire strikes no round coin. Its temples attest pieces of copper, silver and gold in gezan and qelu weights; familiar sealed pieces pass at face value, while unfamiliar metal is weighed and assayed. Copper spends for the temple's attested value, more than the bronze itself would fetch. The metal chosen for a payment also speaks: copper suits a market purchase, silver a substantial bargain, and gold a major exchange or offering. Large sums travel through the [[affiliation-garhalzi|Gar-Hálzi]] temple treasuries. The [[lore-aukhlthcrncy|currency note]] gives the weights and exchange rates.

## Playing a Khelathi

A house holds land, ancestors, and responsibility for the people attached to it. Most Khelathi have no house name to claim; they give a personal name with a village or trade instead. A character's place in a house, temple, guild, or estate offers shelter and work, and may determine who answers for them when a promise goes wrong.

A name is bestowed by a priest and is a sacred utterance, not a label. Many people carry a second name known only to themselves and the priesthood, held to confer protection. Striking a name from the record is among the heaviest punishments the empire knows. A house name is a legal claim to land, a shrine or a descent, and wearing one you have no claim to is fraud that the courts will hear.

Titles precede the personal name, always: Halzi'a Lersais, never Lersais Halzi'a. The ladder of rank is short enough to learn in a morning, and reversing the order is the commonest mistake in a foreigner's Khelathi.

The question a Khelathi asks about a literate stranger is never whether he can write but **which hand he was taught**. There are two: [[skill-khelthzscrpt|Khelathi-zethu Script]], the sacred hand of the temple and the tomb, and [[skill-qalzscrscrpt|Qalezu Script]], the everyday alphabet of the counting-house and the tax roll. A scribe trained in one may not read the other, and the answer places a man at once as temple or trade. Neither hand writes vowels, which is why foreign scholars never quite agree on how a Khelathi name is spelled.

The scribal school is the one reliable ladder out of the class you were born in, and every family in the valley knows it. A boy admitted at seven studies sacred texts, ritual, history, mathematics and medicine for years, and comes out belonging to the institution that actually runs the country. Military service raises a family over two or three generations; commerce takes longer. Most farmers' sons are farmers.

Khelathi women own property in their own names, initiate divorce, plead in court and practice medicine. This is a legal standing considerably wider than western Ankaris allows. The doctrine underneath it belongs to the [[affiliation-uznera|Faith of Uzn'era]], which holds that creation requires a balanced partnership of masculine and feminine principles. This is a theology with direct legal consequences.

A character might be a temple-trained scribe whose skill opens an archive, a boat pilot who knows which channels remain passable in the flood, a physician called to a deathbed, or a trader carrying a sealed letter between cities. Each has a reason to travel and people who expect them home.

## Bodies to Belong To

Institutions announce themselves in their names, and the opening word tells you what kind of thing you are dealing with before you know anything else. A guild opens on _Lin'_, a temple or estate on _Lut-_, a house or office on _Gar-_, an order of a god's servants on _Lem'_, a council or court on Genzet', and a company that goes out on _Zeghet'_. The linking word is elu: [[affiliation-linzethkhlth|Lin'Zethu elu Au'Khelathu]] is the scribes' guild of the empire, and the smiths of the capital are a different body from the smiths of the empire, with their own masters and their own quarrel.

A character almost certainly belongs to one of these, and the tie is the most useful thing on the sheet: it supplies patrons, obligations, somewhere to sleep in a strange city, and someone with a claim on you.

```sql
SELECT address.slug AS _ref,
       name.full AS "Guild or order",
       subType AS "Kind"
FROM notes
WHERE type = 'affiliation'
  AND subType IN ('guild', 'order')
  AND (name.full LIKE 'Lin''%' OR name.full LIKE 'Lem''%')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

The houses and lineages hold claims that can follow a character into court, trade, or a temple archive:

```sql
SELECT address.slug AS _ref,
       name.full AS "House or lineage"
FROM notes
WHERE type = 'affiliation'
  AND subType = 'lineage'
  AND data.culture = 'thalorna-note-lore-khelathiclt'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## People to Meet

An auditor can read a record, a caravan guard can get a party across a frontier, and a craftsperson can tell when a repair conceals more than damage. Meet Khelathi people whose work brings them into the empire's disputes:

```sql
SELECT address.slug AS _ref,
       name.full AS "Person",
       data.occupation AS "Occupation"
FROM notes
WHERE type = 'being'
  AND data.culture = 'thalorna-note-lore-khelathiclt'
  AND subType IN ('npc', 'character')
  AND state = 'full'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Ways In

A party can arrive by sea into the delta, perhaps on a hull from the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], by caravan from the [[affiliation-mtrrchybth|Matriarchy of Bethua]], or by riverboat with the cargo. By sea you meet [[being-gakhotigzt|Gakhoti Gul'Zetu]], the Overseer of the Sea-Gate at [[place-garanlaghet|Gar-Anlaghet]], who collects the Gar-Au's duty from the ten delta selatu and licenses the foreign factors. By the western road you meet the factors of [[being-gezedafubale|Gezedafu Balene'Reku]], Halzi'a of [[place-gezazabu|Gezazabu]], who run the trade road to Bethua. Start where the journey meets a claim: a boat cannot pass until its manifest is produced, a survey crew needs a witness, or a household asks a stranger to carry word upriver. At the first temple, market or toll post, three questions place a character in the empire: **What is entered against your name? Which hand were you taught? Whose house speaks for you?**

Campaigns here start well from an open entry. Someone died with something unclosed and the party is asked, hired or compelled to close it. A throne is claimed by more than one house: [[being-gerragezeelan|Gerra Geze'el'Anlaghu]], Halzi'a of [[place-lenennezut|Lenen-Nezut]], heads [[affiliation-gezeelanlaghu|Geze'el'Anlaghu]], the house of three old Gar-Auu, whose descent the king-list itself enters as legitimate, and he presses that descent as a claim in the succession crisis around [[being-garaumeqesxvi|Meqes XVI]], who is in the twelfth year of her reign while the river comes in low and her nephew stands near the throne. His supporters outnumber his prospects, and a party that carries letters between the houses, finds witnesses to the line, or reads the king-list's entries for the court is useful to every side. An archive burns, and half a province's obligations become arguable; [[being-amnagezu2|Amnagezu]], the Chancellor of Records, knows where every document was and says so rarely. At [[place-anlaghzetun|Anlagh-Zetun]] the Overseer of the Granaries, [[being-zinurilsltr|Zinuri Les'Leretu]], reckons what the eighteen upper selatu owe the throne, and a party that can read the tallies is useful to every selat that disputes them. A foreign patron wants something done that cannot be entered, and finding a way to do it undocumented is the job.

Several commissions start inside the bureaus' own work. On the eve of the crest the Gar-Au asks a party from outside the bureaus to stand at the Measure through the night. The Overseer of the Granaries finds the capital crediting the smallest selat on the upper river with grain it never sent, and hires a party to follow the barges back. A temple scribe sends a party up a failing canal for a dwindled house's burial records, and a rock-cut tomb that no temple roll mentions holds dead who haul stone at dusk. A campaign frame covers the whole land: the year the river comes low a third time, the selat governors hold back their render, and the succession is asked aloud.

:::secret {title="Scenarios that begin here"}
The commissions in this paragraph run as the scenarios [[scenario-nightbfrrdng|The Night Before the Reading]]{.show}, [[scenario-rndrgorge|The Render of the Gorge]]{.show}, [[scenario-sldmouthsadv|The House of Sealed Mouths]]{.show}, [[scenario-clublstvltadv|The Unwritten Vault]]{.show}, in that order. The campaign frame is [[scenario-fldthrn|The Flood and the Throne]]{.show}.
:::

A campaign can also open on a field of the unread dead. A Vilérian envoy asks leave to visit [[place-chariotfld|the Chariot Field]] at [[place-khelaga|Khelaga]], where a legion's dead have lain beside the chariot corps since 297 AF; the court means to set a price on the visit, and somebody has to escort the envoy onto ground the boatmen will not moor beside. At the capital, across the river from Galezkara, [[being-gasherzugeza|Gasher Zu'Gezaru]] commands the Necropolis Guard of [[place-zugezer|Zu-Gezer]], and at [[place-khelautithnt|Khelaut-Ithnet]] [[being-lenutashalet|Lenuta Shaleth'Ulu]] keeps the roll of those who lie in the burial-fields; a visit to either begins with their leave.

:::secret {title="The record as the GM's tool"}
**For the GM:** The sharpest tool this setting hands you is that the record is both authoritative and physical. It can be read, bought, forged, lost, burned, or simply not produced on the day. A party that understands this starts asking what the archive says happened. The moment they do, every scribe, priest and clerk in the valley becomes a player rather than scenery.

The second tool is release. A person owed an undertaking can refuse to release it, for free, forever. A dying enemy who will not release your patron is a more durable problem than a living one.
:::

## Where to Read Next

Begin with the river, a city, and a claim on the party. Follow the questions that arise into the wider setting:

- [[affiliation-empireakhlth|The Empire]] for the state, its history, its provinces, its army and its foreign relations
- [[lore-khelathiclt|The culture]] for the doctrine of attestation worked through: the ledgers, the closures, the weighing, and what happens to the widow and the orphan
- [[affiliation-khelathpnthn|The pantheon]] for the gods, their domains and their temples
- [[place-zumeleshrvr|The river]], [[place-aukhelathrgq|the region]] and the four classes of province for the geography
- [[lore-khelathclndr|The calendar]]'s ages and the [[lore-garauu|king-list]] for the history, from the First Tablets to the House of Meqes
- [[skill-khelathlng|The language]] for names, the two hands, and how to coin one that fits
- [[lore-aukhlthcrncy|Money]], [[lore-khelathclndr|the calendar]] and [[lore-khelunulekha|the sacred power]] for the systems a campaign touches most

## Everything in Au'Khelathu {#everything-in-aukhelathrgq}

The lists below are built from the notes themselves. Together they name every polity, culture, region, settlement and site of Au'Khelathu, and a note written later joins them without an edit to this guide.

### Polities {#aukhelathrgq-polities}

A selat is a province. The plural is selatu. The Delta, Upper River and Border Selatu are groups of provinces. The Capital Selat is a single province. Each province has a governor called a Halzi'a.

```sql {section-level=4}
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
),
pedges(child, parent) AS (
  SELECT p.address.canonical, unnest(p.data.parents)
  FROM notes p
  WHERE p.type = 'affiliation' AND p.subType = 'polity' AND NOT list_contains(coalesce(p.tags, []), 'gm')
),
held(addr) AS (
  SELECT p.address.canonical
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
    AND EXISTS (
      SELECT 1
      FROM notes l
      JOIN lands ON l.address.canonical = lands.addr
      WHERE (l.data.government IN (p.address.canonical, p.documentation)
             OR list_contains(p.data.range, l.address.canonical))
        AND NOT list_contains(coalesce(l.tags, []), 'gm')
    )
    AND NOT EXISTS (
      SELECT 1
      FROM notes o
      WHERE list_contains(p.data.range, o.address.canonical)
        AND o.address.canonical NOT IN (SELECT addr FROM lands)
    )
),
inland(addr) AS (
  SELECT addr FROM held
  UNION
  SELECT pedges.parent
  FROM pedges
  JOIN inland ON pedges.child = inland.addr
),
tiered AS (
  SELECT p.address.slug AS slug, p.name.full AS pname, p.nameSort AS psort, p.description AS overview,
         coalesce(p.data.territorial_population.apparent, p.data.territorial_population.actual) AS people,
         (SELECT string_agg('[[' || q.address.slug || '|' || q.name.full || ']]', ', ' ORDER BY q.nameSort)
          FROM notes q
          WHERE list_contains(p.data.parents, q.address.canonical) AND NOT list_contains(coalesce(q.tags, []), 'gm')) AS within,
         CASE WHEN coalesce(len(p.data.parents), 0) = 0 THEN 1 WHEN NOT EXISTS (SELECT 1 FROM notes q WHERE q.address.canonical = p.data.parents[1] AND coalesce(len(q.data.parents), 0) > 0) AND EXISTS (SELECT 1 FROM notes c WHERE c.type = 'affiliation' AND c.subType = 'polity' AND list_contains(c.data.parents, p.address.canonical)) THEN 2 ELSE 3 END AS tier
  FROM notes p
  JOIN inland ON p.address.canonical = inland.addr
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
)
SELECT CASE tier WHEN 1 THEN 'The empire' WHEN 2 THEN 'The Selatu, groups of provinces' ELSE 'The selat, the provinces' END AS _section,
       slug AS _ref,
       pname AS "Polity",
       within AS "Within",

       CASE WHEN people IS NULL THEN NULL ELSE format('{:,}', people::BIGINT) END AS "People",
       overview AS "Overview"
FROM tiered
ORDER BY tier, psort COLLATE NOACCENT.NOCASE
```

### Cultures and peoples {#aukhelathrgq-cultures}

The Khelathi are the people of the river valley. Their note holds the customs of the culture.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
)
SELECT c.address.slug AS _ref,
       c.name.full AS "Culture",
       c.description AS "Overview"
FROM notes c
WHERE c.type = 'lore'
  AND c.subType = 'culture'
  AND NOT list_contains(coalesce(c.tags, []), 'gm')
  AND c.address.canonical IN (
    SELECT x.data.culture
    FROM notes x
    JOIN lands ON x.address.canonical = lands.addr
    WHERE x.data.culture IS NOT NULL
  )
ORDER BY c.nameSort COLLATE NOACCENT.NOCASE
```

### Regions {#aukhelathrgq-regions}

Each region is listed under the polity that governs it.

```sql {section-level=4}
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
),
grp(addr, label) AS (
  SELECT p.address.canonical,
         coalesce((SELECT q.name.full FROM notes q
                   WHERE q.address.canonical = p.data.parents[1]
                     AND coalesce(len(q.data.parents), 0) > 0), p.name.full)
  FROM notes p
  WHERE p.type = 'affiliation' AND p.subType = 'polity' AND NOT list_contains(coalesce(p.tags, []), 'gm')
)
SELECT coalesce(grp.label, 'Under no single polity') AS _section,
       r.address.slug AS _ref,
       r.name.full AS "Region",
       r.description AS "Overview"
FROM notes r
JOIN lands ON r.address.canonical = lands.addr
LEFT JOIN notes g ON r.data.government IN (g.address.canonical, g.documentation)
LEFT JOIN grp ON grp.addr = g.address.canonical
WHERE r.type = 'place' AND r.subType = 'region' AND r.shortcode <> 'aukhelathrgq'
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY (grp.label IS NULL), grp.label COLLATE NOACCENT.NOCASE, r.nameSort COLLATE NOACCENT.NOCASE
```

### Cities and towns {#aukhelathrgq-towns}

Each settlement is listed under the polity that governs it, largest first. The Within column names the region it lies in.

```sql {section-level=4}
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
),
grp(addr, label) AS (
  SELECT p.address.canonical,
         coalesce((SELECT q.name.full FROM notes q
                   WHERE q.address.canonical = p.data.parents[1]
                     AND coalesce(len(q.data.parents), 0) > 0), p.name.full)
  FROM notes p
  WHERE p.type = 'affiliation' AND p.subType = 'polity' AND NOT list_contains(coalesce(p.tags, []), 'gm')
)
SELECT coalesce(grp.label, 'Under no single polity') AS _section,
       r.address.slug AS _ref,
       r.name.full AS "Settlement",
       coalesce(r.data.type, r.subType) AS "Kind",
       CASE WHEN r.data.population.apparent IS NULL THEN NULL
            ELSE format('{:,}', r.data.population.apparent::BIGINT) END AS "Population",
       (SELECT string_agg('[[' || w.address.slug || '|' || w.name.full || ']]', ', ' ORDER BY w.nameSort)
        FROM notes w
        WHERE list_contains(r.data.parents, w.address.canonical) AND NOT list_contains(coalesce(w.tags, []), 'gm')) AS "Within",
       r.description AS "Overview"
FROM notes r
JOIN lands ON r.address.canonical = lands.addr
LEFT JOIN notes g ON r.data.government IN (g.address.canonical, g.documentation)
LEFT JOIN grp ON grp.addr = g.address.canonical
WHERE r.type = 'place' AND (r.subType = 'district' OR (r.subType = 'settlement' AND r.data.type IN ('metropolis', 'city', 'town')))
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY (grp.label IS NULL), grp.label COLLATE NOACCENT.NOCASE, r.data.population.apparent DESC NULLS LAST, r.nameSort COLLATE NOACCENT.NOCASE
```

### Villages {#aukhelathrgq-villages}

Villages and hamlets are counted under their polity, and each one is named in the last column. Villages with no public polity are counted in one row of their own.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
)
SELECT g.address.slug AS _ref,
       coalesce(g.name.full, 'Villages with no public polity') AS "Polity",
       count(*) AS "Villages",
       string_agg('[[' || r.address.slug || '|' || r.name.full || ']]', ', ' ORDER BY r.nameSort) AS "Names"
FROM notes r
JOIN lands ON r.address.canonical = lands.addr
LEFT JOIN notes g ON r.data.government IN (g.address.canonical, g.documentation)
  AND g.type = 'affiliation'
  AND g.subType = 'polity'
  AND NOT list_contains(coalesce(g.tags, []), 'gm')
WHERE r.type = 'place'
  AND r.subType = 'settlement'
  AND (r.data.type IS NULL OR r.data.type NOT IN ('metropolis', 'city', 'town'))
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
GROUP BY g.address.slug, g.name.full, g.nameSort
ORDER BY (g.name.full IS NULL), g.nameSort COLLATE NOACCENT.NOCASE
```

### Sites and features {#aukhelathrgq-sites}

Ruins, landmarks, natural features and buildings of the land, by kind.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aukhelathrgq' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
)
SELECT r.address.slug AS _ref,
       r.name.full AS "Place",
       r.subType AS "Kind",
       (SELECT string_agg('[[' || w.address.slug || '|' || w.name.full || ']]', ', ' ORDER BY w.nameSort)
        FROM notes w
        WHERE list_contains(r.data.parents, w.address.canonical) AND NOT list_contains(coalesce(w.tags, []), 'gm')) AS "Within",
       r.description AS "Overview"
FROM notes r
JOIN lands ON r.address.canonical = lands.addr
WHERE r.type = 'place'
  AND r.subType IN ('site', 'feature', 'structure')
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY r.subType, r.nameSort COLLATE NOACCENT.NOCASE
```
