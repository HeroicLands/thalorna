---
shortcode: byzarianlg
name: {full: Bizarian League}
type: affiliation
subType: polity
description: "Confederation of five city-states at the crossroads of east and west—neither kingdom nor loose alliance, but a commercial pact binding merchant-princes under common tolls and collective naval defense."
data:
  templatePriority: null
  english: {demonym: "Byzarian", reading: "bih-ZAIR-ee-un"}
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: >-
      A commercial pact of five self-governing city-states. A standing council in the Merchant Hall of Krusteikhos sets the common tolls, pays the forts and the joint fleet and army, holds the three marches and settles quarrels between members; imperial officers hold the passes, the tariffs and the muster in law.
    ranks:
      - level: 0
        title: Charterless
        description: >-
          Stripped of his charter and his contracts under the League council's Ordinance of Arbiters for taking private revenge; no member city-state honors a contract he holds.
      - level: 1
        title: Stranger Under the Truce
        description: >-
          A foreigner who trades or camps under the League's truce, a Dunhari caravan or a steppe camp wintering in the marches, protected at its forts and paying its common tolls, with no voice in its council.
      - level: 2
        title: Dweller of the League
        description: >-
          Lives within the League's bounds, in the common marches or under a member city-state's protection, enrolled in no member's register; the League's truce and walls cover him and its trade privileges do not.
      - level: 3
        title: Freeman of the League
        description: >-
          Enrolled in the register of a member city-state or of a town that answers to the League, which gives him the trade privileges the members grant one another and their common defense.
      - level: 4
        title: Merchant-Prince
        description: >-
          Heads, or is born to, a great house whose trade runs across the member city-states under the League's common tolls.
    offices:
      "Chair of the League Council":
        description: "Held by a League Councilor, elected by the council from among its members: a Merchant-Prince sent by a member city-state, or the military governor of Argirteikhos, a Freeman of the League who holds the governor's seat. Presiding officer of the League council; opens each session by reading the Compact of the Five aloud and keeps the council to its business: the pay of the forts, the common tolls, the joint fleet and army, the three marches and quarrels between members."
        heldBy: 3
      "League Councilor":
        description: "Held by a Merchant-Prince sent by a member city-state, by the weight of the house behind him, or by the military governor of Argirteikhos, a Freeman of the League, by the terms on which the Silver Citadel surrendered. Member of the League council in the Merchant Hall."
        heldBy: 3
      "Lord Commander":
        description: "Held by a Freeman of the League under the council's commission, which it can revoke. Commander of the Eastern March and the League's senior soldier; answers to the council, not to the military governor of Argirteikhos, and contracts mercenaries when the frontier turns dangerous."
        heldBy: 3
      "Lord of the Northern March":
        description: "Held by a Freeman of the League under the council's revocable commission; by custom a younger son of a Krustéikhian house. Holds the Northern March and guards the grain road to Velanthia."
        heldBy: 3
      "Clerk of the Merchant Hall":
        description: "Held by a Freeman of the League in the council's pay. Keeps the League council's records and the text of the Compact."
        heldBy: 3
      Arbiter:
        description: "Held by a Freeman of the League, named by both parties to a dispute between chartered men under the council's Ordinance of Arbiters. Rules on the clause and not on the man, and the guilds enforce the ruling."
        heldBy: 3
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

The League council meets in the [[place-merchanthall|Merchant Hall]] of [[place-khryshteikhos2|Krusteikhos]], a vast, ornate building that is parliament and exchange at once, and the business on its table is narrow: the pay of the forts, the common tolls, the joint fleet and army, the three marches, and quarrels between member city-states. Everything else belongs to the city-states. The Bizarian League is a confederation of five city-states at the crossroads of the eastern and western parts of the [[place-ankrscntnnt|Ankaris Continent]], and it is a commercial pact. Its members grant one another trade privileges, charge outsiders common tolls and defend one another, and each governs itself inside its own walls. About 1,200,000 people live under it in [[place-byzariargn|Bizaria]].

The League's power is its position. It holds the overland routes that link the markets of [[place-midhalnrgn|Midhalión]] to the [[place-khzryndsrtrgn|Khazrin Desert Region]], to the [[place-dunharargn|Dunhara Region]] and to the distant east, and an outsider remembers it for the bargain: a League contract is slow to make, exact to the word, and kept.

## The Five City-States

- [[affiliation-khryshteikhos|Krusteikhos]], _the Golden Fortress_, is the wealthiest and most politically influential of the five and the League's capital. The council convenes in its Merchant Hall, its banking houses finance trade across half of Ankaris, and its merchant-princes set the League's foreign policy, or try to.
- [[affiliation-nesthiros|Nesthiros]], _the Sea-Between_, is the League's principal seaport on the Vilérian coast, where maritime and overland trade meet. Its harbor is one of the busiest in the eastern [[place-vylarianse|Vilérian Sea]], and its shipyards build the fast galleys that protect League commerce from pirates and from Taruzelian competitors.
- [[affiliation-karvashion|Karvashion]], _the Green Caravanserai_, is an inland town at the junction of the caravan routes east toward the Khazrin and south toward Dunhara. Eastern goods—spices, silk, incense—first enter League hands in its vast bazaars and caravanserais, and its caravansary masters are famously shrewd.
- [[affiliation-argyrteikhos|Argirteikhos]], _the Silver Citadel_, is a fortified mountain town guarding the eastern passes into Bizaria. Its garrison keeps the mountain routes open and discourages eastern warlords and desert raiders, and its silver mines pay for the League's collective defense.
- [[affiliation-orashion|Órashion]], _Blackstone_, is a mining and manufacturing town in the mountainous interior, built on rich deposits of iron and semi-precious stones. It makes the arms, armor and metalwork the other city-states trade, and its craftsmen are renowned throughout the region. It is the least glamorous of the five and the one the others could least do without.

## Who Decides

Each city-state keeps its own council, its own coin standard, its own courts and its own guard. Inside the walls, councils govern with the admiralty in Nesthiros and the military governor in Argirteikhos, while Órashion's guild masters and Karvashion's caravansary masters sit alongside their merchant-princes. An elaborate bureaucracy manages trade, taxation and relations with the other city-states. The merchant-princes on each council sit by the weight of the houses behind them, and each council's First of the Council, elected by the council for a fixed term, holds the city-state's seal while he presides.

The League council is where the city-states meet. Its chair opens each session by reading [[lore-heladcompact|the Compact of the Five]] aloud, and its councilors sit for the member city-states. Weight there is counted three ways. Krusteikhos's bankers dominate it by money, Nesthiros's admiralty by ships, and Argirteikhos's military governor by the plain fact that the League's prosperity rests on his garrison. The council governs only three districts directly, the [[place-eastrnmrch|Eastern March]], [[place-southrnmrch|Southern March]] and [[place-northrnmrch|Northern March]]: frontier country outside every city-state's charter, held in the east and north by lords the council commissions and can dismiss and in the south in common by its village councils, garrisoned by conscripts all five city-states raise, and paid for from the common treasury and the silver of Argirteikhos, while imperial officers hold the passes, the tariffs and the muster in law and set the rolls and the tariff.

The five cities bound themselves in [[lore-heladcompact|the Compact of the Five]] in 157 BF, and their councils re-swore it in about 491 AF ([[lore-heladreswear|The Re-swearing of the Compact]]). [[lore-heladeastwar|The Eastern War]] dissolved the Compact by edict about 129 AF and annexed the League as a province of the [[affiliation-vylarinmpr|empire]].

The League's own offices are few. The Chair of the League Council, [[being-kutmarzankri|Kutmarzan Krisakit]], presides, and the League Councilors sit for the member city-states, the military governor of Argirteikhos, [[being-borazurdalve|Borazur Dalveshzát]], among them by the terms on which [[lore-heladcitadel|the Siege of the Silver Citadel]] ended. The Clerks of the Merchant Hall keep the council's records and the text of the Compact. The council commissions the Lord Commander of the Eastern March, the League's senior soldier, and the Lord of the Northern March, and it can revoke either commission. The Southern March has no lord, and its village councils hold it in common. An Arbiter, named by both sides, settles a dispute between chartered men under the council's [[lore-heladordinance|Ordinance of Arbiters]], and the guilds enforce the ruling.

A city-state's officers are the people a trader meets, and each city-state keeps its own: Nesthiros's admiralty and its Harbormaster, Argirteikhos's military governor and the commandants and toll wardens who answer to him, the guild masters who sit on Órashion's council. Every one of the five keeps a Warden of the Weights, who inspects measures, coin and quality in its markets, and to be named to that office is the highest civic honor in the League.

A house factor of Nesthiros explains the order of things to a Taruzelian buyer at his first contract: "Do not take a quarrel to the council. The council has never heard of you. Take it to an arbitrator you and your counterpart both name, and bring your copy of the terms, because he will ask for it before he asks your name."

Standing in the League is counted across the member city-states. A freeman of the League is enrolled in the register of a member city-state, or of a town that answers to the League, and that enrollment gives him the trade privileges the members grant one another and their common defense. Below him the dweller lives within the League's bounds, in the marches or under a member's protection, without enrollment in any register, and the stranger trades or camps under the League's truce and pays its common tolls. Below them all is the charterless man, who has taken private revenge and lost his charter and his contracts under the Ordinance. Above the freeman stands the merchant-prince, who heads or is born to a great house. The council's commissions and its pay, and the League Councilors' seats in the Merchant Hall, are offices a freeman or a merchant-prince holds; he keeps his standing when he gives one up. Inside its own walls each city-state keeps its own ladder.

## People and Faith

Bizarian culture joins Helionite intellectual traditions, Vilérian administrative practice, and eastern influences from [[place-taruzelrgn|Taruzel]] and the desert peoples. The cities and towns are multilingual and multi-faith, full of merchants, scholars and travelers from every corner of Ankaris. Bizarians are master traders and diplomats, practiced at crossing the cultural divide between east and west, and their cities and towns are famous for their bazaars, silk-weavers, jewelers and spice markets. In those bazaars western Vilérian goods meet eastern spices, Dunhari incense and the occasional luxury from the [[place-vedyarargn|Vedyara Region]] or the [[place-tantsouregin|Tantsou Region]]. [[skill-byzarnlng|Bizarian]], the League's trade tongue, has more words for kinds of business agreement than most languages have for colors.

The faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]] are dominant, in a distinct eastern rite that puts mysticism, contemplation, personal revelation and elaborate ritual ahead of institutional authority. Its clergy are monks more than priests, and their monasteries are centers of learning, of manuscript copying, and of quiet political influence. The [[affiliation-ashanpnthn|Ashaian Pantheon]] has a significant following as well, above all among the merchant communities with eastern connections.

## Neutrality and War

The League steers between the great powers with careful neutrality. The [[affiliation-vylarinmpr|Vilérian Empire]] holds the League in law and keeps the passes, the tariffs and the muster through its own officers, and a legate is rumored to be on his way; the [[affiliation-cnfdrtntrzlnstts|Taruzelian]] guilds would like to dominate its trade, and [[affiliation-cnfdrtntrzlnstts|Taruzel]] is the League's great rival at sea; the Asháian-worshipping peoples to the east regard it as a useful but unreliable partner. The League survives by being indispensable to all of them, and its merchants chafe at the imperial claim.

Its wars are border wars, against desert raiders, steppe tribes and the occasional eastern warlord. Conscripts fight them under the lords of the Eastern and Northern marches, and the council contracts mercenary companies when the frontier turns dangerous.

## Current Situation {#present}

The League is annexed in law and governed by its own councils; the council in the Merchant Hall holds the three marches and the common treasury, and the imperial officers' hold on the passes, tariffs and muster is the claim the merchants chafe at.

## Commerce and Currency {#commerce}

Each city-state strikes its own coin, and the League as a whole uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard, with full access to the paper-scrip system through [[affiliation-danvar|Danvar]] moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The Bizarian League, a province of the empire in law, takes full part in the trade and banking infrastructure of the Vilérian system. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

The five cities bound themselves in [[lore-heladcompact|the Compact of the Five]] in 157 BF, the year after they walled the foothill springs together in [[lore-heladwells|the Battle of the Wells]]. [[lore-heladeastwar|The Eastern War]] of about 129 to about 134 AF annexed the League as a province and dissolved the Compact by edict, and the cities kept their councils. The councils swore the Compact again in about 491 AF, paid and staffed the frontier garrisons themselves and took the three marches as common territory ([[lore-heladreswear|The Re-swearing of the Compact]]). The settlement of about 539 AF freed the Aureldian crowns only, and the League stayed a province in law ([[lore-crownssettle|The Settlement of the Crowns]]).

## Hooks {#hooks}

- **A name both sides will take.** [[being-kutmarzankri|Kutmarzan Krisakit]] wants a dispute between two chartered men settled in the Merchant Hall, where each has refused every name the other has put forward for arbiter. He wants the two to agree on one both will name under the [[lore-heladordinance|Ordinance of Arbiters]].
- **The commission under review.** Kutmarzan wants an account of the Eastern March from someone who answers to neither the garrison nor the Lord Commander before the council next sits on the commissions it can revoke.
- **Whose tariff.** The merchants chafe at the roll and tariff the imperial officers set, and Kutmarzan wants the clerks of the Merchant Hall to put the officers' figures beside the council's own before the next session, with a party to carry both.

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
