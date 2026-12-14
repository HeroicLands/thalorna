---
shortcode: akhhsmeqes
name: {full: The House of Meqes}
type: lore
subType: history
description: "2500 to 2750 ST, 390 to 640 AF: the longest house of the Near Count, from the regent who stood beside a child of three floods to the twelfth year of Meqes XVI, with the Great Removal at Zu-Gezer, the guild charters and the war that freed Bethua."
tags: [history, khelathu]
data:
  packFolder: regkhhist
  culture: khelathiclt
  events:
    - id: garmelnu
      when: ~535
      kind: charter
      depth: region
      sources: [lore-garauu, affiliation-garmelnu, lore-bethuasep]
      summary: >-
        Meqes XI, the eleventh Gar-Au of the house, charters the guild of Gar'Melnu while her court is lending gold, engineers and loans to a foreign sea-power. The court that lends abroad is also putting its own guilds in order.
      standing: attested
      where: {locus: [place-aukhelathrgq]}
      who: [{ref: affiliation-zumeku, role: actor}, {ref: affiliation-garmelnu, role: founder}]
    - id: meqesxvi
      when: 629
      stated: {calendar: khelathclndr, text: "2739 HM"}
      kind: accession
      depth: region
      sources: [lore-garauu, being-garaumeqesxvi, affiliation-zumeku]
      summary: >-
        Meqes XVI, the daughter of Meqes XV, is crowned and begins the reign in which every contract and tax roll of the empire is dated. She reaches her twelfth year in 640 AF.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: taruzelaid
      when: 627
      until: 628
      kind: war
      depth: region
      sources: [lore-khelathhist, lore-taruzelwar]
      summary: >-
        The court of Meqes XV uses the instruments it lent Bethua a century before, and its covert aid carries Taruzel out of the Vilérian Empire.
      standing: attested
      where:
        locus: [place-aukhelathrgq]
        reach:
          - place: place-taruzelrgn
            how: the merchant princes' war is carried by aid they do not name
            knowledge: named
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesii
      when: 403
      stated: {calendar: khelathclndr, text: "2513 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes II, the second Gar-Au of Zu'Meku, is crowned in 2513 of the count. The king-list gives him thirteen regnal years and enters that he went to the West in his thirteenth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesiii
      when: 415
      stated: {calendar: khelathclndr, text: "2525 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes III is crowned in 2525 of the count. The king-list enters that his year was not completed and that he went to the West in the night.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesiv
      when: 415
      stated: {calendar: khelathclndr, text: "2525 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes IV is crowned in 2525 of the count, the year of Meqes III's crowning. The king-list gives him twenty-six regnal years and enters that he went to the West in his twenty-sixth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesv
      when: 440
      stated: {calendar: khelathclndr, text: "2550 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes V is crowned in 2550 of the count. The king-list gives him ten regnal years and enters that he went to the West in his tenth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesvii
      when: 475
      stated: {calendar: khelathclndr, text: "2585 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu, affiliation-garnul]
      summary: >-
        The queen Meqes VII is crowned in 2585 of the count, and the guild of Gar'Nul holds its charter from her. The king-list gives her fourteen regnal years and enters that she went to the West in her fourteenth year.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesviii
      when: 488
      stated: {calendar: khelathclndr, text: "2598 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes VIII is crowned in 2598 of the count, a child of four floods with her uncle standing beside her. The king-list gives her two regnal years.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesix
      when: 489
      stated: {calendar: khelathclndr, text: "2599 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        The uncle who stood beside the child Meqes VIII is crowned Meqes IX in 2599 of the count. The king-list enters that the throne passed to the one who stood beside it, and gives him nineteen regnal years.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
      follows:
        - event: "lore-akhhsmeqes#meqesviii"
          how: enabled
          note: the uncle who stood beside the child is the next to be crowned
    - id: meqesx
      when: 507
      stated: {calendar: khelathclndr, text: "2617 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes X is crowned in 2617 of the count. The king-list gives him fourteen regnal years and enters that he went to the West in his fourteenth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesxi
      when: 520
      stated: {calendar: khelathclndr, text: "2630 HM"}
      kind: accession
      depth: region
      sources: [lore-garauu, affiliation-garmelnu, lore-bethuasep]
      summary: >-
        The queen Meqes XI is crowned in 2630 of the count. The guild of Gar'Melnu holds its charter from her, and her court lends Bethua the gold, engineers and loans of its war of separation. The king-list gives her twenty-nine regnal years and enters that she went to the West in her twenty-ninth year.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesxii
      when: 548
      stated: {calendar: khelathclndr, text: "2658 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes XII is crowned in 2658 of the count. The king-list gives him thirteen regnal years and enters that he went to the West in his thirteenth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesxiii
      when: 560
      stated: {calendar: khelathclndr, text: "2670 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes XIII is crowned in 2670 of the count. The king-list gives him twenty-six regnal years and enters that he went to the West in his twenty-sixth year.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesxiv
      when: 585
      stated: {calendar: khelathclndr, text: "2695 HM"}
      kind: accession
      depth: local
      sources: [lore-garauu]
      summary: >-
        Meqes XIV is crowned in 2695 of the count, a child of two floods with his uncle standing beside him. The king-list enters that his year was not completed.
      standing: single-source
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
    - id: meqesxv
      when: 585
      stated: {calendar: khelathclndr, text: "2695 HM"}
      kind: accession
      depth: region
      sources: [lore-garauu, being-garaumeqesxvi, lore-khelathhist, lore-taruzelwar]
      summary: >-
        The uncle who stood beside the child Meqes XIV is crowned Meqes XV in the same year, 2695 of the count. The king-list enters that the throne passed to the one who stood beside it, and gives him forty-five regnal years; his court gives the covert aid that carries Taruzel out of the Vilérian Empire, and his daughter reigns after him as Meqes XVI.
      standing: attested
      where: {locus: [place-yathtelgu]}
      who: [{ref: affiliation-zumeku, role: actor}]
      follows:
        - event: "lore-akhhsmeqes#meqesxiv"
          how: enabled
          note: the uncle who stood beside the child is the next to be crowned
---

Every contract, tax roll and temple receipt in [[affiliation-empireakhlth|Au'Khelathu]] is headed with the same name: Year 12 of [[being-garaumeqesxvi|Gar-Au Meqes]]. The House of Meqes is the age the empire lives in, the longest house of [The Near Count]{.name data-type="lore/history"}, and no clerk now alive has written any other.

## What Happened

In 2500 ST (390 AF) the child [Kuz'el'Retha III]{.name data-type="being/npc"} went to the West in the night, and [Meqes I]{.name data-type="being/npc"} of [[affiliation-zumeku|Zu'Meku]], who had stood beside him as regent, was crowned in the child's second year ([[lore-childfloods|the Child of Three Floods]]). He kept his own name as his throne name, and every Gar-Au of his house has taken it since.

The house settled in. Under [Meqes VI]{.name data-type="being/npc"} the empire reached the height of this age, and the Gar-Au ordered the older houses carried out from the river-front of [[place-zugezer|Zu-Gezer]] and set the house's own Way at the head of the death-road ([[lore-greatremovl|the Great Removal]], about 2570 ST, 460 AF). The grievance of the removed houses' descendants has outlasted the endowments that paid for their new tombs.

The house chartered the guilds that now date themselves by it: [[affiliation-garnul|Gar'Nul]] under [Meqes VII]{.name data-type="being/npc"}, the seventh of the name, and [[affiliation-garmelnu|Gar'Melnu]] under [Meqes XI]{.name data-type="being/npc"}, the eleventh. Under Meqes XI the court also lent [[affiliation-mtrrchybth|Bethua]] gold, engineers and loans for its war of separation from the Helonik metropole ([[lore-bethuasep|the Separation of Bethua]], about 2645 ST, 535 AF). The court of Meqes XV used the same instruments a century later, in 627 and 628 AF, when covert aid carried [[affiliation-cnfdrtntrzlnstts|Taruzel]] out of the [[affiliation-vylarinmpr|Vilérian Empire]] ([[lore-empirdclne|the Decline Begins]]).

Three reigns of the house were short or children's. The year of [Meqes III]{.name data-type="being/npc"} was not completed; [Meqes VIII]{.name data-type="being/npc"} was a child of four floods with her uncle beside her; and [Meqes XIV]{.name data-type="being/npc"}, a child of two floods, did not complete his year before the uncle beside him took the mound as [Meqes XV]{.name data-type="being/npc"}. The house knows what a succession can cost.

## Rulers

- Meqes I (crowned 2500 ST, 390 AF), the founder.
- Meqes VI (2559 ST, 449 AF; twenty-seven years), who ordered the Great Removal.
- Meqes VII (2585 ST, 475 AF) and Meqes XI (2630 ST, 520 AF), under whom Gar'Nul and Gar'Melnu hold their charters.
- Meqes XVI (2739 ST, 629 AF), the daughter of Meqes XV, who reigns now and has reached her twelfth year.
- Her nephew [[being-anlaghur|Anlaghur]] stands near enough the succession that the court asks the question seriously.

The [[lore-garauu|king-list]] gives every reign of the house with its months.

## Reigns

The list gives all sixteen reigns of the house with the crowning year in the count and the regnal years entered, and the western year beside each. The year a Gar-Au dies is also Year 1 of the next.

| Gar-Au                                    | Reign as the list gives it                                                                              | Source                                                                    | Standing      |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------- |
| Meqes I                                   | crowned 2500 ST (390 AF), the regent who stood beside the child Kuz'el'Retha III; fourteen regnal years | [[lore-garauu\|Gar-Auu]], [[lore-childfloods\|the Child of Three Floods]] | attested      |
| [Meqes II]{.name data-type="being/npc"}   | crowned 2513 ST (403 AF); thirteen regnal years                                                         | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes III                                 | crowned 2525 ST (415 AF); his year was not completed, and it ended in the night                         | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| [Meqes IV]{.name data-type="being/npc"}   | crowned 2525 ST (415 AF); twenty-six regnal years                                                       | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| [Meqes V]{.name data-type="being/npc"}    | crowned 2550 ST (440 AF); ten regnal years                                                              | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes VI                                  | crowned 2559 ST (449 AF); twenty-seven regnal years                                                     | [[lore-garauu\|Gar-Auu]], [[lore-greatremovl\|the Great Removal]]         | attested      |
| Meqes VII                                 | crowned 2585 ST (475 AF); fourteen regnal years                                                         | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes VIII                                | crowned 2598 ST (488 AF), a child of four floods; two regnal years                                      | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| [Meqes IX]{.name data-type="being/npc"}   | crowned 2599 ST (489 AF), the uncle who stood beside the child; nineteen regnal years                   | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| [Meqes X]{.name data-type="being/npc"}    | crowned 2617 ST (507 AF); fourteen regnal years                                                         | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes XI                                  | crowned 2630 ST (520 AF); twenty-nine regnal years                                                      | [[lore-garauu\|Gar-Auu]], [[lore-bethuasep\|the Separation of Bethua]]    | attested      |
| [Meqes XII]{.name data-type="being/npc"}  | crowned 2658 ST (548 AF); thirteen regnal years                                                         | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| [Meqes XIII]{.name data-type="being/npc"} | crowned 2670 ST (560 AF); twenty-six regnal years                                                       | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes XIV                                 | crowned 2695 ST (585 AF), a child of two floods; his year was not completed                             | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes XV                                  | crowned 2695 ST (585 AF), the uncle who stood beside the child; forty-five regnal years                 | [[lore-garauu\|Gar-Auu]]                                                  | single-source |
| Meqes XVI                                 | crowned 2739 ST (629 AF); reigns, in her twelfth year in 2750 ST (640 AF)                               | [[lore-garauu\|Gar-Auu]], [[being-garaumeqesxvi\|Gar-Au Meqes XVI]]       | attested      |

## Its End

The age has not ended. Its present is the twelfth year of Meqes XVI (2750 ST, 640 AF), with a nephew near the succession and the peace of the eastern road growing thin.

## See Also {#see-also}

[[lore-akhpriestthr|The Priests' Thrones]]
: the age that ended with the child in the night

[[lore-childfloods|The Child of Three Floods]] · [[lore-greatremovl|the Great Removal]] · [[lore-bethuasep|the Separation of Bethua]]
: the age's three events

[[place-removedkings|The Galleries of the Removed Kings]]
: where the removed houses lie

[[lore-garauu|Gar-Auu]]
: the king-list
