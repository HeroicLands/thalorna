---
shortcode: lasttendings
name: {full: The Quickening of the Last Tendings, en: [The Whitening on the Crest]}
type: lore
subType: history
description: "From about 645 AF the custodians of Kalihara speak the Rite of Last Tending more often than in the three centuries before; three wind-stones of the Ring go white, the custodians of dark works at Kuomethei take a Keeper, and the spring-stone of Narivothei dies."
tags: [history, kalihara]
data:
  culture: kaliharanclt
  packFolder: kalihara
  events:
    - id: quickening
      when: ~645
      kind: loss
      depth: region
      sources: [affiliation-tharivaan, lore-sarisul, affiliation-kalihara]
      summary: >-
        The Rite of Last Tending begins to be spoken more often across Kalihara, nearly always over a lineage village's tending-stone gone bone-white and hard. In the three generations that follow it is spoken more often than in the three centuries before them together, and the silkan who carry the count of the white works keep it within their rank.
      standing: single-source
      where: {locus: [place-kaliharargn]}
      who: [{ref: affiliation-tharivaan, role: witness}]
      accounts:
        - by: affiliation-tharivaan
          says: >-
            Works end of themselves, and a work going wrong gives no sign of how long it has. The count is kept and the Rite is spoken as the procedure prescribes.
          agrees: full
          withholds: the count itself
      unresolved: [why the Rites quicken in these generations and not before]
    - id: firstwind
      when: ~658
      kind: loss
      depth: region
      sources: [place-windstones, place-klhrring, affiliation-tharivaan]
      summary: >-
        A wind-stone on the open crest of the Ring goes white entire and at once, the first of the twelve to die, and shows as a pale mark on the skyline a day's walk off. The custodians formed at Mirthaan speak the Rite over it.
      standing: attested
      where: {locus: [place-windstones]}
      who: [{ref: affiliation-tharivaan, role: witness}]
      accounts: []
      unresolved:
        - whether the stone worked badly before it went white, since no one it answered has spoken of it
    - id: secondwind
      when: ~677
      kind: loss
      depth: region
      sources: [place-windstones, place-klhrring]
      summary: >-
        A second wind-stone on the open crest goes white. The storms that broke on it now cross that stretch of crest less broken, and the custodians of the wind-stones count two of the twelve dead.
      standing: attested
      where: {locus: [place-windstones]}
      who: [{ref: affiliation-tharivaan, role: witness}]
      accounts: []
      unresolved: []
    - id: thirdwind
      when: ~691
      kind: loss
      depth: region
      sources: [place-windstones, being-theimanukuom, place-kuomethei]
      summary: >-
        The wind-stone on the southern crest west of Kuomethei, west of the head of the Southern Stair, goes white. Its kaan-vaar, Theimanu Kuomanei, is answered by it and feels it go. The senior custodians of the region speak the Rite over it, its held stone goes to a sanctuary, and storms begin to come over the southern crest whole.
      standing: attested
      where:
        locus: [place-windstones]
        reach:
          - place: place-kuomethei
            how: the terrace walls below the southern crest begin to fall in Deepwater
            knowledge: named
      who: [{ref: being-theimanukuom, role: witness}, {ref: affiliation-tharivaan, role: witness}]
      accounts: []
      unresolved: []
    - id: keeper
      when: ~694
      kind: council
      depth: region
      sources: [affiliation-keepershouse, being-theimanukuom, place-kuomethei]
      summary: >-
        The custodians of dark works who live at Kuomethei as guests of the Kuomanei make Theimanu Kuomanei the Keeper of the Failing Works, and the island's whole count of white works comes to rest with him.
      standing: single-source
      where: {locus: [place-kuomethei]}
      who: [{ref: affiliation-keepershouse, role: actor}, {ref: being-theimanukuom, role: ruler}]
      accounts:
        - by: affiliation-keepershouse
          says: The House made him its Keeper, and the count rests with him.
          agrees: full
          withholds: who first gave the office its charge
      unresolved: [who first gave the Keeper's office its charge]
    - id: narivothei
      when: ~700
      kind: loss
      depth: region
      sources: [place-narivothei, being-naometheinariv, lore-sarisul]
      summary: >-
        The spring-stone of Narivothei, in a spring valley on the northern inner slope of the Ring, goes bone-white and hard. The spring runs muddier after it, the village's kaan-vaar speaks the Rite over the stone, and the Elder sends a petition to the Council that no custodian answers.
      standing: attested
      where: {locus: [place-narivothei]}
      who: [{ref: being-naometheinariv, role: witness}]
      accounts: []
      unresolved: [whether the spring runs muddy because the stone died]
---

The failing of the works has no beginning that anyone on [[affiliation-kalihara|Kalihara]] can point to, since works have ended of themselves for as long as the custodians have counted them. **The Quickening of the Last Tendings** is the stretch of the record in which the ending speeds up: three generations, from about 645 AF, in which the custodians of [[affiliation-tharivaan|Thári-vaan]] speak the [Rite of Last Tending]{.name data-type="lore/custom"} more often than in the three centuries before them together.

## The Tending-Stones

Nearly every Rite in the count is spoken over a village's [[lore-sarisul|tending-stone]]. The stones go white one at a time across the island, a valley here and a shore there, and each lineage sees its own and the ones within sight of it. The silkan who carry the count of failures keep it within their rank. Only the custodians see the whole of it, and they do not say what the whole of it is.

## The Wind-Stones

Three of [[place-windstones|the twelve wind-stones]] on the crest of [[place-klhrring|the Ring]] go white in the same generations. The first, on the open crest, goes in about 658 AF and the second, on the open crest as well, in about 677. The third, on the southern crest west of [[place-kuomethei|Kuomethei]], goes in about 691. Its kaan-vaar, [[being-theimanukuom|Theimanu Kuomanei]], is answered by it and feels it go. Each went white entire and at once, and each shows as a pale mark on the skyline that a walker sees from a day off. Since the third, storms come over the southern crest whole, and the Kuomanei lose terrace walls in Deepwater that stood a hundred years.

## The Keeper

A custodian whose work dies keeps a charge with no object, and some go to Kuomethei, where the custodians of dark works live as guests of the [Kuomanei]{.name data-type="affiliation/lineage"} and keep the count of the white works. In about 694 AF they make Theimanu their Keeper, and the island's whole tally comes to rest with [[affiliation-keepershouse|the Keeper's House]].

:::secret {title="The Office Nobody Made"}

The Keeper of the Failing Works holds an office of recent and unadmitted creation. [[affiliation-councilisland|The Council of the Island]] has never admitted to it, and the record at Ithorinu holds no decision that made it. Who first gave the office its charge is not recorded anywhere.

:::

## The Spring at Narivothei

In about 700 AF the spring-stone of [[place-narivothei|Narivothei]], in its valley on the northern inner slope of the Ring, goes bone-white and hard. The spring runs muddier after it and brown after rain, the village's kaan-vaar speaks the Rite over the stone, and in the second year the Elder sends a petition to the Council that no custodian has come to answer. The lineages around the valley begin to reckon the village poorer for its loss.

## What It Left {#what-it-left}

- **Three pale marks on the crest.** Three white wind-stones, each visible a day's walk off along the Ring.
- **The count at Kuomethei.** Every white work on the island, where it stands and the season the Rite was spoken over it, kept by the Keeper and given out to nobody.
- **The unanswered petition.** A village whose stone is white and whose neighbors have begun to treat it as though it had done something wrong.

## See Also {#see-also}

[[place-windstones|The Wind-Stones]]
: the twelve works on the crest, and the three that are white

[[affiliation-keepershouse|The Keeper's House]]
: the custodians of dark works at Kuomethei

[[lore-sarisul|The Tending-Stones]]
: the village works, and the Rite of Last Tending

[[lore-klhrcurfalt|The Faltering of the Current-Stones]]
: the failing on the coasts

[[lore-klhrlakerise|The Rising of the Lake]]
: the failing in the Bowl

[[lore-hstrykalihara|The History of Kalihara]]
: the island's history as a narrative
