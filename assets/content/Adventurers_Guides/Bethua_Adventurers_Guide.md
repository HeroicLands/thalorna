---
shortcode: bethuaadvguide
name: {full: Bethua Adventurer's Guide}
type: doc
subType: settingguide
description: A short player and GM introduction to Bethua—the matriarchy, its Houses and its law on men, its water and its fleet, and the ways a campaign begins there.
tags: []
data: {packFolder: adventurersguides, culture: bethuanclt}
---

> The ship comes into the bay of [[place-bethura|Bethura]] in the cool of the morning, oars dipping slow, and the water inside the headlands lies flat and green as glass. The whole city faces you as it rises: the quays and the long stone warehouses along the harbor-front, then roofs of red tile climbing the slope among orchards, then the temple roofs at the top, white columns catching the early sun. A breeze off the land brings orange blossom, wet stone and the brine smell of the murex vats, where the dyers' cloth hangs drying in sheets of deep purple. The quay is busy and orderly. Bare-chested men in linen kilts roll oil jars down the gangplanks and stack them without a word wasted, and a woman in a gray mantle walks the line of them with a wax tablet, marking each jar as it passes. Two women of the [[affiliation-spearsisterhood|Spear-Sisterhood]] stand at the head of the quay in bronze and white linen, spears grounded, watching the porters, not the ships.
>
> A woman in a mantle of saffron edged with purple comes down to the foot of your gangplank with a clerk at either shoulder, both of them women, each carrying a sealed case. Her eyes go to the sword at your hip, rest there a moment, then move to the Spear-Sisters and back. "House [Othris-Khanu]{.name data-type="affiliation/lineage"}," she says, before anything else. "I am [Kitvaria]{.name data-type="being/npc"}, its factor on this quay." Then, in the brisk speech of the docks: "_En-telekas'sh khabetun plios et-degan_." Her clerk gives it in plain words, without being asked: the quay's warehouse is full; pay the customs-due. Kitvaria holds out her hand, palm up, for your manifest.

The [[affiliation-mtrrchybth|Matriarchy of Bethua]] lies on the northern shore of [[place-xerathia|Zerathia]], between the [[place-okharisrgn|Okharis Region]] and the [[place-aukhelathrgq|Au'Khelathu Region]], facing the [[place-ankrscntnnt|Ankaris Continent]] across the [[place-vylarianse|Vilérian Sea]]. Its coast is orchard country of citrus, olive, vine, fig and pomegranate, and its old ports are among the most cosmopolitan in the south. Inland the rain fails, and the interior lives on water that a sworn order of engineer-priestesses brings to it by aqueduct, tunnel and canal. Bethua won its freedom from a Helonik mother-country with Khelathi help, and its treasury, its water and its money still carry Khelathi names.

**The one thing to understand first: in Bethua a man is in someone's charge.** Property, title and authority pass from mother to daughter. A Bethuan man cannot own property, inherit, make a contract in his own name or stand in court except through the woman responsible for him, and no man may carry a weapon or armor on pain of death unless he is authorized. The law is written for Bethuan men, and a foreign man with a sword at his hip is something the Spear-Sisters must decide about.

## What You Meet First

The House is the unit of everything. A Dómissa leads it, it owns the land, the workshops, the boats and the cargoes, and a Bethuan woman introduces herself by her House before her own name. The realm stands on two pillars: the [[affiliation-sacredcollege|Sacred College]] of high priestesses of the [[affiliation-lusinia|Faith of Lusinia]], the [[affiliation-zunelas|Faith of Zunelas]] and the [[affiliation-olvenia|Faith of Ólvenia]], and the [[affiliation-councilhouses|Council of Houses]] of the matriarchs. The Metrissa, queen and high priestess at once, sits where they meet and wears the [[miscgear-veilpurple|Purple Veil]].

A foreign man who trades here is served fairly, his coin taken and his contracts honored, and he is met throughout with a cool condescension. A foreign woman trading on her own account is dealt with woman to woman and may find Bethua the easiest market on the coast. An official of Au'Khelathu, man or woman, is received with marked deference, and everyone watching is meant to notice. Bethua strikes no coin of its own; purses hold Khelathi weight-pieces ([[lore-aukhlthcrncy|Au'Khelathu Currency]]), and large sums move as letters of credit sealed by [[affiliation-bthntrdhss|The Bethuan Trade-Houses]].

## Where to Go

Bethura, the capital, seats both councils and the federation of the Trade-Houses; a Great House's letter is good at any other Great House, and a Junior House's paper is rarely taken outside the city that issued it. [[place-ashira|Oshira]] on the coast is the seat of House [Khalath-Mara]{.name data-type="affiliation/lineage"}, the oldest and proudest of the Great Houses, and the canton's Hégissa sits there beside it. Inland, [[place-sehela|Sehela]] is a grain-village of the dry south, held by [House Khalithon]{.name data-type="affiliation/lineage"} and kept alive by channels the engineer-priestesses maintain. Beyond it, the line between green wheat and straw-colored grass is wherever the water stops, and the southern borderlands are shared with nomads who pay tribute rather than obey. [[affiliation-bethuanflt|The Bethuan Fleet]], the best navy in the region, escorts the convoys and wages a deniable privateer war on Vilérian shipping.

Do not mistake an unarmed Bethuan woman for a defenseless one: the [[skill-charissa|Kharessa]], an open-hand and kicking art built on speed, is taught to every woman of the Spear-Sisterhood and to many free women besides.

## People to Meet

The realm's year turns on a quarrel over grain. The Houses want to sell it to the Khelathi patron, and the Sacred College wants it held for the cisterns. [[being-amithenakrvn|Amithena of House Kervanion]], the Metrissa, has not chosen between them. [[being-aseliakhlthmr|Aselia of House Khalath-Mara]] is the Matriarch of the oldest Great House and the senior voice of the [[affiliation-councilmatriarchs|Council of Matriarchs]], and she has not said which way her House leans. [[being-ibinethsufrs|Ibinetha of House Sufiris]] is the Hégissa of the coast, who holds its courts and levy in the Metrissa's name. [[being-tazithakhlthn|Tázitha of House Khalithon]] is the Dómissa of Sehela, whose tenants need the surplus in a dry year. [[being-nikhtirahdrths|Nikhtira Hadrithos]] is a warrant-captain of the Fleet who wants a berth in the grain convoy.

Two others are on the road south: [[being-rshrhssfrn|Rashira of House Safiron]], a Grammatissa who fled the Matriarch's justice and is a fugitive from the crown, and [[being-lmbhrpdhnn|Lámbira Pédhinion]], a bounty hunter born at Sehela who is on her trail. The rest of the Bethuans a party is likely to meet:

```sql
SELECT address.slug AS _ref,
       name.full AS "Person",
       data.occupation AS "Occupation"
FROM notes
WHERE type = 'being'
  AND data.culture = 'thalorna-note-lore-bethuanclt'
  AND subType IN ('npc', 'character')
  AND state = 'full'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Ways In

A Trade-House pays you in paper and a rival House refuses to honor it three ports along. At Oshira a ship's master has a claim against a Khalath-Mara factor that goes before a judge who dines at the House's table, and Ibinetha wants a witness who belongs neither to the House nor to the canton. The grain convoy is the season's great charter: Nikhtira Hadrithos will take a party that can arm a galley's deck, and a Vilérian captain wants a crew to find out which Bethuan galley took his cargo, a question the Fleet's warrant-captains answer slowly and with a straight face.

At Sehela the Dómissa Tázitha wants someone to carry her tenants' case to Bethura before the Metrissa decides the sale, and the Metrissa herself, pressed by the Council of Houses to sell and by the Sacred College to keep, hires strangers to make a count both pillars must accept. A qanat in the interior has failed, the engineer-priestesses of the [[affiliation-orderwaters|Order of the Waters]] want to know whether the collapse was an accident, and the village beside it is watching its fields brown. Aselia's silence is its own commission: the Houses read it as the Matriarchs', and a party that learns which way Khalath-Mara leans can sell the knowledge to either side.

:::secret {title="Scenarios that begin here"}
The commissions at Sehela and in the interior run as the scenarios [[scenario-hrvstcntdtwc|A Harvest Counted Twice]]{.show} and [[scenario-grnpstthln|The Green Past the Line]]{.show}.
:::

A keeper of the sealed rolls of the [Purple Warrant]{.name data-type="lore/law"}, the crown's commission for privateers, has fled with one of them, and a party that rides with the thief-taker Lámbira Pédhinion may be sent after her.

## Hymns, Rolls and Quay Tales

A newcomer hears these quoted in the gardens, the Council's hall and the wine-shops of the quay long before anyone explains them:

- [[lore-loomworld|The Loom of the World]] is the hymn the temple's girls sing at First Growth, in which the World-Weaver sets the warp of the world and leaves the dry country for her daughters to weave.
- [[lore-headofroll|The Head of the Roll]] is read whenever a House-Mother takes her seal, and tells of the Dry Year, when a woman sat on the lid of the first cistern and read the names of everyone who drank.
- [[lore-dorashospraise|The Praise of Dorashos]] is sung over every new cadre of Spadai, for the eunuch-warrior who ended a rising on the Bethura quay by naming each man's mother: [Strength held, and the blade asleep.]{.verse}
- [[lore-jubenoswine|How Júbenos Sold the Captain's Wine]] is the oarsmen's tale of a northern captain who would deal only with the master, and the porter who said he was one. A foreign man who insists on the master should know it.
- [[lore-risakostest|The Testimony of Rísakos]] is a tunnel-digger's deathbed testimony, read aloud by the engineer-priestesses each time they begin a new well.
- [[lore-vigilwatch|The Watch-Song of the Vigil]] is sung on the galleys at anchor through the night of the Thunderhead Vigil, and counts the year's lost ships.

## Where to Read Next

- [[affiliation-mtrrchybth|The Matriarchy of Bethua]] for the two pillars, the titles and the election of the Metrissa
- [[lore-bethuanclt|The Bethuans]] for the House, the place of men and what a person owes
- [[place-bethura|Bethura]] for the capital, its water and its quays
- [[affiliation-bthntrdhss|The Bethuan Trade-Houses]] and [[affiliation-bethuanflt|the Fleet]] for commerce and the privateer war
- [[skill-bethunlng|Bethuan]] for the two registers and the Khelathi loanwords

## Glossary

Gezan and qelu are loanwords from [[lore-khelathiclt#glossary|Au'Khelathu]].
