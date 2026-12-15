---
shortcode: ankrscntnnt
name: {full: Ankaris Continent, demonym: Ankarian}
type: place
subType: region
description: The largest continent of Thalorna—home to Viléria, Taruzel, the Nordlands, the Kì'ìch'chik-facing west, and the far-eastern empires of Tantsou and Jenchai.
tags: [continent, ankaris]
data:
  lore: [humanflk, grukarfolk, flksenali, flkkhazar]
  parents: [worldthlrn]
  population: {actual: 290000000}
  packFolder: ankaris

# terran_analog: Eurasia (and North Africa's Mediterranean shore, via Midhalión)
---

Ankaris is the largest continent on [[place-worldthlrn|Thalorna]] and the setting of nearly all recorded human history. It stretches from the fjord-cut coasts and pine forests of the frozen north, through the temperate heartlands of [[place-aureldirgn|Aureldia]] and the [[place-heladrgn|Hellád]], across the great central deserts, and on to the jungles, mountains, and island empires of the far east. Ten major regions are woven together by the [[place-vylarianse|Vilérian Sea]] in the south, the overland trade arteries of the center, and the ancient legacy of the [[affiliation-vylarinmpr|Vilérian Empire]] whose declining reach once touched all of them.

## Geography

Ankaris spans every major climate zone. The far north is unaligned frozen wasteland, with very few inhabitants and no government that holds the country as a whole. The [[place-nrdlndsrgn|Nordlands Region]] occupies the fjord-cut northwestern coast below and beside those wilds. South of the Nordlands lie the western heartlands of Aureldia and [[place-vrystwald|Vristwald]]; east of them, [[place-velanthrgn|Velanthia]] runs toward the [[place-khzryndsrtrgn|Khazrin Desert]]. Along the southern side of this belt are the cities of the Hellád and the [[place-midhalnrgn|Midhalión coast]]. The Khazrin spreads across the broad eastern interior, with [[place-dunharargn|Dunhara]] to its south. The southwestern shore faces the Vilérian Sea, around whose waters the cosmopolitan Midhalión region has formed.

In the east the continent rises into a complex of mountain ranges, river basins, and coastal plains that host mainland [[place-tantsouregin|Tantsou]] and the southeastern [[place-vedyarargn|Vedyarian subcontinent]]. North of Tantsou's marches lies the steppe of [[place-blackwilds|the Black Wilds]], where the far-northern Grukar nests lie as well. The unaligned range of [[place-graznmntns|the Grazian Mountains]], the highest range in the world, separates Vedyara from Khazrin and the eastern realms. Across [[place-easternstrt|the Eastern Strait]] from Tantsou lies the [[affiliation-jenchaiempr|Jenchai Empire]], an island empire. The continent's western coast is broken by the great island of [[place-eilwith|Eilwìth]], containing [[place-aldorathrgn|Aldorath]] and [[place-dunavarre|Dúnavarre]], and the smaller port-island of [[place-calypsacity|Kalipsa]], both within the Aureldian cultural sphere.

No single mountain range, river, or sea divides Ankaris in half; its geography is a layered mosaic, and the cultural regions it contains follow that layering.

## Regions

```sql
SELECT address.slug AS _ref,
       name.full    AS "Region",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'region'
  AND list_contains(data.parents, 'thalorna-note-place-ankrscntnnt')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Peoples

Ankaris is overwhelmingly a human continent. The great mass of its population—hundreds of millions across its regions—is human, varied into dozens of distinct cultural and linguistic groups that do not recognize themselves as a single people.

Two non-human peoples hold substantial territory on land. The [[lore-grukarfolk|Grukar]] colonies hold nests in the far north beyond the Tantsou marches and, apart from them, the Grukarholm country between Vristwald and Velanthia, with scattered nests in the Vristwald forests and the highlands of neighboring regions. The goblin clans maintain their own territories in the deep Vristwald and in the marginal lands between the settled kingdoms, though they are rarely organized at a scale that registers on Ankarian political maps.

The Elder Races—the [[lore-flksenali|Senali]] who arrived about 7500 BF and the [[lore-flkkhazar|Khazari]] who followed about 5300 BF—are vanishingly rare on Ankaris as everywhere else. Fewer than one in ten thousand Ankarians has ever seen a Senali or Khazari; most doubt they exist at all. Where they do persist, they do so in remote enclaves: Senalian communities in the oldest forests of [[place-elavendre|Élavendre]] and in the imperial court of Tantsou, Khazari holds in the high faces of the eastern ranges.

The [[lore-flktalimari|Talimari]] are not rare at all, only hard to see. Their bands work every coast of Ankaris and its great rivers and lakes, and every one of them was born in a river mouth, where the continent's ports stand. Most Ankarians who live by the water have seen one, a shape in the reeds or a pilot at the wet steps, and most who live inland have heard them taken for a sailor's tale.

Religiously, Ankaris is divided rather than united. The [[affiliation-arldnpnthn|Aureldian Pantheon]] comprises the distinct faiths of the western heartlands and Midhalión. The [[affiliation-asguardian|Asguardian Pantheon]] holds the north. The [[affiliation-ashanpnthn|Ashaian Pantheon]] dominates the central and southern deserts. The [[affiliation-vrnkpnthn|Varnuka Pantheon]] anchors Vedyara. The [[affiliation-tengwouronglei|Celestial Order]] of Tantsou and Jenchai stands entirely apart from the western religious world. Older still, the tradition of [[affiliation-firstgods|the First Gods]] among the [[lore-aelendnppl|Áelendan People]] persists beneath the Aureldian surface in certain corners of the west.

## History

Ankaris's recorded history begins with the arrival of the Senali roughly seventy-five centuries before [[lore-thefounding|the Founding]] of the Vilérian Empire (the present-day calendar anchor), when humanity already existed as scattered hunter-gatherer bands. The Khazari followed some twenty-two centuries later, around 5300 BF ([[lore-senaliarrv|The Coming of the Senali]], [[lore-khazararrv|The Coming of the Khazari]]).

It is the settled opinion of human scholarship that both Elder Races observed a strict policy of non-interference with human development. Of the Senali this appears to be true. Of the Khazari it is not, and the reason human scholarship believes otherwise is that no human has ever read a Khazari archive.

**The Deep Folk could not feed themselves.** A hold grows nothing and will not be supplied by strangers, and the humans the Khazari found were hunter-gatherers who could provision nobody. So within a few centuries of their arrival, in the upland country around their first holds, the Khazari **taught the peoples nearest them to farm**: water-works, drainage, terracing, seed-storage and the granary ([[lore-firstfarmr|the Making of the First Farmers]]). They were building a larder, and the evidence suggests they took no further interest whatever in what those people became.

The knowledge did not stay in the hills. It ran downhill and outward over centuries into the great river valleys, and the earliest human civilizations—the [[affiliation-empireakhlth|Empire of Au'Khelathu]] on its river by about 2110 BF, [[affiliation-tantsouempr|Tantsou]] keeping a record three millennia deep—were raised on a foundation nobody remembers being handed. No human record reaches within two thousand years of the event. The Khazari records presumably state it plainly, in the tone in which they state everything, and no human has ever read one.

The oldest of those ties still kept is [[lore-vardain|the Vardain]] of Eilwìth, who still farm for a hold and still cannot say why they were taught to.

Recorded human history in the west begins with [[lore-pelwarmigr|the Pelwar migrations]], the founding of the early city-states of what would become Midhalión, and eventually—around 650 BF—the establishment of the [Vilérian Republic]{.name data-type="affiliation/polity"} on the Vilérian Sea. The Republic became an Empire in the year that the Vilérian reckoning still calls Year 1, and for several centuries Viléria projected power across Midhalión and the western continent. The current year is 640 AF, and the Empire has been in decline for generations; [[affiliation-cnfdrtntrzlnstts|Taruzel]] has won its independence, the [[affiliation-kngdmprvnz|Kingdom of Provénzia]] and the [[affiliation-kingdmtrvn|Kingdom of Tarvénia]] are long-independent successor states, and the Empire's remaining territories are beset by crises its institutions can no longer resolve.

The eastern empires—Tantsou and Vedyara—kept their own reckonings and their own histories, largely unaffected by Vilérian ascendancy and equally untouched by its decline. The northern kingdoms trace their own lines of kings back into the mists of the Pelwar migrations and have their own accounts of the Founding and of the centuries since.

## Trade and External Relations

Ankaris is the commercial heart of Thalorna. Its three great trade systems—the maritime routes of the Vilérian Sea, the overland caravans of the Khazrin and Dunhara, and [[lore-celestialroad|the Celestial Road]] network of the eastern empires—reach every inhabited continent except [[place-arnscntnnt|Aurionis]], which few ships have reached; [[place-isrncntnnt|Iseron]] has no settled people to trade with.

Across the Vilérian Sea, Ankaris is connected to [[place-xerathia|Zerathia]]: the Midhalión region is shared between the two, and the Zerathian empires are in continuous diplomatic and commercial contact with the northern shore. To the west, Ankaris's western ports have irregular contact with [[place-klhrcntnnt|Kalihara]], an island some four hundred and fifty to seven hundred miles out and about a week's sail in fair weather, through its tightly regulated coastal trading settlements. Further west still, [[place-kiichchik|Kì'ìch'chik]] is known to Ankarian scholars largely through secondhand account; direct contact is rare and commercially negligible. The southern continents of Aurionis and Iseron are more legend than destination for all but a handful of Ankarian expeditions.

## Settlements and Sites

```sql
SELECT address.slug AS _ref,
       name.full    AS "Settlement",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'settlement'
  AND list_contains(data.parents, 'thalorna-note-place-ankrscntnnt')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

```sql
SELECT address.slug AS _ref,
       name.full    AS "Site",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType = 'site'
  AND list_contains(data.parents, 'thalorna-note-place-ankrscntnnt')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## See Also

[[lore-flktalimari|Talimari Folk]]
: the people of the water, on every coast

[[place-worldthlrn|The World of Thalorna]]
: World overview

[[place-aureldirgn|Aureldia Region]]
: Western heartland

[[place-midhalnrgn|Midhalión Region]]
: Vilérian Sea basin (shared with Zerathia)

[[place-heladrgn|Hellád Region]]
: Intellectual and trade crossroads

[[place-nrdlndsrgn|Nordlands Region]]
: The frozen north

[[place-grkrhlmrgn|Grukarholm Region]]
: Grukar country between Vristwald and Velanthia

[[place-khzryndsrtrgn|Khazrin Desert Region]]
: Central desert

[[place-dunharargn|Dunhara Region]]
: Southern desert

[[place-vedyarargn|Vedyara Region]]
: Southeastern subcontinent

[[place-tantsouregin|Empire of Tantsou Region]]
: Eastern empire

[[place-jenchairgn|Jenchai Region]]
: Eastern island empire

[[place-blackwilds|The Black Wilds]]
: Steppe north of Tantsou

[[affiliation-vylarinmpr|Vilérian Empire]]
: The declining western empire

[[place-vylarianse|Vilérian Sea]]
: The southern inland sea

[[affiliation-ordoarcanis|Thordimalon]]
: Dominant western arcane institution

[[lore-pnthnrgnlmp|Pantheon Regional Map]]
: Where each pantheon holds sway

[[place-surtasamdra|The Eastern Sea]]

[[place-meghrsmdra|The Southern Sea]]

[[place-sandvsmdr|The Western Sea]]

[[doc-continents|Continents]]
: every continent and the lands it holds

[[doc-regions|Regions]], [[doc-setlements|Settlements]], [[doc-locations|Locations]]
: every region, settlement and location of the world, under the land it lies in
