---
shortcode: tribestrzd
name:
  full: Tribes of Atarzád
  en: [The Flame-born, The Twelve Tribes]
  atar: [atárzadegan, atarzád]
type: affiliation
subType: polity
description: A confederation of twelve tribes who came to Tellumel as wanderers, lived nine years as guests on the dry edge of the belt, and about ninety years ago took four of the Tellumi cities by the Promise of Ataros—the Sacred Flame. They recite the guest years as bondage, a debt for water owed to the people whose cities they now hold. Monolatrous, covenantal, militant, and locked in blood-feud with the Tellumi. They hold those cities and the ground around Mount Burqal, and nothing beyond.
tags: []
data:
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: >-
      Twelve tribes, each under a hereditary Rezhul (chieftain) and the elders of its principal lineages, with no king by the Covenant's own command. The Council of the Twelve meets for six weeks each year at Toqelez to set common policy on defense, taxation and disputed ground, settle quarrels between tribes and renew the Covenant. In a crisis it acclaims a Zhudek (judge) for the length of the crisis, after consulting the Toqel, the Keeper of the Unconsuming Flame. Each tribe governs the city or ground apportioned to it, and the Tellumi of the four held cities live there as subjects under its magistrates.
    ranks:
      - level: 0
        title: Repudiated
        description: >-
          Put out of the Covenant by the Council of the Twelve, as a would-be king or a man who will not give up a forbidden marriage is put out. His tribe owes him nothing, and his children are counted with whatever people takes them in.
      - level: 1
        title: Flame-born
        description: >-
          Of one of the twelve tribes by a genealogy that runs back to a household that walked behind one of the twelve lamps on the road: bound by the Covenant and its dietary law, owing the tithe, the first fruits and the pilgrimage to Mount Burqal, and from sixteen to the forties a member of the tribe's warrior society.
      - level: 2
        title: Elder
        description: >-
          Senior of one of a tribe's principal lineages, who keeps its genealogy and custom and goes with the Rezhul to the Council of the Twelve.
      - level: 3
        title: Rezhul
        description: >-
          The hereditary chieftain of a tribe, who answers for its ground, its warrior society and its contribution to the common treasury, and gives the tribe's word at the Council.
    offices:
      Zhudek:
        description: >-
          Held by a Flame-born acclaimed by the Council of the Twelve, by tradition a prophet or a warrior of proven capability, chosen after consultation with the Toqel. Holds broad authority over all twelve tribes in war, drought, schism or a dangerous Tellumi rising, for the length of the crisis. The office is empty.
        heldBy: 1
      Keeper of the Unconsuming Flame:
        description: >-
          Held for life by an Elder of the Burqalod, the Toqel, raised only when the previous Keeper dies. Keeps the Flame on Mount Burqal, reads the will of Ataros in it, and is consulted before a Zhudek is acclaimed; the senior religious authority of the tribes.
        heldBy: 2
      Senior Priest of a Tribe:
        description: >-
          Held by a Flame-born ordained to the fire of Ataros. Keeps the tribe's fire-temples and sits for its priesthood at the Council of the Twelve.
        heldBy: 1
      Keeper of the Treasury:
        description: >-
          Held by an Elder. Receives each tribe's contribution at the Council's session and keeps the standing treasury at Toqelez.
        heldBy: 2
      Prefect of a City:
        description: >-
          Held by an Elder of the tribe that holds the city. Sits in the old palace of a held city, as the Zhoqarod prefect does at Zargandur, and hears complaints on feast days.
        heldBy: 2
      Magistrate:
        description: >-
          Held by a Flame-born of the holding tribe. Collects the water-tax and the assessed taxes in a held city, and judges where Atarzád law meets the Tellumi quarter.
        heldBy: 1
      Fire-Warden:
        description: >-
          Held by a Flame-born of a warrior society. Walks the streets of a held city keeping the Covenant's public law: Tellumi shops shut on Atarzád festivals, no courtyard fires on the forbidden nights, no other god worshipped in the open.
        heldBy: 1
      Keeper of the Gate:
        description: >-
          Held by a Flame-born of the holding tribe. Takes the toll on every loaded camel, the fee for a guide through the canal country and the levy for lodging where the caravan road enters the belt.
        heldBy: 1
  seat: toqelez
  population: {actual: 1000000}
  territorial_population: {actual: 1000000}
  settlements:
    - settlement: Yudeshez
      polity: affiliation-tribestrzd
      location: place-swoasisbelt
      type: village
      fortification: none
      stronghold: null
      holder: "The fire-temples of Ataros"
      population: {actual: 150}
      market: local
      notes: "The Holding of the Toll. A caravanserai at a gate of the belt, where caravans coming down from the steppe pay a toll on every loaded camel and a levy for their lodging."
    - settlement: Hozhirez
      polity: affiliation-tribestrzd
      location: place-swoasisbelt
      type: village
      fortification: none
      stronghold: null
      population: {actual: 700}
      market: local
      notes: "The Holding of the Date Palms. A lesser oasis of the belt, held by one of the smaller tribes, whose dates go out with the caravans."
    - settlement: Leqoshez
      polity: affiliation-tribestrzd
      location: place-swoasisbelt
      type: village
      fortification: none
      stronghold: null
      population: {actual: 600}
      market: local
      notes: "The Holding of Gardens. A village of the irrigated district round one of the held cities, where Tellumi palm-grove tenders work the gardens."
    - settlement: Kelumez
      polity: affiliation-tribestrzd
      location: place-dkrqrrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "The Holding of Sheep. A herding village on the uplands round Mount Burqal, whose households pay the herding tribes' tithe in cattle and horses."
  economy: [lore-bartercnmy, lore-kinhalcrdt, lore-vdyrnbnkng]
  lore: [humanflk]
  parents: []
  relations: {ashanpnthn: aligned, khzrncnfdrtn: nemesis, kngdmmrdd: unaligned}
  packFolder: khazryndesert
  events:
    - id: shirvanzhudek
      when: ~626
      kind: accession
      stated: {calendar: commoncal, text: "about 626 AF"}
      depth: region
      sources:
        - affiliation-tribestrzd
        - affiliation-cncltwelve
        - being-sighotornozh
        - affiliation-khzrncnfdrtn
      summary: >-
        The Council of the Twelve asks the Toqel's reading and acclaims a Zhudek to put down the Tellumi rising in the Shirvan district. He dies in office when the rising is done, and no Zhudek has been acclaimed since.
      standing: attested
      who: [{ref: affiliation-cncltwelve, role: actor}, {ref: being-sighotornozh, role: witness}]
  english: {demonym: "Atarzad", reading: "ah-tar-ZAHD", plural: "Atarzad"}
sohl: {system: {commonSkills: [atarzadilng]}}

# terran_analog: "Israelites of the Exodus and Conquest in outline—twelve-tribe nomadic-pastoral confederation, monolatrous fire-cult, covenantal land-claim, a prophet of the Promise, blood-feud with the indigenous urban polytheists whose territory they seized. Departs: the bondage the tribes recite is the nine guest years on the edge of the belt, a debt for water owed to the people they later conquered, not a foreign empire they escaped; the tribes are the companies of twelve lamps carried on a road, not the sons of one patriarch, and no genealogy reaches past the road; the Promise came to a debtor herdsman in sight of the land."
---

The **Tribes of Atarzád** are a confederation of twelve allied tribes who hold four of the walled cities of [[place-swoasisbelt|Tellumel]], the oasis belt at the north foot of [[place-graznmntns|the Grazian Mountains]], and the high ground around [[place-mountburqal|Mount Burqal]]. They hold the cities of the people whose guests they were. By the reckoning of their own tellers, three generations have passed since [[lore-turembrkng|The Breaking]]{.name}, the Conquest. The nine years before it, when the tribes lived on the dry edge of the belt and drank by the Tellumi princes' water-hours, are recited at every festival as the bondage: a debt for water that grew in every dry season and was written on the princes' clay. Out of those years came the prophet [Yotekhor]{.name data-type="being/npc"} and the [Promise of the Tellumel]{.name data-type="lore"} he brought down from the [[place-unconsflame|Unconsuming Flame]]{.name}. By the reckoning of their adversaries, the [[affiliation-khzrncnfdrtn|Tellumi]], the tribes were starving strangers fed without a question asked, and they are three generations of trespassers whose claim rests on theology rather than on right.

The Tribes are a power of one corner of the [[place-khzryndsrtrgn|Khazrin]], not of the waste. The steppe tribes to the north answer to no one in Tellumel, the wells and grazing of the open waste belong to the tribes that own them, and an Atarzád caravan master buys safe passage there tribe by tribe like any other.

Both reckonings are correct. The Atarzád do not deny that the Tellumi were here first; they deny that _first_ matters. In their teaching, the land was promised to the Flame-born by [[lore-atarosdty|Ataros]], the Sacred Flame himself. To the faithful Atarzád, that promise is more solid than any wall the Tellumi built before them and any deed the Tellumi kept after them.

## Current Situation {#present}

The Tribes hold their four cities in what their own elders call a quiet phase. No Zhudek has been acclaimed since the Shirvan rising about 626, and [Khemozor of Zhoqarod]{.name data-type="being/npc"}, Rezhul of the largest tribe, is the man most likely to be acclaimed when the next crisis comes. The Toqel, [[being-sighotornozh|Sighotor son of Nozhikor]], is about eighty. [Aqeshat]{.name data-type="being/npc"} the Prophet preaches the imminent return of Yotekhor and the expulsion of the Tellumi from the cities; the Council of the Twelve has not decided whether to honor or repudiate her, and her following grows. The next Tellumi rising is held overdue, and word has come from the steppe of a union rising in the north.

## Origins: The Road and the Guest-Ground {#history}

Every festival of the Atarzád opens with the recitation of the founding, and a child who falters in it is made to begin again. The recitation begins on a road. It names no land behind the tribes. It says only that the Flame-born had lost their ground and kept their fire, that they carried the fire in twelve lamps, and that every household walked behind one of them. No Flame-born names a forebear who did not walk the road, and the recitation does not say what the households were before the lamps.

The road is by tradition divided into three legs.

The **first leg** ran up the eastern shore of the [[place-vylarianse|Vilérian Sea]], opposite the islands of [[place-taruzelrgn|Taruzel]]. That was a generation and more before the conquest, so more than a century ago, when Taruzel was still a Vilérian province. Its merchants, recognizing both an opportunity and a moral obligation, shipped supplies across the strait and provisioned the host with grain, fresh water, and what Taruzelian chroniclers euphemistically call "discounted iron." Atarzád law to this day forbids raiding into Taruzel, and the [Teghumod]{.name data-type="affiliation/polity"} merchant-houses maintain especially scrupulous trading relationships with Taruzelian counterparts in continued recognition of the obligation.

The **second leg** carried the Flame-born east-and-north through the **Dunhari uplands**—the long traverse of the high Dunhari plateau that runs between the [[affiliation-kngdmmrdd|Kingdom]] (whose southern marches the Atarzád skirted with care) and the open [[place-dunharargn|Dunhari tribal interior]] to the south. The Dunhari sheikhs of the day were too occupied with their own internal feuds to oppose the migration; the Flame-born paid passage in horses and proceeded.

The **third leg** was the [Wandering]{.name data-type="lore/history"} itself—the long traverse of the great central deserts and the high-cold plateaus that stretch between the eastern Dunhara and the southern Khazrin. The old died in the dry country and the herds thinned. By the time the Flame-born came down off [[place-dkrqrrgn|Diqraqor]], the Stone Uplands, past the black mountain into Tellumel, their water was spent, and they came to the edge of the belt as every wanderer in extremity comes, asking for bread, water and shade.

### The Guest-Ground

The Tellumi cities took them in. The princes gave the twelve tribes the marginal ground north of the gardens, where the streams give out, and the tribes grazed it for nine years. Both peoples agree on that much and on little else.

In the Tellumi account the ground was given, and the tithe the tribes paid and the horses they bought stand on the tablets as the ordinary terms of a stranger's stay. In the Atarzád account nothing in Tellumel is given. The water on the guest-ground was the princes' water, measured by the hour as every channel in the belt is measured, and a household whose herds could not pay for what it drank owed the difference, written on the princes' clay. The debt grew in every dry season. The tribes' sons worked it down by clearing the princes' canals, though they were never let near the water-books, and every child born on the guest-ground was born owing. The Tellumi priests who kept the shrines of the princes' land held that the weekly observance belonged to [[lore-ahurdaendty|Ahurdaen]] in every household on it, and the Flame-born kept Ataros in lamps burning behind hearth-stones. That is the bondage, the _kholib_, which every festival recites. The tablets that would show what the princes wrote were kept at Shirvan, and they burned with its archive.

The tellers say the Promise came out of the bondage. A herdsman named **Yotekhor**, who kept the princes' flocks on the uplands to work down his household's debt, saw a light high on the black mountain above the guest-ground at night and climbed to it. The mountain is **[[place-mountburqal|Mount Burqal]]**, a black-rock peak at the southern edge of the Stone Uplands, rising over the eastern half of Tellumel. There, in the tribes' account, Ataros revealed himself in a flame that burned in the open air on bare stone for three days and nights without any fuel and without diminishing, and gave Yotekhor the [Covenant]{.name data-type="lore/law"} that is still recited in full at each celebration of [The Festival of the Promise]{.name data-type="lore/gathering"}:

> _I am Ataros, the Sacred Flame, who lit the first hearth and shall light the last. The Tellumel I give to you and to your seed after you, in perpetuity, for as long as a flame burns upon a Flame-born hearth. Walk before me with truth in your mouth and the kindling in your hand. Honor no other before me. The Tellumel is yours._

Yotekhor carried the Covenant down to the guest-ground, and the tribes began to keep their lamps in the open. He died on the slope of the mountain on a later climb, before the tribes rose, and never saw a city of the Promise taken. His tomb is the second-holiest site of the Atarzád after the Unconsuming Flame above it.

## The Conquest

The Conquest of Tellumel—what the Atarzád call the **War of the Twelve Years** and what the Tellumi call [[lore-khazrynclt|Turem]], the Breaking—followed under Yotekhor's successor, the Zhudek [Nozhikor]{.name data-type="being/npc"}. In the Atarzád telling the war began when the tribes stopped paying for water: in its first year they took the weirs north of [[place-zargandur|Zargandur]] and called the ground promised. The Tellumi at the time were a confederation of seven independent oasis-cities, each governed by a hereditary princely house and a temple of [[affiliation-ahurdaen|Ahurdaen]], militarily competent but unprepared for what came at them: a tribally organized people who had been hardened by the road and the guest-ground, who fought as twelve allied units, and who believed without reservation that the cities they were attacking had been promised to them and that to fall in the taking of them was to die in the bosom of the Sacred Flame.

The Tellumi had stone walls, water-engineering, professional cavalry, and several centuries of written law. The Atarzád had numbers, surprise, mobility, religious zeal, and the willingness to take losses no professional army would have accepted. Over twelve years the Atarzád took, in order: **[[place-zargandur|Zargandur]]** (year 2), **[[place-ashkarad|Ashkarad]]** (year 5), **[[place-kethramir|Kethramír]]** (year 8), and finally the Tellumi's holiest seat, **[[place-oasishirvn|Oasis of Shirvan]]** (year 11), where the great spring gushes from the rock at the foot of the [[place-vurinkarvem|Vurinkarvem cliff]]{.name} and where the Tellumi traditionally held that [[lore-ahurdaendty|Ahurdaen]] had revealed the cosmic order to the desert peoples in the first age. The fall of Shirvan ended the war. The surviving Tellumi princely houses retreated to peripheral oases or fled to the Kingdom of Amradad; the Tellumi population that remained was reduced to a subject merchant-and-craftsman class within the now-Atárzád cities.

That was about ninety years ago. The Atarzád have held those four cities since, and they have taken no more: the other Tellumi cities still stand.

## The Twelve Tribes

The twelve tribes are the companies of the twelve lamps. On the road every household walked behind one lamp, and the households behind one lamp became one tribe. A tribe's lineages are kin by the lamp and not by blood: each lineage keeps its genealogy back to the household that walked behind the lamp and no further, and the recitation gives no common father to any two tribes. A tribe is named with _-od_, "the sons of", for its lamp's emblem, and the Burqalod took theirs on the guest-ground from the mountain whose slopes they hold. Each tribe maintains its own genealogy back to the road, its own dialect-inflection of the [[skill-atarzadilng|Atárzadi tongue]], its own particular tribal customs, and its own apportioned territory among the conquered cities and the ground around them.

The most prominent five tribes are:

[Zhoqarod]{.name data-type="affiliation/polity"}
: the largest tribe, holding most of Zargandur and the great pasturelands to its north. Traditionally the war-tribe; the Zhudek has been chosen from Zhoqarod in five of the last seven elevations.

Teghumod
: holders of Ashkarad and the gates where the caravan road from the steppe comes into the belt. The merchant-tribe; the wealthiest of the twelve and the most cosmopolitan, with substantial diaspora communities in Amradad and even in Taruzelian ports, where their caravan masters lodge in the southern courts of [[place-qudumel2|Kudumel]]'s Caravansary Quarter between crossings.

[Burqalod]{.name data-type="affiliation/polity"}
: holders of the central highland country and the slopes of Mount Burqal itself. The keeper-tribe; the Toqel (Keeper of the Unconsuming Flame) has by long custom always been a Burqalod.

[Tozhirod]{.name data-type="affiliation/polity"}
: holders of Kethramír and the oases east of it. The scholar-tribe; their elders maintain the scriptural archive and the law-codes of Yotekhor.

[Ozhmarod]{.name data-type="affiliation/polity"}
: holders of Shirvan and the western fringe. The strict tribe, considered most uncompromising on matters of theology and most likely to support the strict-observance party in inter-tribal politics.

The remaining seven ([Gholutod]{.name data-type="affiliation/polity"}, [Kelumod]{.name data-type="affiliation/polity"}, [Zhimelod]{.name data-type="affiliation/polity"}, [Hozhirod]{.name data-type="affiliation/polity"}, [Noghezod]{.name data-type="affiliation/polity"}, [Bizhunod]{.name data-type="affiliation/polity"}, [Ghuzolod]{.name data-type="affiliation/polity"}) are smaller, hold portions of the lesser oases or the herding-grounds between, and align variously with the larger five on inter-tribal questions.

## Government

The Atarzád have no king. Yotekhor brought the prohibition down from the mountain—_"You shall have no king, for I, Ataros, am king of the Flame-born; if you raise a king over yourselves, he will eat your sons and your daughters and your fields"_—and the Council enforces the prohibition. Several attempts have been made over the generations to elevate a particularly successful Zhudek to permanent kingship; all have ended in repudiation, and the most ambitious such attempt (by the Zhoqarod war-leader [Tulqenor the Bold]{.name data-type="being/npc"}, two generations ago) ended with Tulqenor's repudiation and exile by the [[affiliation-cncltwelve|Council of the Twelve]].

What the Atarzád have instead is the Council of the Twelve, the _ghizolukhem_, which convenes annually at **[[place-toqelez|Toqelez]]** (the priestly seat at the foot of Mount Burqal) for a six-week session. Each tribe sends its Rezhul (hereditary chieftain), the senior elders of its principal lineages, and its senior priest. The Council sets common policy on defense, taxation, the disposition of disputed territories, the adjudication of inter-tribal disputes, and the renewal of the Covenant.

In times of major crisis—full-scale war, drought, religious schism, or a particularly dangerous Tellumi uprising—the Council may acclaim a **Zhudek** (Judge), a single figure granted broad temporary executive authority. The Zhudek is by tradition always a prophet or a warrior of demonstrated capability, always selected after consultation with the Toqel (who interprets the will of Ataros through the Unconsuming Flame), and always serves only for the duration of the crisis. Twenty-three Zhudek have been acclaimed in the three generations since the Conquest. The current generation has had none; the last died fourteen years ago after suppressing a Tellumi-led rebellion in the Shirvan district.

### Zhudek

| Zhudek       | Reign                                                 | Remembered for                                                                                                                               | Source                                           | Standing |
| ------------ | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | -------- |
| Nozhikor     | through the War of the Twelve Years, about 539 to 550 | Yotekhor's successor, under whom the tribes took four Tellumi cities                                                                         | [[place-unconsflame\|Unconsuming Flame]]         | attested |
| Not recorded | from the Conquest to about 626                        | The Zhudek acclaimed after the Conquest, each for one crisis, are not named; two served in the first ten years of the present Toqel's office | [[being-sighotornozh\|Sighotor son of Nozhikor]] | —        |
| Not recorded | from about 626 to the end of the Shirvan rising       | Acclaimed for the Tellumi rising in the Shirvan district, and died in office when it was put down                                            | [[being-sighotornozh\|Sighotor son of Nozhikor]] | attested |
| None         | since the Shirvan rising                              | No Zhudek has been acclaimed since                                                                                                           | —                                                | —        |

## Religion

The Atarzád practice the [[affiliation-ataros|Faith of Ataros]], **monolatrous devotion to Ataros the Sacred Flame**. They are not—strictly speaking—monotheists; they acknowledge the existence of the other eleven gods of the [[affiliation-ashanpnthn|Ashaian pantheon]] as real beings, even powerful ones. But they hold that Ataros alone is the patron of the Flame-born, that Ataros alone gave them the Promise, and that Ataros alone will receive their devotion. To worship the others—Ahurdaen, [[lore-khorsadradty|Khórsadra]], [[lore-mitharadty|Míthara]], [[lore-zurathradty|Zúrathra]], any of them—is, for an Atarzád, a covenant violation: a betrayal of the agreement made on the mountain.

Several practical consequences follow:

- **No temples to other gods may stand on Atarzád land.** The Tellumi temples in the conquered cities were systematically dismantled in the generation after the Conquest. The stones were used to build the great fire-temples of Ataros that now dominate the city centers of Zargandur, Ashkarad, Kethramír, and Shirvan. Some Tellumi maintain that the foundations of the Shirvan fire-temple still incorporate the original altar-stone of Ahurdaen, hidden in inverted position deep below the floor—a charge the Atarzád priesthood denies and refuses to allow excavation to verify.
- **Imagery is strictly forbidden.** Ataros may not be depicted; only the Flame itself may stand for him, and even the Flame may not be reduced to a mere drawing. The Atarzád temples are aniconic. The Tellumi temples were full of deity-statues; this is one of the central charges the Atarzád lay against Tellumi religion.
- **The Toqel**, the Keeper of the Unconsuming Flame, is the senior religious authority of the Atarzád. By tradition always a Burqalod, always elderly, always elevated only on the death of the previous holder. The current Toqel is [[being-sighotornozh|Sighotor son of Nozhikor]], a man of perhaps eighty winters who is widely held to have spoken with Ataros in dreams.
- **The Festival of the Promise** is celebrated three times yearly—at the spring equinox, at midsummer, and at the autumn equinox—by pilgrimage to Mount Burqal. Every adult Atarzád is expected to make the pilgrimage at least once before death; many make it annually. The summer festival draws upward of fifty thousand pilgrims, who camp in the valleys around the mountain and gather at the Unconsuming Flame for the recitation of the Covenant.
- **Dietary law** distinguishes the Atarzád sharply from the Tellumi. Meat from any animal that did not die with its blood properly drained may not be eaten. Certain animals—most notably the desert hare, the wild boar, and several species of reptile—are wholly proscribed. The first fruits of every harvest and the first-born of every herd must be offered at a fire-temple before the remainder may be consumed.

## Economy

The Atarzád live off what they took: the irrigated gardens and palm groves of the four cities, the tolls of the caravan road where it comes into the belt, and the herds they graze on the uplands round Mount Burqal. They had cleared the princes' canals on the guest-ground but had never kept the water-hours, and the Tellumi water-engineers and palm-grove cultivators were essential to keeping the canals running after the Conquest, and a substantial Tellumi technical class persists in the cities today as a result. Over three generations the Atarzád have absorbed enough of the technique to manage the systems themselves, but the most senior water-masters in every Atarzád city are still, by overwhelming majority, Tellumi by descent.

Caravans coming down from the steppe pay the Atarzád at the gates of the belt: a toll on every loaded camel, a fee for a guide through the canal country, and a levy for lodging in the caravanserais that the fire-temples own. The Teghumod hold the gates of Ashkarad and take the largest share. Dates, grain, wool and the cattle and horses of the uplands go out in return, and Atarzád merchants carry belt goods to Amradad and to Taruzelian ports.

The cities are taxed; the herding tribes pay a tithe of cattle and horses; the Council of the Twelve maintains a modest standing treasury at Toqelez. There is no central tax-collecting bureaucracy; each tribe is responsible for raising its own contribution and presenting it at the annual Council session.

## Defense

Each tribe maintains its own warrior society—the [Khemozekh]{.name data-type="affiliation"} of the Zhoqarod, the [Tulqenekh]{.name data-type="affiliation"} of the Burqalod, the [Ghishamekh]{.name data-type="affiliation"} of the Ozhmarod, and so on. The warrior societies are age-graded; young men enter them at sixteen and serve through their forties. There is no professional standing army; mobilization is by tribal call, with the twelve societies coordinating through the Council in time of inter-tribal action.

The Atarzád fighting style is built around mounted archery, fast-moving cavalry detachments, the use of the great horses of the uplands to outpace and outmaneuver heavier forces, and a distinctive willingness to take heavy losses for theologically-significant objectives. That willingness is part of why the Tellumi lost the Conquest, and the warrior societies keep it.

## Relations with Other Peoples

To the **southwest**, the [[affiliation-kngdmmrdd|Kingdom of Amradad]] is the dominant Asháian-pantheon power and is, technically, the senior religious authority for all Asháian-faith peoples—the Shekhul of Ahurdaen's [[place-grtfiretmpl|Great Fire-Temple of Amradad]] is the formal head of the Ashaian priesthood. The Kingdom's official religion is the full pantheon (with Ahurdaen supreme), and the Atarzád consider this idolatry. Diplomatic intercourse is maintained—the Teghumod merchants would not tolerate its breakdown—but it is cool. The Kingdom considers the Atarzád to be schismatics whose elevation of Ataros to exclusive worship is a covenant violation against Ahurdaen; the Atarzád consider the Kingdom to be polytheistic apostates from the original revelation of Yotekhor. The Kingdom hosts the largest Tellumi exile community in the world, which it has consistently refused to extradite.

To the **northwest**, the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]] is a major trading partner, and Taruzelian bankers handle Atarzád commerce in the Vilérian Sea. Religious differences do not impede trade.

Beyond Taruzel, in the [[affiliation-vylarinmpr|Vilérian Empire]], the Teghumod keep two houses inland, where the goods they come for are sold: a factor in [[place-sanctara|Ulthora]] in Moktur, who buys the province's bar copper and silver twice a year, and a walled office in [[place-alyssar|Alessar]] in Alessa, whose factors buy the licenses for goods carried inland.

To the **east**, beyond the waste, lie [[place-vedyarargn|Vedyara]] and (much further) [[place-tantsouregin|Tantsou]]. Contact is thin and through merchants; the Atarzád know of these distant civilizations but have little practical engagement with them.

To the **north**, the open waste belongs to the steppe tribes, who are independent of everyone. The Atarzád pay them for passage and guest-right as any caravan does, and trouble on the uplands round Mount Burqal is as likely to come from a tribe's raiders as from a Tellumi rising.

Within Tellumel, the [[affiliation-khzrncnfdrtn|Tellumi Confederation]] is the eternal adversary. The two peoples share the belt, share a handful of gods (whom the Tellumi honor and the Atarzád merely acknowledge), and are locked in a blood-feud that no living person remembers the beginning of. The Atarzád hold four cities by the Promise; the Tellumi claim them by descent from the high springs and centuries of continuous habitation. Neither will yield.

## The Blood-Feud {#the-blood-feud}

The Atárzád-Tellumi blood-feud is not a single ongoing war; it is a continuous low-level conflict punctuated by larger crises. Ordinary Atarzád and Tellumi live within the same cities, trade with each other, and (rarely but not never) intermarry, and most years pass without any large action. But:

- Tellumi rebellions periodically erupt in the conquered cities, usually centered on a particular grievance (a confiscated property restored to a Tellumi heir, a denied water-right, a Tellumi shrine secretly maintained that the Atarzád discover and demolish). The rebellions are suppressed, often brutally.
- Atarzád settler families occasionally extend cultivation into peripheral oases that the Tellumi consider ancestrally theirs; the Tellumi respond with raids; the Atarzád respond to the raids; the cycle escalates.
- Religious provocations—a Tellumi who openly worships Ahurdaen in an Atarzád city, an Atarzád who desecrates a peripheral Tellumi shrine—produce flashpoints that may take a generation to subside.
- The Tellumi exiles in Amradad maintain a continuous diplomatic and intelligence campaign aimed at recovery of the lost oases; the Atarzád maintain a continuous counter-campaign.

The current generation is in a relatively quiet phase. The last full-scale rebellion was suppressed fourteen years ago; the next is overdue.

### The Shirvan Rising and the Islands' War

The last full-scale rebellion rose in the Shirvan district about 626. The Council of the Twelve acclaimed a Zhudek to put it down, and he died after he had done it; no Zhudek has been acclaimed since. The year after, the islands of [[place-taruzelrgn|Taruzel]] rose against the Vilérian Empire across the strait, and by 629 the Empire had recognized the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]] ([[lore-taruzelwar|The Taruzelian War of Independence]]). The tribes were no party to that war, and the desert knows it by its trade. The Teghumod ship to the Northern Fertile Region on Taruzelian hulls and bank with Taruzelian houses, and since the war the harbors their goods pass through answer to the Confederation and not to the Empire. The law against raiding into Taruzel stands as it did.

## Famous Figures

**Sighotor son of Nozhikor**, current Toqel, Keeper of the Unconsuming Flame. Eighty years old, holds the office for life, by tradition the spiritual head of the Atarzád people. Said to dream of Yotekhor.

[Khemozor of Zhoqarod]{.name data-type="being/npc"}, current Rezhul of the Zhoqarod tribe, the senior chief of the largest tribe and the man most likely to be acclaimed Zhudek should the next crisis come. A career warrior, in his late fifties, considered politically moderate but militarily uncompromising.

[Aqeshat]{.name data-type="being/npc"} the Prophet, a young woman (by some accounts only twenty-three) who has begun preaching that Ataros has shown her the imminent return of Yotekhor in flesh and that the Flame-born must prepare themselves through stricter observance, the demolition of the remaining Tellumi communities within the Atarzád cities, and the formal expulsion of the Tellumi population. The Council of the Twelve has not yet determined whether she is to be honored or repudiated. Her following grows.

[Zelumor the Renegade]{.name data-type="being/npc"}, a former Teghumod merchant-prince who was excommunicated thirty years ago for marrying a Tellumi woman of high birth and refusing to repudiate her. He lives in Amradad with his wife and their children, who are formally Tellumi by his renouncement. He is wealthy, well-connected, and considered by some Tellumi exiles to be a useful ally and by others to be a useful idiot.

## Commerce and Currency

The Atarzád live on the tolls of the caravan road where it enters Tellumel and on the produce of the four cities' gardens and the uplands' herds. Inside the cities, trade runs through [[lore-bartercnmy|barter]] and [[lore-kinhalcrdt|tribal credit]] customs, with the Teghumod counting-houses at Ashkarad settling what tribes owe one another; the Tellumi craftsmen and merchants of the cities have begun to adopt modest moneylender practices along Vedyaran lines (see [[lore-vdyrnbnkng|Vedyaran Banking]]). Tolls are paid in kind or in coin as the caravan master prefers. Foreign coin (Vilérian Ardin from western trade, Khelathi gezan pieces from southern trade) circulates by intrinsic-metal value among traders.

## See Also

[[lore-atrzdclt|Atarzád]]
: the culture: what the Flame-born value and what they owe

[[place-swoasisbelt|Tellumel]]
: the oasis belt whose four cities the Tribes hold

[[place-khzryndsrtrgn|Khazrin Desert]]
: the region

[[affiliation-khzrncnfdrtn|Tellumi Confederation]]
: the eternal adversary

[[affiliation-cncltwelve|Council of the Twelve]]
: the common council of the twelve tribes

[[affiliation-ataros|Faith of Ataros]]
: the patron deity

[[affiliation-ashanpnthn|Ashaian Pantheon]]
: the wider faith from which the Atarzád diverge

[[affiliation-kngdmmrdd|Kingdom of Amradad]]
: the regional Ashaian power and host of the Tellumi exile community

[[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: the land whose merchants provisioned the tribes on the first leg of the road

[[place-qudumel2|Kudumel]]
: the Taruzelian port where the belt's caravans land

[[lore-twelveywar|The Twelve Years]]
: the Atarzád account of the war

Atárzadi Language
: the language of the Twelve Tribes
