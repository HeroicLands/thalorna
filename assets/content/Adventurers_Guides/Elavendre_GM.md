---
shortcode: elavendregm
name: {full: Élavendre (GM), en: [Élavendre Game Master's Companion]}
type: doc
subType: settingguide
description: "Choose a first commission, match three journeys to their adventures and follow the struggle over the tree line from thaw to fair."
tags: [gm]
data: {packFolder: adventurersguides, culture: elavendriclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-elavendreadvguide|What your players see]]** · [[doc-elavendreadvguide#a-character-from-here|Choose characters]]

## First session at [Liranel]{lang="elav"} {#first-session}

For a night expedition to [[place-wrghthllw|the Wrought Hollow]], use [[scenario-crpntrsnght|The Carpenters' Night]]. A fellow of the [[affiliation-ordoarcanis|Thordimalon]]{lang="vyl"} needs guards to go with him, a cart and nets. The [[affiliation-alndnwrdns|Áelendan Wardens]] already know he has been asking the way. If the party leaves him to it, he takes eight sellswords into the woods at the full moon. The creatures in the hollow carry off four of the men.

Ask who knows [[place-liranel|Liranel]]{lang="elav"} and who owes the scholar a favor. Before setting out, let the group decide whether to ask a crown guide where the license ends. A royal commission carries no authority in the interior. The Wardens warn a trespasser once and escort them out.

### What the cart is for

The scholar wants a walking creature made of root, stone and antler. The specimen his Order keeps in a cellar stands still. If he can get another across the forest boundary it too will stop. The other creatures pursue anything taken from the hollow as far as the edge of the forest. See [[scenario-crpntrsnght#what-is-really-happening|the pursuit]] before timing the trip home.

Decide what the guards learn about the first specimen before they take the money. Let them demand a look at the license, seek a Warden or agree to help someone get back without the cart.

## Running the culture {#running-the-culture}

A farmer takes a quarrel over village custom to the grove-elder. In a town or shire the royal court hears the case. If the dispute turns on descent, the [[affiliation-bardicolgs|Bardic Colleges]] hold the evidence. Ask who paid for the recital and who else remembers the names.

On sacred ground the Wardens decide trespass. A magistrate asks first whether the party received a warning. Even a letter from the queen cannot reverse the Wardens' judgment there.

A guide might call in a favor and ask a Warden to hear another witness. The guide has to explain why she led the party so far into the forest. She risks her next commission.

## Other commissions {#adventures}

For the felled oaks, use [[scenario-grvthtsntrs|The Grove That Is Not Ours]]. A grove-elder needs strangers to find out whose ground the trees stood on before the Wardens act.

For the winter watch at [[place-fndr|the Fen Door]], use [[scenario-brdfrthdr|Bread for the Door]]. The lone Warden needs help through the dark nights. Relief has to wait for the passes to open.

For a dispute over ancestry, have the [[affiliation-hsehalvireth|House of Hálvireth]] hire an escort for its bard on the road to [[place-elanmere|Elanmere]]{lang="elav"}. For a question of identity, go to [[place-sirmenne|Sirmenne]]{lang="sina"}. A seat on the [[affiliation-groveconcl|Grove Council]] has stood empty for a generation. The signs point to the lost elder's return. Leave open who wears his shape.

See [all adventures set in this region](#regional-adventures).

## A season in the kingdom {#campaign}

[[scenario-smmrpsttrln|The Summer Past the Tree Line]] runs from thaw to the autumn fair. The Order sends scholars beyond the crown's guides with hired guards. Prince [[being-ielaraskir|Yélaras Kírethel]]{lang="elav"} means to ride to [[place-eshalshldg|Ésalosa Lodge]]. Ask whose word the escort has given and what it covers when the guide stops.

## Encounters {#encounters}

Choose or roll a d6 at a stop between the lake fair and the tree line. In winter use a household gathering in place of the fair.

| d6  | Encounter                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------ |
| 1   | A bard has lost her voice. She asks a pupil to sing a disputed descent before the family leaves.                         |
| 2   | Two sisters bring cheese to the fair. One wants payment in coin, the other a place for a daughter at the College.        |
| 3   | A boatman refuses to lower a net over deep water. Something has drawn the corks below the surface.                       |
| 4   | A shepherd follows a stray ewe under the first trees. A Warden calls out a warning.                                      |
| 5   | A royal guide turns back at the boundary. A scholar offers the party the rest of the guide's fee.                        |
| 6   | A wheel breaks in a rut. The carter reaches for an ax and points to a stand of young oaks on the other side of the line. |

## Adventures in [Élavendre]{lang="elav"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-elavendre'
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
