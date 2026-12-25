---
shortcode: hvarngm
name: {full: Hvarn (GM), en: [Hvarn Game Master's Companion]}
type: doc
subType: settingguide
description: "Renew the fort contract under the winter roof, trace a payment for a road and bring a missing climber home."
tags: [gm]
data: {packFolder: adventurersguides, culture: hvarnclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-hvarnadvguide|What your players see]]** opens on a recovery. When they [[doc-hvarnadvguide#a-character-from-here|choose characters]], ask who has held the rope for someone else. Which of them can tell the house where a missing traveler was last seen?

## First session under one roof {#first-session}

Bring the party to [[place-nurvhrn|Nurvharn]]{lang="hvar"} for the renewal of the contract to supply [[place-sangrafort|the Sangra-fort]]. The visitors have brought their figures for the next three years. Ask the local characters who carries supplies and who belongs to a hearth that drew the harder crossing twice.

The Fort-carrier, [Hevrel]{.name data-type="being/npc" lang="hvar"} of the [Klemverd]{.name data-type="affiliation/lineage" lang="hvar"} hearth, serves barley and butter before bringing out the seal. He wants the old terms. While the party eats, the Turn-keeper, [[being-dlzhvrstn|Delzh Vrestun]]{lang="hvar"}, asks for a private word.

Read [[affiliation-hvarnguides#present|the winter council's business]] and the Turn-keeper's account. She needs to know which household took foreign silver and what it promised in return. Asking publicly means accusing a hearth before she has the evidence. Does the party ask to see the winter stores, question the lowland agents or tell the Fort-carrier?

### What the silver can prove

The household has coin struck at [[place-suryagarha|Suryagarha]]{lang="vedy"}. The neighbors in [[affiliation-shikhalaya|Shikhalaya]]{lang="vedy"} resent the fort. The Turn-keeper suspects someone has sold a turn on a road before the council assigns it. Decide which hearth has the coin and what the payer asked for. A coin identifies its mint. To prove a bargain the party needs an account of the exchange.

If nobody acts before the council sits, assign the crossing to another hearth. Bring the buyer to the road at the thaw. Two parties have counted on the same guides. Ask which one can afford to wait and who should bear the loss.

## Running the culture {#running-the-culture}

Take a request for a guide to the hearth that drew the crossing. To change the order, petition the hearth-heads. The Turn-keeper recites the debts first. A hearth that drew the harder road twice can ask the others for its due.

If a hearth lost a party, ask what work it has done since, which witnesses it brings and whether it has recovered the dead. Anyone can correct the Bone-bringer's account aloud. The council decides when to trust the hearth with another party. Even a guide with the council's consent must stop for a Storm-reader's refusal. The commander of the fort cannot reverse it.

The [[lore-hvarnclt|Hvarn]]{lang="hvar"} guide [Rhevzhen]{.name data-type="being/npc" lang="hvar"} belongs to a hearth related by marriage to half the garrison. Let a hungry relative ask her for the first train through when the weather clears. What other load must wait? A flat refusal can cost her hearth the small favors the commander grants her family.

## Expeditions and recoveries {#adventures}

**Books on the rope.** A lowland astronomer hires carriers for a crate of manuscripts over [[place-jnanadvar|Jnanadvar]]{lang="vedy"}. The nearest guide has a different crossing for the season. Put the request before the hearth-heads or wait for the assigned party. At [[place-kwisen|Kwisen]]{lang="tant"}, ask what name each traveler gives for the register.

**A line across the gorge.** [[being-vrndzlbrn|Vurn Dzelbern]]{lang="hvar"} can pay climbers out of his share of the fee. His aunt lies below the Long Lip, out of reach of every rope lowered from above. Can the party fix a line from the far wall before midwinter? See [[affiliation-hvarnguides#hooks|the ledge and the petition for two guides]].

**An embassy in the snow.** In [[scenario-pgrgstrhld|A Page the Register Can Hold]], the guide halts an embassy above the waiting escort. Across the pass at [Kwisen]{lang="tant"}, the registrar's daughter needs to enter each visitor's caste. Nobody in the embassy has one.

**A place missing from the roll.** Read [[lore-rollupshelf|The Roll of the Upper Shelf]] in walking order. Give two people on the rope different memories of where the body lay. Decide which stretch of snow hid the landmark. Let the company test both accounts before the Bone-bringer recites the roll. A correction changes the route taught to children as well as the account of the death.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 when a pack train stops on either crossing. On a descent, put travelers on their way up and let them ask about the ground above.

| d6  | Encounter                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------- |
| 1   | A child recites the next bend. The guide interrupts at the name of a relative.                            |
| 2   | A drover finds a sore under a saddle. Who takes the load down and who shares it out?                      |
| 3   | A fort runner asks for supplies today. The Storm-reader has closed the road.                              |
| 4   | A scribe wants every carrier named as a witness to the crossing. The drovers turned back below the shelf. |
| 5   | The snow overhangs the inside of the bend. A guide wants a second rope before anyone tests it.            |
| 6   | A boot shows beneath a ledge. The nearest hearth has been looking for someone since the first frost.      |

## Adventures in the Eastern Reach {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-estrnreach'
  UNION
  SELECT e.child FROM edges e JOIN lands l ON e.parent = l.addr
),
settings(adventure, location) AS (
  SELECT s.address.canonical, unnest(s.data.locations)
  FROM notes s
  WHERE s.type = 'scenario' AND s.state = 'full' AND s.documents IS NULL
)
SELECT a.address.slug AS _ref, a.name.full AS "Title",
       CASE WHEN a.subType = 'campaign' THEN 'Campaign frame' ELSE 'Adventure' END AS "Kind"
FROM notes a
WHERE NOT list_contains(coalesce(a.tags, []), 'draft') AND a.type = 'scenario' AND a.state = 'full' AND a.documents IS NULL
  AND a.address.canonical IN (SELECT s.adventure FROM settings s JOIN lands l ON s.location = l.addr)
ORDER BY a.subType, a.nameSort COLLATE NOACCENT.NOCASE
```
