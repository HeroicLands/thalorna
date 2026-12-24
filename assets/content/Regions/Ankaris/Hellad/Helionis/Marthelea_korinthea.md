---
shortcode: korinthea
name: {full: Marthelea, demonym: Marthelean}
type: affiliation
subType: polity
description: "City-state of Helionis governed by an oligarchy of wealthy patron families."
data:
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: "Oligarchy of wealthy patron families governing through a council, beside the judges of the Temple of Árdavon, who keep the city-state's law."
    ranks:
      - level: 0
        title: Átimor
        description: "Stripped of civic honor by the courts: barred from the assembly, the agorin and the temples, though still living among those who barred him."
      - level: 1
        title: Slave
        description: "Owned outright, with no standing before the law except through an owner."
      - level: 2
        title: Freedman
        description: "Manumitted, working and trading in the city-state, and barred from the assembly for life."
      - level: 3
        title: Sojourner
        description: "A resident foreigner, taxed and liable to the levy, with no vote and no right to own land."
      - level: 4
        title: Citizen
        description: "Of the citizen body by descent, voting in the assembly and serving in the militia. A citizen is not yet a member of the council."
    offices:
      "High Judge of the Temple":
        description: "Held by a Citizen who is a judge of Árdavon. Regional head of the judges of the Temple of Árdavon, serving beneath the Volsarnor, the faith's one High Judge; consulted by the council on law and civic honor, and his judgment on a dispute is final in most cases."
        heldBy: 4
      "Judge of Árdavon":
        description: "Held by a Citizen who is a priest of Árdavon; priesthood and civic office are held together, and the judgeship is a magistracy. Says what the council's rules mean when two people disagree about them."
        heldBy: 4
      Councilor:
        description: "Held by a Citizen, chosen by lot for one year and never twice. Member of the Council of Marthelea, which prepares the assembly's business."
        heldBy: 4
      Magistrate:
        description: "Held by a Citizen, elected or allotted for a year. Officer of the city-state's markets, walls, treasury or courts, audited at the end of the year."
        heldBy: 4
      Arsir:
        description: "Held by a Citizen, for a year. Presiding magistrate, who gives the year his name and hands it back."
        heldBy: 4
      Strátimor:
        description: "Held by a Citizen, elected without limit of terms. Commander of the forces of Marthelea by land and sea, the one officer the citizens elect rather than allot."
        heldBy: 4
  seat: korinthea2
  population: {actual: 160000}
  territorial_population: {actual: 160000}
  settlements:
    - settlement: Therispedhon
      polity: affiliation-korinthea
      location: place-helionis
      type: village
      fortification: none
      stronghold: null
      population: {actual: 900}
      market: local
      notes: "Reaping Plain. A village of valley farms whose grain goes to the market of Marthelea."
    - settlement: Elaisthornos
      polity: affiliation-korinthea
      location: place-helionis
      type: village
      fortification: none
      stronghold: null
      population: {actual: 720}
      market: local
      notes: "Olive Ridge. A village of olive terraces on a ridge above the valley of Marthelea."
    - settlement: Holkhea
      polity: affiliation-korinthea
      location: place-khaddaria
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 460}
      market: local
      notes: "Furrow Place. A palisaded village of plowland on the paved road to Hadrithon, whose oxen and grain the marauders of the road prey on."
    - settlement: Kafelea
      polity: affiliation-korinthea
      location: place-khaddaria
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 380}
      market: local
      notes: "Smoke Place. A palisaded village below Sufanos, under its yellow smoke, whose men cut the sulfur."
  economy: []
  lore: [humanflk]
  parents: [ctysttshlns]
  relations: {arldnpnthn: aligned}
  packFolder: helionis
sohl: {system: {commonSkills: [helonclng]}}
---

## Overview {#overview}

The [Council of Marthelea]{.name data-type="affiliation/governmental"} consults the [[place-tmplrdvn|Temple of Árdavon]] on matters of law and civic honor before it acts. The council is the visible government of a city-state of about 160,000 people, held by an oligarchy of its wealthy patron families, and the temple's judges sit beside the families who rule it, in the service of a god of order and justice. [[place-korinthea2|Marthelea]], with 5,000 of the people, is the seat.

Government
: oligarchy of wealthy patron families, working through a council

Patron deity
: [[lore-ardavondty|Árdavon]], god of order and justice

High Judge of the Temple (regional rank)
: [[being-dumarsrfrs|Dumares Rafiros]]

## Who Decides

Two bodies share the work. The council governs. Its members are citizens chosen by lot for one year and never twice, and it prepares the business of the assembly, which is sovereign in form. Audited magistrates, an elected strátimor and an arsir who names the year serve beside it. Most Helionite city-states keep the same assembly, council and offices. The temple judges. A priest-judge of [[affiliation-ardavon|Árdavon]] explains the division in a sentence: "The council writes the rules, and the temple says what they mean when two men disagree about them."

The High Judge of the Temple, [[being-dumarsrfrs|Dumares Rafiros]], holds a regional rank beneath the Volsarnor, the one High Judge of the [[affiliation-ardavon|Faith of Árdavon]], who sits in the [[place-provenzrgn|Provénzia Region]]. He is consulted by the council on law and civic honor, and his judgment on a dispute is final in most cases. The Patriarchate of the temple is an ancient honorary title that no one now holds, and he answers to it nominally, as to a tradition. Being a judge of Árdavon is a civic office in Marthelea, in line with the Helionite habit of holding priesthood and magistracy together. The temple has kept the city-state's law since 327 BF, when its assembly lost its standing after [[lore-heladturnedwrk|the Turned Working]] (the battle on [[place-sourplain|the Sour Plain]]) and the first High Judge of the temple at Marthelea, [Nomason]{.name data-type="being/npc"}, took the law into the temple's keeping; the present High Judge sits in an unbroken line from him.

The assembly still meets, votes and keeps its name, and in form it is sovereign. In practice it answers to the temple. The temple's judges try every case of civic honor, and a citizen who opposes the temple may one day face its court. When the assembly passes a measure, the temple decides what the measure means.

## Standing and Relations

Marthelea keeps the common Helionite ranks. A citizen by descent ranks above a sojourner, who pays tax without a vote. The lowest rank is the átimor, a man the courts have stripped of civic honor, and in Marthelea the temple is the court that tries honor. The temple's god, Árdavon, belongs to the [[affiliation-arldnpnthn|Aureldian pantheon]], and Marthelea is aligned with that pantheon. Its [[skill-helonclng|Helonik tongue]], its gods and its festivals are the ones the other six city-states keep.

## Current Situation {#present}

The temple is built of marble from [[place-hadrithon|Hadrithon]], and the dyers and fire-makers buy alum and sulfur from [[place-sufanos|Sufanos]]. These are the city-state's two hinterland towns, out of the twelve that the Helionite city-states hold. Marauders take the oxen and grain on Hadrithon's road, and a following of [[affiliation-blackflame|the Black Flame]] keeps a shrine at Sufanos. The council and the temple's High Judge divide the work of rule between them.

## History {#history}

In 327 BF, in the eighth year of the [Vilérian Republic]{.name data-type="affiliation/polity"}'s war, a Marthelean mage-warlord broke a legion on the western road with the war's greatest working, and when the [Dragon Riders]{.name data-type="affiliation"} came over the field the working turned back through the Marthelean citizen levy drawn up behind him and killed it in its ranks ([[lore-heladturnedwrk|the Turned Working]]). The plain is [[place-sourplain|the Sour Plain]]. Marthelea opened its gates to the legion without a siege, its assembly lost its standing, and [Nomason]{.name data-type="being/npc"}, the first High Judge of the temple at Marthelea, took the city-state's law into the temple's keeping, where it stays. The assembly kept its seat and its name. Since then it has been sovereign in form and has answered to the temple in practice.

## See Also {#see-also}

[[affiliation-ctysttshlns|City-States of Helionis]]
: the seven city-states and how they are governed

[[place-helionis|Helionis]]
: the region

[[place-korinthea2|Marthelea]]
: the town itself

[[place-sufanos|Sufanos]], [[place-hadrithon|Hadrithon]]
: the hinterland towns the city-state holds

[[being-dumarsrfrs|Dumares Rafiros]]
: High Judge of the Temple of Árdavon

[[affiliation-thyrenae|Thirenae]], [[affiliation-pelagora|Pelagora]], [[affiliation-kalydria|Kalidria]]
: the three leading city-states

[[affiliation-theradon|Theradon]], [[affiliation-athenikos|Ghenthos]], [[affiliation-kostaros2|Kostaros]]
: the rest of the seven
