---
shortcode: heladconcordat
name: {full: The Concordat of Theory, en: [The Line of Practice]}
type: lore
subType: history
description: "In the years after the Settlement of the Crowns, about 545 AF, the councils of Thirenae and Theradon agree with the Thordimalon's Helionis chapter the arrangement that holds today: a philosopher may study, teach and dispute arcane theory without belonging to the Order, so long as he does not practice."
tags: [history, hellad, freecitiesage]
data:
  packFolder: helionis
  events:
    - when: ~545
      kind: charter
      depth: region
      sources:
        - place-helionis
        - affiliation-thyrenae
        - place-thyrenae2
        - affiliation-theradon
        - place-theradon2
        - affiliation-ordoarcanis
        - affiliation-panepistmm
      summary: >-
        With Helionis's own magistrates confirmed by the Settlement of the Crowns, the city councils of Thirenae and Theradon negotiate with the Order's Helionis chapter the arrangement that holds today. A philosopher may study, teach and dispute arcane theory without Order membership, so long as he does not practice.
      standing: attested
      names:
        - {name: the Line of Practice, by: affiliation-ordoarcanis}
        - {name: the Concordat, by: affiliation-thyrenae}
      where:
        locus: [place-thyrenae2]
        reach:
          - place: place-theradon2
            how: >-
              the chapterhouse of the Epistémion teaches theory under the Concordat, and the city's courts hold to the same line
            knowledge: named
          - place: place-helionis
            how: >-
              unlicensed practitioners are commoner here than anywhere in the Order's reach, because the line between theory and practice is a negotiated one and both sides argue about where it falls
            knowledge: named
      who:
        - {ref: affiliation-thyrenae, role: signatory}
        - {ref: affiliation-theradon, role: signatory}
        - {ref: affiliation-ordoarcanis, role: signatory}
      follows:
        - event: "lore-crownssettle#settlement"
          how: enabled
          note: the cities' own magistrates are the ones the chapter has to treat with
      accounts:
        - by: affiliation-thyrenae
          says: >-
            A philosopher may think what he likes and teach what he thinks. The Concordat says so, and the Order has signed it.
          agrees: partly
          withholds: that a Reader of the Line can rule a lesson practice and pass the teacher to the Order
        - by: affiliation-ordoarcanis
          says: >-
            The Helionis chapter agreed terms with two councils, and the terms are kept. Practice is the Order's, and theory is a conversation.
          agrees: partly
          withholds: why the chapter agreed to a conversation at all
      unresolved:
        - why the chapter agreed to the Concordat, which neither the councils' minutes nor the chapter's record state
        - where the line between theory and practice falls in a single lesson, which the Concordat leaves to the teacher's judgment until a Reader of the Line is asked, and whose ruling holds for that act alone
---

A teacher of the [[affiliation-panepistmm|Epistémion]] (the Academy of Knowledge) at [[place-thyrenae2|Thirenae]] will tell a student that a lesson on the nature of the elements is philosophy, and that the same lesson with the student's hand held out over a flame is a matter for the [[affiliation-ordoarcanis|Order]]. Where one lesson turns into the other is the oldest argument of the Concordat.

## The Occasion

[[lore-crownssettle|The Settlement of the Crowns]] left [[place-helionis|Helionis]] on the chancery's roll as a province whose cities kept their own magistrates. The Order's chapter in Helionis, among the most prestigious in the order, now treated with the cities' councils and not with an imperial _therkos_ (governor). In the years that followed, about 545, the councils of [[affiliation-thyrenae|Thirenae]] and [[affiliation-theradon|Theradon]], the cities with the oldest colleges, sat down with the chapter and wrote out terms.

## The Terms

- **Theory.** A philosopher may study, teach and dispute arcane theory without belonging to the Order.
- **Practice.** A man who practices without the Order's license is the Order's concern and not the city's.
- **The colleges.** The [[affiliation-panepistmm|Epistémion]]'s colleges in the two cities teach their students theory under the Concordat, and the councils answer for what the colleges teach.

The Concordat says nothing about the line between the first two. Both sides know the line exists, and both have argued about it since the terms were signed.

## The Line

The line between theory and practice is blurred, and both the councils and the Order exploit the blur. A student of the colleges learns what a working is, how it is classified and why it succeeds, and stops where the practice would begin. A man who goes on is an unlicensed practitioner, and there are more of them in Helionis than anywhere else the Order reaches.

The Order's [[affiliation-sekran|The Arcane Inquisition]] (the Sekran) treads more carefully in Helionis than elsewhere, in the land that gave the Order its foundations.

## The Reader of the Line

In the years after the terms were signed the two councils added an office to hold the argument: the **Reader of the Line**. A Reader is drawn by lot for one year from the teachers of the colleges who hold no license from the Order, and he sits in Thirenae or Theradon according to where the act was done. A teacher, a student or the chapter may bring an act before him: a lesson, a demonstration, a hand held out over a flame. He hears the teacher and the chapter's advocate, rules whether the act was theory or practice, and writes the ruling and its reasons on a tablet kept in the college.

A ruling of theory binds the city's courts and the chapter alike, and the act goes unpunished. A ruling of practice passes the man to the Order, which treats him as an unlicensed practitioner. Either ruling holds for that act alone: a Reader's tablet is cited in the next hearing and never binds the next Reader, so the line moves with each year's lot, and the chapter keeps a copy of every tablet. The Order may attend and argue; it may not overrule, and it has never asked the councils to abolish the office.

## What the Concordat Left

- **The line between theory and practice**, which both sides exploit and which the Reader of the Line redraws one act at a time.
- **Unlicensed practitioners**, commoner here than anywhere else in the Order's reach.
- **The Sekran's caution** in the Helionite cities.
- **The colleges' standing**, as places where arcane theory is taught beside ethics, logic and law.

## See Also {#see-also}

- [[lore-crownssettle|The Settlement of the Crowns]]—the settlement that returned Helionis to its own magistrates
- [[affiliation-ordoarcanis|Thordimalon]] · [[affiliation-panepistmm|Epistémion]]
- [[place-thyrenae2|Thirenae]] · [[place-theradon2|Theradon]]
