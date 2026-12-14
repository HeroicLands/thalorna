---
shortcode: bethuahist
name: {full: The History of Bethua}
type: lore
subType: history
description: "Bethua from its planting as a Helonik daughter-colony about 650 BF, through twelve centuries under the council of Pelagora, to the war of separation about 535 AF and the Khelathi machinery the free Matriarchy runs on."
tags: [history, bethua]
data:
  packFolder: bethua
  culture: bethuanclt
  events:
    - id: planting
      when: ~-650
      kind: founding
      depth: region
      sources: [lore-daughtercts, affiliation-pelagora, place-bethuargn]
      summary: >-
        Pelagora plants Bethua on the southern shore of the Vilérian Sea and governs it through a council in Pelagora, which appoints the officers who keep its harbor and collect its dues. The colonists bring the Helonik tongue and the faiths of the Aureldian Pantheon.
      standing: attested
      where:
        locus: [place-bethuargn]
        reach:
          - place: place-bethuargn
            how: the matriarchal traditions, the Aureldian worship and the Helonik-descended language of the Matriarchy all date to these years
            knowledge: named
      who: [{ref: affiliation-pelagora, role: actor}]
      unresolved: ["the exact year of the planting, which the record gives as about 650 BF"]
    - id: allied
      when: -314
      kind: treaty
      depth: region
      sources: [lore-heladpelagtrty, affiliation-pelagora, place-bethuargn]
      summary: >-
        Pelagora's assembly votes to treat alone with the Vilérian Republic, and the city keeps its fleet, its walls and its overseas daughter-cities. Bethua stays Pelagora's, as an allied city's colony, through the imperial age.
      standing: attested
      where: {locus: [place-bethuargn]}
      who: [{ref: affiliation-pelagora, role: signatory}]
      follows:
        - event: "lore-daughtercts"
          how: enabled
          note: the colony the treaty leaves in Pelagora's hands is the one planted in the sending out
    - id: separation
      when: ~535
      kind: secession
      depth: region
      sources: [lore-bethuasep, affiliation-mtrrchybth, affiliation-empireakhlth, place-bethura]
      summary: >-
        Bethua fights a war of separation from Pelagora and wins it with Khelathi gold, engineers and loans under the queen Meqes XI. The war ends the colony and begins a patronage that the court at Galezkara keeps up with subsidy and loans.
      standing: attested
      where:
        locus: [place-bethuargn]
        reach:
          - place: place-bethura
            how: the Helonik core of the realm stays beside the Khelathi offices
            knowledge: named
      who:
        - {ref: affiliation-mtrrchybth, role: actor}
        - {ref: affiliation-empireakhlth, role: instrument}
      follows:
        - event: "lore-heladpelagtrty"
          how: enabled
          note: the colony the war ends is the one Pelagora kept under its treaty
      unresolved: [how long the war ran]
    - id: amithena
      when: ~634
      kind: accession
      depth: local
      sources: [being-amithenakrvn, affiliation-sacredcollege, affiliation-zunelas]
      summary: >-
        The Sacred College elects Amithena of House Kervanion Metrissa at forty-five, and the oracle of Zunelas confirms the choice. She has worn the Purple Veil six years in 640 AF.
      standing: single-source
      who: [{ref: affiliation-sacredcollege, role: actor}, {ref: being-amithenakrvn, role: ruler}]
---

Bethua has two histories, one before 535 AF and one after, and the second is built from the first.

## A Daughter of Pelagora

Helionite cities with more sons than land sent colonists over the sea in the centuries after the First Games. About 650 BF Pelagora planted Bethua on the southern shore of the [[place-vylarianse|Vilérian Sea]] and governed it through a council in Pelagora, which appointed the officers who kept its harbor and collected its dues ([[lore-daughtercts|the Daughter-Cities]]). The colonists brought the Helonik tongue and the faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]] with them. The matriarchal traditions, the Aureldian worship and the Helonik-descended language of the Matriarchy all date to this deep colonial past ([[lore-bethuanclt|the Bethuans]]).

The council's rule lasted twelve centuries. In 314 BF, when Pelagora's assembly voted to treat alone with the Vilérian Republic, the city kept its fleet, its walls and its overseas daughter-cities, Bethua among them, and held Bethua as an allied city's colony through the imperial age ([[lore-heladpelagtrty|the Pelagoran Treaty]]).

## The Separation

About 535 AF Bethua fought a war of separation from Pelagora, and won it with Khelathi gold, engineers and loans under the queen Meqes XI ([[lore-bethuasep|the Separation of Bethua]]). The war ended the colony and began a patronage: the court at Galezkara saw in a free Bethua a partner on the southern shore of the sea that kept Helonik and Vilérian ambitions in Midhalión divided, and it has cultivated the Matriarchy since with subsidy and loans.

## The Rebuilding

The peace was built in Khelathi forms, and [[lore-bethuasep|the Separation of Bethua]] tells how the treasury, the water corps and the accounts took them. What the war did not replace was the Helonik core of the realm: its tongue, its faiths and its sacred and clan institutions, which [[place-bethura|Bethura]] keeps beside the Khelathi offices ([[affiliation-mtrrchybth|the Matriarchy of Bethua]]).

## The Privateer War

The Matriarchy is a naval power, and the fleet wages a licensed privateer war on Vilérian shipping that the Khelathi court cannot be accused of ([[affiliation-bethuanflt|the Bethuan Fleet]]). Pelagora, which lost its colony and the right it held for twelve centuries, counts the loss as a debt, and Helionite captains hunt Bethuan privateers on sight.

## The Marches and the Frontier

Bethua claims the [[place-sthmrchsrgn|South Marches]], where herd-clans pay it tribute for grazing rights, and the frontier clans of the Okharik east pay tribute to its authorities on the same terms ([[lore-okharishist|the History of Okharis]]). The frontier with the empire was never precisely drawn.

## The Metrissai

The Veil passes by election, for life, and the record dates one election: that of the reigning Metrissa. The Metrissai before her, and whoever held the Veil at the separation, are not recorded by name or year.

| Metrissa                                            | Reign as the notes give it                                                                                                          | Source                                              | Standing      |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------- |
| the Metrissai of earlier reigns                     | not recorded                                                                                                                        | [[affiliation-mtrrchybth\|Matriarchy of Bethua]]    | —             |
| [[being-amithenakrvn\|Amithena of House Kervanion]] | elected by the Sacred College at forty-five, about 634 AF, and confirmed by the oracle; six years of the Veil in 640 AF, and reigns | [[being-amithenakrvn\|Amithena of House Kervanion]] | single-source |

## What It Left {#what-it-left}

- **The Helonik core beside the Khelathi offices.** Tongue, faiths and clan institutions stay Bethua's own.
- **The privateer war.** The fleet fights a licensed war on Vilérian shipping.
- **The open frontier.** The line with the empire and the tribute of the Marches are unsettled.

## See Also {#see-also}

[[lore-bethuasep|The Separation of Bethua]]
: the war of separation, told in full

[[lore-daughtercts|The Daughter-Cities]] · [[lore-heladpelagtrty|The Pelagoran Treaty]]
: how Pelagora came to hold Bethua and kept it

[[affiliation-mtrrchybth|Matriarchy of Bethua]]
: the realm this history made

[[lore-akhhsmeqes|The House of Meqes]]
: the Khelathi age of the separation
