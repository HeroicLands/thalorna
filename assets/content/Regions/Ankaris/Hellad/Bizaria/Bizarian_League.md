---
shortcode: byzarianlg
name: {full: Bizarian League}
type: affiliation
subType: polity
description: "Confederation of five city-states at the crossroads of east and west—neither kingdom nor loose alliance, but a commercial pact binding merchant-princes under common tolls and collective naval defense."
data:
  templatePriority: null
  demonym: Bizarian
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      A league of trading city-states governed by hereditary rulers and merchant houses together, navigating between the great powers with careful neutrality.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          Expelled from the city's register: no charter, no protection, no standing in its courts, and every contract void.
      - level: 1
        title: Unfree
        description: Bound in service or debt-bondage, holding neither property nor the right to contract.
      - level: 2
        title: Resident
        description: >-
          Dwelling and laboring in the city under its protection, without its freedom or a vote in it.
      - level: 3
        title: Freeman of the City
        description: Enrolled in the city's register, entitled to trade in its markets and plead in its courts.
      - level: 4
        title: Guild Master
        description: >-
          Head of a chartered trade, speaking for it before the Council and answerable for its members' conduct.
      - level: 5
        title: House Factor
        description: >-
          Managing the affairs of one of the great houses—its warehouses, its ships, its correspondents abroad.
      - level: 6
        title: House Head
        description: Master of a merchant house, its capital and its name, and an elector of the Council.
      - level: 7
        title: Councilor
        description: Sitting on the Council that governs the city, by weight of the house behind him.
      - level: 8
        title: First of the Council
        description: Presiding over the Council for a term, and holding the city's seal while he does.
    offices:
      First of the Council: >-
        Presiding officer of the governing council, elected by it for a fixed term and holding the city's seal.
      Councilor: Member of the governing council, seated by the standing of the house he heads.
      Chancellor: Keeper of the city's charters, treaties and correspondence.
      Treasurer: >-
        Keeper of the city's revenue—its customs, its tolls, and the loans it raises against them.
      Harbormaster: Warden of the port, its pilots, its wharves and the dues levied on every hull that enters.
      Master of the Mint: Keeper of the coin struck in the city's name and of the standard it is struck to.
      Consul Abroad: The city's resident agent in a foreign port, holding its seal for trade disputes there.
      Captain of the Watch: Commander of the city's guard and of the militia its guilds are bound to raise.
      Warden of the Weights: >-
        Inspector of measures, coin and quality in the markets—the office that makes the city's word good.
      Guild Master: Head of a chartered trade, speaking for it before the Council.
      Arbitrator: >-
        Professional settler of disputes between houses under the commercial custom, whose rulings the Council enforces.
  seat: khryshteikhos2
  population: {actual: 1200000}
  territorial_population: {actual: 1200000}
  settlements:
    - settlement: Pilvelion
      polity: affiliation-byzarianlg
      location: place-northrnmrch
      type: village
      fortification: minimal
      stronghold: null
      population: {actual: 460}
      market: local
      notes: "Threshold Place. A village on the grain road where the Lord of the Northern March keeps his household and holds his court."
    - settlement: Hulition
      polity: affiliation-byzarianlg
      location: place-northrnmrch
      type: village
      fortification: none
      stronghold: null
      population: {actual: 390}
      market: local
      notes: "Wood Place. A village of barley and cattle in a sheltered valley of oak and pine, which sells its timber down to Krusteikhos."
    - settlement: Tulvazena
      polity: affiliation-byzarianlg
      location: place-northrnmrch
      type: village
      fortification: none
      stronghold: null
      population: {actual: 340}
      market: local
      notes: "Horse Place. A border village by the frontier where the autumn horse-fair meets, whose families have married Velanthian drovers for generations."
    - settlement: Melvarion
      polity: affiliation-byzarianlg
      location: place-northrnmrch
      type: hamlet
      fortification: minimal
      stronghold: fort
      population: {actual: 60}
      market: subsistence
      notes: "Watch Place. A hamlet beside a way-fort at a pass of the grain road, which the League pays and staffs, where snow closes the pass for a third of the year."
    - settlement: Zalzhelena
      polity: affiliation-byzarianlg
      location: place-eastrnmrch
      type: village
      fortification: palisade
      stronghold: null
      population: {actual: 520}
      market: local
      notes: "Mine Place. A palisaded mining village in the passes, which feeds the smelters of Argirteikhos."
    - settlement: Kionteikhos
      polity: affiliation-byzarianlg
      location: place-eastrnmrch
      type: hamlet
      fortification: minimal
      stronghold: fort
      population: {actual: 90}
      market: local
      notes: "Snow Wall. A hamlet of garrison families around a way-fort on the pass road, snowbound from late autumn to spring."
    - settlement: Hidirvelion
      polity: affiliation-byzarianlg
      location: place-eastrnmrch
      type: hamlet
      fortification: minimal
      stronghold: fort
      population: {actual: 80}
      market: subsistence
      notes: "Trough Place. A hamlet at a spring-fort and caravanserai on the steppe margin, where the camps that winter under the League's truce sell horses."
    - settlement: Selvazhion
      polity: affiliation-byzarianlg
      location: place-southrnmrch
      type: village
      fortification: minimal
      stronghold: fort
      population: {actual: 420}
      market: local
      notes: "Tent Place. A village by a caravanserai-fort on the Dunhara road, where Dunhari caravans camp under the League's truce and conscript foot keep the post."
    - settlement: Skitena
      polity: affiliation-byzarianlg
      location: place-southrnmrch
      type: village
      fortification: none
      stronghold: null
      population: {actual: 310}
      market: local
      notes: "Leather Place. A herding village under poplar and plane by a watercourse of the upland, whose hides go down to the hideworkers of Bizaris."
  economy: [affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: [vylarinmpr]
  relations:
    arldnpnthn: aligned
    vylarinmpr: unaligned
    cnfdrtntrzlnstts: rival
    kngdmmrdd: unaligned
  packFolder: byzaria
sohl: {system: {commonSkills: [byzarnlng]}}
---

The League council meets in the [Merchant Hall]{.name data-type="place/structure"} of [[place-khryshteikhos2|Krusteikhos]], a vast, ornate building that is parliament and exchange at once, and the business on its table is narrow: the pay of the forts, the common tolls, the joint fleet and army, the three marches, and quarrels between member city-states. Everything else belongs to the city-states. The Bizarian League is a confederation of five city-states at the crossroads of the eastern and western parts of the [[place-ankrscntnnt|Ankaris Continent]], and it is a commercial pact. Its members grant one another trade privileges, charge outsiders common tolls and defend one another, and each governs itself inside its own walls. About 1,200,000 people live under it in [[place-byzariargn|Bizaria]].

The League's power is its position. It holds the overland routes that link the markets of [[place-midhalnrgn|Midhalión]] to the [[place-khzryndsrtrgn|Khazrin Desert Region]], to the [[place-dunharargn|Dunhara Region]] and to the distant east, and an outsider remembers it for the bargain: a League contract is slow to make, exact to the word, and kept.

## The Five City-States

- [[affiliation-khryshteikhos|Krusteikhos]], _the Golden Fortress_, is the wealthiest and most politically influential of the five and the League's capital. The council convenes in its Merchant Hall, its banking houses finance trade across half of Ankaris, and its merchant-princes set the League's foreign policy, or try to.
- [[affiliation-nesthiros|Nesthiros]], _the Sea-Between_, is the League's principal seaport on the Vilérian coast, where maritime and overland trade meet. Its harbor is one of the busiest in the eastern [[place-vylarianse|Vilérian Sea]], and its shipyards build the fast galleys that protect League commerce from pirates and from Taruzelian competitors.
- [[affiliation-karvashion|Karvashion]], _the Green Caravanserai_, is an inland town at the junction of the caravan routes east toward the Khazrin and south toward Dunhara. Eastern goods—spices, silk, incense—first enter League hands in its vast bazaars and caravanserais, and its caravansary masters are famously shrewd.
- [[affiliation-argyrteikhos|Argirteikhos]], _the Silver Citadel_, is a fortified mountain town guarding the eastern passes into Bizaria. Its garrison keeps the mountain routes open and discourages eastern warlords and desert raiders, and its silver mines pay for the League's collective defense.
- [[affiliation-orashion|Órashion]], _Blackstone_, is a mining and manufacturing town in the mountainous interior, built on rich deposits of iron and semi-precious stones. It makes the arms, armor and metalwork the other city-states trade, and its craftsmen are renowned throughout the region. It is the least glamorous of the five and the one the others could least do without.

## Who Decides

Each city-state keeps its own council, its own coin standard, its own courts and its own guard. Inside the walls, hereditary rulers and merchant houses govern together, with an elaborate bureaucracy that manages trade, taxation and relations with the other city-states. The council of each city-state sits by the weight of the houses behind its members, and its First of the Council, elected by the council for a fixed term, holds the city-state's seal while he presides.

The League council is where the city-states meet, and weight there is counted three ways. Krusteikhos's bankers dominate it by money, Nesthiros's admiralty by ships, and Argirteikhos's military governor by the plain fact that the League's prosperity rests on his garrison. The council governs only three districts directly, the [[place-eastrnmrch|Eastern March]], [[place-southrnmrch|Southern March]] and [[place-northrnmrch|Northern March]]: frontier country outside every city-state's charter, held by lords the council commissions and can dismiss, garrisoned by conscripts all five city-states raise, and paid for from the common treasury and the silver of Argirteikhos, while imperial officers hold the passes, the tariffs and the muster in law and set the rolls and the tariff.

The five cities bound themselves in [[lore-heladcompact|the Compact of the Five]] in 157 BF, and their councils re-swore it in about 571 AF ([[lore-heladreswear|The Re-swearing of the Compact]]). [[lore-heladeastwar|The Eastern War]] dissolved the Compact by edict about 209 AF and annexed the League as a province of the [[affiliation-vylarinmpr|empire]].

A city-state's officers are the people a trader meets. The Chancellor keeps its charters, treaties and correspondence; the Treasurer keeps its customs, its tolls and the loans it raises against them; the Harbormaster keeps the port, its pilots, its wharves and the dues on every hull that enters; and the Master of the Mint keeps the coin struck in the city's name and the standard it is struck to. A Consul Abroad holds the city's seal for trade disputes in a foreign port. The Captain of the Watch commands the city guard and the militia the guilds are bound to raise. The Warden of the Weights inspects measures, coin and quality in the markets, and his is the office that makes the city's word good. A Guild Master speaks for a chartered trade before the council and answers for its members' conduct, and an Arbitrator settles disputes between houses under the commercial custom.

A house factor of Nesthiros explains the order of things to a Taruzelian buyer at his first contract: "Do not take a quarrel to the council. The council has never heard of you. Take it to an arbitrator you and your counterpart both name, and bring your copy of the terms, because he will ask for it before he asks your name."

Standing in a League city-state runs from the register outward. A freeman of the city-state is enrolled in its register, trades in its markets and pleads in its courts. Below him are the resident, who lives and works under the city's protection without its freedom or a vote, and the unfree, bound in service or debt with no property and no right to contract. Below them all is the man struck from the roll: no charter, no protection, no standing in the courts, and every contract he holds void. Above the freeman stand the guild master, the house factor who manages a great house's warehouses, ships and correspondents abroad, the house head who masters its capital and its name and elects the council, the councillor, and the First of the Council.

## People and Faith

Bizarian culture joins Helionite intellectual traditions, Vilérian administrative practice, and eastern influences from [[place-taruzelrgn|Taruzel]] and the desert peoples. The cities and towns are multilingual and multi-faith, full of merchants, scholars and travelers from every corner of Ankaris. Bizarians are master traders and diplomats, practiced at crossing the cultural divide between east and west, and their cities and towns are famous for their bazaars, silk-weavers, jewelers and spice markets. In those bazaars western Vilérian goods meet eastern spices, Dunhari incense and the occasional luxury from the [[place-vedyarargn|Vedyara Region]] or the [[place-tantsouregin|Tantsou Region]]. [[skill-byzarnlng|Bizarian]], the League's trade tongue, has more words for kinds of business agreement than most languages have for colors.

The faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]] are dominant, in a distinct eastern rite that puts mysticism, contemplation, personal revelation and elaborate ritual ahead of institutional authority. Its clergy are monks more than priests, and their monasteries are centers of learning, of manuscript copying, and of quiet political influence. The [[affiliation-ashanpnthn|Ashaian Pantheon]] has a significant following as well, above all among the merchant communities with eastern connections.

## Neutrality and War

The League steers between the great powers with careful neutrality. The [[affiliation-vylarinmpr|Vilérian Empire]] holds the League in law and keeps the passes, the tariffs and the muster through its own officers, and a legate is rumored to be on his way; the [[affiliation-cnfdrtntrzlnstts|Taruzelian]] guilds would like to dominate its trade, and [[affiliation-cnfdrtntrzlnstts|Taruzel]] is the League's great rival at sea; the Asháian-worshipping peoples to the east regard it as a useful but unreliable partner. The League survives by being indispensable to all of them, and its merchants chafe at the imperial claim.

Its wars are border wars, against desert raiders, steppe tribes and the occasional eastern warlord. Conscripts fight them under the march lords, and the council contracts mercenary companies when the frontier turns dangerous.

## Current Situation {#present}

The League is annexed in law and governed by its own councils; the council in the Merchant Hall holds the three marches and the common treasury, and the imperial officers' hold on the passes, tariffs and muster is the claim the merchants chafe at.

## Commerce and Currency {#commerce}

Each city-state strikes its own coin, and the League as a whole uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard, with full access to the paper-script system through [[affiliation-danvar|Danvar]] moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The Bizarian League, a province of the empire in law, takes full part in the trade and banking infrastructure of the Vilérian system. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

The five cities bound themselves in [[lore-heladcompact|the Compact of the Five]] in 157 BF, the year after they walled the foothill springs together in [[lore-heladwells|the Battle of the Wells]]. [[lore-heladeastwar|The Eastern War]] of about 209 to about 214 AF annexed the League as a province and dissolved the Compact by edict, and the cities kept their councils. The councils swore the Compact again in about 571 AF, paid and staffed the frontier garrisons themselves and took the three marches as common territory ([[lore-heladreswear|The Re-swearing of the Compact]]). The settlement of about 619 AF freed the Aureldian crowns only, and the League stayed a province in law ([[lore-crownssettle|The Settlement of the Crowns]]).

## See Also {#see-also}

[[place-byzariargn|Bizaria Region]]
: the League's country, its coast, plateau and passes

[[lore-byzarianclt|Bizarian]]
: the culture of the bargain

[[affiliation-khryshteikhos|Krusteikhos]], [[affiliation-nesthiros|Nesthiros]], [[affiliation-karvashion|Karvashion]], [[affiliation-argyrteikhos|Argirteikhos]], [[affiliation-orashion|Órashion]]
: the member city-states

[[affiliation-cncltwlvbzrs|Council of Twelve of Bizaris]], [[affiliation-mrchntcnsrtchr|Merchant Consortia of Krisamar]], [[affiliation-mgstrcythls|Magistracy of Thálassos]], [[affiliation-cnclslmr|Council of Selímara]], [[affiliation-cnclkstrsh|Council of Kostaros Harbor]], [[affiliation-hrbrbrdthsln|Harbor Board of Thessalon]], [[affiliation-vllgcnclmrshfld|Village Council of Marshfeld]], [[affiliation-vllgcnclvrdn|Village Council of Veridon]]
: the councils of the lesser towns and villages, which answer to the League directly

[[place-eastrnmrch|Eastern March]], [[place-southrnmrch|Southern March]], [[place-northrnmrch|Northern March]]
: the districts the council holds directly

[[affiliation-vylarinmpr|Vilérian Empire]], [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the western powers it steers between

[[place-khzryndsrtrgn|Khazrin Desert Region]], [[place-dunharargn|Dunhara Region]]
: the eastern trade routes

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: the gods, in their eastern rite
