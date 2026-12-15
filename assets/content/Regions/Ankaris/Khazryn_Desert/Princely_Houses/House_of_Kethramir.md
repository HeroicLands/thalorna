---
shortcode: hsekethramir
name: {full: House of Kethramír}
type: affiliation
subType: lineage
description: "The Tellumi priest-house of the sun peak, in exile at Amradad, headed by the Delkoshekh who wrote the refutation of the Atarzád Promise."
tags: []
data:
  culture: khazrynclt
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      A prince of the line holds the house, its tablets and its claim to Kethramír; the court sits in exile in the Kingdom of Amradad, and its present head is herself a Delkoshekh, so the house and the Shekhulukhem meet in one person.
    ranks:
      - level: 0
        title: Struck from the Tablets
        description: >-
          Struck from the house's tablets by its prince. The court keeps no record of him, and the house owes him no shelter, no teaching and no reading of his name at his death.
      - level: 1
        title: Of the Court
        description: >-
          A household that stood to the House of Kethramír, whose genealogy and water-deeds the court keeps. The Tellumi quarter round the third well of Kethramír is Of the Court.
      - level: 2
        title: Kinsman of the House
        description: >-
          Of the prince's blood or the house's sworn following, entitled to its protection and drawn into its quarrels.
      - level: 3
        title: Elder of the House
        description: >-
          A senior kinsman whose counsel binds the prince in practice if not in form, and who goes with the prince to the Council.
    offices:
      Head of the House of Kethramír:
        description: >-
          Held by a Kinsman of the House. Heads the house, keeps its court at Amradad and its claim to the city, and sits at the Council of the Princes.
        heldBy: 2
      Keeper of the Commentary:
        description: >-
          Held by a Kinsman of the House who is a Delkoshekh. Keeps the oldest commentary the house owns, which the fourth lineage is held to have brought down with the order of the gods and the count of the days.
        heldBy: 2
      Copyist of the Court:
        description: >-
          Held by one Of the Court. Copies the house's works for the schools of Amradad and the ports, and for the caravans going east.
        heldBy: 1
  seat: null
  range: [kethramir]
  population: {actual: 600}
  economy: []
  lore: [humanflk]
  parents: [khzrncnfdrtn]
  relations:
    khzrncnfdrtn: aligned
    cnclprinces: aligned
    kngdmmrdd: aligned
    ahurdaen: aligned
    tribestrzd: nemesis
  packFolder: khazryndesert
  events:
    - id: narvuna
      when: ~630
      kind: accession
      stated: {calendar: commoncal, text: "about 630 AF"}
      depth: local
      sources: [being-narvunakethr, affiliation-hsekethramir]
      summary: >-
        Narvuna becomes head of the House of Kethramír in exile at forty-four, on the death of her elder brother.
      standing: single-source
      who: [{ref: being-narvunakethr, role: ruler}]
sohl: {system: {commonSkills: [tellumilng]}}
---

## Overview {#overview}

The **House of Kethramír** is the priest-house of the [[affiliation-khzrncnfdrtn|Tellumi Confederation]], the house of the sun peak, [[place-talhishtnhr|Talhishtenhur]], where the light comes first in the morning on the whole range. The roll of the peaks says its lineage brought down the order of the gods, the count of the days and the change of the seasons, and settled the three wells of [[place-kethramir|Kethramír]] that have never failed. It stands closest of the seven to the [Shekhulukhem]{.name data-type="affiliation"}, the Tellumi priesthood, and it took the worst of the killing of the clergy in [[lore-turembrkng|The Breaking]] and the least of the land. The [Tozhirod]{.name data-type="affiliation/polity"}, the scholar-tribe of the [[affiliation-tribestrzd|Atarzád]], have held its city since the eighth year of that war, and the house keeps its court in exile in the [[affiliation-kngdmmrdd|Kingdom of Amradad]].

## The Head and the Book

The head of the house is [[being-narvunakethr|Narvuna of Kethramír]], herself a Delkoshekh of considerable reputation, the most rigorous of the exile theologians, and the author of major commentaries on the Breaking. Her best-known work is _[On the Ungrantable Land]{.name data-type="lore/literature"}_, the formal refutation of the Atarzád Promise: that no god, [[lore-atarosdty|Ataros]] included, can give one people the land of another. It is required reading in Tellumi religious education and contraband in Atarzád territory. A copy passes through Kethramír in every caravan from the west, hidden in a bale of cloth.

The court keeps the oldest commentary any house owns, and keeps it in exile. Its people recite the house's losses in the Breaking without a change of voice, as the roll does, and a Tellumi who hears that a man is of Kethramír hears _priest-house_ without being told anything else.

### Reigns

| Prince or head in exile                      | Reign                                                       | Remembered for                                                              | Source                                       | Standing      |
| -------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------- | ------------- |
| Not recorded                                 | to the fall of Kethramír in the eighth year of the Breaking | The princes who ruled Kethramír are not named                               | [[lore-turembrkng\|The Breaking]]            | —             |
| Not recorded                                 | from the fall of Kethramír to about 630                     | The heads in exile, the last of them Narvuna's elder brother, are not named | [[being-narvunakethr\|Narvuna of Kethramír]] | —             |
| [[being-narvunakethr\|Narvuna of Kethramír]] | from about 630                                              | Became head at forty-four, when her elder brother died                      | [[being-narvunakethr\|Narvuna of Kethramír]] | single-source |

## What It Wants, and Who Stands in the Way {#present}

The house wants Kethramír back, and it wants the argument won first. Narvuna writes for Tellumi readers and for Atarzád ones, and the house counts it a victory each time the book is read on the far side of the line.

The Tozhirod are an unusual enemy. They keep the scriptural archive and the law-codes of [Yotekhor]{.name data-type="being/npc"}, they rule Kethramír by precedent from a college of law at the edge of the yards, and their magistrate reads the Tellumi tablets and sometimes agrees with them. A Tozhirod clerk who finds the book in a bale has to decide whether it is a crime or a book, and a Tozhirod scholar wants a copy so that he can answer it. The house's sharper enemy is the preacher [Aqeshat]{.name data-type="being/npc"} the Prophet, who calls for the Tellumi to be expelled from the cities, and whose followers burn the book where they find it.

## Hooks {#hooks}

- **The book and the answer.** A Tozhirod scholar in Kethramír wants a copy of _On the Ungrantable Land_ in order to refute it, and a Delkoshekh in the Tellumi quarter wants the scholar's refutation in order to refute that. A party can carry both ways and be paid by each side for not telling the other.

## See Also {#see-also}

[[place-kethramir|Kethramír]]
: the city the house claims

[[affiliation-ahurdaen|Faith of Ahurdaen]]
: the faith the house's commentaries serve

[[affiliation-cnclprinces|Council of the Princes]]
: where the house sits

[[affiliation-khzrncnfdrtn|Tellumi Confederation]]
: the seven houses together

[[place-talhishtnhr|Talhishtenhur]]
: the sun peak, the house's peak
