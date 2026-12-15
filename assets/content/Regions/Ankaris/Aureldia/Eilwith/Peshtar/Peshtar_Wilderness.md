---
shortcode: pshtrwldrns
name: {full: Peshtar Wilderness, en: [Peshtar Highlands], demonym: Peshtaran}
type: place
subType: region
description: Ungoverned highland forests of the Peshtar tribes—animist, shamanic, and fiercely independent within the Misty Isle of Eilwìth.
tags: [region]
data:
  lore: [humanflk]
  parents: [eilwith]
  borders:
    - {to: stormveld, bearing: E}
    - {to: ondareth, bearing: S}
    - {to: cntrlhghlnds, bearing: S}
  population: {actual: 63000}
  packFolder: eilwith

# terran_analog: "Ireland—the north-west of the compact Eilwìthan island, a country of bog, peat moor, ancient mixed forest, glens, and the highland-and-lake interior."
---

The Peshtar Wilderness is the ungoverned highland quarter of [[place-eilwith|Eilwìth]]—rugged mountains, old-growth forests, boggy upland moors, and mist-choked valleys that have resisted every attempt at conquest, incorporation, or civilization for as long as Eilwìth has kept written records. Nominally part of the Misty Isle, it lies entirely beyond the writ of any crowned king, and the Peshtar tribes who inhabit it regard all outside authority as trespass. The region is a running scandal to the lowland kingdoms, an opportunity for mercenary recruiters, and a spiritual mystery to the older Aureldian clergy who suspect that some of what the Peshtar worship may be older than any pantheon on record.

## Geography

The Peshtar Wilderness occupies the northwestern quarter of Eilwìth, the largest island of the [[place-aureldirgn|Aureldian]] sphere. Its physical character is defined by highland terrain—granite ridges, glacial valleys, cold fast rivers, and peat-soaked upland moor—with dense forests of oak, pine, and ancient hazel covering everything below the treeline. Fog is a near-constant presence: the lowlanders call the region "the cloud-country," and travelers report that one can climb for a full day without seeing the sun through the mist.

The coastline is cliff-bound, broken by a handful of rocky inlets that the tribes use for fishing and occasional coastal raids but that support no real harbors. The one or two natural anchorages that might have made good ports have never been developed—the Peshtar have no interest in concentrated settlement of any kind, and any outsider who has tried to build a port has had his workers harassed, his materials burned, and his stockade overrun within a season.

The interior is crossed by a network of ancient trails and old stone trackways whose origins are older than the Peshtar themselves—the remnants of a previous inhabiting people whose language and identity are entirely lost but whose dolmens, stone circles, and trackstones still mark the land. The Peshtar regard these monuments as sacred but deny any ancestral connection to the people who built them.

## Polities

```sql {allow-empty=true}
SELECT p.address.slug AS _ref,
       p.name.full    AS "Polity",
       p.description  AS "Overview"
FROM notes p
WHERE p.type = 'affiliation'
  AND p.subType = 'polity'
  AND EXISTS (
    SELECT 1
    FROM notes l
    WHERE l.type = 'place'
      AND l.data.government IN (p.address.canonical, p.documentation)
      AND (l.shortcode = 'pshtrwldrns' OR list_contains(l.data.parents, 'thalorna-note-place-pshtrwldrns'))
      AND NOT list_contains(coalesce(l.tags, []), 'gm')
  )
      AND NOT list_contains(coalesce(p.tags, []), 'gm')
ORDER BY p.name.full COLLATE NOCASE
```

## Peoples and Culture

The Peshtar are a fierce and fractious highland people, descended from the [[lore-pelwarpepl|Pelwar refugees]] who reached Eilwìth around 1200 BF, as is nearly every human on the island. What sets them apart is not an older origin but their way of life: their clans took no crown and no lowland holding, and kept the wilderness as it was when the refugees first came to it, while the southern kingdoms and the Nordmen of the north took their land later. They are not a single tribe but a constellation of related clans—the accounts vary widely on how many clans there are and which have lineal relationships with which—who share a language family, a ritual complex, and a common contempt for the lowlands. The clans keep three tribes, [[affiliation-kelgar|the Kelgar]], [[affiliation-bradhar|the Bradhar]] and [[affiliation-lonagar|the Lonagar]] ([[lore-peshtarclans|the Peshtar Clans]]).

Peshtar society is organized around the clan, which is in turn organized around the war-chief and the shaman. The war-chief is the martial leader—typically the foremost warrior of his lineage, chosen by the acclamation of the clan's warriors and holding his position only as long as he remains the foremost warrior. The shaman is the spiritual and legal authority—trained from childhood in the clan's mysteries and the landscape's lore, invested with authority over questions of ritual and inheritance and dispute. The two offices balance one another; neither alone can rule, and clans whose war-chief and shaman openly quarrel tend to fission.

Life is harsh by lowland standards and spare by design. The Peshtar are semi-nomadic, moving with the seasons between highland summer pastures and sheltered forest valleys in winter. They have no cities, no permanent settlements larger than a clan-village of perhaps a hundred souls, no written language, and no coinage. What they have is an intimate, generations-deep knowledge of their terrain, a martial tradition that prizes endurance as highly as ferocity, and a spiritual orientation toward the land that the settled kingdoms find alien.

Peshtar diet is simple: cattle, sheep, goats, and pigs herded through the highland seasons, supplemented by hunting, fishing, wild grain, and the foraged resources of the forest. Their craft traditions are deep but narrow—textile work, blade work, bronze casting, and carved wooden figures of extraordinary artistry, produced in small quantities and traded rarely.

## Religion

The Peshtar combine worship of the gods of the [[affiliation-arldnpnthn|Aureldian Pantheon]] with older animistic traditions that may predate any organized pantheon in [[place-worldthlrn|the World of Thalorna]]. Their shamans maintain the ritual practice; their holy places are natural features—ancient trees, springs, stone circles, the high shoulders of specific mountains—rather than temples or churches.

The relationship between the Peshtar version of the Aureldian gods and the version recognized in mainstream Aureldian theology is ambiguous. The names are recognizable: Peshtar shamans invoke something they call [Kalmara]{.name data-type="lore/deity"}, something they call [Veirael]{.name data-type="lore/deity"}, something they call [Vharoth]{.name data-type="lore/deity"}. But the stories they tell, the faces they assign to these gods, and the rituals they use to approach them bear only a distant resemblance to the Aureldian liturgical tradition. A handful of Aureldian theologians have proposed that the Peshtar practice is not a corruption of the true Aureldian traditions but an older stratum of them, preserving what the continent has forgotten. This proposition is not popular in ecclesiastical circles; the theologians who have made it most vigorously have generally ended their careers in obscurity.

Beneath and around the Aureldian names, the Peshtar also maintain a set of explicitly animistic practices—the recognition of landscape-spirits, ancestor-spirits, and the named spirits of specific rivers, specific groves, specific stones. These traditions have no counterpart in mainstream Aureldian practice and are, almost certainly, the older stratum of the Peshtar faith.

## Politics and Power

The Peshtar Wilderness has no government in any sense the lowlands would recognize. There is no king, no council of chiefs, no federation, no common law. Each clan governs itself, and a tribe is only the clans that gather at one stone circle and follow one War-Leader when a war is on them; inter-clan relations are a matter of ad-hoc negotiation, seasonal gathering, occasional mediation by shamans, and frequent small-scale warfare. Gatherings of shamans at the ancient stone circles—held at the major seasonal turns—are the closest thing the Peshtar have to a supra-clan institution. At these gatherings disputes can be adjudicated, alliances formalized, and occasional broader decisions made; but the gatherings' authority is moral rather than compulsory, and a clan that rejects a shaman's ruling simply rejects it.

No outsider has ever successfully ruled the Peshtar. Punitive expeditions from the lowland kingdoms have a long and inglorious history: the Peshtar do not offer pitched battle, do not defend fixed positions, and do not have anything the invader can seize to compel their submission. An army that enters the wilderness is harassed continuously, picked apart piece by piece, and eventually starved out or destroyed in terrain where supply and maneuver favor the defenders absolutely.

## Trade

Trade with the Peshtar is small in volume but surprisingly persistent. Lowland merchants accepted by particular clans can exchange salt, metal goods, fine textiles, and written charters for highland cattle, hides, honey, herbal medicines, and the occasional piece of Peshtar metalwork that fetches extraordinary prices in the lowland art markets. This trade operates under carefully negotiated terms that are often hereditary on both sides; the merchant families who hold standing agreements with specific clans guard these relationships as irreplaceable assets.

Peshtar warriors occasionally take service as mercenaries in the lowland kingdoms, prized for their ferocity and endurance even as their manners are deplored. A Peshtar warrior in lowland service is typically under a year's oath, will not fight against another Peshtar, and will return to the wilderness when the oath expires. The tradition is old and reliable; it is also how most of the lowlands' accurate information about the Peshtar eventually trickles out.

## Relations with Neighboring Regions

To the **south** lies the [[affiliation-repblcndrth|Republic of Ondareth]], which has borne the brunt of Peshtar raiding for centuries and whose border is a long line of fortified farmsteads, watch-burgs, and burned-over no-man's-land. Relations are formally hostile, practically managed, and the Bradhar of the Haiwùd are at war with its legion now.

To the **east** lies the [[affiliation-jrldmstrmvld|Jarldom of Stormveld]]. The Peshtar and the Nordmen of Eilwìth share a martial temperament and a highland respect, and their dealings are more comprehensible to both than Peshtar dealings with the continental Aureldian polities. They are not more peaceful: the Kelgar and the Lonagar are both at war with the Jarldom now.

To the **north and west** lies the sea. The Peshtar have no maritime ambition, and the cliff coasts discourage any outside power from attempting a landing in strength.

## Extent and Peoples

The **Peshtar Wilderness** is not a polity and does not consider itself one. It covers the **entire
north-west of Eilwìth and much of the northern coast**, and about **63,000** Peshtar live in it. With the
[[affiliation-durrask|Durrask]] of [[place-thornwold|the Thornwold]] and the [[affiliation-saelvri|Seilvri]] of western Dúnavarre, the island's tribal peoples number roughly **74,000**,
about a tenth of everyone on the island.

They are not one people. The wilderness supports many **tribal cultures**, differing in speech, custom
and disposition, sharing chiefly the fact that no realm's writ reaches them. Along the northern coasts
and the north-west the tribes are principally herders, fishers and hunters, and their dealings with the
settled realms are intermittent, wary and mostly commercial.

Beyond Peshtar proper live two more tribal peoples, both descended from Peshtar clans who went south. The Durrask keep walled
steads on the ridges of the Thornwold, south of the lake, and live in its oak folds, and are
markedly **more warlike** than the northern tribes—they raid, they are raided, and they have long
memories about which is owed—and the settled realms treat the Thornwold's margins as frontier rather
than as border. The Seilvri keep the old forest of [[place-teilvari|Teilvari]]
in western Dúnavarre, a peaceful people at war only because the Order of the Just Blade makes war on
them.

## The War Nobody Records

For **more than five hundred years** the peoples of the wilderness have been fighting
[[lore-grukaraelwyth|Grukar]].

The Grukar reached Eilwìth some seven centuries ago and established themselves in exactly the country
the tribes live in—the deep forest, the wooded folds, the moor. There is no lowland chronicle of the
fighting because no lowland realm has ever been in it, and the tribes have neither the means nor the
inclination to send anybody an account.

It is not a war in any sense that admits of campaigns, victories or an end. It is a **condition**, and
it has shaped these peoples completely: the Durrask of the Thornwold are markedly more warlike than
the northern herders because twenty generations of them have lived beside something that breeds
faster than it can be killed. Frontier settlements of
[[place-aldorathrgn|Aldorath]] find them impossible to deal with and put it down to savagery.

The lowland realms use the word _barbarian_ for all of them indiscriminately.

## The Three Tribes {#realms}

[[affiliation-kelgar|The Kelgar]]
: about twenty-two thousand mounted raiders and cattle people in [[place-stormwood|the Stormwùd]], the eastern forest against Stormveld's plain.

[[affiliation-bradhar|The Bradhar]]
: about twenty-four thousand horse-breeders and hunters in [[place-highwood|the Haiwùd]], the pine highlands above Ondareth's frontier.

[[affiliation-lonagar|The Lonagar]]
: about seventeen thousand forest people of the wooded folds of [[place-nordmoor|the Nordmuur]], herders and fishers of the cliff coast of the north and north-west.

## Places {#places}

[[place-blackkilnpriory|Blackkiln Priory]]
: the burned priory of a Black Flame cell in the Haiwùd's south-eastern pines, which the clans leave burning.

## Current Situation {#present}

All three tribes have a War-Leader, which the oldest shamans cannot remember happening before.

- **The Kelgar and Stormveld.** Two jarls raided the Kelgar's eastern glens under a pact in 638, and in 639 the Kelgar burned four of the High Jarl's steadings in the Nordfells. Their War-Leader, [[being-bronnakh|Bronnakh]], means to strike Vuldstead next.
- **The Bradhar and Ondareth.** The Bradhar burned two of the legion's watch-burgs north of [[place-kaermouth|Kaermauth]] in the autumn of 639, and the legion means to carry the war into the Haiwùd in the spring. Their War-Leader, [[being-taskain|Taskain]], needs the river clans that trade at Kaermauth, and they have not followed her.
- **The Lonagar and the northern water.** Stormveld's inlet pact has closed the coasters' water to the Lonagar's inlets and burned the boats of one of their clans. Their War-Leader, [[being-sennog|Sennog]], is short of ships and of salt.
- **The Grukar.** The war nobody records goes on in every country of the three tribes. The nest at Mossglen takes the Bradhar hill clans' sheep while their fighters face the legion; Painhollow and Heizòlbreik fight each other and both tribes over the high pastures; Gùllston takes the Lonagar fowlers off the cliffs; and a young nest at [[place-kineglen|Kain-glen]] holds the Kelgar glen the jarls emptied ([[lore-grukaraelwyth|the Grukar of Eilwìth]]).
- **The high pastures.** Kelgar clans driven west from the plain's edge graze the high pastures the Bradhar call theirs, and the two tribes have killed each other's herdsmen over them.

## See Also {#see-also}

[[place-eilwith|Eilwìth]]
: the parent island

[[affiliation-repblcndrth|Republic of Ondareth]]
: southern lowland neighbor

[[affiliation-jrldmstrmvld|Jarldom of Stormveld]]
: eastern Nordmen neighbor

[[lore-peshtarclans|The Peshtar Clans]]
: the three tribes, their gods and their names

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: partial overlay of the older Peshtar faith

[[skill-varokhlng|Varokhi]]
: related naming tradition

[[place-aureldirgn|Aureldia Region]]
: the broader cultural region

[[place-ankrscntnnt|Ankaris Continent]]
: parent continent

[[scenario-blackfireblkkln|Cinders in the Dead Pines]]{.show}
: a scenario: a black fire in a ruined priory and the dead who kneel at its door

[[scenario-yearsinoaks|Ten Winters in the Bark]]{.show}
: a scenario: a witch whose cures are paid for in years, and the oaks around her hollow
