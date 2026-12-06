---
shortcode: pelwarmigr
name: {full: The Pelwar Migration, en: [The Migration]}
type: lore
subType: history
description: "Three centuries of displacement, from approximately 1400 BF to approximately 1100 BF, push whole peoples west across half a continent until the movement runs out of land against the western sea—and a few communities go across the water."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -1400
      until: -1100
      kind: migration
      depth: world
      sources: [lore-pelwarpepl, place-eilwith, place-threesisters]
      summary: >-
        Generations of pressure push whole Pelwar peoples west, south and east across half of Ankaris. It is not one exodus but a displacement running roughly three centuries, and it stops at the sea: the western coastline is where the movement runs out of land, which is why the Pelwar-descended peoples are packed along it as densely as they are. A few communities do the one thing left and go across the water. Some of the Varkhad follow them.
      standing: attested
      where:
        locus: [place-ankrscntnnt]
        reach:
          - place: place-elavendre
            how: >-
              the Áelendan hold that their language, their songs and the Kindred Pact are the closest surviving echo of the culture the movement carried here
            knowledge: named
          - place: place-eilwith
            how: >-
              tens of thousands land around 1200 BF of perhaps a hundred thousand who set out, and nearly every human on the island today descends from those who made it; the Vardain, an older line that is neither Pelwar nor Varkhad, are the exception
            knowledge: named
          - place: place-midhalnrgn
            how: the peoples who settle this coast diverge into the Vilari and their neighbors over the centuries that follow
            knowledge: named
          - place: place-nrdlndsrgn
            how: the kings of the north trace their lines back into the mists of the movement
            knowledge: named
      who: [{ref: lore-pelwarpepl, role: actor}]
      follows:
        - event: lore-varkhadcnq
          how: caused
          note: the movement is a displacement and the conquest is what displaced it
      accounts:
        - by: lore-aelendnppl
          says: >-
            Our forebears entered into sacred agreement with the land itself when they first settled western Ankaris, and the Kindred Pact traces to it.
          agrees: partly
        - by: place-eilwith
          says: >-
            Humans were already here, settled generations deep, farming for elder-race lords: the Vardain, an older line from the island's shore and from the mainland country the Khazari carried them from, no kin to the newcomers. The refugees were strangers to them and to the island.
          agrees: partly
        - by: place-vrystwald
          says: >-
            Nothing about a flight. The people here are the ones who stayed and the ones who came after them.
          agrees: silent
      unresolved:
        - how many died on the crossing to Eilwìth, which the traditions do not give and which nobody serious puts below two in three
---

The [[lore-pelwarpepl|Pelwar]] were not a nation or a polity but a loose cultural-linguistic
grouping of related tribes, and the Migration was not a wandering. It was a displacement, and it had a
cause: the [Varkhad]{.name data-type="lore/folk"} took the homelands in [[lore-varkhadcnq|the Varkhad Conquest]], and generations of pressure pushed whole
peoples ahead of them across half a continent.

It ran for three centuries, from about 1400 BF to about 1100 BF, and it stopped at the sea. That is why the Pelwar-descended peoples—the [[lore-elavendrnppl|Élavendren People]], the [[lore-aelendnppl|Áelendan People]], Vilari,
Nordmal, [[lore-varokhiclt|Varokhi]], Tarveni, Provenzal and the rest—are packed along the western coastline as densely
as they are, and why a few communities did the only thing left and went across the water.

**[[place-eilwith|Eilwìth]] lies something like two hundred and thirty sea-miles off the coast.** That is
not a distance barbarian peoples cross—not in the craft they had, not with families and stock
aboard, not without pilots or charts. The mainland ancestors of [[lore-vardain|the Vardain]] had come to the island as passengers, carried in
[[lore-flkkhazar|Khazari]] bottoms by people who knew the water. The ones who came around 1200 BF came in whatever would
float, and most of them died.

Tens of thousands arrived, which means something on the order of a hundred thousand set out. They were
not a host and not an expedition. They were the surviving third of a people who had looked at two
hundred and thirty miles of open water and judged it the better risk.

## See Also {#see-also}

[[lore-pelwarpepl|The Pelwar]]
: the peoples who were displaced

[[lore-varkhadcnq|The Varkhad Conquest]]
: the conquest that set the movement going

[[place-eilwith|Eilwìth]]
: the island the crossing reached
