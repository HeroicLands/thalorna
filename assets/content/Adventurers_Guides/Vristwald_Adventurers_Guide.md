---
shortcode: vrystwaldadvguide
name: {full: Vristwald Adventurer's Guide}
type: doc
subType: settingguide
description: A player and GM introduction to Vristwald and the Varokh, with their forest, their villages and three seats, their totems and their dead, and the ways a campaign begins there.
tags: []
data: {packFolder: adventurersguides, culture: varokhiclt}
---

> For three days the boat has worked upriver between walls of spruce and birch, and this morning the fog lies on the water so thick that you hear [[place-grimholt|Grimholt]] before you see it: an adze biting wood, a dog, a woman's voice calling a number twice. Then the fog thins and the landing is there. A palisade of split logs, gray with age and green with moss at the foot, runs down to the water; inside it, steep roofs of bark and turf breathe smoke into the cold. The wharf planks are black and slick under your boots. Bundled pelts of marten, beaver and fox lie stacked on them, and the air smells of wet fur, tallow, pine pitch and the river. Birch leaves, already yellow, float past the pilings.
>
> On the wharf, women in dark wool gowns and fur-trimmed hoods move from bale to bale with knotted tally-cords at their belts, and one of them argues with a Velanthian grain-boatman in his own tongue, then turns and finishes the argument in another. Men and boys stand back by the gate under the carved post of a great fish, axes on their shoulders, watching your boat and saying nothing. Two slaves in undyed wool carry water up from the river in yoked buckets. A tall woman with a weathered face, ash-blond braids bound in leather and a heavy amber bead at her throat steps down onto your boat's gunwale as easily as onto a stair. "Grimholt _vel stur_," she says, setting her village beside its totem: "Grimholt, and the sturgeon." She lays a hand flat on her chest. "[Hrodwin Balthskorn]{.name data-type="being/npc"}. I keep the stores of my house." She looks you up and down, then your cargo. "You sleep under my roof tonight." Before you can answer, she has cut the cord on your top bale, lifted out a pelt and blown into the fur to see how thick it lies at the root.

[[place-vrystwald|Vristwald]] is dense forest and slow brown rivers between the Nordmal kingdoms to the north, [[place-velanthrgn|Velanthia]] to the east and the lands of the [[affiliation-vylarinmpr|Vilérian Empire]] to the south. About half a million [[lore-varokhiclt|Varokh]] live in it, in villages of 200 to 500 people behind timber palisades, and they live nowhere else. There are no towns and no cities, and there never have been. In summer the rivers are the roads; in deep winter they freeze and become roads of another kind for sleds and war-bands. The Varokh are a small people by any neighbor's count, and the Nordmen, who are feared on every coast within reach of a longship, rate them as worse.

**The one thing to understand first: nothing stands above the village.** No king, no capital, no council sits over the Varokh between dangers, and nobody can speak for them all. Each village is governed by its own three seats, and the next village along the river owes it nothing. A traveler who wants safe passage, a bargain or a truce makes it village by village, and a promise from one carries no weight a day's paddle downstream. That is also why no army has ever conquered Vristwald: there is nothing to capture.

## Choose a River

Vristwald falls into five reaches, each named for the country it faces. None of them is a government.

- [[place-falkhaven|Falkhaven]] faces the western shore and the Nordmal frontier. At [[place-falkensten|Falkenstein]], a hill fort that commands the easiest crossing for leagues, Nordmal expeditions and Varokh counter-raids have met more than once.
- [[place-edriwald|Edriwald]] turns around the bay toward [[place-elavendre|Élavendre]], where fishing villages share their landings season by season.
- [[place-thornwald|Thornwald]] meets Velanthia, the most permeable border in the region. At [[place-thornhaven|Thornhaven]] the villagers look as much like Velanthian river-folk as their own kin, and at [[place-frithhaven|Frithhaven]] the Other Chief keeps a truce at the water with children of both sides in her household as surety.
- [[place-skathwald|Skathwald]] lies where [[lore-grukarfolk|Grukar]] nests grow thicker toward [[place-grkrhlmrgn|Grukarholm]]. Its villages watch their paths through every season and are the poorest and most embattled in the forest.
- [[place-vandstein|Vandstein]] faces the southern highlands toward Viléria, where overgrown imperial forts tempt treasure-hunters and the pass scouts serve no foreign claimant.

At the center of the forest stands [[place-vethwald|Vethwald]], the Deepwood, where the canopy lets in little light even at midsummer. [[place-dunkelwald|Dunkelwald]] keeps the oldest rites there under its Shaman, and [[place-eichengrnd|Eichengrund]] follows a woman War Chief whose visions some call blessed and some call demonic. Along the rivers, Grimholt trades furs down and grain up, and [[place-waldburg|Waldburg]], at 800 people the largest gathering in the forest, holds a seasonal market at its crossing. Its market peace, kept by the _Frithmund_, rests on one plain rule: a killing at the market is answered at once by every tribe present.

```sql
SELECT address.slug AS _ref,
       name.full AS "Village",
       data.population.apparent AS "People"
FROM notes
WHERE type = 'place'
  AND subType = 'settlement'
  AND data.culture = 'thalorna-note-lore-varokhiclt'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY data.population.apparent DESC, name.full COLLATE NOCASE
```

The [[place-vrystwldrvrs|rivers]] change with the year. A river party covers ground far faster than walkers in summer, the spring thaw stops both, and in _grema_, deep winter, the frozen channels carry sleds, traders and raiders alike.

## Three Seats, No Throne

> Hrodwin's hall is long and low, its roof posts carved with fish and knots, its air thick with smoke from a fire banked under ash. At the near end a gray man sits mending a net. At the far end the War Chief, a young man with a split lip, sits on a bench with his axe across his knees and does not look up. Hrodwin walks you past both of them to a third bench, where a woman in a russet hood is counting knots on a cord, and puts your bales down in front of her.

Each village has three elders, the Frodrád, with one vote each, so a vote of the three never ties and in the vote the three are equal; which seat is the strongest differs from village to village. The Weskár, the Shaman, keeps the village's totem and rules on sacred breaches. The War Chief, the _Harthúl_, leads the war-band and keeps the peace. The Other Chief, the _Theodár_, hears trade, custom, debts, inheritance and blood-payment before witnesses, and in most villages answers for its dealings with outsiders. A matter that crosses their duties goes to the three together. Each seat passes its own way: the Shaman trains and names an apprentice, band leaders contest the War Chief's seat by their deeds, and the people acclaim an Other Chief from among the proven assistants. A village can withdraw its support from any of them.

Below the seats runs a ladder of standing. A Druthmund is a full member of a kindred, holding a true name earned at eth-kethrun, the rite of adulthood, through a deed of significance. A Hrodthúl bears a charge on renown already won, as a Shaman's apprentice or a hunting-band leader. An Edrimund is free and sheltered by a household not of their blood, without a voice at the moot. An Othmund is enslaved and answers to the _othris_, the mistress of the house. At the bottom stands the Vristrith, cast out by their own kin and claimed by nobody, owed neither shelter nor vengeance.

Only imminent danger lets several villages' elders meet, acclaim a common War Chief and call a muster, and that command ends with the response. The brief unity has broken more than one Vilérian legion without leaving a government behind it.

## Who Trades, Who Fights

The work divides three ways, and a stranger meets all three on the first day. Slaves do the labor: they tend stock, haul wood and water and work the fields. Men train for war as their whole occupation, from boyhood. Women run everything else: the traplines and the fur trade from end to end, the boats and the _morth_, the landings where they put in, the stores and the household, the prices and the languages of trade.

So a foreigner who comes to trade deals only with women. They have been down the rivers, know what a _skurn_, a pelt prepared for market, fetches in three markets, and speak enough of two or three tongues to know when they are lied to. A foreigner who comes to fight meets men who have mostly never left the forest. No chief bargains at a landing.

Furs are the great export, with amber, wax, honey, hides, tallow, timber and river fish behind them, and slaves. People taken on the Velanthian frontier or off raided coasts go down the rivers to Nordmal buyers and eastern traders, and Vristwald is a conduit for them more than a destination. A tribe pays _hova_, ransom, for its own captives as a matter of course, and Nordlanders are usually ransomed too; a captive from a southern coast seldom has kin within reach to pay, and stays as household labor. [[lore-vylrncrncy|Vilérian coin]] is the money where money is used at all, though no Vilérian paper is honored; most dealing runs through [[lore-bartercnmy|the Barter Economy]] and [[lore-kinhalcrdt|Kin and Hall Credit]].

## Keeping Faith

Good conduct means carrying an entrusted duty even when it costs. A warrior brings his companions home; a household mistress keeps the winter stores; a Shaman refuses a dangerous question. A prudent retreat is no disgrace unless it abandons someone pledged. An oath sworn before witnesses binds, including an oath given to an accepted outsider, and so do hospitality and a promise of safety: when Hrodwin offered you her roof, she made herself answerable for you while you sleep under it.

What gets a newcomer into trouble is usually a broken obligation:

- **An oath before a war-band is the strongest bond the Varokh know.** Nothing written replaces it, because nothing is written; Varokhi has no script. Breaking such an oath is the commonest road to Vristrith standing.
- **Do not take from a protected grove** without the Shaman's consent, and never disturb a clan mound or its grave goods.
- **Do not hunt the village's totem animal** without the Shaman's approval and the rite that protects the hunter.
- **Restitution earns more respect than revenge.** A kindred keeps a feud-cord, knotted for blood owed and untied for blood paid, and the Skathár keeps the reckoning in memory. Paying what is owed, publicly and before witnesses, ends a quarrel with honor.

## The Forest Is the Temple

> At dusk Hrodwin takes you to the edge of the clearing, where an old oak stands inside a ring of stones. Nobody speaks there. A boy sets down a wooden bowl of fish broth at its roots and backs away, and a gray-haired man with bone beads in his beard, the Shaman, kneels and presses his forehead to the bark for a long time.

The Varokh have no gods, no temples and no priesthood. Each village keeps one wesk, its totem spirit, and its Weskár tends the rites at the sacred grove and the oldest trees. The _wesketh_ binds a person or a village to that spirit; an _eldwesk_ is an ancestor addressed through it. Some people also carry a personal totem suited to their temper, beside the village's and never in its place. The [[lore-sturgeonttm|sturgeon]], the [[lore-boarttm|boar]] and dozens of other animals each mean something particular about the people who follow them. A foreign god may come home with a captive, a spouse or a returning traveler, but it gets no place beside the totem.

The dead go into the spirit world to be with their clan's wesk, and over generations they merge into the land itself. The ancestors judge there, and those they banish wander among hungry things that hunt the weak; the living do not know the grounds of that judgment. Most of the dead go into sacred ground with useful goods, warriors are often burned with their weapons, and the most revered lie in a _hrum_, a mound holding generations of a kindred's dead.

In trance the Shaman travels among the spirits and may speak with the dead, within strict limits. A Shaman may **never** ask the dead about the future, about the spirit world beyond generalities, about combat or revenge, or about anyone banished. A warrior who wants an ancestor's counsel for a vendetta, or a merchant who wants a dead father's forecast, will not get it from a Shaman who keeps faith. Herbalism, reading signs in the forest and communion with forest spirits are the rest of Varokh magic. The [[affiliation-ordoarcanis|Thordimalon]] has tried to extend its reach here and been rebuffed every time.

The year turns at the seasons with rites of its own. [Weskskald]{.name data-type="lore/gathering"}, the Totem Reciter, is a deep-winter evening when each household recites its _eldskorn_, the tally of its dead, name by name. [Weskmund]{.name data-type="lore/gathering"}, the Totem Protection, is a late-summer day spent tending sacred ground. A child is named and introduced to the clan at three months, earns a true name at eth-kethrun, and goes to the grave with the Shaman guiding the rite.

## What the Reciters Keep

Nothing in the forest is written, so its learning is what its reciters hold word for word. These works are heard most often, and their lines turn up in ordinary talk:

- [[lore-giantslayers|The Lay of the Giant Slayers]] tells how the people came out of the east to a wood the giants held; it is given at Waldburg under the market peace, and a Deepwood reciter answers it there that the people came out of the oaks.
- [[lore-feudcord|The Lay of the Feud-Cord]] is recited before the three seats when a kindred means to refuse a settlement, and its three winters of killing over one refused price are the case for restitution over feud.
- [[lore-oakwardens|The Tally of the Oak Wardens]] is the Eichthúl's _eldskorn_ at Weskskald, the dead said name by name, with the dead under the Nordheim posts at Hrindstead among them.
- [[lore-mahnrythlament|The Mahnreth Lament]] is raised every year at the turning into _grema_ over a mound that holds nobody, for the people the Grukar took, and it is the one lament held word for word.
- [[lore-dunkelcharms|The Dunkelwald Charms]] are the household charms a Deepwood mistress teaches her daughter in deep winter, from a broken bone to the price of taking from the wood.
- [[lore-youngestson|The Youngest Son's Telling]] is a Skathwald hearth tale of a feud-payment carried over the river ice, and it teaches what a witnessed count is worth.

## Neighbors and Dangers

The Grukar are the enemy no oath, hospitality or ransom reaches. A nest makes terms only through its Sha and keeps them only while they pay it, and the Varokh kill a Sha on sight rather than hear one, so no captive is ransomed and the Varokh the Grukar take are eaten. [[lore-mahnrythlament|The Mahnreth Lament]] says it once and never again: [The Grukar take no ransom. There is nobody to carry it to.]{.verse} Every Grukar colony answers to its own spawner, so what comes out of their country is an endless scatter of small raids, and a colony that outgrows its ground can wake deep in Vristwald's own forest.

The people of the [[place-nrdlndsrgn|Nordlands Region]] to the north and west share Pelwar ancestry, martial values and a good deal of custom with the Varokh, and the two peoples trade, intermarry and raid each other in turn. Twelve years ago Nordmal settlers planted hall-posts at [[place-hrindstead|Hrindstead]] in a grove the [Eichthúl]{.name data-type="affiliation/lineage"} clan claims, and the Eichthúl burned the first stockade. The oaks remain a claim neither people can give up; the [[lore-nrdhmhstry|Nordheim histories]] tell the Nordmal side.

To the south, the Vilérian [[affiliation-provncmktr|province of Moktur]] counts Vristwald its most persistent military problem. Varokh raid south for cattle, weapons and slaves, and the ruins of old Vilérian forward posts stand in the southern woods, picked over by generations of treasure-hunters. To the east, Velanthian river-princes find the frontier villages useful auxiliaries and unreliable subjects in about equal measure, and Varokh war-bands hire out to them.

:::secret
**For the GM:** Two old things lie under the forest that no note explains. Elders who meet at Waldburg in a danger bring fragments of the [Sundered Talisman]{.name data-type="miscgear"}, and no shared account says what it was or why it broke. Legends tell of giants who walked the forest before the clans, and ruins of "whatever civilization" came before the Varokh still stand in the deep woods. Either can carry a campaign as far as you want it to go.
:::

## People to Meet

A boar-bonded hunter who wants power from the old barrows, a woman War Chief whose visions trouble her own kin, a stablewoman whose horses never fail, and the Shaman who refused the forbidden questions in the [[lore-sturgeonroad|Sturgeon Road]] all have places in the forest:

```sql
SELECT address.slug AS _ref,
       name.full AS "Person",
       data.occupation AS "Occupation"
FROM notes
WHERE type = 'being'
  AND data.culture = 'thalorna-note-lore-varokhiclt'
  AND subType IN ('npc', 'character')
  AND state = 'full'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

[[being-thrnkbldtscbr|Thornak Bludtusk Barsk]] of Eichengrund is the admired warrior, strong and stubborn in defense of his people, and the danger in that ideal as well: his ambition can dress itself as protection. [[being-sndwrhldvth|Sundwira ira Hildvith wur Frithhaven]] is the quieter admiration, the woman whose care for horses protects other people's livelihoods. [[being-athlwvthrnd|Athalwa ira Vithrúnd wur Eichengrund]] holds a War Chief's seat by her war-band's acclamation.

## Ways In

A party can come up the rivers from Velanthia with a fur-buyer's boat (the [[doc-velanthiaadvguide|Velanthia Adventurer's Guide]] starts there), cross the southern highlands from Moktur, or walk in from the Nordmal frontier. A Varokh character might be a young warrior who has not yet earned a true name, a trader on the river circuit, a Shaman's apprentice, an Edrimund sheltered by a household that took them in, or a captive freed and married in. At the first landing, ask three questions: **Whose roof are you under? Before whom have you sworn? Which wesk do they keep here?**

Campaigns start well from a claim on a village. A captive taken in a failed raid still awaits ransom, and the party is sent to carry the price. A feud between a village and its daughter clearing needs witnesses to a settlement both sides will accept. A Grukar raid leaves a palisade open and nobody to bury. A Velanthian prince wants Varokh auxiliaries for a war that is not theirs, and a War Chief wants to know what he will pay.

:::secret
**For the GM:** [[scenario-ncntdfrgmnt|The Uncounted Fragments]] runs one winter of these troubles as a campaign, from the autumn freeze to the thaw muster at Harholt, while the elders decide whether to lay the fragments of the broken talisman together.
:::

:::secret
**For the GM:** The Shaman's prohibitions are the culture's sharpest tool. Any character, Varokh or foreign, can be tempted by a voice in the spirit world that offers what may not be asked: the future, revenge, the fate of the banished. Refusing is the Varokh hero's victory; accepting brings hungry things through the break, and only a public repair closes it.
:::

## Where to Read Next

- [[place-vrystwald|The region]] for the forest, its villages, its trade and its neighbors
- [[lore-varokhiclt|The culture]] for keeping faith, the dead, the household and what a person owes
- [[affiliation-vrystwldtrbs|The Vristwald Tribes]] for the three seats, the ladder of standing and the offices
- [[skill-varokhlng|The language]] for names, true names and the words the reciters keep
- [[place-vrystwldrvrs|The rivers]], [[place-waldburg|Waldburg]] and [[place-grimholt|Grimholt]] for the trade

## Everything in Vristwald {#everything-in-vrystwald}

The lists below are built from the notes themselves. Together they name every polity, culture, region, village and site of Vristwald that has a note, and a note of one of these kinds written later joins them without an edit to this guide.

### Polities {#vrystwald-polities}

The Varokh villages are bound to no common seat. Each one is governed by its own three-seat council.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'vrystwald' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
polities(addr, doc, range) AS (
  SELECT p.address.canonical, p.documentation, p.data.range
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
),
ranges(addr, member) AS (
  SELECT addr, unnest(range)
  FROM polities
),
landnotes(addr, government) AS (
  SELECT l.address.canonical, l.data.government
  FROM notes l
  JOIN lands ON l.address.canonical = lands.addr
  WHERE NOT list_contains(coalesce(l.tags, []), 'gm')
),
touches(addr) AS (
  SELECT p.addr
  FROM polities p
  JOIN landnotes l ON l.government IN (p.addr, p.doc)
  UNION
  SELECT r.addr
  FROM ranges r
  JOIN landnotes l ON l.addr = r.member
),
strays(addr) AS (
  SELECT r.addr
  FROM ranges r
  JOIN notes o ON o.address.canonical = r.member
  WHERE o.address.canonical NOT IN (SELECT addr FROM lands)
),
held(addr) AS (
  SELECT addr FROM touches
  EXCEPT
  SELECT addr FROM strays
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
         1 AS tier
  FROM notes p
  JOIN inland ON p.address.canonical = inland.addr
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
)
SELECT slug AS _ref,
       pname AS "Polity",

       CASE WHEN people IS NULL THEN NULL ELSE format('{:,}', people::BIGINT) END AS "People",
       overview AS "Overview"
FROM tiered
ORDER BY tier, psort COLLATE NOACCENT.NOCASE
```

### Cultures and peoples {#vrystwald-cultures}

Each culture below has its own note, with its customs.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'vrystwald' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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

### Regions {#vrystwald-regions}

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
  WHERE r.type = 'place' AND r.shortcode = 'vrystwald' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
WHERE r.type = 'place' AND r.subType = 'region' AND r.shortcode <> 'vrystwald'
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY (grp.label IS NULL), grp.label COLLATE NOACCENT.NOCASE, r.nameSort COLLATE NOACCENT.NOCASE
```

### Villages {#vrystwald-villages}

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
  WHERE r.type = 'place' AND r.shortcode = 'vrystwald' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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

### Sites and features {#vrystwald-sites}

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
  WHERE r.type = 'place' AND r.shortcode = 'vrystwald' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
  AND r.subType IN ('site', 'feature', 'structure', 'route')
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY r.subType, r.nameSort COLLATE NOACCENT.NOCASE
```
