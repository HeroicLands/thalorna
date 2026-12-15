---
shortcode: chendrapurland
name: {full: Chendrapur Land, demonym: Chendrapuri}
type: place
subType: region
description: "The land of the city-state of Chendrapur—the lower Chandramahi and its delta, the gem-road up the valley behind it, and the roadstead at the river mouth where the galleys lie."
tags: [region, held]
data:
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 6000000}
  packFolder: vedyara
  government: chendrapur
---

## Overview {#overview}

In Chendrapur Land, go up [[place-chandrmahi|the Chandramahi]] from the sea and the country changes three times before you reach the rapids: a shore of salt-pans and fishing beaches, a floodplain of rice and cotton, and above the city a valley of workshops. All three belong to the city-state of [[affiliation-chendrapur|Chendrapur]], which holds the lower river from the last of the rapids down to the sea, the delta the river builds there, and the roadstead outside the bar where deep-water hulls wait out the monsoon. The city stands at the head of the delta, and everything in the land is arranged with reference to it, from the gem-road that climbs the valley to the cutting-villages to the boat-timber the shore sends down to the yards.

## How the land is held

The land is _held_, not endowed, and that is the first thing a traveler up from the janpodas notices. Away from the city the villages answer to a person. In the valley quarters a house has kept for generations, that person is a **Kulena**, the head of one of the [Nine Houses]{.name data-type="affiliation"}. On the crown's fields at the river mouth it is the Maharava's own people. It is a temple only where a temple has been endowed with ground outright, and in this land that is uncommon. A cultivator here works under a holder as he works under a sabhra fifty miles inland, but he knows the holder's name, and the holder's name is a man's.

The seats descend by house and not by turn, so a Chandrapuri village changes hands at a marriage or a bankruptcy and never at an election. The Houses' rise and fall is read off the map of the valley as much as off the court's seating.

## Current Situation {#present}

Away from the city the villages answer to a person: a **Kulena**, the head of one of the [Nine Houses]{.name data-type="affiliation"}, in the valley quarters a house has kept for generations, or the Maharava's own people on the crown's fields at the river mouth. A temple holds ground only where it has been endowed with it outright, which is uncommon here. A seat descends by house and not by turn, so a village changes hands at a marriage or a bankruptcy and never at an election, and the Houses' rise and fall can be read off the map of the valley. The gem trade organizes the whole land. Valley villages are workshops with fields attached, each specialized in one stage of the work: a village that saws and a village that polishes may be an hour apart and will not do each other's work. The floodplain grows two rice crops a year, with cotton on the drier ground, and is the most productive and the least regarded land in the city-state. The shore villages are the poorest and the least attached to the land. The fleet lies at [[place-chandrmukha|the Moon-Mouth]], and the sailing season governs the land's year as firmly as the monsoon governs its planting.

## Settlements {#settlements}

```sql
SELECT s.address.slug AS _ref,
       s.name.full AS "Name",
       s.data.market || ' ' || m.name AS "Market",
       s.data.population.apparent AS "People",
       (SELECT CASE
                   WHEN p.address.slug IS NULL THEN p.name.full
                   ELSE '[[' || p.address.slug || '|' || p.name.full || ']]'
               END
        FROM entries p
        WHERE p.type = 'affiliation'
          AND p.documents IS NULL
          AND s.data.government IN (p.address.canonical, p.documentation)
          AND NOT list_contains(coalesce(p.tags, []), 'gm')) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-chendrapurland')
  AND NOT list_contains(coalesce(s.tags, []), 'gm')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the city and the port. The rest of the land lives in the cutting-villages of the valley, in the rice and cotton villages of the floodplain, and in the salt and fishing settlements strung along the shore, each of which answers to the house or the crown that holds it and none of which speaks for itself.

## The Valley, the Floodplain and the Shore

The valley is the gem-road. It climbs behind the city along the last hundred miles of the Chandramahi, and its villages are workshops with fields attached rather than the other way about. A village that saws and a village that polishes may be an hour apart and will not do each other's work.

The floodplain is the delta itself, two rice crops a year on ground the river remakes, with cotton on the drier back-country. It is the most productive land in the city-state and the least regarded, because nothing that grows on it is worth what a cut stone is worth.

The shore runs east and west from the river mouth: salt-pans behind the dunes, fishing beaches, and the boat-timber the yards at [[place-chandrmukha|the Moon-Mouth]] consume. The shore villages are the poorest in the land and the least attached to it, because a man on that coast can always go to sea.

## Economy

The gem trade organizes the whole land. Rough stone arrives at the city from mines across [[place-vedyarargn|Vedyara]] and beyond; the cutting, polishing and setting are done in the city and in the valley villages that have specialized in one stage of the work for centuries; the finished pieces leave by sea. Around that runs an ordinary and very productive delta economy—two rice crops on the floodplain, cotton on the drier ground behind it, salt from the pans, and the fish and the boat-timber of the shore.

The river mouth is the other half of it. The fleet lies at Chendramukhva, and the sailing season governs the land's year as firmly as the monsoon governs its planting.

## See Also {#see-also}

[[affiliation-chendrapur|Chendrapur]]
: the city-state that holds this land

[[place-chendrapur2|Chendrapur]]
: the city itself

[[place-chandrmukha|Chendramukhva]]
: the port at the river's mouth

[[place-chandrmahi|The Chandramahi]]
: the river the land is built along

[[place-vedyarargn|Vedyara Region]]
: the enclosing region

[[affiliation-mrchntclctvvdyr|The Merchant Collective of Vedyara]]
: the caravan and credit network the gem trade runs on
