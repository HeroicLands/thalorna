---
shortcode: valuewrks
name: {full: How Value Works, en: [Base Values and Prices]}
type: lore
subType: economy
description: "How the GM turns an item's base value into a price in a place: the base value in the reference Ardin, each currency's default par to the Ardin, and a region's price level by kind of goods."
tags: [reference, currency, economy, cross-realm]
---

Every item of gear carries one number, and that number is not the price of the item anywhere in the world. It is a yardstick. A price in a place comes from three pieces: the item's base value, the default par of the local coin to the Ardin, and, where a region note states one, the region's price level for that kind of goods. The GM may change a par or a price level, and may also ignore both.

## The Base Value

The number in the gear catalog is the item's **base value**: what it is worth in the reference Ardin, which is the Vilérian Ardin. The gear catalog, which other settings share, writes its numbers in pence, and Thalorna reads one penny as one Ardin, so a number in the catalog is that many Ardin of base value with no conversion. In an item's cost or value, a bare α means the reference Ardin wherever the item is, so the figure is the base value; this differs from prose, where a bare mark is the local coin. A [[weapongear-batlswd|Battlesword]] has a base value of 240, a day's [[miscgear-stdrtns|Standard Rations]] 2 and a [[miscgear-breadryelo|rye loaf]] ¼. The catalog notes keep these numbers. They give every object one stable value against which the GM compares a sword, a field and a debt, whatever coin a place uses.

## The Price in a Place

The price in a place is the base value times the region's price level for that kind of goods, in the local coin at the par:

> **price** = base value × price level, converted to the local coin at its default par

Default par
: what the local coin is worth against the reference Ardin. A currency note states the default par of its coin, and the GM may change it; where a currency note states none, the GM sets one.

Price level
: a multiplier on the base value for one kind of goods, such as grain, cloth or weapons, stated in a region note. A region note gives levels by kind of goods and never a figure for a single item. Where a region states no level, the level is 1, and the price is the base value at the par.

A level above 1 makes a kind of goods dear in that region and a level below 1 makes it cheap. The par and the level are separate dials: the par says what the coin is worth, and the level says what the goods cost in that place.

## Worked Examples

### At the Default Pars

The Battlesword and the rye loaf, at a price level of 1, in three currencies:

| Item        | Base value | Viléria (1 Ardin = 1α) | Tantsou (8 ta to the Ardin) | Au'Khelathu (1 Ardin = ½ silver qelu) |
| ----------- | ---------: | ---------------------- | --------------------------- | ------------------------------------- |
| Battlesword |        240 | 240α                   | 1,920 ta                    | 120 silver qelu (12 silver gezan)     |
| Rye loaf    |          ¼ | 2β                     | 2 ta                        | 1¼ copper qelu                        |

The Vilérian prices match the Battlesword and the common loaf in the Sample Prices of [[lore-vylrncrncy|Vilérian Currency]], and the Khelathi price of the Battlesword matches the Sample Prices of [[lore-aukhlthcrncy|Au'Khelathu Currency]]. Those Sample Prices round the rye loaf to 1 copper qelu, where a quarter of an Ardin at 0.2 Ardin to the copper qelu is 1¼. The rye loaf at a quarter of an Ardin is 2 Bits, and at 1 ta to the Bit it is 2 ta, two family meals of rice.

### With a Price Level

The levels in this example are invented for the arithmetic and belong to no real region.

Suppose a region note set food at ½ and weapons at 1½, in a place whose local coin is the ta at its default par of 8 ta to the Ardin:

| Item             | Base value | Kind of goods | Level | Base value × level | Price    |
| ---------------- | ---------: | ------------- | ----: | -----------------: | -------- |
| Rye loaf         |          ¼ | food          |     ½ |                  ⅛ | 1 ta     |
| Standard rations |          2 | food          |     ½ |                  1 | 8 ta     |
| Battlesword      |        240 | weapons       |    1½ |                360 | 2,880 ta |

In that region bread costs half what the par alone gives and a sword half as much again. The GM who sets those levels decides what the region grows and what it has to buy.

## Default Pars

| Currency                 | Default par to the reference Ardin                                  | Source                                      |
| ------------------------ | ------------------------------------------------------------------- | ------------------------------------------- |
| Vilérian Ardin           | 1 Ardin; the Solden is 160 Ardin and the Bit ⅛ Ardin                | [[lore-vylrncrncy\|Vilérian Currency]]      |
| Tantsou ta               | 1 ta = 1 Bit, so 8 ta to the Ardin; 1 dau ta = 1,000 ta = 125 Ardin | [[lore-tantsoucrncy\|Tantsou Currency]]     |
| Khelathi copper qelu     | 0.2 Ardin (about 1½ Bits)                                           | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Khelathi copper gezan    | 2 Ardin                                                             | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Khelathi silver qelu     | 2 Ardin                                                             | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Khelathi silver gezan    | 20 Ardin                                                            | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Khelathi gold qelu       | 20 Ardin                                                            | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Khelathi gold gezan      | 200 Ardin (1¼ Solden)                                               | [[lore-aukhlthcrncy\|Au'Khelathu Currency]] |
| Taruzelian Solden        | about 149 Ardin (0.93 Vilérian Solden, for its lighter gold)        | [[lore-trzlncrncy\|Taruzelian Currency]]    |
| Taruzelian Ardin and Bit | 1 Ardin and 1 Bit                                                   | [[lore-trzlncrncy\|Taruzelian Currency]]    |

### Why the Ta Is a Bit

The Tantsou par rests on what a working family earns in each place. The Wages table of [[lore-vylrncrncy|Vilérian Currency]] gives a common laborer 4 to 8 Bits a day, which is ½ to 1 Ardin, and about 200 to 300 Ardin a year. The Ledger Unit section of [[lore-tantsoucrncy|Tantsou Currency]] gives a Tantsou peasant 5 to 7 ta a day to pay his taxes and buy clothing, necessaries and housing. The two ranges are nearly the same, so 1 ta is about 1 Bit. The years agree as well: a laborer's 200 to 300 Ardin is 1.6 to 2.4 dau ta at 125 Ardin to the dau ta, and 5 to 7 ta a day for a year is 1.8 to 2.6 dau ta.

### Other Currencies

Several other money notes give Ardin figures of their own, reckoned against the gear catalog: [[lore-cacaojadecrncy|Cacao and Jade]] at 40 cacao beans to the Ardin, [[lore-shellbeadcrncy|Shell-Bead Strands]] at 10 Ardin to the strand, and [[lore-nrthcopprcrncy|Northern Copper]] by the form and weight of the copper. [[lore-vdyrnbnkng|Vedyaran Banking]] values the suvorna at four-fifths of a Vilérian Solden and the chendra at 8 Ardin by their metal, and the tomra passes at face only in the realm that struck it. [[lore-kinhalcrdt|Kin and Hall Credit]] and [[lore-bartercnmy|The Barter Economy]] state no par.

## A Coin From Another Place

A price written with a mark alone is in the local coin, wherever the price is asked: a bare 25α is 25 of the local Ardin. A coin from somewhere else carries its polity's two-letter code between the number and the mark, as 25VLα for 25 Vilérian Ardin away from Viléria or 4EVβ for 4 Élavendre Bits. The Writing Prices section of [[lore-vylrncrncy|Vilérian Currency]] sets out the marks, α (a) for the Ardin, β (b) for the Bit and $ for the Solden, each after the number, and where a polity code goes; VL and EV are examples. What one polity's Ardin is worth against another's is the GM's choice. The ta and the dau ta take no mark and are written in words after the number, as 6 ta or 5,000 dau ta.

## Keeping It Simple

A GM who wants simplicity reads every price as the base value in the local coin: every polity's Ardin counts as the reference Ardin, no region's price level applies, and a currency with units of its own converts at its default par. A Battlesword is then 240α wherever the Ardin is the local coin, and 1,920 ta in Tantsou.

A GM who wants flexibility and room for arbitrage may change a par or a price level. An Élavendre Ardin may be worth less in Viléria than in Élavendre, and a region where weapons stand at 1½ makes a cargo of swords from a region at 1 worth carrying. Whatever the GM changes, the base value in the catalog stays the same.

## See Also {#see-also}

[[lore-vylrncrncy|Vilérian Currency]]
: the reference Ardin, the Solden and the Bit, and how prices are written

[[lore-tantsoucrncy|Tantsou Currency]]
: the ta and the dau ta, and the frontier exchange

[[lore-aukhlthcrncy|Au'Khelathu Currency]]
: the Khelathi weight-pieces and their Ardin equivalents

[[lore-trzlncrncy|Taruzelian Currency]]
: the Taruzelian Solden, Ardin and Bit
