---
shortcode: xelem
name: {full: Shelem, demonym: Shelemalil}
type: affiliation
subType: polity
description: River-bound jungle realm of mesa-shadowed city-states and priest-navigators—the Land of Birds, source of Kì'ìch'chik's rarest luxuries.
tags: [polity]
data:
  culture: kiichchikclt
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: council
    summary: >-
      Shelem's river towns are of two kinds. A few are ruled by a Ts'enmah, as the lowland cities are. Most are governed by a council of the heads of their merchant families and their priests, which chooses a speaker each year when the town renews its trade agreements and its gifts with the north, and the town's allegiance to Ish'ilankul and K'ankul is renegotiated in that exchange. A merchant family holds its seat on the council by its canoes and its trade. Beyond the river towns, the peoples who keep their own leaders trade with the council towns and owe them nothing.
    ranks:
      - level: 0
        title: Nalshubal
        description: >-
          Lineless: one whose lineage has cast him out or died away, with no ancestors to name, no house floor to be buried under and no lord to answer for him.
      - level: 1
        title: Ts'ik'ibal
        description: >-
          A slave: a captive spared the altar, or a thief who could not repay, owned by a lord's house and passed on with its goods.
      - level: 2
        title: Nal'ikbal
        description: >-
          A freeman: a farmer of his lineage's maize plots, owing tribute in maize, cloth and cacao to the lord of his town and labor on the temple platforms.
      - level: 3
        title: P'ik'ulbal
        description: >-
          A craftsman: a potter, weaver, feather-worker or stone-cutter attached to a lord's house or a temple.
      - level: 4
        title: Ts'omilbal
        description: >-
          A warrior-noble: a younger son of a lord-house in a lord's service, who fights in the captive-hunts and whose dress records his captives.
      - level: 5
        title: P'ilambal
        description: >-
          A scribe: of a noble house, often a younger kinsman of the Ts'enmah, who paints the books, carves the stones and keeps the genealogies on which every claim rests.
      - level: 6
        title: K'anulmah
        description: >-
          A noble lord: head of a lord-house, with land, dependents and a voice at court.
      - level: 7
        title: Ts'enmah
        description: >-
          Sun Lord: holy king of the city by descent, who bleeds for it at the calendar's turns and embodies it in war.
    offices:
      Ts'enmah:
        description: >-
          Sun Lord: holy king of the city, succeeded by his son or his brother and enthroned by the priests, whose blood offered at the calendar's turns sustains the city. Held by a Ts'enmah.
        heldBy: 7
      Ts'enilbal:
        description: >-
          Heir to the sun: the son or brother a Ts'enmah names in a public rite while the heir is still a child, and who stands beside him at every rite after it. Held by a Ts'omilbal or a K'anulmah of the royal line.
        heldBy: 4
      Ish'kanmah:
        description: >-
          Royal lady: a woman of the royal line, married into another city to bind it, regent for a son too young to rule, and ruler in her own right where the line requires it. Held by a K'anulmah of the royal line.
        heldBy: 6
      Kulmah:
        description: >-
          Subordinate lord: holds a lesser seat for the Ts'enmah, takes its tribute and sends its warriors when he is called. Held by a K'anulmah.
        heldBy: 6
      Ha'nalmah:
        description: >-
          Town governor: holds a town under a Kulmah by inheritance in his house, collects its tribute and hears its disputes. Held by a K'anulmah.
        heldBy: 6
      Shok'almah:
        description: >-
          War-leader: named for one campaign, who keeps apart from his household for its length and is set aside when it ends. Held by a Ts'omilbal or a K'anulmah.
        heldBy: 4
      Kulumbal:
        description: >-
          Keeper of the stones: a P'ilambal of the royal house who chooses what each new stone records of the Ts'enmah's reign, and raises one at every turn of the count. Held by a P'ilambal.
        heldBy: 5
      Ts'omeshmah:
        description: >-
          Speaker of the council: chosen each year by a river town's council of merchant-family heads and priests when the trade agreements are renewed, who speaks for the town to the north and holds the seat for that year only. Held by a P'ik'ulbal or a K'anulmah.
        heldBy: 3
      P'ik'ulmah:
        description: >-
          Master merchant: head of a merchant family, who sits on his town's council, keeps the family's canoes and its trade in feathers, hides and cacao, and gives the gifts by which the town's allegiance is renewed. Held by a P'ik'ulbal or a K'anulmah.
        heldBy: 3
  seat: xelem2
  population: {actual: null}
  territorial_population: {actual: 93000}
  settlements:
    - settlement: "Ish'ik Tsul"
      polity: affiliation-xelem
      location: place-xelemrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 700}
      market: local
      notes: "Lagoon of Reeds. A coastal settlement on a lagoon, where the river canoes meet the sea trade."
    - settlement: "Ch'imik Ts'uma"
      polity: affiliation-xelem
      location: place-xelemrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 500}
      market: local
      notes: "Hill of Mist. A village on the higher ground above the Misty River, which takes its fish, its water and its news from the current."
    - settlement: "Ts'alu Shaq'ik"
      polity: affiliation-xelem
      location: place-xelemrgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 400}
      market: local
      notes: "Stream of Water Blossoms. A farming village whose fields are laid out to take the river's seasonal flood."
  economy: []
  lore: [kiichchikclt]
  parents: []
  relations: {itsanpnthn: aligned}
  packFolder: xelem
sohl: {system: {commonSkills: []}}

# terran_analog: Venezuela, Guyana, Suriname, the Guianas, northern Brazil
# terran_analog: the governance takes the shape of the lowland Maya towns ruled by a council of lineage heads in a council house, beside the dynastic courts of the Classic cities; no title is a Maya word
---

## Overview {#overview}

Shelem holds the land of the [[place-xelemrgn|Shelem Region]]. Shelem is less urbanized than the central heartland, less densely settled, less strictly governed by the hierarchies of the [[affiliation-itsanpnthn|Itsani priesthood]]. Yet it is indispensable to the greater Kì'ìch'chik world, for Shelem is the source of luxuries without which no Ts'enmah can claim true power.

Shelem's relationship to the greater Kì'ìch'chik world is one of deliberate partial integration. The major river settlements maintain the forms of Itsani orthodoxy and send tribute to [[affiliation-ixilankul|Ish'ilankul]] and [[affiliation-kankul|K'ankul]], but they do so with the understanding that Shelem's real power lies in its command of the jungle and the river systems. The priesthood in Shelem has developed its own distinct practices, blending the official Itsani cosmology with the veneration of local spirits—the river dolphins that guide canoes through treacherous waters, the anacondas that are believed to bridge the world of humans and the underworld, the forest itself as a living presence worthy of sacrifice and offering.

## City-States and Realms

Shelem's political landscape is quite distinct from that of the central heartland. Rather than great pyramid-cities dominating broad hinterlands, Shelem is organized into smaller river settlements and trading posts. Rather than being ruled by a single Ts'enmah, many of these settlements are governed by councils of merchant families and priests, with authority distributed more broadly than in the central city-states.

The indigenous populations of Shelem—peoples who have inhabited the region since before the rise of the Itsani faith—have been only partially incorporated into the Kì'ìch'chik world. Some have adopted Itsani practices and been granted positions of authority within the tributary system; others maintain semi-autonomy, engaging in trade with Kì'ìch'chik merchants while preserving their own spiritual practices and leadership structures. This diversity of governance is a source of both instability and resilience. Shelem cannot be easily conquered by any single northern power, but it also cannot be relied upon as a stable tributary; its allegiances are negotiated annually through trade agreements and the exchange of gifts and prestige goods.

The [[affiliation-chumishlan|P'alik Shilkunik]] extends into Shelem only along the major river routes, where priesthood-maintained way-stations relay messages between the river settlements and back toward K'ankul and Ish'ilankul. Messages from Ish'ilankul reach Shelem's principal cities in three to four days, routing through K'ankul's coastal network before transitioning to river relay. In the deep interior, beyond the river settlements, the Swift Word does not reach—communication relies on river canoe and the goodwill of local communities, and the priesthood's informational monopoly weakens accordingly.

The priesthood in Shelem is notably less hierarchical and less centralized than in the north. The shamans and herbalists of the interior wield authority that rivals that of the Itsani priests, particularly in remote areas far from river settlements. Some of the most powerful spiritual practitioners in Shelem are those who have learned to blend Itsani theological frameworks with the deep ecological knowledge of the jungle peoples—those who can interpret the movements of river dolphins as omens, or who know the properties of obscure plants that can induce visions and spiritual communion. The hierarchy at Kul'taq'an holds that only its priests may work magic, and its temples in the river towns enforce the rule where they can reach. In the interior the priests look away from herb-lore and river omens, which they take for folk custom, and they name a practice blasphemy only when they judge it truly arcane. A council town seats its speaker only after the town's Presiding Ch'alish Tq'an has consecrated him, so the council chooses and the priesthood sanctions. A council that chooses a speaker the priesthood will not consecrate is left with a speaker whom no temple will open a day for. In practice, Shelem's spiritual landscape is far more pluralistic than official doctrine would suggest.

## Trade

Shelem supplies the prestige goods through which northern Ts'enmah establish and maintain their authority. A Ts'enmah who commands a steady supply of jaguar hides and quetzal feathers can dress his warriors for the rites, honor his priests, and demonstrate his power to rival city-states. Thus, maintaining good trading relationships with Shelem's merchant families and river settlements is essential to political survival in Ish'ilankul and K'ankul. The merchant families of Shelem have leveraged this dependence skillfully, maintaining their autonomy and prosperity through careful diplomacy and the judicious cultivation of competing interests among the northern powers.

## Current Situation {#present}

Shelem's councils renegotiate their allegiance each year, and the year is open. Each river town's council of merchant families and priests chooses its speaker when the town renews its trade agreements and gifts with the north, and a family's seat rests on its canoes and its trade. The northern Ts'enmah need Shelem's jaguar hides and quetzal feathers to dress their warriors and honor their priests, so the families set Ish'ilankul against K'ankul at every renewal and keep their prosperity by it. The few towns ruled by a Ts'enmah are bound to the lowland pattern, and the council towns around them are not. The peoples of the interior keep their own leaders and owe the council towns nothing, and shamans and herbalists there hold an authority that rivals the Itsani priests. The Swift Word reaches only the major river routes, and the priesthood's informational monopoly thins beyond them.

## History {#history}

The peoples of the river country have lived here since before the rise of the Itsani faith, and the realm has only partly taken them in. Northern Ts'enmah draw their prestige from the realm's jaguar hides and quetzal feathers, and the river towns have never been ruled as the pyramid-cities of the heartland are.

## See Also {#see-also}

[[affiliation-ixilankul|Ish'ilankul]]
: the paramount northern realm that depends on Shelem's luxury goods

[[affiliation-kankul|K'ankul]]
: the trading power connected to Shelem through maritime and overland routes

[[affiliation-neokbaate|Ne'ok Ba'ate]]
: the isthmus region that forms the buffer between Shelem and the central heartland

[[affiliation-itsanpnthn|Itsani Pantheon]]
: the faith framework that Shelem inhabits distinctly, with notable local variations and synthesis with indigenous practices

[[place-xelemrgn|Shelem Region]]
: the land Shelem holds

[[affiliation-riverhouses|The River Houses]]
: the merchant families of the river towns
