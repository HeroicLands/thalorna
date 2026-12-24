---
shortcode: shaqalob
name: {full: The Severers, kiichek: {full: Shaq'al'ob}}
type: affiliation
subType: order
description: "The body of the Itsani priesthood that forbids: it pronounces the Blood-Denied sentence, witnesses the Sealed Chambers, tries workings spoken on a closed day and every working by anyone who is not a priest, and judges every Blood Flame kept without sanction."
tags: [itsani, religion, arcane, law]
data:
  culture: kiichchikclt
  icon: null
  templatePriority: null
  epithet: The Severers
  symbol: A cord cut cleanly through, its two ends held apart by two hands
  governance:
    model: theocracy
    summary: >-
      A body drawn from every branch and loyal to none of them. Each city's Severers answer to its Presiding Ch'alish Tq'an, the order as a whole to the First Severer, and the First Severer to the Q'emul Tq'an alone; no branch may provide more than one Severer in five in any city, so that no branch is ever judged by its own.
    ranks:
      - level: 0
        title: Severed
        description: >-
          A Severer found to have worked against the order's law, or to have hidden one who did. The order pronounces its own sentence on him before it pronounces it on anyone else, and pronounces it in public.
      - level: 1
        title: Witness
        description: >-
          A priest lent by his branch to stand at an inspection or a trial and swear to what he saw; most Witnesses return to their branches after a year.
      - level: 2
        title: Hearer
        description: >-
          Received into the order from a branch, and learns the order's law and the reading of the tables.
      - level: 3
        title: Shaq'al'ob
        description: >-
          A professed Severer, who may pronounce the sentence of the order and is answerable for it to the First Severer.
    offices:
      First Severer:
        description: >-
          Holds the order and its law, and brings to the Q'emul Tq'an every case that touches more than one city. Confirms every sentence on a whole community and takes it to the Q'emul Tq'an. Held by a Shaq'al'ob.
        heldBy: 3
      Speaker of the Sentence:
        description: >-
          Pronounces the Blood-Denied sentence, and keeps the roll of those under it. Held by a Shaq'al'ob.
        heldBy: 3
      Inspector of the Chambers:
        description: >-
          Brings the Witnesses from two other branches to each inspection of the Sealed Chambers, and records that the seals were whole. Held by a Shaq'al'ob.
        heldBy: 3
      Examiner of Ledgers:
        description: >-
          Inspects the Blood-Workers' field ledgers on their return, and every working spoken on a day that may have been closed to it. Held by a Shaq'al'ob.
        heldBy: 3
      Examiner of Foreigners:
        description: >-
          Judges, after the killing, whether a foreigner killed for working had worked at all, and questions any foreigner accused of working who was not seen at it. Held by a Shaq'al'ob.
        heldBy: 3
      Examiner of Flames:
        description: >-
          Keeps the roll of the Blood Flames the hierarchy has sanctioned, sits on each commission that judges a flame kept without sanction, and sends its judgment to the fire-keepers. Held by a Shaq'al'ob.
        heldBy: 3
      Keeper of the Burned:
        description: >-
          Keeps the list of every codex the order has burned and why, and nothing of what the codex said. Held by a Shaq'al'ob.
        heldBy: 3
      Warden of the Severed:
        description: >-
          Holds those of the order's own who are under sentence until the sentence is carried out. Held by a Shaq'al'ob.
        heldBy: 3
      Inspector:
        description: >-
          Examines a disputed working: establishes who spoke it and on what day, whether the speaker had the right to speak it, whether the day was closed to it, and whether anything was worked. Held by a Hearer or a Shaq'al'ob.
        heldBy: 2
      Severer of the City:
        description: >-
          Holds the order in one city, sits beside its Presiding Ch'alish Tq'an whenever a forbidden working is tried, and sits on the commission that judges a flame kept without sanction in that city. Held by a Shaq'al'ob.
        heldBy: 3
  seat: null
  range: [kankul2, ishtalhun]
  population: {actual: null}
  economy: []
  lore: [chumtsena, bloodandfire]
  parents: [itsanihierarchy]
  relations:
    itsanihierarchy: aligned
    puqilchaqun: aligned
    ishilanshulum: aligned
    kayikchalix: aligned
    tsumulob: rival
    pikob: unaligned
    tzumaqkalanil: nemesis
    pikultzumaq: nemesis
  packFolder: pantheonitsani
sohl: {system: {commonSkills: []}}
---

## The Severers

"The words exist on every day," the First Severer tells each Hearer. "The day does not. A priest who speaks them on a closed day has not made a mistake. He has made something else."

The **Severers**, _Shaq'al'ob_ in Kì'ì'chek, are the body of [[affiliation-itsanihierarchy|the Itsani Hierarchy]] that forbids. Their name is built on _shaq'al_, apart from, separate from. What they keep apart is the working and the closed day, and what they cut away is the person who joins them. They answer to no branch. They are drawn from all of them, and they judge all of them.

## The Working

The Severers speak almost no workings. Their task is the law that governs everyone else's, and it rests on two rules. The first is the law of the closed day ([[lore-chumtsena#favor|Favor and the Closed Day]]). A bad day is not their concern, because the heavens only make a working harder, and a priest who speaks on one answers to his own branch. A closed day is the law's. A priest who speaks a working on one has, by orthodox teaching, said nothing. The Severers' law adds the second half: if something follows, it was not a working of the Ten, and whoever spoke it has worked outside the tables.

The second rule is the priesthood's dominion over magic. Only a priest may work. A non-priest who works commits blasphemy, and the law makes it cause for immediate execution ([[lore-bloodandfire#blasphemy|Magic Belongs to the Priests]]). Any priest or officer of the temple may carry out the sentence, and so may any Sun Lord's officer who witnesses the act. The Severers judge afterward.

So the order tries the closed day and the unlicensed working. An unlicensed working is one by anyone who is not a priest, and the order tries it on any day. For a priest's working, an **Inspector** establishes the day it was spoken, checks it against [[affiliation-ishilanshulum|the Star House]] table the city issued, and finds whether the day was closed and whether anything was worked. A priest's working spoken on a day that was not closed is no concern of the order's, however badly it went. A priest's working spoken on a closed day that did nothing is his error, and is sent back to his branch. A priest's working spoken on a closed day that did something is a closed-day working, and is the Severers' to sentence. The order also judges every Blood Flame kept without the hierarchy's sanction.

The sentence is the **Blood-Denied**, the lowest rung of the priesthood's ladder: barred from offering blood, from the calendar and from the funerary rites. The **Speaker of the Sentence** pronounces it before the temple, with the condemned's lineage present, and the Kì'ì'chek count it the one sentence that outlives the body. Death may follow it. Death never replaces it.

The Severers hold a reason for the law that the rest of the priesthood is not asked to share. It comes from the account that the Wardens of the Sealed Chambers keep, and every Hearer is taught it in his first year.

:::secret {title="The reason for the law"}
The account says that an earlier age's count was broken by a working spoken on a closed day. The order takes it as the law's foundation. It treats it as the reason a closed-day working is not one priest's error but a danger to the age.
:::

## What the Order Forbids

**The Awakeners.** [[affiliation-tzumaqkalanil|The Serpent Awakeners]] (Ts'umaq K'alanil) speak their working on whatever day a death falls, the doors included, and something follows when they do. The serpent-keepers of [[affiliation-puqilchaqun|Faith of P'uqil Ch'akun]] hunt the cells; the Severers try what the serpent-keepers bring them, and pronounce.

**The charm-sellers.** In every market there are people who sell a blessing, a cure or a curse on any day a buyer asks for one. The Severers hold that such a charm is either nothing, which is fraud and the city's business, or a true working by someone who is not a priest, which is blasphemy and theirs. Most are found to be nothing, and the priests often look the other way. The order keeps the few that are not. A corrupt priest can also bring an innocent seller before it, so a charm-seller's safety depends on his neighbors and on the priests who hold the ward.

**Foreigners who work.** A mage from beyond the ocean is no priest and knows nothing of the tables, and he works on whatever day he chooses, closed or not. In the Severers' law such a working is outside the tables, which is the Awakeners' kind. The law holds that the soulless defile the working, so a foreign practitioner is killed on sight, and the Severers judge afterward. The **Examiner of Foreigners** questions a foreigner suspected of working, and any foreigner caught working who survives. A foreigner who does nothing in sight of a shrine is left alone.

**Teaching a working.** A priest who teaches a working to anyone the hierarchy has not admitted is making a blasphemer, and the order tries him for it. Teaching a novice in the temple, under a priest's supervision, is the ordinary work of the temples.

**Forbidden writings.** A codex that sets down a working outside the set forms is burned, and the **Keeper of the Burned** records that it was burned and why, and nothing of what it said.

**Flames kept without sanction.** A Blood Flame the hierarchy has not sanctioned is the order's to judge, however orthodox its keepers ([[affiliation-shaqalob#unsanctioned-flames|Flames Without Sanction]]).

**The sentence on the act.** The law lets any priest or officer of the temple kill a blasphemer caught at a working. Any Sun Lord's officer who sees the act may do the same. The Severers judge each such killing afterward. A killer who struck at no working answers for the death.

The law reaches as far as the count is kept, and no farther. No road shrine speaks the day in the country of the northern peoples. A shaman working there speaks into no day the tables know, and the Severers hold that he is outside their law. The same shaman working in sight of a road shrine is not.

## Flames Without Sanction {#unsanctioned-flames}

A [[lore-bloodandfire#blood-flame|Blood Flame]] is lawful only under the hierarchy's sanction. A flame kept without it is a crime, however well its keepers sustain it. The order judges such a flame through a commission of its own. The fire-keepers of [[affiliation-kayikchalix|Faith of K'ayik Ch'alish]] carry out what the commission decides.

### Sanction and the Records {#sanction}

A city's Presiding Ch'alish Tq'an sanctions its Blood Flame when he kindles it. The Q'emul Tq'an alone sanctions a flame in a place that has none, because a new flame takes villages and their blood from a neighboring city's flame. The authority that grants a sanction can withdraw it. A flame kindled by a high priest whom the Q'emul Tq'an has not consecrated has no sanction in the eyes of the other cities.

The rule is plain, but a town does not win a sanction by the rule alone. A town that wants a flame of its own sends its petition to Kul'taq'an. The high priest of the neighboring city argues against it, because the villages that would feed the new flame now feed his. A Sun Lord who wants the new flame sends gifts and calls in the favors owed to him. The Q'emul Tq'an can let a petition wait for years, and the delay helps whichever side gains from waiting. Some towns kindle a flame first and seek the sanction afterward. Such a flame is unlawful until the sanction comes, and the commission can judge it in the meantime.

Three records carry weight before the commission:

- The flame's own record, which the fire-keepers keep for the life of the fire. It names the day of the kindling and the high priest who sanctioned it. It lists every relief of the watch, each witnessed by the Warden of the fire.
- The roll of sanctioned flames, which the **Examiner of Flames** keeps.
- The Warden of the Debt's account, which charges the flame's daily measure first ([[lore-bloodandfire#ledger|The Warden's Account]]).

A flame missing from the roll must prove its sanction from the other two records. A town or village that keeps a flame and has lost its sanction can contest the loss. It brings the flame's record and the Warden's account before the commission, and it calls the priests who witnessed the kindling. If the commission rules against it, the community can appeal to the First Severer. The First Severer brings any case that touches more than one city to the Q'emul Tq'an.

### The Commission {#commission}

Three Severers hear each case: the Severer of the City where the flame burns, the Examiner of Flames or a Severer he names, and a Severer from a third branch. No Severer of the fire branch sits on a commission, because the fire-keepers carry out its judgment. The city's Presiding Ch'alish Tq'an sits beside the commission, as he sits beside the order at any trial.

Anyone may bring an accusation to the Severer of the City. A flame is hard to hide. It needs a measure of blood a day, a priest at the hearth at every hour and a hearth open to the sunrise.

The commission judges and never enforces. Its judgment goes to the city's Ch'alish Ch'ayik, the head of the fire-keepers. The fire-keepers' **Master of the Quenching** then leads armed initiates of the branch to the hearth. They end the working, put out the fire, and break the hearth, its mirrors and its vessel so that no flame is kindled there again. A defended place needs more force than the branch has, and the commission then asks the Sun Lord for warriors.

The commission tells apart the charges brought to it:

Keeping a flame without sanction
: The commission's own charge. A priest wholly orthodox in doctrine is condemned for it all the same, because the crime is the flame and not the belief.

Refusing to end a flame
: Keepers who do not end a flame the commission has judged defy the hierarchy. The Speaker of the Sentence pronounces the Blood-Denied sentence on them, and the fire-keepers end the flame by force.

Teaching without the right
: Teaching a working to anyone the hierarchy has not admitted is blasphemy, and the order hears it like any other charge of blasphemy.

Dissent
: A priest who disputes a teaching answers to his branch and to his temple's Ch'alish Tq'an. Dissent is no crime before the commission until the dissenter keeps a flame or teaches a working.

Rival divination
: A count of the sky that differs from the Star House's is no crime, since each city's calendar is its Presiding Ch'alish Tq'an's to fix. A rival count becomes the order's matter only when a priest uses it to speak a working on a day the city's table closes.

### Sentences and Their Limits {#sentences}

A priest condemned for a flame is Blood-Denied, and death may follow. A keeper who is not a priest has worked without the right, and the law of blasphemy takes his life. The faithful who gave blood to the flame worked nothing, but the commission can sentence them with their keepers. A sentence on a community can take a tithe of its harvest, take its priests, or strike it from the census cords. In the worst case it puts all of the community's people to death.

No commission sentences a whole community on its own authority. The First Severer must confirm the sentence, and he brings every such case to the Q'emul Tq'an. The commission does not sentence a Sun Lord. The cities remember a town whose people were all put to death under such a sentence, and whose name was struck from the cords.

The rule makes a sentence on a community slow, and the delay is part of every case. The sentence is not carried out until the Q'emul Tq'an has heard the case. The First Severer can hold a case for a season before he confirms it, and the Q'emul Tq'an can hold it longer. During each delay the town's friends and enemies work on both men. A Sun Lord who needs the town's tribute pleads for it. A high priest who owes the town's families a favor may plead for it too. A city that wants the town's blood presses for the sentence. Some cases are never decided.

:::secret
The commission's record of the town names its keepers and the Severers who judged them. The town's own flame record burned with its hearth. Whether the town ever held a sanction is left to the Game Master.
:::

The honor of [[lore-bloodandfire#captivity-and-honor|the willing offering]] does not reach the condemned. The Blood-Denied are barred from offering blood, so they cannot make the offering. A blasphemer killed at the act is given no choice. A person put to death under the order's sentence dies without honor, and no ashes go home.

### Who Gains and Who Loses {#interests}

A sentence on a flame falls on more people than its keepers. The city's priesthood wins back the blood of every village that fed the flame. A Sun Lord loses tribute and labor with every community the commission destroys, and his warriors carry out its worst sentences. He can delay them, and the temple must then bargain with him. The villages whose priests carry vessels of the flame lose their warm blood the moment it ends. A Sun Lord who wants a flame outside his city's priesthood can sometimes find priests willing to keep one.

### The Same Conditions for Every Flame {#same-conditions}

A flame kept without sanction lives under [[lore-bloodandfire#flame-conditions|the same four conditions]] as any other, and the commission's Inspectors look for each one.

- **Sunlight.** The flame must be kindled from focused sunlight, with mirrors and the long rite, by a priest who knows the rite. The hearth must stand open to the sunrise.
- **Continuous fire.** The fire itself must burn without a break. A roof keeps off the rain that would put it out. A hearth open to the sunrise and roofed against the rain is hard to hide.
- **An unbroken watch.** At least one priest holds the working at every moment, and two hold it at each relief. A lone hermit cannot stay awake forever. A flame said to be kept by one priest is no Blood Flame, or its other keepers are hidden.
- **Living blood.** The flame needs one measure a day of potency III or higher, about what 800 hale adults give at the common rate. Blood of potency I or II never stands in ([[lore-bloodandfire#potency-rule|Potency and Quantity]]). A small community can feed a flame only by bleeding its people beyond the safe rate or by keeping captives. An extraordinary beast also serves, because its blood of potency IV meets the need at a third of a measure a day.

Not every sect keeps a flame. [[affiliation-tzumaqkalanil|The Serpent Awakeners]] keep none: their cells have no hierarchy above them, and their working gives blood to the dead, not to a fire. [[affiliation-pikob|The Owl Keepers]] keep none, since they ask for no days and speak almost nothing in their groves. Neither answers to the commission for a flame.

A flame without sanction has its own vessels, and they cool when it dies, like any other flame's ([[lore-bloodandfire#flame-loss|When the Flame Dies]]).

### How a Flame Ends {#how-a-flame-ends}

The commission asks how a flame ended, because each way has a different answer.

Ended on purpose
: The priesthood ends every flame at the close of the round, and the fire-keepers end a flame on the commission's judgment. Neither ending needs an expiation.

Put out
: Rain, water or an attack can put out the fire itself. The temples try anyone who attacks a sanctioned hearth.

Failed
: A missed relief or a broken trickle of blood ends the working while the wood still burns. The watch answers for a missed relief. The Warden of the Debt answers for a broken trickle, since the flame's measure is the first charge on his account.

Any loss except an ending on purpose needs the expiation before the flame is kindled again.

Every vessel of a city's flame dies with it. The priests who serve the villages carry those vessels. One dead flame leaves a whole region without warm blood until a new flame is kindled and every vessel is consecrated again. For that reason one stair or one gate leads to each hearth, and armed initiates hold it ([[affiliation-kayikchalix#hearth|The Hearth]]).

## Situations for the Game Master {#situations}

Each situation gives the sides and their choices, and leaves the result to the table.

:::secret {title="The roll without a name"}
A hill town keeps a Blood Flame that its priests say a former high priest of the city sanctioned. The flame's record shows the kindling, every relief since and the high priest's name. The Examiner of Flames finds no entry on the roll. The town's priests are orthodox in every teaching and believe their sanction real. The city's priesthood wants the town's blood back in its own bank. The Sun Lord wants the town's tribute, and has no wish to send warriors against it.

The party can search for the lost entry, carry the town's appeal to the First Severer, or find out who struck the name. If nobody acts, the commission rules against the town within the season. The town's priests must then choose between ending their flame and defying the judgment.
:::

:::secret {title="Two watches in one valley"}
Two groups of priests keep flames without sanction in one valley, far from any city. Both need the same villages' blood, and the villages cannot give enough for two flames. One group is a band of exiles who keep every teaching of the faith. The other teaches that the darkness at the close of the round should never be allowed. Each accuses the other to the Severer of the City, hoping the commission ends its rival first.

The party can broker a division of the villages, carry one accusation, or bring both watches before the commission. If nobody acts, the villages sicken from giving beyond the safe rate, and the weaker watch begins to take captives.
:::

:::secret {title="A cold vessel in the doors"}
On the third of the five doors, a road priest far from home feels his city's flame die. The blood in his vessel cools and is worthless before he can spend it. A child in the house where he shelters is dying. The priest can still attempt a working with his own catalyst, or with fresh blood from someone in the house. No new working may be spoken into the doors, whatever blood it uses.

The priest can break the prohibition, let the child die, or ask the party to choose for him. Whether a working spoken in the doors does anything is the Game Master's to decide. Whatever he chooses, the Severers hear of it when he reaches home.
:::

:::secret {title="Who draws the fire"}
A city's flame dies by accident in the season its Presiding Ch'alish Tq'an dies. The expiation is found and the sky is clear, but two high priests claim the right to kindle the new flame. The Q'emul Tq'an has consecrated neither of them. The Master of the Living Flame holds the mirrors, and he will not climb the stair without a high priest he can name.

Every day without a flame, the priests who serve the city's villages carry cold vessels. A neighboring city offers to attune their vessels to its own flame, and each priest who accepts takes his villages' blood with him. The party can carry word to Kul'taq'an, guard the mirrors, or help one claimant reach the hearth first. A flame kindled by either claimant has no sanction in the eyes of the other cities until the Q'emul Tq'an consecrates him.
:::

:::secret {title="The watch through the darkness"}
At the close of the round, a small watch of priests keeps one flame alive after every sanctioned flame has been ended. Some of them fear that the sun will not be drawn again, as at [[lore-latefire|the Late Fire]]. Others serve a Sun Lord who wants the only warm blood in the city at the dawn of the new round. Their vessels stay warm while every other priest's vessel is cold.

Warm blood does not open the doors. No new working is spoken into them, and the flame is without sanction however its blood is used. The party can find the watch, keep its secret, or bring it to the Severers. If nobody acts, the watch holds warm blood at sunrise. Its keepers must then choose between surrender and a second flame beside their city's new one.
:::

## Recruitment

Each branch gives priests to the order, and none may give more than one Severer in five in any city. A branch that supplies too many has its next candidate refused. Most Severers are Ch'alishbal who have served as **Witnesses**, the priests a branch lends to stand at an inspection and swear to what they saw. Witnesses who prove steady are asked to stay. Reckoners are prized, because an Inspector must read a table as well as the Reckoner who issued it.

A Severer is never judged by his own branch, and the order's first sentence in any case is on itself: a Severer found to have worked on a closed day, or to have hidden one who did, is **Severed** before the order pronounces on anyone else.

## The Sealed Chambers

At each turning of the moon's count the **Warden of the Sealed Chambers** opens the serpent-skin calculations of the age's ending before witnesses from two other branches. The Severers supply those witnesses. The **Inspector of the Chambers** brings them, stands with them and records that the seals were whole when the Warden broke them and whole again when he closed them. The order may not read what the chambers hold. It answers only for the seals.

## Relations

The Severers answer to the Q'emul Tq'an through the **First Severer**, and in each city to its Presiding Ch'alish Tq'an. The serpent-keepers of P'uqil Ch'akun are their closest allies, and the two divide the Awakeners between them: one hunts and the other judges.

The fire-keepers of [[affiliation-kayikchalix|Faith of K'ayik Ch'alish]] carry out the order's judgments on flames kept without sanction. The two divide those flames in the same way: the order judges, and the fire-keepers act.

With the Star House the order is aligned and dependent. Every sentence rests on a table the house computed, so the Severers need its honesty more than any other body does, and they ask for the arithmetic behind a disputed day more often than any other body does. The house shows it to an Inspector in K'ankul and nowhere else.

With [[affiliation-tsumulob|the Blood-Workers]] the order is a rival. The **Examiner of Ledgers** inspects every band's field ledger on its return. The Blood-Workers hold that a band beyond the cords must work on its best reckoning. The Severers hold that a closed day is a closed day, wherever a band stands.

Toward [[affiliation-pikob|the Owl Keepers]] (Pik'ob) the order is wary. A grove is a place where the owl keepers have undertaken to speak nothing, and a place where nothing is spoken is also a place where nobody is watching for what is. Pik'ob who vanish into the jungle are the Severers' business, and the order asks after each one.

[[affiliation-pikultzumaq|The Owl of the Serpent]] (Pik'ul Ts'umaq) is its nemesis beside the Awakeners. The order counts every Keeper of the Door it finds as Blood-Denied, and every place where the boundary has been opened is sealed and recorded.

## What It Wants Now {#present}

The order's quarrel is with the Blood-Workers and the bands they send beyond the cords. A band that stands past the last knotted table works on its best reckoning, and the **Examiner of Ledgers** reads each returning ledger for a day the Star House would have closed. Every ledger that shows one is a case the order must try, and the Blood-Workers answer that the order tries them from a chair in K'ankul. The Severers want the Star House to say, in writing, how far its tables can be trusted from the cords, because until it does they have no measure for a day that no table covers.

The serpent-keepers bring the order cells of Awakeners faster than its Inspectors can establish their days, and the **Warden of the Severed** holds more of the order's own than its cells have room for. Both problems wait on one ruling. The Q'emul Tq'an must decide whether an Inspector may pronounce without a Witness from a second branch. Permission would let the order close twice as many cases each season.
