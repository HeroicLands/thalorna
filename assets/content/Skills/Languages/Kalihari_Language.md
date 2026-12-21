---
shortcode: kalihrlng
name: {full: Kalihari Language, en: [Kaliharan, Interior Speech]}
type: skill
subType: language
description: "One of Thalorna's oldest living tongues, threaded at the ports with Valtari loanwords and barely known in its interior form."
tags: []
data:
  roman: "aehiklmnorstuv0123456789()–-"
  core: true
  abbreviation: Kal.
  fields:
    - name: The keeping
      holds: "The custodians, their ranks and their tending, and the precursors they keep for."
    - name: "Water, stone and growing things"
      holds: "The stems of the island's ground, sea and weather that lineage names are built of."
    - name: People and the house
      holds: "Persons, callings and the words that make a given name."
    - name: Senses and feelings
      holds: Perception, personal feelings and the bonds between people.
    - name: Ordinary life and speech
      holds: Ordinary bodies, objects, actions, places and spoken relations.
  affixes:
    - form: "-nei"
      gloss: "the one who does it, or who is marked by it"
      attaches: "added"
      examples: ["kula- > kulanei, one who flows"]
    - form: "-n"
      where: "after a vowel"
      gloss: "one from it, of a place"
      attaches: "added"
      examples: ["Manoroa > Manoroan", "Sorinei > Sorinein", "Kuithori > Kuithorin"]
    - form: "-ei"
      where: "after a consonant"
      gloss: "one from it, of a place"
      attaches: "added"
      examples: ["Vasuran > Vasuranei", "Narukaan > Narukaanei", "Nalurithan > Nalurithanei"]
  grammar: {verbs: {invariant: true}}
  words:
    - form: "kaan-"
      class: stem
      field: The keeping
      gloss: "to keep, to tend what is left in one's charge"
    - {form: "sili-", class: stem, field: The keeping, gloss: "to watch"}
    - form: "vaar-"
      class: stem
      field: The keeping
      gloss: "to hold, to keep unchanged"
      concept: hold
    - {form: "thari-", class: stem, field: The keeping, gloss: "what came before"}
    - {form: "sari-", class: stem, field: The keeping, gloss: "to tend, an act of tending"}
    - {form: "val-", class: stem, field: The keeping, gloss: "a thread, a cord"}
    - {form: "sul-", class: stem, field: The keeping, gloss: "stone that takes no mark"}
    - {form: "vaan-", class: stem, field: The keeping, gloss: "the whole, all that lives together"}
    - {form: "ari-", class: stem, field: The keeping, gloss: "right, fitting"}
    - form: ithari
      class: "n"
      field: The keeping
      gloss: "those who came before, the precursors"
    - form: "ithasul"
      class: "n"
      field: The keeping
      gloss: "the substance of the precursors' works"
      built: [ithari, "sul-"]
    - form: "ithakan"
      class: "n"
      field: The keeping
      gloss: "the custodians, keepers of what was left"
      built: [ithari, "kaan-"]
    - form: "kaan-sili"
      class: "n"
      field: The keeping
      gloss: "a custodian in training, one who watches"
      built: ["kaan-", "sili-"]
    - form: "kaan-vaar"
      class: "n"
      field: The keeping
      gloss: "a custodian who performs the tending liturgies, one who holds"
      built: ["kaan-", "vaar-"]
    - form: "kaan-thari"
      class: "n"
      field: The keeping
      gloss: "a senior custodian, one who keeps what came before"
      built: ["kaan-", "thari-"]
    - form: "sari-kaan"
      class: "n"
      field: The keeping
      gloss: "the tending-acts, the custodians' tending liturgies"
      built: ["sari-", "kaan-"]
    - form: "kaan-sari-val"
      class: "n"
      field: The keeping
      gloss: "the keepers' threads, the cord recording a line of teachers"
      built: ["kaan-", "sari-", "val-"]
    - form: silkari
      class: "n"
      field: The keeping
      gloss: "clear looking, the daily habit of attentive watching"
    - form: "silkan"
      class: "n"
      field: The keeping
      gloss: "a clear-seer of the keepers, who coordinates custodial practice"
      built: [silkari, "kaan-"]
    - form: "vaan-ari"
      class: "n"
      field: The keeping
      gloss: "right tending, the care of one's own part of the whole"
      built: ["vaan-", "ari-"]
    - form: "sari-sul"
      class: "n"
      field: The keeping
      gloss: "a tending-stone, the work of a lineage village"
      built: ["sari-", "sul-"]
    - form: "kaan-sul"
      class: "n"
      field: The keeping
      gloss: "a held stone, a piece of the substance small enough to carry"
      built: ["kaan-", "sul-"]
    - form: "itha-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "still, at rest"
    - form: "vanu-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "water"
      concept: water
    - {form: "koa-", class: stem, field: "Water, stone and growing things", gloss: "deep"}
    - {form: "manu-", class: stem, field: "Water, stone and growing things", gloss: "root"}
    - {form: "thei-", class: stem, field: "Water, stone and growing things", gloss: "bright"}
    - {form: "luori-", class: stem, field: "Water, stone and growing things", gloss: "canopy"}
    - {form: "rei-", class: stem, field: "Water, stone and growing things", gloss: "old"}
    - {form: "luvao-", class: stem, field: "Water, stone and growing things", gloss: "vine"}
    - form: "nao-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "green"
      concept: green
    - {form: "thuri-", class: stem, field: "Water, stone and growing things", gloss: "wind"}
    - form: "lua-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "dawn, the first light"
    - {form: "oli-", class: stem, field: "Water, stone and growing things", gloss: "star"}
    - form: "vail-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "a gleam, light given back"
    - form: "kalo-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "ember, a fire kept low"
    - {form: "liru-", class: stem, field: "Water, stone and growing things", gloss: "reed"}
    - form: "ilo-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "a door, an opening that is kept"
      concept: door
    - form: "nalu-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "the mouth of a river"
    - form: "rith-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "to flow, of water"
    - form: "kula-"
      class: stem
      field: "Water, stone and growing things"
      gloss: "to flow round, to give way and go on"
    - {form: "thua-", class: stem, field: "Water, stone and growing things", gloss: "swift"}
    - form: ithavanu
      class: "n"
      field: "Water, stone and growing things"
      gloss: "still water"
      built: ["itha-", "vanu-"]
    - form: koamanu
      class: "n"
      field: "Water, stone and growing things"
      gloss: "a deep root"
      built: ["koa-", "manu-"]
    - form: theiluori
      class: "n"
      field: "Water, stone and growing things"
      gloss: "a bright canopy"
      built: ["thei-", "luori-"]
    - form: reiluvao
      class: "n"
      field: "Water, stone and growing things"
      gloss: "an old vine"
      built: ["rei-", "luvao-"]
    - form: naothuri
      class: "n"
      field: "Water, stone and growing things"
      gloss: "a green wind"
      built: ["nao-", "thuri-"]
    - {form: rithan, class: v, field: "Water, stone and growing things", gloss: "to flow"}
    - form: thuanei
      class: adj
      field: "Water, stone and growing things"
      gloss: "swift, the swift one"
      built: ["thua-", "-nei"]
      concept: fast
    - form: koruvei
      class: adj
      field: "Water, stone and growing things"
      gloss: "clear"
      concept: clear-appearance
    - form: manei
      class: "n"
      field: People and the house
      gloss: "a person, people"
      concept: [person, people, human]
    - form: ia
      class: part
      field: People and the house
      gloss: "of, marking the one a thing belongs to"
    - form: "thavo-"
      class: stem
      field: People and the house
      gloss: "to walk beside, to guard on the road"
    - form: "ilu-"
      class: stem
      field: People and the house
      gloss: "to set down exactly, to write"
    - {form: "thili-", class: stem, field: People and the house, gloss: "to count, to reckon"}
    - form: "ialo-"
      class: stem
      field: People and the house
      gloss: "to gainsay, to say a thing is not so"
    - form: kulanei
      class: "n"
      field: People and the house
      gloss: "one who flows, a given name"
      built: ["kula-", "-nei"]
    - form: olithinei
      class: "n"
      field: People and the house
      gloss: "a star-reckoner, one who counts the stars"
      built: ["oli-", "thili-", "-nei"]
    - form: ialonei
      class: "n"
      field: People and the house
      gloss: "a gainsayer, one who says a thing is not so"
      built: ["ialo-", "-nei"]
    - form: silanu
      class: v
      gloss: to see; to look at; to notice something entering one’s sight
      source: {kind: coined}
      field: Senses and feelings
      concept: [see-verb, look, notice]
    - form: silarei
      class: n
      gloss: a sight; the visible appearance presented by someone or something
      source: {kind: coined}
      field: Senses and feelings
      concept: [see-noun, appearance]
    - form: niruei
      class: v
      gloss: to hear an audible sound
      source: {kind: coined}
      field: Senses and feelings
      concept: hear-verb
    - form: narao
      class: n
      gloss: an audible sound
      source: {kind: coined}
      field: Senses and feelings
      concept: hear-noun
    - form: mularei
      class: v
      gloss: to smell; to perceive an odor
      source: {kind: coined}
      field: Senses and feelings
      concept: smell-verb
    - form: mulanu
      class: n
      gloss: a smell; a scent
      source: {kind: coined}
      field: Senses and feelings
      concept: smell-noun
    - form: minorei
      class: v
      gloss: to taste; to perceive flavor
      source: {kind: coined}
      field: Senses and feelings
      concept: taste-verb
    - form: minao
      class: n
      gloss: a taste; a flavor
      source: {kind: coined}
      field: Senses and feelings
      concept: taste-noun
    - form: valurei
      class: v
      gloss: to touch something with the hand
      source: {kind: coined}
      field: Senses and feelings
      concept: touch-verb
    - form: valiroa
      class: n
      gloss: a touch; an instance of bodily contact
      source: {kind: coined}
      field: Senses and feelings
      concept: touch-noun
    - form: silorei
      class: v
      gloss: to watch; to keep observing attentively
      source: {kind: coined}
      field: Senses and feelings
      concept: watch
    - form: silovei
      class: adj
      gloss: visible; available to sight
      source: {kind: coined}
      field: Senses and feelings
      concept: visible
    - form: niravei
      class: v
      gloss: to listen; to attend to a sound
      source: {kind: coined}
      field: Senses and feelings
      concept: listen
    - form: nurakao
      class: n
      gloss: noise; intrusive or irregular sound
      source: {kind: coined}
      field: Senses and feelings
      concept: noise
    - form: naruei
      class: n
      gloss: a speaking or singing voice
      source: {kind: coined}
      field: Senses and feelings
      concept: voice
    - form: narua
      class: adj
      gloss: loud; producing much sound
      source: {kind: coined}
      field: Senses and feelings
      concept: loud
    - form: nirei
      class: adj
      gloss: quiet; making little sound
      source: {kind: coined}
      field: Senses and feelings
      concept: quiet
    - form: mivarei
      class: adj
      gloss: sweet in taste
      source: {kind: coined}
      field: Senses and feelings
      concept: sweet
    - form: muvarei
      class: adj
      gloss: sour in taste
      source: {kind: coined}
      field: Senses and feelings
      concept: sour
    - form: suvarei
      class: adj
      gloss: bitter in taste
      source: {kind: coined}
      field: Senses and feelings
      concept: bitter
    - form: saloa
      class: adj
      gloss: salty in taste
      source: {kind: coined}
      field: Senses and feelings
      concept: salty
    - form: vanirei
      class: v
      gloss: to experience a bodily sensation
      source: {kind: coined}
      field: Senses and feelings
      concept: feel-verb
    - form: vanirao
      class: n
      gloss: a bodily sensation
      source: {kind: coined}
      field: Senses and feelings
      concept: sensation
    - form: liroa
      class: adj
      gloss: smooth to the touch
      source: {kind: coined}
      field: Senses and feelings
      concept: smooth
    - form: karovei
      class: adj
      gloss: rough to the touch
      source: {kind: coined}
      field: Senses and feelings
      concept: rough
    - form: miluei
      class: adj
      gloss: soft to the touch
      source: {kind: coined}
      field: Senses and feelings
      concept: soft
    - form: kavaroa
      class: adj
      gloss: hard; firm rather than soft
      source: {kind: coined}
      field: Senses and feelings
      concept: hard-texture
    - form: siranu
      class: v
      gloss: to perceive through a sense
      source: {kind: coined}
      field: Senses and feelings
      concept: perceive
    - form: siravei
      class: v
      gloss: to recognize someone or something as previously known
      source: {kind: coined}
      field: Senses and feelings
      concept: recognize
    - form: siralo
      class: v
      gloss: to seem; to present an appearance without asserting its truth
      source: {kind: coined}
      field: Senses and feelings
      concept: seem
    - form: ni
      class: pron
      gloss: I; me, the speaker
      source: {kind: coined}
      field: Ordinary life and speech
      concept: i
    - form: vi
      class: pron
      gloss: you, the person or people addressed
      source: {kind: coined}
      field: Ordinary life and speech
      concept: you-reference
    - form: mi
      class: pron
      gloss: the previously identified person, thing or group; gender and number are supplied by context
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [he, she, it, they]
    - form: narei
      class: pron
      gloss: we; us, the speaker with other people
      source: {kind: coined}
      field: Ordinary life and speech
      concept: we
    - form: nia
      class: pron
      gloss: oneself; the same participant as the subject of the clause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: self
    - form: sai
      class: dem
      gloss: this or these, close to the speaker; number comes from context
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [this, these]
    - form: sao
      class: dem
      gloss: that or those, apart from the speaker; number comes from context
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [that, those]
    - form: nu
      class: part
      gloss: no; not, denying the following predicate or expression
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [no, not]
    - form: lei
      class: part
      gloss: yes; an affirmative answer
      source: {kind: coined}
      field: Ordinary life and speech
      concept: yes
    - form: a
      class: part
      gloss: to; toward, followed by a destination or recipient
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [to, toward]
    - form: ki
      class: part
      gloss: with, followed by a companion, accompanying thing or the instrument used in the cited action
      source: {kind: coined}
      field: Ordinary life and speech
    - form: san
      class: part
      gloss: without, followed by what is absent
      source: {kind: coined}
      field: Ordinary life and speech
    - form: ir
      class: part
      gloss: in; at, followed by a containing place or location
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [in, at]
    - form: ur
      class: part
      gloss: on, followed by the supporting surface
      source: {kind: coined}
      field: Ordinary life and speech
      concept: on
    - form: tha
      class: part
      gloss: from, followed by an origin or source
      source: {kind: coined}
      field: Ordinary life and speech
      concept: from
    - form: lo
      class: num
      gloss: all; every member of the relevant set
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [all, every]
    - form: lanu
      class: num
      gloss: some; an unspecified positive number or amount
      source: {kind: coined}
      field: Ordinary life and speech
      concept: some
    - form: nurei
      class: num
      gloss: zero; no members or amount
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [none, zero]
    - form: luei
      class: num
      gloss: many when counting things; much when measuring a substance
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [many, much]
    - form: nivei
      class: num
      gloss: few when counting things; little when measuring a substance
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [few, little-quantity]
    - form: savaei
      class: num
      gloss: enough for the stated purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: enough
    - form: arai
      class: part
      gloss: any, allowing a free choice from the relevant set
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vei
      class: adv
      gloss: very; to a high degree
      source: {kind: coined}
      field: Ordinary life and speech
      concept: very
    - form: vaei
      class: v
      gloss: to be; the copula relating a subject to an identity or quality
      source: {kind: coined}
      field: Ordinary life and speech
      concept: be
    - form: larei
      class: adj
      gloss: good; desirable or beneficial in the relevant respect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: good
    - form: nurai
      class: adj
      gloss: bad; harmful or undesirable in the relevant respect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bad
    - form: kaorei
      class: adj
      gloss: big; great in physical extent or, with a feeling, in intensity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: big
    - form: nival
      class: adj
      gloss: small in extent or intensity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: small
    - form: nu silovei
      class: adj
      gloss: invisible; not available to sight
      source: {kind: coined}
      field: Senses and feelings
      concept: invisible
    - form: narao nurei
      class: n
      gloss: silence; no audible sound in the place being discussed
      source: {kind: coined}
      field: Senses and feelings
      concept: silence
    - form: mulanu larei
      class: n
      gloss: a pleasant scent
      source: {kind: coined}
      field: Ordinary life and speech
    - form: mulanu nurai
      class: n
      gloss: an unpleasant scent
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vaarei mi mulanu larei
      class: v
      gloss: that person or thing has a pleasant scent; replace mi with the named subject after vaarei
      source: {kind: coined}
      field: Senses and feelings
      concept: fragrant
    - form: vaarei mi mulanu nurai
      class: v
      gloss: that person or thing has an unpleasant smell; replace mi with the named subject after vaarei
      source: {kind: coined}
      field: Senses and feelings
      concept: foul
    - form: kurari
      class: n
      gloss: anger
      source: {kind: coined}
      field: Senses and feelings
      concept: anger
    - form: niralo
      class: n
      gloss: envy; painful discontent at another’s advantage, joined to wishing it for oneself
      source: {kind: coined}
      field: Senses and feelings
      concept: envy
    - form: luivao
      class: n
      gloss: hope; desire joined to an expectation of a possible good outcome
      source: {kind: coined}
      field: Senses and feelings
      concept: hope
    - form: maravei
      class: n
      gloss: pride; pleased regard for one’s own standing or achievement
      source: {kind: coined}
      field: Senses and feelings
      concept: pride
    - form: navuroa
      class: n
      gloss: lust; intense sexual desire
      source: {kind: coined}
      field: Senses and feelings
      concept: lust
    - form: nilua
      class: n
      gloss: joy; a glad emotion
      source: {kind: coined}
      field: Senses and feelings
      concept: joy
    - form: nalarei
      class: n
      gloss: happiness; sustained gladness in one’s life
      source: {kind: coined}
      field: Senses and feelings
      concept: happiness
    - form: milaroa
      class: n
      gloss: pleasure; an agreeable experience
      source: {kind: coined}
      field: Senses and feelings
      concept: pleasure
    - form: nualei
      class: n
      gloss: contentment; being at ease with what one has
      source: {kind: coined}
      field: Senses and feelings
      concept: contentment
    - form: larovia
      class: n
      gloss: gratitude; thankful regard for a benefit received
      source: {kind: coined}
      field: Senses and feelings
      concept: gratitude
    - form: thalorei
      class: n
      gloss: admiration; appreciative regard for someone’s qualities or work
      source: {kind: coined}
      field: Senses and feelings
      concept: admiration
    - form: varuari
      class: n
      gloss: trust; reliance on someone’s truthfulness, care or ability
      source: {kind: coined}
      field: Senses and feelings
      concept: trust
    - form: karivao
      class: n
      gloss: courage; acting despite fear
      source: {kind: coined}
      field: Senses and feelings
      concept: courage
    - form: nularoa
      class: n
      gloss: hatred; sustained intense aversion
      source: {kind: coined}
      field: Senses and feelings
      concept: hatred
    - form: nalovei
      class: n
      gloss: jealousy; fear or resentment of losing a valued relationship to a rival
      source: {kind: coined}
      field: Senses and feelings
      concept: jealousy
    - form: nurila
      class: n
      gloss: fear
      source: {kind: coined}
      field: Senses and feelings
      concept: fear
    - form: naloa
      class: n
      gloss: sadness
      source: {kind: coined}
      field: Senses and feelings
      concept: sadness
    - form: naluei
      class: n
      gloss: shame; embarrassed distress at one’s exposure, conduct or standing before others
      source: {kind: coined}
      field: Senses and feelings
      concept: [shame, embarrassment]
    - form: naloari
      class: n
      gloss: felt guilt about one’s own wrongdoing, rather than the wrong act itself
      source: {kind: coined}
      field: Senses and feelings
      concept: guilt
    - form: narilia
      class: n
      gloss:
        - compassion; concern for another’s suffering and a wish to relieve it
        - pity; felt sorrow at another’s suffering or misfortune
        - sympathy; sharing or understanding another’s feeling, including joy as well as distress
      source: {kind: coined}
      field: Senses and feelings
      concept: [compassion, pity, sympathy]
    - form: sularei
      class: n
      gloss: forgiveness; relinquishing a grievance against someone
      source: {kind: coined}
      field: Senses and feelings
      concept: forgiveness
    - form: morali
      class: n
      gloss: desire; wanting something
      source: {kind: coined}
      field: Senses and feelings
      concept: desire
    - form: narilo
      class: n
      gloss: confusion; inability to make sense of what is happening
      source: {kind: coined}
      field: Senses and feelings
      concept: confusion
    - form: viralo
      class: n
      gloss: doubt; uncertainty about a claim
      source: {kind: coined}
      field: Senses and feelings
      concept: doubt
    - form: varalo
      class: n
      gloss: subjective certainty; a settled conviction that may nevertheless be false
      source: {kind: coined}
      field: Senses and feelings
      concept: certainty
    - form: virei
      class: n
      gloss: confidence in one’s own ability to act or succeed
      source: {kind: coined}
      field: Senses and feelings
      concept: confidence
    - form: varilia
      class: n
      gloss: a belief; something held to be true
      source: {kind: coined}
      field: Senses and feelings
      concept: belief
    - form: savaorei
      class: n
      gloss: surprise at an unexpected occurrence
      source: {kind: coined}
      field: Senses and feelings
      concept: surprise
    - form: nuvarei
      class: n
      gloss: boredom; weary lack of interest
      source: {kind: coined}
      field: Senses and feelings
      concept: boredom
    - form: ravaorei
      class: n
      gloss: anticipation; looking forward mentally to what is coming
      source: {kind: coined}
      field: Senses and feelings
      concept: anticipation
    - form: nilari
      class: n
      gloss: affection; warm regard for someone
      source: {kind: coined}
      field: Senses and feelings
      concept: affection
    - form: marovei
      class: n
      gloss: attraction; being drawn to a person
      source: {kind: coined}
      field: Senses and feelings
      concept: attraction
    - form: lalarei
      class: n
      gloss: intimacy; close personal familiarity and openness
      source: {kind: coined}
      field: Senses and feelings
      concept: intimacy
    - form: thariloa
      class: n
      gloss: loyal devotion to a person or undertaking
      source: {kind: coined}
      field: Senses and feelings
      concept: [loyalty, devotion]
    - form: vaarei
      class: v
      gloss: to hold; to keep; to have in one’s possession; with a named feeling, to harbor that feeling
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [hold, have]
    - form: siloari
      class: n
      gloss: evidence or proof establishing a claim
      source: {kind: coined}
      field: Ordinary life and speech
    - form: kurari kaorei
      class: n
      gloss: wrath; anger of great intensity
      source: {kind: coined}
      field: Senses and feelings
      concept: wrath
    - form: nurila kaorei
      class: n
      gloss: terror; fear of great intensity
      source: {kind: coined}
      field: Senses and feelings
      concept: terror
    - form: morali varuei
      class: n
      gloss: greed; desire beyond a fitting share, including desire for wealth or standing
      source: {kind: coined}
      field: Senses and feelings
      concept: greed
    - form: mararei
      class: v
      gloss: to boast; to speak with inflated praise of oneself
      source: {kind: coined}
      field: Senses and feelings
      concept: boasting
    - form: luivao nurei
      class: n
      gloss: despair; the felt absence of any hope
      source: {kind: coined}
      field: Senses and feelings
      concept: despair
    - form: nularei
      class: n
      gloss: an enemy; someone opposed with hostility
      source: {kind: coined}
      field: Ordinary life and speech
      concept: enemy
    - form: thavarei
      class: n
      gloss: a friend; also a companion sharing company or an activity, including company without close friendship
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [friend, companion]
    - form: mavarei
      class: n
      gloss: kin; a person related by recognized family ties
      source: {kind: coined}
      field: Ordinary life and speech
      concept: kin
    - form: maorei
      class: n
      gloss: a beloved romantic partner
      source: {kind: coined}
      field: Ordinary life and speech
    - form: nilari a maorei
      class: n
      gloss: romantic love directed toward a beloved partner; distinct from sexual lust alone
      source: {kind: coined}
      field: Senses and feelings
      concept: love-eros
    - form: nilari a thavarei
      class: n
      gloss: friendship love; affection directed toward a friend
      source: {kind: coined}
      field: Senses and feelings
      concept: love-philia
    - form: nilari a mavarei
      class: n
      gloss: family love; affection directed toward one’s kin
      source: {kind: coined}
      field: Senses and feelings
      concept: love-storge
    - form: nilari a manei lo san savalo
      class: n
      gloss: selfless love toward all people, without seeking a return or reward
      source: {kind: coined}
      field: Senses and feelings
      concept: love-agape
    - form: savalo
      class: n
      gloss: a return benefit; a reward received for something done
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vaei ni ki thavarei
      class: v
      gloss: I share company with a companion; ni may be replaced by the actual person after vaei, and companionship does not require close friendship
      source: {kind: coined}
      field: Senses and feelings
      concept: companionship
    - form: nularoa a nularei
      class: n
      gloss: enmity; hostility directed toward an enemy
      source: {kind: coined}
      field: Senses and feelings
      concept: enmity
    - form: naralo
      class: n
      gloss: a loss; the loss of someone or something valued
      source: {kind: coined}
      field: Ordinary life and speech
    - form: thoralo
      class: n
      gloss: an act; something someone does
      source: {kind: coined}
      field: Ordinary life and speech
    - form: navarei
      class: n
      gloss: a barrier or obstruction, physical or figurative
      source: {kind: coined}
      field: Ordinary life and speech
      concept: barrier
    - form: vuranei
      class: adj
      gloss: complete; fulfilled, with nothing required left undone
      source: {kind: coined}
      field: Ordinary life and speech
      concept: complete
    - form: rualei
      class: adj
      gloss: modest in one’s claims or assessment of oneself
      source: {kind: coined}
      field: Senses and feelings
      concept: humility
    - form: soranei
      class: adj
      gloss: reverent; showing deep respect toward someone or something
      source: {kind: coined}
      field: Senses and feelings
      concept: reverence
    - form: naloa ia naralo
      class: n
      gloss: grief; sorrow over a valued loss, especially a death
      source: {kind: coined}
      field: Senses and feelings
      concept: grief
    - form: naloa ia thoralo ia ni
      class: n
      gloss: regret; sorrow about an act of one’s own
      source: {kind: coined}
      field: Senses and feelings
      concept: regret
    - form: morali vuranei
      class: n
      gloss: the feeling of satisfaction when one’s desire is fulfilled
      source: {kind: coined}
      field: Senses and feelings
      concept: satisfaction
    - form: naloa ia morali ki navarei
      class: n
      gloss: frustration; distressed desire encountering an obstruction
      source: {kind: coined}
      field: Senses and feelings
      concept: frustration
    - form: naloa ia luivao
      class: n
      gloss: disappointment; sadness when a hoped-for outcome fails
      source: {kind: coined}
      field: Senses and feelings
      concept: disappointment
    - form: vaarei ni varilia san siloari
      class: v
      gloss: I hold to a belief without proof; ni may be replaced by the actual believer after vaarei; a description of committed belief rather than a claim about the island’s observed balance
      source: {kind: coined}
      field: Senses and feelings
      concept: faith
    - form: morali ia sirei
      class: n
      gloss: curiosity; a desire for knowledge
      source: {kind: coined}
      field: Senses and feelings
      concept: curiosity
    - form: kurari ia naralo
      class: n
      gloss: resentment; anger held over a perceived loss or injury
      source: {kind: coined}
      field: Senses and feelings
      concept: resentment
    - form: nularui
      class: n
      gloss: contempt; aversion joined to a judgment that its object is beneath regard
      source: {kind: coined}
      field: Senses and feelings
      concept: contempt
    - form: thalorei ki nurila
      class: n
      gloss: awe; admiration mingled with fear or overwhelming wonder
      source: {kind: coined}
      field: Senses and feelings
      concept: awe
    - form: koranu
      class: n
      gloss: the head
      source: {kind: coined}
      field: Ordinary life and speech
      concept: head
    - form: niruvei
      class: n
      gloss: the hair
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hair
    - form: silao
      class: n
      gloss: the face
      source: {kind: coined}
      field: Ordinary life and speech
      concept: face
    - form: siluei
      class: n
      gloss: the eye
      source: {kind: coined}
      field: Ordinary life and speech
      concept: eye
    - form: niralu
      class: n
      gloss: the ear
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ear
    - form: mulua
      class: n
      gloss: the nose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nose
    - form: minaru
      class: n
      gloss: the mouth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: mouth
    - form: minuril
      class: n
      gloss: the lip
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lip
    - form: karanu
      class: n
      gloss: the tooth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tooth
    - form: lirei
      class: n
      gloss: the tongue
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tongue
    - form: naranu
      class: n
      gloss: the neck
      source: {kind: coined}
      field: Ordinary life and speech
      concept: neck
    - form: varanu
      class: n
      gloss: the shoulder
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shoulder
    - form: valanu
      class: n
      gloss: the arm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: arm
    - form: valuri
      class: n
      gloss: the elbow
      source: {kind: coined}
      field: Ordinary life and speech
      concept: elbow
    - form: valua
      class: n
      gloss: the hand
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hand
    - form: valinu
      class: n
      gloss: the finger
      source: {kind: coined}
      field: Ordinary life and speech
      concept: finger
    - form: kanurei
      class: n
      gloss: the fingernail
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nail
    - form: maranu
      class: n
      gloss: the chest
      source: {kind: coined}
      field: Ordinary life and speech
      concept: chest
    - form: milanu
      class: n
      gloss: the breast
      source: {kind: coined}
      field: Ordinary life and speech
      concept: breast
    - form: noruei
      class: n
      gloss: the heart
      source: {kind: coined}
      field: Senses and feelings
      concept: heart
    - form: manuroa
      class: n
      gloss: the belly
      source: {kind: coined}
      field: Ordinary life and speech
      concept: belly
    - form: roranu
      class: n
      gloss: the back
      source: {kind: coined}
      field: Ordinary life and speech
      concept: back
    - form: laranu
      class: n
      gloss: the hip
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hip
    - form: thavaru
      class: n
      gloss: the leg
      source: {kind: coined}
      field: Ordinary life and speech
      concept: leg
    - form: thavirei
      class: n
      gloss: the knee
      source: {kind: coined}
      field: Ordinary life and speech
      concept: knee
    - form: thavua
      class: n
      gloss: the foot
      source: {kind: coined}
      field: Ordinary life and speech
      concept: foot
    - form: thavinu
      class: n
      gloss: the toe
      source: {kind: coined}
      field: Ordinary life and speech
      concept: toe
    - form: salanu
      class: n
      gloss: the skin
      source: {kind: coined}
      field: Ordinary life and speech
      concept: skin
    - form: karuei
      class: n
      gloss: the bone
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bone
    - form: vanaru
      class: n
      gloss: blood
      source: {kind: coined}
      field: Ordinary life and speech
      concept: blood
    - form: miranu
      class: n
      gloss: flesh
      source: {kind: coined}
      field: Ordinary life and speech
      concept: flesh
    - form: korarei
      class: n
      gloss: forehead
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forehead
    - form: minurei
      class: n
      gloss: jaw
      source: {kind: coined}
      field: Ordinary life and speech
      concept: jaw
    - form: minuloa
      class: n
      gloss: chin
      source: {kind: coined}
      field: Ordinary life and speech
      concept: chin
    - form: silurua
      class: n
      gloss: cheek
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cheek
    - form: narurei
      class: n
      gloss: throat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: throat
    - form: manurei
      class: n
      gloss: stomach
      source: {kind: coined}
      field: Ordinary life and speech
      concept: stomach
    - form: manal
      class: n
      gloss: waist
      source: {kind: coined}
      field: Ordinary life and speech
      concept: waist
    - form: rorurei
      class: n
      gloss: spine
      source: {kind: coined}
      field: Ordinary life and speech
      concept: spine
    - form: rorua
      class: n
      gloss: buttock
      source: {kind: coined}
      field: Ordinary life and speech
      concept: buttock
    - form: valun
      class: n
      gloss: wrist
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wrist
    - form: valora
      class: n
      gloss: palm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: palm
    - form: valano
      class: n
      gloss: thumb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thumb
    - form: thavarua
      class: n
      gloss: thigh
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thigh
    - form: thavun
      class: n
      gloss: ankle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ankle
    - form: thavuroa
      class: n
      gloss: heel
      source: {kind: coined}
      field: Ordinary life and speech
      concept: heel
    - form: thavora
      class: n
      gloss: sole
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sole
    - form: thavanurei
      class: n
      gloss: toenail
      source: {kind: coined}
      field: Ordinary life and speech
      concept: toenail
    - form: miruei
      class: n
      gloss: muscle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: muscle
    - form: miruloa
      class: n
      gloss: fat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fat
    - form: vanorei
      class: n
      gloss: sweat (noun)
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sweat
    - form: silavanu
      class: n
      gloss: tears
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tears
    - form: minavanu
      class: n
      gloss: saliva
      source: {kind: coined}
      field: Ordinary life and speech
      concept: saliva
    - form: korunao
      class: n
      gloss: brain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: brain
    - form: niranu
      class: n
      gloss: lung
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lung
    - form: marurei
      class: n
      gloss: liver
      source: {kind: coined}
      field: Ordinary life and speech
      concept: liver
    - form: manunei
      class: n
      gloss: kidney
      source: {kind: coined}
      field: Ordinary life and speech
      concept: kidney
    - form: manuloa
      class: n
      gloss: intestine
      source: {kind: coined}
      field: Ordinary life and speech
      concept: intestine
    - form: malanu
      class: n
      gloss: genitals
      source: {kind: coined}
      field: Ordinary life and speech
      concept: genitals
    - form: maraloa
      class: n
      gloss: womb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: womb
    - form: malurei
      class: n
      gloss: penis
      source: {kind: coined}
      field: Ordinary life and speech
      concept: penis
    - form: malarua
      class: n
      gloss: vagina
      source: {kind: coined}
      field: Ordinary life and speech
      concept: vagina
    - form: malun
      class: n
      gloss: testicle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: testicle
    - form: milua
      class: n
      gloss: food; something to eat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: food
    - form: minu
      class: v
      gloss: to eat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: eat
    - form: vanuil
      class: n
      gloss: a drink; a liquid intended for drinking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: drink-noun
    - form: vanuvei
      class: v
      gloss: to drink
      source: {kind: coined}
      field: Ordinary life and speech
      concept: drink-verb
    - form: vanuei
      class: n
      gloss: water, without restriction to a still pool
      source: {kind: coined}
      field: Ordinary life and speech
      concept: water
    - form: nirao
      class: n
      gloss: air
      source: {kind: coined}
      field: Ordinary life and speech
      concept: air
    - form: nirarei
      class: n
      gloss: a breath; air drawn in or expelled in breathing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: breath
    - form: niruvi
      class: v
      gloss: to breathe
      source: {kind: coined}
      field: Ordinary life and speech
      concept: breathe
    - form: lurano
      class: n
      gloss: sleep
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sleep-noun
    - form: luranei
      class: v
      gloss: to sleep
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sleep-verb
    - form: vanuno
      class: n
      gloss: urine
      source: {kind: coined}
      field: Ordinary life and speech
      concept: urine
    - form: vanunao
      class: v
      gloss: to urinate
      source: {kind: coined}
      field: Ordinary life and speech
      concept: urinate
    - form: murao
      class: n
      gloss: dung; feces
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dung
    - form: muranei
      class: v
      gloss: to defecate
      source: {kind: coined}
      field: Ordinary life and speech
      concept: defecate
    - form: kalarei
      class: n
      gloss: heat; warmth, a moderate degree of heat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [warmth, heat]
    - form: salarei
      class: n
      gloss: shelter from exposure or danger
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shelter
    - form: minol
      class: n
      gloss: hunger
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hunger
    - form: vanol
      class: n
      gloss: thirst
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thirst
    - form: minovei
      class: adj
      gloss: hungry; needing food
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hungry
    - form: vanovei
      class: adj
      gloss: thirsty; needing drink
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thirsty
    - form: luravei
      class: v
      gloss: to wake from sleep
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wake
    - form: luruei
      class: adj
      gloss: awake
      source: {kind: coined}
      field: Ordinary life and speech
      concept: awake
    - form: luraroa
      class: n
      gloss: a dream during sleep
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dream
    - form: itharoa
      class: n
      gloss: rest; repose from activity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rest
    - form: thorovei
      class: adj
      gloss: tired; needing rest
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tired
    - form: kalavei
      class: adj
      gloss: warm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: warm
    - form: kalarua
      class: adj
      gloss: hot
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hot
    - form: nuravei
      class: adj
      gloss: cold in temperature; cool at a moderate degree
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [cold, cool]
    - form: nuraroa
      class: n
      gloss: cold; a low-temperature condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cold-noun
    - form: nurarei
      class: v
      gloss: to freeze; to become frozen
      source: {kind: coined}
      field: Ordinary life and speech
      concept: freeze
    - form: kalurei
      class: v
      gloss: to burn; to be consumed or injured by fire
      source: {kind: coined}
      field: Ordinary life and speech
      concept: burn
    - form: silavei
      class: adj
      gloss: healthy; hale
      source: {kind: coined}
      field: Ordinary life and speech
      concept: healthy
    - form: silaroa
      class: n
      gloss: safety; freedom from immediate danger
      source: {kind: coined}
      field: Ordinary life and speech
      concept: safety
    - form: navua
      class: n
      gloss: danger; a possibility of harm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: danger
    - form: siluari
      class: n
      gloss: protection; keeping someone or something from harm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: protection
    - form: malarei
      class: n
      gloss: sexual intercourse
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sex
    - form: malovei
      class: v
      gloss: to conceive a child
      source: {kind: coined}
      field: Ordinary life and speech
      concept: conceive
    - form: maralo
      class: n
      gloss: pregnancy; the condition of carrying a developing child
      source: {kind: coined}
      field: Ordinary life and speech
      concept: pregnancy
    - form: marovi
      class: adj
      gloss: pregnant
      source: {kind: coined}
      field: Ordinary life and speech
      concept: pregnant
    - form: mavarua
      class: n
      gloss: birth; the event of being born
      source: {kind: coined}
      field: Ordinary life and speech
      concept: birth
    - form: mavurei
      class: v
      gloss: to give birth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: give-birth
    - form: milurei
      class: v
      gloss: to nurse a child at the breast
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nurse
    - form: ruvarei
      class: v
      gloss: to grow
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grow
    - form: rivaru
      class: v
      gloss: to grow older
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [age-verb, aging]
    - form: nural
      class: n
      gloss: death; the ending of a living being’s life
      source: {kind: coined}
      field: Ordinary life and speech
      concept: death
    - form: nuravo
      class: adj
      gloss: dead
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dead
    - form: sunarei
      class: adj
      gloss: sick; ill
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sick
    - form: karavei
      class: adj
      gloss: injured; wounded
      source: {kind: coined}
      field: Ordinary life and speech
      concept: injured
    - form: karuil
      class: adj
      gloss: strong; possessing bodily strength
      source: {kind: coined}
      field: Ordinary life and speech
      concept: strong
    - form: nilarei
      class: adj
      gloss: weak; lacking bodily strength
      source: {kind: coined}
      field: Ordinary life and speech
      concept: weak
    - form: narolo
      class: v
      gloss: to suffer distress; to experience pain when the suffering is bodily
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [suffer, hurt-pain]
    - form: naraloa
      class: n
      gloss: bodily pain; an ache when the pain is continuing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [pain, ache]
    - form: karurei
      class: v
      gloss: to hurt; to cause someone bodily pain or injury
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hurt-verb
    - form: vanaruei
      class: v
      gloss: to bleed; to lose blood
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bleed
    - form: salurei
      class: v
      gloss:
        - to heal; to recover health after illness or injury
        - to repair; to restore an ordinary damaged object to a usable condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [heal, recover, repair]
    - form: sulavei
      class: adj
      gloss: alive
      source: {kind: coined}
      field: Ordinary life and speech
      concept: alive
    - form: siruei
      class: adj
      gloss: conscious; aware of one’s surroundings
      source: {kind: coined}
      field: Ordinary life and speech
      concept: conscious
    - form: maril
      class: adj
      gloss: young in age
      source: {kind: coined}
      field: Ordinary life and speech
      concept: young
    - form: reinei
      class: n
      gloss: an elder; an old person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: elder
    - form: rivaroa
      class: adj
      gloss: old in age, of a living being
      source: {kind: coined}
      field: Ordinary life and speech
      concept: old
    - form: irei niruvi
      class: v
      gloss: "to inhale; to breathe inward, with the directional adverb before the breathing verb: irei niruvi ni, I inhale"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: inhale
    - form: tharei niruvi
      class: v
      gloss: "to exhale; to breathe outward, with the directional adverb before the breathing verb: tharei niruvi ni, I exhale"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exhale
    - form: nu thunarei ni niruvi
      class: v
      gloss: I cannot breathe because the airway is blocked or breathable air is absent; replace ni with the affected person after thunarei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: suffocate
    - form: vanirei vanorei
      class: v
      gloss: to feel sweat on the body; vanirei ni vanorei means I experience the bodily sensation of sweat. This describes sensation, not production of perspiration
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vei thorovei
      class: adj
      gloss: exhausted; tired to a very high degree
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exhausted
    - form: minurila
      class: adj
      gloss: sated; physically full and satisfied after eating or drinking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sated
    - form: kalarua ki sunaroa
      class: adj
      gloss: feverish; affected by abnormally raised body temperature due to illness, conventionally hot with illness
      source: {kind: coined}
      field: Ordinary life and speech
      concept: feverish
    - form: san silarili
      class: part
      gloss: blind; without the physical faculty of sight, rather than merely not looking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: blind
    - form: san niruili
      class: part
      gloss: deaf; without the physical faculty of hearing, rather than merely not listening
      source: {kind: coined}
      field: Ordinary life and speech
      concept: deaf
    - form: thavirua
      class: adj
      gloss: lame; having a physical impairment of walking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lame
    - form: nu siruei
      class: adj
      gloss: unconscious; not aware of one’s surroundings
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unconscious
    - form: mava
      class: n
      gloss: a parent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: parent
    - form: mavua
      class: n
      gloss: a child; a young person, or someone’s offspring regardless of age
      source: {kind: coined}
      field: Ordinary life and speech
      concept: child
    - form: mavalo
      class: n
      gloss: a sibling
      source: {kind: coined}
      field: Ordinary life and speech
    - form: maaroa
      class: n
      gloss: a spouse
      source: {kind: coined}
      field: Ordinary life and speech
      concept: spouse
    - form: mavaloa
      class: n
      gloss: a family; people joined in a recognized household of kin
      source: {kind: coined}
      field: Ordinary life and speech
      concept: family
    - form: maarei
      class: n
      gloss: a lineage; a recognized line of descent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lineage
    - form: mavorei
      class: n
      gloss: an ancestor in a person’s line of descent, not a precursor
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ancestor
    - form: mavuri
      class: n
      gloss: a descendant
      source: {kind: coined}
      field: Ordinary life and speech
      concept: descendant
    - form: marai
      class: adj
      gloss: female
      source: {kind: coined}
      field: Ordinary life and speech
    - form: varai
      class: adj
      gloss: male
      source: {kind: coined}
      field: Ordinary life and speech
    - form: valari
      class: n
      gloss: a marriage; the recognized bond between spouses
      source: {kind: coined}
      field: Ordinary life and speech
      concept: marriage
    - form: valarei
      class: v
      gloss: to marry; to enter a marriage
      source: {kind: coined}
      field: Ordinary life and speech
      concept: marry
    - form: mava marai
      class: n
      gloss: a female parent; a mother
      source: {kind: coined}
      field: Ordinary life and speech
      concept: mother
    - form: mava varai
      class: n
      gloss: a male parent; a father
      source: {kind: coined}
      field: Ordinary life and speech
      concept: father
    - form: mavua varai
      class: n
      gloss: a male offspring; a son
      source: {kind: coined}
      field: Ordinary life and speech
      concept: son
    - form: mavua marai
      class: n
      gloss: a female offspring; a daughter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: daughter
    - form: mavalo varai
      class: n
      gloss: a male sibling; a brother
      source: {kind: coined}
      field: Ordinary life and speech
      concept: brother
    - form: mavalo marai
      class: n
      gloss: a female sibling; a sister
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sister
    - form: mava ia mava
      class: n
      gloss: a parent of a parent; a grandparent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grandparent
    - form: mava marai ia mava
      class: n
      gloss: a female parent of a parent; a grandmother
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grandmother
    - form: mava varai ia mava
      class: n
      gloss: a male parent of a parent; a grandfather
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grandfather
    - form: mavua ia mavua
      class: n
      gloss: an offspring of one’s offspring; a grandchild
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grandchild
    - form: mavalo varai ia mava
      class: n
      gloss: a parent’s male sibling; an uncle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: uncle
    - form: mavalo marai ia mava
      class: n
      gloss: a parent’s female sibling; an aunt
      source: {kind: coined}
      field: Ordinary life and speech
      concept: aunt
    - form: mavua ia mavalo ia mava
      class: n
      gloss: a child of a parent’s sibling; a cousin
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cousin
    - form: maaroa varai
      class: n
      gloss: a male spouse; a husband
      source: {kind: coined}
      field: Ordinary life and speech
      concept: husband
    - form: maaroa marai
      class: n
      gloss: a female spouse; a wife
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wife
    - form: mavua san mava sulavei
      class: n
      gloss: a child bereaved of living parents; not a child merely away from them
      source: {kind: coined}
      field: Ordinary life and speech
      concept: orphan
    - form: maaroa marai ia maaroa nuravo
      class: n
      gloss: a woman whose spouse has died; a widow
      source: {kind: coined}
      field: Ordinary life and speech
      concept: widow
    - form: maaroa varai ia maaroa nuravo
      class: n
      gloss: a man whose spouse has died; a widower
      source: {kind: coined}
      field: Ordinary life and speech
      concept: widower
    - form: mavua varai ia mavalo
      class: n
      gloss: a sibling’s male child; a nephew
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nephew
    - form: mavua marai ia mavalo
      class: n
      gloss: a sibling’s female child; a niece
      source: {kind: coined}
      field: Ordinary life and speech
      concept: niece
    - form: siranei
      class: n
      gloss: a stranger; someone not personally known
      source: {kind: coined}
      field: Ordinary life and speech
      concept: stranger
    - form: silunei
      class: n
      gloss: a neighbor; someone living nearby
      source: {kind: coined}
      field: Ordinary life and speech
      concept: neighbor
    - form: siluri
      class: n
      gloss: a guest received at someone’s dwelling
      source: {kind: coined}
      field: Ordinary life and speech
      concept: guest
    - form: siluron
      class: n
      gloss: a host receiving a guest
      source: {kind: coined}
      field: Ordinary life and speech
      concept: host
    - form: varil
      class: n
      gloss: a leader; someone guiding a group
      source: {kind: coined}
      field: Ordinary life and speech
      concept: leader
    - form: thavorei
      class: n
      gloss: a follower; someone following a leader
      source: {kind: coined}
      field: Ordinary life and speech
      concept: follower
    - form: saruei
      class: n
      gloss: a servant; someone serving another
      source: {kind: coined}
      field: Ordinary life and speech
      concept: servant
    - form: saralo
      class: n
      gloss: a master; someone with authority over a servant or work
      source: {kind: coined}
      field: Ordinary life and speech
      concept: master
    - form: tharilo
      class: v
      gloss: to teach someone knowledge or a skill
      source: {kind: coined}
      field: Ordinary life and speech
      concept: teach
    - form: tharilonei
      class: n
      gloss: a teacher
      source: {kind: coined}
      field: Ordinary life and speech
      concept: teacher
    - form: sirulanei
      class: n
      gloss: a student; someone learning under a teacher
      source: {kind: coined}
      field: Ordinary life and speech
      concept: student
    - form: soralo
      class: n
      gloss: a chair
      source: {kind: coined}
      field: Ordinary life and speech
      concept: chair
    - form: tharuei
      class: n
      gloss: a table
      source: {kind: coined}
      field: Ordinary life and speech
      concept: table
    - form: lural
      class: n
      gloss: a bed
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bed
    - form: salora
      class: n
      gloss: a floor
      source: {kind: coined}
      field: Ordinary life and speech
      concept: floor
    - form: silanuo
      class: n
      gloss: a wall
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wall
    - form: silaro
      class: n
      gloss: a roof
      source: {kind: coined}
      field: Ordinary life and speech
      concept: roof
    - form: silua
      class: n
      gloss: an abode; a house; a home
      source: {kind: coined}
      field: Ordinary life and speech
      concept: abode
    - form: kalao
      class: n
      gloss: fire
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fire
    - form: kalora
      class: n
      gloss: a hearth
      source: {kind: coined}
      field: Senses and feelings
      concept: hearth
    - form: ilorei
      class: n
      gloss: a door
      source: {kind: coined}
      field: Ordinary life and speech
      concept: door
    - form: karalo
      class: n
      gloss: a lock
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lock
    - form: karalun
      class: n
      gloss: a key
      source: {kind: coined}
      field: Ordinary life and speech
      concept: key
    - form: silora
      class: n
      gloss: a window
      source: {kind: coined}
      field: Ordinary life and speech
      concept: window
    - form: siloral
      class: n
      gloss: shutters
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shutters
    - form: vanaril
      class: n
      gloss: a cup
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cup
    - form: minarua
      class: n
      gloss: a bowl
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bowl
    - form: karaloa
      class: n
      gloss: a knife
      source: {kind: coined}
      field: Ordinary life and speech
      concept: knife
    - form: minarei
      class: n
      gloss: a spoon
      source: {kind: coined}
      field: Ordinary life and speech
      concept: spoon
    - form: kalanu
      class: n
      gloss: a pot
      source: {kind: coined}
      field: Ordinary life and speech
      concept: pot
    - form: theilun
      class: n
      gloss: a lamp
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lamp
    - form: malorei
      class: n
      gloss: cloth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cloth
    - form: malorua
      class: n
      gloss: clothes
      source: {kind: coined}
      field: Ordinary life and speech
      concept: clothes
    - form: siluru
      class: n
      gloss: room
      source: {kind: coined}
      field: Ordinary life and speech
      concept: room
    - form: siluroa
      class: n
      gloss: ceiling
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ceiling
    - form: sirua
      class: n
      gloss: seat
      source: {kind: coined}
      field: Ordinary life and speech
      concept: seat
    - form: siruloa
      class: n
      gloss: bench
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bench
    - form: vanal
      class: n
      gloss: jar
      source: {kind: coined}
      field: Ordinary life and speech
      concept: jar
    - form: vanaloa
      class: n
      gloss: bottle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bottle
    - form: loruei
      class: n
      gloss: basket
      source: {kind: coined}
      field: Ordinary life and speech
      concept: basket
    - form: lorua
      class: n
      gloss: bag
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bag
    - form: karalon
      class: n
      gloss: hammer
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hammer
    - form: valorei
      class: n
      gloss: rope
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rope
    - form: valaro
      class: n
      gloss: cord
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cord
    - form: maluri
      class: n
      gloss: needle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: needle
    - form: kalurua
      class: n
      gloss: flame
      source: {kind: coined}
      field: Ordinary life and speech
      concept: flame
    - form: kalunao
      class: n
      gloss: smoke
      source: {kind: coined}
      field: Ordinary life and speech
      concept: smoke
    - form: kalun
      class: n
      gloss: ash
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ash
    - form: kalor
      class: n
      gloss: coal
      source: {kind: coined}
      field: Ordinary life and speech
      concept: coal
    - form: theilor
      class: n
      gloss: torch
      source: {kind: coined}
      field: Ordinary life and speech
      concept: torch
    - form: theilur
      class: n
      gloss: candle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: candle
    - form: maloru
      class: n
      gloss: garment
      source: {kind: coined}
      field: Ordinary life and speech
      concept: garment
    - form: malorun
      class: n
      gloss: shirt
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shirt
    - form: maloruei
      class: n
      gloss: cloak
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cloak
    - form: malarun
      class: n
      gloss: belt
      source: {kind: coined}
      field: Ordinary life and speech
      concept: belt
    - form: thaval
      class: n
      gloss: shoe
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shoe
    - form: thavaloa
      class: n
      gloss: boot
      source: {kind: coined}
      field: Ordinary life and speech
      concept: boot
    - form: ilorua
      class: n
      gloss: gate
      source: {kind: coined}
      field: Ordinary life and speech
      concept: gate
    - form: luorun
      class: n
      gloss: wood
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wood
    - form: karun
      class: n
      gloss: stone; rock
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [stone, rock]
    - form: karul
      class: n
      gloss: metal
      source: {kind: coined}
      field: Ordinary life and speech
      concept: metal
    - form: mural
      class: n
      gloss: clay
      source: {kind: coined}
      field: Ordinary life and speech
      concept: clay
    - form: silun
      class: n
      gloss: leather
      source: {kind: coined}
      field: Ordinary life and speech
      concept: leather
    - form: muraloa
      class: n
      gloss: wool
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wool
    - form: valin
      class: n
      gloss: thread
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thread
    - form: morua
      class: n
      gloss: earth; land
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [earth, land]
    - form: moruei
      class: n
      gloss: soil
      source: {kind: coined}
      field: Ordinary life and speech
      concept: soil
    - form: morun
      class: n
      gloss: sand
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sand
    - form: moravanu
      class: n
      gloss: mud
      source: {kind: coined}
      field: Ordinary life and speech
      concept: mud
    - form: morul
      class: n
      gloss: dust
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dust
    - form: korua
      class: n
      gloss: mountain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: mountain
    - form: koruloa
      class: n
      gloss: hill
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hill
    - form: korarua
      class: n
      gloss: valley
      source: {kind: coined}
      field: Ordinary life and speech
      concept: valley
    - form: moravei
      class: n
      gloss: a plain; flat open land
      source: {kind: coined}
      field: Ordinary life and speech
      concept: plain-landform
    - form: luorua
      class: n
      gloss: forest
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forest
    - form: morarei
      class: n
      gloss: field
      source: {kind: coined}
      field: Ordinary life and speech
      concept: field
    - form: karuar
      class: n
      gloss: cave
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cave
    - form: ritharei
      class: n
      gloss: river
      source: {kind: coined}
      field: Ordinary life and speech
      concept: river
    - form: rithal
      class: n
      gloss: stream
      source: {kind: coined}
      field: Ordinary life and speech
      concept: stream
    - form: vanuaro
      class: n
      gloss: lake
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lake
    - form: vanuara
      class: n
      gloss: sea; ocean
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [sea, ocean]
    - form: vanuroa
      class: n
      gloss: shore
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shore
    - form: vanurai
      class: n
      gloss: rain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rain
    - form: nuravanu
      class: n
      gloss: snow
      source: {kind: coined}
      field: Ordinary life and speech
      concept: snow
    - form: nuravanei
      class: n
      gloss: ice
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ice
    - form: oranei
      class: n
      gloss: sky
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sky
    - form: theirao
      class: n
      gloss: sun
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sun
    - form: olurei
      class: n
      gloss: moon
      source: {kind: coined}
      field: Ordinary life and speech
      concept: moon
    - form: olirao
      class: n
      gloss: star
      source: {kind: coined}
      field: Ordinary life and speech
      concept: star
    - form: nuroa
      class: n
      gloss: cloud
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cloud
    - form: thuriao
      class: n
      gloss: wind
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wind
    - form: thural
      class: n
      gloss: storm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: storm
    - form: thuron
      class: n
      gloss: thunder
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thunder
    - form: theiroa
      class: n
      gloss: lightning
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lightning
    - form: luorai
      class: n
      gloss: plant
      source: {kind: coined}
      field: Ordinary life and speech
      concept: plant
    - form: luoral
      class: n
      gloss: tree
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tree
    - form: luora
      class: n
      gloss: leaf
      source: {kind: coined}
      field: Ordinary life and speech
      concept: leaf
    - form: manuari
      class: n
      gloss: root
      source: {kind: coined}
      field: Ordinary life and speech
      concept: root
    - form: luoranu
      class: n
      gloss: branch
      source: {kind: coined}
      field: Ordinary life and speech
      concept: branch
    - form: luoruei
      class: n
      gloss: flower
      source: {kind: coined}
      field: Ordinary life and speech
      concept: flower
    - form: minara
      class: n
      gloss: fruit
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fruit
    - form: luorin
      class: n
      gloss: seed
      source: {kind: coined}
      field: Senses and feelings
      concept: seed
    - form: luoralo
      class: n
      gloss: grass
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grass
    - form: sular
      class: n
      gloss: animal; beast
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [animal, beast]
    - form: sulavo
      class: n
      gloss: bird
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bird
    - form: vanular
      class: n
      gloss: fish
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fish
    - form: sulino
      class: n
      gloss: insect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: insect
    - form: sulirua
      class: n
      gloss: worm
      source: {kind: coined}
      field: Ordinary life and speech
      concept: worm
    - form: vanurei
      class: adj
      gloss: wet
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wet
    - form: noravei
      class: adj
      gloss: dry
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dry
    - form: theiari
      class: adj
      gloss: bright; giving or reflecting much light
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bright
    - form: nurol
      class: adj
      gloss: dark; lacking light
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dark
    - form: naorao
      class: adj
      gloss: green in color
      source: {kind: coined}
      field: Ordinary life and speech
      concept: green
    - form: ravao
      class: adj
      gloss: old; not new, of an object
      source: {kind: coined}
      field: Ordinary life and speech
      concept: old-object
    - form: varao
      class: adv
      gloss: still; continuing at the time in question
      source: {kind: coined}
      field: Ordinary life and speech
      concept: still
    - form: nurorei
      class: n
      gloss: the north; the northerly direction
      source: {kind: coined}
      field: Ordinary life and speech
      concept: north
    - form: kalorei
      class: n
      gloss: the south; the southerly direction
      source: {kind: coined}
      field: Ordinary life and speech
      concept: south
    - form: theiran
      class: n
      gloss: the east; the direction of sunrise
      source: {kind: coined}
      field: Ordinary life and speech
      concept: east
    - form: theivao
      class: n
      gloss: the west; the direction of sunset
      source: {kind: coined}
      field: Ordinary life and speech
      concept: west
    - form: nuroa nurei
      class: n
      gloss: zero clouds
      source: {kind: coined}
      field: Ordinary life and speech
    - form: nuroa luei
      class: n
      gloss: many clouds
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vaarei oranei nuroa nurei
      class: v
      gloss: the sky has no clouds; a complete VSO report of clear weather
      source: {kind: coined}
      field: Ordinary life and speech
      concept: clear-weather
    - form: vaarei oranei nuroa luei
      class: v
      gloss: the sky has many clouds; a complete VSO report of cloudy weather
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cloudy
    - form: irei
      class: adv
      gloss: inward; from outside toward the inside, before the verb in the cited use
      source: {kind: coined}
      field: Ordinary life and speech
    - form: tharei
      class: adv
      gloss: outward; from inside toward the outside, before the verb in the cited use
      source: {kind: coined}
      field: Ordinary life and speech
    - form: silarili
      class: n
      gloss: sight; the faculty of seeing, not a particular sight or appearance
      source: {kind: coined}
      field: Ordinary life and speech
    - form: niruili
      class: n
      gloss: hearing; the faculty of perceiving sound, not a particular sound
      source: {kind: coined}
      field: Ordinary life and speech
    - form: sunaroa
      class: n
      gloss: illness; the condition of being sick
      source: {kind: coined}
      field: Ordinary life and speech
    - form: varuei
      class: adj
      gloss: excessive; beyond a fitting, intended or sufficient limit
      source: {kind: coined}
      field: Ordinary life and speech
    - form: moralua
      class: n
      gloss: longing; persistent desire for what is absent or unattained, not restricted to a lost possession or an absent person
      source: {kind: coined}
      field: Senses and feelings
      concept: longing
    - form: unai
      class: num
      gloss: one
      source: {kind: coined}
      field: Ordinary life and speech
      concept: one
    - form: unao
      class: num
      gloss: two
      source: {kind: coined}
      field: Ordinary life and speech
      concept: two
    - form: unei
      class: num
      gloss: three
      source: {kind: coined}
      field: Ordinary life and speech
      concept: three
    - form: unua
      class: num
      gloss: four
      source: {kind: coined}
      field: Ordinary life and speech
      concept: four
    - form: unioa
      class: num
      gloss: five
      source: {kind: coined}
      field: Ordinary life and speech
      concept: five
    - form: unurei
      class: num
      gloss: six
      source: {kind: coined}
      field: Ordinary life and speech
      concept: six
    - form: unarua
      class: num
      gloss: seven
      source: {kind: coined}
      field: Ordinary life and speech
      concept: seven
    - form: unarei
      class: num
      gloss: eight
      source: {kind: coined}
      field: Ordinary life and speech
      concept: eight
    - form: unora
      class: num
      gloss: nine
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nine
    - form: unoro
      class: num
      gloss: ten
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ten
    - form: unorei
      class: num
      gloss: twenty
      source: {kind: coined}
      field: Ordinary life and speech
      concept: twenty
    - form: unoroa
      class: num
      gloss: a hundred
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hundred
    - form: unorua
      class: num
      gloss: a thousand
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thousand
    - form: surarei
      class: n
      gloss: a position; the spatial place occupied by a body or thing, also a numbered place in an ordered sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: position
    - form: vonarei
      class: n
      gloss: a thing; something referred to or considered
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thing
    - form: nuruei
      class: adj
      gloss: other; distinct from the referent already named
      source: {kind: coined}
      field: Ordinary life and speech
      concept: other
    - form: sorei
      class: part
      gloss: than; introduces the explicit standard in a comparison
      source: {kind: coined}
      field: Ordinary life and speech
      concept: than
    - form: raorei
      class: num
      gloss: more; a greater count or amount than the explicit standard introduced by sorei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: more
    - form: rirei
      class: num
      gloss: less; a smaller count or amount than the explicit standard introduced by sorei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: less
    - form: siraei
      class: num
      gloss: each; every member considered individually
      source: {kind: coined}
      field: Ordinary life and speech
      concept: each
    - form: siruao
      class: part
      gloss: from among; followed by the set from which a member is selected
      source: {kind: coined}
      field: Ordinary life and speech
    - form: sarui
      class: part
      gloss: approximately; about, before the stated quantity
      source: {kind: coined}
      field: Ordinary life and speech
    - form: sorui
      class: part
      gloss: exactly; with no approximation, before the stated quantity
      source: {kind: coined}
      field: Ordinary life and speech
    - form: naruvei
      class: part
      gloss: near; followed by the stated place, time or numerical point
      source: {kind: coined}
      field: Ordinary life and speech
      concept: near
    - form: naruvoa
      class: part
      gloss: below; followed by the stated position, level or numerical threshold
      source: {kind: coined}
      field: Ordinary life and speech
      concept: below
    - form: soraloa
      class: n
      gloss: a number; a value stating a count or position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: number
    - form: siraroa
      class: n
      gloss: an amount; a quantity, whether counted or measured
      source: {kind: coined}
      field: Ordinary life and speech
      concept: amount
    - form: thinal
      class: adj
      gloss: first; occupying position one in an ordered sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: first
    - form: thinarei
      class: adj
      gloss: second; occupying position two in an ordered sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: second
    - form: thinaroa
      class: adj
      gloss: third; occupying position three in an ordered sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: third
    - form: unaruei
      class: n
      gloss: a half; one of two equal parts of a whole
      source: {kind: coined}
      field: Ordinary life and speech
      concept: half
    - form: ir surarei unarua
      class: part
      gloss: "seventh; in position seven, with unarua replaced by the actual position number: ir surarei unarei means in position eight"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ordinal-construction
    - form: unaruo
      class: n
      gloss: a quarter; one of four equal parts of a whole
      source: {kind: coined}
      field: Ordinary life and speech
      concept: quarter
    - form: vuravei
      class: adj
      gloss: whole; complete, with no part missing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: whole
    - form: raorei sorei siraroa nuruei lo
      class: num
      gloss: most; more than all other compared amounts; replace siraroa with soraloa for compared counts
      source: {kind: coined}
      field: Ordinary life and speech
      concept: most
    - form: rirei sorei siraroa nuruei lo
      class: num
      gloss: least; less than all other compared amounts; replace siraroa with soraloa for compared counts
      source: {kind: coined}
      field: Ordinary life and speech
      concept: least
    - form: saravei
      class: adj
      gloss: equal; the same in the property, number or amount under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: equal
    - form: unao lo
      class: num
      gloss: both; all two, with the pair already identified
      source: {kind: coined}
      field: Ordinary life and speech
      concept: both
    - form: unai siruao unao
      class: num
      gloss: either; one from the two already identified
      source: {kind: coined}
      field: Ordinary life and speech
      concept: either
    - form: nurei siruao unao
      class: num
      gloss: neither; none from the two already identified
      source: {kind: coined}
      field: Ordinary life and speech
      concept: neither
    - form: sarui unoro
      class: part
      gloss: about ten; approximately ten, with unoro replaceable by the actual quantity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: about
    - form: naruvei naruvoa unoro
      class: part
      gloss: almost ten; near but below ten, the scalar number reading rather than merely near an event in time; replace unoro with the actual numerical threshold
      source: {kind: coined}
      field: Ordinary life and speech
      concept: almost
    - form: sorui unoro
      class: part
      gloss: exactly ten; ten without approximation, with unoro replaceable by the actual precise quantity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exactly
    - form: thirarei
      class: v
      gloss: to measure; to determine an amount by a standard unit
      source: {kind: coined}
      field: Ordinary life and speech
      concept: measure-verb
    - form: thilarei
      class: v
      gloss: to count; to determine how many individual things there are
      source: {kind: coined}
      field: Ordinary life and speech
      concept: count-verb
    - form: nurario
      class: adj
      gloss: black; of the darkest color
      source: {kind: coined}
      field: Ordinary life and speech
      concept: black
    - form: nirurei
      class: adj
      gloss: white; of the lightest color
      source: {kind: coined}
      field: Ordinary life and speech
      concept: white
    - form: naravei
      class: adj
      gloss: red; blood-colored
      source: {kind: coined}
      field: Ordinary life and speech
      concept: red
    - form: nararua
      class: adj
      gloss: yellow; the color of ripe pale grain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: yellow
    - form: nirarua
      class: adj
      gloss: blue; the color of a clear deep sky
      source: {kind: coined}
      field: Ordinary life and speech
      concept: blue
    - form: nurarua
      class: adj
      gloss: gray; between black and white without a strong hue
      source: {kind: coined}
      field: Ordinary life and speech
      concept: grey
    - form: nararoa
      class: adj
      gloss: brown; the color of much earth or dry wood
      source: {kind: coined}
      field: Ordinary life and speech
      concept: brown
    - form: nirovei
      class: adj
      gloss: light in color; having a high light value, distinct from emitting light
      source: {kind: coined}
      field: Ordinary life and speech
      concept: light-colour
    - form: niraroa
      class: adj
      gloss: pale; weak or washed out in color
      source: {kind: coined}
      field: Ordinary life and speech
      concept: pale
    - form: siruvei
      class: adj
      gloss: opaque; not allowing a view through the material
      source: {kind: coined}
      field: Ordinary life and speech
      concept: opaque
    - form: siruroa
      class: adj
      gloss: transparent; allowing a view through the material
      source: {kind: coined}
      field: Ordinary life and speech
      concept: transparent
    - form: theiruari
      class: adj
      gloss: shiny; reflecting conspicuous light
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shiny
    - form: theiruvei
      class: adj
      gloss: dull in appearance; lacking shine or luster
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dull-appearance
    - form: san nararo
      class: part
      gloss: plain; without a decorative pattern, used of a surface or garment
      source: {kind: coined}
      field: Ordinary life and speech
      concept: plain-pattern
    - form: narario
      class: adj
      gloss: spotted; marked with distinct spots
      source: {kind: coined}
      field: Ordinary life and speech
      concept: spotted
    - form: narariu
      class: adj
      gloss: striped; marked with parallel or repeated bands
      source: {kind: coined}
      field: Ordinary life and speech
      concept: striped
    - form: nararo
      class: n
      gloss: a pattern; a repeated or decorative arrangement of marks
      source: {kind: coined}
      field: Ordinary life and speech
    - form: thaarei
      class: v
      gloss: to go; to move away from here or toward the named destination
      source: {kind: coined}
      field: Ordinary life and speech
      concept: go
    - form: thurei
      class: v
      gloss: to come; to move toward the speaker or the stated reference point
      source: {kind: coined}
      field: Ordinary life and speech
      concept: come
    - form: mirarei
      class: v
      gloss: to give; to transfer the named thing to the recipient introduced by a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: give
    - form: miravei
      class: v
      gloss: to take; to gain hold or possession of the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: take
    - form: thorarei
      class: v
      gloss: to make; to fashion the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: make
    - form: thoravei
      class: v
      gloss: to do; to perform the named action or task, rather than necessarily make an object
      source: {kind: coined}
      field: Ordinary life and speech
      concept: do
    - form: sarei
      class: v
      gloss: to say; to state the following words or proposition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: say
    - form: sorarei
      class: v
      gloss: to speak; to use a voice or language without necessarily stating the truth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: speak
    - form: sirarei
      class: v
      gloss: to know; to have knowledge of the named thing or fact
      source: {kind: coined}
      field: Ordinary life and speech
      concept: know
    - form: sirurei
      class: v
      gloss: to think; to consider a matter or entertain a thought without asserting its truth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: think
    - form: morei
      class: v
      gloss: to want; to desire the named thing or action
      source: {kind: coined}
      field: Ordinary life and speech
      concept: want
    - form: sulorei
      class: v
      gloss: to live; to be alive or conduct one's life rather than merely occupy a dwelling
      source: {kind: coined}
      field: Ordinary life and speech
      concept: live
    - form: nurivai
      class: v
      gloss: to die; to cease living
      source: {kind: coined}
      field: Ordinary life and speech
      concept: die
    - form: thavunei
      class: v
      gloss: to walk; to travel on foot at a walking pace
      source: {kind: coined}
      field: Ordinary life and speech
      concept: walk
    - form: thavovei
      class: v
      gloss: to run; to travel on foot with running strides
      source: {kind: coined}
      field: Ordinary life and speech
      concept: run
    - form: soruvei
      class: v
      gloss: to sit; to take or maintain a sitting posture
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sit
    - form: thavurei
      class: v
      gloss: to stand; to take or maintain an upright posture on the feet
      source: {kind: coined}
      field: Ordinary life and speech
      concept: stand
    - form: lururei
      class: v
      gloss: to lie down; to lower the body into a reclining posture
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lie-down
    - form: thorurei ni vanaril a vi
      class: v
      gloss: I bring a cup to you; I carry the cup toward you as the reference destination, with vanaril and the recipient replaced as context requires
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bring
    - form: thararei
      class: v
      gloss: to put; to place the named thing at a location introduced by ir
      source: {kind: coined}
      field: Ordinary life and speech
      concept: put
    - form: siruvi
      class: v
      gloss: to find; to discover the location or presence of the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: find
    - form: siruaro
      class: v
      gloss: to lose; to cease to know where the named thing is or to cease to retain it
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lose
    - form: ilovei
      class: v
      gloss: to open; to move the named closure so access or passage is possible
      source: {kind: coined}
      field: Ordinary life and speech
      concept: open
    - form: ilurei
      class: v
      gloss: to close; to move the named closure so access or passage is shut
      source: {kind: coined}
      field: Ordinary life and speech
      concept: close
    - form: thoriva
      class: v
      gloss: to begin; to start the named action or event
      source: {kind: coined}
      field: Ordinary life and speech
      concept: begin
    - form: thururei
      class: v
      gloss: to end; to bring the named action or event to its conclusion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: end
    - form: vaei silua
      class: v
      gloss: a house exists; there is a house, a complete existential use of the copula with silua replaced by the thing whose existence is asserted
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exist
    - form: vaei vanaril ia ni
      class: v
      gloss: the cup belongs to me; the subject vanaril follows vaei and the owner follows ia; replace the cup and owner as context requires
      source: {kind: coined}
      field: Ordinary life and speech
      concept: belong
    - form: varurei
      class: v
      gloss: "to become; to enter the resulting condition stated after the subject: varurei mi silavei, that person becomes healthy"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: become
    - form: varovei
      class: v
      gloss: to remain; to stay in the stated place or condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: remain
    - form: tharurei
      class: v
      gloss: to leave; to depart from the person or place introduced by tha
      source: {kind: coined}
      field: Ordinary life and speech
      concept: leave
    - form: tharuvei
      class: v
      gloss: to arrive; to reach the destination introduced by a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: arrive
    - form: thavurua
      class: v
      gloss: to crawl; to move close to the ground using hands and knees or the body
      source: {kind: coined}
      field: Ordinary life and speech
      concept: crawl
    - form: thavorai
      class: v
      gloss: to climb; to move up the named rise or support
      source: {kind: coined}
      field: Ordinary life and speech
      concept: climb
    - form: thavurai
      class: v
      gloss: to jump; to leave the ground by pushing with the feet
      source: {kind: coined}
      field: Ordinary life and speech
      concept: jump
    - form: thavarai
      class: v
      gloss: to fall; to move downward without support
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fall
    - form: thavoroa
      class: v
      gloss: to rise; to move upward from a lower position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rise
    - form: ilarei
      class: v
      gloss: to enter; to move into the named place
      source: {kind: coined}
      field: Ordinary life and speech
      concept: enter
    - form: ilarua
      class: v
      gloss: to exit; to move out of the named place
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exit
    - form: ratharei
      class: v
      gloss: to return; to go or come back to a previous place or condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: return
    - form: thavari
      class: v
      gloss: to follow; to go after the named person or thing or adhere to the stated course
      source: {kind: coined}
      field: Ordinary life and speech
      concept: follow
    - form: thavaroa
      class: v
      gloss: to lead; to guide the named person or group
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lead
    - form: thorurei
      class: v
      gloss: to carry; to support and transport the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: carry
    - form: tharorei
      class: v
      gloss: to move; to change position or cause the named thing to change position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: move
    - form: valavei
      class: v
      gloss: to push; to exert force on the named thing away from the agent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: push
    - form: valurua
      class: v
      gloss: to pull; to exert force on the named thing toward the agent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: pull
    - form: valarua
      class: v
      gloss: to lift; to raise the named thing by exerting force
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lift
    - form: valovei
      class: v
      gloss: to drop; to let the named thing fall from one's hold
      source: {kind: coined}
      field: Ordinary life and speech
      concept: drop
    - form: valorai
      class: v
      gloss: to throw; to propel the named thing away through the air
      source: {kind: coined}
      field: Ordinary life and speech
      concept: throw
    - form: valurai
      class: v
      gloss: to catch; to receive and stop the movement of an offered, thrown or falling thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: catch
    - form: thoralua
      class: v
      gloss: to build; to assemble the named structure
      source: {kind: coined}
      field: Ordinary life and speech
      concept: build
    - form: thoralei
      class: v
      gloss: to create; to bring the named thing into being, physical or imagined
      source: {kind: coined}
      field: Ordinary life and speech
      concept: create
    - form: karorei
      class: v
      gloss: to break; to damage the named thing so continuity or operation fails
      source: {kind: coined}
      field: Ordinary life and speech
      concept: break
    - form: kararua
      class: v
      gloss: to destroy; to render the named thing unusable or beyond restoration
      source: {kind: coined}
      field: Ordinary life and speech
      concept: destroy
    - form: thoruvei
      class: v
      gloss: to change; to make or undergo a difference in form, condition or conduct
      source: {kind: coined}
      field: Ordinary life and speech
      concept: change-verb
    - form: sararei
      class: v
      gloss: to tell; to communicate the named information to the person introduced by a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tell
    - form: sararua
      class: v
      gloss: to ask; to request information or a response from the person introduced by a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ask
    - form: saruvei
      class: v
      gloss: to answer; to give a response to the named question or request
      source: {kind: coined}
      field: Ordinary life and speech
      concept: answer
    - form: sarurei
      class: v
      gloss: to call; to address or summon the named person by voice
      source: {kind: coined}
      field: Ordinary life and speech
      concept: call
    - form: sorarei ni ki naruei narua
      class: v
      gloss: I shout; I speak with a loud voice, with the voice noun naruei qualified by narua after it
      source: {kind: coined}
      field: Ordinary life and speech
      concept: shout
    - form: sorarei ni ki naruei nirei niraloa
      class: v
      gloss: I whisper; I speak with a quiet breathy unvoiced voice, with the voice noun followed by both qualities
      source: {kind: coined}
      field: Ordinary life and speech
      concept: whisper
    - form: saraloa
      class: v
      gloss: to explain; to make the named matter intelligible by stating its meaning or reasons
      source: {kind: coined}
      field: Ordinary life and speech
      concept: explain
    - form: saruroa
      class: v
      gloss: to name; the named person or thing follows the subject, and the name bestowed is introduced by a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: name-verb
    - form: varalei
      class: v
      gloss: to believe; to accept the named claim or account as true without guaranteeing its truth
      source: {kind: coined}
      field: Ordinary life and speech
      concept: believe
    - form: siraloa
      class: v
      gloss: to understand; to grasp the meaning or relations of the named matter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: understand
    - form: varivei
      class: v
      gloss: to remember; to retain or recall the named matter, not limited to trained deep memorization
      source: {kind: coined}
      field: Ordinary life and speech
      concept: remember
    - form: nuvorei
      class: v
      gloss: to forget; to cease to retain or fail to recall the named matter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forget
    - form: sirulei
      class: v
      gloss: to learn; to gain the named knowledge or skill
      source: {kind: coined}
      field: Ordinary life and speech
      concept: learn
    - form: sirario
      class: v
      gloss: to decide; to settle on a course or conclusion after considering alternatives
      source: {kind: coined}
      field: Ordinary life and speech
      concept: decide
    - form: sirolua
      class: v
      gloss: to imagine; to form a mental conception without asserting that it exists
      source: {kind: coined}
      field: Ordinary life and speech
      concept: imagine
    - form: moruvei
      class: v
      gloss: to need; to require the named thing or action for the stated condition or purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: need-verb
    - form: moralei
      class: v
      gloss: to wish; to desire a state or outcome, including one not expected to occur
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wish-verb
    - form: luivarei
      class: v
      gloss: to hope; to desire a possible outcome while allowing its uncertainty
      source: {kind: coined}
      field: Senses and feelings
      concept: hope-verb
    - form: thorirua
      class: v
      gloss: to intend; to have the named action or outcome as one's purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: intend
    - form: siraria
      class: v
      gloss: to choose; to select the named option from alternatives
      source: {kind: coined}
      field: Ordinary life and speech
      concept: choose
    - form: moravi
      class: v
      gloss: to prefer; to want the named option more than the alternative introduced by sorei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: prefer
    - form: thiruarei
      class: v
      gloss: to try; to make an effort to perform the named action, whether or not it succeeds
      source: {kind: coined}
      field: Ordinary life and speech
      concept: try
    - form: siravar
      class: v
      gloss: to search; to seek the named person or thing whose location is not yet found
      source: {kind: coined}
      field: Ordinary life and speech
      concept: search
    - form: thavurio
      class: v
      gloss: to meet; to encounter or join the named person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: meet
    - form: savarei
      class: v
      gloss: to help; to assist the named person or undertaking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: help
    - form: mirurei
      class: v
      gloss: to share; to make the named resource available with the person introduced by ki
      source: {kind: coined}
      field: Ordinary life and speech
      concept: share
    - form: mirorei
      class: v
      gloss: to trade; to exchange the named thing for another introduced by ki
      source: {kind: coined}
      field: Ordinary life and speech
      concept: trade
    - form: mirurai
      class: v
      gloss: to buy; to acquire the named thing for an agreed payment
      source: {kind: coined}
      field: Ordinary life and speech
      concept: buy
    - form: mirorua
      class: v
      gloss: to sell; to transfer the named thing for an agreed payment
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sell
    - form: varovi
      class: v
      gloss: to promise; to commit oneself to the named future action or undertaking
      source: {kind: coined}
      field: Ordinary life and speech
      concept: promise-verb
    - form: larovei
      class: v
      gloss: to thank; to express gratitude to the named person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: thank-verb
    - form: sulurei
      class: v
      gloss: to forgive; to release resentment or a claim against the named person for an acknowledged wrong, without declaring no wrong occurred
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forgive-verb
    - form: nuvoria
      class: v
      gloss: to refuse; to decline the named offer, request or action
      source: {kind: coined}
      field: Ordinary life and speech
      concept: refuse-verb
    - form: varunei
      class: v
      gloss: to agree; to assent to the named claim or course
      source: {kind: coined}
      field: Ordinary life and speech
      concept: agree-verb
    - form: karavi
      class: v
      gloss: to fight; to engage in a struggle against the named opponent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: fight
    - form: karovi
      class: v
      gloss: to hit; to strike the named person or thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hit
    - form: nuravi
      class: v
      gloss: to kill; to cause the named living being to die
      source: {kind: coined}
      field: Ordinary life and speech
      concept: kill
    - form: silarui
      class: v
      gloss: to defend; to protect the named person, thing or position against harm or attack
      source: {kind: coined}
      field: Ordinary life and speech
      concept: defend
    - form: karirei
      class: v
      gloss: to attack; to initiate force against the named target
      source: {kind: coined}
      field: Ordinary life and speech
      concept: attack
    - form: thavuria
      class: v
      gloss: to flee; to run or withdraw from danger introduced by tha
      source: {kind: coined}
      field: Ordinary life and speech
      concept: flee
    - form: sararai
      class: v
      gloss: to threaten; to signal the speaker's intention or agency to cause harm to the addressed person, rather than merely warn of danger
      source: {kind: coined}
      field: Ordinary life and speech
      concept: threaten
    - form: tharovei
      class: v
      gloss: to stop; to cease the named action or halt the named movement
      source: {kind: coined}
      field: Ordinary life and speech
      concept: stop
    - form: tharuria
      class: v
      gloss: to continue; to keep performing the named action or maintain its course
      source: {kind: coined}
      field: Ordinary life and speech
      concept: continue
    - form: varuria
      class: v
      gloss: to wait; to remain pending the stated arrival, event or opportunity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wait
    - form: thoruei
      class: v
      gloss: to happen; to occur, with the event or matter as subject
      source: {kind: coined}
      field: Ordinary life and speech
      concept: happen
    - form: thaviri
      class: v
      gloss: to kneel; to lower oneself onto one or both knees
      source: {kind: coined}
      field: Ordinary life and speech
      concept: kneel
    - form: roravei
      class: v
      gloss: to bend; to make or take a curved or angled form
      source: {kind: coined}
      field: Ordinary life and speech
      concept: bend
    - form: roruei
      class: v
      gloss: to lean; to incline the body or named thing against a support
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lean
    - form: malavei
      class: v
      gloss: to cover; to put a covering over the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cover-verb
    - form: malavui
      class: v
      gloss: to uncover; to remove a covering from the named thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: uncover
    - form: silurei
      class: v
      gloss: to hide; to keep the named thing out of sight or knowledge
      source: {kind: coined}
      field: Ordinary life and speech
      concept: hide
    - form: siluria
      class: v
      gloss: to reveal; to bring the named thing into sight or knowledge
      source: {kind: coined}
      field: Ordinary life and speech
      concept: reveal
    - form: karalei
      class: v
      gloss: to lock; to secure the named closure with a lock
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lock-verb
    - form: karalui
      class: v
      gloss: to unlock; to release the lock securing the named closure
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unlock
    - form: niraloa
      class: adj
      gloss: breathy and unvoiced; carried on breath without vocal-fold voicing in the cited whispering expression
      source: {kind: coined}
      field: Ordinary life and speech
    - form: irinei
      class: adv
      gloss: here; at the speaker’s place
      source: {kind: coined}
      field: Ordinary life and speech
      concept: here
    - form: ironao
      class: adv
      gloss: there; at the indicated place away from the speaker
      source: {kind: coined}
      field: Ordinary life and speech
      concept: there
    - form: sirana
      class: n
      gloss: a place; a location, whether occupied or empty
      source: {kind: coined}
      field: Ordinary life and speech
      concept: place-noun
    - form: siraro
      class: n
      gloss: a direction; the course toward which something points or moves
      source: {kind: coined}
      field: Ordinary life and speech
      concept: direction
    - form: sirarai
      class: n
      gloss: distance; the extent of separation between places
      source: {kind: coined}
      field: Ordinary life and speech
      concept: distance
    - form: naruvar
      class: adj
      gloss: far; separated by a large distance from the stated reference point
      source: {kind: coined}
      field: Ordinary life and speech
      concept: far
    - form: sirui
      class: part
      gloss: beside; followed by the person or thing whose side is the reference
      source: {kind: coined}
      field: Ordinary life and speech
      concept: beside
    - form: siruai
      class: part
      gloss: between; followed by the named things whose interval is the reference
      source: {kind: coined}
      field: Ordinary life and speech
      concept: between
    - form: sirurai
      class: part
      gloss: among; followed by the group surrounding or including the referent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: among
    - form: uravei
      class: part
      gloss: above; followed by the thing below the referent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: above
    - form: urarei
      class: part
      gloss: under; followed by the thing above the referent, especially its downward cover
      source: {kind: coined}
      field: Ordinary life and speech
      concept: under
    - form: urarua
      class: part
      gloss: over; followed by the thing crossed or directly below the referent
      source: {kind: coined}
      field: Ordinary life and speech
      concept: over
    - form: luraria
      class: part
      gloss: outside; followed by the named enclosure or boundary
      source: {kind: coined}
      field: Ordinary life and speech
      concept: outside
    - form: uraroa
      class: part
      gloss: beyond; followed by the named boundary or landmark
      source: {kind: coined}
      field: Ordinary life and speech
      concept: beyond
    - form: norarei
      class: part
      gloss: in front of; followed by the person or thing whose forward side is the reference
      source: {kind: coined}
      field: Ordinary life and speech
      concept: before-spatial
    - form: rorarei
      class: part
      gloss: behind; followed by the person or thing whose rear side is the reference
      source: {kind: coined}
      field: Ordinary life and speech
      concept: behind
    - form: lanorei
      class: n
      gloss: the left side or direction relative to the stated facing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: left-direction
    - form: navorei
      class: n
      gloss: the right side or direction relative to the stated facing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: right-direction
    - form: saruvi
      class: n
      gloss: the center; the middle point or region
      source: {kind: coined}
      field: Ordinary life and speech
      concept: center
    - form: uruei
      class: adv
      gloss: up; toward a higher position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: up
    - form: naruaro
      class: adv
      gloss: down; toward a lower position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: down
    - form: noravi
      class: adv
      gloss: forward; toward the front or ongoing course
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forward
    - form: roravi
      class: adv
      gloss: backward; toward the rear
      source: {kind: coined}
      field: Ordinary life and speech
      concept: backward
    - form: tharui
      class: adv
      gloss: away; to greater separation from the reference point
      source: {kind: coined}
      field: Ordinary life and speech
    - form: iravei
      class: part
      gloss: through; followed by the space or opening passed within and out of
      source: {kind: coined}
      field: Ordinary life and speech
      concept: through
    - form: ururei
      class: part
      gloss: across; followed by the area crossed from one side to the other
      source: {kind: coined}
      field: Ordinary life and speech
      concept: across
    - form: sirorei
      class: part
      gloss: around; followed by the thing surrounded or passed along its outside
      source: {kind: coined}
      field: Ordinary life and speech
      concept: around
    - form: ir sirana lanu
      class: part
      gloss: somewhere; at some unspecified place
      source: {kind: coined}
      field: Ordinary life and speech
      concept: somewhere
    - form: san sirana
      class: part
      gloss: without a place; a literal privative phrase
      source: {kind: coined}
      field: Ordinary life and speech
    - form: ir sirana lo
      class: part
      gloss: everywhere; at all places in the relevant area
      source: {kind: coined}
      field: Ordinary life and speech
      concept: everywhere
    - form: ir silua
      class: part
      gloss: inside a house; in its interior, with silua replaceable by the named enclosure
      source: {kind: coined}
      field: Ordinary life and speech
      concept: inside
    - form: tharui tha irinei
      class: adv
      gloss: away from here; moving to greater separation from the speaker's place
      source: {kind: coined}
      field: Ordinary life and speech
      concept: away
    - form: loranei
      class: n
      gloss: time; the dimension and occasions in which events occur
      source: {kind: coined}
      field: Ordinary life and speech
      concept: time
    - form: lori
      class: n
      gloss: a moment; a short point or interval of time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: moment
    - form: theianu
      class: n
      gloss: a day; a complete daily cycle or its daylight portion as context determines
      source: {kind: coined}
      field: Ordinary life and speech
      concept: day
    - form: nurolua
      class: n
      gloss: a night; the dark interval between days
      source: {kind: coined}
      field: Ordinary life and speech
      concept: night
    - form: theialo
      class: n
      gloss: a morning; the early part of a day
      source: {kind: coined}
      field: Ordinary life and speech
      concept: morning
    - form: theiaro
      class: n
      gloss: noon; the middle of the daylight period
      source: {kind: coined}
      field: Ordinary life and speech
      concept: noon
    - form: nurolao
      class: n
      gloss: an evening; the late part of a day before night
      source: {kind: coined}
      field: Ordinary life and speech
      concept: evening
    - form: nuroluo
      class: n
      gloss: midnight; the middle of the night
      source: {kind: coined}
      field: Ordinary life and speech
      concept: midnight
    - form: laruei
      class: adv
      gloss: now; at the present time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: now
    - form: larua
      class: adv
      gloss: then; at the time already indicated
      source: {kind: coined}
      field: Ordinary life and speech
      concept: then
    - form: rilanu
      class: adv
      gloss: yesterday; on the day immediately before today
      source: {kind: coined}
      field: Ordinary life and speech
      concept: yesterday
    - form: nalanu
      class: adv
      gloss: tomorrow; on the day immediately after today
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tomorrow
    - form: lirui
      class: part
      gloss: before; followed by the event or time earlier than which the main event occurs
      source: {kind: coined}
      field: Ordinary life and speech
    - form: lirua
      class: part
      gloss: after; followed by the event or time later than which the main event occurs
      source: {kind: coined}
      field: Ordinary life and speech
    - form: larui
      class: part
      gloss: during; followed by the event or time within whose duration the main event occurs
      source: {kind: coined}
      field: Ordinary life and speech
    - form: laruarei
      class: part
      gloss: until; followed by the endpoint event or time up to which a condition continues
      source: {kind: coined}
      field: Ordinary life and speech
    - form: laruaro
      class: part
      gloss: since; followed by the starting event or time from which a condition continues through the reference time
      source: {kind: coined}
      field: Ordinary life and speech
    - form: loria
      class: n
      gloss: an occasion; one occurrence of an event, not merely recurrence
      source: {kind: coined}
      field: Ordinary life and speech
    - form: minaloa
      class: n
      gloss: a meal; an occasion of eating
      source: {kind: coined}
      field: Ordinary life and speech
    - form: thoruroa
      class: n
      gloss: an end; the final boundary or stage of a thing or event
      source: {kind: coined}
      field: Ordinary life and speech
      concept: end-noun
    - form: loravei
      class: adj
      gloss: lasting a long time; long in duration rather than physical length
      source: {kind: coined}
      field: Ordinary life and speech
      concept: long-duration
    - form: loravui
      class: adj
      gloss: short in duration; brief rather than long-lasting
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [short-duration, brief-duration]
    - form: loravua
      class: adj
      gloss: lasting; continuing for a sustained time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lasting-duration
    - form: lararei
      class: adv
      gloss: again; once more, marking recurrence rather than one counted occasion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: again
    - form: laravei
      class: adv
      gloss: already; before the expected or stated reference time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: already
    - form: lararua
      class: adv
      gloss: yet; up to the reference time in a question or negated clause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: yet
    - form: lararoa
      class: adv
      gloss: soon; after a short interval from the reference time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: soon
    - form: lararui
      class: adv
      gloss: later; after the current or previously stated time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: later
    - form: larirei
      class: adv
      gloss: early; before the expected or usual time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: early
    - form: larirua
      class: adv
      gloss: late; after the expected or usual time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: late
    - form: naroa
      class: adj
      gloss: next; immediately following in the sequence
      source: {kind: coined}
      field: Ordinary life and speech
    - form: norurei
      class: adj
      gloss: last; at the end of the sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: last
    - form: loraroa
      class: n
      gloss: a season; a recurring division of a year associated with weather or activity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: season
    - form: lorianu
      class: n
      gloss: a year; one complete annual cycle
      source: {kind: coined}
      field: Ordinary life and speech
      concept: year
    - form: loriaro
      class: n
      gloss: a month; a conventional division of the year
      source: {kind: coined}
      field: Ordinary life and speech
      concept: month
    - form: luarei
      class: n
      gloss: dawn; the first light before sunrise
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dawn
    - form: luarua
      class: n
      gloss: dusk; the fading light after sunset
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dusk
    - form: theianu sai
      class: n
      gloss: today; this day, a named date rather than a tense ending
      source: {kind: coined}
      field: Ordinary life and speech
      concept: today
    - form: loranei rilarei
      class: n
      gloss: the past; time before now
      source: {kind: coined}
      field: Ordinary life and speech
      concept: past
    - form: loranei sai
      class: n
      gloss: the present; time occurring now
      source: {kind: coined}
      field: Ordinary life and speech
      concept: present
    - form: loranei naroa
      class: n
      gloss: the future; time after now
      source: {kind: coined}
      field: Ordinary life and speech
      concept: future
    - form: lirui vanurai
      class: part
      gloss: before the rain; earlier than the named rain event, with vanurai replaceable by the actual event or time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: before-time
    - form: lirua vanurai
      class: part
      gloss: after the rain; later than the named rain event, with vanurai replaceable by the actual event or time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: after
    - form: larui minaloa
      class: part
      gloss: during the meal; within the meal's duration, with minaloa replaceable by the actual event or time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [during, while]
    - form: laruarei vanurai
      class: part
      gloss: until the rain; continuing up to the named rain event, with vanurai replaceable by the endpoint event or time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: until
    - form: laruaro vanurai
      class: part
      gloss: since the rain; from the named rain event through the reference time, with vanurai replaceable by the starting event or time
      source: {kind: coined}
      field: Ordinary life and speech
      concept: since-time
    - form: ir loranei lo
      class: part
      gloss: always; at all relevant times
      source: {kind: coined}
      field: Ordinary life and speech
      concept: always
    - form: ir loria luei
      class: part
      gloss: often; on many occasions
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [often, repeatedly]
    - form: ir loria lanu
      class: part
      gloss: sometimes; on some occasions
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sometimes
    - form: ir loria nivei
      class: part
      gloss: rarely; on few occasions
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rarely
    - form: san loria
      class: part
      gloss: without an occasion; a literal privative phrase
      source: {kind: coined}
      field: Ordinary life and speech
    - form: ir loria unai
      class: part
      gloss: once; on one occasion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: once
    - form: ir loria unao
      class: part
      gloss: twice; on two occasions
      source: {kind: coined}
      field: Ordinary life and speech
      concept: twice
    - form: ir loria thinal
      class: part
      gloss: first in a sequence of events; on the first occasion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: first-sequence
    - form: ir loria naroa
      class: part
      gloss: next; on the immediately following occasion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: next
    - form: ir thoruroa
      class: part
      gloss: finally; at the ending of the sequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: finally
    - form: rilarei
      class: adj
      gloss: previous; immediately preceding the stated reference in an ordered sequence
      source: {kind: coined}
      field: Ordinary life and speech
    - form: norai
      class: pron
      gloss: who; the person whose identity is requested in the subject or object slot
      source: {kind: coined}
      field: Ordinary life and speech
    - form: norua
      class: pron
      gloss: what; the thing or matter whose identity is requested
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-what
    - form: norui
      class: pron
      gloss: which; the member selected from the already stated alternatives
      source: {kind: coined}
      field: Ordinary life and speech
    - form: norava
      class: n
      gloss: what place; the location requested in the cited where question
      source: {kind: coined}
      field: Ordinary life and speech
    - form: noravo
      class: n
      gloss: what time; the time requested in the cited when question
      source: {kind: coined}
      field: Ordinary life and speech
    - form: noraru
      class: adv
      gloss: how; in what manner, before the verb in the cited question
      source: {kind: coined}
      field: Ordinary life and speech
    - form: mirei
      class: part
      gloss: because of; introduces the named reason, not merely an intended goal
      source: {kind: coined}
      field: Ordinary life and speech
    - form: thori
      class: part
      gloss: for the purpose of; introduces the named intended outcome
      source: {kind: coined}
      field: Ordinary life and speech
      concept: for-purpose
    - form: ia ni
      class: part
      gloss: "my; mine; of me, after the possessed thing: vanaril ia ni, my cup"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: my
    - form: ia vi
      class: part
      gloss: "your; yours; of you, after the possessed thing: vanaril ia vi, your cup"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: your
    - form: ia narei
      class: part
      gloss: "our; ours; of us, after the possessed thing: vanaril ia narei, our cup"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: our
    - form: manei lanu
      class: n
      gloss: someone; some person, with the person's identity unspecified
      source: {kind: coined}
      field: Ordinary life and speech
      concept: someone
    - form: manei arai
      class: n
      gloss: anyone; any person without restricting which one
      source: {kind: coined}
      field: Ordinary life and speech
      concept: anyone
    - form: manei lo
      class: n
      gloss: everyone; all people in the relevant domain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: everyone
    - form: manei nurei
      class: n
      gloss: no one; no person in the relevant domain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: no-one
    - form: vonarei lanu
      class: n
      gloss: something; some unspecified thing or matter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: something
    - form: vonarei arai
      class: n
      gloss: anything; any thing or matter without restriction
      source: {kind: coined}
      field: Ordinary life and speech
      concept: anything
    - form: vonarei lo
      class: n
      gloss: everything; all things or matters in the relevant domain
      source: {kind: coined}
      field: Ordinary life and speech
      concept: everything
    - form: vonarei nuruei
      class: n
      gloss: another; an additional or different thing of the kind under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: another
    - form: naravai
      class: adj
      gloss: same; identical in the relevant identity or property
      source: {kind: coined}
      field: Ordinary life and speech
      concept: same
    - form: nuravai
      class: adj
      gloss: different; not identical in the relevant identity or property
      source: {kind: coined}
      field: Ordinary life and speech
      concept: different
    - form: silanu norai vi
      class: v
      gloss: who sees you? norai fills the subject slot; silanu vi norai asks whom you see
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-who
    - form: irinei vaei norua
      class: v
      gloss: what is here? the location adverb precedes vaei, with norua the unknown subject
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-what
    - form: vaei norui larei
      class: v
      gloss: which is good? norui selects the subject from the stated alternatives
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-which
    - form: vaei vi ir norava
      class: v
      gloss: where are you? norava supplies the place requested after ir
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-where
    - form: ir noravo thurei vi
      class: v
      gloss: when do you come? the requested time phrase precedes the coming verb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-when
    - form: thaarei vi mirei norua
      class: v
      gloss: why do you go? what is the reason for going? the requested reason follows mirei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-why
    - form: noraru thoravei vi
      class: v
      gloss: how do you do it? noraru requests manner before the doing verb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-how
    - form: vaei soraloa ia vanaril norua
      class: v
      gloss: how many cups? what is the number of cups? replace vanaril with the counted kind
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-how-many
    - form: vaei siraroa ia vanuei norua
      class: v
      gloss: how much water? what is the amount of water? replace vanuei with the measured substance
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-how-much
    - form: vaei vanaril sai ia norai
      class: v
      gloss: whose cup is this? the owner requested follows ia, with sai identifying this cup
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-whose
    - form: mirarei vi vanaril a norai
      class: v
      gloss: to whom do you give a cup? the recipient requested follows a
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-to-whom
    - form: thurei vi tha norava
      class: v
      gloss: from where do you come? the source requested follows tha
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-from-where
    - form: thaarei vi thori norua
      class: v
      gloss: for what purpose do you go? the intended outcome requested follows thori
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-for-what-purpose
    - form: thurei vi
      class: v
      gloss: you come; with the already documented rising phrase-final question tone, do you come? word order and verb form stay the same
      source: {kind: coined}
      field: Ordinary life and speech
      concept: question-polar
    - form: sarei vi norua
      class: v
      gloss: what do you mean? what do you say? the whole question requests clarification of the matter just stated
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [question-clarification, expression-what-do-you-mean]
    - form: varaei
      class: adj
      gloss: true; corresponding to what is actually the case rather than merely believed
      source: {kind: coined}
      field: Ordinary life and speech
      concept: "true"
    - form: nuraei
      class: adj
      gloss: false; contrary to what is actually the case
      source: {kind: coined}
      field: Ordinary life and speech
      concept: "false"
    - form: varailo
      class: n
      gloss: truth; what is actually the case, distinct from subjective assurance
      source: {kind: coined}
      field: Ordinary life and speech
      concept: truth
    - form: sarunao
      class: n
      gloss: a lie; an intentionally deceptive statement made to lead the hearer to believe a false account
      source: {kind: coined}
      field: Ordinary life and speech
      concept: lie-noun
    - form: saruro
      class: n
      gloss: a falsehood; a false assertion, whether deliberately deceptive or honestly mistaken
      source: {kind: coined}
      field: Ordinary life and speech
      concept: falsehood
    - form: varoa
      class: adv
      gloss: really; truly; genuinely; asserts the reality or sincerity of the following predicate
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sincerity
    - form: varaloa
      class: adv
      gloss: certainly; marks the speaker’s assurance without making the proposition objectively true
      source: {kind: coined}
      field: Ordinary life and speech
      concept: certainly
    - form: virarei
      class: adv
      gloss: perhaps; presents the following proposition as possible but unsettled
      source: {kind: coined}
      field: Ordinary life and speech
      concept: perhaps
    - form: virarua
      class: adv
      gloss: probably; presents the following proposition as more likely than not
      source: {kind: coined}
      field: Ordinary life and speech
      concept: probably
    - form: viravei
      class: adj
      gloss: unlikely; not expected to occur or be true, though not impossible
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unlikely
    - form: varalua
      class: adj
      gloss: certain; settled in one’s judgment, not guaranteed objectively true
      source: {kind: coined}
      field: Ordinary life and speech
      concept: certain
    - form: viralua
      class: adj
      gloss: uncertain; not settled in one’s judgment
      source: {kind: coined}
      field: Ordinary life and speech
      concept: uncertain
    - form: siravua
      class: adv
      gloss: apparently; according to what can be observed, with the appearance left open to correction
      source: {kind: coined}
      field: Ordinary life and speech
      concept: apparently
    - form: saravua
      class: adv
      gloss: supposedly; according to a reported claim without endorsing it as established fact
      source: {kind: coined}
      field: Ordinary life and speech
      concept: supposedly
    - form: voraloa
      class: adv
      gloss: in fact; actually; introduces what the speaker asserts to be the real case
      source: {kind: coined}
      field: Ordinary life and speech
      concept: in-fact
    - form: lei varoa
      class: call
      gloss: indeed; an emphatic affirmation of what was just asserted
      source: {kind: coined}
      field: Ordinary life and speech
      concept: indeed
    - form: viralei
      class: v
      gloss: to doubt; to be unsure of or question the named claim
      source: {kind: coined}
      field: Senses and feelings
      concept: doubt-verb
    - form: virurei
      class: v
      gloss: to suspect; to consider a neutral or adverse claim or event possible on incomplete grounds, not only wrongdoing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: suspect
    - form: virurua
      class: v
      gloss: to guess; to offer an answer without sufficient knowledge to establish it
      source: {kind: coined}
      field: Ordinary life and speech
      concept: guess-verb
    - form: varilua
      class: v
      gloss: to assume; to take a claim as a working premise without first establishing it
      source: {kind: coined}
      field: Ordinary life and speech
      concept: assume-verb
    - form: siravi
      class: adj
      gloss: correct; fitting the relevant fact, answer or standard
      source: {kind: coined}
      field: Ordinary life and speech
      concept: correct
    - form: nu siravi
      class: adj
      gloss: incorrect; failing to fit the relevant fact, answer or standard
      source: {kind: coined}
      field: Ordinary life and speech
      concept: incorrect
    - form: nuvari
      class: v
      gloss: to disagree; to hold a different opinion on the named matter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: disagree
    - form: naei
      class: conj
      gloss: and; joins the named things or complete clauses
      source: {kind: coined}
      field: Ordinary life and speech
      concept: and
    - form: noei
      class: conj
      gloss: or; offers the named alternatives
      source: {kind: coined}
      field: Ordinary life and speech
      concept: or
    - form: nuei
      class: conj
      gloss: but; contrasts the complete clauses it joins
      source: {kind: coined}
      field: Ordinary life and speech
      concept: but
    - form: nuri
      class: conj
      gloss: "nor; after a negated clause introduces a second negated alternative: nu thurei mi nuri nu sorarei mi, that person neither comes nor speaks"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nor
    - form: miri
      class: conj
      gloss: "because; introduces the complete reason clause: thurei mi miri morei mi milua, that person comes because they want food"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: because
    - form: mirilo
      class: conj
      gloss: therefore; introduces the asserted consequence of the preceding complete clause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: therefore
    - form: niri
      class: conj
      gloss: if; introduces a complete condition followed by nirilo and its consequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: if
    - form: nirilo
      class: conj
      gloss: then; introduces the consequence of the preceding niri condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: then-conditional
    - form: nuniri
      class: conj
      gloss: "unless; introduces a condition whose absence makes the following consequence hold: nuniri irinei vaei vi nirilo thaarei ni, unless you are here, then I go; equivalent to niri irinei nu vaei vi nirilo thaarei ni"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unless
    - form: nirila
      class: conj
      gloss: "otherwise; introduces what holds if the preceding condition or course does not: thurei vi nirila thaarei ni, you come, otherwise I go"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: otherwise
    - form: tharili
      class: conj
      gloss: although; introduces a complete conceded clause before the contrasting main clause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: although
    - form: tharilu
      class: conj
      gloss: however; introduces a contrasting complete clause after a previous assertion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: however
    - form: tharilua
      class: conj
      gloss: nevertheless; introduces what remains true despite the previous conceded fact
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nevertheless
    - form: tharali
      class: part
      gloss: despite; introduces the named adverse circumstance that does not prevent the main assertion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: despite
    - form: thorilo
      class: part
      gloss: "instead of; introduces the option replaced: mirarei vi vanaril thorilo kalanu, you give a cup instead of a pot"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: instead
    - form: siri
      class: part
      gloss: like; introduces the person or thing resembled in the stated respect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: like
    - form: sirilo
      class: part
      gloss: as; introduces the role or capacity in which a person acts, not merely a resemblance
      source: {kind: coined}
      field: Ordinary life and speech
      concept: as
    - form: noalo
      class: conj
      gloss: "either; introduces the first alternative, with noei before the second complete clause: noalo thurei mi noei thaarei mi, either that person comes or goes"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: either-alternative
    - form: nunoalo
      class: conj
      gloss: "neither; introduces each of two excluded alternatives: nunoalo thurei mi nunoalo thaarei mi, that person neither comes nor goes"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: neither-alternative
    - form: nailo
      class: conj
      gloss: "both; introduces the first affirmed clause, with naei before the second: nailo thurei mi naei sorarei mi, that person both comes and speaks"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: both-conjunction
    - form: norei
      class: conj
      gloss: whether; introduces the uncertain alternatives considered in the cited complete use sirurei mi norei thurei mi noei nu thurei mi, that person considers whether they come or do not come
      source: {kind: coined}
      field: Ordinary life and speech
      concept: whether
    - form: varola
      class: conj
      gloss: that is; introduces a restatement of the preceding phrase or clause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: that-is
    - form: varoli
      class: conj
      gloss: "namely; introduces the explicit identity or members of the preceding description: manei unao, varoli thavarei naei mavarei, two people, namely a friend and a kinsman"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: namely
    - form: varolu
      class: part
      gloss: for example; introduces a particular instance of the preceding general assertion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: for-example
    - form: sinuei
      class: part
      gloss: except; introduces the member excluded from the relevant set
      source: {kind: coined}
      field: Ordinary life and speech
      concept: except
    - form: nirili
      class: adv
      gloss: only; restricts the following named member or condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: only
    - form: nirilu
      class: adv
      gloss: even; includes the following member or condition despite expected exclusion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: even
    - form: niriloa
      class: adv
      gloss: also; adds the following member or predicate to one already asserted
      source: {kind: coined}
      field: Ordinary life and speech
      concept: also
    - form: nirilua
      class: adv
      gloss: especially; singles out the following member or condition as particularly relevant
      source: {kind: coined}
      field: Ordinary life and speech
      concept: especially
    - form: nu siri
      class: part
      gloss: unlike; not like the following person or thing in the stated respect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unlike
    - form: ralorei
      class: adj
      gloss: long; extending far in physical length
      source: {kind: coined}
      field: Ordinary life and speech
      concept: long
    - form: nilorei
      class: adj
      gloss: short; extending little in physical length
      source: {kind: coined}
      field: Ordinary life and speech
      concept: short
    - form: uralei
      class: adj
      gloss: high; at a raised vertical position
      source: {kind: coined}
      field: Ordinary life and speech
      concept: high
    - form: naruari
      class: adj
      gloss: low; below the stated or ordinary level
      source: {kind: coined}
      field: Ordinary life and speech
      concept: low
    - form: koravei
      class: adj
      gloss: tall; of great upright height
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tall
    - form: loruvei
      class: adj
      gloss: wide; extending far from side to side
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wide
    - form: nilavei
      class: adj
      gloss: narrow; extending little from side to side
      source: {kind: coined}
      field: Ordinary life and speech
      concept: narrow
    - form: kararuei
      class: adj
      gloss: heavy; of great weight
      source: {kind: coined}
      field: Ordinary life and speech
      concept: heavy
    - form: nilaruei
      class: adj
      gloss: light in weight; of little weight
      source: {kind: coined}
      field: Ordinary life and speech
      concept: light-weight
    - form: narovei
      class: adj
      gloss: new; recently made, acquired or begun
      source: {kind: coined}
      field: Ordinary life and speech
      concept: new
    - form: naruria
      class: adj
      gloss: slow; moving or occurring at low speed
      source: {kind: coined}
      field: Ordinary life and speech
      concept: slow
    - form: sarivei
      class: adj
      gloss: easy; requiring little effort or difficulty
      source: {kind: coined}
      field: Ordinary life and speech
      concept: easy
    - form: karivei
      class: adj
      gloss: difficult; requiring substantial effort or skill
      source: {kind: coined}
      field: Ordinary life and speech
      concept: difficult
    - form: larilo
      class: adj
      gloss: better; more good than the explicit comparison standard
      source: {kind: coined}
      field: Ordinary life and speech
      concept: better
    - form: nurilo
      class: adj
      gloss: worse; more bad than the explicit comparison standard
      source: {kind: coined}
      field: Ordinary life and speech
      concept: worse
    - form: saruari
      class: adj
      gloss: important; consequential or worthy of attention
      source: {kind: coined}
      field: Ordinary life and speech
      concept: important
    - form: niruari
      class: adj
      gloss: trivial; of little consequence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: trivial
    - form: savuari
      class: adj
      gloss: necessary; required for the stated purpose or condition
      source: {kind: coined}
      field: Ordinary life and speech
      concept: necessary
    - form: savurei
      class: adj
      gloss: valuable; having substantial worth, whether material or otherwise
      source: {kind: coined}
      field: Ordinary life and speech
      concept: valuable
    - form: savuroa
      class: n
      gloss: worth; the value attributed to something, whether material or otherwise
      source: {kind: coined}
      field: Ordinary life and speech
    - form: saruria
      class: adj
      gloss: useful; serving the stated practical purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: useful
    - form: karorua
      class: adj
      gloss: broken; damaged so continuity or operation fails
      source: {kind: coined}
      field: Ordinary life and speech
      concept: broken
    - form: soravei
      class: adj
      gloss: honest; sincere and not intending to deceive in speech or dealings, rather than guaranteed correct
      source: {kind: coined}
      field: Ordinary life and speech
      concept: honest
    - form: sorarua
      class: adj
      gloss: dishonest; intentionally deceptive in speech or dealings
      source: {kind: coined}
      field: Ordinary life and speech
      concept: dishonest
    - form: veirua
      class: adv
      gloss: extremely; a degree near the limit of the following quality
      source: {kind: coined}
      field: Ordinary life and speech
      concept: extremely
    - form: veiroa
      class: adv
      gloss: somewhat; a moderate degree of the following quality
      source: {kind: coined}
      field: Ordinary life and speech
      concept: somewhat
    - form: veirei
      class: adv
      gloss: slightly; a small degree of the following quality
      source: {kind: coined}
      field: Ordinary life and speech
      concept: slightly
    - form: veiru
      class: adv
      gloss: barely; only just reaching the stated threshold
      source: {kind: coined}
      field: Ordinary life and speech
      concept: barely
    - form: sarovei
      class: adj
      gloss: similar; alike in the relevant respect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: similar
    - form: sararui
      class: adj
      gloss: opposite; directly opposed in direction, placement or the stated relation
      source: {kind: coined}
      field: Ordinary life and speech
      concept: opposite
    - form: veirua nival
      class: adj
      gloss: tiny; extremely small in absolute physical size
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tiny
    - form: veirua kaorei
      class: adj
      gloss: huge; extremely big in absolute physical size
      source: {kind: coined}
      field: Ordinary life and speech
      concept: huge
    - form: larilo sorei vonarei nuruei lo
      class: adj
      gloss: best; better than all other compared things, with vonarei replaced by the actual compared kind
      source: {kind: coined}
      field: Ordinary life and speech
      concept: best
    - form: nurilo sorei vonarei nuruei lo
      class: adj
      gloss: worst; worse than all other compared things, with vonarei replaced by the actual compared kind
      source: {kind: coined}
      field: Ordinary life and speech
      concept: worst
    - form: san savuroa
      class: part
      gloss: worthless; without any worth in the stated context, not merely of little value
      source: {kind: coined}
      field: Ordinary life and speech
      concept: worthless
    - form: nu saruria
      class: adj
      gloss: useless; serving no useful purpose in the stated context
      source: {kind: coined}
      field: Ordinary life and speech
      concept: useless
    - form: nu vuranei
      class: adj
      gloss: incomplete; not whole or complete
      source: {kind: coined}
      field: Ordinary life and speech
      concept: incomplete
    - form: luei varuei
      class: num
      gloss: too much; an excessive amount
      source: {kind: coined}
      field: Ordinary life and speech
      concept: too-much
    - form: nivei varuei
      class: num
      gloss: too little; an amount deficient for the stated need, a conventional smallness-beyond-fitting expression
      source: {kind: coined}
      field: Ordinary life and speech
      concept: too-little
    - form: thunarei
      class: v
      gloss: "can; to be able to perform the following named action: thunarei ni thaarei, I can go"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: can
    - form: thunavei
      class: adj
      gloss: possible; capable of occurring or being realized, whether or not permitted
      source: {kind: coined}
      field: Ordinary life and speech
      concept: possible
    - form: thuvarei
      class: v
      gloss: "may; to have permission to perform the following named action: thuvarei ni thaarei, I may go"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: may-permission
    - form: thuvorei
      class: v
      gloss: "must; to be obliged to perform the following named action: thuvorei ni thaarei, I must go"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: must
    - form: thuvalei
      class: v
      gloss: "ought; to be well advised to perform the following named action: thuvalei ni thaarei, I should go"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ought
    - form: thuvoroa
      class: adj
      gloss: required; obligatory under the stated rule or circumstances
      source: {kind: coined}
      field: Ordinary life and speech
      concept: required
    - form: thuvuroa
      class: adj
      gloss: optional; permitted and not required
      source: {kind: coined}
      field: Ordinary life and speech
      concept: optional
    - form: thuvavei
      class: adj
      gloss: allowed; permitted under the relevant authority or rule
      source: {kind: coined}
      field: Ordinary life and speech
      concept: allowed
    - form: thuvuvei
      class: adj
      gloss: forbidden; prohibited under the relevant authority or rule
      source: {kind: coined}
      field: Ordinary life and speech
      concept: forbidden
    - form: thuvari
      class: v
      gloss: to permit; to grant the named person permission for the action already under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: permit
    - form: thuvurei
      class: v
      gloss: to prohibit; to forbid the named person from the action already under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: prohibit
    - form: thunurei
      class: adj
      gloss: free to act; unconstrained in the action under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: free
    - form: thunuvei
      class: adj
      gloss: constrained; restricted in the action under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: constrained
    - form: moruari
      class: adj
      gloss: willing; ready and consenting to perform the action under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: willing
    - form: thorivei
      class: adj
      gloss: intended; planned as the agent’s purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: intended
    - form: thorivia
      class: adj
      gloss: accidental; occurring without being the agent’s purpose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: accidental
    - form: nu thunarei
      class: v
      gloss: "cannot; not able to perform the following action: nu thunarei ni thaarei, I cannot go, negating ability rather than permission"
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cannot
    - form: nu thunavei
      class: adj
      gloss: impossible; not capable of occurring or being realized
      source: {kind: coined}
      field: Ordinary life and speech
      concept: impossible
    - form: virarei thurei mi
      class: v
      gloss: that person might come; perhaps that person comes, asserting possibility rather than permission, with virarei before the verb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: might-possibility
    - form: thuvorei ni nu thaarei
      class: v
      gloss: I must not go; I am obliged not to go, with nu negating the following action after the subject; unlike nu thuvorei ni thaarei, I am not obliged to go
      source: {kind: coined}
      field: Ordinary life and speech
      concept: must-not
    - form: nu moruari
      class: adj
      gloss: unwilling; not consenting to perform the action under discussion
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unwilling
    - form: laru
      class: call
      gloss: please; a courtesy appeal before the complete request
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-please
    - form: laroa
      class: call
      gloss: excuse me; a conventional request for attention or passage; with rising question tone, pardon? requesting repetition or clarification
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [expression-excuse-me, expression-pardon]
    - form: maruvei
      class: adj
      gloss: adult; mature rather than a child
      source: {kind: coined}
      field: Ordinary life and speech
    - form: manorei
      class: n
      gloss: a group; people or things considered together
      source: {kind: coined}
      field: Ordinary life and speech
      concept: group
    - form: manoroa
      class: n
      gloss: a crowd; many people gathered closely together
      source: {kind: coined}
      field: Ordinary life and speech
      concept: crowd
    - form: mavaruei
      class: n
      gloss: a clan; a recognized kin or descent group
      source: {kind: coined}
      field: Ordinary life and speech
      concept: clan
    - form: mavaruo
      class: n
      gloss: a tribe; a larger people linked by recognized descent and shared practices
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tribe
    - form: mavuroa
      class: n
      gloss: a community; people sharing a locality, practices or mutual life, whether or not one lineage
      source: {kind: coined}
      field: Ordinary life and speech
      concept: community
    - form: sarorei
      class: n
      gloss: a ruler; a person holding governing authority over a stated domain, without recasting the custodial ranks or asserting a monarch above the councils
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ruler
    - form: thoranei
      class: n
      gloss: a worker; a person doing work
      source: {kind: coined}
      field: Ordinary life and speech
      concept: worker
    - form: thorarunei
      class: n
      gloss: an artisan; a worker skilled in making or repairing things
      source: {kind: coined}
      field: Ordinary life and speech
      concept: artisan
    - form: mironei
      class: n
      gloss: a merchant; a person engaged in buying and selling
      source: {kind: coined}
      field: Ordinary life and speech
      concept: merchant
    - form: saruiro
      class: n
      gloss: a name; the identifying word or expression of a person or thing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: name-noun
    - form: saruiri
      class: n
      gloss: a title; an appellation expressing an office, rank or honor
      source: {kind: coined}
      field: Ordinary life and speech
      concept: title
    - form: saruil
      class: n
      gloss: a rank; a position in an order of status or responsibility
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rank
    - form: thoraloa
      class: n
      gloss: a custom; an established shared way of acting
      source: {kind: coined}
      field: Ordinary life and speech
      concept: custom
    - form: variloa
      class: n
      gloss: a tradition; a practice or account handed down across generations
      source: {kind: coined}
      field: Ordinary life and speech
      concept: tradition
    - form: vararoa
      class: n
      gloss: law; a recognized binding norm or body of norms, not a new custodial office
      source: {kind: coined}
      field: Ordinary life and speech
      concept: law
    - form: vararui
      class: n
      gloss: a rule; a stated requirement governing a particular activity
      source: {kind: coined}
      field: Ordinary life and speech
      concept: rule
    - form: thorario
      class: n
      gloss: an order; a coherent arrangement or organization of things in a sequence or system, distinct from a command
      source: {kind: coined}
      field: Ordinary life and speech
      concept: order-noun
    - form: tharaloa
      class: n
      gloss: a command; a directive given by someone claiming authority
      source: {kind: coined}
      field: Ordinary life and speech
      concept: command-noun
    - form: tharavei
      class: n
      gloss: obedience; acting in accordance with a command or binding rule
      source: {kind: coined}
      field: Ordinary life and speech
      concept: obedience
    - form: larilia
      class: n
      gloss: justice; fair treatment and due regard for persons and claims
      source: {kind: coined}
      field: Ordinary life and speech
      concept: justice
    - form: nuralia
      class: n
      gloss: injustice; unfair treatment or denial of due regard
      source: {kind: coined}
      field: Ordinary life and speech
      concept: injustice
    - form: larovi
      class: adj
      gloss: right; morally acceptable under the ethical judgment being stated, not merely factually correct
      source: {kind: coined}
      field: Ordinary life and speech
      concept: right-ethical
    - form: nurovi
      class: adj
      gloss: wrong; morally unacceptable under the ethical judgment being stated, not merely factually incorrect
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wrong-ethical
    - form: siloria
      class: n
      gloss: peace; freedom from active hostility or violence
      source: {kind: coined}
      field: Ordinary life and speech
      concept: peace
    - form: karoa
      class: n
      gloss: war; organized sustained armed conflict
      source: {kind: coined}
      field: Ordinary life and speech
      concept: war
    - form: thunuroa
      class: n
      gloss: freedom; the condition of being free to act
      source: {kind: coined}
      field: Ordinary life and speech
      concept: freedom
    - form: thunuaro
      class: n
      gloss: captivity; confinement under another’s control
      source: {kind: coined}
      field: Ordinary life and speech
      concept: captivity
    - form: mirarua
      class: n
      gloss: a gift; something transferred without requiring an agreed return, distinct from an exchange or debt
      source: {kind: coined}
      field: Ordinary life and speech
      concept: gift
    - form: miraroa
      class: n
      gloss: an exchange; a transfer of things or services between parties in return for one another
      source: {kind: coined}
      field: Ordinary life and speech
      concept: exchange-noun
    - form: miralo
      class: n
      gloss: a debt; an outstanding obligation to return a thing, value or service
      source: {kind: coined}
      field: Ordinary life and speech
      concept: debt
    - form: miruvei
      class: n
      gloss: wealth; an abundance of resources or recognized value, including the accounts and memory held by a household
      source: {kind: coined}
      field: Ordinary life and speech
      concept: wealth
    - form: miruaro
      class: n
      gloss: poverty; a shortage of resources for one’s needs or standing
      source: {kind: coined}
      field: Ordinary life and speech
      concept: poverty
    - form: miruari
      class: n
      gloss: property; things over which a person or group has recognized possession or rights
      source: {kind: coined}
      field: Ordinary life and speech
      concept: property
    - form: miruroa
      class: n
      gloss: ownership; the recognized relation of belonging to an owner, distinct from the tending of the Whole
      source: {kind: coined}
      field: Ordinary life and speech
      concept: ownership
    - form: maruria
      class: n
      gloss: honor; respected standing or esteem
      source: {kind: coined}
      field: Ordinary life and speech
      concept: honor
    - form: silurui
      class: n
      gloss: a secret; a matter kept from general knowledge, not restricted to the interior’s custodial knowledge
      source: {kind: coined}
      field: Ordinary life and speech
      concept: secret
    - form: sirei
      class: n
      gloss: knowledge; what is known, distinct from belief alone and not restricted to Vaarthari’s trained recall
      source: {kind: coined}
      field: Ordinary life and speech
      concept: knowledge
    - form: mavuria
      class: n
      gloss: a being; something that exists, including a living being or a spirit where asserted
      source: {kind: coined}
      field: Ordinary life and speech
      concept: being
    - form: suloroa
      class: n
      gloss: life; the condition or course of being alive
      source: {kind: coined}
      field: Ordinary life and speech
      concept: life
    - form: thararoa
      class: n
      gloss: an origin; the source from which a thing, person or practice arose
      source: {kind: coined}
      field: Ordinary life and speech
      concept: origin
    - form: thorivaro
      class: n
      gloss: a beginning; the first stage or start of a thing or event
      source: {kind: coined}
      field: Ordinary life and speech
      concept: beginning
    - form: vuraroa
      class: n
      gloss: completion; the condition or event of finishing what was undertaken
      source: {kind: coined}
      field: Ordinary life and speech
      concept: completion
    - form: thoruro
      class: n
      gloss: a change; a difference arising in a thing’s form, condition or conduct
      source: {kind: coined}
      field: Ordinary life and speech
      concept: change-noun
    - form: thorurio
      class: n
      gloss: a transformation; a substantial change of form or nature
      source: {kind: coined}
      field: Ordinary life and speech
      concept: transformation
    - form: vural
      class: n
      gloss: a part; a constituent portion of a whole
      source: {kind: coined}
      field: Ordinary life and speech
      concept: part
    - form: thoralia
      class: n
      gloss: a cause; something that brings an event or condition about
      source: {kind: coined}
      field: Ordinary life and speech
      concept: cause
    - form: thorulia
      class: n
      gloss: an effect; the event or condition brought about by a cause
      source: {kind: coined}
      field: Ordinary life and speech
      concept: effect
    - form: siriloa
      class: n
      gloss: a reason; the fact or consideration explaining why an event occurs
      source: {kind: coined}
      field: Ordinary life and speech
      concept: reason
    - form: thorilia
      class: n
      gloss: a purpose; the intended outcome for which an action is undertaken
      source: {kind: coined}
      field: Ordinary life and speech
      concept: purpose
    - form: soruei
      class: n
      gloss: a kind; a category of things sharing relevant characteristics
      source: {kind: coined}
      field: Ordinary life and speech
      concept: kind
    - form: vararai
      class: adj
      gloss: real; actually existing or occurring, not merely imagined
      source: {kind: coined}
      field: Ordinary life and speech
      concept: real
    - form: varario
      class: adj
      gloss: natural; arising from ordinary processes of living beings or the world rather than deliberate manufacture, without restricting the word to the tended part of a lineage
      source: {kind: coined}
      field: Ordinary life and speech
      concept: natural
    - form: theiluori koruvei availith
      class: call
      gloss: hello; the established welcoming blessing bright canopy shelters the graceful one, cited as a whole greeting on arrival
      source: {kind: coined}
      field: Ordinary life and speech
      concept: [hello, expression-welcome]
    - form: silaroa a vi
      class: call
      gloss: goodbye; a parting wish of safety to you
      source: {kind: coined}
      field: Ordinary life and speech
      concept: goodbye
    - form: larovei ni vi
      class: call
      gloss: thank you; I express gratitude to you
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-thank-you
    - form: san miralo
      class: call
      gloss: you are welcome; the conventional no-debt reply to thanks, not a cancellation of unrelated obligations
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-youre-welcome
    - form: vaarei ni naloa ia thoralo ia ni
      class: call
      gloss: sorry; I feel regret for my own conduct, an expression of remorse rather than a particular legal admission
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-sorry
    - form: laru sulurei vi ni
      class: call
      gloss: forgive me, please; the whole request asks you to release resentment against me for an acknowledged wrong
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-forgive-me
    - form: lei varaloa
      class: call
      gloss: of course; an assured affirmative response
      source: {kind: coined}
      field: Ordinary life and speech
      concept: of-course
    - form: laru niravei vi
      class: call
      gloss: listen, please; a conventional request that the addressee attend to sound or words
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-listen
    - form: laru silanu vi
      class: call
      gloss: look, please; a conventional request that the addressee direct their gaze
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-look
    - form: laru varuria vi
      class: call
      gloss: wait, please; a conventional request to remain pending the stated event
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-wait
    - form: laru irinei thurei vi
      class: call
      gloss: come here, please; the location adverb precedes the coming verb, followed by its subject
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-come-here
    - form: tharui thaarei vi
      class: call
      gloss: go away; a conventional request to move away, with tharui before the going verb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-go-away
    - form: savarei vi ni
      class: call
      gloss: help; a direct appeal to the addressee to assist the speaker
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-help
    - form: tharovei vi
      class: call
      gloss: stop; a conventional urgent request to cease the action or movement
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-stop
    - form: lararei laru
      class: call
      gloss: again, please; a request to repeat the action or words just performed
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-again
    - form: siraloa ni mi
      class: call
      gloss: I understand it; an acknowledgment that the speaker grasps the matter
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-i-understand
    - form: nu siraloa ni mi
      class: call
      gloss: I do not understand it; nu negates the understanding predicate
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-i-do-not-understand
    - form: noraru sarei vi mi
      class: v
      gloss: how do you say it? mi stands for the expression whose spoken wording is requested
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-how-do-you-say
    - form: vaei saruiro ia vonarei sai norua
      class: v
      gloss: what is this called? what is the name of this thing? the subject is the name of this thing, with its identifying value requested by norua
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-what-is-this-called
    - form: vaei mi varaei
      class: call
      gloss: really? is that true? a surprised request to confirm the proposition just asserted, spoken with the established rising question tone
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-really
    - form: nu san siraroa
      class: call
      gloss: not at all; an emphatic negative response to a proposition or question of extent, conventionally no to any degree
      source: {kind: coined}
      field: Ordinary life and speech
      concept: expression-not-at-all
    - form: manei varai maruvei
      class: n
      gloss: a man; an adult male human person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: man
    - form: manei marai maruvei
      class: n
      gloss: a woman; an adult female human person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: woman
    - form: mavua varai nu maruvei
      class: n
      gloss: a boy; a male child who is not yet an adult, unlike the relationship word son which includes grown offspring
      source: {kind: coined}
      field: Ordinary life and speech
      concept: boy
    - form: mavua marai nu maruvei
      class: n
      gloss: a girl; a female child who is not yet an adult, unlike the relationship word daughter which includes grown offspring
      source: {kind: coined}
      field: Ordinary life and speech
      concept: girl
    - form: manei maruvei
      class: n
      gloss: an adult; a mature person
      source: {kind: coined}
      field: Ordinary life and speech
      concept: adult
    - form: manei unai
      class: n
      gloss: an individual; one person considered separately
      source: {kind: coined}
      field: Ordinary life and speech
      concept: individual
    - form: nu vararai
      class: adj
      gloss: unreal; imagined or not actually existing or occurring
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unreal
    - form: nu varario
      class: adj
      gloss: unnatural; contrary to usual processes of living beings or the world, or deliberately made in contrast to them, as context determines
      source: {kind: coined}
      field: Ordinary life and speech
      concept: unnatural
    - form: nu vaei mi ir sirana arai
      class: v
      gloss: that person or thing is nowhere in the relevant domain; there is no relevant place at which it is located. The negation covers the entire any-place relation, not merely a single location; replace mi with the named subject after vaei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: nowhere
    - form: ir loria arai nu thurei mi
      class: v
      gloss: that person never comes in the relevant period; there is no relevant occasion on which that person comes. The temporal phrase ir loria arai precedes the negated verb nu thurei; replace mi with the named actor after thurei
      source: {kind: coined}
      field: Ordinary life and speech
      concept: never
    - form: vanori
      class: v
      gloss: to sweat; to produce perspiration on the skin; vanori ni means I sweat, with the actor after the invariant verb
      source: {kind: coined}
      field: Ordinary life and speech
      concept: sweat-verb
    - form: silivaar
      class: n
      gloss:
        - "an account; the record of what one has watched, held word for word and said through"
        - "the record; the island's first account, which every house holds"
      built: ["sili-", "vaar-"]
      source: {kind: coined}
      field: The keeping
    - form: vaarari
      class: n
      gloss:
        - "the holding; doing a thing as it was done and teaching it as it was taught"
        - "a holding; what a custodian receives from her teacher to hold and hand on"
        - "a holding; an agreement kept word for word by a holder of record"
      built: ["vaar-", "ari-"]
      source: {kind: coined}
      field: The keeping
    - form: valithoa
      class: n
      gloss: a knot of a keepers' thread; the knot that holds one custodian of the line
      source: {kind: coined}
      field: The keeping
    - form: thavunao
      class: n
      gloss:
        - "a Walk; the custodians' circuit of a region's works in every tenth year"
        - "a Walk; the ten years from one circuit to the next, by which long spans are counted"
      source: {kind: coined}
      field: The keeping
    - form: koarei
      class: adj
      gloss: deep; reaching far down from the surface
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: loraroa noravei
      class: n
      gloss: Dry-Turn; the turning that ends the wet season
      source: {kind: coined}
      field: Ordinary life and speech
    - form: loraroa ithavanu
      class: n
      gloss: Stillwater; the mid-dry turning, the height of the sun's strength
      source: {kind: coined}
      field: Ordinary life and speech
    - form: loraroa vanurei
      class: n
      gloss: Wet-Turn; the turning that brings back the rains
      source: {kind: coined}
      field: Ordinary life and speech
    - form: loraroa vanuei koarei
      class: n
      gloss: Deepwater; the turning at the heart of the wet season
      source: {kind: coined}
      field: Ordinary life and speech
    - form: morasilo
      class: n
      gloss: a terrace; a step of earth held by its wall on a hillside
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: kularei
      class: v
      gloss: to give under the hand; to yield to pressure and come back, as the substance of the works does
      source: {kind: coined}
      field: The keeping
    - form: sirumanei
      class: n
      gloss: a council; people who sit to hear each side of a matter and settle it
      source: {kind: coined}
      field: Ordinary life and speech
    - form: saruvao
      class: n
      gloss: a word; one spoken word
      source: {kind: coined}
      field: Ordinary life and speech
    - form: lithuri
      class: n
      gloss: a fern
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: liruei
      class: n
      gloss: a reed
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: thavoanu
      class: n
      gloss: a path; a way walked on foot
      source: {kind: coined}
      field: Ordinary life and speech
    - form: karalovei
      class: v
      gloss: to cut; to part a thing with a blade
      source: {kind: coined}
      field: Ordinary life and speech
    - form: vaanoa
      class: n
      gloss: the Whole; all that lives together as one thing, every part answering to every other
      source: {kind: coined}
      field: The keeping
    - form: thararoa vanuei
      class: n
      gloss: a spring; water rising out of the ground
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: karun vanuara
      class: n
      gloss: a reef; stone lying in the sea
      source: {kind: coined}
      field: "Water, stone and growing things"
    - form: luorun thavaru
      class: n
      gloss: a splint; wood bound along a broken leg
      source: {kind: coined}
      field: Ordinary life and speech
    - form: morurei
      class: v
      gloss: to dig; to open the ground
      source: {kind: coined}
      field: Ordinary life and speech
    - form: nilurei
      class: v
      gloss: to laugh
      source: {kind: coined}
      field: Senses and feelings
    - form: silinei
      class: n
      gloss: a witness; one who watches a holding made and says that it was made
      built: ["sili-", "-nei"]
      source: {kind: coined}
      field: The keeping
    - form: thavuli
      class: n
      gloss: a pace; one step in walking
      source: {kind: coined}
      field: Ordinary life and speech
    - form: silunao
      class: n
      gloss: a mark; a trace left on a surface where the eye can find it
      source: {kind: coined}
      field: Ordinary life and speech
    - form: saruilei
      class: v
      gloss: to raise; to confer a rank on the named person, with the rank introduced by a
      source: {kind: coined}
      field: The keeping
    - form: reinoa
      class: n
      gloss: the eldest; the one of greatest age in the group introduced by ia, or in the group present
      source: {kind: coined}
      field: People and the house
    - form: noralei
      class: v
      gloss: to dry; to take the wet off the named thing
      source: {kind: coined}
      field: Ordinary life and speech
    - form: karithao
      class: v
      gloss: to crack; to split open without coming apart, as a white work cracks
      source: {kind: coined}
      field: The keeping
    - form: silaro thoruroa
      class: n
      gloss: the eaves; the lower edge of a roof, standing out past the wall
      source: {kind: coined}
      field: Ordinary life and speech
    - form: silaro luorun uralei
      class: n
      gloss: a ridge-pole; the high timber along the top of a roof
      source: {kind: coined}
      field: Ordinary life and speech
    - form: korua thoruroa
      class: n
      gloss: the crest; the high line along the top of a mountain ridge
      source: {kind: coined}
      field: "Water, stone and growing things"
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  names:
    pattern: "{given} {lineage}"
    given:
      female:
        - "Availith"
        - "Kuithani"
        - "Makilua"
        - "Reithova"
        - "Thailani"
        - "Inovari"
        - "Luavithei"
        - "Koathini"
        - "Vailuani"
        - "Oritheia"
        - "Nailuvao"
        - "Maithori"
        - "Thaikunei"
        - "Avolitha"
        - "Reithani"
        - "Kuivalei"
        - "Ithavori"
        - "Naomithei"
        - "Tharivoa"
        - "Luanithei"
        - "Korivani"
        - "Mailithoa"
        - "Veithunai"
        - "Arovithei"
        - "Thulianei"
        - "Ilavoani"
        - "Reithunoa"
        - "Naithivari"
        - "Kuomithei"
        - "Thavailith"
        - "Luorithei"
        - "Ithailani"
        - "Marivotha"
        - "Theivoanei"
        - "Koaluithei"
        - "Avunithoa"
        - "Reithovani"
        - "Naoluvithei"
        - "Olathivei"
        - "Thavikunei"
        - "Thunovali"
        - "Kuailithei"
        - "Maithivoa"
        - "Thovuanei"
        - "Aneithovai"
        - "Vaokithei"
        - "Reithavoni"
        - "Luothivei"
        - "Navothani"
        - "Kithivori"
      male:
        - "Ithavao"
        - "Kulanei"
        - "Makithua"
        - "Reivano"
        - "Thavokai"
        - "Anorivei"
        - "Luathin"
        - "Veithari"
        - "Koamanu"
        - "Irivail"
        - "Makathua"
        - "Thaoari"
        - "Navathei"
        - "Oruanei"
        - "Kaluvao"
        - "Theimanu"
        - "Avothari"
        - "Rinukai"
        - "Ithovali"
        - "Thavuanei"
        - "Luarivao"
        - "Koathei"
        - "Manothua"
        - "Veithanu"
        - "Arovail"
        - "Thuanei"
        - "Ilavori"
        - "Reikao"
        - "Naothei"
        - "Kurivail"
        - "Thavaori"
        - "Luanathei"
        - "Ithakoa"
        - "Marivano"
        - "Theiluao"
        - "Korivai"
        - "Avunithei"
        - "Reithuano"
        - "Narivail"
        - "Olathin"
        - "Thavikoa"
        - "Ithunei"
        - "Kualorei"
        - "Maithivao"
        - "Thovunei"
        - "Aneithari"
        - "Vaokunei"
        - "Reithavao"
        - "Luothei"
        - "Navokai"
    lineage:
      - "Ithavanu"
      - "Koamanei"
      - "Theiluori"
      - "Marivoal"
      - "Naothuri"
      - "Reiluvao"
      - "Avothani"
      - "Kuithori"
      - "Thavoali"
      - "Luanithei"
      - "Vailukoa"
      - "Ithorinu"
      - "Koathivai"
      - "Theinuvail"
      - "Marithoa"
      - "Nailithuri"
      - "Reikovail"
      - "Avoluthei"
      - "Kuomanei"
      - "Thavurithei"
      - "Luakovan"
      - "Ithivanoa"
      - "Koaluthei"
      - "Narivothei"
      - "Maithukoa"
      - "Theilavori"
      - "Reithovani"
      - "Avonithei"
      - "Kuathivil"
      - "Thavunithei"
  sounds: {edges: [{edge: closeConsonant, sounds: [n, l, r, th]}], clusters: {max: 2}}
  scope:
    folders: [kalihara, heroesandknaveskalihara]
    cultures: [kaliharanclt]
    parents: [klhrcntnnt, kaliharargn]
    addresses:
      - affiliation-kalihara
      - lore-kaliharanclt
      - skill-kalihrlng
      - skill-vaarthari
      - affiliation-tharivaan
      - lore-itharisul
      - doc-kaliharaadvguide
    skip: [lore-senalircgnzd]
  tongues:
    - {tag: kalihari, meaning: a Kalihari name, language: skill-kalihrlng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: Agent of a House, tongue: translation}
    - {name: Avoluthei, tongue: kalihari, kind: byname}
    - {name: Avothani, tongue: kalihari, kind: byname}
    - {name: Barred from the Quay, tongue: translation}
    - {name: Bearer of the Crisis, tongue: translation}
    - {name: Bondservant, tongue: translation}
    - {name: Bondservant of the Lineage, tongue: translation}
    - {name: Canopy Glider, tongue: translation}
    - {name: Cloud Goat, tongue: translation}
    - {name: Companion, tongue: translation}
    - {name: Convener of the Councils, tongue: translation}
    - {name: Councilor, tongue: translation}
    - {name: Councilor for a Charge, tongue: translation}
    - {name: Councilor for a Lineage, tongue: translation}
    - {name: Councilor of the Ports, tongue: translation}
    - {name: Counter of the White, tongue: translation}
    - {name: Custodian of a Dark Work, tongue: translation}
    - {name: Deepwater Fish, tongue: translation}
    - {name: Deputy Keeper, tongue: translation}
    - {name: Dusk Swift, tongue: translation}
    - {name: Elder of a Lineage, tongue: translation}
    - {name: Elder of Avoluthei, tongue: translation}
    - {name: Elder of Kuithori, tongue: translation}
    - {name: Elder of the Circle, tongue: translation}
    - {name: Eldest Factor, tongue: translation}
    - {name: Ember Bloom, tongue: translation}
    - {name: Ember-eyed Cat, tongue: translation}
    - {name: Envoy, tongue: translation}
    - {name: Factor, tongue: translation}
    - {name: Flora of Kalihara, tongue: translation}
    - {name: Gatekeeper, tongue: translation}
    - {name: Harbor-Warden, tongue: translation}
    - {name: Head of a House, tongue: translation}
    - {name: Holder of the Count, tongue: translation}
    - {name: Ilovanu, tongue: kalihari, kind: place, built: [ilo-, vanu-]}
    - {name: Ilumanei, tongue: kalihari, kind: given, built: [ilu-, manei]}
    - {name: Interior Speech, tongue: translation}
    - {name: Island Turtle, tongue: translation}
    - {name: Islander, tongue: translation}
    - {name: Ithaluor, tongue: kalihari, kind: byname, built: [itha-, luori-]}
    - {name: Ithavanu-sul, tongue: kalihari, kind: place, built: [ithavanu, sul-]}
    - {name: Ithorinu, tongue: kalihari, kind: place}
    - {name: Ithakan, tongue: kalihari, built: [ithari, kaan-]}
    - {name: Ithasul, tongue: kalihari, built: [ithari, sul-]}
    - {name: kaan-sili, tongue: kalihari, built: [kaan-, sili-]}
    - {name: kaan-sul, tongue: kalihari, built: [kaan-, sul-]}
    - {name: kaan-thari, tongue: kalihari, built: [kaan-, thari-]}
    - {name: kaan-vaar, tongue: kalihari, built: [kaan-, vaar-]}
    - {name: Kalihara, tongue: kalihari}
    - {name: Kalihara Adventurer's Guide, tongue: translation}
    - {name: Kalihara Continent, tongue: translation}
    - {name: Kalihara Region, tongue: translation}
    - {name: Kaliharan, tongue: kalihari}
    - {name: Kalihari, tongue: kalihari}
    - {name: Kalihari Language, tongue: translation}
    - {name: Kalihari Lexicon, tongue: translation}
    - {name: Kalonei, tongue: kalihari, kind: given, built: [kalo-, -nei]}
    - {name: Kalovail, tongue: kalihari, built: [kalo-, vail-]}
    - {name: Keeper of the Failing Works, tongue: translation}
    - {name: Keeper of the Gate, tongue: translation}
    - {name: Keeper of the High Registry, tongue: translation}
    - {name: Keeper of the Ledge, tongue: translation}
    - {name: Keeper of the Marks, tongue: translation}
    - {name: Keeper of the Record, tongue: translation}
    - {name: Kin of the Lineage, tongue: translation}
    - {name: Koathivai, tongue: kalihari, kind: place}
    - {name: Koavanu, tongue: kalihari, built: [koa-, vanu-]}
    - {name: Kuathivil, tongue: kalihari, kind: byname}
    - {name: Kuithori, tongue: kalihari, kind: place}
    - {name: Kuomithei, tongue: kalihari, kind: place}
    - {name: Lay Kaliharan, tongue: translation}
    - {name: Leader of the Walk, tongue: translation}
    - {name: Ledge-Walker, tongue: translation}
    - {name: Licensed Trader, tongue: translation}
    - {name: Lirunei, tongue: kalihari, built: [liru-, -nei]}
    - {name: Listener, tongue: translation}
    - {name: Luavanu, tongue: kalihari, kind: byname, built: [lua-, vanu-]}
    - {name: Luorithur, tongue: kalihari, kind: given, built: [luori-, thuri-]}
    - {name: Mangrove Behemoth, tongue: translation}
    - {name: Manulua, tongue: kalihari, built: [manu-, lua-]}
    - {name: Manuluor, tongue: kalihari, built: [manu-, luori-]}
    - {name: Master of the Terraces, tongue: translation}
    - {name: Master Pilot, tongue: translation}
    - {name: Mirthaan, tongue: kalihari, kind: place}
    - {name: Nalurithan, tongue: kalihari, kind: place, built: [nalu-, rithan]}
    - {name: Naokalo, tongue: kalihari, built: [nao-, kalo-]}
    - {name: Naoliru, tongue: kalihari, kind: byname, built: [nao-, liru-]}
    - {name: Naothuri-sul, tongue: kalihari, kind: place, built: [naothuri, sul-]}
    - {name: Narivothei, tongue: kalihari, kind: place}
    - {name: Olithuri, tongue: kalihari, built: [oli-, thuri-]}
    - {name: Olivail, tongue: kalihari, kind: given, built: [oli-, vail-]}
    - {name: Pass-Walker, tongue: translation}
    - {name: Petitioner, tongue: translation}
    - {name: Pilot, tongue: translation}
    - {name: Pilot's Apprentice, tongue: translation}
    - {name: Precursor Stone, tongue: translation}
    - {name: Put Out of the Circle, tongue: translation}
    - {name: Put Out of the Lineage, tongue: translation}
    - {name: Reader, tongue: translation}
    - {name: Recorder, tongue: translation}
    - {name: Reed Heron, tongue: translation}
    - {name: Reef Lantern, tongue: translation}
    - {name: Reikula, tongue: kalihari, built: [rei-, kula-]}
    - {name: Reithovani, tongue: kalihari, kind: place}
    - {name: Reithuri, tongue: kalihari, kind: byname, built: [rei-, thuri-]}
    - {name: sari-sul, tongue: kalihari, built: [sari-, sul-]}
    - {name: Scribe of the House, tongue: translation}
    - {name: Seeker Abroad, tongue: translation}
    - {name: Severed, tongue: translation}
    - {name: Speaker for the Island, tongue: translation}
    - {name: Stilt Tree, tongue: translation}
    - {name: Struck Off, tongue: translation}
    - {name: Sul-vaan, tongue: kalihari, kind: place, built: [sul-, vaan-]}
    - {name: Sulkula, tongue: kalihari, built: [sul-, kula-]}
    - {name: silkan, tongue: kalihari, built: [silkari, kaan-]}
    - {name: Thavonei, tongue: kalihari, kind: given, built: [thavo-, -nei]}
    - {name: Teacher of the kaan-sili, tongue: translation}
    - {name: Thilvari, tongue: kalihari, kind: place}
    - {name: Tender of the Sill, tongue: translation}
    - {name: Terrace Mole, tongue: translation}
    - {name: Thal-ari, tongue: kalihari, kind: place}
    - {name: The Account of What Was Given, tongue: translation}
    - {name: The Avoluthei, tongue: translation}
    - {name: The Bowl, tongue: translation}
    - {name: The Bowl Lake, tongue: translation}
    - {name: The Circle of Clear Looking, tongue: translation}
    - {name: The Cloud Pass, tongue: translation}
    - {name: The Council, tongue: translation}
    - {name: The Council of the Island, tongue: translation}
    - {name: The Dawn Tending at the Spring, tongue: translation}
    - {name: The Deep Forest, tongue: translation}
    - {name: The Doldrum Sea, tongue: translation}
    - {name: The Eastern Terraces, tongue: translation}
    - {name: The Factor Who Asked Twice, tongue: translation}
    - {name: The Great Bowl, tongue: translation}
    - {name: The Handing of the Account, tongue: translation}
    - {name: The Held Stones, tongue: translation}
    - {name: The Holding at the River Bend, tongue: translation}
    - {name: The House of Factors, tongue: translation}
    - {name: The House of the Failing Works, tongue: translation}
    - {name: The Ithari, tongue: translation}
    - {name: The Keeper's House, tongue: translation}
    - {name: The Kuithori, tongue: translation}
    - {name: The Kuithori Gap, tongue: translation}
    - {name: The Lake, tongue: translation}
    - {name: The Lineage Avoluthei, tongue: translation}
    - {name: The Lineage Kuithori, tongue: translation}
    - {name: The Living Whole, tongue: translation}
    - {name: The Massif, tongue: translation}
    - {name: The Merchant Councils of Ilovanu, tongue: translation}
    - {name: The Precursors, tongue: translation}
    - {name: The Ring, tongue: translation}
    - {name: The Ring Mountains, tongue: translation}
    - {name: The Ring of Kalihara, tongue: translation}
    - {name: The Sanctuaries of Kalihara, tongue: translation}
    - {name: The Sanctuary of Mirthaan, tongue: translation}
    - {name: The Sanctuary of Thal-ari, tongue: translation}
    - {name: The Sanctuary of Visvaan, tongue: translation}
    - {name: The Saying of the Thread, tongue: translation}
    - {name: The Southern Stair, tongue: translation}
    - {name: The Still-Water Sill, tongue: translation}
    - {name: The Silkari Circle, tongue: translation}
    - {name: The Thilvari Stone, tongue: translation}
    - {name: The Tending-Stones, tongue: translation}
    - {name: The Wardens, tongue: translation}
    - {name: The Wardens of the Approaches, tongue: translation}
    - {name: The Warm, tongue: translation}
    - {name: The Western Saddle, tongue: translation}
    - {name: The Wind-Stones, tongue: translation}
    - {name: Theinuvail, tongue: kalihari, kind: byname}
    - {name: Those Who Came Before, tongue: translation}
    - {name: Thari-vaan, tongue: kalihari, built: [thari-, vaan-]}
    - {name: Turned Out, tongue: translation}
    - {name: Unheard, tongue: translation}
    - {name: Unkept, tongue: translation}
    - {name: Vaarthari, tongue: kalihari, built: [vaar-, thari-]}
    - {name: Vaarnei, tongue: kalihari, built: [vaar-, -nei]}
    - {name: Vaarvanu, tongue: kalihari, built: [vaar-, vanu-]}
    - {name: Vailukoa, tongue: kalihari, kind: place}
    - {name: Vailvanu, tongue: kalihari, built: [vail-, vanu-]}
    - {name: Vasuran, tongue: kalihari, kind: place}
    - {name: Visvaan, tongue: kalihari, kind: place}
    - {name: Warden of a Sanctuary, tongue: translation}
    - {name: Warden of the Approaches, tongue: translation}
    - {name: Watcher, tongue: translation}
    - {name: Weaver of the Band, tongue: translation}
    - {name: Anorivei Thavoali, tongue: kalihari, kind: given}
    - {name: Merchant-Prince Anorivei, tongue: translation}
    - {name: Maithori Nailithuri, tongue: kalihari, kind: given}
    - {name: Seer Maithori, tongue: translation}
    - {name: Makithua Theiluori, tongue: kalihari, kind: given}
    - {name: Lord Makithua, tongue: translation}
    - {name: Navathei Koathivai, tongue: kalihari, kind: given}
    - {name: Guild Master Navathei, tongue: translation}
    - {name: Veithari Kuithori, tongue: kalihari, kind: given}
    - {name: Marithoa, tongue: kalihari, kind: byname}
    - {name: Luothivei Ithorinu, tongue: kalihari, kind: given}
    - {name: Kithivori Marithoa, tongue: kalihari, kind: given}
    - {name: Navokai Luanithei, tongue: kalihari, kind: given}
    - {name: Korivai Naothuri, tongue: kalihari, kind: given}
    - {name: Thulianei Marithoa, tongue: kalihari, kind: given}
    - {name: Avunithei Theilavori, tongue: kalihari, kind: given}
    - {name: Koathini Ithivanoa, tongue: kalihari, kind: given}
    - {name: Thaikunei Reikovail, tongue: kalihari, kind: given}
    - {name: Thavunithei, tongue: kalihari, kind: place}
    - {name: Luakovan, tongue: kalihari, kind: byname}
    - {name: Reikovail, tongue: kalihari, kind: byname}
    - {name: Koaluthei, tongue: kalihari, kind: byname}
    - {name: Kuailithei Avonithei, tongue: kalihari, kind: given}
    - {name: Thovunei Naothuri, tongue: kalihari, kind: given}
    - {name: Ithavori Koamanei, tongue: kalihari, kind: given}
    - {name: Reithuano Thavurithei, tongue: kalihari, kind: given}
    - {name: Naithivari Luanithei, tongue: kalihari, kind: given}
    - {name: Kualorei Ithavanu, tongue: kalihari, kind: given}
    - {name: Thavailith Reiluvao, tongue: kalihari, kind: given}
    - {name: Olathin Theiluori, tongue: kalihari, kind: given}
    - {name: Inovari Nailithuri, tongue: kalihari, kind: given}
    - {name: Manothua Ithorinu, tongue: kalihari, kind: given}
    - {name: Kaluvao Koathivai, tongue: kalihari, kind: given}
    - {name: Aneithovai Ithivanoa, tongue: kalihari, kind: given}
    - {name: Avolitha Reiluvao, tongue: kalihari, kind: given}
    - {name: Merchant Prince Veithari, tongue: translation}
    - {name: Naomora, tongue: kalihari, gloss: green terrace}
    - {name: Reimora, tongue: kalihari, gloss: old terrace}
    - {name: Theimora, tongue: kalihari, gloss: bright terrace}
    - {name: Luamora, tongue: kalihari, gloss: dawn terrace}
    - {name: Kalamora, tongue: kalihari, gloss: warm terrace}
    - {name: Naramural, tongue: kalihari, gloss: red clay}
    - {name: Kalomural, tongue: kalihari, gloss: ember clay}
    - {name: Reimural, tongue: kalihari, gloss: old clay}
    - {name: Naomina, tongue: kalihari, gloss: green fruit}
    - {name: Narathavo, tongue: kalihari, gloss: red path}
    - {name: Reimina, tongue: kalihari, gloss: old fruit}
    - {name: Theimina, tongue: kalihari, gloss: bright fruit}
    - {name: Uramina, tongue: kalihari, gloss: high fruit}
    - {name: Theiluvao, tongue: kalihari, built: [thei-, luvao-], gloss: bright vine}
    - {name: Reimanu, tongue: kalihari, built: [rei-, manu-], gloss: old root}
    - {name: Naomanu, tongue: kalihari, built: [nao-, manu-], gloss: green root}
    - {name: Narathuri, tongue: kalihari, gloss: red wind}
    - {name: Uramanu, tongue: kalihari, gloss: high root}
    - {name: Itharithal, tongue: kalihari, gloss: still stream}
    - {name: Luarithal, tongue: kalihari, gloss: dawn stream}
    - {name: Naorithal, tongue: kalihari, gloss: green stream}
    - {name: Nararithal, tongue: kalihari, gloss: red stream}
    - {name: Reirithal, tongue: kalihari, gloss: old stream}
    - {name: Theirithal, tongue: kalihari, gloss: bright stream}
    - {name: Theiluorin, tongue: kalihari, gloss: bright seed}
    - {name: Reiluorin, tongue: kalihari, gloss: old seed}
    - {name: Theiritha, tongue: kalihari, gloss: bright river}
    - {name: Naoritha, tongue: kalihari, gloss: green river}
    - {name: Kalavanu, tongue: kalihari, gloss: warm water}
    - {name: Theivanu, tongue: kalihari, built: [thei-, vanu-], gloss: bright water}
    - {name: Uravanu, tongue: kalihari, gloss: high water}
    - {name: Naovanu, tongue: kalihari, built: [nao-, vanu-], gloss: green water}
    - {name: Naothavo, tongue: kalihari, gloss: green path}
    - {name: Kalathuri, tongue: kalihari, gloss: warm wind}
    - {name: Luathuri, tongue: kalihari, built: [lua-, thuri-], gloss: dawn wind}
    - {name: Reiluori, tongue: kalihari, gloss: old leaf}
    - {name: Theiluora, tongue: kalihari, gloss: bright leaf}
    - {name: Naraluor, tongue: kalihari, gloss: red canopy}
    - {name: Kalaluor, tongue: kalihari, gloss: warm canopy}
    - {name: Kalokarun, tongue: kalihari, gloss: ember stone}
    - {name: Narakarun, tongue: kalihari, gloss: red stone}
    - {name: Naramina, tongue: kalihari, gloss: red fruit}
    - {name: Kalomina, tongue: kalihari, gloss: ember fruit}
    - {name: Theimural, tongue: kalihari, gloss: bright clay}
    - {name: Luamural, tongue: kalihari, gloss: dawn clay}
    - {name: Luamina, tongue: kalihari, gloss: dawn fruit}
    - {name: Olimina, tongue: kalihari, gloss: star fruit}
    - {name: Naramanu, tongue: kalihari, gloss: red root}
    - {name: Kalomanu, tongue: kalihari, built: [kalo-, manu-], gloss: ember root}
    - {name: Luamanu, tongue: kalihari, built: [lua-, manu-], gloss: dawn root}
    - {name: Koavanul, tongue: kalihari, gloss: deep fish}
    - {name: Ithavanul, tongue: kalihari, gloss: still fish}
    - {name: Reivanul, tongue: kalihari, gloss: old fish}
    - {name: Ithaliru, tongue: kalihari, built: [itha-, liru-], gloss: still reed}
    - {name: Koaliru, tongue: kalihari, built: [koa-, liru-], gloss: deep reed}
    - {name: Theiliru, tongue: kalihari, built: [thei-, liru-], gloss: bright reed}
    - {name: Reiliru, tongue: kalihari, built: [rei-, liru-], gloss: old reed}
    - {name: Kalaliru, tongue: kalihari, gloss: warm reed}
    - {name: Ithamorun, tongue: kalihari, gloss: still sand}
    - {name: Theimorun, tongue: kalihari, gloss: bright sand}
    - {name: Luamorun, tongue: kalihari, gloss: dawn sand}
    - {name: Koakarun, tongue: kalihari, gloss: deep stone}
    - {name: Ithakarun, tongue: kalihari, gloss: still stone}
    - {name: Ithamanu, tongue: kalihari, built: [itha-, manu-], gloss: still root}
    - {name: Luavail, tongue: kalihari, built: [lua-, vail-], gloss: dawn gleam}
    - {name: Ithavail, tongue: kalihari, built: [itha-, vail-], gloss: still gleam}
    - {name: Koavail, tongue: kalihari, built: [koa-, vail-], gloss: deep gleam}
    - {name: Ithanalu, tongue: kalihari, built: [itha-, nalu-], gloss: still river mouth}
    - {name: Luanalu, tongue: kalihari, built: [lua-, nalu-], gloss: dawn river mouth}
    - {name: Naraliru, tongue: kalihari, gloss: red reed}
    - {name: Koaluor, tongue: kalihari, built: [koa-, luori-], gloss: deep canopy}
    - {name: Reiluor, tongue: kalihari, built: [rei-, luori-], gloss: old canopy}
    - {name: Naoluor, tongue: kalihari, built: [nao-, luori-], gloss: green canopy}
    - {name: Theilithuri, tongue: kalihari, gloss: bright fern}
    - {name: Reilithuri, tongue: kalihari, gloss: old fern}
    - {name: Theisulavo, tongue: kalihari, gloss: bright bird}
    - {name: Reisulavo, tongue: kalihari, gloss: old bird}
    - {name: Theikaruar, tongue: kalihari, gloss: bright cave}
    - {name: Reikaruar, tongue: kalihari, gloss: old cave}
    - {name: Ithathavo, tongue: kalihari, gloss: still path}
    - {name: Olivanu, tongue: kalihari, built: [oli-, vanu-], gloss: star water}
    - {name: Theiluor, tongue: kalihari, built: [thei-, luori-], gloss: bright canopy}
    - {name: Urathuri, tongue: kalihari, gloss: high wind}
    - {name: Urathural, tongue: kalihari, gloss: high storm}
    - {name: Reithural, tongue: kalihari, gloss: old storm}
    - {name: Urathuron, tongue: kalihari, gloss: high thunder}
    - {name: Koathuron, tongue: kalihari, gloss: deep thunder}
    - {name: Reithuron, tongue: kalihari, gloss: old thunder}
    - {name: Urakarun, tongue: kalihari, gloss: high stone}
    - {name: Reikarun, tongue: kalihari, gloss: old stone}
    - {name: Kalothuri, tongue: kalihari, built: [kalo-, thuri-], gloss: ember wind}
    - {name: Reinuroa, tongue: kalihari, gloss: old cloud}
    - {name: Olikarun, tongue: kalihari, gloss: star stone}
    - {name: Vailkarun, tongue: kalihari, gloss: gleaming stone}
    - {name: Olimora, tongue: kalihari, gloss: star terrace}
    - {name: Theikorua, tongue: kalihari, gloss: bright mountain}
    - {name: Reikorua, tongue: kalihari, gloss: old mountain}
    - {name: Uramora, tongue: kalihari, gloss: high terrace}
    - {name: Olithural, tongue: kalihari, gloss: star storm}
    - {name: Kalothural, tongue: kalihari, gloss: ember storm}
    - {name: Urathavo, tongue: kalihari, gloss: high path}
    - {name: Reithavo, tongue: kalihari, gloss: old path}
    - {name: Thuarithan, tongue: kalihari, built: [thua-, rith-], gloss: swift flow}
    - {name: Vailrithan, tongue: kalihari, built: [vail-, rith-], gloss: gleaming flow}
    - {name: Uraritha, tongue: kalihari, gloss: high river}
    - {name: Luathavo, tongue: kalihari, gloss: dawn path}
    - {name: Vailthuri, tongue: kalihari, built: [vail-, thuri-], gloss: gleaming wind}
    - {name: Theithuri, tongue: kalihari, built: [thei-, thuri-], gloss: bright wind}
    - {name: Theithavo, tongue: kalihari, gloss: bright path}
    - {name: Kalathavo, tongue: kalihari, gloss: warm path}
    - {name: Theinuroa, tongue: kalihari, gloss: bright cloud}
    - {name: Olithavo, tongue: kalihari, gloss: star path}
    - {name: Vailthavo, tongue: kalihari, gloss: gleaming path}
    - {name: Uraluor, tongue: kalihari, gloss: high canopy}
    - {name: Thuavanu, tongue: kalihari, built: [thua-, vanu-], gloss: swift water}
    - {name: Thuarithal, tongue: kalihari, gloss: swift stream}
    - {name: Thuaritha, tongue: kalihari, gloss: swift river}
    - {name: Thuakarun, tongue: kalihari, gloss: swift stone}
    - {name: Koanalu, tongue: kalihari, built: [koa-, nalu-], gloss: deep river mouth}
    - {name: Reinalu, tongue: kalihari, built: [rei-, nalu-], gloss: old river mouth}
    - {name: Theinalu, tongue: kalihari, built: [thei-, nalu-], gloss: bright river mouth}
    - {name: Naonalu, tongue: kalihari, built: [nao-, nalu-], gloss: green river mouth}
    - {name: Kalanalu, tongue: kalihari, gloss: warm river mouth}
    - {name: Naranalu, tongue: kalihari, gloss: red river mouth}
    - name: Thuanalu
      tongue: kalihari
      kind: place
      built: [thua-, nalu-]
      gloss: swift river mouth
    - {name: Olinalu, tongue: kalihari, built: [oli-, nalu-], gloss: star river mouth}
    - {name: Vailnalu, tongue: kalihari, built: [vail-, nalu-], gloss: gleaming river mouth}
    - {name: Naramorun, tongue: kalihari, gloss: red sand}
    - {name: Kalamorun, tongue: kalihari, gloss: warm sand}
    - {name: Reimorun, tongue: kalihari, gloss: old sand}
    - {name: Olimorun, tongue: kalihari, gloss: star sand}
    - {name: Vailmorun, tongue: kalihari, gloss: gleaming sand}
    - {name: Kalorithan, tongue: kalihari, built: [kalo-, rith-], gloss: ember flow}
    - {name: Reivanu, tongue: kalihari, built: [rei-, vanu-], gloss: old water}
    - {name: Naravanu, tongue: kalihari, gloss: red water}
    - {name: Olivanul, tongue: kalihari, gloss: star fish}
    - {name: Theivanul, tongue: kalihari, gloss: bright fish}
    - {name: Naravanul, tongue: kalihari, gloss: red fish}
    - {name: Vailvanul, tongue: kalihari, gloss: gleaming fish}
    - {name: Koaritha, tongue: kalihari, gloss: deep river}
    - {name: Reiritha, tongue: kalihari, gloss: old river}
    - {name: Luaritha, tongue: kalihari, gloss: dawn river}
    - {name: Kalaritha, tongue: kalihari, kind: place, gloss: warm river}
    - {name: Nararitha, tongue: kalihari, gloss: red river}
    - {name: Vailritha, tongue: kalihari, gloss: gleaming river}
    - {name: Oliritha, tongue: kalihari, gloss: star river}
    - {name: Kalarithan, tongue: kalihari, gloss: warm flow}
    - {name: Naorithan, tongue: kalihari, built: [nao-, rith-], gloss: green flow}
    - {name: Reirithan, tongue: kalihari, built: [rei-, rith-], gloss: old flow}
    - {name: Luarithan, tongue: kalihari, built: [lua-, rith-], gloss: dawn flow}
    - {name: Theirithan, tongue: kalihari, built: [thei-, rith-], gloss: bright flow}
    - {name: Vailmanu, tongue: kalihari, built: [vail-, manu-], gloss: gleaming root}
    - {name: Kalakarun, tongue: kalihari, gloss: warm stone}
    - {name: Theikarun, tongue: kalihari, gloss: bright stone}
    - {name: Naokarun, tongue: kalihari, gloss: green stone}
    - {name: Luakarun, tongue: kalihari, gloss: dawn stone}
    - {name: Theikalo, tongue: kalihari, built: [thei-, kalo-], gloss: bright ember}
    - {name: Reikalo, tongue: kalihari, built: [rei-, kalo-], gloss: old ember}
    - {name: Luakalo, tongue: kalihari, built: [lua-, kalo-], gloss: dawn ember}
    - {name: Vailkalo, tongue: kalihari, built: [vail-, kalo-], gloss: gleaming ember}
    - {name: Olimanu, tongue: kalihari, built: [oli-, manu-], gloss: star root}
    - {name: Narakalo, tongue: kalihari, gloss: red ember}
    - {name: Kalamural, tongue: kalihari, gloss: warm clay}
    - {name: Naramora, tongue: kalihari, gloss: red terrace}
    - {name: Naravail, tongue: kalihari, gloss: red gleam}
    - {name: Koarithan, tongue: kalihari, built: [koa-, rith-], gloss: deep flow}
    - {name: Uravail, tongue: kalihari, gloss: high gleam}
    - {name: Thuavail, tongue: kalihari, built: [thua-, vail-], gloss: swift gleam}
    - {name: Reivail, tongue: kalihari, built: [rei-, vail-], gloss: old gleam}
    - {name: Theivail, tongue: kalihari, built: [thei-, vail-], gloss: bright gleam}
    - {name: koaluithei, tongue: kalihari, kind: given}
    - {name: luithei, tongue: kalihari, kind: given}
    - {name: korivani, tongue: kalihari, kind: given}
    - {name: luathin, tongue: kalihari, kind: given}
    - {name: ithovali, tongue: kalihari, kind: given}
    - {name: theimanu, tongue: kalihari, kind: given}
    - {name: kuomanei, tongue: kalihari, kind: byname}
  retired:
    - {form: Sinale, instead: Senali, why: "respelled to Pronouncing Thalorna"}
    - {form: Sinalean, instead: Senalian, why: "respelled to Pronouncing Thalorna"}
    - {form: Sinalo, instead: Senalo, why: "respelled to Pronouncing Thalorna"}
    - {form: Qasirah, instead: Ilovanu, why: "an Earth word, the principal port"}
    - {form: Qasirahn, instead: Ilovanu, why: "an Earth word, the principal port's people"}
    - {form: Korinthel, instead: Nalurithan, why: "built on an Earth city's name, the second port"}
    - {form: Âjira, instead: Luavanu, why: "an Earth word, the charcoaler's lineage"}
    - form: Rashîm al-Jahîm
      instead: Thuamanei Navorili
      why: "Earth words, the caravan guard's master"
    - {form: Rashîm, instead: Thuamanei, why: "an Earth word, the caravan guard's master"}
    - {form: Khûn, instead: Rivi, why: "an Earth word, a rival guard captain"}
    - {form: Khardun, instead: Milovai, why: "built on an Earth morpheme, a smith of Ilovanu"}
    - {form: Korven, instead: Vailumo, why: "an Earth word, the scribe's master"}
    - {form: Parvesh, instead: Navathei, why: "an Earth name, the master of the Scribes' Guild"}
    - {form: Tavis, instead: Ruvanili, why: "an Earth word and name, the scribe's apprentice"}
    - form: Dalen
      instead: Vaolini
      why: "an Earth word and name, the caravan guard's apprentice"
    - {form: Lord Devendra, instead: Lord Makithua, why: "an Earth name, the head of the Kubasari"}
    - form: Astronomus
      instead: Olithinei
      why: "an Earth word, the byname of the pilots' astronomer"
    - {form: Morwenna, why: an Earth name; the Lady of House Duravin goes by her house}
    - {form: Lysander Cross, why: Earth names; the foreign merchant goes unnamed}
    - {form: Meira Stoneborn, why: Earth names; the young widow goes unnamed}
    - {form: Lord Rashid, why: an Earth name; the ruined merchant goes unnamed}
    - {form: Vasánt, why: an Earth word; the rival astrologer goes by his byname}
    - form: Ithorianu
      instead: Ithorinu
      why: "five syllables, over the tongue's four; the Elders' lake-shore town and the lineage of rain song"
    - form: Luakovani
      instead: Luakovan
      why: "five syllables, over the tongue's four; the lineage of the sun path"
    - form: Kuathivoel
      instead: Kuathivil
      why: "five syllables, over the tongue's four; the lineage of the deep forest"
    - form: Kuethivori
      instead: Kithivori
      why: "five syllables, over the tongue's four; a female given name, the Elder of the Marithoa"
    - form: Ithaeluani
      instead: Ithailani
      why: "five syllables, over the tongue's four; a female given name"
    - form: Tavikuanei
      instead: Thavikunei
      why: "five syllables, over the tongue's four; a female given name"
    - form: Ithunovali
      instead: Thunovali
      why: "five syllables, over the tongue's four; a female given name"
    - form: Navoethani
      instead: Navothani
      why: "five syllables, over the tongue's four; a female given name"
    - form: Ithaluori
      instead: Ithaluor
      why: "five syllables, over the tongue's four; the lineage of Olivail, still canopy"
    - form: Luorithuri
      instead: Luorithur
      why: "five syllables, over the tongue's four; the canopy glider"
    - form: Manuluori
      instead: Manuluor
      why: "five syllables, over the tongue's four; the root-canopy tree"
    - form: olitelinei
      instead: olithinei
      why: "five syllables, over the tongue's four; the star-reckoner, Olivail's byname"
    - form: "kaan'sili"
      instead: kaan-sili
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "kaan'vaar"
      instead: kaan-vaar
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "kaan'thari"
      instead: kaan-thari
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "sari'kaan"
      instead: sari-kaan
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "kaan'sari'val"
      instead: kaan-sari-val
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "vaan'ari"
      instead: vaan-ari
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "sari'sul"
      instead: sari-sul
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "kaan'sul"
      instead: kaan-sul
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "Ithavanu'sul"
      instead: Ithavanu-sul
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "Naothuri'sul"
      instead: Naothuri-sul
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "Sul'vaan"
      instead: Sul-vaan
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "Thal'ari"
      instead: Thal-ari
      why: "the apostrophe is the catch, so two joined words take a hyphen"
    - form: "Thári'vaan"
      instead: Thari-vaan
      why: "the apostrophe is the catch, so two joined words take a hyphen"
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Kalihari (ancient isolate)}}
---

Kalihari is a tongue of the Kalihari (ancient isolate) family. Fluency measures how much of Kalihari a speaker commands, from a traveler's few words to the full speech of a native speaker. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

Kalihari is among the oldest living languages on [[place-worldthlrn|Thalorna]], predating all Ankarian human languages by millennia, and it is spoken today by the [[lore-kaliharanclt|Kaliharan]] peoples of [[place-klhrcntnnt|Kalihara]]. The language stands in complete **linguistic isolation**—no known relatives exist anywhere on Thalorna, and no philologist off the island can account for it. The likeliest explanation is also the dullest: a single people on a single landmass, out of contact with every other, speaking for more than a hundred centuries by the islanders' own count whatever their ancestors happened to speak. Isolation of that length does not need a stranger to explain it.

To the untrained ear, Kalihari sounds exotic and flowing: vowel-heavy, with liquid consonants that cascade like water. The language rarely employs harsh stops or heavy consonant clusters. Instead, it privileges open syllables, gliding transitions, and a musical quality unlike anything heard on the Ankarian mainland. This flowing character reflects both the coastal geography of Kalihara and a philosophical worldview emphasizing harmony and interconnection.

Kalihari exists in two forms:

Interior Kalihari
: The pure, classical form spoken in the island's interior, known to outsiders only in fragments

Port Kalihari
: A hybrid variant used in cosmopolitan harbor cities, incorporating [[skill-valtarlng|Valtari]] loanwords and simplified grammar to facilitate trade

Outsiders rarely encounter true Interior Kalihari; most know only the bastardized port variant.

## How Kalihari sounds

Kalihari is liquid island speech, among the oldest tongues of the setting.

**The vowels.** _a_, _i_, _o_ and _u_, and the pairs _ai_ and _ei_. In _ao_ both vowels are said. A doubled _aa_ is sounded long, as in _-kaan_.

**The consonants.** _th_, _r_, _n_, _l_, _v_, _k_, _s_ and _m_. A hyphen joins two words, as in _sari-kaan_.

**Clusters.** At most two consonants together, and only where a stem closing on a consonant takes another stem or an ending, or in a few old words; _th_ is one sound.

**Endings.** Kalihari words end in _-ei_, _-anu_, _-ao_, _-ari_, _-oa_ or _-kaan_.

**What Kalihari leaves out.** Its words seldom run past four syllables, and a word carries no more than one hyphen.

## Phonology

### Consonants

Kalihari has eight consonants, each with the one sound [[doc-prnncthlrn|Pronouncing Thalorna]] gives it, and no others save the _h_ of the island's own name:

- **Liquids**: _l_ and _r_, the commonest consonants; _r_ may be rolled or not
- **Nasals**: _m_ and _n_
- **Soft consonants**: _v_, _s_ and _th_, the _th_ of _thin_
- **The one stop**: _k_, as in _kit_

_th_ is one sound written with two letters, and Kalihari writes _t_ and _h_ nowhere else, save in the island's own name and the names of its people and its tongue: _Kalihara_, _Kaliharan_ and _Kalihari_ are written as the world writes them, and their _h_ is the guide's breath. Inside a stem the consonants stand apart, with a vowel between each. Two consonants meet only where a stem closing on a consonant takes another stem or an ending, as in _kaan-sili_, _Vailkarun_ and _Vaarnei_ (_vaar-_ and _-nei_), and in a few old words such as _silkari_; three never meet. This gives the language its flowing, syllable-heavy quality. A word opens on a vowel or a single consonant, and closes on a vowel or on _n_, _l_, _r_ or _th_.

### Vowels

Four vowels, each said clearly:

- **_a_**, as in _father_: bright and warm
- **_i_**, as in _machine_: bright and close
- **_o_**, a steady _oh_: rounded and warm
- **_u_**, as in _rule_: rounded and distant

Kalihari has no _e_ of its own: an _e_ is written only in the pair _ei_.

**Vowel pairs** are common. _ai_ and _ei_ are one syllable each, read from the left; the guide's other vowel pairs are not Kalihari. Any other two vowels side by side, _ao_ and _oa_ among them, are said apart, each its own syllable: _Ithavao_ is four syllables (i-tha-va-o), and _Ilavoani_ five (i-la-vo-a-ni). A doubled _aa_ is the one held vowel.

### Stress and Prosody

Stress follows the guide's rule: the second-to-last syllable of a word of three or more syllables, and the first of a word of two, which gives the speech a regular rhythm. Kalihari writes no stress mark. The language employs **tonal variation** more subtly than [[skill-kiichek|Kì'ì'chek]]: rising tones at phrase endings signal questions or openness; falling tones close statements. Poetic and ceremonial speech employ exaggerated tonal variation that approaches singing.

Kalihari is often described as "musical" because pitch and rhythm are fundamental to comprehension, not mere inflection.

## Grammar Notes

### Sentence Structure

Kalihari employs **Verb-Subject-Object (VSO)** word order, matching a philosophy in which action comes first, then the actor, then the acted-upon:

_Ithavao Kulanei marivoal_
: "Flows Kulanei the warm stone" (poetic: "Kulanei's warmth flows like stone")

This word order allows the verbal action to establish context before introducing participants—a stylistic choice reflected in Kaliharan storytelling traditions.

### Verbs

Verbs do not change. Temporal reference comes from context or optional adverbs.

Example: _Kuithori rithan_ = "The swift current flows"

### Nouns and Possession

Nouns take no endings. Plurality is optional and often understood from context:

- _Manei_ = "person" or "people" (singular and plural forms are identical)
- _Ithavanu koamanu_ = "Still water deep root" (two concepts in relationship)

**Possession** is marked through word order and optional particles:

- _Ithavanu reiluvao_ = "Still water's old vine" (possessive relationship implied by juxtaposition)
- _Reiluvao ia ithavanu_ = "Old vine of still water" (explicit possessive particle _ia_)

### Adjectives and Modifiers

Adjectives follow nouns, creating a natural flow:

- _Koamanu thuanei_ = "Deep root swift"
- _Ithavanu koruvei_ = "Still water clear"

Adverbs precede the verbs they modify:

- _Thuanei rithan_ = "Swiftly flows"

## Everyday speech

_Silanu ni vi_ means “I see you”; _silanu vi ni_ means “you see me”. The verb
comes first, then its actor and object. _Laruei silanu ni vi_ adds “now” before
the verb. _Vaei ni silavei_ means “I am healthy”; _varurei ni silavei_, “I
become healthy”. The quality follows the subject. _Vaei silua_ is the complete
statement “a house exists”.

_Vaarei ni vanaril_ means “I have a cup”. _Vanaril ia ni_, _vanaril ia vi_ and
_vanaril ia narei_ are “my cup”, “your cup” and “our cup”, with the possession
particle _ia_. _Vaei vanaril ia ni_ means “the cup belongs to me”. The same
particle joins kin in _mava ia mava_, “a parent of a parent”, and _mavua ia
mavalo_, “a sibling's child”. _Manei varai maruvei_ and _manei marai maruvei_
name an adult man and an adult woman. _Mavua varai_ is a son, grown or not;
_mavua varai nu maruvei_ is a boy who is not yet adult. The matching female
phrases name a daughter and a girl.

_Vaarei ni nilua_ means “I feel joy”, literally holding joy. _Nalarei_,
_milaroa_ and _nualei_ in the same place give happiness, pleasure and
contentment. _Morali vuranei_ is the felt fulfillment of desire. _Vanirao_ is
bodily sensation, distinct from emotion, and _virei_ is confidence in one's
ability, while _varalo_ is certainty and _varailo_ truth. A certain belief can
still be false. _Narilia_ is compassion with a wish to relieve suffering, pity
at misfortune, or sympathy that shares another's feeling, joy included.
_Nularui_ is contempt, a judgment that someone is beneath regard.

_Nilari a maorei_, _nilari a thavarei_ and _nilari a mavarei_ are romantic love,
the love of friends and the love of kin. _Nilari a manei lo san savalo_ is
concern for all people, outsiders included, that seeks nothing in return.
_Navuroa_ is sexual desire. _Vaei ni ki thavarei_ means “I share company with a
companion”, close friend or not. _Vaarei ni varilia san siloari_ is committed
belief without proof. _Rualei_ is humble and _soranei_ reverent, as in _vaei ni
soranei a mi_, “I am reverent toward that person”.

_Vaarei mi mulanu larei_ says that the person or thing has a pleasant scent;
_mulanu nurai_ gives an unpleasant scent. _Irei niruvi ni_ means “I inhale”;
_tharei niruvi ni_, “I exhale”. The direction comes before the breathing verb.
_Vanori ni_ means “I sweat”. _Nu thunarei ni niruvi_ means “I cannot breathe”.
_Vaei ni minurila_ means “I am sated”, full after eating or drinking. _San
silarili_, without sight, is blind, and _san niruili_, without hearing, deaf.
_Thavirua_ is lame. _Siruei_ is conscious and _nu siruei_ unconscious. _Kalarua
ki sunaroa_ is feverish, literally hot with illness.

_Mirarei ni vanaril a vi_ means “I give a cup to you”. _Thorurei ni vanaril a vi_
means “I bring a cup to you”. _Thararei ni vanaril ir silua_ means “I put a cup
inside the house”. _Tharurei ni tha silua_ means “I leave the house”; _tharuvei
ni a silua_, “I arrive at the house”. _Valovei ni vanaril_ is “I drop a cup”.
_Sorarei ni ki naruei narua_ is “I shout”, literally speaking with a loud voice.
_Sorarei ni ki naruei nirei niraloa_ is “I whisper”, speaking with a quiet,
breathy voice. _Sararai_ is to threaten: to show an intent to cause harm.
_Salurei_ heals a body or repairs an ordinary object.

_Vaarei ni vanaril unao_ means “I have two cups”; the noun takes no plural
ending. _Vaarei ni vanaril raorei sorei vanaril ia vi_ compares my count of cups
to yours, and _vaarei ni vanuei raorei sorei vanuei ia vi_ compares amounts of
water. _Raorei sorei siraroa nuruei lo_ is more than every other amount, and so
“most”; _rirei_ in its place gives “least”. With counted things, _soraloa_ takes
the place of _siraroa_. _Larilo_ and _nurilo_ as the standard give “best” and
“worst”. _Unai siruao unao_ is one of the two; _nurei siruao unao_, neither of
the two. _Unaruei_ and _unaruo_ are equal halves and quarters.

_Vaei ni ir surarei unarua_ means “I am in position seven”; _vaei ni ir surarei
unarei_, “I am in position eight”. The number names the position. _Surarei_ also
names where a body stands. _Naruvei naruvoa unoro_ means “near but below ten”,
almost ten. _Sarui unoro_ is about ten; _sorui unoro_, exactly ten. _Veirua
nival_ is tiny and _veirua kaorei_ huge. _Ralorei_, long in space, differs from
_loravei_, long in time.

_Lirui vanurai thurei ni_ means “I come before the rain”; _lirua vanurai_ gives
after the rain. _Larui minaloa minu ni_ means “I eat during the meal”, and the
same phrase serves for “while eating”. _Laruarei vanurai_ lasts until the rain;
_laruaro vanurai_ begins at the rain and lasts to the time spoken of. Any event
or time takes the place of the rain or the meal. _Ir loria unai_, _ir loria
unao_ and _ir loria luei_ count one, two and many occasions. _Ir loria arai nu
thurei mi_ means “that person never comes”, literally that there is no occasion
on which they come. The time phrase comes before the negated verb. _San loria_
means “without an occasion”. _Lararei_ means again. _Laravei thurei mi_ is “that
person already comes”; _varao thurei mi_, “that person still comes”. _Lararua nu
thurei mi_ is “that person has not come yet”. These time words come before the
verb, which keeps its one form.

_Silanu norai vi_ asks “who sees you?”; _silanu vi norai_ asks “whom do you
see?” _Vaei norui larei_ asks “which is good?” of a set already named. _Nu vaei
mi ir sirana arai_ means that the person or thing is nowhere, literally that
there is no place where it is. _San sirana_ means “without a place”. _Vaei vi ir
norava_ asks where you are; _ir noravo thurei vi_ asks when you come. _Thaarei vi
mirei norua_ asks the reason for going; _thaarei vi thori norua_ asks its purpose.
_Noraru thoravei vi_ asks how you do it. _Vaei soraloa ia vanaril norua_ asks how
many cups; _vaei siraroa ia vanuei norua_ asks how much water. _Vaei vanaril sai
ia norai_ asks whose cup this is. _Mirarei vi vanaril a norai_ asks to whom you
give a cup; _thurei vi tha norava_ asks from where you come. _Thurei vi_ with a
rising tone at the end asks “do you come?”; the same words said as a statement
say that you come. _Sarei vi norua_ asks for the point to be made clear. _Silanu
ni nia_ means “I see myself”; _silanu mi nia_, “that person sees themself”.
_Nia_ is the subject of its own clause.

_Varoa vaei mi silavei_ means “that person is truly healthy”. _Saravua thurei mi_
means “supposedly that person comes”, a reported claim the speaker does not
vouch for. _Varaloa_ gives assurance, _virarei_ possibility, and _virarua_
probability. _Sarunao_ is a lie told to deceive; _saruro_ is any false
statement, an honest mistake included. _Sorarua_ is dishonest, and an incorrect
answer given sincerely is not _sorarua_.

_Niri irinei vaei vi nirilo thaarei ni_ means “if you are here, then I go”.
_Nuniri irinei vaei vi nirilo thaarei ni_ means “unless you are here, then I go”:
if you are not here, I go. _Thurei vi nirila thaarei ni_ means “you come,
otherwise I go”. _Tharili vaei mi thorovei, thurei mi_ means “although that person
is tired, they come”. _Noalo thurei mi noei thaarei mi_ offers either coming or
going; _nunoalo thurei mi nunoalo thaarei mi_ is neither. _Nailo thurei mi naei
sorarei mi_ is both coming and speaking. _Sirurei mi norei thurei mi noei nu
thurei mi_ means “that person considers whether they come or do not come”. _Manei
unao, varoli thavarei naei mavarei_ names two people, a friend and a kinsman.
_Thaarei ni thori silaroa_ means “I go for safety”, naming a purpose.

_Thunarei ni thaarei_ means “I can go”; _nu thunarei ni thaarei_, “I cannot go”.
_Thuvarei ni thaarei_ means “I may go”, with leave to go. _Virarei thurei mi_ means
“that person might come”. _Thuvorei ni thaarei_ means “I must go”; _thuvorei ni nu
thaarei_, “I must not go”. _Nu thuvorei ni thaarei_ means “I am not obliged to go”.
_Thuvalei ni thaarei_ advises going. _Thuvuroa_ is optional: permitted and not
required. _Thuvari mi vi_ gives you leave for the thing already spoken of;
_thuvurei mi vi_ forbids it.

The old blessing _theiluori koruvei availith_ welcomes an arrival and is said
whole. _Silaroa a vi_ wishes safety at parting. _Laru savarei vi ni_ is “help
me, please”. A request has no imperative ending: _laru_ opens it as a courtesy.
_Larovei ni vi_ thanks you; _san miralo_ answers thanks with “no debt”, the
usual “you are welcome”. _Vaarei ni naloa ia thoralo ia ni_ expresses regret;
_laru sulurei vi ni_ asks forgiveness. _Siraloa ni mi_ says that one
understands, and _nu siraloa ni mi_ that one does not. _Noraru sarei vi mi_ asks
how to say the thing in question; _vaei saruiro ia vonarei sai norua_ asks what
this is called. _Vaei mi varaei_ with a rising tone asks “really, is that true?”

## Script and Literacy

Ordinary Kaliharans do not write. They keep what they know by oral history and by [[skill-vaarthari|Vaarthari]], the learned discipline of deep memorization, and the people's archive is what they recite and remember. The carved slabs and inscribed plaques in the sanctuary archives are Kaliharan work, and only the keepers know what their marks call up.

The few stone marks of the sanctuary archives are too few to make a script or a language. Each is a sign of meaning, not text. What it stands for is held in memory by the keepers and recited, and the mark calls it up only for those who tend the relics, the Ithakan keepers and custodians.

Memorization does what writing does elsewhere. Vaarthari keeps a lineage, a pact or a season's account exact, and it is secure as a book is not, because knowledge passes only by being taught and nobody can take it by stealing a page or copying an inscription. The keepers know what the marks call up but seldom need them, since they carry on the memorization themselves, and they closely guard the procedures used to tend the inherited works, without knowing their underlying principles. Valtari has no script of its own, so port Kaliharans who deal with foreigners hire a scribe who sets the transaction down in whatever foreign letters he knows.

## Historical Development

In their private account, the Kaliharans trace their civilization to teachers they call Ithari, who came before them and departed long ago. They do not share that name or account at the ports. They do not claim the tongue from them. By their own account those people left no word of any kind behind them and were never heard to speak—what was received was understanding, not language—so Kalihari is held to be the islanders' own, enlarged over eighty centuries by everything they were given to name. No scholar outside the island can test any part of that account, and none has been permitted to try. What the foreign evidence supports is the isolation itself and nothing further.

The language has **changed very little in core structure** over recorded history, held in place by Kaliharan conservatism and reverence for ancestral knowledge. However, **vocabulary has evolved** with geography and trade:

- **Ancient layer** (the stratum Kaliharans date to the teaching): Core spirituality, cosmology, natural phenomena
- **Classical layer** (the island's own development): Administrative, architectural, philosophical terms
- **Modern layer** (port contact): Valtari borrowings, trade vocabulary, words for new tools and crafts

Port Kalihari retains perhaps 70% of Interior Kalihari vocabulary; the remaining 30% is Valtari loanwords and simplified forms.

## Regional Dialects

Geographic and cultural separation has produced subtle but noticeable dialects:

- **Interior High Speech** (the interior): Purest form, slowest pronunciation, most conservative grammar. Considered the prestige dialect by Kaliharans.
- **Coastal variants**: Faster speech and Valtari loanwords. Regional ports ([[place-ilovanu|Ilovanu]], [[place-vashuran|Vasuran]]) have their own coastal flavors.
- **Sacred register**: Employed in rituals and formal contexts. Old words, elevated vocabulary, exaggerated tonal patterns.

A trader from Ilovanu sounds practical and modern beside an interior elder, whose Kalihari sounds ceremonial and ancient.

## Sample Phrases

_Kuithori rithan ithavanu-ia_
: "The swift current flows from still water" (poetic observation about origins)

_Marivoal koathei nailithuri_
: "Warm stone speaks to tall ferns" (metaphorical communication)

_Theiluori koruvei availith_
: "Bright canopy shelters the graceful one" (blessing or welcome)

_Ithavanu rithan availith koamanu_
: "Still water flows to shelter the deep root" (wisdom or philosophical statement)

_Naoluvithei korivani_
: "Green wind dances with flowing water" (celebration or joy)

## Related Languages

Kalihari is a **complete isolate** with no known relatives on Thalorna. Its isolation raises historical questions nobody can answer: what the islanders spoke before the record begins, and whether lost languages lie buried at sites no one has been allowed to dig. Scholars remain baffled, and have nothing to work from but the language itself.

Linguistically, Kalihari shares **no demonstrable connection** to any other Thalorna language family. Phonologically, it is unique in its vowel emphasis and consonantal gentleness. Grammatically, its VSO word order is rare. Its deep antiquity and isolation give scholars of the history of languages an example they find nowhere else.

## Naming Traditions

### Structure and Philosophy

Kalihari names are **melodic and compound**, reflecting a civilization that views all things as interconnected. Names typically comprise two elements:

1. **Personal name** (given name): Usually 2-3 syllables, often nature-inspired or relating to qualities of water, light, growth, or movement
2. **Lineage name** (family name): A compound form whose components reference natural features or forces

Lineage names are **matrilineal in the interior**; port cities may follow either parent's line depending on cosmopolitan influence.

### Personal Names

Personal names are chosen for their resonance and meaning:

_Kulanei_
: "One who flows" (adaptability, fluidity)

_Makithua_
: "Great stone" (stability, strength)

_Availith_
: "High shelter" (protection, grace)

Parents often name children to reflect circumstances of birth:

- A child born during flood season might be _Kuithani_ ("swift current baby")
- A child born at dawn might be _Luavithei_ ("dawn fire one")

### Lineage Names

Lineage names are **compound descriptors of natural phenomena**, encoding both literal meaning and spiritual significance:

- _Ithavanu_ = "still water" (calmness, reflection, depth)
- _Koamanei_ = "deep root" (foundation, permanence, hidden wisdom)
- _Theiluori_ = "bright canopy" (protection, growth, abundance)
- _Marivoal_ = "warm stone" (strength, heat, steadfastness)
- _Naothuri_ = "green wind" (renewal, change, life force)

Understanding a Kaliharan's lineage name requires knowledge of [[affiliation-tharivaan|Thari-vaan]] cosmology—the Kaliharan spiritual system that sees all natural forces as expressions of sacred interconnection. To be born of "bright canopy" lineage is to carry the spiritual weight of growth and protection.

### Household Names

Inside a Kaliharan house, a long given name is not said in full. A woman named _Koaluithei_ is _Luithei_ to her mother, her sisters and her children, and _Koaluithei_ to everyone else. This short form is her **household name**, and nobody chose it: it is the end of her given name, cut where the language's own stress falls, so it was settled the day she was named.

The household name is formed by rule:

1. **Count the syllables of the given name.** Follow the vowel groups in [[doc-prnncthlrn|Pronouncing Thalorna]]: the Kalihari pairs _ai_ and _ei_ count as one syllable each, read from the left. Other adjacent vowels, including _ao_ and _oa_, are said apart. _Ilavoani_ is five syllables (i-la-vo-a-ni); _Theivoanei_ is four (thei-vo-a-nei).
2. **Only a name of four syllables or more can have a household name.** A name of three or fewer is already the length a household says, and everyone uses it whole: _Kulanei_ has no household name. _Kuithani_ (ku-i-tha-ni) gives _Thani_, and _Theivoanei_ gives _Voanei_.
3. **Cut at the second-to-last syllable.** That syllable carries the stress, and the household name runs from its consonant to the end of the name: _Marivano_ (ma-ri-va-no) gives _Vano_.
4. **Where that syllable is a bare vowel, reach back to the nearest syllable that opens on a consonant.** _Oruanei_ (o-ru-a-nei) gives _Ruanei_. If that is the first syllable, the name is used whole and has no separate household name: _Thaoari_ (tha-o-a-ri) stays _Thaoari_.

Nothing is added. A household name takes no ending, no doubled syllable and no endearment, so it obeys the tongue's sound rules because the given name does. It is the part of the name a household hears loudest when the name is called across a garden.

| Household name | Given name | Syllables      |
| -------------- | ---------- | -------------- |
| `Vao`          | Luarivao   | lu-a-ri-va-o   |
| `Vano`         | Marivano   | ma-ri-va-no    |
| `Vori`         | Ilavori    | i-la-vo-ri     |
| `Ruanei`       | Oruanei    | o-ru-a-nei     |
| `Vuanei`       | Thavuanei  | tha-vu-a-nei   |
| `Thari`        | Avothari   | a-vo-tha-ri    |
| `Lua`          | Makilua    | ma-ki-lu-a     |
| `Theia`        | Oritheia   | o-ri-thei-a    |
| `Vani`         | Korivani   | ko-ri-va-ni    |
| `Voani`        | Ilavoani   | i-la-vo-a-ni   |
| `Votha`        | Marivotha  | ma-ri-vo-tha   |
| `Luithei`      | Koaluithei | ko-a-lu-i-thei |
| `Kunei`        | Thavikunei | tha-vi-ku-nei  |
| `Voni`         | Reithavoni | rei-tha-vo-ni  |
| `Thani`        | Kuithani   | ku-i-tha-ni    |
| `Voanei`       | Theivoanei | thei-vo-a-nei  |
| —              | Thaoari    | tha-o-a-ri     |

The household name belongs to the house. In the interior that is the mother's line; in the ports it is whichever house a person was raised in. Kin use it, and so do those raised under the same roof. It is spoken only: the full name opens every account a Kaliharan holds, is recited in the household's and the lineage's memory, and is the only name a council or a custodian uses. Household names repeat freely from one house to the next—there are a great many _Vori_ on the island—which troubles nobody, because the name is never used where two houses meet.

An outsider who uses a household name is claiming a place in the house that he does not have. Between Kaliharans this is presumption of the same kind as unsolicited explanation, and it is answered the same way: with the full name, said back, and nothing more. A foreigner is not told the household name at all.

### Port Variants

A port Kaliharan who deals with foreigners gives them a Valtari trade name. The trade name serves on the quays and in foreign ledgers. The given and lineage names serve among Kaliharans, and the household name stays inside the house.

## Name Lists

### Male Given Names

Ithavao Kulanei Makithua Reivano Thavokai Anorivei Luathin Veithari Koamanu Irivail Makathua Thaoari Navathei Oruanei Kaluvao Theimanu Avothari Rinukai Ithovali Thavuanei Luarivao Koathei Manothua Veithanu Arovail Thuanei Ilavori Reikao Naothei Kurivail Thavaori Luanathei Ithakoa Marivano Theiluao Korivai Avunithei Reithuano Narivail Olathin Thavikoa Ithunei Kualorei Maithivao Thovunei Aneithari Vaokunei Reithavao Luothei Navokai

### Female Given Names

Availith Kuithani Makilua Reithova Thailani Inovari Luavithei Koathini Vailuani Oritheia Nailuvao Maithori Thaikunei Avolitha Reithani Kuivalei Ithavori Naomithei Tharivoa Luanithei Korivani Mailithoa Veithunai Arovithei Thulianei Ilavoani Reithunoa Naithivari Kuomithei Thavailith Luorithei Ithailani Marivotha Theivoanei Koaluithei Avunithoa Reithovani Naoluvithei Olathivei Thavikunei Thunovali Kuailithei Maithivoa Thovuanei Aneithovai Vaokithei Reithavoni Luothivei Navothani Kithivori

### Lineage Names

Ithavanu—"still water" Koamanei—"deep root" Theiluori—"bright canopy" Marivoal—"warm stone" Naothuri—"green wind" Reiluvao—"old vine" Avothani—"high ridge" Kuithori—"swift current" Thavoali—"broad leaf" Luanithei—"dawn fire" Vailukoa—"coral shore" Ithorinu—"rain song" Koathivai—"dark soil" Theinuvail—"silver mist" Marithoa—"river bend" Nailithuri—"tall fern" Reikovail—"red earth" Avoluthei—"cloud pass" Kuomanei—"sleeping mountain" Thavurithei—"tide pool" Luakovan—"sun path" Ithivanoa—"mossy stone" Koaluthei—"thunder root" Narivothei—"clear spring" Maithukoa—"wild orchid" Theilavori—"wet season" Reithovani—"black sand" Avonithei—"star current" Kuathivil—"deep forest" Thavunithei—"bird call"

## Kalihari Lexicon {#lexicon}

A ship bound for [[place-klhrcntnnt|Kalihara]] hears two registers of one tongue. On the quays of [[place-ilovanu|Ilovanu]] and the smaller ports the islanders speak Kalihari quickly, threaded with the harbor pidgin; in the interior the custodians speak it slowly, and name their ranks and their tending in it: the kaan-sili who watches, the kaan-vaar who holds. This page is the word-hoard of both: the stems, what each ending makes of them, the rules a new word is built by, and the register of every name the setting gives on the island.

A Kalihari word is built of stems set side by side. _Itha-_ is still and _vanu-_ is water, and _ithavanu_ is still water, a lineage name. In a custodial word a hyphen joins the two stems and adds no sound, as [[doc-prnncthlrn|Pronouncing Thalorna]] reads a hyphen: _kaan-_ is to keep and _sili-_ is to watch, and kaan-sili is the one who keeps by watching, a custodian in training. A handful of endings make a person of a stem: _kula-_ is to flow, and _kulanei_ is one who flows.

The sound of Kalihari is open and liquid. Consonants are few and soft, nearly every syllable ends on its vowel, and vowels stand together freely, each its own syllable unless it makes one of the diphthongs the language note names. Stress falls on the second-last syllable.

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited: a noun in its plain form, a verb in its bare form. A form that closes on a hyphen is a bound stem, which never stands alone. A word made of smaller parts names the stems and the ending the form is made of, joined by `+`, and the form is exactly what the suffix table makes of them.

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-kalihrlng'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide; see [[doc-prnncthlrn|Pronouncing Thalorna]].

### Word edges

A word opens on a vowel or a single consonant, and closes on a vowel or on one of the consonants below. A bound stem, written with a closing hyphen, closes on anything.

```sql
SELECT CASE edge WHEN 'closeConsonant' THEN 'Consonants that close a word' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-kalihrlng' ORDER BY position
```

### Clusters

Consonants stand apart, a vowel between each, inside a stem. Two meet where a stem closing on a consonant takes another stem or an ending, as in kaan-sili and Vaarnei, and in a few old words such as silkari.

```sql
SELECT 'Most consonants together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-kalihrlng'
```

## Building words {#building-words}

Two moves make every built word on this page. **Stems set side by side** make a compound, the first stem marking the second: _koa-_ deep and _manu-_ root give _koamanu_, a deep root. In the custodians' words a hyphen joins the stems and adds no sound. **An ending on a stem** makes a person of it.

### Suffixes

```sql
SELECT '`' || form || '`' AS "Suffix", attaches AS "Stem", gloss AS "Makes", coalesce(nullif(array_to_string(list_transform(examples, e -> regexp_replace(e, '^(\S+) > ([^\s,;]+)', '_\1_ > _\2_')), ', '), ''), '—') AS "Example"
FROM affixes
WHERE language = 'thalorna-note-skill-kalihrlng'
ORDER BY position
```

## Words {#words}

### The keeping

The custodians' words are compounds of a few old stems, and every rank of the Ithakan is a kind of keeping: by watching, by holding, by remembering what came before. The precursors themselves are _ithari_, those who came before, and the substance of their works is ithasul. The work of a lineage village is _sari-sul_, a tending-stone, and a piece of the substance small enough to carry is _kaan-sul_, a held stone.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from", coalesce(array_to_string(list_transform(attested, a -> '[[' || a || '|]]'), ', '), '—') AS "Attested"
FROM words
WHERE language = 'thalorna-note-skill-kalihrlng' AND field = 'The keeping' AND split_part(class, ' ', 1) IN ('name', 'stem', 'pref')
ORDER BY position
```

### Water, stone and growing things

Lineage names are compounds of these stems, and so are the ports of Ilovanu and [[place-nalurithan|Nalurithan]]. The compounds below have attested parts.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from", coalesce(array_to_string(list_transform(attested, a -> '[[' || a || '|]]'), ', '), '—') AS "Attested"
FROM words
WHERE language = 'thalorna-note-skill-kalihrlng' AND field = 'Water, stone and growing things' AND split_part(class, ' ', 1) IN ('name', 'stem', 'pref')
ORDER BY position
```

### People and the house

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from", coalesce(array_to_string(list_transform(attested, a -> '[[' || a || '|]]'), ', '), '—') AS "Attested"
FROM words
WHERE language = 'thalorna-note-skill-kalihrlng' AND field = 'People and the house' AND split_part(class, ' ', 1) IN ('name', 'stem', 'pref')
ORDER BY position
```

## Making names {#making-names}

**A Kaliharan person** carries a given name and a lineage name, the given name first. A given name is often a stem with _-nei_, the one who does a thing: [[being-tvnrthr|Thavonei Reithuri]] is _thavo-_ with _-nei_, one who walks beside, a fitting name for a caravan guard. A lineage name is a compound of two stems of the island's ground and weather: _Reithuri_ is _rei-_ old and _thuri-_ wind. A given name of four syllables or more also has a short household name, which is said and never written.

**A port** is a compound naming what the place is to the island: [[place-ilovanu|Ilovanu]] is _ilo-_ door and _vanu-_ water, the water-door through which the world is admitted, and [[place-nalurithan|Nalurithan]] is _nalu-_ a river mouth with _rithan_ to flow, the running mouth on which the town stands.

**A byname** is a word of the language given to a stranger the port has no other name for. The old scholar of the pilots' observatory on [[place-telvari|Thilvari]] is _[Olithinei]{.name data-type="being/npc"}_, the star-reckoner.

## Scope {#scope}

The register below holds every name of every note on the island of Kalihara. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'folders' THEN 'folder' WHEN 'cultures' THEN 'culture' WHEN 'parents' THEN 'parent' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-kalihrlng' AND kind <> 'skip'
GROUP BY kind ORDER BY CASE kind WHEN 'folders' THEN 0 WHEN 'cultures' THEN 1 WHEN 'parents' THEN 2 WHEN 'addresses' THEN 3 END
```

## Attested names {#attested-names}

Every name the setting gives a person, place, polity, rank or thing of Kalihara, with the note where it is met. A name built from this page shows how; a name the tongue uses that is not built from it shows `—`, and a name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'kalihari' THEN ', [[' || tongue_language || '|Kalihari]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-kalihrlng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue",
       coalesce(array_to_string(list_transform(built, x -> '`' || x || '`'), ' + '), '—') AS "Built from"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-kalihrlng' ORDER BY position
```

## Retired names {#retired-names}

A retired name is one the setting does not write: a word or a name of an Earth language. Each stands below with the name written in its place, and no page writes it, however accented. A `terran_analog` comment names the Earth source on purpose and is not read.

```sql
SELECT '`' || form || '`' AS "Retired",
       coalesce(array_to_string(list_transform(instead, x -> '`' || x || '`'), ', '), '—') AS "Written instead",
       why AS "Why"
FROM retired WHERE language = 'thalorna-note-skill-kalihrlng' ORDER BY position
```
