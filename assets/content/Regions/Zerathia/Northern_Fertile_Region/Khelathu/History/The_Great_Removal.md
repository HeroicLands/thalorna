---
shortcode: greatremovl
name: {full: The Great Removal}
type: lore
subType: history
description: "About 2570 ST, under Meqes VI, the older houses were carried out from the river-front of Zu-Gezer to galleries in the necropolis's outer reaches, and the reigning house raised its gold-and-cobalt Way at the head of the death-road."
tags: [history, khelathu]
data:
  culture: khelathiclt
  packFolder: regkhhist
  events:
    - id: removal
      when: ~460
      kind: making
      depth: region
      sources: [lore-garauu, place-zugezer, affiliation-wethur]
      summary: >-
        At the height of his house's power, Meqes VI orders the mummies and grave-goods of the older houses lifted from the river-front of Zu-Gezer and rehoused in galleries farther out, and raises the house's own Way, in white stone, gold leaf and cobalt, at the head of the death-road.
      standing: attested
      where:
        locus: [place-zugezer]
        reach:
          - place: place-galezkara
            how: the first Way a procession meets from the water is the reigning house's, in plain view of the Great Temple
            knowledge: named
      who:
        - {ref: affiliation-empireakhlth, role: actor}
        - {ref: affiliation-wethur, role: instrument}
      accounts:
        - by: affiliation-empireakhlth
          says: >-
            The kings of old were lifted with every rite and set down with every rite, and the house that did it stands at the head of the road, as a house should.
          agrees: full
          withholds: what was not reburied
        - by: affiliation-wethur
          says: >-
            A king moved is a king moved, however well it is done. The rites were said, the work is sound, and the priesthood does not say the thing was well done.
          agrees: partly
          withholds: how many of the embalmers refused the task
      unresolved:
        - which of the older houses were rehoused whole and which in part
        - whether the house meant to follow its predecessors outward in its turn
    - id: meqesvi
      when: 449
      kind: accession
      depth: region
      sources: [lore-akhhsmeqes]
      summary: >-
        Meqes VI takes the throne in 2559 of the count and reigns twenty-seven years, the longest reign of his house to that point and the height of its power.
      standing: attested
      where: {locus: [place-aukhelathrgq]}
      who: [{ref: affiliation-zumeku, role: actor}]
---

A keeper-priest in [[place-zugezer|Zu-Gezer]] stops at the first great gate the death-road meets after the water, and says to the new apprentice behind him: "Look up at the white stone. Now ask yourself who stood here before it." The question has an answer, and the necropolis does not volunteer it.

## The Order

[Meqes VI]{.name data-type="being/npc"} took the throne in 2559 ST (449 AF) and reigned twenty-seven years, the longest reign of his house to that point and the one at the height of its power. About 2570 ST (460 AF), in the eleventh year of his reign, he ordered the Great Removal.

By old custom each new house raised its Way farther out toward the sunset than the last, so the oldest houses lay nearest the river. Strong houses had been moving their predecessors before this, and each such Removal is remembered as either the height of glory or the height of hubris. Meqes VI proposed to do it on a scale no Gar-Au had attempted. His own house had spent its first generations at the frontier of the necropolis, and he did not intend that it should spend its last there. He ordered the oldest houses on the river-front carried outward, the ground cleared, and [The Way of Zu'Meku]{.name data-type="place/site"} raised at the head of the death-road, where the first thing a procession meets from the water is the reigning house's own work.

## The Work

The restoration guilds of Zu-Gezer did the lifting. The mortuary priesthood of [[affiliation-wethur|Weth'ur]], which answers for every dead person receiving proper preparation, supervised it, and the Gar-Au's decree named the rites that must be said at each tomb-mouth and again at the new gallery. Each king was lifted with his grave-goods, carried out beyond the last of the Ways, and set down in a gallery built for the purpose, with his name cut over the door in the order the old Way had kept. [Zu'Amqeletu]{.name data-type="affiliation/lineage"}, the house that had opened the first Way at the Crossing, was carried out with the rest ([[lore-crossmound|the Crossing to the Mound]]).

The cursed Way of the struck house stood four crossing-roads back from the river and was not touched. The curse upon it forbids the touch of any tool, and no decree of the Gar-Au removes it.

## The Result

The new Way is dressed in white stone, gleaming with gold leaf and polished bronze, and inlaid with the deep cobalt blue the Khelathi prize above every other color. It is still lengthened with each royal burial. The Removed Kings lie in galleries at the necropolis's outer reaches, where the endowments that were to pay for their restoration have lapsed with the houses that gave them ([[place-removedkings|the Galleries of the Removed Kings]]).

## What It Left {#what-it-left}

- **The Way of Zu'Meku.** The showpiece of the necropolis, at the head of the death-road.
- **The Galleries of the Removed Kings.** Under-guarded and dusty, the one reach of the royal necropolis where robbers regularly work.
- **A standing argument.** Whether the Removal was the height of glory or the height of hubris, which the court answers as glory.
- **A map.** The guild that moved the kings kept a record of what it carried and what it did not, and the descendants of an old house sometimes ask for it.

## See Also {#see-also}

[[place-removedkings|The Galleries of the Removed Kings]]
: where the removed houses lie

[[place-zugezer|Zu-Gezer]]
: the royal necropolis

[[lore-childfloods|The Child of Three Floods]]
: the founding of the house that ordered it

[[lore-akhhsmeqes|The House of Meqes]]
: the age
