---
shortcode: dunharagm
name: {full: Dunhara (GM), en: [Dunhara Game Master's Companion]}
type: doc
subType: settingguide
description: "Bring a grain train through two rival escorts, put a case before the tribes or investigate a caravan under a temple seal."
tags: [gm]
data: {packFolder: adventurersguides, culture: dunhariclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-dunharaadvguide|What your players see]]** shows two enemies at a well. As the group [[doc-dunharaadvguide#a-character-from-here|chooses characters]], ask whose salt each has eaten and how many days of protection remain. Put someone who knows the wells beside someone the garrison trusts.

## First session at the desert gate {#first-session}

Use [[scenario-trnbtwnshks|The Train Between Two Sheikhs]]. Read [[scenario-trnbtwnshks#opening|the opening]] and [[scenario-trnbtwnshks#scenes|the two camps]] before play. At [[place-gharzadez|Gharzadez]]{lang="dunh"} count the wagons waiting to leave the fort. The grain coming the other way is a day's ride from the gate. Two escorts claim the right to bring it in. Neither lets the other move.

[[being-bashvarddarv|Bashvard Darvani]]{lang="dunh"} commands the garrison. He needs the grain and wants a shared escort. Send the party out with his offer or start them at the well as guards on the train. Whose camp do they visit first? What can they offer the other camp when they come out?

If both sides wait, the fodder runs out. The drivers turn their teams loose, raiders take the animals and the fort starts rationing.

### Who benefits from the raids?

[[being-khavarivarak|Khavari Varakan]]{lang="dunh"} claims the last stage by long use. [[being-shadznkmrz|Shadezan Kamruz]]{lang="dunh"} wants one escort for the entire road. The governor would like every caravan to pay the kingdom for protection.

The drivers know whose escort costs less and always gets through. They have no reason to ask why. The raiders give [Khavari]{lang="dunh"} a share of their plunder for water and a market. They spare her trains. Give the party a chance to talk to a captive about what it would take to find a home. See [[scenario-trnbtwnshks#what-is-really-happening|the raiders' terms and the stolen packet]].

## Running the culture {#running-the-culture}

A householder speaks for a tent. Ask the elders for a precedent. If blood is owed, the Keeper of the Feud must reckon the debt before anyone can settle it.

At [[place-ghavulavad|Ghavulavad]]{lang="dunh"} the Water-Warden settles whose herd drinks first. A quarrel between tribes goes to the [[affiliation-dunhartrbs#how-it-is-ruled|common council]]. [[being-shrnzkhnsh|Sharanaz Khonash]]{lang="dunh"} gives each delegation a hearing. She cannot order a settlement. The Lawkeeper can arbitrate between customs, but the delegates must still take a bargain home to their tribes.

## From the wells to the court {#adventures}

**For a season of negotiation**, run [[scenario-sprngbfrbnnr|The Spring Before the Banner]]. The king, [[being-smrdnsvdr|Samardan Sivadar]]{lang="dunh"}, needs both the great families and the merchants in exile. His governor [[being-drmnprvndr|Darmun Parvandar]]{lang="dunh"} opposes the exiles' request for guards of their own. Start with an audience or put the party on the road with a petition.

**For an inquiry at the gate**, run [[scenario-undrtmplsl|What Passes Under the Seal]]. In [[place-tahrodan|Tahrodan]]{lang="dunh"}, [[being-ghzrnmzhn|Ghezrun Mazhen]]{lang="dunh"} wants the temple seals opened. His clerk suspects one priest has lent his seal to a whole caravan. The priests refuse a search. The party can travel with the bales and watch who buys what at the coast.

**For a question of honor**, take a widow's case to the [[affiliation-wrrscrcldnhrtrbs|Warrior's Circle]] in [[scenario-thrdpetition|The Third Petition]]. The Circle refuses to judge feuds between tribes. What can it ask of one of its own? For a second hearing, [[being-trvshshrdr|Torvash Shiradar]]{lang="dunh"} receives disputes from other chiefs at his camp.

**For a dangerous crossing**, seek [[being-mhrv|Mehrava]]{lang="dunh"} for a reading of the storm or [[being-firavdprsk|Firavad Paresak]]{lang="dunh"} for help among the palms. In [[scenario-irncrwnstrm|What Walks Above the Pale Floor]], voices draw travelers onto the salt. In [[scenario-kprdrystr|A Stair of Veiled Women]], the wind uncovers a vault.

**For a pursuit**, follow the raids on the southern circuit in [[scenario-nrctdvzhmvd|The Riders Who Ask Your Name]]. [[being-mlkhr|Melkhur]]{lang="dunh"}, the poet at the Weighing-Place, offers every guest bread and salt. Ask who is under his protection when the pursuers arrive.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 at a well or a change of escort. On a town approach, put the tents and herds outside the gate.

| d6  | Encounter                                                                                                      |
| --- | -------------------------------------------------------------------------------------------------------------- |
| 1   | The new escort names a higher fee. The old guide offers to stay long enough to bargain.                        |
| 2   | A poet remembers one more camel in the settlement than the family has brought.                                 |
| 3   | Two herds arrive together. Armed cousins on both sides are waiting beyond sight of the well.                   |
| 4   | A remount has an open sore. [[being-rudavahfrd\|Rudavah Farrud]]{lang="dunh"} refuses its owner another horse. |
| 5   | A wind-reader calls for camp while the guide can still see the palms. Sand begins to cover the tracks.         |
| 6   | A stranger asks to eat with the party. The host recognizes the saddle of a man his kin are hunting.            |

## Adventures in [Dunhara]{lang="dunh"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-dunharargn'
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
