---
shortcode: kingdmtrgd
name: {full: Kingdom of Targud, nord: [targud]}
type: affiliation
subType: polity
description: "Sparsely-peopled northern Nordmen kingdom of deep forests and tundra borderlands—hunters, trappers, and fur-traders whose loyalty to the Asguardian gods is as cold and unbending as the country itself."
data:
  templatePriority: null
  english: {demonym: "Targudian", reading: "tar-GOO-dee-un"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: Hereditary monarchy with a ting (assembly) tradition.
    ranks:
      - level: 0
        title: Niding
        lore: nidingrnk
        description: >-
          Cast beyond the ting's protection for an offense no wergild settles: killing him draws no penalty, and any hall that shelters him answers to the assembly for it.
      - level: 1
        title: Thrall
        lore: thrallrnk
        description: >-
          Owned outright rather than born free, owing his master labor itself rather than rent, and barred from bearing arms or being heard at the ting.
      - level: 2
        title: Lidmadur
        lore: lidmadurrnk
        description: >-
          Free but answering through a following rather than a clan—a freed thrall still bound to his former master, a hall-less dreng, or a settled outsider—so his word carries no weight on the assembly's floor.
      - level: 3
        title: Bundi
        lore: bondirnk
        description: >-
          Holds his own odel land by inheritance rather than a lord's grant, bears arms, and speaks at the ting—and in Targud answers as well the rotating fort-duty the Grukar frontier lays on every free farmer in his turn.
      - level: 4
        title: Hringberi
        lore: hringberirnk
        description: >-
          Given a named seat by a hall—at the lord's table, the high seat, or the door nearest the fell—and heard before a common bundi when the hall is deciding.
      - level: 5
        title: King
        lore: konungrnk
        description: >-
          Chosen from the royal clans and acclaimed at the ting, holding the realm on the assembly's continuing consent; that same assembly can refuse to hand his arm-ring back.
    offices:
      Jarl:
        description: >-
          Holding a named province of the king, commanding its levies and answering for its dues. Held by a Hringberi.
        heldBy: 4
      Hersvald:
        description: >-
          Answers for a named district, leading its men to the muster and speaking for them at the ting. Held by a Bundi or a Hringberi.
        heldBy: 3
      Lawspeaker:
        description: >-
          Keeper of the law in memory, who recites it at the assembly and declares what it is. Held by a Bundi or a Hringberi.
        heldBy: 3
      Hirvstjori:
        description: >-
          The king's marshal, commander of his household men and master of the muster. Held by a Hringberi.
        heldBy: 4
      Buvordur:
        description: >-
          Steward of a royal estate, answerable for its yield and for the king's rights within it; the same office seats the hall's honored old at Veturnetur. Held by a Hringberi.
        heldBy: 4
      Hringvordur:
        description: >-
          Keeper of the rings the king gives, his tribute and the silver of his hall. Held by a Hringberi.
        heldBy: 4
      Merkberi:
        description: >-
          Bearer of the king's standard in battle, a post of the highest honor and shortest life. Held by a Hringberi.
        heldBy: 4
      Skald:
        description: >-
          Court poet, whose verse is the realm's memory and whose praise or scorn makes reputations; the standing behind the post belongs to the Skalds' Circle. Held by a Hringberi.
        heldBy: 4
      Hirvman:
        description: >-
          Sworn man of the king's household troop, fed at his table and bound to his person, and raised by that oath to Hringberi. Held by a Hringberi.
        heldBy: 4
      Landvordur:
        description: >-
          The king's reeve in a district, collecting his dues and holding his courts. Held by a Hringberi.
        heldBy: 4
      Skipstjori:
        description: >-
          Master of a ship, commanding her crew at sea and answering for her in the levy. Held by a Bundi or a Hringberi.
        heldBy: 3
      Harbor-reeve:
        description: >-
          Keeper of a haven, collecting its tolls and adjudicating disputes on its wharves. Held by a Bundi or a Hringberi.
        heldBy: 3
  seat: tvalgard
  population: {actual: 300000}
  territorial_population: {actual: 300000}
  economy: [lore-vylrncrncy, lore-bartercnmy, lore-kinhalcrdt]
  lore: [nordheimnclt]
  parents: []
  relations:
    asguardian: aligned
    kngdmnrdhm: unaligned
    kingdomlgn: unaligned
    kingdmnrgd: unaligned
    kngdmvthgrd: unaligned
  packFolder: targud
  events:
    - id: skruldmil1
      when: ~448
      kind: accession
      depth: local
      sources: [lore-trgdahstry]
      summary: >-
        Skruldmil I takes the crown of Targud. He raises the first eastern watchtowers, and reigns until about 476.
      standing: attested
    - id: skruldmil2
      when: ~524
      kind: accession
      depth: region
      sources: [lore-burningeast, place-tvalgard]
      summary: >-
        Skruldmil II takes the crown of Targud. In his reign the Grukar horde burns the east, and in 533 he moves the hall to Tvalgard and orders every bundi onto the wall in turn. He reigns until about 550.
      standing: single-source
    - id: braldmil1
      when: ~550
      kind: accession
      depth: region
      sources: [lore-trgdahstry, place-driskborg]
      summary: >-
        Braldmil I, the son of Skruldmil II, takes the crown of Targud. He raises Draskborg and the beacon line on the burned ground, and reigns until about 578.
      standing: single-source
    - id: skruldmil3
      when: ~606
      kind: accession
      depth: local
      sources: [lore-trgdahstry]
      summary: >-
        Skruldmil III takes the crown of Targud, the first of the three kings who hold Tvalgard from 606. He reigns until about 620.
      standing: attested
    - id: thraldvir
      when: ~620
      kind: accession
      depth: local
      sources: [lore-trgdahstry]
      summary: >-
        Thraldvir, the son of Skruldmil III, takes the crown of Targud. His reign, which ends about 627, is the shortest in the line.
      standing: single-source
    - id: braldmil2
      when: 627
      kind: accession
      depth: region
      sources: [being-brldmldrskrk, lore-trgdahstry]
      summary: >-
        Braldmil Driskaruk is acclaimed king of Targud after the short reign of Thraldvir, the third king in a hard run of years. He is the present king.
      standing: attested
      who: [{ref: being-brldmldrskrk, role: ruler}]
sohl: {system: {commonSkills: [nordmalng]}}
---

## Overview

Targud skalds sing a last stand as often as a victory, because the wall sees both. A bundi who comes in to [[place-tvalgard|Tvalgard]] for his first weeks on it hears the last stands first.

The Kingdom of Targud holds the land of [[place-targud|Targud]], on the eastern edge of the [[place-nrdlndsrgn|Nordlands]], and about 300,000 people live under its crown. It is the most militaristic of the five kingdoms, its whole culture shaped by the need to defend against raids and incursions by the [[lore-grukarfolk|Grukar Folk]], and an outsider knows it for the Grukar frontier and the forts that rotate their duty along it. Its warriors are hardened by constant frontier warfare, and its fortified settlements are built for survival first and comfort second.

## How Targud Is Ruled

Targud is a monarchy with a ting, as its sister kingdoms are, and its king holds the realm on the assembly's consent. He keeps his hall at Tvalgard, on the last defensible ridge before the burned ground, because the frontier is where a king of Targud has to be seen. Three [[lore-jarlrnk|jarls]]' seats stand behind the king's on [[place-domsey|Domsei]].

Under the king, a jarl holds a province by his grant, a [[lore-hersvaldrnk|hersvald]] answers for a district by its consent, and a bundi holds his odel land by inheritance. A bundi of Targud owes something the other kingdoms' farmers do not: the rotating fort-duty the frontier lays on every free farmer in his turn.

The forts are the kingdom's whole system of defense, and they have been since 533, when the Grukar horde reached the old royal hall at [[place-nulthgard|Nulthgard]] and the king who fell back to Tvalgard ordered every bundi onto the wall in turn ([[lore-burningeast|The Burning of the East]]). A network of frontier forts is manned by warriors who serve rotating duty, and the rotation is mustered through Tvalgard. Every able-bodied person in the kingdom therefore has combat experience, and nobody in Targud reaches middle age without having stood the wall at least once. A farmer walks in, stands his weeks, and goes home to land his neighbors have minded.

## The Royal Line

Targud's kings come from the [Driskaruk]{.name data-type="affiliation/lineage"}, whose name says they hold the crown as a charge kept against something, and the something has always been the east. They held their hall at Nulthgard until 533 and have held it at Tvalgard since.

### Reigns

| King                                         | Reign                                                  | Remembered for                                                                              | Source                                               | Standing      |
| -------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------- |
| Not recorded                                 | from the acclamations, around 180 to 210, to about 448 | Targud's first king and the kings after him are not named                                   | [[lore-nordfirstsit\|The First Sitting on Domsei]]   | —             |
| [Skruldmil I]{.name data-type="being/npc"}   | about 448 to 476                                       | Raised the first eastern watchtowers                                                        | [[lore-trgdahstry\|Histories and Legends of Targud]] | attested      |
| Not recorded                                 | about 476 to 524                                       | —                                                                                           | —                                                    | —             |
| [Skruldmil II]{.name data-type="being/npc"}  | about 524 to 550                                       | Lost the east to the Grukar horde, moved the hall to Tvalgard and founded the fort-rotation | [[lore-burningeast\|The Burning of the East]]        | single source |
| [Braldmil I]{.name data-type="being/npc"}    | about 550 to 578                                       | Raised [[place-driskborg\|Draskborg]] and the beacon line on the burned ground              | [[lore-trgdahstry\|Histories and Legends of Targud]] | single source |
| Not recorded                                 | about 578 to 606                                       | —                                                                                           | —                                                    | —             |
| [Skruldmil III]{.name data-type="being/npc"} | about 606 to 620                                       | The first of three kings in a generation                                                    | [[lore-trgdahstry\|Histories and Legends of Targud]] | attested      |
| [Thraldvir]{.name data-type="being/npc"}     | about 620 to 627                                       | His son, whose reign was the shortest in the line                                           | [[lore-trgdahstry\|Histories and Legends of Targud]] | single source |
| [[being-brldmldrskrk\|Braldmil Driskaruk]]   | from 627                                               | The present king                                                                            | [[lore-trgdahstry\|Histories and Legends of Targud]] | attested      |

Three kings in a generation is a hard run for a kingdom with three seats on Domsei, and the court at Tvalgard has learned to watch the men who stand closest to the present king. Braldmil II takes advice from his jester and denies it in public.

## The Frontier and the People

Life in Targud is defined by its eastern frontier. The Grukar are a daily reality, and raids come with the seasons, so Targud's people live with one hand on a weapon at all times. That makes the kingdom grimmer and more fatalistic than the other [[lore-nordheimnclt|Nordmen]] kingdoms. They are hunters, trappers and fur-traders in deep forest and tundra, and they worship the war-gods of the [[affiliation-asguardian|Asguardian Pantheon]] with particular fervor. Their skalds sing heroic last stands and glorious defeats as often as victories.

## What the Watch Knows

Targud's grim reputation hides one distinction: it is the kingdom with the most knowledge of the Grukar. The watch knows their castes, their watch paths and the places where nests divide, and none of it came from trade. It came from patrols and survivors. A border lord of Targud buys no peace from a nest and pays no ransom to one: the watch knows that a nest's Sha sells a season of quiet and keeps it only while it pays the nest, and that the forts hold longer than any season it sells. [[lore-trgdahstry|Histories and Legends of Targud]] keeps the frontier's memory, including the sword said to be bound behind the king's seat at Tvalgard.

## Relations

Targud lives with one fixed enemy, the Grukar of its own eastern border. They are no part of [[place-grkrhlmrgn|Grukarholm]], whose country lies far to the southwest beyond Malagna and Norgaad. Targud's dealings with the other four kingdoms are those of an equal at the table on Domsei: the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], the [[affiliation-kingdomlgn|Kingdom of Malagna]], the [[affiliation-kingdmnrgd|Kingdom of Norgaad]] and the [[affiliation-kngdmvthgrd|Kingdom of Vithgard]] stand neither with Targud nor against it.

## Commerce and Currency

Targud strikes no coin. Where a deal is made in money, the money is [[lore-vylrncrncy|Vilérian]] (Solden, Ardin and Bit), and no chapter of [[affiliation-danvar|the Danvar]] operates in the Nordlands. Vilérian paper is _not_ honored: a traveler's note or any other paper instrument has to be turned into coin before it crosses the border. Anything larger than a purse can carry moves by [[lore-bartercnmy|barter]] in furs, sealskins, smoked meat, ale and iron tools, and by the running obligations of [[lore-kinhalcrdt|hall credit]], which have no connection to the Vilérian banking houses.

## Current Situation {#present}

Targud is a kingdom on the wall. Raids from the Grukar come with the seasons, the frontier forts are manned by warriors on rotating duty mustered through [[place-tvalgard|Tvalgard]], and every free farmer takes his turn and goes home to land his neighbors have minded. Nobody in the kingdom reaches middle age without having stood the wall.

The crown has changed hands often of late, a hard run for a kingdom with three seats on [[place-domsey|Domsei]]. Braldmil II holds it now, and the court at Tvalgard watches the men who stand closest to him. He takes advice from his jester and denies it in public.

The watch holds knowledge of the Grukar that comes from patrols and survivors, and a border lord buys no peace from a nest and pays no ransom to one, because what a nest's Sha sells lasts only while it pays the nest. With the other four kingdoms Targud deals as an equal at the table on Domsei, and the one enemy it keeps is the one on its own border.

## History {#history}

Targud acclaimed its king in the generation of the acclamations, around 180 to 210, and the [Driskaruk]{.name data-type="affiliation/lineage"} kings held their hall at [[place-nulthgard|Nulthgard]] from then until 533. Skruldmil I, about 448 to 476, raised the first eastern watchtowers.

In 524 a Grukar colony beyond the eastern border raised a horde and drove it at the eastern farms, and in 533 the horde reached Nulthgard. The king's hirv and the bundi of the eastern districts held the ford at [[place-dvulgvangur|Dvulgvangur]] for three days so that the steadings behind them could empty west, and about eight hundred of them died there ([[lore-burningeast|The Burning of the East]]). Skruldmil II, about 524 to 550, moved the hall to [[place-tvalgard|Tvalgard]] and ordered every bundi onto the wall in turn, which is the fort-rotation the kingdom keeps. About 560 Braldmil I raised the fort at [[place-driskborg|Draskborg]] and a line of beacons across the burned ground, so that a raid seen on the frontier is known at Tvalgard the same night. The sword Vrellbrandur is said to predate the burning and to hang bound behind the king's seat at Tvalgard ([[lore-trgdahstry|Histories and Legends of Targud]]).

Braldmil II has held the crown since 627, after the short reign of Thraldvir.

## See Also

[[place-targud|Targud]]
: the land the kingdom holds

[[place-tvalgard|Tvalgard]]
: the seat and the king's hall

[[lore-trgdahstry|Histories and Legends of Targud]]
: the kingdom's remembered past

[[place-grkrhlmrgn|Grukarholm]]
: the Grukar country far to the southwest, apart from the eastern enemy

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kngdmvthgrd|Kingdom of Vithgard]]
: the sister kingdoms

[[affiliation-asguardian|Asguardian Pantheon]]
: the Ten of the north
