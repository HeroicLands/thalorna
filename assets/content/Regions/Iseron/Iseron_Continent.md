---
shortcode: isrncntnnt
name: {full: Iseron Continent, demonym: Iseronian}
type: place
subType: region
description: The frozen southernmost continent—all but uninhabited, too cold in winter for anyone to live there, crossed only by summer hunters from the far south of Zerathia and the islands south of it, and holding ruins in its interior.
tags: [continent, iseron]
data: {lore: [humanflk], parents: [worldthlrn], population: {actual: null}, packFolder: iseron}

# terran_analog: "Antarctica—the frozen southernmost continent: all but uninhabited, with ruins in its interior and summer visitors only."
---

Iseron is the southernmost continent of [[place-worldthlrn|Thalorna]]—a vast ice-bound landmass at the southern pole, all but uninhabited and the least known of Thalorna's continents. Winter is too frigid for anyone to live there; hunters from the southern latitudes—the far south of [[place-xerathia|Zerathia]] and the islands south of it—cross in the summer months. Its interior holds ruins from milder ages, and perhaps works of [[lore-theithari|the Precursors]].

## Geography

Iseron is a continent of ice. A thick ice sheet covers most of the interior, its surface rising in broad domes broken by nunatak peaks where ancient mountain ranges break through the glacial cap. Massive glaciers flow to the coasts and calve enormous icebergs into the southern ocean. Towering ice cliffs stand above rocky shorelines that appear only in the brief southern summer, and howling katabatic winds sweep off the interior with a force that has wrecked more expeditions than outright cold.

Only along the northernmost coastal fringes does the landscape admit any softer variation. During the short summer, those fringes thaw enough to reveal bare rock, mosses and lichens, and—in a handful of places—small stretches of low vegetation clinging to sheltered valleys.

The approaches to Iseron are as hostile as the interior. Sea ice extends far north in winter, enclosing the continent in an impassable shell; in summer the ice recedes but leaves behind broken pack, rogue icebergs, and treacherous currents. Iseronian waters have claimed many ships.

## Regions

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Region",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'region'
  AND list_contains(data.parents, 'thalorna-note-place-isrncntnnt')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## The Ruins of the Interior

The most persistent stories about Iseron concern what lies in the interior. A handful of expeditions have returned with reports of ruined structures—walls, halls and architectural forms of a scale and design that point to ages when the climate was milder and the land could be lived on. Some who have seen them think them the work of the Precursors. The reports are fragmentary, often contradictory, and sometimes clearly the product of exhaustion and privation, and the cold, the distance and the lethality of Iseronian travel have so far prevented any systematic investigation. What has been recovered—the occasional carved object, the occasional inscription in a script no living scholar can read—has deepened the mystery rather than solved it.

One thread of commentary comes from [[affiliation-kalihara|Kalihara]], and from nowhere else on Thalorna. Kaliharans who hear of the Iseronian ruins have been known to wonder aloud whether whoever built them was contemporary with—or related to—the people their own island credits with its founding. The remark is rarely repeated and rests on nothing: no Kaliharan has seen Iseron, no object out of the ice has ever been set beside anything of theirs, and the island says no more when asked. Nothing recovered from Iseron supports it, and no tradition anywhere else on Thalorna draws any connection at all.

## Relations with the Wider World

For practical purposes, Iseron stands outside the trade and diplomatic networks of the rest of Thalorna. Its only visitors are the summer hunters and the occasional expedition. The Elder Races are effectively absent. The [[affiliation-vylarinmpr|Vilérian Empire]] at its height did not attempt Iseronian voyages. Even the most ambitious Ankarian maritime traditions treat the southern continent as a destination for obsession rather than for business.

The ruins are what draw the occasional expedition south.

## See Also

[[place-worldthlrn|The World of Thalorna]]
: World overview

[[place-arnscntnnt|Aurionis Continent]]
: Northern neighbor across the southern ocean

[[lore-theithari|The Precursors]]
: the vanished makers some think built the ruins

[[affiliation-kalihara|Kalihara]]
: Source of the only commentary anywhere that speculates about the ruins

[[lore-flksenali|Senali]], [[lore-flkkhazar|Khazari]]
: Elder Races, whose relationship (if any) to the Iseronian ruins is unknown

[[doc-continents|Continents]]
: every continent and the lands it holds

[[doc-regions|Regions]], [[doc-setlements|Settlements]], [[doc-locations|Locations]]
: every region, settlement and location of the world, under the land it lies in
