---
shortcode: helionscnq
name: {full: The Conquest of Helionis, en: [The Constituting of the Kandral]}
type: lore
subType: history
description: "From 335 BF to 312 BF the Vilérian Republic takes the Helionite city-states one by one, and in the aftermath the Senate carves the College of Arcane Philosophy out of the Epistémion and places it under a magistracy that holds the Republic's arcanists as state property."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - id: conquest
      when: -335
      until: -312
      kind: conquest
      depth: world
      sources:
        - place-helionis
        - affiliation-ctysttshlns
        - affiliation-vylarinmpr
        - affiliation-panepistmm
      summary: >-
        The Vilérian Republic takes the Helionite city-states over twenty-three years, ending with the last of them. The city-states answer the legions with their mages and the worst magical warfare western Ankaris has seen, and the Republic answers with the Dragon Riders, near whom a working turns back on the one who made it. In the year the last city falls the Senate reaches into the Epistémion, extracts its College of Arcane Philosophy, and places it under a magistracy, the Kandral, which holds the Republic's arcanists as state property, teaches nothing, publishes nothing and decides nothing.
      standing: attested
      names:
        - name: the Kandral
          by: affiliation-vylarinmpr
          gloss: an office of the war ministry with a register, a garrison and no doctrine
      where:
        locus: [place-helionis]
        reach:
          - place: place-midhalnrgn
            how: >-
              every arcanist born inside the Republic goes onto a register held by an usos who changes with the year's magistracies, and is lent out to whoever the Senate owes
            knowledge: named
          - place: place-vylariargn
            how: >-
              a standing appropriation is renewed every year for the keeping of a thing the docket names only by a number, and goes on being renewed for nearly three centuries, until the line leaves the state's books
            knowledge: unlinked
          - place: place-byzariargn
            how: >-
              the Helionite academies that gave the Republic its arcane theory keep their remaining colleges and lose their standing
            knowledge: named
      who:
        - {ref: affiliation-vylarinmpr, role: actor}
        - {ref: affiliation-ctysttshlns, role: victim}
        - {ref: affiliation-panepistmm, role: victim}
      follows:
        - event: lore-panepistfnd
          how: ended
          note: the federation of colleges of equal standing does not survive the extraction of one of them
        - event: lore-vylarirpbl
          how: enabled
          note: the Republic that could do this had been growing for three centuries
      accounts:
        - by: place-helionis
          says: >-
            The Arcane Order's terminology is Vilari and its foundations are thoroughly Helionite, and we have never let the Vilérians forget it.
          agrees: partly
          withholds: that it was Helionite mages who made the institution necessary, and which Helionite masters the Republic kept after the war, and why
        - by: affiliation-vylarinmpr
          says: >-
            The Dragon Riders broke the great mages of Helionis where legions could not. How the Republic first secured the dragons' aid is poorly documented.
          agrees: partly
          withholds: the terms of the bargain, and what the Republic took at Theradon
        - by: affiliation-panepistmm
          says: >-
            In institutional terms it was a vivisection. The remaining colleges were left in place, diminished and shaken, but still functioning.
          agrees: full
      unresolved:
        - what the Republic promised the dragons for their part in it, which is written nowhere; the one thing known is that a share of the bound souls was released at each yearly renewal
        - what the standing appropriation was keeping, which the chancery's own word for it does not say
        - who kept what the Republic took at Theradon, which no war ministry roll names
    - id: heavygrove
      when: -322
      kind: battle
      depth: region
      sources: [place-heavygrove, place-athenikos2, affiliation-athenikos, lore-bloodfield]
      summary: >-
        A legion marching on Ghenthos camps on the olive terraces below the tower of the city's mage-warlord, and in the night the warlord's working draws the roots of the grove through the sleeping legion and on through the city's militia drawn up below the terraces. Legion and militia lie in the roots together by morning, the trees hold the dead, and the place is a blood-field of the quickening, the Heavy Grove. Ghenthos opens its gates within the season.
      standing: attested
      where: {locus: [place-heavygrove]}
      who: [{ref: affiliation-athenikos, role: actor}, {ref: affiliation-vylarinmpr, role: actor}]
    - id: quietdefile
      when: -319
      kind: battle
      depth: region
      sources: [place-quietdefile, place-kalydria2, lore-bloodfield]
      summary: >-
        A legion column marching up from the coast to take Kalidria enters the defile in the afternoon, and Kalidria's mage-warlord, from a ledge above, brings the eastern cliff down along half a mile of the column. No Rider flies over the defile that day, the working does not turn, and the place is a blood-field of the silence, the Quiet Defile. Kalidria holds out two more summers and yields on terms that leave it its council.
      standing: attested
      where: {locus: [place-quietdefile]}
      who: [{ref: affiliation-vylarinmpr, role: actor}]
---

The Conquest of Helionis began in 335 BF when the [Vilérian Republic]{.name data-type="affiliation/polity"} turned its legions against the [[affiliation-ctysttshlns|Helionite city-states]], and twenty-three years later it took
the last of them. The city-states fought back with the most devastating weapon at their disposal: their mages. Desperate to resist
superior conventional forces, they unleashed sorceries that shattered formations, poisoned the land
and killed on a scale that swords could not. Some of the most powerful became mage-warlords their own
city-states could not fully control. The [[affiliation-panepistmm|Epistémion]], which had theorized
about the ethical limits of arcane power for generations, proved helpless to stop its own members
weaponizing the knowledge it had helped systematize.

The Republic's answer was the [Dragon Riders]{.name data-type="affiliation"}, near whom spells misfired, wards collapsed and
arcane energy turned back on its wielder. The mage-generals who had shattered legions with a word
found their own sorceries detonating in their hands. The city-states fell. What the Republic gave for
that arm is [[lore-thebargain|a separate matter]], and it is not in any account of the war.

The last city fell in 312 BF.

What the [[affiliation-seldan|Seldan]] (the Senate) made afterward was a _magistracy_. The
[[affiliation-kandral|The Arcane Magistracy]] (the Kandral) held the conquered Helionite masters and, in time, every arcanist born inside
the Republic, under an _usos_ (prefect) who changed with the year's magistracies. It had a register and a
garrison and no doctrine. Its registered mages were state property (all but a few, who were never lent) and the rest were lent out to whoever the Senate
owed, and as the Republic's own last century turned violent the register became a weapon: factions
borrowed mages from each other's _usoi_, and a man's name on the roll was a thing that could be
sold.

Two and a third centuries stand between that year and the charter [[lore-kandrol|the Kandrol]] that produced
[[affiliation-ordoarcanis|Thordimalon]] (the Arcane Order), and the institution that fills them is the one the world's records are thinnest about.
