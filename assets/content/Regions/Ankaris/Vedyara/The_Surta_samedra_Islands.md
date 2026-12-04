---
shortcode: surtaislnds
name: {full: The Surta-samedra Islands, en: [The Eastern Islands]}
type: place
subType: region
description: "The scattered island chain southeast of Vedyara—coastal kingdoms of their own, and the Vedyari merchant colonies whose speech has gone its own way."
tags: [region, coastal]
data:
  demonym: null
  lore: [humanflk]
  parents: [surtasamdra]
  population: {actual: 240000}
  packFolder: vedyara
---

## Overview {#overview}

The islands lie southeast of [[place-vedyarargn|Vedyara]] across open water, scattered over several days' sailing and belonging to nobody on the mainland. Each of the larger ones holds a coastal kingdom of its own, and the Vedyari deal with those kingdoms as they deal with any foreign court. What Vedyara knows of the chain it knows through its own shipping, and the charts are the property of the houses that made them.

On a dozen of the islands there is a Vedyari merchant colony, planted for the spice and the shell and kept up for generations. A colony is a quarter of a port town, a warehouse, a shrine and the families that work them. It answers to the island's king in everything but its own disputes, and no polity of the mainland has ever sent it an official.

The [[skill-vedyarlng|Vedyari]] spoken in the colonies is the Eastern Outlier dialect and has drifted furthest of any. Case and agreement have gone, the gender distinctions are going, and a second and a third language are mixed into ordinary speech. A scholar of the northern dialect can follow a colony merchant's letter and cannot follow his household.

## Current Situation {#present}

Each of the larger islands holds a coastal kingdom of its own, and the Vedyari deal with them as with any foreign court. On a dozen of the islands there is a Vedyari merchant colony, planted for the spice and the shell: a quarter of a port town, a warehouse, a shrine and the families that work them. A colony answers to the island's king in everything but its own disputes, and no mainland polity has sent it an official. What Vedyara knows of the chain it knows through its own shipping, and the charts are the property of the houses that made them. The [[skill-vedyarlng|Vedyari]] spoken in the colonies is the Eastern Outlier dialect and has drifted furthest of any: case and agreement have gone, the gender distinctions are going, and a second and a third language are mixed into ordinary speech. A scholar of the northern dialect can follow a colony merchant's letter and cannot follow his household.

## Settlements {#settlements}

```sql {allow-empty=true}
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
          AND s.data.government IN (p.address.canonical, p.documentation)) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-surtaislnds')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the settlements of the chain. A merchant colony is a quarter of an island king's port and is counted with that port, so none stands here in its own name.

## See Also {#see-also}

[[place-surtasamdra|The Surta-samedra]]
: the sea the chain lies in

[[place-vedyarargn|Vedyara Region]]
: the mainland the colonies trade to

[[skill-vedyarlng|Vedyari]]
: the language and its Eastern Outlier dialect

[[scenario-seasonbar|The Season Over the Bar]]{.show}
: a scenario set here
