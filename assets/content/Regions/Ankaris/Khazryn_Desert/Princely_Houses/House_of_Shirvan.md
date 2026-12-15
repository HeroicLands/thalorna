---
shortcode: hseshirvan
name: {full: House of Shirvan}
type: affiliation
subType: lineage
description: "The senior of the seven Tellumi princely houses, the house of the first city and the snow peak, keeping its court in exile at Amradad and its claim in a library."
tags: []
data:
  culture: khazrynclt
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      A prince of the line holds the house, its tablets and its claim to Shirvan, with the elders of the house beside her; the court sits in exile in the Kingdom of Amradad, and the prince speaks first at the Council of the Princes.
    ranks:
      - level: 0
        title: Struck from the Tablets
        description: >-
          Struck from the house's tablets by its prince. The court keeps no record of him, and the house owes him no shelter, no water-right and no reading of his name at his death.
      - level: 1
        title: Of the Court
        description: >-
          A household that stood to the House of Shirvan, whose genealogy and water-deeds the court keeps. Most of the Shirvan quarter is Of the Court and of no princely blood.
      - level: 2
        title: Kinsman of the House
        description: >-
          Of the prince's blood or the house's sworn following, entitled to its protection and drawn into its quarrels.
      - level: 3
        title: Elder of the House
        description: >-
          A senior kinsman whose counsel binds the prince in practice if not in form, and who goes with the prince to the Council.
    offices:
      Heir-in-Exile of Shirvan:
        description: >-
          Held by a Kinsman of the House. Heads the house, keeps its court at Amradad and its claim to the city, and sits at the Council of the Princes as First of the Seven.
        heldBy: 2
      Keeper of the Case:
        description: >-
          Held by a Kinsman of the House or a scholar Of the Court. Keeps the library of the house's legal and historical case for the recovery of Shirvan, and enters every tablet that comes out of the city into it.
        heldBy: 1
      Keeper of the First Tablet:
        description: >-
          Held by an Elder of the House. Keeps the tablet the first lineage pressed at the spring, and shows it to nobody outside the house.
        heldBy: 3
      Steward of the Exile Court:
        description: >-
          Held by a Kinsman of the House. Runs the court's household, revenues and clients in Amradad.
        heldBy: 2
  seat: null
  range: [oasishirvn]
  population: {actual: 800}
  economy: []
  lore: [humanflk]
  parents: [khzrncnfdrtn]
  relations:
    khzrncnfdrtn: aligned
    cnclprinces: aligned
    kngdmmrdd: aligned
    tribestrzd: nemesis
    hsemernagord: unaligned
  packFolder: khazryndesert
  events:
    - id: muresha
      when: ~625
      kind: accession
      stated: {calendar: commoncal, text: "about 625 AF"}
      depth: local
      sources: [being-mureshashirv, affiliation-hseshirvan]
      summary: >-
        Muresha of Shirvan inherits the house, its seat at the Council of the Princes and the first tablet on the death of her father, the heir-in-exile, and takes the first seat at twenty-six.
      standing: single-source
      who: [{ref: being-mureshashirv, role: ruler}]
sohl: {system: {commonSkills: [tellumilng]}}
---

## Overview {#overview}

The **House of Shirvan** is the senior of the seven princely houses of the [[affiliation-khzrncnfdrtn|Tellumi Confederation]], the house of the first city and of the snow peak, [[place-gilsumtnhr|Gilsumtenhur]], the highest of the seven peaks the Tellumi root their houses in. It ruled the [[place-oasishirvn|Oasis of Shirvan]] until the last year of [[lore-turembrkng|The Breaking]], and it has kept its court in exile in the [[affiliation-kngdmmrdd|Kingdom of Amradad]] since. By custom so old nobody can date it, the prince of Shirvan speaks first at every session of the [[affiliation-cnclprinces|Council of the Princes]].

## The Heir and the Case

The heir-in-exile is [[being-mureshashirv|Muresha of Shirvan]], a scholar and theologian of about forty, unmarried, who has spent her life building one argument: that Shirvan belongs to her house by right, and that the Atarzád have nothing to set against the right but a promise. The case fills a small library at the court, and it is never finished. Every tablet that surfaces when a channel is dug out under the lower basin of Shirvan, and that the Tellumi water-masters carry away before the overseers see it, is a tablet the house wants to read, and the treaties between the seven cities are the ones it wants most. Some exile factions see Muresha as the focus of a more active phase of the claim. She has not said whether she wants to be one.

The court keeps [[miscgear-shirvantab|the first tablet]]. The roll of the peaks says that the first lineage came down from the snow peak carrying a tablet of wet clay with nothing pressed on it, and pressed it at the spring with one word, _here_. The house shows it to nobody outside the house, and every Shirvan funeral answers the snow peak with the city's name.

### Reigns

| Prince or heir-in-exile                    | Reign                                                   | Remembered for                                                                         | Source                                     | Standing      |
| ------------------------------------------ | ------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ | ------------- |
| Not recorded                               | to the fall of Shirvan in the last year of the Breaking | The princes who ruled the Oasis of Shirvan are not named                               | [[lore-turembrkng\|The Breaking]]          | —             |
| Not recorded                               | from the fall of Shirvan to about 625                   | The heirs-in-exile, the last of them Muresha's father, are not named                   | [[being-mureshashirv\|Muresha of Shirvan]] | —             |
| [[being-mureshashirv\|Muresha of Shirvan]] | from about 625                                          | Took the first seat at the Council of the Princes at twenty-six, on her father's death | [[being-mureshashirv\|Muresha of Shirvan]] | single-source |

## What It Wants, and Who Stands in the Way {#present}

The house wants Shirvan, and until it has the city it wants proof. Beside the tablets of the archive, it wants its house-sign: the old houses hold that the first lineage cut the sign of the snow peak on the lintels of [[place-vurdil|Vurdish]] as it came down, and the House of Shirvan has hired climbers into the passage for ninety years to find it.

The [Ozhmarod]{.name data-type="affiliation/polity"}, the Atarzád tribe that holds Shirvan and the strictest of the twelve, stand in its way in the city itself. Their fire-wardens hunt the [Hidden Shekhul of Shirvan]{.name data-type="being/npc"}, whom the quarter believes still keeps the old observances near the spring, and their informers know every Tellumi household in the lower town. At the Council the house's rival is the [[affiliation-hsemernagord|House of Mernagord]], which leads the houses of the west in denying that any lineage came down through Vurdish, and whose prince listens to Atarzád merchants about a compact the House of Shirvan calls treason.

## Hooks {#hooks}

- **A tablet out of the basin.** A water-master of the Shirvan quarter has a tablet from the channel diggings and no safe way to send it. The court pays well for anyone who carries it to Amradad past the water-tax assessor at the basin gate, and pays more to learn who else was offered it.
- **The climbers.** The house is hiring again for Vurdish. It wants the snow peak's sign found on a lintel and copied exactly, and a rival house pays the same climbers to come back with nothing.
- **The herders' roll.** The court has heard that the [[affiliation-tenhurmi|Tenhurmi]], the herders above the Western Descent who summer under the snow peak, recite the founders' names the roll of the belt leaves on the tablets. It wants their recitation of the snow peak's line brought to Amradad, and it wants to know before the other houses do.

## See Also {#see-also}

[[affiliation-cnclprinces|Council of the Princes]]
: where the house speaks first

[[place-oasishirvn|Oasis of Shirvan]]
: the city it claims

[[affiliation-khzrncnfdrtn|Tellumi Confederation]]
: the seven houses together

[[lore-comingdown|The Coming Down]]
: the roll of the peaks and the first tablet

[[place-gilsumtnhr|Gilsumtenhur]]
: the snow peak, the house's peak
