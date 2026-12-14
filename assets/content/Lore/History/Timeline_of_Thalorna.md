---
shortcode: timeline
name: {full: Timeline of Thalorna, en: [The Master Timeline, Timeline of the World]}
type: lore
subType: history
description: "Every dated event the history notes of Thalorna hold, in the order its years run: Antiquity to 1 BF, the Modern years from 1 AF to about 590 AF, and the Recent years from about 590 AF to the present, 640 AF, with the reckonings of the world set against the Vilérian count."
tags: [history]
data: {packFolder: settinglore}
---

The **Timeline of Thalorna** sets the dated events of the world's history notes in one order, from the oldest year any record gives to the present. Each table is read from the events the notes record, so a row always states the event as its own account does: what happened, linked to the account that tells it in full, the year in the Vilérian count, and the places it happened. A year marked with a tilde is approximate, and an event that runs over several years is listed at the year it opens, with the year it closes beside it. Events of world and of regional reach both appear. Events the notes leave undated, such as the first Ankarian trade at Kalihara's ports, have no row.

## Reckoning the Years {#reckoning}

The years are years of [[lore-commoncal|the Vilérian Calendar]], the count the western kingdoms keep and the one every other reckoning in the world is set against. The year of [[lore-thefounding|the Founding]] is 1 AF (After the Founding), a year before it is counted backward as BF (Before the Founding), and there is no year zero: 1 BF is followed by 1 AF. The present is 640 AF.

Every people with an archive keeps its own count. The table gives each reckoning's tie to the Vilérian years where its note states one.

| Reckoning                                    | Kept by                                               | Against the Vilérian years                                                                                                                                                                                                                      |
| -------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[lore-clndrstrlgy\|the Celestial Calendar]] | the Tanchei of Tantsou                                | Counts from [[lore-greatcnvrg\|the Great Convergence]] in 6239 BF. A year BF is the Celestial year 6,240 less its number, and a year AF is the Celestial year 6,239 more. 640 AF is the 6,879th year, the twenty-first of the 255th Generation. |
| [[lore-khelathclndr\|the Qet Telgu]]         | Au'Khelathu                                           | Counts from [[lore-qettelgu\|the Qet Telgu]], 2110 BF. A year AF is the count less 2,110, and a year BF is 2,111 less the count. The present is 2750 ST.                                                                                        |
| [[lore-helladcal\|the Hellád Calendar]]      | the old families, the Games and the temples of Hellád | Its first year, the first of the Daughter-Cities, is 800 BF, and each of its seven ages numbers its own years. The Free Cities open in 540 AF, and 640 AF is their hundred and first year.                                                      |
| [[lore-itsaniclndr\|the Itsani Calendar]]    | the Itsani priesthood of Kì'ìch'chik                  | Numbers the years of the Fifth Age, each opening at the winter solstice. Year 1 opened at the winter solstice of 3519 BF, and the year that opened at the winter solstice of 639 AF is 4158 FA.                                                 |
| [[lore-khzrnclndr\|the Tellumi Calendar]]    | the Shekhulukhem of Tellumel                          | The Tellumi count 1500 BF as their first year ([[lore-basinbldrs\|The Basin Builders]]).                                                                                                                                                        |
| [[lore-mdstncnt\|the Madustan Count]]        | Vedyara                                               | Opens at [[lore-stndrdmdstn\|the Standardization at Madustan]], 480 BF, as 1 AK, and each age numbers its own years. 1 AF is 242 AC, and 640 AF is 196 AP, the Age of Patrons having opened in 445 AF.                                          |
| [[lore-swdsclndr\|the Sovidur Reckoning]]    | the steppe tribes of the Khazrin                      | Each great union opens a new count. The Silent Market opens in 468 AF, and 640 AF is 173 SM.                                                                                                                                                    |
| [[lore-domseycount\|the Domsei Count]]       | the Nordlands                                         | Its first year is the first sitting of the five kings on Domsei, 207 AF.                                                                                                                                                                        |
| [[lore-wintertally\|the Tally of Winters]]   | the Varokh of Vristwald                               | Counts winters from remembered events, in seven ages, each a fixed offset from the Vilérian years: 1 TW is 1250 BF, and 640 AF is 13 PH.                                                                                                        |
| [[lore-walksreckon\|the Reckoning by Walks]] | Kalihara                                              | Counts Walks of ten years from the year island tradition gives for the teachers' departure, and stands at some eight hundred Walks. Its epoch puts the first Walk in 7300 BF; The Departure of the Teachers dates the departure 7248 BF.        |

## Antiquity, to 1 BF {#antiquity}

Antiquity runs from the coming of the teachers to the last year before the Founding. The deepest years are known only through the Elder peoples' records and the traditions of the island and the temples, and each note says whose account a year rests on.

```sql
SELECT e.note                                          AS _ref,
       e.summary                                       AS "What happened",
       concat_ws('–', e.whenIn['thalorna-note-lore-commoncal'],
                      e.untilIn['thalorna-note-lore-commoncal']) AS "When",
       string_agg(p.name.full, ', '
                  ORDER BY list_position(e."where".locus, p.address.canonical)) AS "Where"
FROM events e
LEFT JOIN notes p ON list_contains(e."where".locus, p.address.canonical)
WHERE e.whenYear <= 0
  AND e.depth IS DISTINCT FROM 'local'
GROUP BY e.note, e.address, e.summary, e.whenIn['thalorna-note-lore-commoncal'],
         e.untilIn['thalorna-note-lore-commoncal'], e.whenSort, e.whenOrder
ORDER BY e.whenSort, e.whenOrder, e.address
```

## The Modern Years, 1 AF to about 590 AF {#modern}

The Modern years run from the Founding of the Vilérian Empire to the edge of living memory, about fifty years before the present.

```sql
SELECT e.note                                          AS _ref,
       e.summary                                       AS "What happened",
       concat_ws('–', e.whenIn['thalorna-note-lore-commoncal'],
                      e.untilIn['thalorna-note-lore-commoncal']) AS "When",
       string_agg(p.name.full, ', '
                  ORDER BY list_position(e."where".locus, p.address.canonical)) AS "Where"
FROM events e
LEFT JOIN notes p ON list_contains(e."where".locus, p.address.canonical)
WHERE e.whenYear BETWEEN 1 AND 589
  AND e.depth IS DISTINCT FROM 'local'
GROUP BY e.note, e.address, e.summary, e.whenIn['thalorna-note-lore-commoncal'],
         e.untilIn['thalorna-note-lore-commoncal'], e.whenSort, e.whenOrder
ORDER BY e.whenSort, e.whenOrder, e.address
```

## The Recent Years, about 590 AF to 640 AF {#recent}

The Recent years are the fifty years before the present, the span the living remember.

```sql
SELECT e.note                                          AS _ref,
       e.summary                                       AS "What happened",
       concat_ws('–', e.whenIn['thalorna-note-lore-commoncal'],
                      e.untilIn['thalorna-note-lore-commoncal']) AS "When",
       string_agg(p.name.full, ', '
                  ORDER BY list_position(e."where".locus, p.address.canonical)) AS "Where"
FROM events e
LEFT JOIN notes p ON list_contains(e."where".locus, p.address.canonical)
WHERE e.whenYear BETWEEN 590 AND 640
  AND e.depth IS DISTINCT FROM 'local'
GROUP BY e.note, e.address, e.summary, e.whenIn['thalorna-note-lore-commoncal'],
         e.untilIn['thalorna-note-lore-commoncal'], e.whenSort, e.whenOrder
ORDER BY e.whenSort, e.whenOrder, e.address
```

## See Also {#see-also}

[[lore-commoncal|The Vilérian Calendar]]
: the count every year on this page is written in

[[lore-vylariages|The Vilérian Ages]]
: how Viléria's historians divide the same years into ages

[[lore-hstrytantsou|The History of Tantsou]]
: the longest dated record of any human realm

[[lore-khelathhist|The History of Au'Khelathu]]
: the Khelathi king-list and its ages, told in order
