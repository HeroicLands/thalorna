---
shortcode: mplshrstrngrs
name: {full: The Strangers on the Maple Coast}
type: lore
subType: history
description: "Twice in twenty-one years a boat of men out of the eastern sea has come to the Maple People's coast: a ship that stood off in 619 AF and was gone, and a raid in 639 AF that burned the Dawn Place."
tags: [history, kiichchik]
data:
  culture: osetakonaclt
  packFolder: kiichchik
  events:
    - id: shipoffshore
      when: 619
      kind: contact
      depth: world
      sources: [affiliation-osetakona, place-tsiorhenrgn]
      summary: >-
        A ship of a kind the Maple People have no word for stands off the eastern coast of the Grove and is gone. Nobody on the shore speaks to the men aboard, and the Dawn People can say only that it came from the water.
      standing: attested
      where:
        locus: [place-tsiorhenrgn]
        reach:
          - place: place-osetakonargn
            how: >-
              the Grove's eastern edge sees the ship and the great council hears of it as a thing from the water that left nothing behind
            knowledge: named
      follows:
        - event: "lore-westrnvoyages#testing"
          how: caused
          note: the Gnaldurfjord household's first crossing, seen from the other shore
      who: [{ref: affiliation-osetakona, role: witness}]
      accounts:
        - by: affiliation-osetakona
          says: >-
            A strange ship stood off the coast, and then it was gone.
          agrees: partly
      unresolved: [whether any of the men came ashore]
    - id: burnedvillage
      when: 639
      kind: battle
      depth: world
      sources: [affiliation-osetakona, place-tsiorhenten]
      summary: >-
        A boat of men out of the sea falls on Tsiorhenten, the Dawn Place, burns the longhouses nearest the shore, kills six people and carries four away. The kettle holder of the Loon camp moves the village a day's walk inland, and it keeps its name.
      standing: attested
      where:
        locus: [place-tsiorhenten]
        reach:
          - place: place-tsiorhenrgn
            how: >-
              the Dawn People ask the Grove's great council for warriors to hold the coves and for the next Kettle to stand nearer the shore
            knowledge: named
          - place: place-osetakonargn
            how: >-
              the Grove has now seen the men from the water twice, and has not yet put the two visits together
            knowledge: named
      follows:
        - event: "lore-westrnvoyages#modestraid"
          how: caused
          note: the crossing under the dead jarl's son, seen from the shore it raided
        - event: "lore-mplshrstrngrs#shipoffshore"
          how: enabled
          note: the first ship showed the crossing could be made
      who: [{ref: affiliation-osetakona, role: victim}]
      accounts:
        - by: affiliation-osetakona
          says: >-
            Men out of the water burned the Dawn Place, and nobody on the shore knows what they are or what they want.
          agrees: partly
      unresolved:
        - whether the men who came in 619 and the men who came in 639 are one people
        - whether they will come again
---

The Grove has met the men from the water twice. The first time they stood offshore and left. The second time they burned a village.

## The First Ship {#first-ship}

In 619 AF a strange ship stood off the Dawn Shore and was gone. The Maple People had no word for it and no one to ask. The sea beyond the Dawn Shore was empty water to them, and nothing came out of it again for twenty years ([[lore-westrnvoyages|The Gnaldurfjord Crossings]]).

## The Burning of the Dawn Place {#dawn-place}

In 639 AF a boat of the same men came ashore at [[place-tsiorhenten|Tsiorhenten]]. They burned the longhouses nearest the water, killed six people and carried four away over the sea. [[being-tsiorhensiwen|Tsiorhensiwen]], the kettle holder of the Loon camp, moved the village a day's walk inland before its fields gave out. A village keeps its name when it moves, and the Dawn Place is still called the Dawn Place though it can no longer see the dawn.

The Dawn People have asked the great council of the Grove for warriors to hold the coves. The western nations, a month's paddle from the coast, have sent none, and answer that one boat in twenty-one years is not a war.

## Who Meets Here

Nobody meets here in the sense a trader means. The Dawn People and the men of [[place-gnaldurfjord|Gnaldurfjord]] have seen each other once from offshore and once across a burning village, and neither side has a word of the other's tongue. Each shore argues within itself about the other. The Dawn People want the sea treated as a border and the next Kettle held nearer the coast, so that the council can see what it is deciding about, and the western nations give them the same answer about one boat in twenty-one years. At the Dawn Place the young men want to take a canoe along the coast, and they call Tsiorhensiwen old and cold for refusing them a war. Across the water [Skeldvir Hafthannsen]{.name data-type="being/npc"}, the jarl's son, and the younger men want to go west again, and the widows and the whalers count the boats and men it has already cost.

Four people stand between the shores, and none of them chose to. They were carried off from the Dawn Place, they are the only people of the shore who have seen the far side, and they speak a tongue nobody in the north can follow. Gnaldurfjord has learned to make itself understood to them by gesture, and those signs are the whole of the speech between the two shores. In the jarl's house the four are thralls. At the Dawn Place they are not counted as dead: their names are held open and their places at the fires stand empty.

The shores do not count alike either. The Grove counts two visits from men it has no name for, and has not put the two together. Gnaldurfjord counts three crossings, and the middle one drowned far out at sea, seen by nobody on the shore, with two boats and thirty-five men. Even the ocean has two names: to Gnaldurfjord it is the western ocean, and the shore has its own name for it, because to the shore it is the eastern sea.

What passes between the shores is watched for, not spoken. The Dawn People keep watchers on the headlands from the thaw to the first snow, with signal fires laid ready, and a smoke on a headland empties the coves in an afternoon. Across the water no king is at hand to forbid or bless another crossing, so the argument over the next one stays in the fjord's own hall, and both sides of it want an opinion from any stranger who reaches the fjord.

## See Also {#see-also}

- [[lore-westrnvoyages|The Gnaldurfjord Crossings]]—the same voyages from the Nordlands side
- [[affiliation-osetakona|Maple People]]—the Grove
- [[place-tsiorhenrgn|Dawn Shore]]—the eastern coast
- [[place-tsiorhenten|Tsiorhenten]]—the Dawn Place
