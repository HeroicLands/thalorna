---
shortcode: kaliharagm
name: {full: Kalihara (GM), en: [Kalihara Game Master's Companion]}
type: doc
subType: settingguide
description: "Run the first landfall at Thilvari, decide who gives evidence at the Council and follow the island campaign inland."
tags: [gm]
data: {packFolder: adventurersguides, culture: kaliharanclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-kaliharaadvguide|What your players see]]** · [[doc-kaliharaadvguide#a-character-from-here|Choose characters]]

## First session {#first-session}

Start with [[scenario-klhrdvntrs|The Held Stone of Thilvari]]. The players know to wait for a pilot. One never comes that morning. Their captain has hired them as witnesses. Do they wait, row to the boat harbor or back his bid to bring the ship through alone? The first adventure stays on the coast. No outsider sees [[place-telvaristone|The Thilvari Stone]].

[[being-mahituatheil|Makithua Theiluori]]{lang="kali"} pays the captain to repeat an unpiloted landing so the merchants can bargain down the pilots' fees. [[being-ithovalimarth|Ithovali Marithoa]]{lang="kali"} entered his last voyage as piloted. Ask the players what they can swear to when the warden holds their cargo in [[place-ilovanu|Ilovanu]]{lang="kali"}.

[[being-korevanivaeluk|Korivani Vailukoa]]{lang="kali"} lost a ship. She took the pilots' [[miscgear-telvaristoneheld|held stone]] to show the Council what went wrong before [[being-luathenvaeluk|Luathin Vailukoa]]{lang="kali"} strikes her off the roll. She is sheltering at [[place-reithovani|Reithovani]]{lang="kali"}. [Luathin]{lang="kali"} can feel the current-stone working badly and tells the Council that the approaches hold.

The disc feels cool. Only someone from the pilots' households can testify to how warm it should be. Keep track of both the stone and the witness when the [[affiliation-councilisland|Council]] sits. Left alone, the pilots recover the stone too soon for the Council to hear that evidence. [Korivani]{lang="kali"} loses her place and the master gets paid again.

## Running the culture {#running-the-culture}

A fisher reports a silent reef to the Elder of the lineage that holds it. A family with a failing terrace wall goes to the Master of the Terraces. An Elder or custodian carries the matter to the [[affiliation-councilisland|Council of the Island]]. Ask the party who has seen the trouble and who can repeat the account from memory.

A custodian can attest that the household followed its instructions exactly. Only the Council can authorize a change. A harbor warden can deliver the answer to a foreign captain. Only the Speaker can answer a foreign power. A captain who dislikes the ruling needs someone to take fresh evidence to the Council.

A merchant with cargo aboard offers to take the new evidence to her aunt, an Elder. In return, the merchant wants her bales unloaded first. Which other merchants can the captain afford to keep waiting?

## The private account {#private-account}

The islanders call their teachers [Ithari]{lang="kali"} and hold that they received their civilization from them. The custodians still perform the procedures for the gray works without knowing the principles behind them. Effects once reliable now come and go. A few works have stopped outright without changing their appearance. Many tending-stones and three wind-stones have gone bone-white and hard.

A family knows the state of its own stone. [[being-theimanukuom|Theimanu Kuomanei]]{lang="kali"} keeps the count for the island at [[place-kuomethei|Kuomithei]]{lang="kali"}. The senior custodians fear for the island and keep the extent of the failure from both the households and the Council. See [[scenario-apprchshold#the-secret|the custodians' tally]].

## From the ports to the lake {#from-the-ports-to-the-lake}

[[scenario-apprchshold|The Approaches Hold]] is the campaign frame. It follows the failure of these works inland to [[place-klhrkthrgap|The Kuithori Gap]], where the lake drains through the mountains, and [[place-klhrmassif|the Massif]], the mountain in the lake.

For a campaign of negotiation, give the party a report for [[being-thaelaniithr|the Speaker]]. She wants to send a question abroad without admitting what has happened. Whose testimony can she use? Without intervention the House keeps paying for unpiloted voyages.

For a household dispute, start among the flooded terraces of [[place-koathevoi|Koathivai]]{lang="kali"}. The custodians at the Gap tend their work at an hour the procedure does not name. Whose account should go before the council? Follow the [[scenario-apprchshold#season-clock|season clock]] as the water stays high and the petition waits.

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 as a vessel waits for a pilot or unloads in a foreign quarter. At the pilots' islet keep the conversations aboard ship or in the boat harbor.

| d6  | Encounter                                                                                                   |
| --- | ----------------------------------------------------------------------------------------------------------- |
| 1   | A pilot asks which way the bow swung at dawn. The two watches disagree.                                     |
| 2   | A clerk wants the exact hour the hold was opened. The mate can name everyone who was there.                 |
| 3   | A merchant offers a letter for the next port. The person who can read it has gone aboard another ship.      |
| 4   | A sailor calls a factor by her household name. She gives him her full name once and waits.                  |
| 5   | A current carries a loaded boat across the wind. Its crew throws a line toward the nearest deck.            |
| 6   | Rain soaks the outermost spice sacks. The porter and the factor each ask the party to witness the weighing. |

## Adventures on [Kalihara]{lang="kali"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-klhrcntnnt'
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
