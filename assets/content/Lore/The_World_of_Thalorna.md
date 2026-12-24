---
shortcode: worldthlrn
name: {full: The World of Thalorna, en: [Thalorna], nord: {full: mannguard}}
type: place
subType: world
data:
  lore: []
  parents: []
  population: {actual: 360000000}
  world: {equatorialCircumferenceKm: 40000, surfaceGravityG: 1.0, axialTiltDegrees: 23.5}
  year: {days: 365, hoursPerDay: 24, minutesPerHour: 60, secondsPerMinute: 60}
  packFolder: setting

# cascade:
#   - target:
#       kind: section
#     build:
#       render: never
#       list: never

# terran_analog: Thalorna is patterned loosely after an alternate Earth; its continents and civilizations echo Terran geography and history.
---

The World of Thalorna has four days in its year that never move. The equinoxes and solstices fall on the same dates in every year that has ever been counted, and every people counts them from a different calendar, so one morning carries several names depending on whose priest or astronomer is speaking. Beyond that shared sky the world spreads from lush subtropical regions through vast deserts to icy wastes, and each continent keeps histories and societies shaped by millennia of human and otherworldly influence.

What the peoples share besides the sky is what they were left, and Thalorna's realms live on inheritances they never chose. The [[affiliation-vylarinmpr|Vilérian Empire]] holds the dragons' dead in sealed jars; the Republic released only a share of those souls at each yearly renewal and never released the rest; the [[lore-khelathiclt|Khelathi]] teach that the dead are judged on the obligations they left unsettled; [[affiliation-kalihara|Kalihara]] lives, in its own account, on works its teachers left behind, and the works are failing. In the year 640 the old accounts are coming due. [[doc-thlrnpllrs|What Makes Thalorna Different]] sets out nine things that make the world strange, each with a hook, and six Adventurer's Guides to start from.

For pantheon-to-region mapping, see [[lore-pnthnrgnlmp|Pantheon Regional Map]].

## The World and its Year

Thalorna is round, 40,000 kilometers at the equator, with a surface gravity of 1.0 g and an axial tilt of 23.5 degrees. The tilt is what gives the world seasons. Without it the sun would sit over the equator all year, and there would be no equinox or solstice to mark the year at all.

The solar year is 365 days, with no leap year and no drift, and it never has had either. A day is twenty-four hours, an hour sixty minutes, a minute sixty seconds, with no fractions anywhere in the count. Four days each year are fixed and never move: the vernal equinox, the summer solstice, the autumnal equinox, the winter solstice. Because the year never varies, the same four dates carry the same four events in every year that has been or ever will be counted.

Every people on Thalorna divides these 365 days differently. [[lore-commoncal|The Vilérian Calendar]], [[lore-khzrnclndr|the Tellumi Calendar]], [[lore-khelathclndr|the Khelathi Calendar]] and the calendar of the [[affiliation-tantsouempr|Empire of Tantsou]] (see [[lore-clndrstrlgy|Calendar and Astrology]]) each cut the same year into their own months, and none of them is wrong for doing it differently. The year is the world's; what a people does with it is theirs.

The present, and the date this corpus states as canon, is the year **640**. Everything at or before it belongs to the setting; everything after belongs to the table it is played at.

## Continents

```sql
SELECT address.slug AS _ref,
       name.full    AS "Continent",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND list_contains(tags, 'continent')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### The Elder Races

Before empires, before recorded history, Thalorna was home to two older peoples: the Senali, who arrived about 7500 BF, seventy-five centuries before [[lore-thefounding|the Founding]], and the Khazari, who followed about 5300 BF ([[lore-senaliarrv|The Coming of the Senali]], [[lore-khazararrv|The Coming of the Khazari]]).

#### Senali

The [[lore-flksenali|Senali]], whom humans also call the Elder Folk. A slight, grain-skinned people, each of them bound to a grove, a single web of root and fungus under an old forest, that bears them, holds them and lets them go only so far, with a form of magic that bears no resemblance to anything the [[affiliation-ordoarcanis|Thordimalon]] can systematize. They live for thousands of years while the grove lives, and sicken and die away from it. The Senali live in enclaves, each a people and its forest together, wherever a grove has grown or been carried: on [[place-ankrscntnnt|Ankaris]], [[place-xerathia|Zerathia]] and Kì'ìch'chik. So far as is known, there are none on [[place-isrncntnnt|Iseron]] or on [[place-klhrcntnnt|Kalihara]], the island that refused them settlement. Whether any stand on [[place-arnscntnnt|Aurionis]] nobody knows. No walking dead enters a grove. They keep to themselves and take almost no interest in human affairs. Sustained contact with human civilizations exists in only a handful of places. In [[place-elavendre|Élavendre]], the royal family has maintained a warm relationship with local Senalian communities for centuries. In the [[affiliation-tantsouempr|Empire of Tantsou]], a more formal (and possibly coerced) arrangement links the enclaves to the imperial court. On [[place-kiichchik|Kì'ìch'chik Continent]], the Senali keep three conclaves: [[place-hersellonku|Hersellonku]] in a northern forest, [[place-lirnasto|Lirnasto]] in a central jungle and [[place-ilkaivesto|Ilkaivesto]] in a southern swamp. The realm of [[affiliation-kankul|K'ankul]] holds to an understanding that its people stay away from Lirnasto.

#### Khazari

The [[lore-flkkhazar|Khazari]]. The Deep Folk. The Stone-Wrights. An eyeless people who know the world by smell and through stone, sleep two years in three, and inhabit mountain holds in the cliff faces and the caves behind them, worked with engineering skill no human can match. Like the Senali, they are vanishingly rare, deeply insular, and uninterested in human politics. Humans know their metalwork, stonework and engineering mostly from ancient ruins and priceless artifacts from before recorded human history.

#### The Old Compact

In the deepest past, the Senali and the Khazari lived and worked together under some form of shared accord, which fragmentary traditions call [[lore-oldcompact|the Old Compact]]. This cooperation produced wonders that neither race could have achieved alone. The fall of Khazartúrn in 2427 BF shattered the Compact, and the two elder races separated. The breach has been bitter since. On Eilwìth the two peoples kept one joint kingdom until 984 BF, and in Tantsou the Senali and the Khazari have a bond with each other and are close neighbors. Elsewhere they do not speak and do not trade. Neither will discuss the breach with humans. It has not been forgiven in thousands of years.

### The Dragons

The [[lore-flkdragon|Dragon Folk]] are a mortal people of vast souls, near whom magic comes apart. Their one real danger is the hour of their death, when a dragon's soul can be taken, so each of them prepares its dying place over centuries and keeps a household of [[lore-flkwyrmhand|Wyrmhands]], a winged folk whose eggs hatch only in a dragon's lair, to guard it. They are few, and every dragon known lives far from the west. They want back the dead the Vilérian Empire still holds in jars, and they disagree among themselves about how.

### The Talimari

The [[lore-flktalimari|Talimari]] are the people of the water: many-armed, boneless and voiceless, about seven feet long, speaking with color and pattern on the skin and hiding with the same skin against stone, weed and mud. They live in small bands of a few families that follow their fish, seals and shellfish through the seas, the rivers and the lakes along routes they hold against humans and against one another. Lake bands and ocean bands are one kind, because every Talimari is born in brackish water, where a river meets the sea, and the mother dies when her brood hatches. Human ports stand on exactly those river mouths. The Talimari cannot use fire, so every knife, hook and pot they own came from the land, and they pay for it in pearls, the deep catch and pilotage. Where they came from, no account says. The [[doc-talimariadvguide|Talimari Adventurer's Guide]] introduces them.

## Pantheons

```sql
SELECT address.slug AS _ref,
       name.full    AS "Pantheon",
       description  AS "Overview"
FROM notes
WHERE list_contains(tags, 'pantheon') AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY name.full COLLATE NOCASE
```

## Characters

Thalorna is populated by warriors, scholars, rulers, rogues, priests, bards, and everyone in between: the people whose choices shape the world's ongoing history. Browse [[doc-being|Beings]], the full catalog, or discover them in context on the regions, polities, and faiths where they live.

## Creatures

From the great river-beasts of [[place-aukhelathrgq|Au'Khelathu]] to the mountain-wights of [[place-eilwith|Eilwìth]] and the spirit-fauna of the [[place-cntrlrnfrsts|Central Rainforests]], Thalorna's creatures are as varied as its peoples. Browse the full [[doc-being|catalog of beings]].

## Companies

Adventuring bands, mercenary companies, and sworn fellowships whose members travel, fight, trade, and survive together.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Company",
       description  AS "Overview"
FROM notes
WHERE list_contains(tags, 'company') AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY name.full COLLATE NOCASE
```

## Organizations

Institutions, guilds, orders, and syndicates that shape Thalornan civilization from within and without.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Organization",
       description  AS "Overview"
FROM notes
WHERE list_contains(tags, 'organization') AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY name.full COLLATE NOCASE
```

## See Also

- [[doc-lnggsthlrn|Languages of Thalorna]]
- [[lore-pnthnrgnlmp|Pantheon Regional Map]]
- [[place-ankrscntnnt|Ankaris Continent]]
- [[place-arnscntnnt|Aurionis Continent]]
- [[place-isrncntnnt|Iseron Continent]]
- [[place-klhrcntnnt|Kalihara Continent]]
- [[lore-flktalimari|Talimari Folk]]
- [[place-xerathia|Zerathia]]
