---
shortcode: turembrkng
name: {full: The Breaking, en: [The War of the Twelve Years]}
type: lore
subType: history
description: "From about 539 to 550 AF the Tribes of Atarzád, received as guests by the Tellumi cities, take four of the seven in a religious war: Zargandur, Ashkarad, Kethramír and, last, the holy seat of Shirvan."
tags: [history]
data:
  packFolder: settinglore
  events:
    - id: war
      when: ~539
      until: ~550
      kind: war
      depth: world
      sources:
        - place-swoasisbelt
        - affiliation-tribestrzd
        - affiliation-khzrncnfdrtn
        - place-zargandur
        - place-ashkarad
        - place-kethramir
        - place-oasishirvn
      summary: >-
        The twelve tribes of the Atarzád, who came to the belt as guests and lived nine years on its dry edge, go to war on the Tellumi cities under the Zhudek Nozhikor and take four of the seven in twelve years: Zargandur in the second year, Ashkarad in the fifth, Kethramír in the eighth and Shirvan in the eleventh. The fall of Shirvan ends the war. The surviving princely houses withdraw to the peripheral oases or flee to the Kingdom of Amradad, and the Tellumi who stay are a subject class of merchants and craftsmen in the held cities.
      standing: attested
      names:
        - {name: Turem, by: affiliation-khzrncnfdrtn, gloss: the Breaking}
        - {name: the War of the Twelve Years, by: affiliation-tribestrzd, gloss: the Conquest}
      where:
        locus: [place-oasishirvn]
        reach:
          - place: place-zargandur
            how: >-
              the war-city falls in the second year, and its war-house dies at the north gate
            knowledge: named
          - place: place-ashkarad
            how: >-
              the craft-city falls in the fifth year
            knowledge: named
          - place: place-kethramir
            how: >-
              the scholar-city falls in the eighth year
            knowledge: named
          - place: place-oasishirvn
            how: >-
              the holiest city falls in the eleventh year, and most of the Great Temple's archive burns
            knowledge: named
      who:
        - {ref: affiliation-tribestrzd, role: actor}
        - {ref: affiliation-khzrncnfdrtn, role: victim}
      accounts:
        - by: affiliation-tribestrzd
          says: >-
            The guest-ground was a bondage: the princes sold the tribes their water by the hour, and their children were born owing it. The Flame gave the Tellumel to the Flame-born at Mount Burqal, and the war took what the Promise had named.
          agrees: partly
        - by: affiliation-khzrncnfdrtn
          says: >-
            The guests were fed and set no tasks, and the tithe they paid was the ordinary term of a stranger's stay. They waited until they were strong enough and then turned on their hosts, and the Promise they cite is a legal fiction.
          agrees: disputes
      unresolved:
        - whether the Atarzád planned the war from their arrival or came to it later
        - whether the guest-ground was hospitality or a debt the tribes could not pay, since the tablets of its terms burned at Shirvan
    - id: ashkarad
      when: ~543
      kind: conquest
      depth: region
      sources: [place-ashkarad]
      summary: >-
        The Teghumod take Ashkarad in the fifth year of the war, the second of the four cities to fall, and the House of Ashkarad goes into exile at Amradad.
      standing: attested
      where: {locus: [place-ashkarad]}
    - id: kethramir
      when: ~546
      kind: conquest
      depth: region
      sources: [place-kethramir]
      summary: >-
        The Tozhirod take Kethramír in the eighth year of the war, the third of the four cities to fall, and its house goes into exile at Amradad.
      standing: attested
      where: {locus: [place-kethramir]}
---

The [[lore-khazrynclt|Tellumi]] call the war **Turem**, the Breaking, and recite it at every festival, court ceremonial and funeral of a senior member of a princely house. The Atarzád call it the Conquest and the War of the Twelve Years, and tell it as the fulfillment of a promise and the end of a bondage: the nine years their tribes lived as the cities' guests, drinking the princes' water on debt.

## The Four Cities

The Atarzád took the cities in order. [[place-zargandur|Zargandur]] fell in the second year, about 540 AF ([[lore-zargandfall|The Fall of Zargandur]]), [[place-ashkarad|Ashkarad]] in the fifth, [[place-kethramir|Kethramír]] in the eighth and the [[place-oasishirvn|Oasis of Shirvan]] in the eleventh. Mernagord and Ushtra-ber were not taken.

## What It Left {#what-it-left}

- **The held cities.** The Atarzád hold the four cities and the ground around [[place-mountburqal|Mount Burqal]], and have taken no more.
- **The exile.** The four princely houses went to the Kingdom of Amradad ([[lore-exilecoming|The Exile Houses Come to Amradad]]).
- **The archive.** Most of the records of the Great Temple burned at Shirvan, and the rest is scattered across the exile courts.

## See Also {#see-also}

[[lore-zargandfall|The Fall of Zargandur]]
: the second year, and the first city taken

[[lore-turemrecital|The Recitation of the Breaking]]
: the war as the Tellumi recite it

[[lore-exilecoming|The Exile Houses Come to Amradad]]
: where the princely houses went
