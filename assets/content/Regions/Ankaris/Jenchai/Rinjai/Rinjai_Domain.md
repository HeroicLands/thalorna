---
shortcode: rinjaidmn
name: {full: Rinjai Domain, en: [House Rinjai], demonym: Rinjaizu}
type: affiliation
subType: polity
description: "The domain of House Rinjai—Rinjai, the red mountain of the lesser island at the strait's mouth, a raiders' harbor held from Rinwu by a lord of twenty-nine sworn to Shuiwojai."
tags: [polity, Jenchai, domain]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Rinjai Hoja, who sits at Rinwu, is sworn to Shuiwojai Henzo, and governs the lesser island through his retainers and the headmen of its villages.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the island's law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Rinjai.
      - level: 2
        title: Retainer
        description: >-
          Serves the Dauzhwo for a stipend in bales or a village held as a fief, and commands the domain's soldiers and ships.
      - level: 3
        title: Shwizhwo
        description: >-
          Holds one to three villages of the domain and owes the Dauzhwo men in war.
      - level: 4
        title: Dauzhwo
        description: >-
          Holds Rinjai by the Emperor's patent, with his own army, fleet, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Rinjai, who holds the mountain by the Emperor's patent with his own army, fleet, justice and taxes, and rules it from Rinwu. Held by a Dauzhwo.
        heldBy: 4
      Judge:
        description: >-
          Chosen from the Dauzhwo's retainers to hear the cases of the town of Rinwu. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: rinwu
  population: {actual: 41000}
  territorial_population: {actual: 41000}
  settlements:
    - settlement: Jawo
      polity: affiliation-rinjaidmn
      location: place-rinjai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-rinjaidmn
      population: {actual: 190}
      market: local
      notes: "Blade Sea. Demesne. The raiders' harbor. Head village of a district assessed at 700 bales."
    - settlement: Hennu
      polity: affiliation-rinjaidmn
      location: place-rinjai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 300}
      market: local
      notes: "Tiger Terraces. Court estate. Rice. Head village of a district assessed at 1,100 bales."
    - settlement: Sudu
      polity: affiliation-rinjaidmn
      location: place-rinjai
      type: village
      fortification: null
      stronghold: null
      holder: "A Shwizhwo of the domain"
      population: {actual: 240}
      market: local
      notes: "Serpent Road. Fief. The switchback road over Rinjai. Head village of a district assessed at 900 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned, shuiwojaidmn: aligned, tantsouempr: nemesis}
  packFolder: jenchai
  culture: jenchaiclt
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Rinjai Domain, held by House Rinjai (Red Peak), holds [[place-rinjai|Rinjai]], the mountain of the lesser island at the strait's mouth, by patent of the Emperor. Its lord is the Dauzhwo [[being-hojarinjai|Rinjai Hoja]] (Fire Blade), twenty-nine years old, who sits in the castle town of [[place-rinwu|Rinwu]] (Red Hall), population 3,000. The domain holds 41,000 people, is assessed at 26,000 bales a year, and musters 650 men and 25 ships. Hoja is sworn to [[being-henzoshuiwo|Shuiwojai Henzo]], and Rinjai stands with [The Strait]{.name data-type="affiliation"} bloc.

## The Land

The lesser island lies at the mouth of the strait, and every ship that crosses between the Nine Mountains and the mainland passes within sight of Rinjai's coast. The mountain is steep and the shore is cut with coves, so there is little level ground; the terraces are small and the harbors are many. The domain's rice is thin, and its wealth comes in by sea.

Rinjai's roll names the three villages below; smaller terraces and landings under their headmen supply the rest of the 26,000 bales.

| Village | Meaning        | Kind         | Holder                                  | Livelihood                      | Assessed |
| ------- | -------------- | ------------ | --------------------------------------- | ------------------------------- | -------: |
| Jawo    | Blade Sea      | Demesne      | The lord's granary at Rinwu             | The raiders' harbor             |      700 |
| Hennu   | Tiger Terraces | Court estate | The Emperor, through the lord's granary | Rice                            |    1,100 |
| Sudu    | Serpent Road   | Fief         | A Shwizhwo of the domain                | The switchback road over Rinjai |      900 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Rinjai is provisioned from the lord's villages, and its Tanchei keep the mountain record for a house that holds the sea gate of the realm.

## Retainers

The Wohou of Rinjai serve the house for stipends in bales, and the retainers are first of all captains: a household's standing is measured in hulls. The Shwizhwo who holds [Sudu]{.name data-type="place/settlement"} keeps the switchback road over the mountain and owes the lord men in war.

## Fleet and Muster

The muster is 650 men and 25 ships. The ships lie at [Jawo]{.name data-type="place/settlement"}, and they are the raiders of the Nine: they cross the strait to the southern coast of the [[affiliation-tantsouempr|Empire of Tantsou]], which the lords of the Nine count their right, and the empire counts House Rinjai its nemesis. Hoja adds his 650 men and 25 ships to Shuiwojai's 1,950 and 60, so the Strait bloc stands at 2,600 men and 85 ships.

## Current Situation {#present}

In 640 AF Hoja's raiders hold a Tantsou prefect taken off the mainland coast, and two demands fall on the red hall. The court wants the man returned as a gesture of heaven's magnanimity, and a Tantsou envoy has asked at [[place-lengwou|Lengwou]] for the same. Shuiwojai wants the ransom. Hoja holds the prefect and owes Henzo his oath, and whichever of the two he satisfies, he disappoints the other.

A mainland [[doc-vesseljunks|war junk]] off the coves is read as a demand for the prefect or for the harbor.

## History {#history}

Rinjai is sworn to Shuiwojai, and the two houses form the Strait bloc that the [[lore-empseatwar|War of the Empty Seat]] left standing ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

Rinjai is sworn to [[affiliation-shuiwojaidmn|Shuiwojai]] and allied with it, and the two houses together form the Strait bloc, which wants Shuiwojai Henzo named Teng Ja. [[affiliation-hojujaidmn|Hojujai]] is the rival of Shuiwojai.

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[place-rinjai|Rinjai]]
: the mountain of the domain

[[place-rinwu|Rinwu]]
: the castle town and seat

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait

[[affiliation-shuiwojaidmn|Shuiwojai Domain]]
: the house to which Rinjai is sworn

[[affiliation-tantsouempr|Empire of Tantsou]]
: the mainland empire across the strait
