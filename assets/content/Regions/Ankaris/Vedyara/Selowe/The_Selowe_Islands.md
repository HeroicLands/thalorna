---
shortcode: seloweislnds
name: {full: The Selowe Islands, demonym: Selowe}
type: place
subType: region
description: "Some twenty low coral islands and one high wooded one, strung across ten days of open water beyond the Surta-samedra Islands—the home of the Selowe, the sea-road people, and a crossing ground of the Talimari ocean bands."
tags: [region, coastal]
data:
  culture: seloweclt
  lore: [seloweclt]
  parents: [surtasamdra]
  government: selowe
  population: {actual: 9000}
  packFolder: selowe

# terran_analog: the Caroline Islands from Woleai east to Puluwat, with a high island standing for the timber and refuge that Yap and Chuuk gave the atolls; set beyond an island chain that stands for the Philippines and eastern Indonesia
---

## Overview {#overview}

The Selowe Islands lie in [[place-surtasamdra|the Surta-samedra]] beyond the [[place-surtaislnds|Surta-samedra Islands]], three to six days by canoe east and south of the nearest island king's port, and they run on east for ten days more of open water. They are the home of the [[lore-seloweclt|Selowe]], the sea-road people, about 9,000 of them on some twenty inhabited islands. No ship of the mainland comes here on any regular road. The Selowe come and go in their own canoes, steered by navigators who keep the roads between the islands in memory.

## The Land {#the-land}

Every island but one is an atoll: a ring of reef around a lagoon, with a few islets of sand and coral rubble on the ring, none of them higher than a tall man. An atoll's islets carry coconut, breadfruit and pandanus, and its people dig pits down to the lens of fresh water under the sand and grow taro in them. There is no stone but coral, no clay, no metal and no tree big enough for a long-voyaging hull. A storm that drives the sea over an atoll salts its taro pits, and the pits take years to come back.

The one high island is [[place-owarel|Owarel]], near the western end of the chain: a green ridge of old rock with forest on its slopes, a stream that runs down through mangroves into its lagoon, and the great trees whose trunks make every long-voyaging canoe in the islands. From Owarel's ridge the nearest atolls show as a line of palms on the horizon on a clear day, and the rest are out of sight.

The weather follows the same monsoon as the mainland coast. The rains come up out of the south and blow across the islands for four months, and the long voyages stop. When the winds turn, the canoes go out.

## Peoples {#peoples}

The Selowe are nearly everyone. They live in lines, the kin descended through mothers, and each island is ruled by the council of its navigators beside the line-mothers; [[affiliation-selowe|the Sea-Road People]] describes the councils. On Owarel a few hundred lineless people live at the canoe-houses as bailers, most of them the descendants of the people of [esemo]{.name data-type="place/feature" lang="selw"}.

The ocean bands of the [[lore-flktalimari|Talimari]] range the islands on their rounds. They follow the shoals through the reef passes, feed in the lagoons in season, and cross the deep water between the islands on routes of their own. A few bands come each spring to brood in the brackish shallows of Owarel's stream mouth, the only such water in the islands. The Selowe meet them at sea more often than any other humans do, and the two peoples trade and quarrel in movement-speech.

A trader from a Vedyari colony comes out with the Selowe canoes now and then and stays a season on Owarel. Nobody from the mainland lives here.

## Places {#places}

- **[[place-owarel|Owarel]]**, the high island, with about 1,400 people, the largest canoe-houses, both of Owarel's schools of navigators and the stream mouth where the Talimari brood.
- **[Tolarel]{.name data-type="place/settlement"}**, the reef island, the largest atoll of the east, with about 600 people and the canoe-houses of the [Wesira]{.name data-type="affiliation/lineage"} line.
- [esemo]{.name data-type="place/feature" lang="selw"}, the lagoon, two days east of Owarel, empty since a storm salted its taro pits two generations ago. Owarel's lines fish its reef.
- **[Nekarel]{.name data-type="place/feature"}**, the bird island, a sandbar of seabirds and turtle nests on the road between Owarel and Tolarel, where canoes put in for eggs and water from the rain catch.

## The Present {#present}

The islands are quiet on the surface and divided underneath. Owarel's two schools are at odds over the last road of a dead line-mother, and its council has not met on it. On Tolarel a navigator has lost a road and nobody will say why. The descendants of Esemo want to go home, and the lines that fish Esemo's reef do not want them to. The colony houses of the Surta-samedra are buying roads, and every school suspects one of its own of selling.

## Roads and Trade {#roads-and-trade}

There are no roads but the sea-roads, and only a navigator can sail one. From Owarel a canoe reaches the nearest atolls in a day or two and Tolarel in four, and the eastern atolls are ten days out. The road west to the nearest island king's port takes three to six days by the wind, and the Selowe sail it every dry season.

The islands trade among themselves by gift and return: Owarel sends canoe timber and breadfruit and the atolls send mats, cord, dried fish and shell. Westward the canoes carry mats, coconut cord, turtle shell, dried fish and pearls, and bring back iron, cloth and pots. A few iron hooks and blades go on from the canoes to the Talimari bands, passed over the outrigger float, for pearls and salvage.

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
          AND s.data.government IN (p.address.canonical, p.documentation)
          AND NOT list_contains(coalesce(p.tags, []), 'gm')) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-seloweislnds')
  AND NOT list_contains(coalesce(s.tags, []), 'gm')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the settlements with notes of their own. The atoll villages without notes are listed by [[affiliation-selowe|the Sea-Road People]].

## Dangers {#dangers}

The sea is the danger. A canoe caught out when the winds turn early meets the rains in open water, and a storm as the rains arrive sinks more canoes than all the rest of the year. A canoe that misses its island in the night can sail past it in the dark and on into the empty east. The reefs take canoes at every pass, and the passes change after a great storm. Becalmed canoes run out of water.

Out in the deep water between the islands the Selowe tell of arms as thick as a mast coming up over the outrigger, and of canoes that did not come home. Some of those tales are of the giant ten-armed beasts that are kin to the Talimari, and some navigators say a band can keep them off a canoe or drive them at one. No band has said which.

## History {#history}

The Selowe say their first canoes came out of the sunrise and found every island in a single voyage. Owarel's two schools were one until a quarrel between its masters split them, and two generations ago a storm emptied Esemo. In the generation since, the Vedyari colonies have begun to buy roads drawn as charts.

## See Also {#see-also}

[[lore-seloweclt|Selowe]]
: the culture of the islands: lines, schools, canoes and the last road

[[affiliation-selowe|Sea-Road People]]
: the councils of navigators and the line-mothers

[[place-owarel|Owarel]]
: the high island

[[skill-selowelng|Selowe Language]]
: the unwritten tongue of the islands

[[place-surtasamdra|The Surta-samedra]]
: the sea the islands lie in

[[place-surtaislnds|The Surta-samedra Islands]]
: the island kings and the Vedyari colonies to the west

[[lore-flktalimari|Talimari Folk]]
: the people of the water, whose ocean bands cross the islands

[[concoctiongear-coralcutwash|Coral-Cut Wash]]
: the shrub sap poured into reef cuts
