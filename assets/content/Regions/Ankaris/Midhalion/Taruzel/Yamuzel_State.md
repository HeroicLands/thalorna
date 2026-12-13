---
shortcode: yamuzel
name: {full: Yamuzel}
type: affiliation
subType: polity
description: "Naval stronghold of the Confederation of Taruzelian States on the narrows between the Taruzelian islands—fortress-city whose admirals command the confederation's most powerful warships."
data:
  templatePriority: null
  english: {demonym: "Taruzelian", reading: "tar-oo-ZEL-ee-un"}
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      The Admiral's Council, drawn heavily from the admirals' families, under a First of the Council who holds the seal for his term; a family's standing is counted in ships commanded and battles won.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          Expelled from Yamuzel's register and its muster: no protection, no berth in its yards and no place on its walls at the Fleet Review.
      - level: 1
        title: Unfree
        description: Bound in service or debt-bondage, holding neither property nor the right to contract.
      - level: 2
        title: Resident
        description: Living and working under the fortress's protection without the city's freedom or a vote.
      - level: 3
        title: Freeman
        description: >-
          Enrolled in the city's register, with its markets and courts open to him; the veterans of the Shoals are freemen still waiting for the land and guild places they were promised.
      - level: 4
        title: Admiral
        description: >-
          Having commanded a squadron of the city's warships, and head of one of the admirals' families on the strength of it.
    offices:
      First of the Council:
        description: >-
          Held by a Freeman or an Admiral who sits as a Councilor, elected by the Admiral's Council for a fixed term. Presides over the council and holds the city's seal.
        heldBy: 3
      Councilor:
        description: >-
          Held by a Freeman or an Admiral, by the weight of his house, which is usually a naval one. Sits on the Admiral's Council.
        heldBy: 3
      Captain:
        description: >-
          Held by a Freeman or an Admiral. Commands a ship of the city, and counts her in his family's standing.
        heldBy: 3
      Warden of the Strait Fortress:
        description: >-
          Held by an Admiral. Commands the fortress over the narrows, under whose walls every hull passing through the archipelago must go.
        heldBy: 4
      Master of the Naval Yards:
        description: >-
          Held by an Admiral, or by a Freeman who commands a ship. Keeps the yards that build and maintain the Confederation's warships.
        heldBy: 3
      Commander of the Marines:
        description: >-
          Held by an Admiral. Commands the marine infantry, the nearest thing Taruzel has to a professional standing army.
        heldBy: 4
      Harbormaster:
        description: >-
          Held by a Freeman who commands a ship, named by the council. Keeps the port, its pilots and the order of ships at the Fleet Review.
        heldBy: 3
  seat: yamuzel2
  population: {actual: 2200000}
  territorial_population: {actual: 2200000}
  settlements:
    - settlement: Hamirel
      polity: affiliation-yamuzel
      location: place-khamisar
      type: village
      fortification: none
      stronghold: null
      population: {actual: 850}
      market: local
      notes: "Warm Ground. A farm village on the southern terraces in the lee of Khamisar's ridge, selling its wine and bread on the shore road, where many of the farmers served in the fleet in the war."
    - settlement: Lamuzel
      polity: affiliation-yamuzel
      location: place-khamisar
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-tanaduni
      population: {actual: 520}
      market: local
      notes: "Content Ground. A terrace village above the shore on the stretch of the southern slope leased to the Tanaduni, beside the plots marked out with numbered white stones."
    - settlement: Ramuzun
      polity: affiliation-yamuzel
      location: place-khamisar
      type: village
      fortification: none
      stronghold: null
      population: {actual: 340}
      market: local
      notes: "Loud Place. A fishing harbor in a northern cove under Khamisar's rough slopes, where the sheep are grazed and the timber the Naval Yards can use is cut."
    - settlement: Sufilun
      polity: affiliation-yamuzel
      location: place-milazun
      type: village
      fortification: none
      stronghold: null
      population: {actual: 610}
      market: local
      notes: "Where the Fragrance Is Made. A rose village at the head of one of Milazun's southern valleys, built round its still-house and its cistern, whose whole people pick the roses before sunrise in the harvest."
    - settlement: Namurel
      polity: affiliation-yamuzel
      location: place-milazun
      type: village
      fortification: none
      stronghold: null
      population: {actual: 290}
      market: local
      notes: "Ground of Rest. A village below the thyme scrub of Milazun's hills, where its hives stand in rows of clay pipes and its honey tastes of thyme."
    - settlement: Lamizun
      polity: affiliation-yamuzel
      location: place-milazun
      type: village
      fortification: none
      stronghold: null
      population: {actual: 230}
      market: local
      notes: "Blue Place. A fishing cove on Milazun's northern shore, whose boats cross daily to Khamisar's southern shore in a few hours."
  economy: [affiliation-tarmex, lore-trzlncrncy]
  lore: [humanflk]
  parents: [cnfdrtntrzlnstts]
  relations: {arldnpnthn: aligned, ashanpnthn: aligned}
  packFolder: taruzel
sohl: {system: {commonSkills: [taruzelilng]}}
---

In Yamuzel a family's standing is counted in ships commanded and battles won. The city built the fleet that won [[lore-tamzirbattle|The Battle of Tamzir Shoals]] ([[place-tamzirshoals|Tamzir Shoals]]), and it is military as much as mercantile: its admirals command the most powerful warships of the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], and its marine infantry are the nearest thing Taruzel has to a professional standing army. The city-state holds the fortified city of [[place-yamuzel2|Yamuzel]] on the narrows between the Taruzelian islands, and some 2.2 million people.

## Who Decides

The great families are admirals' families, and the [Admiral's Council]{.name data-type="affiliation/governmental"} that governs the city is drawn heavily from them. The city's festivals turn on martial display rather than commercial spectacle, and the greatest of them, the annual [[lore-fleetreview|Fleet Review]] in memory of the Shoals, draws visitors from across the Confederation.

The council's forms are the ones every Taruzelian city shares—a First of the Council holding the seal for his term, councilors seated by the weight of their houses, a Harbormaster over the port—but in Yamuzel the house behind a councilor is usually a naval one, where in [[affiliation-besikar|Besikar]] it is a banking or trading one. The [[affiliation-corsairleg|Corsair League]] has its strongest roots here.

## The Veterans

Yamuzel's population includes a large community of war veterans: sailors and marines from the war of independence who settled here afterward. They fought for Taruzelian freedom and were promised land, status and guild membership, and none of it was honored. They are a politically potent group, and a more frustrated one every year. The [[affiliation-auricompct|Auric Compact]] and the other great guilds regard them as a nuisance, and the veterans regard the guilds as traitors to a cause the guilds financed and never bled for.

That is why Yamuzel is the city where the captain of [[affiliation-thetamzir|the Tamzir]] has the most connections, and the most enemies.

## Current Situation {#present}

Yamuzel's veterans are nearer open anger than at any time since the outlawing, and the city is preparing for the [[lore-fleetreview|Fleet Review]]. In the halls of the Veterans' Quarter the talk has turned from strikes to a rising, [[being-rzznpddn|Razzina Padduni]]'s hall is where the harbor's veterans gather to talk, and the man they want to lead them is [[being-zbzmjkdn|Zabuzum Jakuduni]], who has not answered. On [[place-khamisar|Khamisar]]'s south slope veterans plow marked plots they say were promised them, on land leased to the [[affiliation-tanaduni|Tanaduni]], an admirals' family, and the Admiral's Council has been asked for marines to clear them before the Review. The marines are veterans' sons. On the height, [[being-dlzrtndn|Delzuru Tanaduni]] of the [[affiliation-tanaduni|Tanaduni]] presses the Grand Council for a League toll on every hull through the narrows, and the foreign masters in the roads mean to resist it.

:::secret {title="The last boat"}
The Commander of the Marines has placed a League galley outside the Fleet Review's line, with orders to wait off the cape for its last boat. [[being-nzzntrshn|Nazzuna Tarshuni]], whose boat closes the Review this year, carries the rebels' written promise of prize money and means to read it from the narrows. She does not know the galley is waiting for her.
:::

## Commerce and Currency {#commerce}

The yards and the fleet are paid in the [[lore-trzlncrncy|Taruzelian currency]], administered through the [[affiliation-merazuni|Merazuni]] of the [[affiliation-vezakuni|Vezakuni]]. It keeps the Vilérian denominations (Solden, Ardin and Bit), backed by Taruzelian reserves rather than the Vilérian reserves of [[affiliation-tarmex|the Tarmeks Orzan]], with a Solden slightly underweight by the Vilérian standard. Merazuni-affiliated moneylenders handle the banking. Vilérian scrip is not honored in Yamuzel, and Taruzelian scrip is not honored in Vilérian territory.

## History {#history}

Yamuzel's admirals' families were the empire's sailors before they were the Confederation's, and its yards built the fleet that won the war. The legions' attempt to blockade the city in the war was broken, and in the early summer of 628 the squadrons of its houses, the Tanaduni's among them, sailed with the flotilla into the [[place-tamzirshoals|Tamzir Shoals]] and destroyed the empire's squadron ([[lore-tamzirbattle|The Battle of Tamzir Shoals]]). By the marines' account the Vilérian garrison gave up the Strait Fortress by treaty in the months after, and the first Fleet Review went through the narrows in 629. The veterans of the flotilla settled in the tenements below the height, in what became the Veterans' Quarter, and within two years of independence the shipowners had taken over the Corsair League their captains founded, and the captains who would not accept it had been outlawed ([[lore-taruzelbetrayal|The Betrayal of the Revolution]]).

## Hooks {#hooks}

- **The plots.** [[being-rzznpddn|Razzina Padduni]] wants witnesses on Khamisar's terraces when the marines come to clear the plowed plots, people with no stake in the quarrel whom the Council will believe.
- **The toll's votes.** A foreign master in the roads hires a party to learn how the Admiral's Council will vote on [[being-dlzrtndn|Delzuru Tanaduni]]'s toll, and Delzuru learns of the party within the day and invites it to dinner.

## See Also {#see-also}

[[place-yamuzel2|Yamuzel]]
: the city itself

[[affiliation-gldbrdshmlr|Guild Board of Shamular]]
: the town government of Milazun, under the city-state

[[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the parent polity

[[affiliation-corsairleg|Corsair League]]
: the guild with the strongest roots here

[[affiliation-besikar|Besikar]], [[affiliation-qudumel|Kudumel]], [[affiliation-bazunel|Bazunel]], [[affiliation-sazumun|Sazumun]]
: the sister city-states
