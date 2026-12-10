---
shortcode: helladcal
name: {full: The Hellád Calendar, en: [The Seven Ages]}
type: lore
subType: calendar
description: "The older count of the Hellád cities, kept beside the Vilérian Calendar by the old families, the Games, the temples and the farming country: twelve months named for the work and the festivals of the year, and seven ages, from the Landings to the Free Cities, each numbering its own years."
tags: [reference, calendar, history, hellad]
data:
  culture: byzarianclt
  epoch: "-800.1"
  months:
    - {name: Anthir, abbreviation: Anth, days: 30}
    - {name: Sporin, abbreviation: Spor, days: 31}
    - {name: Thálimin, abbreviation: Thal, days: 30}
    - {name: Thérisin, abbreviation: Ther, days: 31}
    - {name: Álohin, abbreviation: Aloh, days: 30}
    - {name: Theldin, abbreviation: Thel, days: 31}
    - {name: Trughir, abbreviation: Trug, days: 30}
    - {name: Elaisin, abbreviation: Elai, days: 30}
    - {name: Nikhtin, abbreviation: Nykh, days: 31}
    - {name: Khemion, abbreviation: Khem, days: 30}
    - {name: Ánevin, abbreviation: Anev, days: 31}
    - {name: Filin, abbreviation: Fil, days: 30}
  seasons:
    - {name: Ánthira, abbreviation: Ant, start: 1}
    - {name: Thérimos, abbreviation: Thm, start: 92}
    - {name: Trúghira, abbreviation: Tru, start: 183}
    - {name: Khemon, abbreviation: Khm, start: 274}
  eras:
    - {shortcode: landingsage, name: The Landings, abbreviation: HL, marker: YHL, start: null}
    - {shortcode: daughterage, name: The Daughter-Cities, abbreviation: HD, marker: YHD, start: 1}
    - shortcode: federationage
      name: The Federation and the Fire
      abbreviation: HF
      marker: YHF
      start: 401
    - shortcode: provinceage
      name: The Province and the Compact
      abbreviation: HP
      marker: YHP
      start: 489
    - {shortcode: peaceage, name: The Imperial Peace, abbreviation: HI, marker: YHI, start: 1009}
    - {shortcode: driftage, name: The Drift, abbreviation: HR, marker: YHR, start: 1312}
    - {shortcode: freecitiesage, name: The Free Cities, abbreviation: HC, marker: YHC, start: 1420}
  formats: {std: "D MMMM [yearInEra] GGG"}
  packFolder: hellad
---

An old Helionite family of [[place-thyrenae2|Thirenae]] dates its deed of sale twice: once in the year of [[lore-commoncal|the Vilérian Calendar]], which the clerk of the province requires, and once in the year of its own age, which the family's steward writes in the margin because his grandfather did. The first is the official count. The second is **the Hellád Calendar**, the reckoning of the Hellád cities from the days of [[lore-daughtercts|the Daughter-Cities]] onward, and it survives unofficially among the people who have no reason to let it go: the old families, who date their records in it; the keepers of the Games, whose truce-rolls run in it; the temples, whose High Judges and priests reckon their lines in it; and the farming country, where the months are the work of the year.

The Hellád Calendar divides its years into **seven ages**. A date names the year of its age, the way a Vedyaran date does, and each age numbers its own years from 1. The first year of the Daughter-Cities is the first year of the count, 800 BF in the Vilérian Calendar, and [[lore-heladlandngs|the Landings]] are the years before it, outside the reckoning. The boundaries before [The Federation and the Fire]{.name data-type="lore/calendar"} are reckoned from the traditions of the cities, and the dates carry an "about".

## The Year

The year has twelve months and four seasons, and the year is the Vilérian year in length: it opens on the same morning, at the spring equinox, so a Hellád month and a Vilérian month begin on the same day. The months are named for the work and the festivals they carry.

| Month    | Days | What it is                                                |
| -------- | ---- | --------------------------------------------------------- |
| Anthir   | 30   | the blooming, when the orchards flower                    |
| Sporin   | 31   | the sowing                                                |
| Thálimin | 30   | the month the sea lanes open to the sailing fleets        |
| Thérisin | 31   | the reaping of the grain                                  |
| Álohin   | 30   | the threshing                                             |
| Theldin  | 31   | the festival month, in which the Games are held           |
| Trughir  | 30   | the vintage                                               |
| Elaisin  | 30   | the olive pressing                                        |
| Nikhtin  | 31   | the lengthening nights                                    |
| Khemion  | 30   | the storm season, when the sea lanes close                |
| Ánevin   | 31   | the winds                                                 |
| Filin    | 30   | the guarding of the stores through the last of the winter |

The seasons are [Ánthira]{.name data-type="lore/calendar"}, the blossoming; [Thérimos]{.name data-type="lore/calendar"}, the sailing summer; [Trúghira]{.name data-type="lore/calendar"}, the gathering; and [Khemon]{.name data-type="lore/calendar"}, the storm winter. They open on the first days of the Vilérian spring, summer, fall and winter. The count keeps no named weekdays: a market keeps its own days.

## Converting to the Vilérian Calendar

An age begins on a Vilérian year, and a year of the age is counted from there. To convert, take the Vilérian year in which the age begins and count on.

- A year of the Daughter-Cities, _m_, is the year 801 - _m_ BF, so year 1 is 800 BF and year 400 is 401 BF.
- A year of the Federation and the Fire is the year 401 - _m_ BF.
- A year of [The Province and the Compact]{.name data-type="lore/calendar"} is the year 313 - _m_ BF up to year 312, which is 1 BF; year 313 is 1 AF, and from there the year is _m_ - 312 AF.
- A year of [The Imperial Peace]{.name data-type="lore/calendar"} is the year 128 + _m_ AF, of [The Drift]{.name data-type="lore/calendar"} 431 + _m_ AF, and of [The Free Cities]{.name data-type="lore/calendar"} 539 + _m_ AF.

So 1 [Lizelandi]{.name data-type="lore/calendar"} 491 in the Vilérian Calendar is 1 [Anthir]{.name data-type="lore/calendar"} 60 HR, the first morning of the sixtieth year of the Drift, and the present year, 640 AF, is the hundred and first of the Free Cities.

## The Seven Ages

| Age                          | Written | Its years (Vilérian Calendar) | What marks it                                                                                |
| ---------------------------- | ------- | ----------------------------- | -------------------------------------------------------------------------------------------- |
| The Landings                 | HL      | about 1300 BF to about 801 BF | ships from the north-west, the first sanctuaries, and the first Games                        |
| The Daughter-Cities          | HD      | about 800 BF to about 401 BF  | the cities send colonists over the sea and up onto the eastern plateau                       |
| The Federation and the Fire  | HF      | about 400 BF to 313 BF        | the Epistémion federates the schools, and the Republic's war breaks them                     |
| The Province and the Compact | HP      | 312 BF to about 128 AF        | Helionis keeps its councils under the Republic, and the five eastern cities bind themselves  |
| The Imperial Peace           | HI      | 129 to 431                    | Bizaria annexed, the Celestial Road at its busiest, and Helionis the empire's cultural heart |
| The Drift                    | HR      | 432 to 539                    | the legions leave, the cities defend themselves, and the Compact is sworn again              |
| The Free Cities              | HC      | 540 to the present, 640       | a province on paper, a neutral League, and forts the empire no longer pays                   |

### The Landings, about 1300 BF to about 801 BF

A seafaring people who speak [Proto-Helonik]{.name data-type="skill/language"} come down the coast and take the peninsulas and islands, burying their dead beside tombs already old ([[lore-heladlandngs|The Landings]]). The cities that grow in the valleys meet at one sanctuary for contests under a herald's truce ([[lore-firstgames|The First Games]]). The age ends when the valleys are full and the younger sons begin to cross the sea.

### The Daughter-Cities, about 800 BF to about 401 BF

Cities short of land send out colonists: [[affiliation-pelagora|Pelagora]] plants a colony in the [[place-bethuargn|Bethua Region]] on the southern shore, and settlers found the harbors of the eastern straits and climb to the plateau ([[lore-daughtercts|The Daughter-Cities]]). Thirenae's schools grow, and mages study in them as one branch of philosophy. The age ends when the leading schools federate as the [[affiliation-panepistmm|Epistémion]].

### The Federation and the Fire, about 400 BF to 313 BF

Some sixty-five years of the Epistémion (the Academy of Knowledge) are followed by the [Vilérian Republic]{.name data-type="affiliation/polity"}'s war on [[place-helionis|Helionis]] ([[lore-helionscnq|The Conquest of Helionis]]). A Korinthean mage-warlord's working turns on his own levy ([[lore-heladturnedwrk|The Turned Working]]), Pelagora makes a separate peace ([[lore-heladpelagtrty|The Pelagoran Treaty]]), and Thirenae falls ([[lore-heladthyrsiege|The Siege of Thirenae]]). It ends when the commissioners of [[affiliation-seldan|Seldan]], the Senate, walk into the colleges.

### The Province and the Compact, 312 BF to about 128 AF

Helionis is a province whose cities keep their councils and teach their conquerors; the [[affiliation-slvrvlacdmy|Academy of the Silver Veil]] is founded to win by influence what was lost by arms ([[lore-heladsilverveil|The Founding of the Silver Veil]]). In the east the five cities break a steppe host at the springs ([[lore-heladwells|The Battle of the Wells]]) and bind themselves ([[lore-heladcompact|The Compact of the Five]]). It ends when the legions come over the mountains into [[place-byzariargn|Bizaria]] ([[lore-heladeastwar|The Eastern War]]).

### The Imperial Peace, 129 to 431

Bizaria is annexed after a two-year siege of [[place-argyrteikhos2|Argirteikhos]], the Silver Citadel ([[lore-heladcitadel|The Siege of the Silver Citadel]]), and a [[affiliation-blackflame|Black Flame cohort]] is settled on the high passes ([[lore-heladvezhnur|The Vezhnur Settlement]]). [[lore-celestialroad|The Celestial Road]] fills the ports with every tongue, and the city weigher of [[place-khryshteikhos2|Krusteikhos]] proves the tax-farmers' standard false ([[lore-heladweighing|The Weighing at Krusteikhos]]). It ends when three winters run together in the north and the legions march away from the east.

### The Drift, 432 to 539

The cities defend themselves. Helionis fights its first war among its own cities in eight and a half centuries ([[lore-heladharbors|The War of the Harbors]]) and invents the rules that keep the next one small ([[lore-heladtruce|The Truce of the Games]]). The five re-swear the Compact ([[lore-heladreswear|The Re-swearing of the Compact]]) and ban private revenge ([[lore-heladordinance|The Ordinance of Arbiters]]). It ends when [[lore-crownssettle|the Settlement of the Crowns]] writes down what the cities have already taken.

### The Free Cities, 540 to the present

The present: Helionis a province on paper with its own magistrates, the [[affiliation-byzarianlg|League]] neutral and indispensable, unpaid forts in the interior, and the arrangement between the philosophers and the [[affiliation-ordoarcanis|Arcane Order]] that still holds ([[lore-heladconcordat|The Concordat of Theory]]).

## See Also {#see-also}

[[lore-commoncal|The Vilérian Calendar]]
: the official count the ages are converted to

[[lore-vylariages|The Vilérian Ages]]
: the ages of the Empire that rules Hellád in the middle years

[[place-heladrgn|Hellád Region]]
: the country whose history the ages divide

[[lore-helioniteclt|Helionite]], [[lore-byzarianclt|Bizarian]]
: the two cultures that keep them
