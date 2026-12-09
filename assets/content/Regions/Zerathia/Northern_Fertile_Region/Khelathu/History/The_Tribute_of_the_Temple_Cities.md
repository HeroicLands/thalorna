---
shortcode: templetrib
name: {full: The Tribute of the Temple-Cities}
type: lore
subType: history
description: "About 1800 to 1825 ST (311 to 286 BF) the sun-house sent an army and an embassy across the South Marches to make the eastern temple-cities of Okharis pay tribute to the Gar-Au; a chain of forts on wells was built for the road and abandoned within a generation. The Khelathi record says the temple-cities paid for that generation; the temple-cities remember what they gave as the guest-price of a long road."
tags: [history, khelathu]
data:
  culture: khelathiclt
  packFolder: regkhhist
  events:
    - when: -311
      until: -286
      kind: conquest
      depth: region
      sources:
        - lore-garauu
        - affiliation-empireakhlth
        - affiliation-okharis
        - place-sthmrchsrgn
        - place-nrthrnfrtlrgn
      summary: >-
        In the years of the sun-house the court sends an army and an embassy west through the South Marches to make the eastern temple-cities of Okharis tributary to the Gar-Au. A chain of forts, each on a well, is built across the dry country for the tribute road. The Khelathi record says the temple-cities paid the Gar-Au's due for a generation; the temple-cities remember what they gave as the guest-price of a long road. Within a generation the forts are abandoned.
      standing: attested
      where:
        locus: [place-sthmrchsrgn]
        reach:
          - place: place-okharisrgn
            how: the eastern temple-cities receive the embassy
            knowledge: named
          - place: place-khuqetzalu
            how: the forts of the tribute road are left standing and empty
            knowledge: named
      who: [{ref: affiliation-empireakhlth, role: actor}, {ref: affiliation-okharis, role: victim}]
      follows:
        - event: lore-sunhouse
          how: caused
          note: the court that sent the army was the sun-house's
      accounts:
        - by: affiliation-empireakhlth
          says: >-
            The temple-cities of the east paid the Gar-Au's due for a generation, and the forts were built to keep the road for their carriers.
          agrees: partly
          withholds: that the tribute was never collected after the house closed
        - by: affiliation-okharis
          says: >-
            The envoys were received with gifts and sent home with gifts, and what the Khelathi book as tribute the temple-cities remember as the guest-price of a long road.
          agrees: disputes
      unresolved:
        - how much the temple-cities paid, since the Khelathi record keeps no sum
        - whether any fort held a garrison after the sun-house closed
---

The drovers of the [[place-sthmrchsrgn|South Marches]] call each fort on the long wells by the clan that owns the well now. The first builders are older than any clan's claim, and they were Khelathi.

## The Reach West

The sun-house had a doctrine of one sun over every temple, and it wanted a witness. In the years after the court moved to [[place-maguathen|Magu-Thelqen]], it looked west past the last of the [[place-bethuargn|Bethua Region]]'s irrigated frontier to the temple-cities of [[affiliation-okharis|Okharis]], which are the nearest settled powers beyond the empire's own side of the South Marches. The eastern ones lie closest to the road across the dry country. A tributary relationship with them would make the Gar-Au's claim visible from outside the valley.

The court sent an embassy with an army behind it. The embassy carried gifts and the sun-house's titles, and the army carried water.

## The Forts

The South Marches have no river, and a column cannot cross them on what it brings. So the army dug and deepened wells along the line of march, and built a fort at each one: a chain of walled posts across the dry country, each a day from the next, with cisterns, barracks and a store for the tribute that was to come back along the road. The Khelathi name for the chain is [[place-khuqetzalu|Khuqet-Zalu]], the southern desert-march. What came back along the road is told two ways. The Khelathi record says the Okharik temple-cities paid the Gar-Au's due and that the first carriers came east with it. The temple-cities say they received the envoys with gifts and sent them home with gifts, and that what the Khelathi booked as tribute was the guest-price of a long road.

## Why It Failed

The venture was the sun-house's and it ended with the sun-house. When the house closed in 1822 ST (289 BF) and the court went back to [[place-galezkara|Galezkara]], the new house had no use for a distant claim that cost a garrison a year in wells and grain. The carriers stopped coming east, the garrisons were called in, and the forts were left standing across a country nobody in the valley wanted to hold. The generation the venture lasted is the longest the Khelathi record admits.

## What It Left {#what-it-left}

- **The forts.** Broken mud-brick, standing cisterns and a chain of dry-country wells that the free companies of the Marches use as lairs ([[place-khuqetzalu|Khuqet-Zalu]]).
- **A wariness.** The Okharik temple-cities treat a Khelathi embassy as a thing that wants something, and have done so since.
- **An unclaimed treasury.** Somewhere along the chain, what the court booked as one generation's tribute, which nobody came east to collect.

## See Also {#see-also}

- [[lore-sunhouse|The Sun-House at Magu-Thelqen]]—the house that sent the army
- [[place-khuqetzalu|Khuqet-Zalu]]—the forts as they stand
- [[affiliation-okharis|Okharis]] · [[place-sthmrchsrgn|the South Marches]]
- [[lore-akhrestcrown|The Restored Crown]]—the age
