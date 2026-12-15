---
shortcode: arnscntnnt
name: {full: Aurionis Continent, demonym: Aurionite}
type: place
subType: region
description: A distant southern continent, little known and rarely reached.
tags: [continent, aurionis]
data: {lore: [humanflk], parents: [worldthlrn], population: {actual: null}, packFolder: aurionis}

# terran_analog: "Australia—the great isolated southern continent. Note: Maritime Southeast Asia (Indonesia, Philippines, Malaysia, Singapore, Papua New Guinea) does not exist on Thalorna, so the open ocean between Tantsou's eastern margin and the Aurionian shore is vast—a sea-crossing of weeks, not days, and a fact that has kept the two continents almost entirely out of contact for as long as records have been kept on either side."
---

Aurionis is a distant southern continent, separated from [[place-ankrscntnnt|Ankaris]] and [[place-xerathia|Zerathia]] by vast stretches of open ocean. Little is known of it in the northern lands, and few ships have reached it; for all but a handful of Ankarian expeditions it is more legend than destination.

## Geography

The approaches to Aurionis are notoriously difficult. The prevailing currents and winds of the southern ocean push vessels away from the coast rather than toward it, and Aurionis is harder to reach than to find. The open ocean between the eastern margin of [[place-tantsouregin|Tantsou]] and the Aurionian shore is a crossing of weeks, and the two lands have had almost no contact for as long as either has kept records. South of Aurionis, across the southern ocean, lies the frozen continent of [[place-isrncntnnt|Iseron]].

## Regions

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Region",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'region'
  AND list_contains(data.parents, 'thalorna-note-place-arnscntnnt')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## See Also

[[place-worldthlrn|The World of Thalorna]]
: World overview

[[place-ankrscntnnt|Ankaris Continent]]
: Northern neighbor across the ocean

[[place-xerathia|Zerathia]]
: Northwestern neighbor across the ocean

[[place-isrncntnnt|Iseron Continent]]
: Southern neighbor, the frozen continent

[[doc-continents|Continents]]
: every continent and the lands it holds

[[doc-regions|Regions]], [[doc-setlements|Settlements]], [[doc-locations|Locations]]
: every region, settlement and location of the world, under the land it lies in
