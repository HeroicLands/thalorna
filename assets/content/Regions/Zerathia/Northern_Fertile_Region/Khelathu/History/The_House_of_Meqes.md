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
    - id: garnul
      when: ~475
      kind: charter
      depth: region
      sources: [lore-garauu, affiliation-garnul]
      summary: >-
        Meqes VII, the seventh Gar-Au of the house of Zu'Meku, charters the guild of Gar'Nul. The guild dates itself by the charter, as the guilds chartered by this house all do.
      standing: attested
      where: {locus: [place-aukhelathrgq]}
      who: [{ref: affiliation-zumeku, role: actor}, {ref: affiliation-garnul, role: founder}]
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
