---
shortcode: akhpriestthr
name: {full: The Priests' Thrones}
type: lore
subType: history
description: "2298 to 2500 ST (188 to 390 AF): two centuries of houses raised by the priesthood of Uqa'a, of children crowned and regents crowned after them, in which the Storm of the Hundred Banners reached the eastern road and a Vilérian army held the throne."
tags: [history, khelathu]
data:
  packFolder: regkhhist
  culture: khelathiclt
  events:
    - id: qeltleru
      when: 188
      stated: {calendar: khelathclndr, text: "2298 PT"}
      kind: accession
      depth: region
      sources: [lore-garauu, affiliation-uqaa, lore-judgfalseuq]
      summary: >-
        In the year of the judgment the priesthood of Uqa'a raises Qelt'Leru, the first house of two centuries of priest-raised thrones. The house gives three reigns, and the last is a child of five floods with Gul'Zetu standing beside him.
      standing: attested
      where: {locus: [place-greattempluqaa]}
      who: [{ref: affiliation-uqaa, role: actor}]
    - id: gulzetu
      when: 211
      stated: {calendar: khelathclndr, text: "2321 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu, affiliation-uqaa]
      summary: >-
        Gul'Zetu, who stood beside the child Waz'el'Qar III, is crowned Gez'el'Qar I, and his own house takes the crown. The pattern the list repeats through the age is set: a house, a child, a regent, a new house.
      standing: attested
      where: {locus: [place-yathtelgu]}
    - id: wazelqarii
      when: 203
      stated: {calendar: khelathclndr, text: "2313 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Waz'el'Qar II of Qelt'Leru is crowned in 2313 of the count. The king-list gives him eight regnal years and enters that he went to the West in his eighth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: wazelqariii
      when: 210
      stated: {calendar: khelathclndr, text: "2320 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Waz'el'Qar III, the last Gar-Au of Qelt'Leru, is crowned in 2320 of the count, a child of five floods with Gul'Zetu standing beside him. The king-list gives him two regnal years.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: gezelqarii
      when: 229
      stated: {calendar: khelathclndr, text: "2339 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Gez'el'Qar II of Gul'Zetu is crowned in 2339 of the count. The king-list gives him seven regnal years and enters that he went to the West in the night.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: kuzuqaii
      when: 235
      stated: {calendar: khelathclndr, text: "2345 PT"}
      kind: revolt
      depth: region
      sources: [lore-garauu, lore-eastroad]
      summary: >-
        In a coup, a frontier commander of Shethes'Ralu seizes the throne to meet the steppe host on the eastern road and is crowned Kuz'Uqa II in 2345 of the count. The king-list enters that his year was not completed and closes his house.
      standing: single-source
      follows:
        - event: lore-eastroad
          how: caused
          note: the commander seizes the throne to meet the host that has stopped the caravans
    - id: lettharu
      when: 235
      stated: {calendar: khelathclndr, text: "2345 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu, lore-eastroad, affiliation-uqaa]
      summary: >-
        The priesthood of Uqa'a raises the house of Let'Thariu, and its first Gar-Au, Legir'el'Retha I, is crowned in 2345 of the count. The king-list gives him twenty regnal years and enters that he went to the West in his twentieth year.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-uqaa, role: actor}]
      follows:
        - event: "lore-akhpriestthr#kuzuqaii"
          how: ended
          note: the commander's year is not completed, and the next house is raised the same year
    - id: legirelrethaii
      when: 254
      stated: {calendar: khelathclndr, text: "2364 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Legir'el'Retha II of Let'Thariu is crowned in 2364 of the count. The king-list gives him seven regnal years and enters that he went to the West in his seventh year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: legirelrethaiii
      when: 260
      stated: {calendar: khelathclndr, text: "2370 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Legir'el'Retha III, the last Gar-Au of Let'Thariu, is crowned in 2370 of the count, a child of four floods with Sa'Muku standing beside him. The king-list gives him two regnal years.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: samuku
      when: 261
      stated: {calendar: khelathclndr, text: "2371 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Sa'Muku, who stood beside the child Legir'el'Retha III, is crowned Amqel'el'Qar I in 2371 of the count, and his own house takes the crown. The king-list enters that the throne passed to the one who stood beside it, and gives him seventeen regnal years.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      follows:
        - event: "lore-akhpriestthr#legirelrethaiii"
          how: enabled
          note: the regent who stood beside the child is the next to be crowned
    - id: amqelelqarii
      when: 277
      stated: {calendar: khelathclndr, text: "2387 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Amqel'el'Qar II of Sa'Muku is crowned in 2387 of the count. The king-list gives him four regnal years and enters that he went to the West in the night.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: zuletetu
      when: 280
      stated: {calendar: khelathclndr, text: "2390 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        The house of Zu'Letetu takes the throne, and its first Gar-Au, the queen Zab'Uzner II, is crowned in 2390 of the count. The king-list gives her ten regnal years and enters that she went to the West in her tenth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: zabuzneriii
      when: 289
      stated: {calendar: khelathclndr, text: "2399 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu, lore-vylconquest]
      summary: >-
        Zab'Uzner III, the last Gar-Au of Zu'Letetu, is crowned in 2399 of the count. The king-list gives him nine regnal years and enters that he went to the West in his ninth year; he dies on the field at the delta apex, and the house is closed.
      standing: attested
      where: {locus: [place-yathtelgu]}
    - id: zabelqarii
      when: 308
      stated: {calendar: khelathclndr, text: "2418 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu, lore-foreignhs]
      summary: >-
        Zab'el'Qar II, the son of the Vilérian commander crowned Zab'el'Qar I, is crowned in 2418 of the count and reigns as a Khelathi. The king-list gives him eight regnal years and enters that he went to the West in the night, closing the house of Amralo'Methu.
      standing: attested
      where: {locus: [place-yathtelgu]}
    - id: anlaghzeketu
      when: 315
      stated: {calendar: khelathclndr, text: "2425 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu, lore-foreignhs, affiliation-uqaa]
      summary: >-
        The priesthood raises the house of Anlagh'Zeketu when the foreign house closes, and its first Gar-Au, Anlagh'Uqa I, is crowned in 2425 of the count. The king-list gives him twenty-four regnal years and enters that he went to the West in his twenty-fourth year.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-uqaa, role: actor}]
      follows:
        - event: lore-foreignhs
          how: answered
          note: the next house is raised in the year the Vilérian house is closed
    - id: anlaghuqaii
      when: 338
      stated: {calendar: khelathclndr, text: "2448 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Anlagh'Uqa II, the last Gar-Au of Anlagh'Zeketu, is crowned in 2448 of the count. The king-list gives him eight regnal years, enters that he went to the West in his eighth year, and closes the house.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: gezgathu
      when: 345
      stated: {calendar: khelathclndr, text: "2455 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        The house of Gez'Gathu takes the throne, and its one Gar-Au, Gul'el'Retha II, is crowned in 2455 of the count. The king-list enters that his year was not completed and closes the house.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: zugezaru
      when: 345
      stated: {calendar: khelathclndr, text: "2455 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        The house of Zu'Gezaru takes the throne in the same year, and its first Gar-Au, Gez'el'Psaqa I, is crowned in 2455 of the count. The king-list gives him twenty regnal years and enters that he went to the West in his twentieth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: gezelpsaqaii
      when: 364
      stated: {calendar: khelathclndr, text: "2474 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Gez'el'Psaqa II of Zu'Gezaru is crowned in 2474 of the count. The king-list gives him six regnal years and enters that he went to the West in the night.
      standing: single-source
      where: {locus: [place-yathtelgu]}
    - id: kuzelrethaii
      when: 386
      stated: {calendar: khelathclndr, text: "2496 PT"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Kuz'el'Retha II of Qelt'Gultau is crowned in 2496 of the count. The king-list gives him four regnal years and enters that he went to the West in his fourth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
---

The Priests' Thrones are the two centuries after the judgment, and the Keepers name them for who did the crowning. The throne has a Gar-Au on it throughout, and the list gives each reign in full, but the formulas change character. Houses close within a generation, children are crowned, and the regent who stood beside a child is the next to stand on the mound so often that the line recording it becomes the most worn in the list.

## What Happened

The priesthood of [[affiliation-uqaa|Uqa'a]] raises the first house in the year of the fall, in 2298 ST (188 AF). [Qelt'Leru]{.name data-type="affiliation/lineage"} gives three reigns, the last a child of five floods with [Gul'Zetu]{.name data-type="being/npc"} standing beside him, and Gul'Zetu's own house takes the crown in 2321 ST (211 AF). The pattern is set: a house, a child, a regent, a new house.

In 2345 ST (235 AF) the age takes its first shock from outside. A steppe host that has crossed the [[place-dunharargn|Dunhara Region]] ([[lore-hndrdbnnrs|The Storm of the Hundred Banners]]) comes onto the eastern road, the caravans stop, and a frontier commander of [Shethes'Ralu]{.name data-type="affiliation/lineage"} seizes the throne to meet it. The list enters his end as _his year was not completed_, and the priesthood raises [Let'Thariu]{.name data-type="affiliation/lineage"} in the same year ([[lore-eastroad|the Storm on the Eastern Road]]). The forts of [[place-khuqetmiglet|Khuqet-Miglet]] are walled in the decades that follow.

The second shock comes by sea. In 2407 ST (297 AF) a Vilérian army meets the chariot corps at the delta apex, the corps breaks, and the priesthood crowns the army's commander as [Zab'el'Qar I]{.name data-type="being/npc"} ([[lore-vylconquest|The Vilérian Conquest]]). His son reigns after him as a Khelathi and goes to the West in the night in 2425 ST (315 AF) ([[lore-foreignhs|the Closing of the Foreign House]]). The house of [Anlagh'Zeketu]{.name data-type="affiliation/lineage"} follows.

The age ends with the child of three floods. In 2499 ST (389 AF) the house of [Qelt'Gultau]{.name data-type="affiliation/lineage"} crowns [Kuz'el'Retha III]{.name data-type="being/npc"} with [[affiliation-zumeku|Zu'Meku]] standing beside him, and the list enters the child's death in the night.

## Rulers

- Qelt'Leru: [Waz'el'Qar I]{.name data-type="being/npc"}, crowned 2298 ST (188 AF), then [Waz'el'Qar II]{.name data-type="being/npc"} and the child [Waz'el'Qar III]{.name data-type="being/npc"}. Gul'Zetu stood beside the child and was crowned [Gez'el'Qar I]{.name data-type="being/npc"}.
- Shethes'Ralu and Let'Thariu: [Kuz'Uqa II]{.name data-type="being/npc"}, crowned 2345 ST (235 AF), whose year was not completed, and [Legir'el'Retha I]{.name data-type="being/npc"}, crowned the same year and reigning twenty.
- [Zu'Letetu]{.name data-type="affiliation/lineage"}: [Zab'Uzner II]{.name data-type="being/npc"} and [Zab'Uzner III]{.name data-type="being/npc"}, the second of whom died on the field at the delta apex.
- [Amralo'Methu]{.name data-type="affiliation/lineage"}, the Vilérian house: Zab'el'Qar I, crowned 2407 ST (297 AF), and [Zab'el'Qar II]{.name data-type="being/npc"}.
- Qelt'Gultau: [Kuz'el'Retha I]{.name data-type="being/npc"}, [Kuz'el'Retha II]{.name data-type="being/npc"} and III.

## Reigns

Every reign of the age has its crowning year in the count and its regnal years in the [[lore-garauu|king-list]], with the western year beside each. The year a Gar-Au dies is also Year 1 of the next, so the crowning years do not add up from the lengths.

| House                                              | Gar-Au                                            | Reign as the list gives it                                                              | Source                                                                         | Standing      |
| -------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------- |
| Qelt'Leru                                          | Waz'el'Qar I                                      | crowned 2298 ST (188 AF); sixteen regnal years                                          | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | Waz'el'Qar II                                     | crowned 2313 ST (203 AF); eight regnal years                                            | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | Waz'el'Qar III                                    | crowned 2320 ST (210 AF), a child of five floods; two regnal years                      | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| Gul'Zetu                                           | Gez'el'Qar I                                      | crowned 2321 ST (211 AF), the regent who stood beside the child; nineteen regnal years  | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Gez'el'Qar II]{.name data-type="being/npc"}      | crowned 2339 ST (229 AF); seven regnal years, ended in the night                        | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| Shethes'Ralu                                       | Kuz'Uqa II                                        | seized the throne; crowned 2345 ST (235 AF); his year was not completed                 | [[lore-garauu\|Gar-Auu]], [[lore-eastroad\|the Storm on the Eastern Road]]     | single-source |
| Let'Thariu                                         | Legir'el'Retha I                                  | crowned 2345 ST (235 AF); twenty regnal years                                           | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Legir'el'Retha II]{.name data-type="being/npc"}  | crowned 2364 ST (254 AF); seven regnal years                                            | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Legir'el'Retha III]{.name data-type="being/npc"} | crowned 2370 ST (260 AF), a child of four floods; two regnal years                      | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| [Sa'Muku]{.name data-type="affiliation/lineage"}   | [Amqel'el'Qar I]{.name data-type="being/npc"}     | crowned 2371 ST (261 AF), the regent who stood beside the child; seventeen regnal years | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Amqel'el'Qar II]{.name data-type="being/npc"}    | crowned 2387 ST (277 AF); four regnal years, ended in the night                         | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| Zu'Letetu                                          | Zab'Uzner II                                      | crowned 2390 ST (280 AF); ten regnal years                                              | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | Zab'Uzner III                                     | crowned 2399 ST (289 AF); nine regnal years, ended on the field at the delta apex       | [[lore-garauu\|Gar-Auu]], [[lore-vylconquest\|the Vilérian Conquest]]          | attested      |
| Amralo'Methu                                       | Zab'el'Qar I                                      | crowned 2407 ST (297 AF), the Vilérian commander; twelve regnal years                   | [[lore-garauu\|Gar-Auu]], [[lore-vylconquest\|the Vilérian Conquest]]          | attested      |
|                                                    | Zab'el'Qar II                                     | crowned 2418 ST (308 AF); eight regnal years, ended in the night                        | [[lore-garauu\|Gar-Auu]], [[lore-foreignhs\|the Closing of the Foreign House]] | attested      |
| Anlagh'Zeketu                                      | [Anlagh'Uqa I]{.name data-type="being/npc"}       | crowned 2425 ST (315 AF); twenty-four regnal years                                      | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Anlagh'Uqa II]{.name data-type="being/npc"}      | crowned 2448 ST (338 AF); eight regnal years                                            | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| [Gez'Gathu]{.name data-type="affiliation/lineage"} | [Gul'el'Retha II]{.name data-type="being/npc"}    | crowned 2455 ST (345 AF); his year was not completed                                    | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| [Zu'Gezaru]{.name data-type="affiliation/lineage"} | [Gez'el'Psaqa I]{.name data-type="being/npc"}     | crowned 2455 ST (345 AF); twenty regnal years                                           | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | [Gez'el'Psaqa II]{.name data-type="being/npc"}    | crowned 2474 ST (364 AF); six regnal years, ended in the night                          | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
| Qelt'Gultau                                        | Kuz'el'Retha I                                    | crowned 2479 ST (369 AF); eighteen regnal years                                         | [[lore-garauu\|Gar-Auu]], [[lore-childfloods\|the Child of Three Floods]]      | attested      |
|                                                    | Kuz'el'Retha II                                   | crowned 2496 ST (386 AF); four regnal years                                             | [[lore-garauu\|Gar-Auu]]                                                       | single-source |
|                                                    | Kuz'el'Retha III                                  | crowned 2499 ST (389 AF), a child of three floods; two regnal years, ended in the night | [[lore-garauu\|Gar-Auu]], [[lore-childfloods\|the Child of Three Floods]]      | attested      |

## Its End

The age closes in 2500 ST (390 AF) when [Meqes I]{.name data-type="being/npc"} of Zu'Meku, who stood beside the child, is crowned in the child's second year ([[lore-akhhsmeqes|the House of Meqes]]). The list enters _the throne passed to the one who stood beside it_.

The age leaves three things on the ground. [[place-chariotfld|The Chariot Field]] at [[place-khelaga|Khelaga]] is the third blood-field in Khelathi memory and the only thin one. The forts of Khuqet-Miglet hold the eastern wells. A short foreign Way at [[place-zugezer|Zu-Gezer]] holds two tombs and bare ground.

## See Also {#see-also}

[[lore-akhstruckhs|The Struck House]] · [[lore-akhhsmeqes|the House of Meqes]]
: the ages on either side

[[lore-garauu|Gar-Auu]]
: the king-list, with every house of the age

[[place-chariotfld|The Chariot Field]] · [[place-shortway|the Short Way of Amralo'Methu]]
: what the age left on the ground
