---
shortcode: bethuagm
name: {full: Bethua (GM), en: [Bethua Game Master's Companion]}
type: doc
subType: settingguide
description: "Compare two honest grain counts, follow cargo through the horse yards and put a witness before the right court."
tags: [gm]
data: {packFolder: adventurersguides, culture: bethuanclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-bethuaadvguide|What your players see]]** starts with a sword on the quay. When they [[doc-bethuaadvguide#a-character-from-here|choose characters]], ask whose word got them past the guards. Who expects a favor in return?

## First session at the harbor {#first-session}

Run [[scenario-hrvstcntdtwc|A Harvest Counted Twice]]. Read [[scenario-hrvstcntdtwc#opening|the audience]] and [[scenario-hrvstcntdtwc#scenes|the warehouse inquiry]]. The queen needs counters independent of both the great families and the temples. Give a visiting company a local clerk or a shipwright to consult. A character tied to a House can be the person they consult.

At the [[affiliation-courtveil|Court of the Veil]] in [[place-bethura|Bethura]]{lang="beth"}, [[being-amithenakrvn|Amithena of House Kervanion]] sets two rolls on a table. The queen wants to know how much grain she can sell after allowing for a dry year. The totals disagree. Do the characters ask to see individual receipts at the docks or ride south to watch the weighing at [[place-sehela|Sehela]]{lang="beth"}?

### What happened to the grain?

Everyone knows the [[affiliation-councilhouses|Council of Houses]] wants the sale and the [[affiliation-sacredcollege|Sacred College]] opposes it. Both offices have counted honestly. The College counts grain as it leaves the fields. The Council counts what enters the warehouses.

Some carts go straight to the horse yards. Have a dockhand point out how much feed goes aboard each transport. Ask a character who knows horses how long that much grain would last. The ships leave by night and never appear on the convoy list. While the inquiry drags on, the private sales continue. Without an explanation the queen must decide on two different figures.

Before the envoy arrives, decide who knows the party is investigating. See [[scenario-hrvstcntdtwc#what-is-really-happening|the private sales and the envoy's errands]].

## Running the culture {#running-the-culture}

A tenant at the head gate needs water. Let her show the House steward her share of the crop and the priestess her turn on the roll. The steward can confirm the share. Only the [[affiliation-orderwaters|Order of the Waters]] can open the gate.

Take a family quarrel to the House-Mother and a claim between Houses to the Council. The College hears religious appeals. Neither council can set aside the other's ruling.

Suppose a councilor has a sister in the College. The councilor asks her sister to get the tenant a hearing before the next turn. In return, the sister wants the councilor to speak against the grain sale in front of her own House.

A man who saw the carts leave can tell the party what he saw. Who can [[lore-bethuanclt#the-place-of-men|speak for him in court]]?

## Other commissions {#adventures}

- **A rescue in the fields.** In [[scenario-grnpstthln|The Green Past the Line]] a village's water tunnel has collapsed. The field uphill is thriving. A digger saw the crack before the fall. To get his warning before the Order, find his wife. On the fourth morning the village levy tears up the crop unless someone intervenes.
- **A berth in the convoy.** [[being-nikhtirahdrths|Nikhtira Hadrithos]]{lang="beth"} wants a place in the grain convoy and needs hands to defend her deck. A foreign captain wants help identifying the galley that took his cargo. Read [[affiliation-bethuanflt|The Bethuan Fleet]] before offering both jobs.
- **A stolen warrant.** [[being-rshrhssfrn|Rashira of House Safiron]] has fled with the register of the crown's privateers. The court wants [[being-lmbhrpdhnn|Lámbira Pédhinion]] to recover or destroy the register and silence its keeper. Give the party a chance to stand witness while the hunter reads what the court wants burned.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 when a party changes employers or stops for provisions on the road from the harbor to the grain fields. Use the cargo's destination for a meeting away from its usual setting.

| d6  | Encounter                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | A factor refuses a Junior House's letter. The carters need wages before they move the load.                        |
| 2   | A woman offers to answer for a foreign sailor's sword. He wants a witness when the clerk seals the case.           |
| 3   | A shipwright can mend the axle. His mistress has promised his labor elsewhere today.                               |
| 4   | A tenant shows the party dry barley. The priestess has another household down for the next turn.                   |
| 5   | A fresh crack crosses the track above a tunnel. A loaded cart is already coming down the slope.                    |
| 6   | The convoy sails on the tide. A captain offers double pay to anyone who can bring her missing crew aboard in time. |

## Adventures in [Bethua]{lang="beth"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-bethuargn'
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
