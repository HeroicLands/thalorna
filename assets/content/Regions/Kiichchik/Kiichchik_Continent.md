---
shortcode: kiichchik
name: {full: Kì'ìch'chik Continent, kiichek: {full: Kiichchik}, demonym: Kì'ìch'chik}
type: place
subType: region
description: "The western continent: five northern nations bound by a compact, a desert that filters the trade between north and south, the Itsani city-states and the southern wastelands."
tags: [continent, kiichchik]
data:
  lore: [humanflk, kiichchikclt]
  parents: [worldthlrn]
  population: {actual: 35500000}
  packFolder: kiichchik

# terran_analog: "The present US and southern-Canada analog is held by five nations outside Kì'ìch'chik culture, modeled on North America around 1100, with two unaligned peoples in the California and Alaska analogs. A hot, deadly Mojave-like desert barrier runs from the California–Texas span through northern Mexico; the Sonoran-like extent is intensified. Kì'ìch'chik civilization begins in fertile land south of the Mazatlan analog and continues through the Brazilian-Amazon analog. Wastelands begin south of that basin, roughly at Lima's latitude. Broad analogies only; do not infer precise global geometry."
# terran_analog: The connecting isthmus (Central-America analog) is roughly five times broader than real-world Panama.
---

## Overview

The priests of Kì'ìch'chik reckon the days on which workings of the Ten may be spoken: they read each day in their tables for the favor of each of the Ten, and they close a few days to workings altogether. Their law holds that only a priest may work magic, and a foreigner caught working where its count is kept is killed on sight. The [[affiliation-itsanpnthn|Itsani faith]] binds the pyramid-building city-states through its sacred calendar and shared priesthood, which controls the fast messenger relay on the Ember Roads and levies tribute on trade at the harbors, the river landings and the road shrines. The Kì'ìch'chik peoples are builders, astronomers, and warriors whose culture revolves around the cosmic cycle of creation and destruction known as the [Celestial Recurrence]{.name data-type="lore/theology"}. Across the vast continent, from northern forests to far-southern wastelands, Kì'ìch'chik civilization occupies the fertile lands south of the desert barrier and extends through the southern forests and river basin. Its great cities and pyramid-temples rise from tropical jungles and highland plateaus, connected by _[ish'lan k'aitsik]{lang="kiichek"}_ (Ember Roads) and bound together by a common tongue and the rhythms of the sacred calendar.

Despite the cultural unity of Kì'ìch'chik civilization, the continent is far from monolithic. North of the desert barrier, five nations live outside Kì'ìch'chik culture, rivals bound by a compact to stand together against outsiders, and two smaller peoples on the western coast and in the far northwest stay outside the compact. The southern reaches of Kì'ìch'chik civilization include fertile forests and river basins, beyond which the land gives way to the southern wastelands. Between these extremes, the city-states compete for prestige through monumental architecture, astronomical achievement, and ritual observance.

## Geography

Kì'ìch'chik spans an enormous range of climates and terrain. The continent is broadly divided into three zones that reflect both geography and the reach of Kì'ìch'chik civilization.

[[place-northkiichchik|Northern Kì'ìch'chik]] encompasses the great lakes and forests of the northeast, the valley of the great river and the shell coasts of the southeast, the grasslands of the center, the mesa country on the desert's northern rim, and the cedar coast of the west. Five nations live here outside Kì'ìch'chik culture, and two smaller peoples hold the southwestern coast and the far northwest. The deadly desert of [[place-chakultzklrgn|Ch'akul Tsa'kul]] lies between the northern peoples and Kì'ìch'chik civilization to the south. It is a filter rather than a wall: a thin trickle of traders and pilgrims crosses it, and little else.

[[place-centralkiichchik|Central Kì'ìch'chik]] and its regions form the heartland of Kì'ìch'chik civilization, encompassing highland plateaus, dense tropical jungles, limestone lowlands, and fertile coastal plains. The civilization's fertile lands extend southward through the forests and river basin. This is where the great pyramid-cities rise, where the Ember Roads connect centers of trade and pilgrimage, and where the Itsani priesthood holds its greatest influence. The four regions of the center—the [[place-ixilankulrgn|Ish'ilankul Region]], the [[place-kankulrgn|K'ankul Region]], the [[place-neokbaatergn|Ne'ok Ba'ate Region]], and the [[place-xelemrgn|Shelem Region]]—represent the full flowering of Kì'ìch'chik culture.

[[place-southkiichchik|Southern Kì'ìch'chik]] includes the fertile forest and river basin where Kì'ìch'chik civilization extends through the upper south. Farther south, beyond the basin, the land gives way to the frozen and blasted wastes of [[place-xelemixbalrgn|Shelem Ish'bal]], a place of terrible fauna, poisonous flora, and stories of divine wrath. Warriors and priests journey there as a proving ground, for to survive Shelem Ish'bal is to demonstrate worth before the gods.

## Regions

```sql
SELECT address.slug AS _ref,
       name.full    AS "Region",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'region'
  AND list_contains(data.parents, 'thalorna-note-place-kiichchik')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## The Nations of the North

The north is held by five nations outside Kì'ìch'chik culture. Each is a confederacy of many towns or bands sharing a family of languages and a set of rites, and each has its own factions. They are rivals with standing grievances, and they are bound by the [[affiliation-redstncmpct|Red Stone Compact]], sealed by a night spent unarmed together in the hot spring of an island quarry where bloodshed is forbidden and by one drink shared among them, proved by the pieces of a red stone broken at dawn, and renewed each summer, to stand together when an outsider threatens one of them. All five stand outside Kì'ìch'chik society, keep their law and history in memory, and refuse Kì'ìch'chik speech and writing alike; Kì'ìch'chik scribes write about them as foreigners, and the script gives them no emblem glyphs.

The south knows them by Kì'ìch'chik names, and the nation-names are exonyms its merchants and border scouts took from the animals on war-standards and camp-markings. These pages call each nation by its own description.

[[affiliation-osetakona|Maple People]]
: the Osetakona in their own tongue and Shik'ul Ch'akal, the Otter People, in the south's: farmers of the northeastern lakes and forests, governed by councils whose speakers the longhouses choose each thaw at their sugar camps

[[affiliation-tokchiaska|One Fire]]
: Tokchi Aska in its own tongue; Ts'uma No'tun, the Ch'akun Ts'omalil ("Serpent People"), in Kì'ìch'chik: mound cities in the great river valley under Sun-born paramount chiefs, with seafaring provinces on the southern coasts

[[affiliation-tenlaya|Grass People]]
: Tenlaya in their own tongue; P'enqal Ch'akal, the Ts'okum Ts'omalil ("Coyote People"), in Kì'ìch'chik: bison hunters on foot and earth-lodge farmers of the central grasslands

[[affiliation-teyumi|Turquoise People]]
: the Teyumi in their own tongue and Ishtem Tsul, the Bear People, in the south's: builders of stone great houses on the desert's northern rim, who keep the northern end of the desert routes

[[affiliation-kelwanuk|Cedar People]]
: the Kelwanuk in their own tongue and Ish'bal Ki'ahk, the Shak'nal Ts'omalil ("Eagle People"), in the south's: salmon fishers and carvers of the far western coast, whose noble houses sit in one order of seats won by giving

Two smaller peoples stand outside the compact: the [[affiliation-shuqash|Shell-Bead People]] of the southwestern coast and the [[affiliation-tikupilarit|Ice-Edge People]] of the far northwest. [[place-hanalxilanrgn|Ha'nal Shi'lan]], the wooded river frontier between the Maple People and the One Fire, is contested by both. Ch'akul Tsa'kul, the great southern desert, is claimed by no nation, and the Turquoise People hold its northern gate.

Three outside threats press on the north. Kì'ìch'chik expeditions probe north across the desert, against the Turquoise People first and the One Fire after them. [[lore-nordheimnclt|Nordmen]] from the [[place-nrdlndsrgn|Nordlands]] have set out across the eastern ocean three times in twenty-one years and raided the Maple People's coast a year ago; the Maple People do not yet understand them. In the far north, kin of the Ice-Edge People are moving east along the arctic coasts and driving older peoples before them. The north works hammered copper and the south fights in steel, so no northern nation expects to meet a southern army alone.

## Culture and Society

Kì'ìch'chik is no empire: no single sovereign commands the allegiance of all the city-states, and no dynasty has ever united the continent under temporal rule. It is, instead, a **theocratic civilization**: a constellation of independent and competing city-states bound together by the transnational authority of the Itsani priesthood. The priesthood forms a single, unbroken hierarchy stretching from the Ch'alish Tq'an (supreme high priest) at the Sacred Foundation in [[place-kultaqan|Kul'taq'an]], a city in the realm of [[affiliation-ixilankul|Ish'ilankul]], to the lowliest Tq'an'ik (priestly initiate) in the most remote outpost. This hierarchy transcends the borders of any individual city-state, and it is the priesthood—not any Ts'enmah—that provides the connective tissue holding Kì'ìch'chik civilization together. The result is a civilization unified not by conquest or dynasty but by faith—and by the priesthood's monopoly on the instruments that make civilization possible. The Itsani control the calendar by which all agriculture and commerce are timed, they administer the communication network that binds the realm, they levy religious tribute on all trade, and they alone possess the astronomical knowledge on which political legitimacy depends. No other religious hierarchy on [[place-worldthlrn|Thalorna]] wields such sweeping temporal power.

Most city-states are ruled by a Ts'enmah (Sun Lord), who serves as political sovereign and ritual intermediary between the people and the gods. The council towns of [[affiliation-xelem|Shelem]] are governed instead by councils of merchant families and priests, which choose a speaker each year. [[place-tzililnetzik|The Island of Swallows]] is ruled by a royal lady in her own right, and the high priest of the fortress-temple of [[affiliation-qapteltzakl|Q'aptel Tsa'kul]] rules it directly. No Ts'enmah rules without priestly sanction—the Itsani must consecrate a Sun Lord's reign through elaborate investiture ceremonies, and the priesthood retains the authority to withdraw that sanction. The most powerful Ts'enmah are heard when a high priest is chosen in their domains, but they are heard because the priesthood allows it, and the tension between the two powers drives much of Kì'ìch'chik political life.

Society is stratified into nobles, warriors, artisans and merchants, free farmers, bound laborers, and slaves. Warfare between city-states is ritualized but real, driven by the need for captives for sacrificial rites and by competition for trade routes and agricultural land. Warriors fight those wars with steel blades and iron-headed spears, and the richest wear a steel breastplate, though no smith makes a full suit of plate; the armor of feathers and leather that a warrior wears in procession and at the great rites is ceremonial dress. The blood sacrifice that sustains the cosmic cycle is central to Kì'ìch'chik religious life, though its scale and frequency vary between city-states and across the ages of the Celestial Recurrence.

Names follow rank as closely as dress does, and the first thing a newcomer must learn is which name to use. A noble or a priest carries a long compound name of three or more elements, and at home goes by its first element alone: _Ch'akul Ts'ultel Ish'bal Tsul_ is _Ch'akul_ to the household, to kin and to equals. That house name travels downward and sideways and never upward. If you stand below the person, you say the whole name, with the title after it, every time, and the first element alone from your mouth is an insult to the person and to the rank. A commoner's two-element name is spoken whole by everyone. Only the full name is knotted into the census cords or cut in glyphs, so a Sun Lord's house name is common knowledge in the palace and absent from every record of the reign.

The Kì'ìch'chik are accomplished astronomers, mathematicians, and architects. Their vigesimal number system, their precise celestial calendar, and their monumental pyramid-temples are among the great achievements of Thalorna. They are also skilled agriculturalists, cultivating terraced fields and raised garden beds to support dense urban populations in tropical environments.

## The P'alik Shilkunik (The Swift Word)

The single greatest instrument of priestly power—and arguably the foundation on which Kì'ìch'chik unity rests—is the [[affiliation-chumishlan|P'alik Shilkunik]] ("Swift Word"), a vast relay network of trained runners called **Ch'umbal** ("Voice Bearers") who carry messages, decrees, and intelligence across the breadth of Kì'ìch'chik civilization.

The P'alik Shilkunik is controlled exclusively by the Itsani priesthood. The Ch'umbal are not servants of any Ts'enmah but ordained religious functionaries sworn to the service of [[lore-tzenultqandty|Ts'en'ul Tq'an]], god of order and the sun's daily return. No secular lord may command, delay, inspect, or interfere with a runner of the Swift Word—to do so is among the gravest offenses in Kì'ìch'chik law, punishable by sacrifice. The priesthood alone decides what messages are carried, in what priority, and to whom intelligence is disclosed. No Ts'enmah receives an official dispatch from a distant province except through the priesthood's hands. This monopoly on official long-distance communication is the most powerful check on any Sun Lord's ambition, for a rebellion, an alliance or a war that depends on the fast net cannot be planned without the priests who read the knotted cords. A Sun Lord may still send a private courier on the common roads, and the priests break standing networks of couriers but leave single ones alone.

The Ch'umbal operate from way-stations spaced at intervals of roughly half a day's hard run along every major Ember Road, each station staffed at all hours by at least two runners ready to receive a message and sprint it to the next post. They carry not only spoken messages—committed to memory through rigorous mnemonic training—but also knotted cord records called **k'otsel** that encode numerical data, tribute tallies, and calendar reckonings in a system of colored threads and knot positions legible only to trained readers. The central dispatch at [[place-kultaqan|Kul'taq'an]] in Ish'ilankul is the nerve center of the entire system, where k'otsel from across the realm are decoded, copied, and redistributed by priestly scribes under the direct supervision of the Ch'alish Tq'an's inner circle.

### Transit Times Across the Ember Roads

The P'alik Shilkunik crosses the continent in days. Typical transit times along the major Ember Roads, measured from the dispatch of a message to its arrival and decoding:

- **Within Ish'ilankul** (plateau internal): same day between the great cities—the way-stations stand closest together here, and a message can cross the entire plateau region between dawn and dusk
- **Ish'ilankul to [[affiliation-kankul|K'ankul]]** (highland to eastern lowlands): 2 days via the great eastern Ember Road
- **Ish'ilankul to [[affiliation-neokbaate|Ne'ok Ba'ate]]** (highland to isthmus): 2–3 days via the southern highland road
- **Ish'ilankul to [[affiliation-xelem|Shelem]]** (highland to eastern frontier): 3–4 days, routing through K'ankul's coastal network and then by river relay
- **Ish'ilankul to [[affiliation-ixbaltzaku|Ish'bal Tsa'ku]]** (highland to upper south): 3–4 days via the great southern Ember Road through Ne'ok Ba'ate
- **Ish'ilankul to [[affiliation-kuxiixbal|K'ushi Ish'bal]]** (highland to southern frontier): 5–6 days to the outpost towns, which stand off the Ember Roads—way-stations thin here, runners are harder to recruit, and the altitude slows passage
- **Full network, Ish'ilankul to [[place-qptlulneok|Q'aptel'ul Ne'ok]]** (the last road shrine): 7–8 days—the Swift Word's practical limit; beyond Q'aptel'ul Ne'ok, the Ember Roads end and communication relies on the courage of individual messengers
- **K'ankul coastal network** (internal): 1–2 days between major city-states via the coastal Ember Road
- **End to end, K'ankul to K'ushi Ish'bal** (eastern lowlands to southern frontier): 6–8 days, routing through Ish'ilankul

Beyond Q'aptel'ul Ne'ok, the Swift Word falls silent. The last k'otsel cord to arrive from the civilized world is decoded there, and what lies further south depends on the bravery of individual runners who carry no priestly mandate. The P'alik Shilkunik does not extend into the northern territories either—the northern nations have no Ember Roads, and the great desert of Ch'akul Tsa'kul marks the network's northern boundary.

## Faith

The Kì'ìch'chik follow the Itsani faith, a unified religion centered on the Ten of the Celestial Round—ten gods whose domains encompass the full range of mortal experience. Unlike many other cultures on Thalorna where competing priesthoods serve individual deities, the Itsani maintain a single priestly hierarchy that serves the entire pantheon, calling upon individual gods as circumstances require. The theology of Celestial Recurrence—the belief that the world is built and broken without end, and that the ages before the present Sun Age are without number—permeates every aspect of Kì'ìch'chik life, from the calendar to architecture to the practice of blood sacrifice.

The holiest site in all of Kì'ìch'chik—and the supreme destination of pilgrimage—is [[place-tzomalchalix|the Sacred Foundation]] (Ts'omal Ch'alish), a precinct at the heart of Kul'taq'an in Ish'ilankul where [[lore-piqalkulqatdty|P'iqal Kul'qat]], goddess of creation, is believed to have first breathed the world into existence at the dawn of creation. The precinct is centered on an ancient volcanic vent from which warm, mineral-laden vapors still rise—regarded as the living breath of the creator god—and above it stands the [[place-tsultelchalish|Ts'ultel Ch'alish]] ("Sacred Mountain"), the tallest and most ancient pyramid in Kì'ìch'chik, its nine ascending tiers representing the nine layers of the heavens. Every Kì'ìch'chik person is expected to make pilgrimage to Ts'omal Ch'alish at least once in their lifetime, and the great festivals of the Celestial Recurrence—particularly the [K'ayik Kul'al]{.name data-type="lore/custom"} ("the Living Flame") marking the turning of the 68-year cycle—draw hundreds of thousands of pilgrims from every region, transforming Kul'taq'an into a city beyond cities. To have breathed the vapors of creation and stood in the shadow of the Ts'ultel Ch'alish is to have touched the divine; to die without making the journey is, in Kì'ìch'chik theology, to face the gods with an incomplete soul. The sacred pools of K'ankul, the sacred lake of [[place-ixkulchalix|Ishkul Ch'alish]], and the temple-fortresses of the south are all sites of deep spiritual significance, but none approach Ts'omal Ch'alish in sanctity.

## The Works Recited

The city-states keep their literature in the temples, on the stairs and in the households, and the works heard most often are tied to the calendar and the dead:

- [[lore-countofsuns|The Count of the Suns]] is the recitation the serpent-keepers give at the Binding of the Serpent, which reads the dead ages out as a builder's record of a collapse and ends on the count of the Sun Age, with the city answering: [Sleep in the cloud. We keep the count.]{.verse}
- [[lore-roadrecitation|The Road Recitation]] is the short form of the trials of Ch'al Ts'umaq that a road shrine keeper says over a traveler who dies on the road, free, with whoever has stopped at the shrine sitting as the family.
- [[lore-doornights|The Nights of the Doors]] are a K'ankul household's five tales for the five nights at the year's end, told to keep the one on watch awake while the hearth must not go out.
- [[lore-latefire|The Late Fire]] is the stair text of [[place-netsumul|Ne' Ts'umul]] for the Living Flame at which the sun did not come for the mirrors until the afternoon, with the river quarter's tale of the ember that was never put out.
- [[lore-housename|The House Name]] is the word-dance of Kul'taq'an at the opening of the war month, in which a war-leader and his captive speak by full name and title until the foot of the sun's stair.

## Trade

Kì'ìch'chik is rich in resources. The central regions produce cacao, jade, obsidian, cotton, tropical hardwoods, and exotic feathers. The upper southern regions contribute iron, copper, gold and silver, the steel of their forges, medicinal plants, and highland produce. Obsidian goes to the temples as ritual blades and mirrors and to the markets as a trade good. Trade flows along the common roads, down the rivers and by coastal canoe, connecting city-states in a complex web of commerce. The continent has three monies: [[lore-cacaojadecrncy|cacao and jade]] in the city-states, [[lore-shellbeadcrncy|shell-bead strands]] on the western coast of the north, and [[lore-nrthcopprcrncy|copper]], weighed, given and buried, everywhere else north of the desert. Little crosses the desert to the north: a few traders and pilgrims carry cacao, macaw feathers and copper bells to the Turquoise People, and bring back turquoise and furs. The trade is small, and in the north it is the trade of chiefs.

## The Talimari

The [[lore-flktalimari|Talimari]] keep the waters of Kì'ìch'chik as they keep those of Ankaris and Zerathia: small bands on its coasts and rivers, and lake bands on the great lakes of the north, which must take their yearlings down to the river mouths of the coast each spring.

## See Also

[[lore-flktalimari|Talimari Folk]]
: the people of the water, who keep the continent's coasts, rivers and northern lakes

[[doc-kiichchikadvguide|Kì'ìch'chik Adventurer's Guide]]
: the heartland and the waste for a newcomer: arriving, the count, the laws that kill, and ways in

[[lore-hstrykiich|The History of Kì'ìch'chik]]
: the continent's history, region by region, from the first sun of the Sun Age to the winter of 640

[[affiliation-itsanpnthn|Itsani Pantheon]]
: The unified faith of Kì'ìch'chik

[[affiliation-itsanihierarchy|The Itsani Hierarchy]]
: the one priesthood and the bodies that open, carry and forbid its workings

[[affiliation-chumishlan|The P'alik Shilkunik]]
: the Swift Word, the priesthood's relay on the Ember Roads

[[skill-kiichek|Kì'ì'chek Language]]
: the tongue, its lexicon and its naming conventions

[[affiliation-ixilankul|Ish'ilankul]]
: The greatest realm of the central heartland. It contains [[place-kultaqan|Kul'taq'an]], the city that houses the Ch'alish Tq'an and Ts'omal Ch'alish

[[place-xelemixbalrgn|Shelem Ish'bal]]
: The forsaken southern wastes

[[place-worldthlrn|The World of Thalorna]]
: world overview

[[doc-continents|Continents]]
: every continent and the lands it holds

[[doc-regions|Regions]], [[doc-setlements|Settlements]], [[doc-locations|Locations]]
: every region, settlement and location of the world, under the land it lies in
