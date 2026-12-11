---
shortcode: kandrol
name: {full: The Kandrol, en: [The Chartering of the Thordimalon]}
type: lore
subType: history
description: "In 73 BF the surviving masters draft their own terms and the Senate takes them—the Thordimalon chartered under the Kandrol, the Sekran constituted a clause earlier, and six sealed workshops set to rebuilding a burned corpus."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -73
      kind: charter
      depth: world
      sources: [affiliation-ordoarcanis]
      summary: >-
        The surviving masters—a few score, Helionite and Vilérian together—draft their own terms and the Senate takes them, because there is nobody else to ask. The Thordimalon accepts the monopoly and its enforcement, registration of every talent, and war service on demand; in exchange it holds its own property, elects its own head, tries its own members in its own court, and answers to the state as a body and never as men. The Sekran is constituted in the same instrument and a clause earlier, its first commission to establish what happened at Alessa. The six Zulethalar begin as six sealed workshops rebuilding the burned corpus, one to each current, sealed from each other on the Sekran's order.
      standing: attested
      names:
        - name: the Kandrol
          by: affiliation-vylarinmpr
          gloss: the instrument, which the Order reckons its foundation from
      where:
        locus: [place-vylariargn]
        reach:
          - place: place-helionis
            how: >-
              the new body has authority and no right to hold property or teach in its own name outside Viléria, so it never leaves the Epistémion, and the sign over every chapter house door is the Epistémion's because the legal right to the door is
            knowledge: named
          - place: place-midhalnrgn
            how: >-
              practicing arcane work without the register becomes a crime, and the body that enforces it answers to no magistrate
            knowledge: named
          - place: place-aureldirgn
            how: >-
              the one charter that reaches beyond the Empire runs in cities the legions never held, and the monopoly runs with it
            knowledge: named
      who:
        - {ref: affiliation-ordoarcanis, role: founder}
        - {ref: affiliation-vylarinmpr, role: signatory}
      follows:
        - event: lore-recensio
          how: answered
          note: the terms were drafted by the men who had survived the fire, for a Senate with nobody else to ask
        - event: lore-helionscnq#conquest
          how: ended
          note: the magistracy ends here, and what it held moves onto the new body's books and off the state's
      accounts:
        - by: affiliation-ordoarcanis
          says: >-
            The year is on every instrument the Verdan seals, over the door of every chapter house, and in the first line of the Code.
          agrees: full
          withholds: what the Sekran's first clause is looking for, which is written nowhere in the file, and which of the drafters wrote the property clause
        - by: place-helionis
          says: >-
            The founding date is debated, the Order's own records from the period being suspiciously incomplete.
          agrees: disputes
        - by: affiliation-panepistmm
          says: >-
            The Order technically remains the College of Arcane Philosophy to this day. In practice it controls the institution.
          agrees: partly
      unresolved:
        - what the Sekran's first commission is looking for, which its own founding file does not name
        - why the Order's most absolute anathema is the binding of a soul, which it has never explained
---

The [[affiliation-seldan|Seldan]] (the Senate), having just lost control of its own generals, discovered it had also lost every man who
could tell it whether [[lore-recensio|Alessa]] would happen again. The survivors drafted their own
terms and the Senate took them.

_The bargain is [[affiliation-ordoarcanis|Thordimalon]]'s politics for the nearly eight centuries since._ It accepts the duties—the
monopoly and its enforcement, mandatory registration of every talent, war service on demand—and in
exchange holds its own property, elects its own head, tries its own members in its own court, and
answers to the state as a body and never as men. It is a corporation chartered by the [Vilérian Republic]{.name data-type="affiliation/polity"}, which no longer exists, and every Orzas since has inherited a
privilege he did not grant and cannot withdraw.

_Why it is still a college of the [[affiliation-panepistmm|Epistémion]]._ The Kandrol chartered the Order inside the
Epistémion (the Academy of Knowledge), not beside it: on paper the Thordimalon (the Arcane Order) is the College of Arcane Philosophy within the Epistémion (the Academy) to this
day, and the sign over every chapter-house door is the Epistémion's because the legal right to the
door is. What the Lex took out of the Epistémion's hands was the work. The philosophers would not
take it: the Kandrol requires registration, seizure and, in its fifth clause, killing, and the
colleges of Ethics and Law would not put a federation's seal on it. And a conquered Helionite
federation cannot hold an imperial police power—the Senate would not license a body seated in a
province it had sacked. So the police power went to the college directly from the Senate, and the
federation kept the college on its rolls with no say in what it does, with relief on both sides
that neither has ever admitted to.

_Why a college has an inquisition._ It does not. The inquisition has a college. [[affiliation-sekran|The Arcane Inquisition]] (the Sekran) is
constituted a clause earlier, and its commission is not the suppression of unsanctioned magic—that
is its second clause. Its first is to establish what happened at Alessa and who did it, and it has
never been closed. The enforcement remit is the inquiry's corollary: the founding working theory is
that the release was set by a hand not on the register, so every hand not on the register is
doctrinally a party to a crime nearly eight centuries old.

_Why the Zulethalar are six and are by element._ The corpus had burned, and what could be recovered
was what living masters could write back down. A master reliably reconstructs only the work of the
current he has internalized, so the salvage was run as six sealed workshops, one to each current,
sealed from one another because the inquiry could not rule out that the release had been set from
inside. Those six workshops never disbanded, which is why a fellowship is older than any chapter and
why their reading rooms are still shut to each other.
