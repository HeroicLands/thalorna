---
shortcode: dunavarresynod
name: {full: The Mages Take Dúnavarre, en: [The Setting-Aside of the Crown]}
type: lore
subType: history
description: "Between about 370 and 410 AF the Arcane Order's advisors at Reivònmuur took the offices of Dúnavarre from its kings one by one, until the last king, Yenral, was set aside without a blow and the Synod governed alone."
tags: [history]
data:
  culture: aelwythanclt
  packFolder: eilwith
  events:
    - id: dissolution
      when: ~370
      until: ~410
      kind: dissolution
      stated: {calendar: commoncal, text: "about 370 to about 410 AF"}
      depth: region
      sources:
        - affiliation-kingdmdnvr
        - affiliation-ordoarcanis
        - affiliation-justbladeordr
        - place-ravenmoor
        - place-dunavarre
      summary: >-
        Over three reigns the Arcane Order's advisors at Reivònmuur take one office after another from kings who cannot hold them: the treasury, the courts, the harbors, the command of the host. The last king, Yenral, is set aside about 410 without a blow and lives out his life in comfort at Reivònmuur. The Synod governs from then on, with the Order of the Just Blade as its arm.
      standing: attested
      where:
        locus: [place-ravenmoor]
        reach:
          - place: place-aldorathrgn
            how: the crown to the north tells the darker story, of coercion and of kings made to sign, and keeps it as a reason for contempt
            knowledge: named
          - place: place-ondareth
            how: the Senate reads the setting-aside as the end of every government that trusts its mages
            knowledge: named
      who:
        - {ref: affiliation-ordoarcanis, role: actor}
        - {ref: affiliation-kingdmdnvr, role: victim}
        - {ref: affiliation-justbladeordr, role: instrument}
      accounts:
        - by: affiliation-kingdmdnvr
          says: >-
            Over three reigns, mage-advisors took on the duties that incompetent kings could not carry, until the crown was ceremonial and was set aside.
          agrees: partly
          withholds: what the advisors did to make the kings incompetent
        - by: place-aldorathrgn
          says: >-
            The mages took the kingdom by coercion and called it help.
          agrees: partly
          withholds: any evidence beyond the outcome
      unresolved:
        - whether the kings failed by themselves or were helped
        - why the Arcane Order wanted a kingdom here when it already advised every court on the island
    - id: yenral
      when: ~410
      kind: fall
      stated: {calendar: commoncal, text: "about 410 AF"}
      depth: region
      sources: [affiliation-kingdmdnvr, affiliation-dunavarsynod, place-ravenmoor]
      summary: >-
        Yenral, the last king of Dúnavarre, is set aside without a blow, and the crown of Dúnavarre ends. He lives out his life in comfort at Reivònmuur, and his chair in the hall is kept and never filled.
      standing: attested
      where: {locus: [place-ravenmoor]}
      who:
        - {ref: affiliation-dunavarsynod, role: actor}
        - {ref: affiliation-kingdmdnvr, role: victim}
      follows:
        - event: lore-dunavarresynod#dissolution
          how: caused
          note: the advisors hold every office, so the king who is set aside holds nothing that has to be done
---

The last king of the [[affiliation-kingdmdnvr|Kingdom of Dúnavarre]] is remembered, in so far as he is remembered, for his chair. [Yenral]{.name data-type="being/npc"} was set aside about 410 AF without a blow and lived out his life in comfort at [[place-ravenmoor|Reivònmuur]]. The chair he sat in at the head of the hall is still there, kept and dusted, and no one has sat in it since.

## Three Reigns

The [[affiliation-ordoarcanis|Thordimalon]] came to Dúnavarre as advisors, as it came to every Eilwìthan court, and the advisors at Reivònmuur were more capable than the kings they served. The first king lost his treasury to an advisor who kept it solvent. The second lost the courts to a marendos (master) who kept them honest. The third lost the harbors and the host, each to a mage who held it better, and the last held nothing that had to be done. The crown became ceremonial a reign at a time, and the day it was set aside was a day on which nothing changed. The [[affiliation-dunavarsynod|Dúnavarre Synod]] governed the day before, and it governed the day after.

The kingdom's own chronicles tell this as a natural evolution, and the account is consistent with the facts as far as they are recorded. The [[affiliation-kngdmldrth|Kingdom of Aldorath]] and the [[affiliation-repblcndrth|Republic of Ondareth]] tell it as a coercion, and the account is consistent with the same facts. The Synod's records do not decide between them and the Synod has never been asked to open them.

## The Synod and Its Arm

The Synod governs from Reivònmuur, and its presiding mage, the Prime Marendos, is the realm's head of state under it; [[being-velisndorrvl|Velisande Orravel]] holds the office. The Synod's arm is the [[affiliation-justbladeordr|Order of the Just Blade]], whose Knight-Captains command the realm's forces under the Synod's authority and carry the principles of the [[affiliation-ardavon|Faith of Árdavon]] into the field. The arrangement gave the Arcane Order the one kingdom in the world where it holds direct power, and it gave the island's other courts a neighbor that can withdraw their advisors.

## What It Left {#what-it-left}

- **The Synod.** A closed session of Arcane Order mages that sets policy, judges, commands and answers to nobody outside it.
- **The empty chair.** The last king's seat in Reivònmuur's hall, kept and never filled, which petitioners to the Synod are shown on their way in.
- **A darker telling.** Aldorath's and Ondareth's account of how it was done, kept alive as a reason for caution.
- **The compulsory call.** The Synod's rule that every ship between the island and the mainland put in at Reivònmuur, which it has imposed since 580 AF.

## See Also {#see-also}

[[affiliation-kingdmdnvr|The Kingdom of Dúnavarre]]
: the realm the Synod governs

[[place-ravenmoor|Reivònmuur]]
: the seat and the empty chair

[[affiliation-ordoarcanis|The Thordimalon]]
: the order whose advisors took the offices
