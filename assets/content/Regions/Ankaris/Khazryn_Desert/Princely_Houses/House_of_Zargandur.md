---
shortcode: hsezargandur
name: {full: House of Zargandur}
type: affiliation
subType: lineage
description: "The Tellumi war-house of the black peak, whose princes died on the field outside Zargandur and whose young heir trains in Amradad for a return."
tags: []
data:
  culture: khazrynclt
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      A prince of the line holds the house, its tablets and its claim to Zargandur; the court sits in exile in the Kingdom of Amradad, and its heir gathers the militant exiles round him.
    ranks:
      - level: 0
        title: Struck from the Tablets
        description: >-
          Struck from the house's tablets by its prince. The court keeps no record of him, and the house owes him no shelter, no vengeance and no reading of his name at his death.
      - level: 1
        title: Of the Court
        description: >-
          A household that stood to the House of Zargandur, whose genealogy and water-deeds the court keeps. The families of the poor Tellumi quarter of Zargandur are Of the Court.
      - level: 2
        title: Kinsman of the House
        description: >-
          Of the prince's blood or the house's sworn following, entitled to its protection and drawn into its quarrels.
      - level: 3
        title: Elder of the House
        description: >-
          A senior kinsman whose counsel binds the prince in practice if not in form, and who goes with the prince to the Council.
    offices:
      Heir-in-Exile of Zargandur:
        description: >-
          Held by a Kinsman of the House. Heads the house, keeps its court at Amradad and its claim to the city, and sits at the Council of the Princes.
        heldBy: 2
      Captain of the Retinue:
        description: >-
          Held by a Kinsman of the House. Commands the small protective retinue the Kingdom allows the court, and answers for its discretion.
        heldBy: 2
      Keeper of the Riders' Roll:
        description: >-
          Held by an Elder of the House. Keeps the tablet of the riders who died in the sortie from the north gate, whose names have never been read over them.
        heldBy: 3
  seat: null
  range: [zargandur]
  population: {actual: 650}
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
    - id: gureshai
      when: ~623
      kind: accession
      stated: {calendar: commoncal, text: "about 623 AF"}
      depth: local
      sources: [being-gureshayzarg, affiliation-hsezargandur]
      summary: >-
        Gureshai's father, the heir-in-exile of the House of Zargandur, dies of a fever when the boy is eleven, and Gureshai is heir-in-exile after him.
      standing: single-source
      who: [{ref: being-gureshayzarg, role: ruler}]
sohl: {system: {commonSkills: [tellumilng]}}
---

## Overview {#overview}

The **House of Zargandur** is the war-house of the [[affiliation-khzrncnfdrtn|Tellumi Confederation]], the house of the black peak, [[place-kulsamtnhr|Kulsamtenhur]], the one that stands alone with the cloud on it. Its city, [[place-zargandur|Zargandur]], kept the strongest cavalry in the belt and bred the long-legged desert horse, and its tablet holds two words: _we stood_. It was the first city the [[affiliation-tribestrzd|Atarzád]] took, in the second year of [[lore-turembrkng|The Breaking]], and the house lost more of its leaders in that war than any other. It keeps its court in exile in the [[affiliation-kngdmmrdd|Kingdom of Amradad]].

## The Field and the Heir

On the last morning of Zargandur the house's cavalry rode out of the north gate to meet the [Zhoqarod]{.name data-type="affiliation/polity"} host, and it was killed on the pasture to the last rider, the house's princes among them. The ground is the [[place-henhulpedin|Henhutpedin]], the blood-field, and the names of the riders were never read over them. The house keeps those names on its tablet. The princes' signets lie with the palace household in the trench at [[place-relvanvesul|Relvanvesut]], and the house would give a great deal for one signet to prove who died in the palace and where.

The heir is [[being-gureshayzarg|Gureshai of Zargandur]], twenty-seven, who trains as a soldier in the Kingdom's own forces. Kingdom law forbids the exile retinues any military activity, so the Kingdom's ranks are the one place in Amradad a Tellumi prince can learn war in the open. He is widely understood to be preparing for a reclamation, though he has set no date, and the militant faction of the exile community organizes round him more each year. His preparations are the only serious military planning the Confederation does.

### Reigns

| Prince or heir-in-exile                       | Reign                       | Remembered for                                                                                                               | Source                                        | Standing      |
| --------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------- |
| Not recorded                                  | to about 540                | The house's princes, killed with its cavalry on the Henhutpedin on the last morning of Zargandur, are not named              | [[lore-zargandfall\|The Fall of Zargandur]]   | —             |
| Not recorded                                  | from about 540 to about 623 | The heirs-in-exile, the last of them Gureshai's father, a scholar of the old commentaries who died of a fever, are not named | [[being-gureshayzarg\|Gureshai of Zargandur]] | —             |
| [[being-gureshayzarg\|Gureshai of Zargandur]] | from about 623              | Heir-in-exile from his father's death, when he was eleven; holds a commission in the Kingdom's cavalry                       | [[being-gureshayzarg\|Gureshai of Zargandur]] | single-source |

## What It Wants, and Who Stands in the Way {#present}

The house wants Zargandur, and it is the one house that talks about taking it. For that it needs what Gureshai cannot learn in Amradad: how many men the Zhoqarod keep at each gate, at the weirs and on the three bridges, and how fast the garrison can be reinforced from the pastures north of the city.

Its enemy is plain. The Zhoqarod are the largest and most martial of the twelve tribes, they hold Zargandur as a garrison city behind walls they raised higher after the war, and they give the tribes their Zhudek (judge) more often than any other tribe. At the [[affiliation-cnclprinces|Council of the Princes]] the house's opponent is caution. The Council neither endorses Gureshai's preparations nor forbids them, its private consensus is that no reclamation will come in this generation, and the [[affiliation-hsemernagord|House of Mernagord]], whose prince talks to Atarzád merchants, is the house most opposed to the young man's plans.

## Hooks {#hooks}

- **The count.** Gureshai pays in Amradad for a true count of the Zhoqarod at every gate of Zargandur. A party caught counting is treated as spies.
- **A signet.** The court pays a fortune for a prince's signet out of the trench at [[place-relvanvesul|Relvanvesut]], where raiders already dig and the dead have begun to come out.

## See Also {#see-also}

[[place-zargandur|Zargandur]]
: the city the house claims

[[place-henhulpedin|Henhutpedin]]
: the field where its riders died

[[place-relvanvesul|Relvanvesut]]
: the trench that holds the princes' signets

[[affiliation-cnclprinces|Council of the Princes]]
: where the house sits

[[affiliation-khzrncnfdrtn|Tellumi Confederation]]
: the seven houses together

[[place-kulsamtnhr|Kulsamtenhur]]
: the black peak, the house's peak
