---
shortcode: byzariagm
name: {full: Bizarian League (GM), en: [Bizarian League Game Master's Companion]}
type: doc
subType: settingguide
description: "Run a caravan dispute, a frontier truce or a hearing in a company village. Follow the tolls and the gifts on the southern road."
tags: [gm]
data: {packFolder: adventurersguides, culture: byzarianclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-byzariaadvguide|What your players see]]** · [[doc-byzariaadvguide#a-character-from-here|Choose characters]]

## A first session on the road {#first-session}

Start with [[scenario-vldrscrvn|the eight missing wagons]]. An old teamster returns to the road where a merchant house lost its caravan three weeks ago. The house must give an arbitrator an account in ten days. Ask which character knows the driver and who has worked for the house. Do they go first to the road or to the people who sealed the papers?

On day seven the house's guards burn a camp. The brigands kill some of the guards, and the road closes for the season. The trail in the hills goes cold the following night.

### Where the wagons went

The house blames the [[affiliation-rvnswdbrgnds|Ravenswood Brigands]]. A raid on the agreed road would leave both houses sharing the loss. The teamster found no sign of a fight. Let the party find the hidden turn off the road in [[place-ravenswood|Ravenswood]].

Before play choose [[scenario-vldrscrvn#what-is-really-happening|one explanation for the disappearance]]. Was it a rival house, the [[affiliation-blackflame|Black Flame]] or a danger in the mountains? Place only the clues for that answer. A teamster who took the wrong turning under orders has a different story from one who was forced off the road.

## Running the culture {#running-the-culture}

Send a merchant with a complaint about a short weight to the Warden of the Weights. A quarrel over who bears the loss goes to the arbitrator both parties named in the agreement. The city council sends a disappointed house straight back to that arbitrator.

Use [[lore-byzarianclt#arbitration-instead-of-feud|the rules of arbitration]]. Let the scribe read both copies aloud and ask each side to name the clause it relies on. The guilds enforce the award. A party considering private revenge risks suspended charters and void contracts.

## Who pays for the southern road?

The masters of [[affiliation-karvashion|Karvashion]]{lang="biza"} pay tolls to the village councils of the [[place-southrnmrch|Southern March]] and gifts to [[being-vaskan|Vaskan]]{lang="biza"}. The town needs a safe road and clean wells. The lord needs the town's grain, coin and market for wool.

For a campaign about the road, give both sides a reason to keep the League council from examining the division of revenue. Hire the party to audit the road or carry the gifts. Let them decide which payments they report to the council.

## Other adventures {#adventures}

**Frontier diplomacy.** In [[scenario-trcecmpsmrch|The Truce Camps of the March]], the League has given steppe riders a winter truce. During the first spring storm, [[affiliation-grnrtrb|Gorenur]]{lang="sovi"} raiders drive the March's herd through the [[affiliation-bjlrtrb|Bujalur]]{lang="sovi"} camps. Before the thaw the League needs to know whether the [Bujalur]{lang="sovi"} have joined a new alliance.

**A hearing under guard.** In [[scenario-wmnwlvsgtvrd|The Woman at the Wolves' Gate]], a herdswoman names the people of [[place-trianthion|Trianthion]]{lang="biza"} outside the company compound at [[place-veridon|Veridon]]{lang="biza"}. A League official has eight days to hear her.

A lord hired the [[affiliation-irnwlvscmpny|Iron Wolves Company]] to take [Trianthion]{lang="biza"}. Every adult in the village died that day. The lord paid the agreed rate. The company still hunts [[being-ghymrhrptrks|Ghimaráhr Rores]]{lang="biza"}, who deserted. One of the children who survived now serves as a company archer. The League must act if the survivor seals an eyewitness account before the official. [Ghimaráhr]{lang="biza"}'s sealed testimony needs a second account or the company papers to support it.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 when a caravan stops at a fort, a toll post or a lodging yard. Between stops, let an approaching teamster bring the news.

| d6  | Encounter                                                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------- |
| 1   | A driver wants a witness before breaking the seal on a rain-soaked bale. The owner is a day's ride behind.    |
| 2   | A soldier with a month's pay overdue asks for a place on the next train home.                                 |
| 3   | A mercenary offers to guard the caravan. Her contract with another house runs until sunset.                   |
| 4   | A drover claims the last clean well is fouled. He has water to sell.                                          |
| 5   | A bridge deck sags under the lead wagon. The teamster needs hands to unload it before the teams panic.        |
| 6   | Two porters find a copy of the contract in the mud. One can read the price and the other recognizes the seal. |

## Adventures in [Bizaria]{lang="biza"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-byzariargn'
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
