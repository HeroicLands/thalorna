---
shortcode: gldbrdshmlr
name: {full: Guild Board of Shamular, demonym: Shamularian}
type: affiliation
subType: polity
description: "The heads of the guild families who govern the merchant town of Shamular on Milazun from the guild hall on its market square, and keep the seals of the island's still-houses through their Warden of the Seals."
data:
  lang: taru
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      The guild families of the town govern it: the heads of the perfumers', still-house factors', honey merchants' and shipping houses sit on the board under a First of the Board who keeps the seal, and a Warden of the Seals keeps the mark of every still-house on Milazun.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          A resident struck from the town's register by its guild families, with no charter, protection or standing.
      - level: 1
        title: Resident
        description: >-
          Lives in Shamular under its guild families.
      - level: 2
        title: Freeman
        description: >-
          Enrolled in the town's register, free to keep a shop or stall and to buy and sell on the square.
      - level: 3
        title: Licensed House
        description: >-
          Head of a house holding one of the town's licenses to sell attar, perfume, honey or freight, and with it a vote for the board.
    offices:
      First of the Board:
        description: >-
          Held by a Licensed House who sits as a Member of the Board, elected by the board for a term of four years. Presides over the board and holds the town's seal.
        heldBy: 3
      Member of the Board:
        description: >-
          Held by a Licensed House, elected by the licensed houses of one of the town's trades. Sits on the Guild Board for that trade.
        heldBy: 3
      Warden of the Seals:
        description: >-
          Held by a Freeman named by the board. Keeps an impression of every still-house seal on Milazun and compares any seal brought to the guild hall against it.
        heldBy: 2
      Harbormaster:
        description: >-
          Held by a Licensed House named by the board. Keeps the quay and collects the dues on every flask and jar loaded there.
        heldBy: 3
  seat: shamular
  population: {actual: null}
  territorial_population: {actual: 12000}
  economy: []
  lore: [humanflk]
  parents: [yamuzel]
  relations: {}
  packFolder: taruzel
sohl: {system: {commonSkills: [taruzelilng]}}
---

The **Guild Board of Shamular** is the body of the guild families of [[place-shamular|Shamular]], the merchant town of [[place-milazun|Milazun]] in the [[place-taruzelrgn|Taruzel Region]]. It meets in the guild hall on the market square, a cool stone building behind a garden of plane trees, and its business is the scent trade of the whole island: who may sell attar on the square, what a flask pays at the quay, and whether a seal is what it claims to be.

## The Members

Nine members sit on the board, elected every four years by the licensed houses of the town's trades. The perfumers hold three seats, the still-house factors two, the honey merchants two and the shipping houses two. One of the perfumers' seats goes with the oldest perfumer's license on the square, and the holder of that license sits on the board without an election: this term it is [[being-kdmyqbsn|Kadumuya Kubasuni]], who attends when she remembers. The First of the Board is [[being-lmrndmni|Lamiran Dammuni]], a smooth, unhurried moneylender of fifty-five who sits for the still-house factors, because his house lends to the still-houses against the coming harvest and is counted among them. The Warden of the Seals, [Meraza Latari]{.name data-type="being/npc"}, is an officer of the board and not a member of it, and she has no vote.

## What the Board Does

The board licenses the perfumers, the attar sellers and the honey merchants of the square, sets the dues at the quay by the flask and the jar, and keeps the town's register. It answers to [[affiliation-yamuzel|Yamuzel]] for the city-state's dues and sends them across to Khamisar twice a year. Through its Warden of the Seals it keeps an impression of every still-house's seal on the island, and the board's ruling on a broken or false seal is the ruling every buyer in the islands accepts: a seal-breaker it finds is put out of the town and struck from its register.

## Current Situation {#present}

The board's quarrels are about seals and a seat. Someone has bought up the late debts of [[being-kdmyqbsn|Kadumuya Kubasuni]], whose license carries the perfumers' unelected seat, and has not yet presented them. A strongbox locked by [[being-tndnhlrn|Tanadan Helaruni]] was opened in the night without a mark on the lock, and its owner has told the board the locksmith must have kept a key. Attar sold in Besikar under a still-house's seal has been found cut, and a flask has been brought to [Meraza Latari]{.name data-type="being/npc"} whose seal matches no mark in her drawers.

## History {#history}

The board has governed Shamular's scent trade from the guild hall on the square for as long as the still-houses of Milazun have sealed their flasks. Its seats are held by the guild families of the town's trades, and the oldest perfumer's license on the square has carried a seat without election. Lamiran Dammuni's house has lent to the still-houses against the harvest for three generations, and Tanadan Helaruni has made the town's strongbox locks for twenty years.

## Hooks {#hooks}

- **The lock.** [[being-tndnhlrn|Tanadan Helaruni]] wants his name cleared before the board rules on the opened strongbox.
- **The unmatched seal.** The Warden of the Seals wants a party to learn where the flask with the unknown seal was bought, before the buyer from Besikar tells the other perfumers of the city.

## See Also {#see-also}

[[place-shamular|Shamular]]
: the town the board governs

[[place-milazun|Milazun]]
: the island and its still-houses

[[affiliation-yamuzel|Yamuzel]]
: the city-state the island belongs to

[[place-taruzelrgn|Taruzel Region]]
: the region
