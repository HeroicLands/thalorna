---
shortcode: commissioncmp
name: {full: The Commission Compromise, en: [The Examination Reform, Under Continuing Review]}
type: lore
subType: history
description: "About 710 AF, after the Dukran's report on the Taruzelian war leaks to the senatorial houses, the senior ethlen of his generation brokers a reform that tightens the commoner track's road to Vallar with an examination, leaving purchased commissions untouched."
tags: [history, vylaria, aftershoals]
data:
  packFolder: vylaria
  events:
    - id: compromise
      when: ~710
      kind: law
      depth: region
      sources: [affiliation-vylrnmltry, affiliation-vylarinmpr, place-orzara]
      summary: >-
        The Dukran's after-action report on the Taruzelian war leaks to the senatorial houses within months of its filing, and the commission system faces its worst challenge in two centuries. The senior ethlen of his generation brokers a compromise. Candidates from the commoner track for Vallar must pass an examination, and the purchase of noble commissions goes on as before.
      standing: attested
      names:
        - {name: the Commission Compromise, by: affiliation-vylrnmltry}
        - name: the insult
          by: affiliation-vylrnmltry
          gloss: the career centurions' name for the examination, which tightens the one road their track has to the officers
      where: {locus: [place-orzara]}
      who: [{ref: affiliation-vylrnmltry, role: actor}, {ref: affiliation-vylarinmpr, role: actor}]
      follows:
        - event: lore-empirdclne
          how: caused
          note: the Taruzelian war and the squadron lost at the Shoals are what the report was about
      accounts:
        - by: affiliation-vylarinmpr
          says: >-
            The Orzas's position is that the reform is under continuing review.
          agrees: partly
          withholds: that nothing is under review
        - by: affiliation-vylrnmltry
          says: >-
            The examination keeps the camp prefect's rank honest, and it was never meant as an insult.
          agrees: disputes
      unresolved: [whether the Orzas knew the report before it leaked]
---

A senior centurion of a northern legion, asked by a young Lusel why the camp prefect's rank is so hard to reach, answers without looking up from his tablets. "Because someone in [[place-orzara|Orzara]] read a report. I do not know his name. I know that when I was a Hundar Maldor the Vandraks's recommendation was enough, and that now it is not."

## The Report

The Taruzelian war was lost on land and sea in a way the army had not expected ([[lore-empirdclne|The Decline of the Vilérian Empire]]). The Dukran's after-action report set out why. Several engagements the Empire should have won were lost because purchased commissions made decisions that experienced centurions would never have made.

The report leaked to the senatorial houses within months of its filing. It produced the most serious challenge to the commission system in two centuries.

## The Factions

The [Reformist Faction]{.name data-type="affiliation"} argued for compulsory examinations as a precondition for any commission above Lusel. A coalition of _ankren_ (Silver) houses, whose sons had served merit-route careers in the war, stood behind it in private.

The [Conservative Faction]{.name data-type="affiliation"} included most of the _ethlen_ (Gilded) estate, most of the great commission-holding families and every officeholder whose career depended on the system as it stood. It blocked the reform. The Dukran, the senior _ethlen_ of his generation, led it and then brokered the compromise.

## The Compromise

About 710 the two sides settled.

- **Vallar.** A candidate raised from the commoner track must pass an examination set jointly by the Dukran and a panel of serving Magnars. The examination is rigorous, and the rate of elevation fell.
- **Noble commissions.** They remained purchasable on the earlier basis, and no examination is required for any noble rank.

[[affiliation-lethunu2|The Lethunu]] regard the compromise as a partial victory. The Conservative Faction regards it as the price of preserving the rest. The career centurions regard it as a calculated insult, because the only path the reform tightened is the one their own track has always used to cross into the officers.

The Orzas's position is that the matter is "under continuing review." It stays there until the next major war exposes the system or the balance at court changes.

## What It Left {#what-it-left}

- **The centurions' grievance.** The army's senior career centurions call the examination the insult, and their discontent continues.
- **"Under continuing review."** The Orzas's answer to every petition on the subject.

## See Also {#see-also}

[[affiliation-vylrnmltry|Vilérian Military]]
: the commission system and the Vallar

[[lore-empirdclne|The Decline of the Vilérian Empire]]
: the war that produced the report
