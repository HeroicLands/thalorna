---
shortcode: gldbrdshrmn
name: {full: Guild Board of Sharimun, demonym: Sharimunian}
type: affiliation
subType: polity
description: "The seven guild masters who govern the port town of Sharimun from the guild hall on its harbor square, keep its beacon and its magistrates' bench, and leave the Confederation's court across the square to the Arbitrators."
data:
  lang: taru
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      Seven masters, one for each seat the town's guilds hold, govern the town under a First of the Board who keeps its seal; the board's magistrates judge the town's own cases, and its Keeper of the Beacon keeps the fire over the narrows.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          A resident struck from the town's register by its guild government, with no charter, protection or standing.
      - level: 1
        title: Resident
        description: >-
          Lives in Sharimun under its guild government, without its freedom.
      - level: 2
        title: Freeman
        description: >-
          Enrolled in the town's register, free to trade in its markets and to plead before its magistrates.
      - level: 3
        title: Master
        description: >-
          A master of one of the town's guilds, with a voice in choosing the guild's member of the board.
    offices:
      First of the Board:
        description: >-
          Held by a Master who sits as a Member of the Board, elected by the board for a term of three years. Presides over the board and holds the town's seal.
        heldBy: 3
      Member of the Board:
        description: >-
          Held by a Master, chosen by the masters of one of the town's guilds. Sits on the Guild Board for that guild.
        heldBy: 3
      Keeper of the Beacon:
        description: >-
          Held by the Master who sits on the board for the harbor. Keeps the beacon on the headland lit every night of the sailing season and pays for its fuel from the harbor dues.
        heldBy: 3
      Harbormaster:
        description: >-
          Held by a Master named by the board. Keeps the harbor, the mole and the quarry quay, and collects the dues on every hull that ties up.
        heldBy: 3
      Magistrate of the Board:
        description: >-
          Held by a Master named by the board. Hears the town's debts, thefts and brawls, and sentences to fines, flogging or the arena.
        heldBy: 3
  seat: sharimun
  population: {actual: null}
  territorial_population: {actual: 30000}
  economy: []
  lore: [humanflk]
  parents: [besikar]
  relations: {}
  packFolder: taruzel
sohl: {system: {commonSkills: [taruzelilng]}}
---

The **Guild Board of Sharimun** is the guild government of [[place-sharimun|Sharimun]], the port town on the south-western cape of [[place-qalirel|Qalirel]] in the [[place-taruzelrgn|Taruzel Region]]. It meets in the guild hall on the harbor square, across the square from the [Khurutun]{.name data-type="place/site"}, where the Arbitrators of the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]] hear their cases. The board has no say in that court and wants none, and it lives well on the merchants the court brings to the town.

## The Members

Seven masters sit on the board, each chosen by the masters of the guild whose seat he holds. The quarry masters hold two seats and the [Glassworkers' Guild of Sharimun]{.name data-type="affiliation/guild"} one. The harbor, the chandlers and oil-sellers, the teamsters and the [Gladiators' Guild of Sharimun]{.name data-type="affiliation/guild"} hold one each. The [Litigants' Guild]{.name data-type="affiliation/guild"} holds no seat, because its business is with the Arbitrators across the square.

The First of the Board is [[being-qdrmbshrni|Qadurum Basharuni]], a quarry master of sixty whose house cuts the largest terrace on the hill. He is in the second year of his term, and the quarry seats vote with him. The member for the harbor is [Belgina Sinnuni]{.name data-type="being/npc"}, Keeper of the Beacon, the one member who climbs to the headland every evening and the one most often outvoted. The board names the Harbormaster and the magistrates from among the town's masters, and the magistrates sit on the bench in the guild hall's lower room every morning but the last day of the week.

## What the Board Does

The board keeps the town's register, sets the harbor dues and pays for the beacon's fuel out of them, licenses the inns and lodging-houses on the square, and pays the quarrymen of the town watch. Its magistrates judge the town's own cases, and the sentence to the arena is theirs to give. A guild that wants a new charter, a merchant who wants a stall on the square and a stranger who wants to stay past a month all apply to the board, in writing, through its clerk.

## Current Situation {#present}

The board lives well on the Arbitrators' session and argues over the arena. A young furnace-hand has been sentenced to the arena by one of its magistrates for a theft his mother swears he did not commit, and the Gladiators' Guild collects him at the end of the month. The arena's champion, [[being-nbrnfsnn|Niburan Fusanuni]], who came into it as a convict, wants to know who paid the man who accused him. [[being-qdrmbshrni|Qadurum Basharuni]] is in the second year of his term and the quarry seats vote with him. [Belgina Sinnuni]{.name data-type="being/npc"}, the Keeper of the Beacon, is the member most often outvoted, and across the narrows the Strait Fortress readies its wall for the Fleet Review.

## History {#history}

Sharimun's guilds have governed the town from their hall on the harbor square while the Confederation's Arbitrators hear their cases across it in the Khurutun, and the board has kept out of that court. It has paid for the beacon's fuel from the harbor dues every sailing season, and Belgina Sinnuni has kept the fire for eleven of them. Niburan Fusanuni was sentenced to the arena from the quarry terraces, fought five years for his freedom, and fights now as a free man.

## Hooks {#hooks}

- **The sentence.** The furnace-hand's mother asks a party to prove her son innocent before the Gladiators' Guild collects him, and [[being-nbrnfsnn|Niburan Fusanuni]] offers to help.
- **The accuser.** Niburan wants a party to learn what the man who accused him was paid, and by whom.

## See Also {#see-also}

[[place-sharimun|Sharimun]]
: the town the board governs

[[affiliation-besikar|Besikar]]
: the city-state that holds Qalirel and the town

[[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the confederation whose Arbitrators sit in the town

[[place-taruzelrgn|Taruzel Region]]
: the region
