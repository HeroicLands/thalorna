---
shortcode: helionisgm
name: {full: Helionis (GM), en: [Helionis Game Master's Companion]}
type: doc
subType: settingguide
description: "Run a contested grain contract, the Games truce or a hearing over a lost book. Take a public argument from one city to the next."
tags: [gm]
data: {packFolder: adventurersguides, culture: helioniteclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-helionisadvguide|What your players see]]** · [[doc-helionisadvguide#a-character-from-here|Choose characters]]

## First session on the coast {#first-session}

Start with [[scenario-mptyhldkstrs|The Empty Hold]]. The last grain ship of the sailing year is three weeks late to [[place-kostaros2|Kostaros]]{lang="biza"}. In ten days the assembly votes on taking the contract from the house that owns the ship. Ask who needs the grain and who speaks for the house.

Let the party decide whether to seek support in the assembly or travel to the quays of [[place-myrtillos|Mirtelos]]{lang="helo"}. Make the approaching vote clear before anyone leaves. A foreign resident needs a citizen to speak in the assembly.

The vote is the last deadline. On day eight the master sells the grain where his ship lies. The captain of the watch escapes with his list if nobody stops him.

### The other harbor

The missing ship lies in [[place-kostaros|Kostaros]]{lang="biza"} in the Bizarian League. Both houses have made money from the same cargo. The rival house hides goods beneath the grain and collects them offshore by night. Its factor pays the watch captain to guard the wrong quay. Decide [[scenario-mptyhldkstrs#what-the-game-master-decides|how much the grain patron knows]]. Give the porters a chance to describe which warehouses the watch guards.

## Running the culture {#running-the-culture}

A porter can tell the party where a boat landed. To put that testimony before the assembly, find a citizen willing to repeat it. Offer a choice between a patron's ally with a large following and a witness who rows for a living. Ask what each wants left out.

The citizens award the grain contract. To challenge a magistrate's conduct, bring his accounts to the auditor. Even a favorable vote on the contract cannot release him from [[lore-helioniteclt#what-deeds-earn-and-wrongs-cost|his oath of office]].

Suppose the auditor still needs the tally of a cargo. A patron can send his own clerks to find it before the ship sails. In return he wants the magistrate to back his house in the next public debate.

## Taking an argument over the pass

A ruling in one city carries no force in the next. Bring an opponent from one public debate to the next town and give both parties a reason to seek a hearing. A shared festival brings them to the same sacred ground under a truce.

- For a sporting contest, the city's best wrestler has broken an arm and the team needs a replacement.
- For theater, a patron family wants its rival's production to fail on opening night.
- For a dispute over office, someone has arranged for a magistrate's accounts never to balance. The magistrate has to stay in town until the auditor clears the books and the priest receives the oath.
- For diplomacy, two cities are at war. An ambassador bound for the enemy city needs escorts who are citizens of neither.

## Two more deadlines {#adventures}

At [[place-gamessanct|The Sanctuary of the Games]], the herald chosen to proclaim the truce lies dead at the altar on opening morning. The arbiters must name the guilty before the Games close. Run [[scenario-gmssnsnctry|The Games Season at the Sanctuary]].

At the [[place-thyrnelbrry|Library of Thirenae]] a codex vanishes before a witness can confirm a student's discovery. The common assembly hears the loss in seven days. The Order wants the library's collections of arcane theory closed. Run [[scenario-scndwtnsthrn|The Second Witness]].

For an argument about credit, a student of the [[affiliation-cllgofethcs|College of Ethics]] may have evidence that another college taught an Order theorem first.

See [all adventures set in this region](#regional-adventures).

## The war behind the schools

In the war of 335–312 BF, the cities lost control of their own mages. Their workings poisoned the land and killed on a scale no army could match. The Republic broke them with the [Dragon Riders]{.name data-type="affiliation"}. For the terms behind the victory read [[lore-dragondead|The Dragon Dead at Theradon]] and [[lore-thebargain|The Bargain]]. Old battlefields and ruined seats of the mage-warlords remain in the hills.

Keep the distinction between teaching and practice local. In [Thirenae]{lang="helo"} and [Theradon]{lang="helo"} the Reader of the Line can rule on the particular act the party witnessed. See [[lore-heladconcordat|the Concordat of Theory]].

## Encounters {#encounters}

Choose or roll a d6 on a quay or on the road to an assembly. Inland, use a grain cart and its driver in place of a ship and crew.

| d6  | Encounter                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | A porter asks a citizen to report today's price of bread. The citizen wants to know who paid for the last shipment. |
| 2   | A rower recognizes the timber in a new hull. He wants a second pair of hands to expose the join.                    |
| 3   | A magistrate asks for a berth before the auditor releases him. The crew wants the fare.                             |
| 4   | A student wants a witness to a demonstration. Her teacher wants the apparatus put away before anyone tries it.      |
| 5   | A herald from an enemy city needs an escort through a crowd of bereaved families.                                   |
| 6   | A sling of grain tears above the steps. Two men go down and the next load is already swinging in.                   |

## Adventures in [Helionis]{lang="helo"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-helionis'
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
