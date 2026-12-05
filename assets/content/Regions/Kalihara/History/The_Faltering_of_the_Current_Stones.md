---
shortcode: klhrcurfalt
name: {full: The Faltering of the Current-Stones, en: [The Unsteady Approaches]}
type: lore
subType: history
description: "From about 695 AF the current-stones of Kalihara's coasts run intermittently, the channels through the reefs shift from one year to the next, foreign hulls begin to make landfall without a pilot, and in about 719 AF the fishing-stone of Reithovani dies and the fish leave its reef."
tags: [history, kalihara]
data:
  culture: kaliharanclt
  packFolder: kalihara
  events:
    - id: falter
      when: ~695
      kind: loss
      depth: region
      sources: [place-telvaristone, place-thalari, affiliation-wardensapproaches, place-vaelukoa]
      summary: >-
        The current-stones that the custodians of Thal-ari tend along Kalihara's coasts begin to run intermittently, the Telvari Stone among them. A channel through the reefs that holds for a year sets differently in the next, and the pilots of the Wardens of the Approaches recut their tally-cords more often than they did.
      standing: attested
      where:
        locus: [place-telvaristone, place-vaelukoa]
        reach:
          - place: place-ilovanu
            how: the pilots' fees and the harbor-wardens' inquiries become the House of Factors' constant quarrel with the Wardens
            knowledge: named
      who:
        - {ref: affiliation-wardensapproaches, role: witness}
        - {ref: affiliation-tharivaan, role: witness}
      accounts:
        - by: affiliation-wardensapproaches
          says: The approaches hold.
          agrees: partly
          withholds: what the pilots the stones answer feel of them
      unresolved: [whether the stones run badly or the water itself has changed]
    - id: unpiloted
      when: ~712
      kind: contact
      depth: region
      sources: [affiliation-wardensapproaches, affiliation-housefactors, place-ilovanu]
      summary: >-
        Foreign masters begin to make landfall on Kalihara's eastern coast without a pilot, where for the whole of the record no foreign hull has come in through the approaches unpiloted. Some reach the ports and some the beaches of the lineages.
      standing: single-source
      where: {locus: [place-kaliharargn]}
      who:
        - {ref: affiliation-housefactors, role: witness}
        - {ref: affiliation-wardensapproaches, role: witness}
      accounts:
        - by: affiliation-housefactors
          says: The approaches have begun to open of themselves, and the pilots' fees should come down.
          agrees: partly
        - {by: affiliation-wardensapproaches, says: The approaches hold., agrees: disputes}
      unresolved: [which foreign master was the first to come in without a pilot]
    - id: reithovani
      when: ~719
      kind: loss
      depth: region
      sources: [place-reithovani, being-kuethanireith, lore-sarisul]
      summary: >-
        The fishing-stone of Reithovani, on the reef side of the black sand south of Ilovanu, goes bone-white and hard. The fish leave the reef that season, the village stops sending its catch to the coasters of Ilovanu, and Ilovanu has no word from it after.
      standing: attested
      where: {locus: [place-reithovani]}
      who: [{ref: being-kuethanireith, role: witness}]
      accounts: []
      unresolved: [why the fish left the reef in the season the stone died]
---

The approaches to [[affiliation-kalihara|Kalihara]]'s eastern coast have always been the island's door, and the door has always been kept by its pilots: no foreign hull comes in through the reefs without one. **The Faltering of the Current-Stones** is the generation in which the works that set the currents begin to run unsteadily, and the door begins to open of itself.

## The Stones Run Unsteadily

From about 695 AF the current-stones that the custodians of [[place-thalari|Thal-ari]] tend along the coasts run intermittently, [[place-telvaristone|the Telvari Stone]] among them. They do not stop. A stone runs steady for days together, then wrong, then steady again, and a channel through the reefs that held for a year sets differently in the next. The pilots of [[affiliation-wardensapproaches|the Wardens of the Approaches]], raised at [[place-vaelukoa|Vaelukoa]] and kept at [[place-telvari|Telvari]], recut their tally-cords more often than their teachers did. The Warden tells the Council that the approaches hold.

## Landfall Without a Pilot

From about 712 AF foreign masters begin to make landfall on the eastern coast without a pilot, some at the ports and some on the beaches of the lineages, where no foreign hull has come in unpiloted in the whole of the record. [[affiliation-housefactors|The House of Factors]] reckons every such hull good news for the quay and argues that the approaches open of themselves; the Wardens argue that they hold. The quarrel reaches the Council through the Councilor of the ports and through the Elders whose beaches the hulls come to.

:::secret {title="The Register at Ilovanu"}

The Harbor-Warden of Ilovanu counts the ships that reach the coast without a pilot, and enters some of them in the register as piloted. The Warden of the Approaches is answered by the Telvari Stone and feels it working badly, and has told nobody.

:::

## The Black Sand

In about 719 AF the fishing-stone of [[place-reithovani|Reithovani]], on the reef side of the black sand a half-day south of [[place-ilovanu|Ilovanu]], goes bone-white and hard. The fish leave the reef that season and do not come back. The village stops sending its catch to the coasters, the coasters stop calling, and Ilovanu has had no word from it since.

## What It Left {#what-it-left}

- **Recut cords.** Every pilot of the corps carries a newer tally-cord than the one their teacher carried.
- **The open door.** Foreign hulls that come in without a pilot, and a House and a corps that read them differently.
- **A silent village.** Reithovani, a half-day from the Council's seat, talking to nobody.

## See Also {#see-also}

[[place-telvaristone|The Telvari Stone]]
: the greatest of the current-stones

[[affiliation-wardensapproaches|The Wardens of the Approaches]]
: the pilots and their Warden

[[place-reithovani|Reithovani]]
: the fishing village on the black sand

[[lore-lasttendings|The Quickening of the Last Tendings]]
: the failing on the crest and in the villages

[[lore-klhrlakerise|The Rising of the Lake]]
: the failing in the Bowl

[[lore-hstrykalihara|The History of Kalihara]]
: the island's history as a narrative
