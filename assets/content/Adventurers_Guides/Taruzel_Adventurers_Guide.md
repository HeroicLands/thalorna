---
shortcode: taruzeladvguide
name: {full: Taruzel Adventurer's Guide}
type: doc
subType: settingguide
description: A player and GM introduction to the island city-states of the Confederation of Taruzelian States, with their harbors, houses, guilds and quarrels, and the ways a campaign begins there.
tags: []
data: {packFolder: adventurersguides, culture: taruzelianclt}
---

> Late in the afternoon your ship clears the last breakwater, and [[place-besikar2|Besikar]] opens across the water all at once. The [Grand Harbor]{.name data-type="place/feature"} is a deep blue bowl ringed by fortified islands and crowded with hulls at anchor, their furled sails gone amber in the low sun. The sea breeze cools the sweat at your collar, but the quay stones still give back the day's heat through your boots. Along the waterfront the [Guild Quarter]{.name data-type="place/site"} stands in a row of marble faces: warehouses, counting houses and guild halls with bronze doors. Behind it the old city climbs in a jumble of tile roofs, washing lines and the domed roofs of covered bazaars. The air smells of tar, roasting coffee, cumin and fish laid out on wet stone. On the northern arm of the harbor, shipwrights' mallets keep time; in a dry-dock by the water a captured Vilérian warship sits on her keel blocks with her gilded stern flaking, and boys climb her props.
>
> Porters with rope pads on their shoulders run bales down the gangplanks while a customs clerk chalks a mark on each one. A broad-shouldered captain with gray in her braid argues freight with a factor in a blue silk coat, and a hill man in a goat-hair cloak, a curved knife at his belt, watches the bargaining without a word. A young woman with olive skin, black curls pinned under a green scarf and an ink-stained thumb crosses the planks toward you, a clerk at her heel with a brass coffee pot. "_Yutalush zarutan belginu_," she says, the merchants' blessing that wishes you fair winds and profitable voyages. "I am [Nadiya Pasharuni]{.name data-type="being/npc"}, of the house of [Pashar]{.name data-type="affiliation/lineage"}, and I keep its accounts on this quay. Sit. Drink." The cup is small and the coffee thick and sweet. Only after the second cup does she name a wage for guarding a cargo to [[place-qudumel2|Kudumel]], an insultingly low one, and wait, smiling, for you to argue.

[[place-taruzelrgn|Taruzel]] is half a dozen islands strung over 140 miles of the eastern [[place-vylarianse|Vilérian Sea]], forty to eighty miles off the coast of the [[affiliation-kngdmmrdd|Kingdom of Amradad]], and it holds no foot of the mainland. Every bay on those islands is a harbor, and every harbor has a city and a guild sitting on it. Five of those cities make up the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], and some twelve million people live in their ports, market towns, fishing villages and island hills. For centuries Taruzel was a [[affiliation-vylarinmpr|Vilérian colony]]. Twelve years ago it broke away by force of arms, with help from Amradad and the [[affiliation-empireakhlth|Empire of Au'Khelathu]] among others, and won its freedom in two days among the sandbars of the [[place-tamzirshoals|Tamzir Shoals]].

**The one thing to understand first: in Taruzel, your credit is your name.** The houses lend across distances where no court's writ runs, on nothing more than what a merchant is known to be. A hard bargain earns respect; a bargain broken makes the breaker unfinanceable from one end of the sea to the other. Nadiya's low offer was a courtesy. Taking it without argument would have told her you were not worth the time, and failing to deliver the cargo afterward would tell every factor on the quay the same thing for years.

## Choose a Harbor

Learn the harbor before you learn the city. Each of the five city-states keeps its own laws, militia and council, so a cargo lawful at one quay is contraband at the next. Smuggling and legal arbitrage, both of which profit from the gap between two cities' rules, are respectable trades here, and a party that learns the gaps has work in every port.

- Besikar is the richest city and the Confederation's capital in all but name. The [[affiliation-grandcouncil|Grand Council]] meets there, the great guilds keep their headquarters in the Guild Quarter, and the old city behind the marble is a maze of tenements and bazaars where the dock workers live. Come here for money, intrigue and patrons.
- [[place-yamuzel2|Yamuzel]] holds the narrows at the heart of the archipelago under its [[place-straitfortress|Strait Fortress]], builds the Confederation's warships, and runs on pride where Besikar runs on money. Its admirals' families govern it, and its [Veterans' Quarter]{.name data-type="place/site"} houses the sailors and marines who won the war and never received what they were promised. Come here for the navy and the anger.
- Kudumel, on the island nearest the mainland, is mudbrick and tile and the smell of camel. The caravan goods of the [[place-dunharargn|Dunhara Region]] and the [[place-khzryndsrtrgn|Khazrin Desert Region]] come over the strait to its [[place-caravangate|Caravan Gate]], its council seats hill tribesmen beside merchants, and the great guilds carry less weight there. Come here for the desert roads.
- [[place-bazunel2|Bazunel]] draws the finest ships in the islands in its [[place-designyards|Design Yards]], teaches navigation and astronomy at its [Academy of the Tides]{.name data-type="affiliation"}, and lines its [[place-paintedharbor|Painted Harbor]] with open-air theaters. It is the least guild-ridden city, and artists, free-thinkers and fugitives from guild politics find room there.
- [[place-sazumun2|Sazumun]] lines a natural harbor at the mouth of the [[place-alzriver|Alz River]] with white-walled warehouses. Its guilds rule absolutely from the [[place-houseoffactors|House of Factors]], and a captain who breaks their protocol finds no berth and no crew.

Smaller places offer their own starts. [[place-sharimun|Sharimun]] has quarries, furnace-houses and an arena whose fighters belong to a guild. [[place-pashinar|Pashinar]], facing the mainland crossing on the largest island, lives by caravan masters who stop to restock and settle prices, and a merchant who reneges there is shut out of the caravan trade for years.

```sql
SELECT address.slug AS _ref,
       name.full AS "Settlement",
       data.population.apparent AS "People"
FROM notes
WHERE type = 'place'
  AND subType = 'settlement'
  AND data.culture = 'thalorna-note-lore-taruzelianclt'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY data.population.apparent DESC, name.full COLLATE NOCASE
```

## Who Holds Power

"Every city has an equal voice in the Council," a clerk of the Grand Council tells a new arbitrator. "Count the votes by property and see whose voice carries." On paper the Confederation is a league of equal city-states with a rotating Arch-Consul. In practice the voting rules weight property, the wealthiest cities and their guilds decide the business, and the Arch-Consul presides over decisions made in back rooms.

Three great guilds hold Taruzel in fact, and you meet each of them differently.

- The [[affiliation-auricompct|Auric Compact]] financed the war and holds the Confederation's debt. You meet it as a letter of credit honored across [[place-midhalnrgn|Midhalión]], as a seal that makes a contract bind like a court order, and, if you default, as an enforcer at your door. Its counting house in Besikar stands in the old Vilérian _therkos_'s palace.
- The [[affiliation-corsairleg|Corsair League]] grew out of the captains who fought at the Shoals and is now the shipping cartel that serves as the Confederation's navy. Its members carry swords on any quay and pass customs without delay. A Taruzelian-flagged ship that sails outside the League's umbrella waits for berths and meets the occasional "mistaken" attack at sea.
- The [[affiliation-mrchntryvl|Merchantry of the Veil]] deals openly in silks, spices and rare goods and secretly in information. Its agents wear sigil rings and greet each other with phrases that sound like small talk. It moves the cargoes the other guilds will not touch, and it is the guild most likely to offer an unaffiliated crew work.

Beneath them, the [[affiliation-vezakuni|Vezakuni]] at Besikar charters the guilds, registers masters, examines apprentices and judges disputes between trades. Its head is the Dirabum, its treasurer the Kubasum, and its discipline officers, the Pazasuni, investigate charter violations. Every guild master answers to a vezakum, the warden of his trade. If your character holds a craft, the Vezakuni's register is where that craft is proved.

Inside a city, standing follows the register. A freeman of the city may trade in its markets and plead in its courts; a resident lives and works under its protection without that freedom; the unfree are bound in service or debt. Above the freemen stand the guild masters, the house factors who run a great house's ships and warehouses, and the house heads who elect the councils. A person struck from the roll loses every charter and every contract at once.

:::secret {title="The three guilds"}
**For the GM:** The three guilds need each other and trust nothing about each other. The Compact finances voyages that the League protects; the League resents the Compact's purse and keeps a romantic attachment to the war's ideals; both quietly buy the Merchantry's information. Any cargo, debt or witness that moves between them gives a party three patrons with three different reasons to want it delivered, or lost.
:::

## The Bargain and the House

> The argument runs the better part of an hour. Nadiya laughs at your second figure, taps the table at your third, and sends the clerk for a plate of honeyed pastry when you refuse her fourth. The light goes from gold to rose on the marble behind her. When at last she names a wage you can accept, she pours a third cup and holds out her hand across the table, and the clerk writes the figure in a ledger bound in green leather while the ink is still wet on his thumb.

Haggling is the courtesy here, and refusing to haggle is the insult. The negotiation is how a Taruzelian learns whom he is dealing with, and he would sooner trade at a worse rate with someone he has read than at a better one with a stranger. A foreign house that sends a factor with fixed terms and no authority to move them is understood to have declined to meet. Hospitality is lavish, and it is a statement of credit: a house that feeds forty people well is telling the harbor how liquid it is.

Sharpness belongs in the negotiation and nowhere after it. A hard bargain is a bargain; a bargain not honored is theft. The coast pays its debts with a care that surprises visitors who expect merchants to be slippery, because a defaulter loses more than money.

A house is a family and a firm at once. A marriage is a merger, a son is an apprentice and an heir, and a daughter who can read a ledger is worth more to her house than a son who cannot. Women captain ships and hold partnerships. Ask a Taruzelian what a person owes and he names his house first, then his partners, then his crew, then the city whose harbor he uses. The Confederation comes low on the list: it is twelve years old, it is run by people he can name, and he keeps his loyalty for institutions that have outlasted him.

Taruzel divides sharply, and a character's place in it shapes every encounter.

- **The guild families** live in palatial estates, patronize the arts and school their children in rhetoric, mathematics and mercantile law.
- **The middle** of independent merchants, craftspeople and ship captains is the economic backbone. The characteristic Taruzelian is a captain who owns his own hull: proud, indebted, competent, and one bad season from working for a house.
- **The harbor districts** hold the dock workers and sailors who carried the war, and they are crowded, poor and restless.
- **The hill tribes** of the larger islands speak archaic dialects, keep older traditions and resent the port cities. They sent many of the war's foot soldiers and received nothing from the peace.

Spiced meats, flatbreads, honeyed pastries and strong coffee are the food of every port, and [[skill-taruzelilng|Taruzeli]], rhythmic and long-voweled, is the working language of the guilds and the shipping lanes.

## Coin and Scrip

Land with Vilérian traveler's notes and the first moneylender you visit pushes them back across the table. The [[lore-trzlncrncy|Taruzelian currency]] uses the Vilérian denominations (1 Solden is 160 Ardin, and 1 Ardin is 8 Bits), but the coins are struck in Taruzel and banked through the [[affiliation-merazuni|Merazuni]], the treasury the Kubasum runs. The Taruzelian Solden is about 7 percent light by the Vilérian standard. It passes at face value anywhere in the islands; a Vilérian or Khelathi changer weighs it and pays less. Merazuni scrip is honored at any Merazuni-affiliated moneylender in the Confederation and at no Vilérian house, and the reverse holds too. A merchant crossing between the two converts through coin, usually at the Helionite houses that keep accounts on both sides.

## The Anger Under the Coast

> Your pilot out of Yamuzel is a gray-bearded veteran in a salt-stiff coat who smells of tar and strong coffee. He steers through the island channels by the color of the water, pale green over sand and dark blue over the channel, and never once looks at the chart. Where the Shoals open off the bow he spits over the rail. Tacked inside the door of his little deckhouse, curling with damp, is a printed sheet: a broken chain, a rising sun, a ship under a Taruzelian flag. When a Corsair League galley passes close enough to hail, he does not answer it.

Pinned in every veterans' hall is a broadsheet gone brown at the edges: a broken chain, a rising sun, a ship under a Taruzelian flag, and the words _we bleed gold for an empire that gives us nothing but chains_. The guilds printed it to raise a war. The dock workers, fishermen, tribesmen and captains who fought were promised land, guild membership, pensions and a voice in the new government, and they received a discharge and a small purse of silver.

The merchant princes answer that they never lied. They spoke of freedom, and Taruzel is free of imperial taxes, imperial _therkoi_ (governors) and conscription into foreign legions. What followed the peace is not in dispute. Prominent veterans were accused of debts they did not owe and crimes they did not commit, bought off with small posts, or imprisoned. Captains who refused to be silenced were declared outlaws, and many of them now raid guild shipping from the island channels as the [[affiliation-freecaptains|Free Captains]], the [[affiliation-unchained|Unchained]] and the [[affiliation-shoalsbrthd|Shoals Brotherhood]]. The guilds call them all pirates.

Unrest rises and is put down: a harbor strike in Yamuzel, a tax riot in Besikar's dock districts, a tribal raid on a guild caravan. The guilds answer with revoked licenses, called-in debts, blacklisted families and quiet enforcers. They send no soldiers, because soldiers make martyrs. [[affiliation-thetamzir|The Tamzir]], a battered coastal trader whose captain fought at the Shoals, works the margins of that order, and her crew is a ready-made company for a campaign.

:::secret {title="The factions and their grievances"}
**For the GM:** Every faction here has a legitimate grievance and a ledger of its own wrongs. The guilds kept the islands solvent and out of Vilérian hands; the veterans were cheated; the Free Captains are heroes to the waterfront and murderers to the families whose cargoes they burn. A party that takes a job for one side is quickly offered a better one by another. Let the players choose whom to believe.
:::

## Faith and Magic

Taruzelians are not much interested in doctrine and are very interested in omens, luck and the god who governs a particular sea route. The [[affiliation-arldnpnthn|Aureldian Pantheon]], brought by the Vilérian conquest, holds the coastal cities. Merchants favor [[lore-olveniadty|Ólvenia]] for prosperity and [[lore-marendasdty|Marendas]] for knowledge, and sailors pray to [[lore-brazemasdty|Brazemas]] of the storms before a sailing. The eastern states and the hill tribes keep the older [[affiliation-ashanpnthn|Ashaian Pantheon]], and in Kudumel it is the dominant faith; its [[place-twofirestemple|Temple of Two Fires]] holds the rites of both pantheons under one roof. Houses endow temples and publicize the endowments. A foreign priest who arrives with theology finds the ports polite and inattentive; one who arrives with a reputation for effective blessings finds them generous.

The [[affiliation-ordoarcanis|Thordimalon]] keeps chapters in the major cities, but the guilds suspect it of serving Vilérian interests and restrict its work. Hedge mages, alchemists and fortune-tellers are more common here than in Viléria, and in Kudumel the traditions that come with the caravans are practiced openly.

## What the Coast Recites

The temples and the counting-houses keep the old rolls, and the quays, the veterans' halls and the hill fires keep the rest. These works are heard most often, and their lines turn up in ordinary talk:

- [[lore-seaowednothing|When the Sea Owed Nothing]] is read from Besikar's breakwater at [[lore-harbordue|The Harbor Due]] each spring, when every house carries a stone down to the water and the First throws half a tally into the harbor mouth.
- [[lore-askedforayear|Of the One Who Asked for a Year]] is read at home on the nights of the [[lore-silentpassage|Festival of the Silent Passage]], the story of a great lender who tries to buy a year from death and is not even refused.
- [[lore-honeyowed|The Honey Owed Under the Water]] is a captain's tale of a jar of honey bargained to a sea-thing for passage forever, and of the house that still pays it.
- [[lore-hullstrongroom|The Dispute of the Hull and the Strongroom]] is the [[lore-goldenharvest|Festival of the Golden Harvest]] comedy in which a ship and a counting-house boast until the goddess's priestess makes them partners.
- [[lore-paidattheshoals|What Was Paid at the Shoals]] is the veterans' song of the four things promised and the four coins paid, sung in Yamuzel's halls under the broadsheet.
- [[lore-roadpaidthrice|The Road Paid Three Times]] is the hill tribes' telling of a man who took three wages for one pass, and of the war the hills fought without a paper.

## Neighbors

Across the strait to the east, the Kingdom of Amradad holds the shore where the caravan roads reach the sea. Amradad, long hostile to Viléria, was among those who helped Taruzel win its independence, and relations with it are cordial. Beyond the Amradi shore, the nomads of Dunhara and the Khazrin hold the overland routes the island cities depend on, a relationship that profits both sides and is seldom easy.

The empire in [[place-vylariargn|Viléria]] is officially correct and privately hostile, and its agents gather intelligence in every Taruzelian port. [[place-helionis|Helionis]] is Taruzel's natural trading partner, and the [[affiliation-byzarianlg|Bizarian League]] its great rival at sea. Au'Khelathu kept the rebellion alive with gold, weapons and advisors in its first desperate months, and the merchant princes repay that debt quietly with lower harbor fees for Khelathi ships.

## People to Meet

Every side on the coast courts [[being-zbzmjkdn|Zabuzum Jakuduni]], captain of [[affiliation-thetamzir|the Tamzir]] and a hero of the Shoals. In the veterans' halls a party meets [[being-rzznpddn|Razzina Padduni]] of Yamuzel and [[being-zlmrzzn|Zilmar Ezzinu]] of Besikar; on the water, the Free Captain [[being-nzzntrshn|Nazzuna Tarshuni]]; and in Besikar the banker [[being-trmnqzkn|Tirmana Qizikuni]], the Kubasum [[being-yshdyjkdn|Yushuduya Jakuduni]] and this year's Arch-Consul, [[being-dnshkmn|Danashu Kumuni]]. At Yamuzel the admiral [[being-dlzrtndn|Delzuru Tanaduni]] wants a toll on the narrows. A chandler in Sharimun, a gladiator who won his freedom in its arena and a glassmaker whose birds stand in guild halls have their own business in the islands. These Taruzelians offer places to begin:

```sql
SELECT address.slug AS _ref,
       name.full AS "Person",
       data.occupation AS "Occupation"
FROM notes
WHERE type = 'being'
  AND data.culture = 'thalorna-note-lore-taruzelianclt'
  AND subType IN ('npc', 'character')
  AND state = 'full'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Ways In

Four kinds of party find work on the islands, and each carries a grievance the coast shares.

| Party concept             | What binds it to the present                           |
| ------------------------- | ------------------------------------------------------ |
| Clerks of a banking house | Council seats and credit passing from house to house   |
| Veterans of the Shoals    | Plots promised, a purse of silver paid, nobody to lead |
| A Free Captain's freemen  | Prize money the war never paid                         |
| Strait watchers           | The empire's war-port across the narrows               |

A party can arrive on a merchant ship at Besikar, cross the strait from Amradad with a caravan, or come aboard a Khelathi trader bound for the islands. A Taruzelian character might be a captain's mate whose captain owes the Compact, a scribe of the Academy of the Tides with charts a guild wants, a veteran's daughter who keeps her father's broadsheet, or a tribesman come down from the hills to collect what the cities promised. At the first quay, ask three questions: **Whose credit are you trading on? Which guild's flag do you sail under? Which side were you on at the Shoals?**

Campaigns start well from a debt. A house calls in a loan from a captain who cannot pay, and the party is hired to collect, to hide him, or to sail his last cargo. A guild needs a witness moved quietly between two cities whose laws disagree about what she saw. A Free Captain offers a fair price for a manifest the Corsair League would kill to keep. A Vilérian agent wants something from the [[place-grandcnclhall|Grand Council Hall]] and will pay in coin no Taruzelian changer will touch.

:::secret {title="The debts of Taruzel"}
**For the GM:** Taruzel's debts are the engine of play. The Confederation owes the Compact; the merchant princes owe Au'Khelathu and the veterans; the veterans owe nobody and know it. A party that learns who holds which debt can bring down a house, free a prisoner or start the second revolution the waterfront has been waiting for. Decide early how far the guilds will go to keep that ledger closed.
:::

:::secret {title="How the ways in fit together"}
**For the GM:** These ways in are written as scenarios. [[scenario-mnthbfrrvw|The Month Before the Review]]{.show} is the campaign frame for the month before the Fleet Review, and it gathers four: [[scenario-lstbtnrrws|The Last Boat Through the Narrows]]{.show} for the Review and the rising, [[scenario-frmnspttn|The Freeman's Petition]]{.show} for a Free Captain's claim carried into the Grand Council Hall, [[scenario-clsdroll|The Closed Roll]]{.show} for the Qizikuni's letters and the treasury's audit, and [[scenario-hllsndrfrtrs|The Hulls Under the Fortress]]{.show} for the strait seen from the Vilérian side. Across the strait, [[scenario-qrtrdyoldrgn|The Quarter Day of an Old Reign]]{.show} is the frame in the capital of the empire Taruzel left.

| Party concept             | Where it starts                                                   |
| ------------------------- | ----------------------------------------------------------------- |
| Clerks of a banking house | [[scenario-clsdroll\|The Closed Roll]]{.show}                     |
| Veterans of the Shoals    | [[scenario-lstbtnrrws\|The Last Boat Through the Narrows]]{.show} |
| A Free Captain's freemen  | [[scenario-frmnspttn\|The Freeman's Petition]]{.show}             |
| Strait watchers           | [[scenario-hllsndrfrtrs\|The Hulls Under the Fortress]]{.show}    |

:::

## Where to Read Next

- [[affiliation-cnfdrtntrzlnstts|The Confederation]] for the war of independence, the betrayal of the veterans and the Grand Council
- [[lore-hstrymdhln|The History of Viléria and Midhalión]] for the centuries Taruzel was a province, and the war that ended them
- [[place-taruzelrgn|The region]] for the islands, the five cities and the waters between them
- [[lore-taruzelianclt|The culture]] for the houses, the bargain and what a Taruzelian owes
- [[affiliation-auricompct|The Compact]], [[affiliation-corsairleg|the League]], [[affiliation-mrchntryvl|the Merchantry]] and [[affiliation-vezakuni|the Vezakuni]] for the guilds that rule
- [[lore-trzlncrncy|Money]] and [[skill-taruzelilng|the language]] for coin, scrip and names
- [[affiliation-thetamzir|The Tamzir]] for a ship and crew ready to sail

## Glossary

Ardin, Solden and Bit are loanwords from [[lore-vylarianclt#glossary|Viléria]].

## Everything in Taruzel {#everything-in-taruzelrgn}

The lists below are built from the notes themselves. Together they name every polity, culture, region, city, town and site of Taruzel that has a note, and a note of one of these kinds written later joins them without an edit to this guide.

### Polities {#taruzelrgn-polities}

The confederation comes first, then the city-states that form it, then the councils and guild boards that govern towns inside the city-states.

```sql {section-level=4}
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'taruzelrgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
nested(addr) AS (
  SELECT DISTINCT q.address.canonical
  FROM notes q
  WHERE coalesce(len(q.data.parents), 0) > 0
),
tiered AS (
  SELECT p.address.slug AS slug, p.name.full AS pname, p.nameSort AS psort, p.description AS overview,
         coalesce(p.data.territorial_population.apparent, p.data.territorial_population.actual) AS people,
         (SELECT string_agg('[[' || q.address.slug || '|' || q.name.full || ']]', ', ' ORDER BY q.nameSort)
          FROM notes q
          WHERE list_contains(p.data.parents, q.address.canonical) AND NOT list_contains(coalesce(q.tags, []), 'gm')) AS within,
         CASE WHEN coalesce(len(p.data.parents), 0) = 0 THEN 1 WHEN nested.addr IS NULL THEN 2 ELSE 3 END AS tier
  FROM notes p
  JOIN inland ON p.address.canonical = inland.addr
  LEFT JOIN nested ON nested.addr = p.data.parents[1]
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
)
SELECT CASE tier WHEN 1 THEN 'The confederation' WHEN 2 THEN 'The city-states' WHEN 3 THEN 'Councils and guild boards' ELSE 'Councils and guild boards' END AS _section,
       slug AS _ref,
       pname AS "Polity",
       within AS "Within",

       CASE WHEN people IS NULL THEN NULL ELSE format('{:,}', people::BIGINT) END AS "People",
       overview AS "Overview"
FROM tiered
ORDER BY tier, psort COLLATE NOACCENT.NOCASE
```

### Cultures and peoples {#taruzelrgn-cultures}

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
  WHERE r.type = 'place' AND r.shortcode = 'taruzelrgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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

### Regions {#taruzelrgn-regions}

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
  WHERE r.type = 'place' AND r.shortcode = 'taruzelrgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
WHERE r.type = 'place' AND r.subType = 'region' AND r.shortcode <> 'taruzelrgn'
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY (grp.label IS NULL), grp.label COLLATE NOACCENT.NOCASE, r.nameSort COLLATE NOACCENT.NOCASE
```

### Cities and towns {#taruzelrgn-towns}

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
  WHERE r.type = 'place' AND r.shortcode = 'taruzelrgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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

### Sites and features {#taruzelrgn-sites}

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
  WHERE r.type = 'place' AND r.shortcode = 'taruzelrgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
