---
shortcode: alndntrblnds
name: {full: Áelendan Tribal Lands, en: [Tribal Lands, The Interior], demonym: Aelendan}
type: place
subType: region
description: Mountainous interior of Élavendre, sovereign to the Áelendan tribal confederation—Pelwar forest-dwellers who keep the Old Way.
tags: [region]
data:
  lore: [humanflk]
  parents: [sorvanda]
  routes:
    - {to: leravrncstl, bearing: S, mode: land, days: 5, terrain: [mountains, track]}
    - {to: ronalza, bearing: S, mode: land, days: 3, terrain: [mountains, track]}
  population: {actual: 150000}
  packFolder: elavendre
  government: aelndntrbs

# terran_analog: "Switzerland and the high-Alpine country of eastern France—the highland interior of Élavendre, including the Áelendan-sacred ranges that face Viléria across the Kervaron Spine."
---

The **Áelendan Tribal Lands** are the mountainous interior of [[place-elavendre|Élavendre]]—a vast, lightly populated expanse of peaks, valleys, ancient forests, and sacred sites that the [[lore-aelendnppl|Áelendan]] have inhabited continuously since the earliest Pelwar settlement of the region. The Lands are not a polity in the lowland sense: there is no capital, no central administration, no marked border enforced by officials. What there is, instead, is an understood territory—recognized by the Crown, by the tribes themselves, and by anyone with sense—whose extent is defined by the geography of the interior and by the sacred sites of the [Kindred Pact]{.name data-type="lore/law"}.

About 150,000 people live in the Lands, nearly all of them Áelendan, about three in every four of the people of the Pact. The rest live across the mountains and in the uplands of northern Tarvénia.

To cross into the Tribal Lands is to pass out of the jurisdiction of royal magistrates and into a landscape governed by tribal custom, the word of local councils of elders, and the watchful attention of the [[affiliation-alndnwrdns|Wardens]].

## Geography

The Lands occupy the broad mountainous interior that rises behind the coastal plains and lowland river valleys where the settled [[lore-elavendrnppl|Élavendri]] make their cities. The heart of the territory is [[place-drenavrspn|the Drenavar Spine]], a sacred range whose peaks and high valleys hold the most ancient sites of the Kindred Pact. Around the mountains lie the ancient forests—oldest among them **[[place-silvrfrsts|the Silver Forests]]**, a fae-touched woodland of unusual depth and darkness that the Áelendan and the [[lore-flksenali|Senali]] share as neighbors.

The landscape is characterized by:

Forested valleys
: narrow, stream-threaded, and densely wooded, connecting the high country to the lower slopes

High pastures
: summer grazing for the small herds of sheep and goats that the tribal communities maintain

Mountain sanctuaries
: natural features (peaks, passes, springs, caves) recognized as sacred sites of the Kindred Pact, each with its own protocols; the eastern pass, [[place-nelgan|Nelgan]], is the way the people first came in

Grove shrines
: smaller sacred sites scattered through the forested belts, often tended by a single Tradition Keeper or Warden

Ancient trackways
: unmarked paths through the mountains and forests, known to the Áelendan and to the Wardens, and largely impassable to outsiders who have not been shown the way

### The Kervaron Frontier

The eastern edge of the Áelendan sacred country runs along the [[place-kervaron|Kervaron Spine]]—the great mountain arc that separates Élavendre and the northern marches of [[place-tarvenirgn|Tarvénia]] from the [[affiliation-vylarinmpr|Vilérian Empire]]. The Kervaron is, by Áelendan reckoning, an inseparable extension of the same sacred high country that includes the Drenavar Spine and the other interior ranges: in their tradition, the same gods—[[affiliation-firstgods|The First Gods]]—dwell on its peaks, the same glacier-springs feed the world's first waters, the same Kindred Pact binds its protocols. The Vilérian chancery, by its own reckoning, considers the Kervaron Vilérian territory and has done so since the early Republic. The two reckonings have never been reconciled. Vilérian punitive expeditions across the Kervaron passes have been repulsed every time they have been attempted; Áelendan war-bands have crossed east into Vilérian frontier districts more than once in retaliation, and have always returned home. The result is a stable but unresolved standoff in which the Áelendan effectively control the range, [[affiliation-seldan|Seldan]] (the Vilérian Senate) continues to claim it, and Vilérian merchants who need to cross with goods pay informal "passage-gifts" to the local clans and are granted safe conduct in return.

## The Tarvenan Diaspora {#the-tarvenan-diaspora}

Although the Tribal Lands proper sit within Élavendre, Áelendan communities exist well beyond Élavendri borders—most substantially across the [[place-toravarrange|Toravar Range]] and through the forested uplands of northern Tarvénia. These are not lost-tribes-of-the-Áelendan or schismatic offshoots; they are the same people, holding the same Kindred Pact, recognizing the same Wardens, observing the same religious calendar. They live where they live because the high mountain country and the deep forests of northern Tarvénia are the same kind of land the Áelendan have always preferred—defensible, sparsely populated, and rich in the kind of sacred geography the Kindred Pact requires.

The Toravar Range itself, which forms the natural northern and western borders of Tarvénia and the eastern border of Élavendre, is densely Áelendan in its higher reaches. So are the great forested uplands that flank it on both sides. Smaller enclaves are scattered further south into the Tarvenan highland interior, generally clustered around sacred springs, ancient groves, or the stone-circle sanctuaries that mark the older Pelwar settlements. Total Áelendan population outside Élavendre is perhaps a quarter of the total—substantial, geographically dispersed, and politically significant when the Kindred Pact calls.

Relations with the Tarvenan kingdoms are mostly cordial. The Áelendan occupy the kind of territory the Tarvenan crown and the lowland feudal nobility have no use for: too cold, too steep, too forested, and (in Tarvenan reckoning) too haunted to settle. The Áelendan, in turn, leave the lowland farmland and the cities entirely alone. The arrangement has held for many generations.

When friction does occur, it is almost always over the same handful of issues: a Tarvenan noble whose herds wander up into Áelendan-held high pasture; a Tarvenan logging concession that pushes its cuts too far up a sacred slope; a Tarvenan road-survey that crosses a grove the local clans consider their own; an itinerant Aureldian priest who attempts to convert an Áelendan community and is forcibly escorted out of the territory. Such incidents are usually handled by the local Wardens with the local Tarvenan baron, often without ever reaching the crown's notice. When they escalate—perhaps once a generation, when a particularly brittle baron meets a particularly stubborn clan—the result is a brief, ugly mountain-war that the crown of [[affiliation-kingdmtrvn|Tarvénia]] prefers to settle quickly and quietly through Élavendri diplomatic intermediaries. No Tarvenan king has ever attempted to extend formal authority over the Áelendan enclaves. None is expected to.

## Polities

```sql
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
      AND (l.shortcode = 'alndntrblnds' OR list_contains(l.data.parents, 'thalorna-note-place-alndntrblnds'))
      AND NOT list_contains(coalesce(l.tags, []), 'gm')
  )
      AND NOT list_contains(coalesce(p.tags, []), 'gm')
ORDER BY p.name.full COLLATE NOCASE
```

## Borders

The Lands have no surveyed border, but in practice their edge is the point at which the lowland cultivation, roads, and settled villages give way to unbroken forest and rising terrain. Crown magistrates do not attempt to impose their authority beyond that line. Where royal roads end, the Wardens' jurisdiction begins; where Élavendri villages give way to Áelendan hamlets and seasonal camps, the law of the tribes takes over.

A handful of chartered lowland settlements sit at the edge of the Lands, among them [[place-gandelis|Gandelis]] and [[place-kalvanel|Kalvanel]], serving as points of contact and trade. Beyond them, no outside institution—neither the Crown's, nor the [[affiliation-ordoarcanis|Thordimalon]]'s, nor any merchant house's—holds standing.

## Notable Places

[[place-drenavrspn|The Drenavar Spine]]
: The sacred mountain range at the heart of the Lands; the most densely Pact-bound territory and the largest concentration of Wardens

[[place-eshalshldg|Ésalosa Lodge]]
: The principal Áelendan settlement, a ceremonial and political gathering place in a sheltered valley of the Drenavar Spine

[[place-silvrfrsts|The Silver Forests]]
: An ancient fae-touched woodland under heavy Warden watch, shared in neighborly arrangement with the [[lore-flksenali|Senali]]

[[place-ethalosse|Ethalosse]]
: The threshold enclave at the eastern margin, through which the Senali deal with the world by way of Áelendan carriers

[[place-owlhollow|The Owl Hollow]]
: The seat of the owl-spirit Óssenda, where Death-Speakers ask whether the recently dead have gone

[[place-nelgan|The Snow-Gate]]
: The eastern pass the people came over in snow, kept by a Wardens' watch-post

[[place-ronalza|Ronalza]]
: The Provénzian ridge pass, whose trail comes over the southern mountains from Leravren into the Lands

Mountain sanctuaries and grove shrines
: Scattered across the interior; each has its own standing in the Kindred Pact and its own customary protocols

[[lore-aralwen|The Araelwen]]
: The sacred thin places, among them [[place-hldhr|the Held Hour]], [[place-sngngtrn|the Singing Tarn]], [[place-wndrngrdg|the Wandering Ridge]] and [[place-wkngstnd|the Waking Stand]]

## The Araelwen and the Order {#present}

The Tribal Lands hold most of the known [[lore-aralwen|Araelwen]], and they are the part of the sacred country that no leave opens: a guest of a tribe may walk a sacred road under escort and see the outer margin of a sacred wood, and never set foot in a thin place. The [[affiliation-ordoarcanis|Thordimalon]] wants exactly those places, and its scholars come up the valleys past the crown's guides with guards they have hired in the lowlands. The communities at the edge of the Lands see them first, and the Wardens warn them once.

## Access and Travel

Outsiders do enter the Tribal Lands—traders at edge settlements, pilgrims seeking permission to visit a sanctuary, scholars who have earned invitation, occasional parties under the protection of a tribal host. What they do not do is enter unaccompanied. Crossing alone into the interior is understood as an intrusion; crossing into sacred territory is understood as a violation. The Wardens enforce the latter without appeal.

Those who have reason to travel the Lands are expected to take a tribal guide, to respect the customs of the communities they pass, and to stay clear of sacred ground unless specifically cleared to enter it.

## See Also {#see-also}

[[lore-aelendnppl|Áelendan]]
: The people who inhabit these lands

[[affiliation-alndnwrdns|Áelendan Wardens]]
: The order charged with protecting sacred territory

[[place-elavendre|Élavendre]]
: The kingdom within which the Lands lie

[[place-drenavrspn|Drenavar Spine]]
: The sacred range at the heart of the Lands

[[place-eshalshldg|Ésalosa Lodge]]
: Principal Áelendan settlement

[[skill-aelendlng|Áelendi Language]]
: The language spoken throughout the Lands

[[affiliation-theoldway|The Old Way]]
: The religious tradition of the Áelendan (pantheon: [[affiliation-firstgods|The First Gods]])

[[lore-flksenali|Senali]]
: Neighboring elder race of the Silver Forests
