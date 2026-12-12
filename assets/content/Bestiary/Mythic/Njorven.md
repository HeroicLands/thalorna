---
shortcode: njorven
name: {full: Njorven, en: [The Sea Wraith]}
type: being
subType: creature
description: "The Sea Wraith of the Nordlands—long ago overthrown by Thrunvald and bound beneath the northern seas, said by its cult and by the seers to be waking, venerated by a cult that means to see it free, and the thing the Ritual of Binding exists to seal away."
tags: [mythic]
data:
  packFolder: mythic
  category: mythic
  templatePriority: null
  archetypes: []
  occupation: null
  lore: []
  homes: []
  affiliations: {}
  gender: null
  species: null
  age: null
  born: "unknown"
  frame: null
  appearance:
    eye_color: null
    hair_color: null
    skin_color: null
    complexion: []
    extra_features: []
sohl:
  # No strike modes. Njorven is bound and does not come ashore to be fought;
  # what reaches the party is weather, minions and the cult. The attributes
  # carry what it is—will, reason and aura at a scale nothing mortal matches,
  # and no physical presence to engage.
  attrRollFormula:
    str: null
    end: null
    agl: null
    per: 1d6+18
    snt: 1d4+2
    aur: 2d6+22
    wil: 2d6+20
    rea: 1d6+16
    cre: 1d6+12
  items:
    - {model: sohl-sohl-attribute-per, system: {scoreBase: 21}}
    - {model: sohl-sohl-attribute-snt, system: {scoreBase: 4}}
    - {model: sohl-sohl-attribute-aur, system: {scoreBase: 29}}
    - {model: sohl-sohl-attribute-wil, system: {scoreBase: 27}}
    - {model: sohl-sohl-attribute-rea, system: {scoreBase: 19}}
    - {model: sohl-sohl-attribute-cre, system: {scoreBase: 15}}
    - {model: sohl-sohl-skill-awar, system: {masteryLevelBase: 95}}
    - {model: thalorna-sohl-mysticalability-sprt, system: {masteryLevelBase: 95}}
---

# Appearance {#appearance}

Njorven is not seen. What is seen is the weather.

The coasts that say it is waking point to storms out of season and out of shape: a flat calm that holds for a week while the glass falls, then a sea that rises without wind behind it. Nets come up empty, then come up full of things nobody can name. The old people on the strand stop going out and will not say why, and the ones who do go out come back changed in ways their families notice before they do.

Those who claim to have looked on it directly do not agree on much. A shape under the water larger than the hull above it. A drowned hall lit from within. A face in the trough of a wave that was gone at the crest. The cult's own tellings are the most confident and the least consistent. The skalds who gather them say that every telling disagrees with the last on everything but one thing, and that thing is the cold.

# Dossier {#dossier}

The Sea Wraith was overthrown long ago by [[lore-thrunvalddty|Thrunvald]] and put into a watery prison beneath the northern seas, and it has lain there since. It is not dead. [[lore-njordurritlbinding|The Ritual of Binding]] seals and does not kill, and the evidence that it has been worked before is that Njorven was already imprisoned when this age began, and its cult and the seers who follow Tvarninda say it is stirring out of that prison now.

## Presentation

What the people of the [[place-nrdlndsrgn|Nordlands Region]] meet, in the cult's telling and the seers', is the stirring, never the thing itself. Storms come in violently and out of season, old curses that had gone quiet wake up, and those who read them as the Wraith's say its influence seeps inland far enough that the troubles of the [[affiliation-kingdomlgn|Kingdom of Malagna]] can no longer be separated from it. Others on the same coasts read the same storms differently. [[being-grosdrnrgd|Tvarninda the Seid of Norgaad]] has had a vision of three threats to the north, and she calls this one the most urgent, because the other two, the kingdom's internal strife and the foreign fleets, grow worse in proportion to it.

:::secret
Whether the Wraith is the cause of the sea going wrong is a campaign's choice and not canon. [[doc-seawronggm|The Sea Going Wrong (GM)]] gives the evidence and four readings, and the campaign the Seid of Norgaad leads uses this one.
:::

**Njorven is not a problem that can be hit.** Nothing engages it in melee. Its minions can be fought and the cult can be fought, and both will be. The thing itself is reached only through the rite.

:::secret {title="How the campaign meets it"}
The campaign material states this early and by design, and [[miscgear-sprsigrid|the Spear of Skraldthira]] is placed first in play so that a party learns it before committing to the wrong approach: the Spear is won in the spirit world by trials of wisdom, wit and resolve, and brute strength there produces failure, not a harder fight.
:::

## In the Land

Njorven lies under the northern seas, off the coasts of the Nordlands, and its cult says the coasts that face it, [[place-malagna|Malagna]]'s above all, feel it first: the fishing grounds, the strands, the harbors where the longships winter. In the cult's telling its influence reaches inland along the fjords and into the halls.

## Key Behaviors

It does not act as a creature acts. In its cult's telling it wakes, slowly, and as it wakes the sea and the weather answer it, curses stir, and those who serve it grow bolder. Its cult works on its behalf on land.

:::secret {title="Where it can be sealed"}
The one place where it can be sealed is a specific hidden temple on the coast, which the rite requires and nowhere else will serve, and which the cult knows as well as anyone.
:::

[Hafvald]{.name data-type="lore"} is not one of the [[affiliation-asguardian|Asguardian Ten]]. The name belongs to an older sea-power of the Nordlands, largely displaced by the [[lore-asvinir|Ásvinir]] and surviving now in place-names, in a few coastal observances the priests of [[affiliation-thrunvald|Thrunvald]] tolerate without approving, and in the horn that bears the name. Every version of the story notices the resemblance between Hafvald and Njorven, and no two versions agree on what it means. Some tellings make them enemies of old, and the horn the instrument by which the elder power bound the younger the first time. Some make them kin. A few, told quietly and not in halls, make them the same thing under two names, which raises an obvious and unwelcome question about what the Ritual of Binding actually invokes. Tvarninda has been advised not to pursue the question until after the sealing.

## What the North Does

[[affiliation-njorvencult|Njorven's Cult]] venerates the Sea Wraith and means to see it free. It is an active faction in [[scenario-groascmpgn|Tvarninda's Campaign]]{.show}, and its interest runs directly against the rite that would seal Njorven away.

:::secret {title="The climax"}
The rite needs all three regalia and will not proceed on two: the Spear of Skraldthira, [[miscgear-crwnwyrm|the Crown of the Wyrm]] and [[miscgear-hornnjordur|the Horn of Hafvald]]. It needs the hidden coastal temple, a long working, and an invoker who cannot defend himself while working it. It needs spiritual and material preparation, and the spiritual half falls on the invoker personally. Then it needs holding. The climax of the campaign is a defense, not a duel: the party protects someone deliberately helpless while Njorven's minions, the rival factions and the foreign invaders all arrive at once. A party that has the regalia and no allies does not finish it, because the temple cannot be held by a party alone; the sealing turns on having brought Malagna's fractured clans far enough together that the ground can be held at all.

And what it buys is a reprieve of the same kind the last one bought. Everyone who works the rite knows that.
:::

## Signs

The cult and the seers who read the Wraith's waking point to these; other readings of the same coast give them other causes.

- Storms out of season and out of shape: a flat calm that holds for a week while the glass falls, then a sea that rises with no wind behind it.
- Nets that come up empty, then full of things nobody can name.
- Old curses, long quiet, waking along a coast.
- Old people on the strand who stop going out and will not say why, and fishermen who come back changed.
- A cold on the coast that every telling of the Sea Wraith agrees on.

## Attributes

Perception
: 19-24 (1d6+18)

Scent
: 3-6 (1d4+2)

Aura
: 24-34 (2d6+22)

Will
: 22-32 (2d6+20)

Reasoning
: 17-22 (1d6+16)

Creativity
: 13-18 (1d6+12)

## See Also

[[affiliation-njorvencult|Njorven's Cult]]
: the faction that wants it loose

[[lore-njordurritlbinding|The Ritual of Binding]]
: the rite that seals it away

[[miscgear-sprsigrid|The Spear of Skraldthira]] · [[miscgear-crwnwyrm|the Crown of the Wyrm]] · [[miscgear-hornnjordur|the Horn of Hafvald]]
: the three regalia

[[scenario-groascmpgn|Tvarninda's Campaign]]{.show}
: the campaign that takes up the Sea Wraith
