---
shortcode: aureldirgn
name: {full: Aureldia Region, demonym: Aureldien}
type: place
subType: region
description: The western heartland of the Aureldian faiths—a mosaic of kingdoms, city-states, and island realms bound by the Twelve rather than by crown.
tags: [region, aureldia]
data:
  culture: aureldianclt
  lore:
    - humanflk
    - grukarfolk
    - flksenali
    - flkkhazar
    - hstryaureldia
    - ustaranschism
    - pelwarpepl
    - pelwarmigr
    - longnhrtnc
    - silentpassage
    - thunderheadvigil
  parents: [ankrscntnnt]
  borders: [{to: nrdlndsrgn, bearing: N}, {to: vrystwald, bearing: N}]
  population: {actual: 11000000}
  packFolder: aureldia

# terran_analog: Medieval Western Europe (Western Christendom)
---

Aureldia is a region bound by faith. It is the western heartland of the [[affiliation-arldnpnthn|Aureldian Pantheon]]—the Twelve—worshipped across a mosaic of sovereign kingdoms, merchant city-states, and island realms that together form the western third of the [[place-ankrscntnnt|Ankaris Continent]]. From the mist-shrouded shores of [[place-eilwith|Eilwìth]] in the far northwest to the sunlit vineyards of the [[place-provenzrgn|Provénzia Region]] on the Vilérian coast, Aureldia binds together peoples as different as the Eilwìthan islanders of the Misty Isle, the mystically attuned [[lore-pelwarpepl|Pelwar]] of [[place-elavendre|Élavendre]], the peninsular kingdoms of the [[place-tarvenirgn|Tarvénia Region]], the merchant oligarchs of [[affiliation-calypsa|Kalipsa]], and the cultured Provénzian coast. What they share is not language, not lineage, and not a common crown—but the Twelve, and centuries of pilgrimage, intermarriage, trade, rivalry, and quiet mutual recognition.

## Geography

Aureldia occupies western Ankaris, from the pine forests along the [[place-nrdlndsrgn|Nordlands]] and [[place-vrystwald|Vristwald]] borders in the north down to the [[place-vylarianse|Vilérian Sea]]. Élavendre lies north of Provénzia and west of Tarvénia, which meets [[place-vylariargn|Viléria]] on its eastern side. The western coast faces the open ocean; the great island of Eilwìth—the Misty Isle—lies offshore, with the smaller [[place-calypsaisle|Isle of Kalipsa]] and its free port closer to the mainland.

Élavendre's rolling plains and silver-birch forests give way inland to [[place-drenavrspn|the Drenavar Spine]], a natural divide between the Aureldian core and the interior regions. [[place-silvrfrsts|The Silver Forests]] are famous for a near-supernatural luminance at dawn and dusk, and Aureldian painting, tapestry, and song return to them again and again. Farther south, Provénzia's coastal plains, hills, and river valleys produce some of the finest wine, glass, and illuminated work in all of [[place-worldthlrn|Thalorna]]. Tarvénia's mountain kingdoms lie east of Provénzia and reach the sea along their southern edge.

Climate varies correspondingly: cool and rain-washed in the north and west, temperate through the central heartlands, and warm and dry along the southern coast. The region's many rivers—flowing both westward to the open ocean and southward to the Vilérian Sea—are the main roads of Aureldian trade.

## Polities

The table lists the sovereign polities, those that answer to no liege. The polities that hold under them are listed with their own lands.

```sql
WITH RECURSIVE edges(parent, addr) AS (
  SELECT unnest(c.data.parents), c.address.canonical
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
lands(addr) AS (
  SELECT r.address.canonical
  FROM notes r
  WHERE r.type = 'place' AND r.shortcode = 'aureldirgn' AND NOT list_contains(coalesce(r.tags, []), 'gm')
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
  AND coalesce(len(p.data.parents), 0) = 0
  AND EXISTS (
    SELECT 1
    FROM notes l
    JOIN lands ON l.address.canonical = lands.addr
    WHERE l.data.government IN (p.address.canonical, p.documentation) AND NOT list_contains(coalesce(l.tags, []), 'gm')
  )
  AND NOT list_contains(coalesce(p.tags, []), 'gm')
ORDER BY p.name.full COLLATE NOCASE
```

## Peoples and Culture

Aureldia's people are overwhelmingly human, but they are far from homogeneous. Each heartland preserves a distinct cultural character.

The **[[lore-aelwythanclt|Eilwìthan]]** of the Misty Isle are marked in their culture by deep legend, surviving shamanic practice, and a belief in a thin veil between the mortal world and the numinous. The **[[lore-elavendrnppl|Élavendren People]]** and **[[lore-aelendnppl|Áelendan People]]** of Élavendre share a common Pelwar ancestry—the Élavendri cultivated and courtly, the Áelendan tribal and forest-dwelling—and both are unusually magically attuned. The **[[lore-tarvenanclt|Tarvenan]]** peoples of the southern peninsula live in a patchwork of feudal realms under the elected High King of the [[affiliation-kingdmtrvn|Kingdom of Tarvénia]]: the kingdoms of [[affiliation-kingdmlnrk|Lyenrik]], [[affiliation-kngdmglvrn|Galvaren]] and [[affiliation-kngdmstrth|Asturath]], the [[affiliation-frctyvlthr|Free City of Valthari]] and the [[affiliation-frtrtryskrth|Free Territory of Eskarath]]. The **[[lore-provenzianclt|Provénzians]]** of the southern coast are artists, poets, vintners, and philosophers, their city-culture more southern-coastal than ocean-facing. And the **[[lore-kalipsanclt|Kalipsi]]** of Kalipsa are merchant-oligarchs whose seafaring houses carry Aureldian goods across most of Thalorna's known waters.

Minority peoples include the [[lore-grukarfolk|Grukar]], a pestilence on Eilwìth, whose nests hold the forest and mountain of [[place-cntrlhghlnds|the Central Highlands]], the [[place-pshtrwldrns|Peshtar Wilderness]], [[place-ironfells|the Aiòrnfells]] and the woods south of the lake and are at war with every realm and people within reach, with no trade or parley ([[lore-grukaraelwyth|the Grukar of Eilwìth]]); and—vanishingly rare, but not entirely absent—the elder races: members of the [[lore-flksenali|Senali Folk]] who sometimes walk through Élavendre's oldest forests, and the [[lore-flkkhazar|Khazár Folk]], whose scattered halls endure in the high faces of the remotest ranges.

Despite the diversity, Aureldian high culture shares certain hallmarks: chivalric and courtly ideals; a tradition of bardic and scholastic learning epitomized by [[affiliation-bardicolgs|the Bardic Colleges]]; reverence for the land as a living participant in human affairs; and a deep preference for sovereignty at the polity level. No emperor has ever ruled all of Aureldia, and the parts that paid him took their crowns back. No Aureldian expects one to.

## The Twelve Faiths

Aureldia takes its name from the Aureldian Pantheon. Every Aureldian polity builds temples to the Twelve, whose distinct faiths honor [[lore-zunelasdty|Zunelas]] of dreams, [[lore-selmorosdty|Sélmoros]] of death, [[lore-brazemasdty|Brazemas]] of storms, [[lore-ardavondty|Árdavon]] of order, [[lore-marendasdty|Marendas]] of knowledge, [[lore-olveniadty|Ólvenia]] of prosperity, [[lore-lusiniadty|Lusinia]] of creation, [[lore-karnavosdty|Karnavos]] of chaos, [[lore-pozerasdty|Pozeras]] of voyages, [[lore-morvanadty|Morvana]] of decay, [[lore-lizelasdty|Lizelas]] of fertility, and [[lore-ustarondty|Ústaron]] of fire in one of his two contested aspects.

What the Twelve do in the west is divide. Aureldians hold that the gods shared the world by lot and left one lot in the basket that none of them would draw: the high ground above the last trees, the deep wood, the cave and the standing stone, which were there before Lusinia spun and which answer to themselves first ([[lore-twelvelots|The Drawing of the Lots]]). In that teaching the year, the law and the gods hold the land below the tree line; past it, the land answers first. Each telling of the Twelve ends in something a household does, and these customs mark an Aureldian wherever the Twelve are kept:

- **The undrawn lot.** An estate or a company's plunder is divided with one lot more than there are takers, and the extra lot is left where it lies.
- **The banked hearth.** A hearth is banked under ash every night and never put out with water ([[lore-ustaronburn|The Night Ústaron Burned]]).
- **The thread at the wrist.** In Élavendre a lowlander going past the tree line wears a thread tied at a shrine of Lusinia, and spins and mends nothing above the line ([[lore-treelinethrd|The Thread at the Tree Line]]).
- **The open night.** On the last night of the year gates stand unlatched for the Wild Beast, and nothing sworn before dawn binds ([[lore-ardavonface|Árdavon's Second Face]]).
- **The given flower.** At a spring wedding each partner gives the most-loved flower of the garland to Morvana ([[lore-givenflower|The Flower Morvana Asked For]]).
- **The question not asked.** Once the dying have given their testimony to a priest of Sélmoros, nobody asks them anything ([[lore-selmorossilnc|The Silence Sélmoros Lent]]).
- **The calling from the Mole.** In Kalipsa the names of an overdue crew are called from [[place-oldmole|the Old Mole]] at dusk, every one, in the order they went aboard ([[lore-pozerascrew|Pozeras Calls the Crew Home]]).

The faiths extend well beyond Aureldian borders—the Twelve are worshipped in the [[affiliation-vylarinmpr|Vilérian Empire]], the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], [[place-helionis|Helionis]], [[affiliation-byzarianlg|Bizaria]], and elsewhere across the [[place-midhalnrgn|Midhalión Region]]'s basin—but Aureldia is the cradle and the heartland. The great pilgrim-routes, the oldest shrines, the most influential scholars of the Twelve, and the highest concentration of clergy all lie in Aureldian lands. A priest educated in Élavendre or a scholar trained in Provénzia carries authority anywhere the Twelve are honored.

[[lore-ustaranschism|The Ústaran Schism]] is the great fracture in Ústaran worship. Five centuries ago the clergy of Ústaron divided over whether the Forge-Lord's true nature was creative or destructive. [[affiliation-sacredforge|The Sacred Forge]]—Ústaron as craftsman, protector, and illuminator—became the mainstream Ústaran faith. [[affiliation-blackflame|The Black Flame]]—Ústaron as purifier-through-destruction, fire as weapon and instrument of domination—was suppressed across most kingdoms but survives in hidden orders and secretive shrines. The enmity between the two has shaped Aureldian politics for generations, and accusations of Black Flame sympathies remain a potent political weapon.

The peoples who keep the Twelve do not keep these customs alike. The Vilérian temples tell the dividing with twelve lots and no thirteenth, the Tarvenan valleys give the thirteenth to [[affiliation-menutsa|The Mother]], and a corner plowed to the hedge is read as a declaration for the Black Flame.

On Eilwìth the [[lore-nordheimnclt|Nordmen]] of the [[affiliation-jrldmstrmvld|Jarldom of Stormveld]] keep the gods of the [[affiliation-asguardian|Asguardian Pantheon]], and their conquest has not made those faiths the island's common ones.

## Politics and Power

Aureldia has no emperor, no paramount king and no unified church-state. Its sovereign polities are bound to one another by shared faith, dynastic intermarriage and common legal traditions descended loosely from old Vilérian law, and they rub against one another in the constant low-level friction of competing ambitions. A Tarvenan knight, a Provénzian merchant, and an Eilwìthan bard know one another at sight for fellow Aureldians—and may still go to war the following season.

The major powers of the region are:

[[place-eilwith|Eilwìth]]
: The Misty Isle, shared by four settled realms (the [[affiliation-kngdmldrth|Kingdom of Aldorath]], the [[affiliation-kingdmdnvr|Kingdom of Dúnavarre]], the [[affiliation-repblcndrth|Republic of Ondareth]] and the Nordmen's [[affiliation-jrldmstrmvld|Jarldom of Stormveld]]), with the Senali forest of [[place-hallowwood|Seirasto]] and the tribes of the forest and the hills outside every realm, and held together by no government.

[[place-elavendre|Élavendre]]
: The Pelwar coastal kingdom, culturally preeminent but politically divided between the [[affiliation-kngdmlvndr|Kingdom of Élavendre]] and the neighboring [[place-alndntrblnds|Áelendan Tribal Lands]].

[[affiliation-calypsa|Kalipsa]]
: The merchant city-state, whose oligarchic trading houses make it influential far out of proportion to its size.

[[place-tarvenirgn|Tarvénia Region]]
: The peninsular patchwork of three petty kingdoms, a free city and a free territory.

[[place-provenzrgn|Provénzia Region]]
: The [[affiliation-kngdmprvnz|Kingdom of Provénzia]] and its constellation of cultured cities ([[place-kalveza|Kalveza]], [[place-palvothe|Palvote]], [[place-pirnebris|Pirnebris]], [[place-aureliane|Aurelane]], [[place-durvalis|Durvalis]], [[place-lizela|Lizela]], [[place-jalnazdal|Jalnasdal]]).

The [[affiliation-ordoarcanis|Thordimalon]] maintains chapters across most Aureldian polities, asserting its claim to oversee all arcane practice—a claim honored in breach as often as in observance. Élavendre's independent magical traditions ([[lore-faecourts|the Fae Courts]], the Bardic Colleges, the Silver Forests mysteries) chafe constantly against Arcane Order authority, and the Eilwìthan shamans have never truly accepted Arcane Order oversight at all. The result is a magical culture that is broadly licensed under Arcane Order rules on paper and riddled with regional exceptions in practice.

## Current Situation {#present}

Each land has quarrels of its own that shape its season, and a danger that is not a quarrel between crowns and that no election settles. Three more quarrels cross the lands.

- **[[place-tarvenirgn#present|Tarvénia]].** The High King, [[being-ularrekgarr|Ularrek Garrundeta]], is old and holds his court at [[place-lezkora|Lezkora]] as the guest of [[being-alzemozold|Alzemo Zolduregi]] of Asturath, while [[being-zenotholtr|Zenoth Oltris]] of Lyenrik means to stand at the next election. On the Galvaren coast a herring boat whose crew was called in as drowned has come home to [[place-durvolka|Durvolka]] through the fog with four of its six aboard, and three drowned men wait in the teller's cellar because the passage grave at the top of the Lantern Stair has lost its spider and its door is not kept ([[affiliation-drownedroad|The Drowned Road]]).
- **[[place-provenzrgn#present|Provénzia]].** [[being-kralenldrvn|Kralen Lédravren]] reigns over a Council of Peers that cannot find a majority, and a Princess of [[place-gwefavel|Gefavel]] means to win back the standing her line lost. In the north the [[place-bldfldyharvalen|Blood-field of Yarvalen]] is withering the country around it faster every year, and the families of the farms nearest it are walking to [[place-batarencity|Bataren]] with nothing to sell.
- **[[place-elavendre#present|Élavendre]].** The royal house of Kírethel, the Bardic Colleges, the Grove Council and the Áelendan hold their own magical traditions against the Thordimalon's claim to oversee them. On the Lísere coast one of the two Wardens who keep [[place-fndr|the Fen Door]], the cleft in the bog forest through which fell things come on the dark nights, was killed there at midwinter, and the other keeps it alone with two dogs until the passes open and the relief can come down.
- **[[place-eilwith#present|Eilwìth]].** [[being-velisndorrvl|Velisande Orravel]], Prime of Dúnavarre's Synod, holds every crossing through [[place-ravenmoor|Reivònmuur]] and presses the war on the Seilvri; [[being-aldrikdrthng|Aldrik Drething]] asks the barons of Aldorath to accept his son as king-to-be; [[being-godstanhrdl|Godstan Hardli]] wants another legion raised for Ondareth's northern frontier; [[being-draskmilglrv|Draskmil Glarvendik]] means to put the High Jarl's seat to the [[lore-midsumar|Midsomar]] moot; and the Grukar nests are at war with every realm. On the Central Highlands the nest at [[place-kingsdelf|Kingsdelf]] has taken foals off the runs all winter and killed a herder at the spring-head, and its spawner has laid more raiders for the grass.
- **[[place-calypsaisle#present|Kalipsa]].** The term of the Harbormaster, [[being-hrundthrsk|Hrundselda Thraskumak]], ends at the spring sitting, where [[being-knilthtvrn|Knilthorv Tvarnidrok]] means to succeed her and [[being-kubasornrd|Kubasor Norodari]] means to stop him over the tonnage census, and the levy under the quarrel pays for the squadrons on which northern Élavendre's coast depends. In the autumn a galley of those squadrons came home from [[place-btmlsswtr|the Bottomless Water]] off the island's western cliffs with her oars sheared and three men gone from the benches, and the western passage to Eilwìth is closed to the navy until the spring.

Three quarrels run through more than one land.

**The Thordimalon's writ.** Élavendre's traditions contest it, Dúnavarre is governed by it, and Kalipsa holds it to the waterline.

**The northern edge.** The Nordmen hold Stormveld and raid the coasts of Élavendre, and Kalipsa pays them no tribute.

**The Tarvénian and Provénzian frontier.** The barons of the Western March go down the passes into the Talote every season the snow allows, in the [[lore-summerwar|Summer War]], by a road that Provénzia's walls at [[place-durvalis|Durvalis]] stand on.

:::secret

- **The Fen Door.** What killed the Warden at midwinter came through the cleft and is still on this side. By day it lies in the black water of Olvalonke, and on dark nights it hunts the forest edge toward the shore and keeps out of the beacons' light. Kéldira cannot hunt it and keep the watch at once, and while she sits by the cleft nothing else comes through. If the watch is left for a night, something else does.
- **Yarvalen.** The Sacred Forge is right: the cult of the Black Flame woke the field and is rousing it on purpose, drawing power from the country it kills.

:::

## Trade

Aureldia sits at the western terminus of two great trade systems. The overland routes from Midhalión and the eastern continents converge in Provénzia and Tarvénia, then feed north through Élavendre and west to Kalipsa and the ports of Eilwìth. The maritime routes of the western ocean—still only partially charted—radiate outward from those same ports.

The region exports wine, tapestries, illuminated manuscripts, Élavendri silverwork, Tarvenan steel and horses, Eilwìthan wool and curiosities, and the famed Provénzian glass. It imports spices, silks, and exotic goods from the east through Vilérian and Midhalión trade, and raw metals, amber, and furs from the Nordlands. Kalipsa's merchant houses and Valthari's free city both function as neutral meeting grounds where Aureldian traders and their Midhalión counterparts negotiate under guarantees of safe conduct—guarantees whose inviolability is one of the few things every Aureldian polity agrees upon.

## Relations with Neighboring Regions

To the **north**, the [[place-nrdlndsrgn|Nordlands]] press against Aureldia across a long, forested frontier. Contact is simultaneously commercial (Nordmen amber and furs for Aureldian wine and steel), religious (uneasy coexistence of the Twelve and the Asguardian gods), and martial (periodic Nordmen raids along the coast, especially into northern Eilwìth and Élavendre).

To the **southeast**, [[place-midhalnrgn|Midhalión]] is at once Aureldia's great trading partner and its great cultural rival. The two regions share the Aureldian faiths but diverge sharply on everything else—governance, aesthetics, law, and the nature of empire. [[place-provenzrgn|Provénzia Region]] and [[place-tarvenirgn|Tarvénia Region]] straddle the boundary between the two regions culturally and, in Provénzia's case, formally: Provénzia belongs to both Aureldia and Midhalión, the living seam between them.

To the **east**, beyond the [[place-drenavrspn|Drenavar Spine]], lie the interior regions of Ankaris. Contact is thinner and filtered through mountain passes, and the interior peoples view Aureldia as distant and slightly unreal—a land of cathedrals and bards on the far side of the mountains.

## History {#history}

Aureldia's history is several histories that touch at a handful of points: the Pelwar coming west over the mountains and the water, the legions coming west after them, and the Empire's going. [[lore-hstryaureldia|The History of Aureldia]] tells it as one account of all five lands. Dates are in [[lore-commoncal|the Vilérian Calendar]]. The ages in brief:

- **The Elder Ground (before ~1400 BF).** The Senali held the western woods, and the Khazari cut [[place-vorgald|Vorgald]] into [[place-ironfells|the Aiòrnfells]] and made farmers beneath it of the island's shore people and of humans they brought across after, the forebears of [[lore-vardain|the Vardain]] ([[lore-vorgaldcut|The Khazari Reach Eilwìth]]). The Convoy of Six sailed from Élavendre in 1919 BF and was never seen again ([[lore-thecrossing|The Crossing]]), and about 1585 BF the two elder races of Eilwìth raised one crown over the island ([[lore-jointcrown|The Joint Crown of Eilwìth]]). The stone circles, passage graves and trackstones of the mainland belong to peoples nobody now names.
- **The Coming Over (~1400–984 BF).** [[lore-pelwarmigr|The Pelwar Migration]] reached the west. A band led by the herdsman [Dhargan]{.name data-type="being/npc"} crossed [[place-nelgan|Nelgan]] into the Silver Wood about 1380 BF, learned to keep the wood at [[place-longstair|the Long Stair]], lost the Senali's regard in the Black Snow and won it back, and held the pass against raiders from the forest east of the mountains, after which the Senali gave the wood to the Áelendan to keep ([[lore-nelgancross|The Crossing of Nelgan]], [[lore-lowestpoolpct|the Pact at the Lowest Pool]], [[lore-blacksnow|the Black Snow]], [[lore-firesnelgan|the Fires on Nelgan]]). On Eilwìth the refugees of about 1200 BF brought on the [Great War]{.name data-type="lore/history"}, in which the Senali king died at [[place-threesisters|the Three Sisters]] in about 984 BF ([[lore-threesistrs|The Battle of the Three Sisters]]), and which the Khazari finished about 980 BF.
- **The Old Crowns (984 BF – ~60 AF).** The Khazari finished the island's war and kept only the north for the Vardain ([[lore-endgreatwar|The Ending of the Great War]]). The lowland houses of [[place-beravriver|the Berav]] crowned Élavendre's first king about 560 BF, and he swore the Tree-Line oath at [[place-eshalshldg|Ésalosa]] ([[lore-firstcrown|The First Crowning of Élavendre]]). The Vilérian Republic planted Aurelane among the Tanevar kings about 110 BF ([[lore-aurelianefound|The Founding of Aurelane]]), the Grukar crossed to Eilwìth about 20 BF ([[lore-grukarcomes|The Grukar Come to Eilwìth]]), and Aldorath's barons crowned one of their own at [[place-kingsholow|Kings-hollow]] about 40 AF ([[lore-kingshlwcrwn|The Crowning at Kings-hollow]]).
- **The Eagles in the West (~60–338 AF).** The legions took Tarvénia's lowlands and held [[place-leonrik|Lyenrik]] as a march ([[lore-lowlandstaken|The Lowlands Taken]]), lost a legion in the gorge below [[place-lezkora|Lezkora]] about 63 ([[lore-horngorgebtl|The Battle of the Horn Gorge]]), broke the Tanevar kings at [[place-tiravellake|Lake Tiravel]] about 72 and made Provénzia a province ([[lore-tiravlenbattle|Tiravlen]]), and brought Élavendre to a tribute treaty at [[place-valdun|Valdun]] about 91 ([[lore-elvtribute|The Tribute of Élavendre]]). The [[lore-ustaranschism|Ústaran Schism]] of about 140 split the Forge-Lord's faith, and its worst battle was fought east of [[place-caerceravel|Keravel]] about 168 ([[lore-bloodhillsbtl|The Battle of the Blood Hills]]). About 240 the [[affiliation-alndnwrdns|Áelendan Wardens]] closed a king's workings in [[place-sorvanda|Sórvanda]], and every noble house of Élavendre set the Bardic Colleges to prove its descent ([[lore-sorvandaclose|The Sórvanda Closing]]). The age ended with [[lore-arzanasedict|the Edicts of Arzanas]]; the Vilérian side of it is [[lore-westernwars|the Western Wars]].
- **The Tribute Peace (~338–432 AF).** The west paid and was left alone. [[affiliation-ordrsldwrd|The Order of the Sealed Word]] was founded at [[place-olvestria|Ólvestra]] about 341 ([[lore-sealedwordfnd|The Founding of the Sealed Word]]), the captains of Ondareth threw down their last king about 360 and built a Senate from travelers' tales ([[lore-ondarethfall|The Fall of the Last King of Ondareth]]), and the Arcane Order's advisors took Dúnavarre's crown office by office until it was set aside about 410 ([[lore-dunavarresynod|The Mages Take Dúnavarre]]). About 390 the houses of Kalipsa fought a civil war in the harbor and the old city over a Harbormaster who would not give up the office, and the houses that won gave the office a single term and built the Sea-Law Hall ([[lore-calypsacivilwar|The Civil War of Kalipsa]]).
- **The Falling-Away (432 – ~539 AF).** [[lore-threewinters|The Three Winters]] drew the legions north, and from 439 to 450 the Nordheim fleets struck Provénzia and Élavendre's north shore ([[lore-southrnfleets|The Southern Fleets]]). On the north shore Sarmelis burned more than once, King Thélmoren swore the crown would make no treaty with the Nordmen, and about 455 the fort at [[place-durmelen|Durmelen]] was raised with the Great Fire on its tower ([[lore-northshorefire|The Burning of the North Shore]]). Kalipsa built its navy and hung its harbor chain in the same years, and the fleets passed the island by. Tarvénia stopped paying and elected its first High King ([[lore-tarvfallsawy|Tarvénia Falls Away]]), a Tarvénian host broke the provincial levy at Malnebris about 476 and began the frontier war that the Western March calls the Summer War ([[lore-malnebris|Malnebris]], [[lore-summerwar|The Summer War]]), and the province of Provénzia fought nine years for a charter ([[lore-charterwar|The War of the Charter]]). About 539 the Empire recognized the charter and freed the crowns from its _therkoi_ (governors) and its tax ([[lore-crownssettle|The Settlement of the Crowns]]).
- **The Charter Century (~539 AF to now).** Provénzia fought over a succession from 573 to 575 ([[lore-warprinces|The War of the Princes]]). The Nordmen took [[place-stormveld|Stormveld]] in 580 ([[lore-stormveldtkn|The Taking of Stormveld]]), and the Áelendan let the [Doran Hilvan]{.name data-type="affiliation"} climb into the Kervaron about 600 ([[lore-twelfthloss|The Loss of the Twelfth]]). Vélarik III took the crown in 608 and resumed the Gefavel princes' grants and the great seal ([[lore-velarikreign|The Reign of Vélarik III]]), and [[affiliation-dunavarsynod|Dúnavarre's Synod]] has made war on the [[affiliation-saelvri|Seilvri]] of western Dúnavarre since about 614 ([[lore-saelvricrusade|The Seilvri Crusade]]). When Vélarik died in 629 without a son his nephew Kralen succeeded without a quarrel, and about 629 the lords of Tarvénia, deadlocked, elected the old Astúrathi lord Ularrek High King ([[lore-ularrekelect|The Election of Ularrek]]).

Aureldia's [[lore-bloodfield|blood-fields]] lie mostly in Provénzia, which has more than anywhere else ([[lore-bloodfields|The Blood-fields of Provénzia]]); outside it there are two, [[place-horngorge|the Horn Gorge]] in Asturath and [[place-hushwood|the Hùshwùd]] on Eilwìth.

## Reckoning

Aureldia uses the **Vilérian Calendar**—the AF/BF system established by the [[affiliation-vylarinmpr|Vilérian Empire]] after its founding, now universally adopted across the region. See [[affiliation-vylarinmpr#the-vylarian-calendar|the Vilérian Empire's calendar]] for the full reckoning.

## Hooks {#hooks}

- **A door that is kept.** [[being-lizelavolk|Lizela Volkemis]], the harbor teller of Durvolka, will not say three drowned men in at the passage grave on the Lantern Stair until its door is kept again, and the nearest grave with a spider is two days' walk up the coast.
- **The watch at the cleft.** [[being-keldiradhar|Kéldira]] keeps the Fen Door alone until the thaw, sleeping by day in the turf hut, and an Order scholar has hired guards on the Lísere coast to camp at the mound and watch what comes through.
- **The charge nobody takes up.** [[being-trztrvls|Taroze Torvilis]] preaches every morning at Bataren that the Black Flame is rousing Yarvalen, and wants a witness who will make someone with authority listen.
- **A horse's price.** The fair-court at Stoniford pays a horse's price for the head of [[being-greytusk|Whitejaw]], the old Hushk who leads the Kingsdelf nest's raids onto the runs.
- **The western passage.** [[being-hrundthrsk|Hrundselda Thraskumak]] wants the western passage open before the spring escort to Eilwìth sails, and needs to know first what lies under the Bottomless Water.
- **The next election.** [[being-zenotholtr|Zenoth Oltris]] means to stand when the old High King dies, and wants to learn what each lowland lord's voice will cost him before the lords are called to the stone.

## See Also {#see-also}

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: The Twelve; the region's defining faith

[[place-eilwith|Eilwìth]]
: The Misty Isle

[[place-elavendre|Élavendre]]
: Pelwar coastal kingdom and cultural heartland

[[affiliation-calypsa|Kalipsa]]
: Merchant city-state

[[place-tarvenirgn|Tarvénia Region]]
: The peninsular kingdoms

[[place-provenzrgn|Provénzia Region]]
: The cultured southern coast (also part of [[place-midhalnrgn|Midhalión]])

[[affiliation-sacredforge|The Sacred Forge]], [[affiliation-blackflame|the Black Flame]]
: The rival Ústaran faiths

[[affiliation-ordoarcanis|Thordimalon]]
: Cross-border arcane institution

[[place-nrdlndsrgn|Nordlands Region]]
: Northern neighbor

[[place-midhalnrgn|Midhalión]]
: Southeastern neighbor and trading partner

[[place-ankrscntnnt|Ankaris Continent]]
: Parent continent

[[place-aureldiawild|Roads and Wild Country of Aureldia]]
: travel times, closing seasons and encounter tables for the deep wood, the Spine, the Eilwìth highlands and the Toravar passes
