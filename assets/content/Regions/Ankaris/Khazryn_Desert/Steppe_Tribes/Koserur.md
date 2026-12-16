---
shortcode: ksrrtrb
name: {full: Koserur, demonym: Koserur}
type: affiliation
subType: polity
description: "A middling steppe tribe of three hundred families on three wells, boxed in by stronger neighbors and sustained by caravan tolls."
tags: []
data:
  culture: sowidesclt
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      A dovaq chosen by the elders, a moot of elders that settles what custom does not already answer, and a warband, the Tigh'Savaran, that holds the wells and carries the tribe's quarrels.
    ranks:
      - level: 0
        title: Kinless
        description: >-
          Cast out by their own kin and claimed by none; owed no hospitality, no water and no vengeance.
      - level: 1
        title: Bondservant
        description: >-
          Held in service or debt to a household, and answerable through its head rather than in their own name.
      - level: 2
        title: Kinsman
        description: >-
          Of a household's blood, entitled to its protection, its feud and its share.
      - level: 3
        title: Householder
        description: >-
          Head of a tent, holding its herds and its people and speaking for them at the moot.
      - level: 4
        title: Elder
        description: >-
          Senior of a lineage, seated at the moot, whose memory of custom and precedent settles what the young dispute.
    offices:
      Dovaq:
        description: >-
          Chief of the tribe, speaking last at the moot and unable to raise a raid, move a camp or sell passage without its assent. Held by a Householder or an Elder.
        heldBy: 3
      Shaman:
        description: >-
          Keeper of the storm rites, the weather-reading and the laying-out ground. Held by a Kinsman or above.
        heldBy: 2
      War Captain:
        description: >-
          Leader of the warband, held by whoever the riders will follow. Held by a Kinsman or above.
        heldBy: 2
      Guide:
        description: >-
          Holder of the tribe's routes and wells, sent with a caravan that has bought passage. Held by a Householder or an Elder.
        heldBy: 3
      Keeper of the Feud:
        description: >-
          Recorder of blood owed and blood paid between kindreds, without whom a settlement cannot be reckoned. Held by a Householder or an Elder.
        heldBy: 3
      Water-Warden:
        description: >-
          Keeper of the tribe's wells and owned oases, and of the order in which the herds are watered. Held by a Householder or an Elder.
        heldBy: 3
  seat: null
  range: [hskrrgn]
  population: {actual: 1500}
  economy: [lore-bartercnmy, lore-kinhalcrdt]
  lore: [humanflk]
  parents: []
  relations: {jbzrtrb: unaligned, qbdrtrb: rival, kndrtrb: nemesis}
  packFolder: khazryndesert
  events:
    - id: ghotazkharu
      when: ~617
      kind: accession
      stated: {calendar: commoncal, text: "about 617 AF"}
      depth: local
      sources: [being-ghotazkharu, affiliation-ksrrtrb]
      summary: >-
        The Koserur elders choose Ghotazkharu dovaq at forty-nine, over a fiercer cousin, because the tribe has just lost a well to a feud and needs a man who will not lose another.
      standing: single-source
      who: [{ref: being-ghotazkharu, role: ruler}]
sohl: {system: {commonSkills: [sowideslng]}}
---

The **Koserur** are a [[lore-sowidesclt|Sovidur]] tribe of perhaps three hundred families, living on two hundred square miles of mixed steppe in the grass reaches of the [[place-hskrrgn|Ghoshiqor]], the central range of the [[place-khzryndsrtrgn|Khazrin]]. Their grass touches [[lore-celestialroad|the Celestial Road]] on its last day's march west of [[place-qisomrktcmp|Qiiso]]. They have three wells, and everything about them follows from that number. A tribe with three wells cannot lose one, and it cannot afford to quarrel with anyone who can reach one.

## The Wells

[Dolqonkelod]{.name data-type="place/site"} is the northern well, [Juchonkelod]{.name data-type="place/site"} the central one and the tribe's gathering place, and [Idvaqkelod]{.name data-type="place/site"} the eastern one, nearest the [[affiliation-qbdrtrb|Qibudur]]. A fourth camp, [Gorenevod]{.name data-type="place/site"}, follows the seasonal water and stands empty when the water fails, as it has since the drought. In a dry year the Koserur pack their herds around the three wells, and a raider knows where to look. In a wet year they spread along the circuit and the tribe is hard to find.

Juchonkelod is the one a traveler sees. It lies within sight of the road, the last halt before the market-camp, and its well-stone carries the Koserur sign over a shaft sixty feet deep. The moot meets there, the dovaq's tent stands there in every season, and the warband rides out from it.

## The Round of the Year

The Koserur winter close on Juchonkelod and Idvaqkelod, where the shafts are deepest and the herds can be watched from one ridge. In spring the families move north to Dolqonkelod and the grass beyond it, where the [[affiliation-jbzrtrb|Jobizur]] scouts ride the border. In summer they go out to the seasonal water at Gorenevod when it runs and stay on the north grass when it does not.

Twice a year the whole tribe comes back to Juchonkelod, for the ten days of the spring market and again for the autumn one. Those are the days the road pays, and the Koserur sit at the halt with every rider they have.

## Neighbors

Three stronger tribes meet the Koserur at the edges of their grazing: the Jobizur to the north, the Qibudur to the east and the [[affiliation-kndrtrb|Kenodur]] to the south. All four are among the tribes whose ranges meet at Qiiso, and their dovaqs sit in its moot before each season. The Koserur have lasted for generations by marrying a daughter where a quarrel threatened, by selling guides to caravans on good terms and by keeping a warband that makes raiding them cost more than it pays.

That arrangement is failing. A drought dried the seasonal water two years ago, the Qibudur raided the herds, three families crossed to the Jobizur, and the Kenodur now hold eight of the tribe's people.

## The Dovaq and the Warband {#present}

The dovaq is [[being-ghotazkharu|Ghotazkharu Koserur]], an old man who has held the tribe together by patience and has little taste for a hard stroke. The warband, [[affiliation-tghsvrnksrr|the Tigh'Savaran]], is the other half of the tribe's strength, and its captain, [[being-orqazkenodksrr|Orqazkenod Koserur]], holds the dovaq's leave to act as he sees fit for one season. The tribe has two ways left to survive: to win the captives back by force, or to buy the Jobizur's protection with its independence. The dovaq is leaning toward the second and the warband toward the first.

### Dovaqs

| Dovaq                                      | Reign          | Remembered for                                                                    | Source                                     | Standing      |
| ------------------------------------------ | -------------- | --------------------------------------------------------------------------------- | ------------------------------------------ | ------------- |
| Not recorded                               | to about 617   | The tribe's earlier dovaqs are not named                                          | —                                          | —             |
| [[being-ghotazkharu\|Ghotazkharu Koserur]] | from about 617 | Chosen at forty-nine over a fiercer cousin, after the tribe lost a well to a feud | [[being-ghotazkharu\|Ghotazkharu Koserur]] | single-source |

## Caravans

The Koserur are known for honest dealing, and caravan tolls are their steadiest income. A caravan coming east across the sands pays them half a weight of silver for each camel-load. For that it gets a rider for the last day's march, water at Juchonkelod for every beast and the tribe's _qibud_ (token), which carries it into the market-camp. The rider is a guide in the plainest sense: he knows which gravel is firm and which hides the old canal beds, and he speaks for the string to every herdsman on the way.

The Koserur keep the bargain. A lightly guarded caravan of spices and silk crossing their land while the warband needs horses is a temptation some of the riders argue for, and the dovaq has so far refused it.

## History {#history}

The Koserur have held their three wells for generations by marrying a daughter where a quarrel threatened, selling guides to caravans on good terms and keeping a warband that makes raiding them cost more than it pays. Two years ago a drought dried the seasonal water at Gorenevod. Since then the Qibudur have raided the herds, three families have crossed to the Jobizur, and the Kenodur have taken eight of the tribe's people, whom they still hold.

## Raids and Fears

The Koserur raid nobody this year, because they have no riders to spare from the wells. What they fear is plain to every tent: a second dry year, which would leave them three wells for herds that need four; a Qibudur party at Idvaqkelod in the night; and the day the moot agrees to the Jobizur's terms and the Koserur become a name that families give when asked where they came from.

## The People of the Tribe

The office-holders of the Koserur and the others a party meets first, with what each wants now.

| Person                                       | Office                                  | Wants                                                                             |
| -------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| [[being-ghotazkharu\|Ghotazkharu Koserur]]   | Dovaq                                   | The people to last even if the name does not, under Jobizur protection if need be |
| [[being-orqazkenodksrr\|Orqazkenod Koserur]] | War Captain                             | The eight captives home from the Kenodur, and the Koserur kept the Koserur        |
| [[being-tavaqkharuksrr\|Tavaqkharu Koserur]] | Elder, Keeper of the Feud               | The feuds paid in the tribe's own coin before it pays in its independence         |
| [[being-sharlunksrr\|Sharlun Koserur]]       | Shaman                                  | The tribe's due from the storm, and who owed it                                   |
| [[being-moltolizksrr\|Moltoliz Koserur]]     | Guide, Water-Warden                     | No second dry year, and the three wells holding for every herd left               |
| [[being-shirvandkhrznd\|Koyozdovaq Koserur]] | Second of the Tigh'Savaran              | His daughter back from the Kenodur, riding alone if the captain waits             |
| [[being-kavezhanmhvrn\|Jiboqyemok Koserur]]  | Scout of the Tigh'Savaran               | To learn which of two Kenodur camps holds the captives                            |
| [[being-parvuzhanszdr\|Soqritjibun Koserur]] | Scout of the Tigh'Savaran               | Caution heard, and a track he has found followed                                  |
| [[being-ashudarkhvndr\|Iqodbiiloq Koserur]]  | Scout of the Tigh'Savaran               | To ride into a Kenodur camp by night with fire arrows                             |
| [[being-razasharvrdn\|Vuraqtoliz Koserur]]   | Master Archer of the Tigh'Savaran       | His debt to a Qibudur horse-trader cleared before the strike                      |
| [[being-rostadartvrd\|Koduyaqnar Koserur]]   | Horse-Master of the Tigh'Savaran        | A witness to his reading of the wind before the strike                            |
| [[being-nersadbrkrn\|Numaqyitboq Koserur]]   | Keeper of the Songs of the Tigh'Savaran | The names of the eight, so he can sing them rightly                               |

## Hooks {#hooks}

- Ghotazkharu Koserur asks a party of guests, who owe no tribe anything, to carry his terms to the Jobizur dovaq and bring back her answer. A Koserur rider seen riding north would tell the warband what its dovaq is doing.
- A storm has filled the pans at Gorenevod for the first time since the drought, and the first tribe to camp there this season holds the water. The Kenodur have sent riders, and the Koserur have nobody left to send.

## See Also {#see-also}

[[lore-sowidesclt|Sovidur]]
: the steppe tribes and what they hold a person owes

[[affiliation-tghsvrnksrr|Tigh'Savaran of the Koserur]]
: the warband, its captain and the crisis it carries

[[affiliation-jbzrtrb|Jobizur]], [[affiliation-qbdrtrb|Qibudur]], [[affiliation-kndrtrb|Kenodur]]
: the three neighbors

[[place-hskrrgn|Ghoshiqor]]
: the central range the tribe grazes

[[place-qisomrktcmp|Qiiso]]
: the market-camp a day east of Juchonkelod

[[lore-celestialroad|The Celestial Road]]
: the road whose last day into Qiiso the Koserur sell
