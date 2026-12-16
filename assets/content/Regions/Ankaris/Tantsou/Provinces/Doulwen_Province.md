---
shortcode: doulwenprv
name: {full: Doulwen Province, demonym: Doulwentsou}
type: affiliation
subType: polity
description: "The western province of Tantsou, where the Celestial Road comes down from the Khazrin passes, held from Doulwen by a younger Prince, a reformer rising fast at the young Emperor's ear."
tags: [polity, Tantsou, province]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held for the Emperor by a Prince of the Zhazho, who rules from Doulwen through his Wohou officers and his magistrates and taxes everything the Celestial Road carries into the empire.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One struck from the province's registers and put outside the Prince's courts.
      - level: 1
        title: Traveler
        description: >-
          A foreigner on the Celestial Road, holding a road classification for as long as his business and his tablet last.
      - level: 2
        title: Subject
        description: >-
          Entered in the registers of the province, whatever the caste.
    offices:
      Prince:
        description: >-
          Of the Zhazho, holding the western basins and the passes toward the Khazrin for the Emperor, and answering to the Emperor alone. Held by a Subject of the Zhazho caste.
        heldBy: 2
      Warden of the Passes:
        description: >-
          Wohou officer commanding the garrisons of the western passes and the customs-house at the head of the Celestial Road. Held by a Subject of the Wohou caste.
        heldBy: 2
      Road Assessor:
        description: >-
          Tanchei officer who documents, classifies and taxes the caravan goods unloaded at Doulwen. Held by a Subject of the Tanchei caste.
        heldBy: 2
      Magistrate:
        description: >-
          Reads the Teng Lou in the Prince's courts, and settles a foreign traveler's classification when the road brings one in. Held by a Subject.
        heldBy: 2
      "Officer":
        description: >-
          A Wohou who commands a pass garrison of the Prince's, or holds a district's revenue, courts and corvée. Held by a Subject of the Wohou caste.
        heldBy: 2
  seat: doulwen
  population: {actual: 22000000}
  territorial_population: {actual: 22000000}
  settlements:
    - settlement: The Western Pass Gate
      polity: affiliation-doulwenprv
      location: place-doulwenbsns
      type: village
      fortification: walled
      stronghold: null
      population: {actual: null}
      market: local
      notes: "The gate of the Palewall on the western pass, where the Celestial Road enters the empire: a hot, dusty desert village of garrison and customs-house behind walls of Khazari stone."
    - settlement: Gaushou
      polity: affiliation-doulwenprv
      location: place-doulwenbsns
      type: city
      fortification: walled
      stronghold: null
      holder: affiliation-doulwenprv
      population: {actual: 42000}
      market: regional
      notes: "Stone River. The river city below Doulwen where the caravan goods, documented and taxed at Doulwen, go onto the barges for the river cities."
    - settlement: Mainou
      polity: affiliation-doulwenprv
      location: place-doulwenbsns
      type: town
      fortification: walled
      stronghold: null
      holder: affiliation-doulwenprv
      population: {actual: 5800}
      market: regional
      notes: "Horse Field. A market town of the basins on the Celestial Road, where the horses that come east with the caravans are sold on."
    - settlement: Hounou
      polity: affiliation-doulwenprv
      location: place-doulwenbsns
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-doulwenprv
      population: {actual: 3600}
      market: local
      notes: "Plain Field. A market town of the irrigated basins, which grow most of the grain Doulwen eats."
    - settlement: Gauchai
      polity: affiliation-doulwenprv
      location: place-doulwenbsns
      type: village
      fortification: palisade
      stronghold: null
      holder: affiliation-doulwenprv
      population: {actual: 350}
      market: local
      notes: "Stone Peak. A mountain village above the western passes, whose soldier families man the garrisons there."
  economy: []
  lore: [humanflk]
  parents: [tantsouempr]
  relations: {tantsouempr: aligned}
  packFolder: tantsou
  culture: tantsouclt
sohl: {system: {commonSkills: [tantsoulng]}}
---

Doulwen Province is the western province of the [[affiliation-tantsouempr|Empire of Tantsou]], with about 22 million people. It holds the basins below the western mountains and the passes toward the [[place-khzryndsrtrgn|Khazrin]], where [[lore-celestialroad|the Celestial Road]] passes the gate of [[place-tantsouwall|the Palewall]] and comes down into the empire, and its Prince rules from the city of [[place-doulwen|Doulwen]], where the caravans unload. The gate on the western pass, with its garrison and customs-house, is hot and dusty, more a desert village than anything else, and its walls are Khazari stone and fantastic.

The mountain villages above the passes and the soldier families of their garrisons are of the [[lore-tantsoumrchclt|Tantsou Frontier Peoples]].

## Current Situation {#present}

Its Prince, [[being-chengzhodlwn|Chengzho]], of the [[lore-zhazho|Zhazho]], is a younger Prince, rising fast. He stands for reform, and he has the ear of the young Emperor, [[being-tengrauemp|Tengrau]]. The other three Princes watch him in the [[lore-weizhairui|Wei Zhai Rwi]], since the court's favor shifts with every reading of the stars, and a Prince who rises quickly is the one they work hardest to bring down.

He seeks foreign weight to add to his hold on the Emperor's ear, and he is the Prince who backs the request of the [[affiliation-kingdmdnvr|Kingdom of Dúnavarre]] for direct relations with the court at [[place-zhowen|Zhowen]] ([[scenario-embsydnvrtantsou|Embassy from Dunavarre to Tantsou]]{.show}).

## History {#history}

No army from the west has ever reached the empire across the Khazrin, and the desert has been crossed now and then by an imperial expedition. About 468 AF the tribes of the Khazrin were forced together for the third time, and the union never came near enough to Tantsou to threaten it ([[lore-thrdorqwnq|The Third Orghunoq]]). The frontier families of the passes have married into the soldier-settlers of the northern marches for generations.

The present Prince's rise belongs to the first years of the young Emperor's reign, the years of the drought and of Wongsen's rice.

## See Also {#see-also}

[[place-doulwen|Doulwen]]
: the seat

[[place-doulwenbsns|The Doulwen Basins]]
: the basins and passes the province holds

[[place-tantsouwall|The Palewall]]
: the empire's boundary on the western pass

[[affiliation-tantsouempr|Empire of Tantsou]]
: the empire the province belongs to
