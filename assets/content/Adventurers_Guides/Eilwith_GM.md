---
shortcode: aelwythgm
name: {full: Eilwìth (GM), en: [Eilwìth Game Master's Companion]}
type: doc
subType: settingguide
description: "Start a company at the disputed reed beds or at the inspection quay. Choose work in the four realms, the woods or the mainland courts."
tags: [gm]
data: {packFolder: adventurersguides, culture: aelwythanclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-aelwythadvguide|What your players see]]** · [[doc-aelwythadvguide#a-character-from-here|Choose characters]]

## First session at the lake {#first-session}

Start with [[scenario-reedgillnets|Nets from Both Shores]]. [[being-elfithwgdn|Elfith Wigden]]{lang="aelw"} needs an account of a boat and two missing cutters. Ask who knows the crews of [[place-koldmere|Koldmir]]{lang="aelw"} and who has sold reeds in [[place-brynwold|Brinwold]]{lang="aelw"}. The villagers disagree about who owns the beds below [[place-reedgill|Riidgill]]{lang="aelw"}. Let the party choose whose account to hear first and whose boat to take. If nobody intervenes, both shores seize more boats. Fewer cutters venture onto the open beds, leaving gaps for the raiders.

### Whose nets are missing?

Both shores can show the party seized boats. The tenants seized two boats in winter. The two cutters who vanished in autumn died at the raiders' nest. Find the repair in the bow of the lost boat and the floats from both villages. A watch after dark can reveal the raiders' route. See [[scenario-reedgillnets#what-is-really-happening|the two kinds of theft]]. A company that brings back proof can prevent a reprisal without settling ownership of the beds.

## Running the culture {#running-the-culture}

Ask the reed-reeve which boats can go out today. Her decision about the cutting carries no weight on the opposite shore. To press a claim there, take a petition to [[being-alfmundkrtn|Alfmund Kaerton]]{lang="aelw"}, the senator at [[place-stonyford|Stoniford]]{lang="aelw"}. He needs men for his northern levy too.

In the [[affiliation-kngdmldrth|Kingdom of Aldorath]], let the manor's reeve recite what a tenant owes. The lord's court decides a challenge to that account. A judgment from one realm cannot compel the next realm to return a boat.

## An [Eilwìth]{lang="aelw"} campaign {#campaign}

For a traveling company, open at [[place-ravenmoor|Reivònmuur]]{lang="aelw"} with a commission to recover property, carry a petition, serve an embassy or escort people a court refuses to hear. Agree on payment, the authority the company accepts and the promises each character makes personally. Ask what happens to a letter from the Synod at a manor, in a [Durrask]{lang="pesh"} stead or among the [Seilvri]{lang="pesh"}.

From [[place-dunmere|Dùnmir]]{lang="aelw"} take the old southern road. The [[place-greylevels|Greilevels]]{lang="aelw"} lead out from [[place-greywater|Greiwater]]{lang="aelw"}. [[place-caerwynd|Kaerwiind]]{lang="aelw"} watches the approaches to the mountains. At [Koldmir]{lang="aelw"} and [[place-stonyford|Stoniford]]{lang="aelw"}, local needs for boats, grazing and riders compete with the demands of the realms. A recovered object or a person brought home can introduce the next employer.

The [[affiliation-justbladeordr|Order of the Just Blade]] wages war against the [[affiliation-saelvri|Seilvri]]{lang="pesh"} in their homes. Let characters question a commission from the Order. A party entering through [[place-teilvari|Teilvari]]{lang="pesh"} can help families reach the ground where they tend their dead.

## More adventures {#adventures}

- [[scenario-blackfireblkkln|Cinders in the Dead Pines]] · Border farms need the abandoned works of [[place-blackkilnpriory|Blackkiln Priory]] investigated. The adventure begins with the smell of hot iron among dead trees.
- [[scenario-lampswenlorne|Pale Lamps on the Crown Road]] · A free bed beckons from [[place-wenlornestage|Wenlorne Stage]], down the old road from [Dùnmir]{lang="aelw"}. The adventure asks what a guest owes a host.
- [[scenario-yearsinoaks|Ten Winters in the Bark]] · A war-chief seeks help at [[place-nethermootholw|Nethermuut Hollow]], where the witch names her charges in years. The adventure puts the bargain before the party.
- [[scenario-bellsgreylvl|The Bells Beneath the Greilevels]] · The commission wants its chest from [[place-threnhallow|Threnhallow]]{lang="aelw"}, and a pilot wants his missing son. The adventure follows the causeway out at low water.
- [[scenario-hangingdead|The Hanging Dead of the Aiòrnfells]] · A relief patrol climbs to [[place-sunderwynd|Sùndòrwiind]]{lang="aelw"}. The adventure begins when the road closes behind it.
- [[scenario-seilvririte|Three Nights for the Hùshwùd]] · [[being-neilwa|Neilwa]]{lang="pesh"} asks for passage to her people’s dead; the Order posts the paths. The adventure can begin among the [Seilvri]{lang="pesh"} or with a commission from the Order.
- [[scenario-durraskcount|Forty Mares and One Name]] · The highland breeders want their mares back, and [[being-kadrum|Kadrum]]{lang="pesh"} wants the names of his brother’s killers. The adventure carries those offers between [[place-stonyford|Stoniford]]{lang="aelw"} and the [Thornwold]{lang="aelw"}.
- [[scenario-embsydnvrtantsou|Embassy from Dúnavarre to Tantsou]] · The Synod needs staff for a diplomatic mission. The mission opens the mainland adventures with a commission at [[place-beravel|Péravel]]{lang="elav"}.

For a mainland voyage, bring the company through [Reivònmuur]{lang="aelw"} again. Keep the promises they made on the island in play when the embassy meets another court's laws.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 as a party changes boats or reaches a village on the lake. At a river crossing, put the same dispute between the ferry landings.

| d6  | Encounter                                                                                     |
| --- | --------------------------------------------------------------------------------------------- |
| 1   | A reed cutter needs a place aboard. He has the other village's floats in his bag.             |
| 2   | Two families offer the same boat for hire. Each has a witness to the sale.                    |
| 3   | A messenger needs a petition read aloud before she agrees to put her name to it.              |
| 4   | A child offers to show where a line was cut. His mother asks the party to leave him on shore. |
| 5   | A punt grounds in the reeds at dusk. Pulling it free means putting someone in the water.      |
| 6   | A line of lights moves along a bank with no road. The pilot puts out the lantern and waits.   |

## Adventures on [Eilwìth]{lang="aelw"} {#regional-adventures}

For the embassy's journey abroad, follow [[scenario-doornvrexst|A Door That Has Never Existed]]. The list below covers play on the island.

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-eilwith'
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
