---
shortcode: thecrossing
name: {full: The Crossing, en: [The Convoy of Six]}
type: lore
subType: history
description: "In 1919 BF six ships sail from Élavendre carrying the Second Voice to Eilwìth, to be held there in trust by the Senali and the Khazari together, and go off the water leaving nothing whatever behind."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -1919
      kind: loss
      depth: world
      sources: [miscgear-secondvoice, place-eilwith, place-ironfells]
      summary: >-
        Five centuries after Khazartúrn, the Senali have recovered the Second Voice and the two Elder Races have agreed that it is to be held on Eilwìth by both peoples together, an island where they still share ground. Six ships sail from Élavendre carrying it, with crews and an escort chosen for being above reproach. They do not arrive. There is no storm of any note, and no wreckage, spar, cargo or body comes ashore on any coast in any year since. The relic has not been found.
      standing: attested
      where:
        locus: [place-elavendre]
        reach:
          - place: place-eilwith
            how: >-
              the undertaking of the two Elder Races to hold the Second Voice together on Eilwìth fails before it reaches the island it was addressed to
            knowledge: named
          - place: place-ironfells
            how: >-
              the holds accept a trust, prepare a keeping-place for it and are never told anything further about it
            knowledge: named
          - place: place-hallowwood
            how: >-
              the Senali here lose a second time the one thing they took back, and had chosen the crews themselves
            knowledge: named
          - place: place-grkrhlmrgn
            how: >-
              the killing on first contact hardens into permanent doctrine rather than a generation's anger, because the thing that made the colonies into ammunition is still somewhere in the world
            knowledge: unlinked
      who: [{ref: lore-flksenali, role: actor}, {ref: lore-flkkhazar, role: signatory}]
      follows:
        - event: lore-fallkhazturn
          how: answered
          note: the trust on Eilwìth is the two peoples' one answer to what the relic did to Khazartúrn
      accounts:
        - by: lore-flksenali
          says: >-
            We recovered it, we agreed to give it up, and we chose the crews ourselves. There is no explanation of what became of them that we are prepared to offer.
          agrees: partly
          withholds: what the escort was, and what the search since has turned up
        - by: lore-flkkhazar
          says: >-
            The Senali had it, the Senali sailed it, and the Senali have handed over nothing on this occasion either.
          agrees: partly
        - by: place-elavendre
          says: >-
            Nothing about a convoy. Ships are lost on that water in every generation and no harbor keeps a roll of them.
          agrees: silent
      unresolved:
        - where the Second Voice is now, both peoples having looked for it since without result
        - what became of six hulls and every soul aboard them on a short passage in settled weather
        - whether anything was recovered from the sea floor afterward, by anybody
---

The [[lore-flksenali|Senali]] recovered [[miscgear-secondvoice|the Second Voice]], and in time the two
Elder Races reached the only agreement they have reached since
[[lore-fallkhazturn|Khazartúrn fell]]: the relic would be held in trust on [[place-eilwith|Eilwìth]],
by both peoples together. Eilwìth was the one country in the world where Senali and [[lore-flkkhazar|Khazari]] still
lived on the same ground, and therefore the only ground on which neither would be trusted to hold it
alone.

A convoy of **six ships** sailed from [[place-elavendre|Élavendre]] carrying it in 1919 BF. It never arrived.

There was no storm of any note. No wreckage came ashore, then or since—no spar, no cargo, no body,
on any coast, in any year. Six hulls and every soul aboard them went off the water between Élavendre
and Eilwìth and left nothing whatever behind. The passage is not a long one, and it had been made
before.

The [[lore-grukarfolk|Grukar]] are the great six-limbed insect people who live in colonies. The Second Voice speaks over them, so whoever holds it commands the Grukar of many colonies as one army, as the outlaw did at Khazartúrn.

The crews and the escort were above reproach, chosen for exactly that by people who understood
precisely what they were entrusting and to whom. The easy explanation would be that the crews or the escort failed the trust. Their choosing rules that out and offers no other. Both peoples have been looking ever since. The [[lore-flkkhazar|Khazari]] doctrine that follows from
the search failing is that Grukar are ammunition and are to be killed wherever
they are found. It is the one consequence of this crossing that anybody outside the Elder Races ever
meets.

## See Also {#see-also}

[[miscgear-secondvoice|The Second Voice]]
: the relic the convoy carried

[[lore-fallkhazturn|The Fall of Khazartúrn]]
: what the relic did, and the breach the trust answered

[[place-eilwith|Eilwìth]]
: the island the convoy never reached
