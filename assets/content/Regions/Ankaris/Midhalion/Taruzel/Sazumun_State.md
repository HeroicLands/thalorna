---
shortcode: sazumun
name: {full: Sazumun, demonym: Sazumunian}
type: affiliation
subType: polity
description: "The river-mouth city-state of Taruzel whose merchant guilds, meeting in the House of Factors, govern the flow of goods between the Dunhari desert and the sea."
data:
  lang: taru
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      The merchant guilds' councils, meeting in the House of Factors above the harbor, hold absolute power, and keep it by an elaborate system of tariffs, trading monopolies and agreements between the guilds.
    ranks:
      - level: 0
        title: Outside Protocol
        description: >-
          Having broken guild protocol: no harbor master accepts the vessel, no crew signs on, and no guild trades with the offender.
      - level: 1
        title: Unfree
        description: Bound in service or debt-bondage, holding neither property nor the right to contract.
      - level: 2
        title: Resident
        description: Living on the quays under the guilds' protection, without the city's freedom or any voice in the guilds.
      - level: 3
        title: Freeman
        description: Enrolled in the city's register, entitled to trade inside the guilds' rules and plead in the city's courts.
      - level: 4
        title: Guildsman
        description: Sworn to one of the merchant guilds, trading under its monopolies and bound by its agreements.
    offices:
      Speaker of the House of Factors:
        description: >-
          Held by a Guildsman who sits as a Merchant Prince, chosen by the House. Calls the guilds' councils to sit and reads their agreements into the House's register.
        heldBy: 4
      Merchant Prince:
        description: >-
          Held by a Guildsman. Sits in the House of Factors, where the guilds' councils meet and decide for the city.
        heldBy: 4
      Guild Master:
        description: >-
          Held by a Guildsman, chosen by his guild. Heads a merchant guild and speaks for it in its council.
        heldBy: 4
      Factor:
        description: >-
          Held by a Guildsman. Trades under a guild's seal on its behalf, and answers to it for every cargo that crosses the quays in its name.
        heldBy: 4
      Keeper of the Tariff:
        description: >-
          Held by a Guildsman who is a Guild Master. Keeps the schedule of tariffs the House of Factors sets, and the record of who has paid them.
        heldBy: 4
      Registrar of Monopolies:
        description: >-
          Held by a Guildsman who is a Guild Master. Keeps the roll of each guild's monopolies and of the agreements between the guilds, and names the guild a dispute belongs to.
        heldBy: 4
      Harbor Master:
        description: >-
          Held by a Guildsman who is a Factor, named by the House. Accepts or refuses every vessel by guild protocol, and turns away any captain outside it.
        heldBy: 4
  seat: sazumun2
  population: {actual: 2500000}
  territorial_population: {actual: 2500000}
  settlements:
    - settlement: Numarun
      polity: affiliation-sazumun
      location: place-visizel
      type: village
      fortification: none
      stronghold: null
      population: {actual: 790}
      market: local
      notes: "Where They Value. A brick village of the lower Alz valley at a bridge on the valley road, with a mill on the river and a guild toll post that stops every timber cart."
    - settlement: Yashilel
      polity: affiliation-sazumun
      location: place-visizel
      type: village
      fortification: none
      stronghold: null
      population: {actual: 920}
      market: local
      notes: "Green Ground. A farm village of Visizel's western plain whose grain, orchards and vegetable gardens are watered from springs."
    - settlement: Tasirun
      polity: affiliation-sazumun
      location: place-visizel
      type: village
      fortification: none
      stronghold: null
      population: {actual: 450}
      market: local
      notes: "Salt Place. A village of salt-makers on the beaches south of the Alz mouth, whose salt Sazumun sells as its own."
    - settlement: Bibudun
      polity: affiliation-sazumun
      location: place-visizel
      type: encampment
      fortification: none
      stronghold: null
      population: {actual: 120}
      market: local
      notes: "Great Place. A summer felling camp of bark-and-board huts in the upper Alz woods, below the Haduruni's stone heaps, whose trunks go down the river on the winter flood."
    - settlement: Pazasar
      polity: affiliation-sazumun
      location: place-visizel
      type: village
      fortification: none
      stronghold: null
      population: {actual: 330}
      market: local
      notes: "Where the Lookout Is Kept. A fishing harbor of Visizel's dry eastern coast, looking out over the Tamzir Shoals and trading with Khamisar."
  economy: [affiliation-tarmex, lore-trzlncrncy]
  lore: [humanflk]
  parents: [cnfdrtntrzlnstts]
  relations: {arldnpnthn: aligned}
  packFolder: taruzel
sohl: {system: {commonSkills: [taruzelilng]}}
---

The [[place-houseoffactors|House of Factors]] stands above Sazumun's harbor, and the merchant guilds that meet in it hold absolute power in the city-state. Sazumun is one of the five island city-states of the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], some 2.5 million people around the city of [[place-sazumun2|Sazumun]] at the mouth of the [[place-alzriver|Alz River]], and it is the conduit through which goods flow between the Dunhari desert trade that crosses the strait, the market towns of the islands and the sea routes that connect the [[place-taruzelrgn|Taruzel Region]] to the western realms.

Kind
: port city-state, governed by its merchant guilds

Language
: [[skill-taruzelilng|Taruzeli]], which also governs its naming

Faiths
: the [[affiliation-arldnpnthn|Aureldian Pantheon]] and the [[affiliation-ashanpnthn|Ashaian Pantheon]]

## Who Decides

The guilds' councils decide, and nothing else in Sazumun does. Competition between the guilds is fierce and disciplined: they keep an elaborate system of tariffs, trading monopolies and agreements that regulates commerce with surgical precision. The guilds have learned that stability, however rigidly kept, yields more wealth than chaos, and their means of keeping it are simple. A ship's captain who breaks guild protocol finds no harbor master willing to accept her vessel and no crew willing to work for her.

## Current Situation {#present}

Sazumun's guilds keep their order, and the black board at the foot of the House of Factors' stair never holds fewer than forty names. Its harbor's tariff falls due when goods leave the quay, and most of what waits in between waits in the warehouses of the [[affiliation-hitusuni|Hitusuni]], whose head, [[being-ashurazhitus|Ashuraz Hitusuni]], courts the [[affiliation-merazuni|Merazuni]]'s clerks for a moneylender's charter. A warehouse guard, [[being-pzsnkhdzm|Pazasan Khidizum]], has spent years recording what leaves those warehouses without a tariff, and his record has gone missing. The [[affiliation-freecaptains|Free Captains]] still hold the house's receipts for the war's prize cargoes. The timberwright [[being-zttyblnn|Zattuya Balinuni]] has been asked to mark next winter's whole cut of keel timber in the Alz woods for one buyer, to the lengths of the Corsair League's galleys, and the League has ordered nothing. Three foreign merchantmen have stuck on the Alz bar since spring with the guild's pilots aboard.

## Who Lives Here

Sazumun's people are a polyglot mixture of Taruzeli merchants, Dunhari traders, Ashaian priests and adventurers from every corner of the known world. The city keeps an uneasy religious balance, with temples of the Aureldian gods standing near shrines of the Ashaian ones, and the merchant councils recognize both as legitimate paths.

## Commerce and Currency {#commerce}

The tariffs the House of Factors sets are paid in the [[lore-trzlncrncy|Taruzelian currency]], issued under the [[affiliation-merazuni|Merazuni]] of the [[affiliation-vezakuni|Vezakuni]]. Its denominations are the Vilérian ones—Solden, Ardin and Bit—on Taruzelian reserves rather than the Vilérian reserves of [[affiliation-tarmex|the Tarmeks Orzan]], and the Taruzelian Solden is slightly underweight by the Vilérian standard. The Merazuni's moneylenders carry the banking; Vilérian scrip goes unhonored on Sazumun's quays, as Taruzelian scrip does in Vilérian territory.

## History {#history}

Sazumun's name is the toll's, and the city has always lived by what passes its quays. During the war of independence the captains of the flotilla stored their prize cargoes in the Hitusuni's bonded warehouses under the house's seal, and when the guilds outlawed the most stubborn of those captains the house kept the cargoes and the seals ([[lore-taruzelbetrayal|The Betrayal of the Revolution]]). Under the charter the city's merchant guilds kept their absolute rule from the House of Factors, and the Hitusuni have sat in its hall longer than any other house.

## Hooks {#hooks}

- **The guard's record.** [[being-pzsnkhdzm|Pazasan Khidizum]]'s record of the cargoes that left the Hitusuni warehouses untaxed has gone from his lodgings, and he wants a party to find it before whoever has it decides what to do with it.
- **The keel timber.** [[being-zttyblnn|Zattuya Balinuni]] wants to know who is buying the Alz keel timber before she marks a single tree.

## See Also {#see-also}

[[place-sazumun2|Sazumun]]
: the city itself

[[affiliation-cnclhtsl|Council of Hitusel]]
: the town government of Visizel, under the city-state

[[place-alzriver|Alz River]]
: the river whose mouth makes the harbor

[[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the parent polity

[[skill-taruzelilng|Taruzeli]]
: the naming tradition

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: the western religious tradition

[[affiliation-ashanpnthn|Ashaian Pantheon]]
: the eastern religious tradition

[[affiliation-besikar|Besikar]], [[affiliation-yamuzel|Yamuzel]], [[affiliation-qudumel|Kudumel]], [[affiliation-bazunel|Bazunel]]
: the sister city-states
