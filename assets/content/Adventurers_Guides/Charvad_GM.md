---
shortcode: charvadgm
name: {full: Charvad (GM), en: [Charvad Game Master's Companion]}
type: doc
subType: settingguide
description: "Run the calling at the Long Balks, track the bodies that can attend and decide what the human trappers know."
tags: [gm]
data: {packFolder: adventurersguides, culture: charvadclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-charvadadvguide|What your players see]]** · [[doc-charvadadvguide#a-character-from-here|Choose characters]]

## A first session at the gate {#first-session}

Start with [[being-teshosvel|Teshosvel]]{lang="velt"} at the river gate of [[place-zhtvsh|Zhitavesh]]{lang="velt"}. Last autumn a box trap took its fifth body. Now it hears its own voice calling figures from a window in the merchant quarter. A trader's household keeps a live glider there in a tin cage. Ask which character can knock on the door and ask the price.

If the party opens the cage within reach and the body rejoins, [Teshosvel]{lang="velt"} can send a body to the assembly at the new moon. At four it can speak at the debate and has no part in the decision. Use [[doc-charvadadvguide#playing-a-charvad|the body roster]] to track the number.

If the party waits until after the new moon, the other persons decide without [Teshosvel]{lang="velt"}. Ask the players whether they still want the body back if it cannot change the result.

## Running the culture {#running-the-culture}

Anyone can call a debate. Have each speaker give its name and number. For a complaint about a trap, let the owner of the ground call witnesses and ask for the trap to be taken away. Nobody can be forced to attend.

For a binding decision, settle the [[lore-charvadclt#assemblies|guard and sureties]] before anyone sends a body down. Count the persons that contributed a body. A person that gave none may reject the decision. To change its mind, offer terms it can accept or ask for another calling.

## The calling {#the-calling}

Two men with a smoke pot took the litter [Teshosvel]{lang="velt"} raised in the eastern ravines. It has called a debate in [[place-longbalks|The Long Balks]]. A human can enter a rearer's pens to hear whose young are inside. A person needs an invitation.

[[being-sedrozhit|Sedrozhit]]{lang="velt"} knows the rearer's pens hold [Teshosvel]{lang="velt"}'s stolen young. It wants a human who read the ledger to testify to the sale. A port house of the [[affiliation-mrchnthsrvr|Merchant Houses of the Rivers]] wants the envoy to hear nothing for one harvest morning. Ask who owes a favor to either side.

[Sedrozhit]{lang="velt"}'s kin guard the hollow. The grove persons want a guard unrelated to it. A human guarding the hollow must be a sworn ally of long standing. Strangers can watch the roads to the ridge. See [[lore-charvadclt#assemblies|the guards and sureties]].

## The handover after harvest

The eastern fields need a caller whose body carries two knots. Among their callers only [Teshosvel]{lang="velt"} has such a body. It came from a giver who ended. [Sedrozhit]{lang="velt"} says a knot heard nothing and offers to call the count from memory. On the last night of the stubble the district's assembly answers the new rulers of the fields. See [[lore-charvadclt#callers|the terms of the crossing]].

## Two open questions

A necromancer has bought living bodies of ended persons from trappers. The bodies are in a stone cellar under a mill on the lowland river, beyond the hearing of any person. Someone has also been asking the trappers where the eastern assemblies meet and on which nights. Decide what each wants.

For a [Charvad]{lang="velt"} character, try a message to a prince, a body missing after an assembly or a debt sealed with a foot that has since died. A split person may want a calling to decide which half keeps the den and young.

## Adventures after harvest {#adventures}

To follow a disputed count from the fields to the prince's hall, use [[scenario-hrvstpy|The Harvest Pay]]. A short harvest puts the riders' wages at risk. Who hires a counter who can hear every wagon come and go?

For a quarrel over timber, try [[scenario-frstshfhrsks|The First Sheaf at Horse Oaks]]. Millwrights want the oldest trees of a sacred grove. The villagers agree to sell only fallen wood. Give a hunter a chance to say when the last tree fell.

See [all adventures set in this region](#regional-adventures).

## A person as an opponent

A [[being-skavel|Skavel]]{lang="velt"} body hears breath and heartbeat. A person can imitate a dog, a crying child or a crowd from several directions and wait above the escape route. Four bodies can carry a weighted net. Other bodies strike at hands, faces or the lantern bearer with lashed flint blades.

Give the party warning and room to respond. A bell or a beaten pan forces the bodies to guard their ears and reduces their hearing to human range. A smooth wall protects a party's backs. A person that loses a body withdraws to regroup. Iron, stone and storms can separate bodies. Against a barred, noisy stone room the hunter waits for morning.

## Encounters {#encounters}

Choose or roll a d6 at dusk near a grove or the edge of a field. At the town gate, use a roof or a cart in place of a tree.

| d6  | Encounter                                                                                                  |
| --- | ---------------------------------------------------------------------------------------------------------- |
| 1   | A person hears its own name from two trees. One voice answers the call with the wrong number.              |
| 2   | A farmer needs a reader for a bargain. The person buying the grain wants the clerk's fee read aloud first. |
| 3   | A glider hangs above the ferry. Three of its companions are already aboard and the boatman has pushed off. |
| 4   | A rearer offers a litter for sale. A voice in the branches asks the party to count the young.              |
| 5   | A hawk dives at a glider. Every person in hearing rushes to its defense, abandoning the hunt.              |
| 6   | A storm drives two bodies under a stone bridge. The others call from the far bank and the river is rising. |

## Adventures in Velanthia {#regional-adventures}

These adventures take place in the wider [[place-velanthrgn|Velanthia Region]]. Choose where to bring a [Charvad]{lang="velt"} hunter, courier or witness into play.

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-velanthrgn'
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
