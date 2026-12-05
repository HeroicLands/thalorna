---
shortcode: bharavaban
name: {full: The Bharava Forest, en: [The Forest Country], vedy: [bharavaban]}
type: place
subType: region
description: "The southern tropical interior of Vedyara—six hundred miles of forest along the lower Bharava, held in temple-estates where no assembly sits, and the source of the resin, lac, hardwood and spice the pilgrim road is endowed out of."
tags: [region, endowed]
data:
  demonym: Bharavan
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 2400000}
  packFolder: vedyara
  government: bhrvdvbhon

# terran_analog: "Central and peninsular Indian forest belt under temple-estate tenure—hardwood, resin, lac and spice country worked by forest-dwelling communities and held as endowed land by temples rather than by village federations"
---

**Bharavaban** is the forest country of the lower reaches of [[place-bharavarivr|the Bharava]]: six hundred miles of closed canopy between the foot of the gold-bearing highlands and the coastal farmland, and the largest single stretch of [[place-vedyarargn|Vedyara]] that no janpoda has ever federated.

The region's own reckoning counts it as the southern tropical interior, a third country beside the river valleys and the coast, and it runs on a tenure the rest of the subcontinent does not use. The forest is held in estates endowed to temples. No sabhra meets in it, no assembly sits in it, and the roll the [[affiliation-janpdsvdyr|Mahva-Sangra]] keeps has no entry for any part of it.

## The Bounds

The forest begins where the Bharava leaves [[place-suvargerijnpd|Suvargeri Janpoda]]'s panning grounds and slows, and it ends where the last of the canopy gives out among the rice ground of the coastal plain. It is bounded north and east by the shoulder of the [[place-graznmntns|Grazian]] foothills and west by the drier scrub of [[place-mahanodi|the Mahanodi]]'s eastern watershed, where the trees thin out over about thirty miles and the janpodas begin again.

Above the highlands the river runs out of the mountain through country of a different kind. That upper forest, [[place-forestnoroad|the Forest of No Road]] below [[place-estrnreach|the Eastern Reach]], is not endowed to anybody. No estate has ever been cut there, no temple has claimed it, and the boundary between the two forests is exactly the boundary of the last estate on the upper river.

## What the Forest Yields

Nothing here is farmed at scale and almost everything is gathered. Resin and lac, wild pepper and cardamom, honey and wax, medicinal bark and root, and dyewoods the coastal cities pay well for. Above all timber: the great hardwoods are felled in the dry season, dragged to the water, and floated down to the coast on the flood, which is why a river nobody can navigate carries more tonnage than two that can.

The yield is reckoned by estate and not by village, and it is the only wealth in Vedyara that arrives without a sabhra's tithe on it.

## The Gathering Peoples

The people who do the gathering are not the people who hold the forest. They live in the interior in small mobile groups, they take the estates' licenses and turn their season's gathering in at the margin, and the lowland records name them collectively and individually not at all.

They are outside the tarona rather than at the bottom of it, which the estates find convenient and the orthodox temples of the plains find scandalous when it is put to them. In practice a gatherer at a forest margin is received, paid and not asked to show a wrist, and a gatherer who walks out to a plains town is an **Outcaste** the moment somebody does ask.

## The Road

The pilgrim road runs the whole length of the river, sea to ice, and the [[place-bhrvdvstna|free hostels]] that make the walk possible are endowed out of exactly these forest products. A pilgrim who has never bought a meal on the road has been fed for six hundred miles by resin, lac and felled hardwood, and the observance holds that he should know it.

The road is also the only continuous line through the forest. Everything else is a season's path to a gathering ground, cut for a season and closed after it, and the estates prefer it that way.

## Who Holds It {#who-holds-it}

The [[affiliation-bhrvdvbhon|Bharava-Devabhona]] is the whole of the government here: estates endowed to the temples of the river, each held by an ordained keeper who answers to the temple that holds his endowment and to nobody else. There is no assembly above them. What coordination exists is the mother-temples consulting each other, which they do when the price of lac moves and not otherwise.

## Current Situation {#present}

No sabhra or assembly sits in the forest, and the roll of the [[affiliation-janpdsvdyr|Mahva-Sangra]] has no entry for any part of it. The [[affiliation-bhrvdvbhon|Bharava-Devabhona]] is the whole of the government: estates endowed to the temples of the river, each held by an ordained keeper who answers to the temple that holds his endowment and to nobody else. What coordination exists is the mother-temples consulting each other, which they do when the price of lac moves and not otherwise. Almost everything here is gathered and nothing is farmed at scale: resin, lac, wild pepper, cardamom, honey, wax, medicinal bark and root, dyewoods, and the great hardwoods, felled in the dry season, dragged to the water and floated to the coast on the flood. The yield is reckoned by estate and is the only wealth in Vedyara that arrives without a sabhra's tithe on it. The gatherers live in the interior in small mobile groups, take the estates' licenses and turn their gathering in at the margin. The lowland records name them collectively and individually not at all. A gatherer at the forest margin is received, paid and not asked to show a wrist, and one who walks out to a plains town is an **Outcaste** the moment somebody asks. The pilgrim road is the only continuous line through the forest, and everything else is a season's path to a gathering ground, cut for a season and closed after it.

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
  AND list_contains(s.data.parents, 'thalorna-note-place-bharavaban')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the settlements of the forest country. A gathering group moves with the season and a temple station is counted with the estate that keeps it, so the forest carries nothing that stands in its own name.

## See Also {#see-also}

[[place-vedyarargn|Vedyara Region]]
: parent region

[[affiliation-bhrvdvbhon|The Bharava-Devabhona]]
: the temple-estates that hold the forest

[[place-bharavarivr|The Bharava]]
: the river and the pilgrim road along it

[[affiliation-suvrgrjnpd|Suvargeri Janpoda]]
: the gold highlands above the forest, and the hostels' endowment

[[place-forestnoroad|The Forest of No Road]]
: the unendowed forest at the head of the river, above the last estate

[[place-bhrvdvstna|The Bharava-Devastena]]
: the free hostels the forest's yield pays for

[[place-estrnreach|The Eastern Reach]]
: the range above the upper river

[[place-sorhupur|Sorhupur]]
: a temple-city in the interior that the forest has closed over

[[scenario-kptdeadsorhupur|A Lamp Offered by Dry Hands]]{.show}
: a scenario set here
