---
shortcode: okharishist
name: {full: The History of Okharis}
type: lore
subType: history
description: "How Okharis came to be a kingdom of three temple-cities and the herds around them: rain-fed country with no canals, the compact between the flame-cities and the clans, the Khelathi count and coin it took without taking the empire, and the tribute attempt that failed."
tags: [history, okharis]
data:
  packFolder: okharis
  culture: okharinclt
  events:
    - id: tribute
      when: -311
      until: -286
      kind: conquest
      depth: region
      sources: [lore-templetrib, affiliation-empireakhlth, affiliation-okharis, place-sthmrchsrgn]
      summary: >-
        In the years of the sun-house of Magu-Thelqen the Khelathi court sends an army and an embassy across the South Marches to make the eastern temple-cities of Okharis pay tribute to the Gar-Au, digs wells and builds a chain of forts for the road, and abandons the whole when the house closes. The Khelathi record says the temple-cities paid the Gar-Au's due for a generation; what the Khelathi book as tribute, the temple-cities remember as the guest-price of a long road.
      standing: attested
      where:
        locus: [place-sthmrchsrgn]
        reach:
          - place: place-okharisrgn
            how: the temple-cities receive the embassy, and treat a Khelathi embassy as a thing that wants something ever after
            knowledge: named
          - place: place-khuqetzalu
            how: the forts of the tribute road stand across the Marches
            knowledge: named
      who: [{ref: affiliation-empireakhlth, role: actor}, {ref: affiliation-okharis, role: victim}]
      unresolved:
        - "what was given, and whether as tribute or guest-price; the Khelathi record keeps no sum"
    - id: takoroaccession
      when: ~629
      kind: accession
      depth: local
      sources: [being-takorozanethar, affiliation-okharis]
      summary: >-
        Isoreth Zanethar dies and the kingship of Okharis comes to his son Tákoro Zanethar by descent, in the year the son is thirty; the Oracle's anointing makes it his in full.
      standing: reconstructed
      unresolved: ["the year of the anointing"]
      who: [{ref: being-takorozanethar, role: ruler}]
---

Okharis keeps no founding date, and its account of itself begins with a flame. A kingdom of herds and rain became one realm under three temple-cities, and its history touches the empire and Bethua at the frontier.

## Rain and Herds

The country west of [[affiliation-mtrrchybth|Bethua]], beyond the South Marches from the [[affiliation-empireakhlth|Empire of Au'Khelathu]], needed no engineers. In the west the rains keep the grass green and the rivers running year-round, and the land grows barley, sorghum, flax, dates and figs without a canal. In the east the country dries to savanna, and the herds do the work of the water. The Okharik therefore never built the aqueducts, qanats and irrigation works that made the Khelathi and the Bethuans, and their civilization grew around cattle, sheep, goats and small sturdy horses, and around seasonal grazing cycles old enough to carry religious obligation ([[place-okharisrgn|Okharis Region]]).

The ground under the Flame is older still. The shamanic tradition that deals with the [[lore-zohira|zohira]], the demi-gods of rivers, storms, fertility, death and the hunt, is not a branch of the faith of [[affiliation-nkaruthar|Nkaru'thar]] but the older ground it stands on ([[affiliation-yenorzhrng|the Yenor Zohiring]]).

## The Three Flames

The faith of the Eternal Flame gave the kingdom its three fixed points. [[place-zarhanis|Zarhanis]], the Spirit Flame, is believed to be the birthplace of the religion and holds the largest temple complex and the flame in its deepest chamber ([[miscgear-emberfirst|The First Ember]]). [[place-kaljekor|Kaljekor]] is the flame of abundance and trade, and [[place-vuthraka|Vuthraka]] the flame of war and protection on the southern frontier. The cities are permanent centers of pilgrimage, council and craft, and the nomadic cycles turn around them.

The compact between the cities and the clans is the [Three-Flame Settlement]{.name data-type="lore/law"}: the cities provide religious legitimacy, metal-craft and entrepôt trade, and the clans provide the herds, the wool and leather, and the warriors. The kingship is hereditary over the three cities and the village tribes that owe them tribute ([[affiliation-okharis|Okharis]], [[lore-okharinclt|the Okharik]]).

## The Count and the Coin

Okharis counts its years from the Qet Telgu as a matter of course, as the empire does ([[lore-qettelgu|the Qet Telgu]]). It strikes no coin of its own. The temple-attested weight-pieces of [[lore-aukhlthcrncy|Au'Khelathu Currency]] pass in every purse, and credit runs through [[affiliation-crwntrdskhrs|the Crown Trades]], whose moneylenders keep correspondent accounts with the Gar-Hálzi. The count and the coin are the empire's, and the government is Okharis's own.

## The Tribute That Failed

The one recorded attempt to bring Okharis under the empire's hand came in the years of the sun-house of Magu-Thelqen, in the Restored Crown. The court sent an army and an embassy across the [[place-sthmrchsrgn|South Marches]] to make the eastern temple-cities pay tribute to the Gar-Au, dug wells and built a chain of forts for the road, and abandoned the whole when the house closed ([[lore-templetrib|the Tribute of the Temple-Cities]]). The two sides tell what followed differently. The Khelathi record says the eastern temple-cities paid the Gar-Au's due for a generation. The temple-cities say they received the envoys with gifts and sent them home with gifts, and that what the Khelathi booked as tribute was the guest-price of a long road. The forts stand across the Marches as [[place-khuqetzalu|Khuqet-Zalu]].

## The Eastern Clans and Bethua

The frontier clans of the east pay tribute to the authorities of Bethua in exchange for grazing rights. Bethua won its independence from Pelagora about 535 AF with Khelathi gold and engineers ([[lore-bethuasep|the Separation of Bethua]]), and the patronage that war created is Bethua's own; Okharis keeps no patron.

## The Kings

The kingship passes by descent and is made whole by the Oracle's anointing. The record names the reigning King and his father, and gives no year for either reign; the one date follows from the son's age when his father died. The kings before them are not recorded.

| King                                            | Reign as the notes give it                                                                                                                                        | Source                                    | Standing      |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------- |
| the kings before Isoreth                        | not recorded                                                                                                                                                      | [[affiliation-okharis\|Okharis]]          | —             |
| [Isoreth Zanethar]{.name data-type="being/npc"} | years not recorded; King until his death, when his son was thirty                                                                                                 | [[being-takorozanethar\|Tákoro Zanethar]] | single-source |
| [[being-takorozanethar\|Tákoro Zanethar]]       | King by descent from his father's death at about 629, when he was thirty, and in full from the anointing; his birth is 599 and no year is given for the anointing | [[being-takorozanethar\|Tákoro Zanethar]] | reconstructed |

## What It Left {#what-it-left}

- **An unaligned kingdom.** Okharis owes the empire nothing, trades with it freely and answers to no patron.
- **Two loyalties.** An Okharik belongs to a clan, which moves, and to a city, which does not.
- **A wariness.** The temple-cities receive each Khelathi embassy as a request.

## See Also {#see-also}

[[affiliation-okharis|Okharis]]
: the kingdom this history made

[[lore-templetrib|The Tribute of the Temple-Cities]]
: the empire's failed reach west

[[lore-bethuasep|The Separation of Bethua]]
: the war that made the eastern neighbor free

[[lore-akhrestcrown|The Restored Crown]]
: the age of the empire in which the tribute was tried
