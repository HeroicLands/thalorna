---
shortcode: suvargerijnpd
name: {full: Suvargeri Janpoda, demonym: Suvargeri}
type: place
subType: region
description: "The land of the Suvargeri Janpoda—villages in a wedge of upland at the Bharava headwaters, ringing the gold-bearing mountain whose streams are panned for alluvial gold."
tags: [region, endowed]
data:
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 35000}
  packFolder: vedyara
  government: suvrgrjnpd

# terran_analog: "Medieval South Indian temple-republic with mineral-resource wealth—Chola-era brahmadeya village federation centered on a gold-bearing mountain, governed by an unusually elaborate constitutional structure designed to prevent the concentration of mineral wealth in any one lineage or temple"
---

The land of Suvargeri Janpoda is a triangular wedge of upland at the headwaters of [[place-bharavarivr|the Bharava]], in the foothills where the central Vedyari plain rises into [[place-graznmntns|the Grazian Mountains]]. It is the land of the temple-republic of [[affiliation-suvrgrjnpd|Suvargeri Janpoda]], in the Bharava highlands of [[place-vedyarargn|Vedyara]], and thirty-five thousand people live on it. Strangers know it for one fact about its mountain: nobody has ever dug into it.

## The Mountain

A panning head from the upper terraces puts it to a newcomer in a sentence. "You are looking at three thousand feet of old rock with gold in it. We have never cut a vein. The rain takes the gold out of the stone, the streams carry it down, and we meet it in the gravel."

The mountain is a moderately sized peak, perhaps three thousand feet above the surrounding country, of weathered metamorphic rock with thin veins of native gold running through it. The gold taken at Suvargeri is alluvial: the seasonal rains wash it out of the veins, it gathers in the streams and small rivers that drain the slopes, and hereditary panning-families pan it out by techniques fifty generations have refined. The streams give perhaps six to eight hundred ounces in a typical year, somewhat more in a wet one and somewhat less in a drought. That is no fortune by the standards of the great Vedyari kingdoms. For a janpoda of thirty-five thousand people it is a significant and sustained income.

Where the ounces go is the business of the [Gold Constitution]{.name data-type="lore/law"}: half to the three temples, a quarter to the common treasury, a quarter paid out to the households, and no household allowed to keep more than about twelve ounces of its own.

## Current Situation {#present}

The gold is in question this season. The sabhra meets in whichever of the three temples the rotation gives it, and by the present turn [[being-podmaskaneka|Podmashri Kaneka-Hasta]] of Middle Suvargeri convenes it. Last moon's gold reads lighter than the panning families' own count against the Reckoners' College's assay constants, and she has to see an examiner up from [[place-chendrapur2|Chendrapur]] before the next weighing. A buyer at the edge of the territory is also selling more gold to the coast than the distribution share explains, which points to a household holding more than the cap allows. The temple share still pays for the janpoda's twenty-three hostels on the great roads.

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
  AND list_contains(s.data.parents, 'thalorna-note-place-suvargerijnpd')
  AND NOT list_contains(coalesce(s.tags, []), 'gm')
ORDER BY s.name.full COLLATE NOCASE
```

The table lists the constituent villages the sabhra seats and the temple-town itself. Most of the janpoda lives outside them, on the terraces, in hamlets and single farmsteads that each village answers for at its turn.

## Economy

Beyond the gold the land grows the standard Vedyari upland mix: millet at [[place-danyagram|Danyagram]], mountain rice at [[place-nilakshetra|Nilakshetra]], pulses, and the temperate fruit of [[place-madabana|Madabana]] that will not grow on the lowland plain.

Its smiths are better than the country around them. The iron-smelting at [[place-tamraban|Tamraban]], fed by what the gold has taught, is some of the best in inland Vedyara, and the jewelers' quarter at [Lower Suvargeri]{.name data-type="place/site"} works the local gold with gemstones imported from [[place-chendrapur2|Chendrapur]]. Its reputation across the continent is second only to Chendrapur's own.

The janpoda sells gold, iron and ironwork, fine jewelry, mountain produce, and the considerable manuscripts of the Suvargeri Mahajaya tradition. About half the year's gold is sold or traded into the wider Vedyari economy, and that is the cash the common-share expenditures are met from. It buys textiles, books, gemstones, salt, and the luxuries its households can afford within the cap.

## Places in the Janpoda

```sql
SELECT address.slug AS _ref,
       name.full    AS "Place",
       subType      AS "Kind",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND list_contains(data.parents, 'thalorna-note-place-suvargerijnpd')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## See Also {#see-also}

[[affiliation-suvrgrjnpd|Suvargeri Janpoda]]
: the temple-republic that holds this land

[[place-vedyarargn|Vedyara Region]]
: the enclosing region

[[place-suvargeri|Suvargeri]]
: the temple-seat

[[place-suvhermitage|Aruti's Hermitage]]
: a building in the Suvargeri Janpoda

[[place-girimarga|Girimarga]]
: a settlement in the Suvargeri Janpoda

[[place-haritagram|Haritagram]]
: a settlement in the Suvargeri Janpoda

[[place-hiranyadara|Hiranyadara]]
: a settlement in the Suvargeri Janpoda

[[place-jalaghat|Jalaghat]]
: a settlement in the Suvargeri Janpoda

[[place-kanakasetu|Kanakasetu]]
: a settlement in the Suvargeri Janpoda

[[place-ratnakupa|Ratnakupa]]
: a settlement in the Suvargeri Janpoda

[[place-sarasapada|Sarasapada]]
: a settlement in the Suvargeri Janpoda

[[place-sharamukha|Sharamukha]]
: a site in the Suvargeri Janpoda

[[place-shilamukha|Shilamukha]]
: a settlement in the Suvargeri Janpoda

[[place-goldmountain|The Gold Mountain]]
: a landscape feature in the Suvargeri Janpoda

[[place-raiderscairn|The Raiders' Cairn]]
: a site in the Suvargeri Janpoda

[[place-rasikarastrm|The Rasikara Stream]]
: a landscape feature in the Suvargeri Janpoda

[[place-lowersuvtmpl|The Temple of Lower Suvargeri]]
: a building in the Suvargeri Janpoda

[[place-middlesuvtmpl|The Temple of Middle Suvargeri]]
: a building in the Suvargeri Janpoda

[[place-uppersuvtmpl|The Temple of Upper Suvargeri]]
: a building in the Suvargeri Janpoda

[[place-weighingstn|The Weighing-Station]]
: a building in the Suvargeri Janpoda

[[place-vanapada|Vanapada]]
: a settlement in the Suvargeri Janpoda

[[place-vandyadara|Vandyadara]]
: a settlement in the Suvargeri Janpoda

[[place-vrishatir|Vrishatir]]
: a settlement in the Suvargeri Janpoda
