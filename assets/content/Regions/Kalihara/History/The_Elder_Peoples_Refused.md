---
shortcode: elderrefusd
name: {full: The Elder Peoples Refused}
type: lore
subType: history
description: "The Senali and later the Khazari sought settlement on Kalihara; the islanders received each people with courtesy, refused it on the grounds that Kalihara is complete, and left it welcome to trade at the ports. Neither visit has a year anyone gives openly."
tags: [history, kalihara]
data:
  culture: kaliharanclt
  packFolder: kalihara
  events:
    - id: senali
      when: unknown
      kind: contact
      depth: region
      sources: [affiliation-kalihara, place-klhrcntnnt, lore-flksenali, lore-senaliarrv]
      summary: >-
        Senalian wayfarers reach Kalihara and ask to settle there. The Kaliharans receive them with courtesy and refuse them settlement, holding that their civilization is complete. The Senali remain welcome to trade at the ports, and the interior stays closed to them.
      standing: single-source
      where: {locus: [place-kaliharargn]}
      who: [{ref: lore-flksenali, role: actor}, {ref: affiliation-kalihara, role: actor}]
      follows:
        - event: lore-senaliarrv
          how: enabled
          note: the Firstborn reach Thalorna, and wayfarers among them reach the island
      accounts:
        - by: affiliation-kalihara
          says: >-
            They were received with courtesy and refused settlement, because Kalihara is complete. They were welcome to trade at the ports.
          agrees: full
          withholds: everything beyond the refusal
        - by: lore-flksenali
          says: Nothing. The Senali give no public account of the visit.
          agrees: silent
      unresolved:
        - in what year the wayfarers came; neither people gives one openly
        - what the Senali say of the visit among themselves
    - id: khazari
      when: unknown
      kind: contact
      depth: region
      sources: [affiliation-kalihara, place-klhrcntnnt, lore-flkkhazar, lore-khazararrv]
      summary: >-
        The Khazari, the second of the elder peoples, ask Kalihara for settlement after the Senali. The island receives them with the same courtesy and gives them the answer it gave the first: no settlement, and a welcome to trade at the ports. The interior stays closed.
      standing: single-source
      where: {locus: [place-kaliharargn]}
      who: [{ref: lore-flkkhazar, role: actor}, {ref: affiliation-kalihara, role: actor}]
      follows:
        - event: lore-khazararrv
          how: enabled
          note: the seven clans reach Thalorna two thousand years after the Senali
      accounts:
        - by: affiliation-kalihara
          says: >-
            They were received with courtesy and refused settlement, as the Senali were. They were welcome to trade at the ports.
          agrees: full
          withholds: everything beyond the refusal
      unresolved:
        - in what year the Khazari came, and how long after the Senali
        - whether any Khazari trade at the ports after the refusal
---

Two peoples have asked [[affiliation-kalihara|Kalihara]] for a place to live, and the island has given both the same answer. **The Elder Peoples Refused** is the Kaliharan record of those two requests, first by the [[lore-flksenali|Senali]] and later by the [[lore-flkkhazar|Khazari]], and of the courtesy and the refusal each met.

## The Senali

Senalian wayfarers reached [[place-klhrcntnnt|Kalihara]] after [[lore-senaliarrv|the Coming of the Senali]] and sought to settle there. The [[lore-kaliharanclt|Kaliharans]] received them with courtesy and refused them settlement. The refusal was not hostility: the Senali were welcome to trade at the ports, and the interior stayed closed to them as it is closed to everyone. The islanders' reason was the conviction that runs through everything they keep, that their civilization is complete and wants nothing added to it.

The Senali give no public account of the visit. Their histories pass around it in silence.

The Senali had met the island's teachers before, earlier and elsewhere. The people they call the Earlier Strangers were the teachers whose gift the Kaliharans keep.

## The Khazari

The Khazari came later, after [[lore-khazararrv|the Coming of the Khazari]], and asked the same thing. The island received the second people as it had received the first and gave them the first people's answer: courtesy, no settlement, and a welcome to trade at the ports. Neither record gives the visit a year.

## What It Left {#what-it-left}

- **The answer.** Kalihara has never admitted a settler it did not choose, and the answer it gave the elder peoples has not been revised since.
- **The ports as the limit.** Both peoples met the rule every later visitor meets: the ports are as far as a foreigner goes.

:::secret
The Kaliharans place the Senali visit after [[lore-itharidprt|the Departure of the Teachers]] and the Khazari visit later still. They reckon the departure itself as tradition, in centuries, and the visits more loosely still.

The custodians' record keeps one thing more of the Senali visit: the Senali recognized something familiar in [[affiliation-tharivaan|Thari-vaan]]. No Kaliharan source says what it was, and it did not persuade the custodians to open the island any wider. [[lore-senalircgnzd|What the Senali Recognized]] holds that record and its limits.

The Senali keep their own account of the visit and do not tell it to outsiders. The older people whose teaching the island keeps had left Kalihara but were still in the world when the wayfarers came ([[lore-itharicntc|The Senali Meet the Earlier Strangers]]). The island has shared its own account with neither elder people.
:::

## See Also {#see-also}

[[affiliation-kalihara|Kalihara]]
: the polity that gave the answer

[[lore-flksenali|The Senali]] and [[lore-flkkhazar|the Khazari]]
: the two elder peoples refused

[[lore-klhrprttrd|The Ankarian Trade at the Ports]]
: the trade the island keeps at its eastern coast
