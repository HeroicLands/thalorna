---
shortcode: lvngflmrnds
name: {full: The Rounds of the Living Flame}
type: lore
subType: history
description: "The Living Flame that closes each fifty-two-year round of the Fifth Age: the dawn under cloud at Ne' Ts'umul in 451 BF, and the flame of 590 AF that opened the present round."
tags: [history, kiichchik]
data:
  culture: kiichchikclt
  packFolder: kiichchik
  events:
    - id: lateflame
      when: -451
      kind: council
      depth: region
      stated: {calendar: itsaniclndr, text: "3069 FA"}
      sources: [affiliation-kayikchalix, place-netsumul, lore-latefire]
      summary: >-
        At the Living Flame that closes the fifty-ninth round of the Fifth Age, the sun does not come to the mirrors at dawn. A Reckoner of Ages declares the age ended, the high priest of the city refuses to hear it before sunset, and the fire takes in the afternoon. It is the one Living Flame in any city's record at which the sun was late.
      standing: attested
      where:
        locus: [place-netsumul]
        reach:
          - place: place-neokbaatergn
            how: >-
              the city's fire temple cuts the day on its stair as a text of twelve risers, and a scribe of the temple reads the stair aloud on the day of each later Living Flame
            knowledge: named
      who:
        - {ref: affiliation-kayikchalix, role: actor}
        - {ref: affiliation-puqilchaqun, role: witness}
      accounts:
        - by: affiliation-kayikchalix
          says: >-
            The city's darkness was complete, no household kept an ember, and a fire kept back through the Living Flame would have been no fire of the sun's.
          agrees: partly
        - by: place-netsumul
          says: >-
            The river quarter holds that a fisherman's widow kept an ember in a covered pot under her floor, and that the priests would have taken it had the sun not come before it set.
          agrees: partly
      unresolved:
        - whether any ember was kept through the dark
        - whether the Reckoner of Ages was wrong, or the cloud was only a cloud
    - id: lastflame
      when: 590
      kind: council
      depth: region
      stated: {calendar: itsaniclndr, text: "4109 FA"}
      sources: [affiliation-kayikchalix, affiliation-itsanpnthn]
      summary: >-
        The Living Flame at the winter solstice closes the seventy-ninth round of the Fifth Age. Every temple fire of every city goes out and is drawn again from the sun, and the Presiding Ch'alish Tq'an of the cities come to Kul'taq'an and choose the Q'emul Tq'an who holds the hierarchy until the next flame.
      standing: attested
      where:
        locus: [place-kultaqan]
        reach:
          - place: place-tzomalchalix
            how: >-
              the Presiding Ch'alish Tq'an of every city lay a coal of their own new fire on the hearth of the precinct, and the one chosen lays his first
            knowledge: named
          - place: place-ixilankulrgn
            how: >-
              the cities of the plateau relight every hearth from the temple fire and count the round from that day
            knowledge: named
      follows:
        - event: "lore-fifthagecnt#fifthage"
          how: caused
          note: the rounds are counted from the first year of the age
      who:
        - {ref: affiliation-kayikchalix, role: actor}
        - {ref: affiliation-itsanihierarchy, role: actor}
      accounts:
        - by: affiliation-itsanpnthn
          says: >-
            The fire was drawn and the sun's sanction stands for another round.
          agrees: full
      unresolved: [which Presiding Ch'alish Tq'an was chosen Q'emul Tq'an at the flame]
---

The Living Flame is the one darkness the Itsani allow themselves, and it falls once in fifty-two years, when the Tq'an count and the Ts'en year come round to the same opening day. Each flame closes a round of the Fifth Age and opens the next ([[lore-itsaniclndr|The Itsani Calendar]]). In the darkness the priests end the working of every city's [[lore-bloodandfire#blood-flame|Blood Flame]], and every priest's vessel stays cold until the new flame is drawn.

## The Late Fire {#late-fire}

The flame at the close of the fifty-ninth round, in 451 BF, is the one the cities remember for its lateness. The sun did not come to the mirrors at dawn on the solstice, cloud lay on the pyramid of the sun at [[place-netsumul|Ne' Ts'umul]], and a Reckoner of Ages declared the age ended while the high priest of the city would not hear it before sunset. The fire took in the afternoon, and until it did every vessel in the city was cold. The builder-priests of [[affiliation-piqalkulqat|Faith of P'iqal Kul'qat]] cut the account on the stair of the fire temple, eighty-six days after, as [[lore-latefire|The Late Fire]]. The river quarter below the city tells it differently, and the temple and the quarter have never settled the account between them.

## The Flame of 590 {#flame-590}

The most recent flame was drawn at the winter solstice of 590 AF, at the close of the seventy-ninth round. The cities relit their hearths from the temple fire, and the Presiding Ch'alish Tq'an came to [[place-kultaqan|Kul'taq'an]] and chose the Q'emul Tq'an for the fifty-two years that followed. Each brought a coal of his city's new fire as a token, since a Blood Flame cannot be moved. The next flame is due fifty-two years after it, at a winter solstice in the winters just ahead, and closes the eightieth round.

## See Also {#see-also}

- [[lore-fifthagecnt|The Count of the Ages]]—the age the rounds are counted in
- [[lore-itsaniclndr|The Itsani Calendar]]—the round of fifty-two years
- [[lore-latefire|The Late Fire]]—the stair text of Ne' Ts'umul
- [[affiliation-kayikchalix|Faith of K'ayik Ch'alish]]—the fire-keepers who draw the flame
