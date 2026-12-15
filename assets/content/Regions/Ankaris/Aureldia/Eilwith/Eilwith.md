---
shortcode: eilwith
name: {full: Eilwìth, en: [The Misty Isle], demonym: Eilwìthan}
type: place
subType: region
description: "Great island north-west of Élavendre across the cold sea—deeply legendary. The Peshtar Wilderness holds the north-west, Stormveld the mountainous north, Ondareth the west and south-west, and Aldorath and Dúnavarre the east and south-east, around a great central lake."
data:
  lore:
    - kingshlwcrwn
    - endgreatwar
    - ondarethfall
    - jointcrown
    - dunavarresynod
    - saelvricrusade
    - stormveldtkn
    - aelwythanclt
    - vorgaldcut
    - grukarcomes
    - vargfukar
    - coldfordhead
    - hildricplay
    - reevesthrees
    - kingswassail
    - lonagarclt
    - kelivrentrny
    - peshtarclans
    - khazariclt
  parents: [aureldirgn]
  routes: [{to: elavendre, bearing: SE, mode: ship, days: 3, terrain: [open-sea, coast]}]
  population: {actual: 670000}
  packFolder: eilwith
  culture: aelwythanclt

# terran_analog: "The British Isles, but with Ireland and Britain joined into a single compact, rounded landmass. The north-west is trackless deep forest (the Peshtar Wilderness); Stormveld holds the mountainous north-centre (a Scotland-analog), and the southern Eilwìthan kingdoms lie in England-analog territory east and south-east of the great central lake."
---

Off the western coast of the [[place-ankrscntnnt|Ankaris Continent]], some two hundred and thirty miles north-west across the cold sea from the [[place-elavendre|Élavendri]] coast, Eilwìth is the island containing both [[place-aldorathrgn|Aldorath]] and [[place-dunavarre|Dúnavarre]], as well as [[place-stormveld|Stormveld]] and [[place-ondareth|Ondareth]]. Often called "the Misty Isle," it is a land of mystery where ancient ruins, lost temples, and forgotten cities stand as remnants of civilizations that have long since passed into legend.

## Geography

Eilwìth is a large, compact island, some three hundred and sixty miles from west to east and two hundred
and sixty-five from north to south, of markedly unequal country, and its shape governs its politics.

**The north** is Stormveld, a mountain country at the middle of the northern coast and about an eighth of
the island: [[place-stormplain|the Stormplein]], walled by [[place-nordfells|the Nordfells]] to the
north—perhaps half the Jarldom's ground—and [[place-sunderfells|the Sùndòrfells]] to the south, which come
down to the northern end of [[place-eilissa|Lake Eilìssa]].

**The north-east** is mountain. [[place-ironfells|The Aiòrnfells]] run east from Stormveld to the sea,
unclaimed by any realm. Only **two passes** cross them, both through deep wilderness, and in their heights is
[[place-vorgald|Vorgald]], a hold of the [[lore-flkkhazar|Khazari]].

**The north-west and the northern coast west of Stormveld** are the forest of the
[[place-pshtrwldrns|Peshtar Wilderness]], which runs east until it meets Stormveld's mountains.

**The east**, south of the Aiòrnfells, is Aldorath—the lush and fertile
country that is the **breadbasket of Eilwìth**, whose grain feeds the island and whose wool and wine are
known as far as the mainland. It reaches west to the eastern shore of Lake Eilìssa, the great central
lake, which lies at the island's middle on a line from north-west to south-east, some hundred and five miles
long and twenty-seven across.

**The south-east** is Dúnavarre, from the lake's south-eastern tip to the eastern and southern coasts.

**The west and south-west** are Ondareth: the fog-bound western coast and the broad farmland and upland
behind it.

**The middle** belongs to no realm. [[place-cntrlhghlnds|The Central Highlands]] rise between Ondareth and
the lake's western shore, and south of the lake they fall into [[place-thornwold|the Thornwold]], the
thorn ridges and oak folds of the forest-dwelling [[affiliation-durrask|Durrask]], who raid every realm they can reach.

**The south coast**, between Ondareth and Dúnavarre, is [[place-hallowwood|Seirasto]]—deep
fae forest where the [[lore-flksenali|Senali]] of Eilwìth live, and which does not welcome visitors.

## Climate

Cool, wet and windy: an island in a cold sea, and comparable to no part of the Aureldian mainland.

The **western coast** has the worst of it. Wind comes off the ocean unbroken, fog is the ordinary
condition of a great many days, and chill is the year-round expectation rather than the winter one. The
northern coast is little better and the mountains are worse.

The exceptions are two and both are sheltered. The Central Highlands stand
above the coastal fog, which is a low thing, and are clearer and warmer than anywhere else—relative to
Eilwìth, which is to say still cool by any mainland measure. And the slopes of
[[place-sunnerslade|Sunnersleid]], in the Aiòrnfells' rain-shadow, are dry and warm enough to ripen
vines, which is the single most improbable fact about the island's agriculture.

## Polities

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'eilwith' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  UNION
  SELECT e.addr
  FROM edges e
  JOIN lands ON e.parent = lands.addr
)
SELECT p.address.slug AS _ref,
       p.name.full    AS "Polity",
       p.description  AS "Overview"
FROM notes p
WHERE p.type = 'affiliation'
  AND p.subType = 'polity'
  AND EXISTS (
    SELECT 1
    FROM notes l
    JOIN lands ON l.address.canonical = lands.addr
    WHERE l.data.government IN (p.address.canonical, p.documentation) AND NOT list_contains(coalesce(l.tags, []), 'gm')
  )
  AND NOT list_contains(coalesce(p.tags, []), 'gm')
ORDER BY p.name.full COLLATE NOCASE
```

### Elder Race Enclaves

The southern forest shelters ancient communities of Senali. The crown of [[affiliation-kngdmldrth|Aldorath]] claims a distant but real relationship with them, which the Senali neither confirm nor deny. The mountains north of Aldorath, which run east from Stormveld to the sea, contain [[place-vorgald|Vorgald]], the island's one Khazari hold, which few humans have seen and whose people are among the most reclusive of their kind anywhere on Ankaris.

### Minor Polities

Between and beyond the four realms lie smaller polities of other kinds. The [[affiliation-freeveldareth|Free City of Veldareth]], on the southern coast between Ondareth and Seirasto, is a neutral center of learning whose [[affiliation-panepistmm|Epistémion]] chapterhouse is among the most respected on the island. The [[affiliation-koldmermoot|Koldmir Moot]] governs the free village of reed-cutters on the lake's north-western shore. [[affiliation-vrgldhld|Vorgald Hold]] is the Khazari hold in the Aiòrnfells, and the [[affiliation-nclvhllwwd|Enclave of Seirasto]] is the Senali's forest on the south coast. Outside every realm live the tribes: [[affiliation-bradhar|the Bradhar]], [[affiliation-kelgar|the Kelgar]] and [[affiliation-lonagar|the Lonagar]] of the Peshtar Wilderness, the Durrask of the Thornwold, and the [[affiliation-saelvri|Seilvri]] of western Dúnavarre.

## Religion

The twelve faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]] are dominant in the southern and eastern kingdoms, with the [[affiliation-zunelas|Faith of Zunelas]], the [[affiliation-lusinia|Faith of Lusinia]], and the [[affiliation-karnavos|Faith of Karnavos]] being particularly prominent. The [[affiliation-ardavon|Faith of Árdavon]] holds special importance in Dúnavarre. The [[lore-nordheimnclt|Nordmen]] of Stormveld worship the gods of the [[affiliation-asguardian|Asguardian Pantheon]]. Local folk traditions—spirits of the lake, guardians of crossroads, ancestral ghosts—layer additional beliefs atop the formal pantheons.

The [[affiliation-repblcndrth|Republic of Ondareth]] in the west is the exception on the island and something of an exception in the Aureldian world. [[affiliation-blackflame|The Black Flame]]—suppressed nearly everywhere else—carries enormous influence there, for the straightforward reason that suppression requires magistrates and Ondareth's magistracies are for sale. So does the [[affiliation-selmoros|Faith of Sélmoros]], whose god is known as the Silent Judge, for the opposite reason: in a republic whose courts work for whoever pays them, a god who cannot be bought is, to believers, the only judge most Ondarethans will ever meet on equal terms with their betters.

## Magic

Eilwìth is one of the most magically active regions in the known world. The island believes its great central lake, [[place-eilissa|Lake Eilìssa]], to be a nexus of mystical energy, and the veil between the mortal world and other realms to be thinner here than anywhere outside of [[place-elavendre|Élavendre]].

The Epistémion maintains five chapterhouses on Eilwìth, at [[place-dunmere|Dùnmir]], [[place-ravenmoor|Reivònmuur]], [[place-thornbury|Thornburi]], [[place-stormveil|Stormveil]] and [[place-veldareth|Veldareth]], functioning as they do everywhere—as houses of knowledge and learning, teaching all subjects and hosting sages of every philosophical discipline. As on the mainland, the [[affiliation-ordoarcanis|Thordimalon]] operates through these chapterhouses, using them to extend its influence over arcane practice. In [[affiliation-kingdmdnvr|Dúnavarre]], this influence has reached its logical extreme: the Arcane Order governs the kingdom outright through a [[affiliation-dunavarsynod|Synod]] of mages, the only polity anywhere on Ankaris where the Arcane Order holds direct political power.

Elsewhere on the island, the relationship between the local rulers and their Epistémion (the Academy of Knowledge) chapterhouses varies—Aldorath's feudal lords defer to their own seers on matters of prophecy, Ondareth's senate insists on civic oversight, and the Nordmen of Stormveld are culturally indifferent to scholarly institutions. But even where the Epistémion (the Academy) is viewed with suspicion, the chapterhouses are respected and their presence tolerated. The Epistémion's power is intellectual: its scholars educate the gentry's children, its sages provide expertise no local tradition can match, and its libraries hold knowledge available nowhere else. A polity that earns the Epistémion's sanction—losing access to its teachers, its specialists, and its accumulated wisdom—finds life considerably harder for its ruling class. So the chapterhouse doors stay open across the island, whatever the local rulers think of the Arcane Order behind them.

## Relations

Eilwìth's closest ties are with [[place-elavendre|Élavendre]] on the nearby mainland. Dúnavarre's southeastern harbors maintain trading relationships across the cold sea. The Nordmen of Stormveld maintain connections to the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]]. Ondareth has cultivated diplomatic channels with the [[affiliation-vylarinmpr|Vilérian Empire]].

## The Elder Kingdom

Before there were kingdoms on Eilwìth there was one, and both elder races held it.

After [[lore-khazarturn|Khazartúrn fell]] in 2427 BF the Senali and
Khazari ceased dealing with one another everywhere in the world—except on this
island, where instead they attempted to repair the breach. In time they united Eilwìth under a **single crown** held by a
Senali king and governed it together for **six centuries**: the only reconciliation either race has ever
tried. [[lore-jointcrown|The Joint Crown]] was founded about 1585 BF.

It was ended by refugees. The **[[lore-pelwarpepl|Pelwar]]**, driven off the mainland by the [Varkhad]{.name data-type="lore/folk"} ([[lore-varkhadcnq|The Varkhad Conquest]]),
reached Eilwìth around **1200 BF** with nowhere else to go, and an island has a fixed amount of good
land. Two centuries of arrival and pressure and reprisal became the [Great War]{.name data-type="lore/history"}, and in **984 BF** the
king was killed by the Varkhad among them at [[place-threesisters|the Three Sisters]] in what is now the
Central Highlands. The Senali withdrew into Seirasto;
the Khazari finished the war alone and have not spoken to them since. How the war ended, and what it left
to the humans who stayed, is told in [[lore-endgreatwar|the Ending of the Great War]].

Nearly every human on Eilwìth today descends from those refugees, the Peshtar among them. The exception is [[lore-vardain|the Vardain]], who descend from the island's shore people the Khazari took into their valley and from the humans they brought across in the springs after, a much older line that is not Pelwar.

## The Crown Roads {#the-crown-roads}

The Joint Crown left roads. They are stretches of **fitted-stone road**, laid by Khazari masons in blocks no
later mason on the island can match, and they run across the interior and the highlands where no later road
runs. Most are broken by farms and fords, and a drover who comes to a whole stretch going his way uses it, because
the footing is better than anything the realms have laid. The Senali, who build nothing in
stone, planted the avenues beside them, and where a stretch survives whole there is often a line of oak or
beech running along it that is far too old to have been set by anyone since.

Under three towns, [[place-veldareth|Veldareth]], [[place-ashford|Ashford]] and [[place-brynhallow|Brinhallow]], lie
footings of the same cut stone, which the Epistémion's scholars have not been able to date and the towns have
built upon for as long as they have stood. The Synod's scholars follow the roads when the Synod's business takes
them that way, and the [[lore-vardain|Vardain]], who know the stone better than anyone, say what it is and are not
asked.

Two of the roads are known for what they do. One stretch runs straight from the highland grazing to the edge
of Seirasto and stops there at a bank of oaks, with no gate, no marker and no road
beyond. The other, [[place-crownroad|the Crown Road]], runs south from Dùnmir through the oak woods of the
Thornwold to Seirasto's north-eastern edge, past the lit house of [[place-wenlornestage|Wenlorne Stage]]. A cellar in Veldareth has a door cut into its footing that does not open, and the household that owns the
house does not say whether it has been tried.

## The Island and the World

Two things are true about Eilwìth at once, and neither of the people concerned believes the other.

**Eilwìthans think of themselves as the world.** Some six hundred and seventy thousand people on one island conduct
their affairs with the entire seriousness of continental powers: the rivalry between
Aldorath and Dúnavarre is followed as great
politics, the standing of the realms is weighed and argued, and a good Eilwìthan family knows its
position in an order it has never occurred to them is local. A single Vilérian province holds ten times
as many people as the whole island. Most Eilwìthans have no functional idea of this.

This is not a quirk of one realm. **Eilwìth is insular and parochial through and through**, and for a
plain reason: almost nobody leaves. The mainland is a long and dangerous sail; what news arrives is
second-hand, years old, and carried by people with an interest in telling their patrons what pleases
them. There is, on the whole island, almost nobody in a position to say _that is not how it is done
elsewhere_—and there has not been for generations.

So every Eilwìthan institution is conducted with total seriousness and no external measure. Aldorath's
lords hold court as though their precedence mattered beyond the next valley; Dúnavarre's Synod deliberates
as a great power; the jarls of the [[affiliation-jrldmstrmvld|Jarldom of Stormveld]] reckon themselves conquerors of consequence. The most florid case is
Ondareth, which has built an entire imitation Vilérian republic—Senate,
senators, mantles, portico—out of hearsay, and cannot tell how it looks, because almost no one there has
seen the original.

### The One Exception

There is exactly one body on Eilwìth that knows precisely how the island compares with the mainland, and
that is the **Synod** of Thordimalon mages who govern
Dúnavarre.

They are not parochial and never have been. They are members of a continental institution, they read its
correspondence, some of them trained in the Empire, and they know to the nearest order of magnitude how
small Eilwìth is and how little the mainland thinks of it. They know what a Vilérian would make of
Ondareth's Senate.

They have never said so. Not once, to anybody.

**The rest of the western part of [[place-worldthlrn|the World of Thalorna]] thinks of Eilwìth as somewhere to avoid.** Its reputation abroad is
uniformly bad and uniformly lurid: a wilderness of barbarians, fell creatures and mystical powers, where
the forests are not safe, the tribes take heads, and the ruling class of one kingdom are mages who
answer to nobody. Mainland factors quote higher for the crossing. Mainland mothers use it in
warnings.

Most inhabitants of Eilwìth have never heard any of it. Their lives are boring and normal in
the way lives generally are—market days, tithes, weather, the harvest, the neighbors—and the most
alarming thing the great majority will ever meet is a bad winter.

## What the Reputation Gets Right

The reputation is wrong about the people and **right about the land**—and, within living memory, right
about something else as well.

There are [[lore-grukaraelwyth|Grukar on Eilwìth]], and there have been for the better part of
**seven hundred years**—established in the empty third of the island, endemic, and impossible to
eradicate. The mainland's talk of fell creatures in the Eilwìthan woods is very old, and so are they.
It is entirely possible the reputation was always about them.

Eilwìth does have places where the fae are strong—sites of real and unpredictable power,
concentrated in the deep forest of the interior and in the wilder north, in country that the settled
realms have never brought under the plow and do not pretend to govern. These are not folklore. The
tribes of those regions organize their lives around them, the realms' borders bend to avoid them, and
the Arcane Order presence in Dúnavarre is not
unconnected with the fact.

So the mainland is not simply wrong; it has heard true things about a third of the island and applied
them to all of it—and has been correct for centuries about a third thing it has never troubled to
understand. And the Eilwìthan farmer who has never in his life seen anything stranger than a
heron is also not wrong, because he has never had cause to go where such things are.

## The Synod's Backyard

Why the Thordimalon (the Arcane Order) governs one Eilwìthan kingdom outright—the only place in the world where it does—is a question usually answered in terms of Dúnavarren history. The more useful answer is on the rest of
the island.

**Eilwìth is where the Arcane Order can study the fae without constraint.** In
Élavendre, which is the richest fae country in the known world, the Arcane Order is permitted
and limited: it holds the [[affiliation-univperavel|University of Péravel]], at [[place-beravel|Péravel]], and it does not go past the tree line, because the
[[affiliation-alndnwrdns|Áelendan Wardens]] enforce a boundary the Élavendren crown declines to move.
Eilwìth has real fae sites and **no equivalent institution**. The country they lie in belongs to
scattered tribes with no common council, no wardens, no treaty with anyone and no means of compelling
the lowland realms to care.

So the Synod does there what it cannot do anywhere else, and has done for generations.

It also **protects** Eilwìth, and the word is used sincerely by everyone including the Synod. Dúnavarren
mages have warned off, turned back and occasionally destroyed things that would otherwise have reached
the island's people. The other realms are aware of it and grateful in a resentful sort of way.

But protection and possession are difficult to tell apart from outside, and the Synod's interests run all
one way. An Eilwìth that stays isolated, disregarded and slightly frightening is an Eilwìth nobody else
comes to. The island's parochialism keeps its people incurious; its dreadful reputation keeps the
mainland away; and the tribes' disunity keeps the fae country open. Every one of those conditions
benefits the Synod, and the Synod has never lifted a finger to change any of them.

It has done one thing deliberately. **Every ship crossing between Eilwìth and the mainland must call
first at [[place-ravenmoor|Reivònmuur]]** to be inspected—inbound before it may go on to any other
port, outbound before it may leave. Prohibited goods are the stated purpose; magic and relics are the
real interest, and are recorded and frequently detained. The other realms dislike it and acquiesce, for two reasons that reinforce each other. They are **afraid of Dúnavarre**, and the fear is specific. The Synod is the Arcane Order's central chantry for
the island, and every court on Eilwìth keeps Arcane Order advisors it would be crippled without. A realm that
goes around the Synod finds those advisors taking a courteous leave and no replacement obtainable from
anywhere—shunned by the very men its neighbors still have. If that does not suffice, harvests fail
and sicknesses arrive that no physician knows, and nothing is ever claimed or connected. It is also
reversible: acknowledge the fault, pay restitution, petition the Synod at whatever length it requires,
and the advisors come back and the misfortunes stop. And they do not, in the end, care very
much: an insular people with no interest in the mainland loses little by letting somebody else manage
the mainland, and what an Eilwìthan realm cares about is what happens **on Eilwìth**. Dúnavarre wants
the tedious business of foreigners; it is welcome to it.

**Except Stormveld**, which is the exception here as it is everywhere else. The effect is that the Synod sees the
island's entire commerce, meets every mainland visitor first, and decides a great deal of what Eilwìth
learns of the world.

Whether it has done more than not lift a finger—whether the reputation abroad is merely convenient or
has been quietly encouraged—is a question nobody on Eilwìth is equipped to ask. The Synod has never
denied a story about the island in its life.

## Population

Eilwìth holds about **670,000** people, which is few for an island of its size, and the reason is that
most of Eilwìth is empty: **a third of it is dense forest**—old, deep and effectively unsettled—and
beyond that lie further large tracts of upland, moor and bog that support nobody at all.

They fall into several groups, and the Vardain are not a tribe and should not be counted as one.

| Group                                       | People   |
| ------------------------------------------- | -------- |
| The four settled realms                     | ~575,000 |
| The tribal peoples                          | ~74,000  |
| The free steadings of the Central Highlands | ~9,000   |
| The [[lore-vardain\|Vardain]]               | ~9,000   |
| The [[lore-flksenali\|Senali]] of Seirasto  | ~4,000   |
| The [[lore-flkkhazar\|Khazari]] of Vorgald  | ~2,000   |
| The free city of Veldareth                  | ~1,500   |

The **tribal peoples**—about a tenth of the island—live outside every realm, in the
Peshtar Wilderness across the north-west and much of the northern coast, in the Thornwold,
and in the old woods of western Dúnavarre. The lowland realms
call all of them barbarians. All of them descend from Peshtar clans, and each keeps a culture of its own. The Durrask of the Thornwold are
markedly more warlike than the northern tribes, and the settled realms treat the Thornwold's margins as
frontier rather than border. The Seilvri of western Dúnavarre are a peaceful people, and the war in
their forest is the Synod's.

The **Vardain** are something else entirely, and lumping them with the tribes is the commonest error
outsiders make about Eilwìth. They are the free remnant of [[place-vardanreach|Vardanriich]], the nation that held the
whole north until the Nordmen took it sixty years ago—a settled, literate, farming people whose
kin make up the hundred and twenty thousand thralls of Stormveld. Nine
thousand of them live in [[place-vardainvalleys|the Vardain Valleys]] (the high valleys) of the
Aiòrnfells under the protection of the Khazari. That protection keeps them outside every Eilwìthan
realm, and they are not barbarians in any sense whatever.

The remaining **575,000** are divided between four settled realms, each holding a different part of the
coast:

| Realm                                              | People   | Where            |
| -------------------------------------------------- | -------- | ---------------- |
| [[affiliation-kngdmldrth\|Kingdom of Aldorath]]    | ~200,000 | east of the lake |
| [[affiliation-jrldmstrmvld\|Jarldom of Stormveld]] | ~150,000 | north            |
| [[affiliation-repblcndrth\|Republic of Ondareth]]  | ~150,000 | west, south-west |
| [[affiliation-kingdmdnvr\|Kingdom of Dúnavarre]]   | ~75,000  | south-east       |

Three things about that table matter more than the numbers.

**Stormveld is not an Eilwìthan realm.** Nordmen took the north some sixty years ago and enslaved
the population; of its 150,000, around 30,000 are Nordmen and around 120,000 are native thralls. A
Nordmen holding over a quarter of the island's settled people sits under four hundred sea-miles from
Élavendre, which explains a good deal of Élavendren foreign policy.

**Aldorath is the largest**, with Stormveld and Ondareth close behind, and the most conventionally feudal: four in five of its people are
serfs or peasants on manorial estates.

**Dúnavarre is the smallest and the most powerful**, and this is the single most informative fact about
Eilwìth. Aldorath has nearly three times as many subjects and
Ondareth twice as many, and both mind very much what the little kingdom on
the south-east coast thinks of them.

The reason is not the harbors, or the trade, or even the [[affiliation-justbladeordr|Order of the Just Blade]]. It is that the
**Synod is the Arcane Order's central chantry for the island**, and every court on Eilwìth keeps Arcane Order advisors
it would be crippled without. Dúnavarre does not need an army to discipline a neighbor three times its
size. It needs only to let the Arcane Order in that neighbor's realm know its services are no longer
appropriate—and to decline, from every chantry the petitioner can reach, to send anyone else.

A king of two hundred thousand who has lost his mages and cannot obtain another from anywhere is weaker
than a king of seventy-five thousand who has all of his. Every ruler on the island has done that sum.

## Current Situation {#present}

- **Aldorath.** King [[being-aldrikdrthng|Aldrik Drething]] asks the council of barons to accept his son as king-to-be, the barons hold their levies back, and [[place-wyndmarch|the Wiindmarch]] holds the Stormveld passes with fewer men each season.
- **Dúnavarre.** The [[affiliation-justbladeordr|Order of the Just Blade]] cuts its road deeper into the Seilvri's last forest each summer, at the Synod's command.
- **Ondareth.** The Senate's legion at [[place-kaermouth|Kaermauth]] prepares to carry its war with the [[affiliation-bradhar|Bradhar]] into [[place-highwood|the Haiwùd]] in the spring, and the First Senator wants a second term the Senate has never given.
- **Stormveld.** The jarls' pacts have the Jarldom at war with the [[affiliation-kelgar|Kelgar]] and the [[affiliation-lonagar|Lonagar]], and the jarl of [[place-drasknes|Drasknes]] means to put the High Jarl's seat to the coming [[lore-midsumar|Midsomar]] moot.
- **The Thornwold.** The [[affiliation-durrask|Durrask]] raid Aldorath, Dúnavarre and Ondareth at once under a War-Leader sworn for his third year.
- **Vorgald.** The [[affiliation-vrgldhld|hold]] asks the Vardain valleys how many more runaways from the plain their granaries will carry.
- **The Grukar.** The [[lore-grukaraelwyth|Grukar]] nests of the Central Highlands, the Peshtar Wilderness, the Aiòrnfells and the woods south of the lake are at war with every realm and tribe within reach.
- **Seirasto.** The wardens of [[place-hallowwood|Seirasto]] watch the Durrask country and the Crown Road on the forest's northern edge, and turn back the carters who come down the road from Dùnmir.

:::secret
The Durrask raid on Aldorath's lower shore was bought. A baron of the lower lake shore pays [[being-kadrum|Kadrum]] in silver to keep his raiders off the baron's own manors and send them against his neighbors', and the mill burned in the autumn stood on a neighbor's land. Kadrum keeps the baron's name from the Gray Heads, because a Durrask who takes a lowlander's pay to spare him may not be sworn to again, and the shore barons who ask the king for men are asking him to defend them against a raid one of their own has paid for.
:::

## See Also {#see-also}

[[doc-aelwythadvguide|Eilwìth Adventurer's Guide]]
: an introduction for players

[[lore-hstryaureldia|The History of Aureldia]]
: the island's ages within the history of the five lands

[[place-elavendre|Élavendre]]
: Nearest mainland region

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]]
: Source of northern settlers

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: the twelve faiths of the southern and eastern realms

[[affiliation-asguardian|Asguardian Pantheon]]
: Northern pantheon influence

[[lore-flksenali|Senali]]
: Elder race with southern forest enclaves

[[lore-flkkhazar|Khazari]]
: Elder race, whose one hold on the island is Vorgald

[[scenario-embsydnvrtantsou|Embassy from Dúnavarre to Tantsou]]{.show}
: a scenario set here

[[place-nethermootholw|Nethermuut Hollow]]
: the oak-ringed dell of the old moot of the nine fords
