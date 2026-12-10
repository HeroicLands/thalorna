---
shortcode: jenchaiscs
name: {full: The Secession of Jenchai, en: [The Breaking Away]}
type: lore
subType: history
description: "Some nine centuries ago the island province of Jenchai broke away from the Empire of Tantsou in a bloody war of secession, and no imperial expedition has ever reasserted sovereignty over the archipelago."
tags: [history, spine]
data:
  packFolder: settinglore
  culture: jenchaiclt
  events:
    - when: ~-280
      kind: secession
      depth: world
      sources: [affiliation-jenchaiempr, affiliation-tantsouempr]
      summary: >-
        The island province of Jenchai breaks away from the Empire of Tantsou in a bloody war of secession, led by the imperial governor from whom its emperors claim unbroken descent. No imperial expedition has ever reasserted sovereignty over the archipelago. The empire has never formally recognized the loss and calls the kingdom a renegade province in open rebellion; the practical reality is a sovereign kingdom that raids the coast.
      standing: attested
      names:
        - name: Chaiwong
          by: affiliation-tantsouempr
          gloss: Kingdom of Mountains and Seas, the dismissive name the mainland uses
      where:
        locus: [place-jenchairgn]
        reach:
          - place: place-tantsouregin
            how: >-
              the eastern frontier has been a stalemate of raid and counter-raid nine centuries long, and the empire's real threats have come from here or from inside rather than from the west
            knowledge: named
      who:
        - {ref: affiliation-jenchaiempr, role: actor}
        - {ref: affiliation-tantsouempr, role: victim}
      accounts:
        - by: affiliation-jenchaiempr
          says: >-
            Heaven blessed the act. The gods withdrew their favor from the empire and bestowed it on the Nine Mountains, and the unbroken line is the proof: where the mainland's has been interrupted by conquest and civil war, ours has endured.
          agrees: partly
        - by: affiliation-tantsouempr
          says: A province in open rebellion, and it remains one.
          agrees: disputes
        - by: affiliation-ninwo
          says: >-
            The mountain of Zojai answered the breaking away through the rebel governor's sister and named the Nine Mountains heaven's own, and the Emperors' claim to the Mandate rests on that answer as much as on their line.
          agrees: partly
        - by: lore-tanchei
          says: >-
            The mainland's annals record a governor who staged his sister's fit before his officers to give his rebellion a voice from heaven.
          agrees: disputes
      unresolved: ["whether a voice spoke on Zojai at the breaking away, and through whom"]
---

[[affiliation-jenchaiempr|Jenchai]] is a mountainous island kingdom east of [[affiliation-tantsouempr|Tantsou]], off its south-eastern coast, separated from the mainland by the treacherous water of [[place-easternstrt|the Eastern Strait]]. It was once a
province. Around 280 BF it broke away in a bloody war of secession led by the imperial governor, from whom its emperors claim unbroken descent, and it has since developed a fiercely independent
culture.

The two sides have not agreed on a single word of it in nine centuries. The empire still refers to
Jenchai by a dismissive name, _Chaiwong_ (Kingdom of Mountains and Seas), has never formally recognized its sovereignty, and considers it a
renegade province; the practical reality is a sovereign kingdom that raids the imperial coast and has
never been retaken.

The islanders' reading is religious. They hold that when their ancestors broke away heaven itself
blessed the act—the gods withdrawing their favor from the empire and bestowing it on the Nine
Mountains—and they offer the unbroken imperial lineage as proof, where the mainland's line has been
interrupted by conquest and civil war. To the islanders this is evidence that they are heaven's chosen
people and the mainland a fallen realm.

The court and the shrines tell the same account, and it adds a voice: at the breaking away the mountain of Zojai spoke through the rebel governor's sister and named the Nine Mountains heaven's own, the first answer of the [[affiliation-ninwo|Ninwo]]. The mainland's annals record a governor who staged his sister's fit before his officers.

The year is the empire's own count of the stalemate rather than a year either archive gives.

## See Also {#see-also}

[[place-easternstrt|The Eastern Strait]]
: the water that keeps the stalemate

[[affiliation-jenchaiempr|Jenchai Empire]]
: the kingdom the secession made

[[affiliation-tantsouempr|Empire of Tantsou]]
: the empire it left
