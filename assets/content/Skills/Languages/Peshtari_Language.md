---
shortcode: peshtarilng
name: {full: Peshtari Language, pesh: {full: lodor}}
type: skill
subType: language
description: "The unwritten tongue of Eilwìth's five tribal peoples, grown from the speech of the Pelwar refugees and the Varkhad who came among them: short words of a and o, soft inside and hard at the close."
tags: []
data:
  roman: "abdeghiklmnoprstuvw0123456789-"
  core: true
  abbreviation: Pesh.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  elements:
    - form: -akh
      position: closing
      sense: "a man's name, among the Peshtar tribes"
      examples: [bronnakh, korbakh]
    - form: -og
      position: closing
      sense: "a man's name, among the Peshtar tribes"
      examples: [sennog, dorrog]
    - form: -en
      position: closing
      sense: "a man's name, among the Peshtar tribes"
      examples: [lorgen]
    - form: -a
      position: closing
      sense: "a woman's name, among the Peshtar tribes and the Seilvri"
      examples: [galla, neilwa, sailva, verla]
    - form: -et
      position: closing
      sense: "a woman's name, among the Peshtar tribes"
      examples: [keldet, morget]
    - form: -ain
      position: closing
      sense: "a woman's name, among the Peshtar tribes"
      examples: [taskain, kelain]
    - {form: -um, position: closing, sense: "a man's name, among the Durrask", examples: [kadrum]}
    - {form: -ud, position: closing, sense: "a man's name, among the Durrask", examples: [hossud]}
    - form: -osk
      position: closing
      sense: "a man's name, among the Durrask"
      examples: [dumrosk]
    - {form: -ka, position: closing, sense: "a woman's name, among the Durrask", examples: [hudka]}
    - {form: -ra, position: closing, sense: "a woman's name, among the Durrask", examples: [sumra]}
    - {form: -ir, position: closing, sense: "a man's name, among the Seilvri", examples: [arvanir]}
    - {form: -an, position: closing, sense: "a man's name, among the Seilvri", examples: [selvan]}
    - form: -ar
      position: closing
      sense: "the people of it: a tribe, or a whole people"
      examples: [kelgar, bradhar, lonagar, peshtar, dolgar]
    - form: -ask
      position: closing
      sense: "the people of it, in the Durrask way of speaking"
      examples: [durrask]
    - form: -ri
      position: closing
      sense: "a wood or a place, in the Seilvri way of speaking"
      examples: [teilvari]
  fields:
    - {name: "Speech and the kept word", holds: "Speech, the word given, and the bargain."}
    - name: "Kin and clan"
      holds: "The household, the clan and the tribe, and those who lead them."
    - name: "Land and weather"
      holds: "The country the five peoples live in, and what comes over it."
    - name: "Herds and beasts"
      holds: "The animals kept, hunted and fought, and what is taken from the sea."
    - name: "Raid, war and the dead"
      holds: "Taking, fighting, giving and dying, and the words each people keeps for them."
    - {name: "Common words", holds: "Verbs and qualities used in every kind of talk."}
    - name: "Senses and feeling"
      holds: "What a speaker sees, hears, tastes and feels, and the passions and loves of a clan."
    - name: "Body and needs"
      holds: "The body and its parts, food, water, sleep, birth, health and death."
    - name: "House and goods"
      holds: "The winter roof, its hearth and tools, cloth, rope and what is worn."
    - {name: "Numbers and colors", holds: "Counting, measure and quantity, and the colors."}
    - name: "Place and time"
      holds: "Where and when: direction, nearness, the hours of the day, the seasons and the years."
    - {name: "Acts", holds: "What a person does: moving, making, speaking, thinking and fighting."}
  grammar: {plural: [{ending: "", becomes: en}], verbs: {invariant: true}}
  words:
    - form: lodor
      class: n
      field: Speech and the kept word
      gloss: "the speaking: the tongue itself, as its speakers name it"
    - {form: lodel, class: n, field: Speech and the kept word, gloss: "a word; speech"}
    - form: lodek
      class: n
      field: Speech and the kept word
      gloss: "a promise; a word given and kept"
    - form: bargal
      class: n
      field: Speech and the kept word
      gloss: "a bargain struck with a stranger"
    - {form: nain, class: n, field: Kin and clan, gloss: mother, concept: mother}
    - {form: abok, class: n, field: Kin and clan, gloss: father, concept: father}
    - {form: bodel, class: n, field: Kin and clan, gloss: child, concept: child}
    - form: drog
      class: n
      field: Kin and clan
      gloss: "a clan: a few hundred people of one descent"
      concept: clan
    - form: gorsa
      class: n
      field: Kin and clan
      gloss: "a tribe: the clans that gather at one stone circle"
      concept: tribe
    - {form: tolas, class: n, field: Kin and clan, gloss: "a household under one winter roof"}
    - form: kaileg
      class: n
      field: Kin and clan
      gloss: "a shaman, who keeps a clan's rites and its quarrels"
    - form: skelad
      class: n
      field: Kin and clan
      gloss: "a war-chief, who leads a clan's fighters"
    - form: drakhel
      class: n
      field: Kin and clan
      gloss: "a War-Leader, named to lead a tribe in a war"
    - {form: esdrog, class: n, field: Kin and clan, gloss: "one put out of the clan; the Clanless"}
    - {form: loban, class: n, field: Land and weather, gloss: "a glen", concept: valley}
    - {form: roskal, class: n, field: Land and weather, gloss: "the open moor"}
    - form: keldor
      class: n
      field: Land and weather
      gloss: "a wood; the forest"
      concept: forest
    - {form: grak, class: n, field: Land and weather, gloss: "a stone", concept: stone}
    - {form: lorn, class: n, field: Land and weather, gloss: "a ring"}
    - form: graklorn
      class: n
      field: Land and weather
      gloss: "a stone circle, where a tribe gathers"
    - {form: sedal, class: n, field: Land and weather, gloss: "a river", concept: river}
    - {form: bornak, class: n, field: Land and weather, gloss: "the sea", concept: sea}
    - {form: laidhor, class: n, field: Land and weather, gloss: "fog; mist"}
    - {form: skelan, class: n, field: Land and weather, gloss: "snow", concept: snow}
    - {form: broun, class: n, field: Land and weather, gloss: "rain", concept: rain}
    - {form: sloun, class: n, field: Land and weather, gloss: "wind", concept: wind}
    - {form: olag, class: n, field: Land and weather, gloss: "the sun", concept: sun}
    - {form: nokel, class: n, field: Land and weather, gloss: "night", concept: night}
    - {form: gelad, class: n, field: Land and weather, gloss: "a pasture; summer grazing"}
    - {form: garbod, class: n, field: Herds and beasts, gloss: "a cow; cattle"}
    - {form: gronel, class: n, field: Herds and beasts, gloss: "a herd"}
    - {form: skarod, class: n, field: Herds and beasts, gloss: "a horse: the ridden one"}
    - {form: loura, class: n, field: Herds and beasts, gloss: "a mare"}
    - {form: oskel, class: n, field: Herds and beasts, gloss: "a sheep"}
    - {form: barod, class: n, field: Herds and beasts, gloss: "a pig"}
    - {form: ardel, class: n, field: Herds and beasts, gloss: "a deer"}
    - {form: sklag, class: n, field: Herds and beasts, gloss: "a wolf"}
    - {form: konag, class: n, field: Herds and beasts, gloss: "a dog"}
    - {form: oslek, class: n, field: Herds and beasts, gloss: "a fish", concept: fish}
    - {form: sorok, class: n, field: Herds and beasts, gloss: "salt"}
    - {form: kesh, class: n, field: Herds and beasts, gloss: "a skin boat"}
    - form: krosk
      class: n
      field: "Raid, war and the dead"
      gloss: "a raid for cattle or horses, done without killing"
    - form: drakh
      class: n
      field: "Raid, war and the dead"
      gloss: "war: fighting to kill, until blood is paid"
      concept: war
    - {form: rodak, class: n, field: "Raid, war and the dead", gloss: "blood", concept: blood}
    - {form: dolakh, class: n, field: "Raid, war and the dead", gloss: "death", concept: death}
    - form: dolgar
      class: n
      field: "Raid, war and the dead"
      gloss: "the dead, spoken of as a people"
    - {form: slagor, class: n, field: "Raid, war and the dead", gloss: "a spear"}
    - form: aglon
      class: n
      field: "Raid, war and the dead"
      gloss: "fire; a gathering fire"
      concept: fire
    - form: olben
      class: n
      field: "Raid, war and the dead"
      gloss: "a gift; a thing given away"
      concept: gift
    - {form: skodag, class: n, field: "Raid, war and the dead", gloss: "a hunt"}
    - form: dummak
      class: n
      field: "Raid, war and the dead"
      gloss: "the count of deaths a realm owes, in the Durrask way of speaking"
    - form: humrad
      class: n
      field: "Raid, war and the dead"
      gloss: "a walled stead, in the Durrask way of speaking"
    - form: vailen
      class: n
      field: "Raid, war and the dead"
      gloss: "stillness; the silence kept for the dead, in the Seilvri way of speaking"
    - {form: lodas, class: v, field: Common words, gloss: "to speak", concept: speak}
    - {form: skaren, class: v, field: Common words, gloss: "to ride"}
    - {form: krob, class: v, field: Common words, gloss: "to take", concept: take}
    - {form: benak, class: v, field: Common words, gloss: "to give", concept: give}
    - {form: dolan, class: v, field: Common words, gloss: "to die", concept: die}
    - {form: kolad, class: v, field: Common words, gloss: "to keep; to hold", concept: hold}
    - {form: lagod, class: v, field: Common words, gloss: "to go", concept: go}
    - {form: soran, class: adj, field: Common words, gloss: "good", concept: good}
    - {form: gorbak, class: adj, field: Common words, gloss: "bad", concept: bad}
    - {form: senak, class: adj, field: Common words, gloss: "old", concept: [old, old-object]}
    - {form: oldag, class: adj, field: Common words, gloss: "great; large", concept: big}
    - {form: lugen, class: adj, field: Common words, gloss: "small", concept: small}
    - form: "slaigrour"
      class: v
      field: "Senses and feeling"
      gloss: "to see"
      concept: see-verb
      source: {kind: coined}
    - form: "skoulesekh"
      class: n
      field: "Senses and feeling"
      gloss: "a sight; what is seen"
      concept: see-noun
      source: {kind: coined}
    - form: "slelis"
      class: v
      field: "Senses and feeling"
      gloss: "to hear"
      concept: hear-verb
      source: {kind: coined}
    - form: "gror"
      class: n
      field: "Senses and feeling"
      gloss: "a sound"
      concept: hear-noun
      source: {kind: coined}
    - form: "goghikh"
      class: v
      field: "Senses and feeling"
      gloss: "to smell"
      concept: smell-verb
      source: {kind: coined}
    - form: "gagolak"
      class: n
      field: "Senses and feeling"
      gloss: "a smell; a scent"
      concept: smell-noun
      source: {kind: coined}
    - form: "andek"
      class: v
      field: "Senses and feeling"
      gloss: "to taste"
      concept: taste-verb
      source: {kind: coined}
    - form: "koron"
      class: n
      field: "Senses and feeling"
      gloss: "a taste; a flavor"
      concept: taste-noun
      source: {kind: coined}
    - form: "skobesh"
      class: v
      field: "Senses and feeling"
      gloss: "to touch; to feel with the hand"
      concept: touch-verb
      source: {kind: coined}
    - form: "maghel"
      class: n
      field: "Senses and feeling"
      gloss: "a touch"
      concept: touch-noun
      source: {kind: coined}
    - form: "tadlas"
      class: v
      field: "Senses and feeling"
      gloss: "to look"
      concept: look
      source: {kind: coined}
    - form: "drabok"
      class: v
      field: "Senses and feeling"
      gloss: "to watch; to observe attentively"
      concept: watch
      source: {kind: coined}
    - form: "doudhal"
      class: n
      field: "Senses and feeling"
      gloss: "appearance; how a thing looks"
      concept: appearance
      source: {kind: coined}
    - form: "deseshaik"
      class: adj
      field: "Senses and feeling"
      gloss: "visible"
      concept: visible
      source: {kind: coined}
    - form: "nakle"
      class: adj
      field: "Senses and feeling"
      gloss: "invisible"
      concept: invisible
      source: {kind: coined}
    - form: "dolbebel"
      class: v
      field: "Senses and feeling"
      gloss: "to listen"
      concept: listen
      source: {kind: coined}
    - form: "kokeg"
      class: n
      field: "Senses and feeling"
      gloss: "noise"
      concept: noise
      source: {kind: coined}
    - form: "tebam"
      class: n
      field: "Senses and feeling"
      gloss: "voice"
      concept: voice
      source: {kind: coined}
    - form: "eldig"
      class: n
      field: "Senses and feeling"
      gloss: "silence"
      concept: silence
      source: {kind: coined}
    - form: "beb"
      class: adj
      field: "Senses and feeling"
      gloss: "loud"
      concept: loud
      source: {kind: coined}
    - form: "halag"
      class: adj
      field: "Senses and feeling"
      gloss: "quiet"
      concept: quiet
      source: {kind: coined}
    - form: "aded"
      class: adj
      field: "Senses and feeling"
      gloss: "fragrant"
      concept: fragrant
      source: {kind: coined}
    - form: "brenal"
      class: adj
      field: "Senses and feeling"
      gloss: "foul-smelling; having an unpleasant smell"
      concept: foul
      source: {kind: coined}
    - form: "shabed"
      class: adj
      field: "Senses and feeling"
      gloss: "sweet"
      concept: sweet
      source: {kind: coined}
    - form: "grohal"
      class: adj
      field: "Senses and feeling"
      gloss: "sour"
      concept: sour
      source: {kind: coined}
    - form: "rabne"
      class: adj
      field: "Senses and feeling"
      gloss: "bitter"
      concept: bitter
      source: {kind: coined}
    - form: "daldok"
      class: adj
      field: "Senses and feeling"
      gloss: "salty"
      concept: salty
      source: {kind: coined}
    - form: "taison"
      class: v
      field: "Senses and feeling"
      gloss: "to feel a sensation"
      concept: feel-verb
      source: {kind: coined}
    - form: "gradad"
      class: n
      field: "Senses and feeling"
      gloss: "a sensation; what the body feels"
      concept: sensation
      source: {kind: coined}
    - form: "ladil"
      class: adj
      field: "Senses and feeling"
      gloss: "smooth"
      concept: smooth
      source: {kind: coined}
    - form: "otout"
      class: adj
      field: "Senses and feeling"
      gloss: "rough"
      concept: rough
      source: {kind: coined}
    - form: "losadsat"
      class: adj
      field: "Senses and feeling"
      gloss: "soft"
      concept: soft
      source: {kind: coined}
    - form: "naiko"
      class: adj
      field: "Senses and feeling"
      gloss: "hard to the touch; firm, not soft"
      concept: hard-texture
      source: {kind: coined}
    - form: "gredekh"
      class: v
      field: "Senses and feeling"
      gloss: "to notice"
      concept: notice
      source: {kind: coined}
    - form: "dolom"
      class: v
      field: "Senses and feeling"
      gloss: "to perceive"
      concept: perceive
      source: {kind: coined}
    - form: "braron"
      class: v
      field: "Senses and feeling"
      gloss: "to recognize"
      concept: recognize
      source: {kind: coined}
    - form: "skososol"
      class: v
      field: "Senses and feeling"
      gloss: "to seem"
      concept: seem
      source: {kind: coined}
    - form: "saredhit"
      class: n
      field: "Senses and feeling"
      gloss: "wrath; intense anger"
      concept: wrath
      source: {kind: coined}
    - form: "golil"
      class: n
      field: "Senses and feeling"
      gloss: "envy"
      concept: envy
      source: {kind: coined}
    - form: "tistat"
      class: n
      field: "Senses and feeling"
      gloss: "hope"
      concept: hope
      source: {kind: coined}
    - form: "guned"
      class: n
      field: "Senses and feeling"
      gloss: "greed"
      concept: greed
      source: {kind: coined}
    - form: "dolsam"
      class: n
      field: "Senses and feeling"
      gloss: "boasting"
      concept: boasting
      source: {kind: coined}
    - form: "gohodab"
      class: n
      field: "Senses and feeling"
      gloss: "pride"
      concept: pride
      source: {kind: coined}
    - form: "matek"
      class: n
      field: "Senses and feeling"
      gloss: "lust"
      concept: lust
      source: {kind: coined}
    - form: "latoukh"
      class: n
      field: "Senses and feeling"
      gloss: "despair"
      concept: despair
      source: {kind: coined}
    - form: "broshol"
      class: n
      field: "Senses and feeling"
      gloss: "disappointment"
      concept: disappointment
      source: {kind: coined}
    - form: "hadrad"
      class: n
      field: "Senses and feeling"
      gloss: "faith"
      concept: faith
      source: {kind: coined}
    - form: "keser"
      class: n
      field: "Senses and feeling"
      gloss: "joy"
      concept: joy
      source: {kind: coined}
    - form: "shasner"
      class: n
      field: "Senses and feeling"
      gloss: "happiness"
      concept: happiness
      source: {kind: coined}
    - form: "dakoug"
      class: n
      field: "Senses and feeling"
      gloss: "pleasure"
      concept: pleasure
      source: {kind: coined}
    - form: "kredob"
      class: n
      field: "Senses and feeling"
      gloss: "contentment"
      concept: contentment
      source: {kind: coined}
    - form: "neklesh"
      class: n
      field: "Senses and feeling"
      gloss: "gratitude"
      concept: gratitude
      source: {kind: coined}
    - form: "adsir"
      class: n
      field: "Senses and feeling"
      gloss: "admiration"
      concept: admiration
      source: {kind: coined}
    - form: "golekh"
      class: n
      field: "Senses and feeling"
      gloss: "trust"
      concept: trust
      source: {kind: coined}
    - form: "brirounik"
      class: n
      field: "Senses and feeling"
      gloss: "courage"
      concept: courage
      source: {kind: coined}
    - form: "nibel"
      class: n
      field: "Senses and feeling"
      gloss: "anger"
      concept: anger
      source: {kind: coined}
    - form: "okosk"
      class: n
      field: "Senses and feeling"
      gloss: "hatred"
      concept: hatred
      source: {kind: coined}
    - form: "sordulago"
      class: n
      field: "Senses and feeling"
      gloss: "jealousy"
      concept: jealousy
      source: {kind: coined}
    - form: "grebadhoush"
      class: n
      field: "Senses and feeling"
      gloss: "fear"
      concept: fear
      source: {kind: coined}
    - form: "mudhokous"
      class: n
      field: "Senses and feeling"
      gloss: "terror"
      concept: terror
      source: {kind: coined}
    - form: "drarsokish"
      class: n
      field: "Senses and feeling"
      gloss: "sadness"
      concept: sadness
      source: {kind: coined}
    - form: "ledage"
      class: n
      field: "Senses and feeling"
      gloss: "grief"
      concept: grief
      source: {kind: coined}
    - form: "laheg"
      class: n
      field: "Senses and feeling"
      gloss: "shame"
      concept: shame
      source: {kind: coined}
    - form: "krer"
      class: n
      field: "Senses and feeling"
      gloss: "guilt"
      concept: guilt
      source: {kind: coined}
    - form: "bedaghes"
      class: n
      field: "Senses and feeling"
      gloss: "regret"
      concept: regret
      source: {kind: coined}
    - form: "busaik"
      class: n
      field: "Senses and feeling"
      gloss: "humility"
      concept: humility
      source: {kind: coined}
    - form: "kourek"
      class: n
      field: "Senses and feeling"
      gloss: "confidence"
      concept: confidence
      source: {kind: coined}
    - form: "brarosh"
      class: n
      field: "Senses and feeling"
      gloss: "embarrassment"
      concept: embarrassment
      source: {kind: coined}
    - form: "estat"
      class: n
      field: "Senses and feeling"
      gloss: "compassion"
      concept: compassion
      source: {kind: coined}
    - form: "elodsad"
      class: n
      field: "Senses and feeling"
      gloss: "pity"
      concept: pity
      source: {kind: coined}
    - form: "kelob"
      class: n
      field: "Senses and feeling"
      gloss: "sympathy"
      concept: sympathy
      source: {kind: coined}
    - form: "herosh"
      class: n
      field: "Senses and feeling"
      gloss: "resentment"
      concept: resentment
      source: {kind: coined}
    - form: "tousagad"
      class: n
      field: "Senses and feeling"
      gloss: "contempt"
      concept: contempt
      source: {kind: coined}
    - form: "kedour"
      class: n
      field: "Senses and feeling"
      gloss: "forgiveness"
      concept: forgiveness
      source: {kind: coined}
    - form: "adag"
      class: n
      field: "Senses and feeling"
      gloss: "desire"
      concept: desire
      source: {kind: coined}
    - form: "oblolok"
      class: n
      field: "Senses and feeling"
      gloss: "longing"
      concept: longing
      source: {kind: coined}
    - form: "krogaidel"
      class: n
      field: "Senses and feeling"
      gloss: "satisfaction; a desire fulfilled"
      concept: satisfaction
      source: {kind: coined}
    - form: "nenoudas"
      class: n
      field: "Senses and feeling"
      gloss: "frustration"
      concept: frustration
      source: {kind: coined}
    - form: "burouk"
      class: n
      field: "Senses and feeling"
      gloss: "curiosity"
      concept: curiosity
      source: {kind: coined}
    - form: "onkal"
      class: n
      field: "Senses and feeling"
      gloss: "confusion"
      concept: confusion
      source: {kind: coined}
    - form: "goshem"
      class: n
      field: "Senses and feeling"
      gloss: "doubt; not being sure"
      concept: doubt
      source: {kind: coined}
    - form: "tiltash"
      class: n
      field: "Senses and feeling"
      gloss: "certainty"
      concept: certainty
      source: {kind: coined}
    - form: "dosash"
      class: n
      field: "Senses and feeling"
      gloss: "surprise"
      concept: surprise
      source: {kind: coined}
    - form: "dedairn"
      class: n
      field: "Senses and feeling"
      gloss: "boredom"
      concept: boredom
      source: {kind: coined}
    - form: "atoun"
      class: n
      field: "Senses and feeling"
      gloss: "anticipation"
      concept: anticipation
      source: {kind: coined}
    - form: "batekh"
      class: n
      field: "Senses and feeling"
      gloss: "belief"
      concept: belief
      source: {kind: coined}
    - form: "ebad"
      class: n
      field: "Senses and feeling"
      gloss: "reverence"
      concept: reverence
      source: {kind: coined}
    - form: "lorokh"
      class: n
      field: "Senses and feeling"
      gloss: "awe"
      concept: awe
      source: {kind: coined}
    - form: "kroblad"
      class: n
      field: "Senses and feeling"
      gloss: "romantic love"
      concept: love-eros
      source: {kind: coined}
    - form: "dranek"
      class: n
      field: "Senses and feeling"
      gloss: "friendship; affectionate regard between friends"
      concept: love-philia
      source: {kind: coined}
    - form: "erdekh"
      class: n
      field: "Senses and feeling"
      gloss: "the love of family"
      concept: love-storge
      source: {kind: coined}
    - form: "ralub"
      class: n
      field: "Senses and feeling"
      gloss: "selfless, universal love"
      concept: love-agape
      source: {kind: coined}
    - form: "osoukh"
      class: n
      field: "Senses and feeling"
      gloss: "affection"
      concept: affection
      source: {kind: coined}
    - form: "dougol"
      class: n
      field: "Senses and feeling"
      gloss: "attraction"
      concept: attraction
      source: {kind: coined}
    - form: "gadhenon"
      class: n
      field: "Senses and feeling"
      gloss: "intimacy"
      concept: intimacy
      source: {kind: coined}
    - form: "shashas"
      class: n
      field: "Senses and feeling"
      gloss: "devotion"
      concept: devotion
      source: {kind: coined}
    - form: "garogokh"
      class: n
      field: "Senses and feeling"
      gloss: "loyalty"
      concept: loyalty
      source: {kind: coined}
    - form: "gok"
      class: n
      field: "Senses and feeling"
      gloss: "companionship; being together with a companion"
      concept: companionship
      source: {kind: coined}
    - form: "gasol"
      class: n
      field: "Senses and feeling"
      gloss: "enmity"
      concept: enmity
      source: {kind: coined}
    - form: "karsod"
      class: n
      field: "Body and needs"
      gloss: "the head"
      concept: head
      source: {kind: coined}
    - form: "lalasil"
      class: n
      field: "Body and needs"
      gloss: "the hair"
      concept: hair
      source: {kind: coined}
    - form: "houk"
      class: n
      field: "Body and needs"
      gloss: "the face"
      concept: face
      source: {kind: coined}
    - form: "dakasme"
      class: n
      field: "Body and needs"
      gloss: "the eye"
      concept: eye
      source: {kind: coined}
    - form: "agosh"
      class: n
      field: "Body and needs"
      gloss: "the ear"
      concept: ear
      source: {kind: coined}
    - form: "kegas"
      class: n
      field: "Body and needs"
      gloss: "the nose"
      concept: nose
      source: {kind: coined}
    - form: "sedor"
      class: n
      field: "Body and needs"
      gloss: "the mouth"
      concept: mouth
      source: {kind: coined}
    - form: "laidad"
      class: n
      field: "Body and needs"
      gloss: "the lip"
      concept: lip
      source: {kind: coined}
    - form: "tonom"
      class: n
      field: "Body and needs"
      gloss: "the tooth"
      concept: tooth
      source: {kind: coined}
    - form: "shahod"
      class: n
      field: "Body and needs"
      gloss: "the tongue"
      concept: tongue
      source: {kind: coined}
    - form: "gounato"
      class: n
      field: "Body and needs"
      gloss: "the neck"
      concept: neck
      source: {kind: coined}
    - form: "ighel"
      class: n
      field: "Body and needs"
      gloss: "the shoulder"
      concept: shoulder
      source: {kind: coined}
    - form: "galerat"
      class: n
      field: "Body and needs"
      gloss: "the arm"
      concept: arm
      source: {kind: coined}
    - form: "hunag"
      class: n
      field: "Body and needs"
      gloss: "the elbow"
      concept: elbow
      source: {kind: coined}
    - form: "oghan"
      class: n
      field: "Body and needs"
      gloss: "the hand"
      concept: hand
      source: {kind: coined}
    - form: "oghanlugen"
      class: n
      field: "Body and needs"
      gloss: "the finger"
      concept: finger
      built: ["oghan", "lugen"]
      source: {kind: coined}
    - form: "drekesk"
      class: n
      field: "Body and needs"
      gloss: "the fingernail"
      concept: nail
      source: {kind: coined}
    - form: "taduk"
      class: n
      field: "Body and needs"
      gloss: "the chest"
      concept: chest
      source: {kind: coined}
    - form: "slatelaik"
      class: n
      field: "Body and needs"
      gloss: "the breast"
      concept: breast
      source: {kind: coined}
    - form: "gensorak"
      class: n
      field: "Body and needs"
      gloss: "the heart"
      concept: heart
      source: {kind: coined}
    - form: "drodag"
      class: n
      field: "Body and needs"
      gloss: "the belly"
      concept: belly
      source: {kind: coined}
    - form: "eges"
      class: n
      field: "Body and needs"
      gloss: "the back"
      concept: back
      source: {kind: coined}
    - form: "sebos"
      class: n
      field: "Body and needs"
      gloss: "the hip"
      concept: hip
      source: {kind: coined}
    - form: "lonen"
      class: n
      field: "Body and needs"
      gloss: "the leg"
      concept: leg
      source: {kind: coined}
    - form: "tadham"
      class: n
      field: "Body and needs"
      gloss: "the knee"
      concept: knee
      source: {kind: coined}
    - form: "nogod"
      class: n
      field: "Body and needs"
      gloss: "the foot"
      concept: foot
      source: {kind: coined}
    - form: "nogodlugen"
      class: n
      field: "Body and needs"
      gloss: "the toe"
      concept: toe
      built: ["nogod", "lugen"]
      source: {kind: coined}
    - form: "grodhag"
      class: n
      field: "Body and needs"
      gloss: "the skin"
      concept: skin
      source: {kind: coined}
    - form: "slartas"
      class: n
      field: "Body and needs"
      gloss: "the bone"
      concept: bone
      source: {kind: coined}
    - form: "dral"
      class: n
      field: "Body and needs"
      gloss: "flesh"
      concept: flesh
      source: {kind: coined}
    - form: "monorn"
      class: n
      field: "Body and needs"
      gloss: "forehead"
      concept: forehead
      source: {kind: coined}
    - form: "basor"
      class: n
      field: "Body and needs"
      gloss: "jaw"
      concept: jaw
      source: {kind: coined}
    - form: "grobrab"
      class: n
      field: "Body and needs"
      gloss: "chin"
      concept: chin
      source: {kind: coined}
    - form: "degalok"
      class: n
      field: "Body and needs"
      gloss: "cheek"
      concept: cheek
      source: {kind: coined}
    - form: "galon"
      class: n
      field: "Body and needs"
      gloss: "throat"
      concept: throat
      source: {kind: coined}
    - form: "sirad"
      class: n
      field: "Body and needs"
      gloss: "stomach"
      concept: stomach
      source: {kind: coined}
    - form: "monol"
      class: n
      field: "Body and needs"
      gloss: "waist"
      concept: waist
      source: {kind: coined}
    - form: "rir"
      class: n
      field: "Body and needs"
      gloss: "spine"
      concept: spine
      source: {kind: coined}
    - form: "bregorn"
      class: n
      field: "Body and needs"
      gloss: "buttock"
      concept: buttock
      source: {kind: coined}
    - form: "koulak"
      class: n
      field: "Body and needs"
      gloss: "wrist"
      concept: wrist
      source: {kind: coined}
    - form: "nud"
      class: n
      field: "Body and needs"
      gloss: "palm"
      concept: palm
      source: {kind: coined}
    - form: "oghanoldag"
      class: n
      field: "Body and needs"
      gloss: "thumb"
      concept: thumb
      built: ["oghan", "oldag"]
      source: {kind: coined}
    - form: "masaigosh"
      class: n
      field: "Body and needs"
      gloss: "thigh"
      concept: thigh
      source: {kind: coined}
    - form: "kratedon"
      class: n
      field: "Body and needs"
      gloss: "ankle"
      concept: ankle
      source: {kind: coined}
    - form: "airosh"
      class: n
      field: "Body and needs"
      gloss: "heel"
      concept: heel
      source: {kind: coined}
    - form: "kaned"
      class: n
      field: "Body and needs"
      gloss: "sole"
      concept: sole
      source: {kind: coined}
    - form: "dounosh"
      class: n
      field: "Body and needs"
      gloss: "toenail"
      concept: toenail
      source: {kind: coined}
    - form: "braskogned"
      class: n
      field: "Body and needs"
      gloss: "muscle"
      concept: muscle
      source: {kind: coined}
    - form: "nitas"
      class: n
      field: "Body and needs"
      gloss: "fat"
      concept: fat
      source: {kind: coined}
    - form: "drobod"
      class: n
      field: "Body and needs"
      gloss: "sweat"
      concept: sweat
      source: {kind: coined}
    - form: "dakasmeskon"
      class: n
      field: "Body and needs"
      gloss: "tears"
      concept: tears
      built: ["dakasme", "skon"]
      source: {kind: coined}
    - form: "lolok"
      class: n
      field: "Body and needs"
      gloss: "saliva"
      concept: saliva
      source: {kind: coined}
    - form: "sadad"
      class: n
      field: "Body and needs"
      gloss: "brain"
      concept: brain
      source: {kind: coined}
    - form: "skersodor"
      class: n
      field: "Body and needs"
      gloss: "lung"
      concept: lung
      source: {kind: coined}
    - form: "aibos"
      class: n
      field: "Body and needs"
      gloss: "liver"
      concept: liver
      source: {kind: coined}
    - form: "egid"
      class: n
      field: "Body and needs"
      gloss: "kidney"
      concept: kidney
      source: {kind: coined}
    - form: "draidumok"
      class: n
      field: "Body and needs"
      gloss: "intestine"
      concept: intestine
      source: {kind: coined}
    - form: "baimor"
      class: n
      field: "Body and needs"
      gloss: "genitals"
      concept: genitals
      source: {kind: coined}
    - form: "tedosh"
      class: n
      field: "Body and needs"
      gloss: "womb"
      concept: womb
      source: {kind: coined}
    - form: "aktoubail"
      class: n
      field: "Body and needs"
      gloss: "penis"
      concept: penis
      source: {kind: coined}
    - form: "grougek"
      class: n
      field: "Body and needs"
      gloss: "vagina"
      concept: vagina
      source: {kind: coined}
    - form: "debornas"
      class: n
      field: "Body and needs"
      gloss: "testicle"
      concept: testicle
      source: {kind: coined}
    - form: "brosob"
      class: n
      field: "Body and needs"
      gloss: "food"
      concept: food
      source: {kind: coined}
    - form: "norous"
      class: v
      field: "Body and needs"
      gloss: "to eat"
      concept: eat
      source: {kind: coined}
    - form: "karos"
      class: n
      field: "Body and needs"
      gloss: "a drink"
      concept: drink-noun
      source: {kind: coined}
    - form: "kroukh"
      class: v
      field: "Body and needs"
      gloss: "to drink"
      concept: drink-verb
      source: {kind: coined}
    - form: "skon"
      class: n
      field: "Body and needs"
      gloss: "water"
      concept: water
      source: {kind: coined}
    - form: "droulul"
      class: n
      field: "Body and needs"
      gloss: "air"
      concept: air
      source: {kind: coined}
    - form: "labosod"
      class: n
      field: "Body and needs"
      gloss: "breath"
      concept: breath
      source: {kind: coined}
    - form: "dralom"
      class: v
      field: "Body and needs"
      gloss: "to breathe"
      concept: breathe
      source: {kind: coined}
    - form: "danok"
      class: n
      field: "Body and needs"
      gloss: "sleep"
      concept: sleep-noun
      source: {kind: coined}
    - form: "dogog"
      class: v
      field: "Body and needs"
      gloss: "to sleep"
      concept: sleep-verb
      source: {kind: coined}
    - form: "kolel"
      class: n
      field: "Body and needs"
      gloss: "urine"
      concept: urine
      source: {kind: coined}
    - form: "skailenag"
      class: v
      field: "Body and needs"
      gloss: "to urinate"
      concept: urinate
      source: {kind: coined}
    - form: "lirok"
      class: n
      field: "Body and needs"
      gloss: "dung"
      concept: dung
      source: {kind: coined}
    - form: "gregob"
      class: v
      field: "Body and needs"
      gloss: "to defecate"
      concept: defecate
      source: {kind: coined}
    - form: "lebokailba"
      class: n
      field: "Body and needs"
      gloss: "warmth"
      concept: warmth
      source: {kind: coined}
    - form: "krahat"
      class: n
      field: "Body and needs"
      gloss: "shelter"
      concept: shelter
      source: {kind: coined}
    - form: "doughunsoub"
      class: n
      field: "Body and needs"
      gloss: "hunger"
      concept: hunger
      source: {kind: coined}
    - form: "gokern"
      class: adj
      field: "Body and needs"
      gloss: "hungry"
      concept: hungry
      source: {kind: coined}
    - form: "sakaig"
      class: n
      field: "Body and needs"
      gloss: "thirst"
      concept: thirst
      source: {kind: coined}
    - form: "tebin"
      class: adj
      field: "Body and needs"
      gloss: "thirsty"
      concept: thirsty
      source: {kind: coined}
    - form: "latog"
      class: v
      field: "Body and needs"
      gloss: "to inhale"
      concept: inhale
      source: {kind: coined}
    - form: "dragaikh"
      class: v
      field: "Body and needs"
      gloss: "to exhale"
      concept: exhale
      source: {kind: coined}
    - form: "ouhob"
      class: v
      field: "Body and needs"
      gloss: "to suffocate"
      concept: suffocate
      source: {kind: coined}
    - form: "resom"
      class: v
      field: "Body and needs"
      gloss: "to wake"
      concept: wake
      source: {kind: coined}
    - form: "bodolim"
      class: adj
      field: "Body and needs"
      gloss: "awake"
      concept: awake
      source: {kind: coined}
    - form: "dakom"
      class: n
      field: "Body and needs"
      gloss: "a dream"
      concept: dream
      source: {kind: coined}
    - form: "gorag"
      class: n
      field: "Body and needs"
      gloss: "rest; a pause from work"
      concept: rest
      source: {kind: coined}
    - form: "kenashag"
      class: adj
      field: "Body and needs"
      gloss: "tired"
      concept: tired
      source: {kind: coined}
    - form: "brelesh"
      class: v
      field: "Body and needs"
      gloss: "to sweat"
      concept: sweat-verb
      source: {kind: coined}
    - form: "droukak"
      class: n
      field: "Body and needs"
      gloss: "heat"
      concept: heat
      source: {kind: coined}
    - form: "lesam"
      class: n
      field: "Body and needs"
      gloss: "cold (low temperature, or the feeling of being cold)"
      concept: cold-noun
      source: {kind: coined}
    - form: "tageror"
      class: adj
      field: "Body and needs"
      gloss: "hot"
      concept: hot
      source: {kind: coined}
    - form: "skisag"
      class: adj
      field: "Body and needs"
      gloss: "warm"
      concept: warm
      source: {kind: coined}
    - form: "dabnoug"
      class: adj
      field: "Body and needs"
      gloss: "cool"
      concept: cool
      source: {kind: coined}
    - form: "idal"
      class: v
      field: "Body and needs"
      gloss: "to freeze"
      concept: freeze
      source: {kind: coined}
    - form: "lobedom"
      class: v
      field: "Body and needs"
      gloss: "to burn"
      concept: burn
      source: {kind: coined}
    - form: "riten"
      class: n
      field: "Body and needs"
      gloss: "safety"
      concept: safety
      source: {kind: coined}
    - form: "ibaikh"
      class: n
      field: "Body and needs"
      gloss: "danger"
      concept: danger
      source: {kind: coined}
    - form: "kadlek"
      class: n
      field: "Body and needs"
      gloss: "protection"
      concept: protection
      source: {kind: coined}
    - form: "grordegdeb"
      class: n
      field: "Body and needs"
      gloss: "sex"
      concept: sex
      source: {kind: coined}
    - form: "skologdokh"
      class: v
      field: "Body and needs"
      gloss: "to conceive"
      concept: conceive
      source: {kind: coined}
    - form: "okekh"
      class: n
      field: "Body and needs"
      gloss: "pregnancy"
      concept: pregnancy
      source: {kind: coined}
    - form: "nalel"
      class: adj
      field: "Body and needs"
      gloss: "pregnant"
      concept: pregnant
      source: {kind: coined}
    - form: "hashaik"
      class: n
      field: "Body and needs"
      gloss: "birth"
      concept: birth
      source: {kind: coined}
    - form: "sabor"
      class: v
      field: "Body and needs"
      gloss: "to give birth"
      concept: give-birth
      source: {kind: coined}
    - form: "skaloron"
      class: v
      field: "Body and needs"
      gloss: "to nurse a child; to feed a child at the breast"
      concept: nurse
      source: {kind: coined}
    - form: "kamorkor"
      class: v
      field: "Body and needs"
      gloss: "to grow"
      concept: grow
      source: {kind: coined}
    - form: "slahes"
      class: v
      field: "Body and needs"
      gloss: "to age; to grow older"
      concept: age-verb
      source: {kind: coined}
    - form: "bailou"
      class: adj
      field: "Raid, war and the dead"
      gloss: "dead; no longer alive"
      concept: dead
      source: {kind: coined}
    - form: "selol"
      class: adj
      field: "Body and needs"
      gloss: "healthy; hale"
      concept: healthy
      source: {kind: coined}
    - form: "dousur"
      class: adj
      field: "Body and needs"
      gloss: "sick; ill"
      concept: sick
      source: {kind: coined}
    - form: "dogekh"
      class: adj
      field: "Body and needs"
      gloss: "injured; wounded"
      concept: injured
      source: {kind: coined}
    - form: "gerakeb"
      class: adj
      field: "Body and needs"
      gloss: "strong"
      concept: strong
      source: {kind: coined}
    - form: "dotol"
      class: adj
      field: "Body and needs"
      gloss: "weak"
      concept: weak
      source: {kind: coined}
    - form: "ludag"
      class: adj
      field: "Body and needs"
      gloss: "exhausted"
      concept: exhausted
      source: {kind: coined}
    - form: "anor"
      class: adj
      field: "Body and needs"
      gloss: "full; satisfied after eating or drinking"
      concept: sated
      source: {kind: coined}
    - form: "grerdon"
      class: adj
      field: "Body and needs"
      gloss: "cold; low in temperature"
      concept: cold
      source: {kind: coined}
    - form: "goborn"
      class: adj
      field: "Body and needs"
      gloss: "feverish"
      concept: feverish
      source: {kind: coined}
    - form: "brasok"
      class: n
      field: "Body and needs"
      gloss: "pain"
      concept: pain
      source: {kind: coined}
    - form: "nasagern"
      class: v
      field: "Body and needs"
      gloss: "to hurt; to cause pain or injury to someone"
      concept: hurt-verb
      source: {kind: coined}
    - form: "drokob"
      class: v
      field: "Body and needs"
      gloss: "to ache"
      concept: ache
      source: {kind: coined}
    - form: "oudsesh"
      class: v
      field: "Body and needs"
      gloss: "to suffer"
      concept: suffer
      source: {kind: coined}
    - form: "drerash"
      class: v
      field: "Body and needs"
      gloss: "to bleed"
      concept: bleed
      source: {kind: coined}
    - form: "skorkal"
      class: v
      field: "Body and needs"
      gloss: "to heal"
      concept: heal
      source: {kind: coined}
    - form: "kegok"
      class: v
      field: "Body and needs"
      gloss: "to recover"
      concept: recover
      source: {kind: coined}
    - form: "kadog"
      class: adj
      field: "Body and needs"
      gloss: "blind"
      concept: blind
      source: {kind: coined}
    - form: "slalot"
      class: adj
      field: "Body and needs"
      gloss: "deaf"
      concept: deaf
      source: {kind: coined}
    - form: "kasobrel"
      class: adj
      field: "Body and needs"
      gloss: "lame"
      concept: lame
      source: {kind: coined}
    - form: "ganan"
      class: adj
      field: "Body and needs"
      gloss: "alive"
      concept: alive
      source: {kind: coined}
    - form: "dasas"
      class: adj
      field: "Body and needs"
      gloss: "conscious"
      concept: conscious
      source: {kind: coined}
    - form: "okotal"
      class: adj
      field: "Body and needs"
      gloss: "unconscious"
      concept: unconscious
      source: {kind: coined}
    - form: "broubrak"
      class: adj
      field: "Body and needs"
      gloss: "young"
      concept: young
      source: {kind: coined}
    - form: "oudha"
      class: n
      field: "Body and needs"
      gloss: "aging; growing older"
      concept: aging
      source: {kind: coined}
    - form: "abren"
      class: v
      field: "Body and needs"
      gloss: "to hurt; to feel bodily pain"
      concept: hurt-pain
      source: {kind: coined}
    - form: "hokud"
      class: n
      field: "Kin and clan"
      gloss: "parent"
      concept: parent
      source: {kind: coined}
    - form: "krenesk"
      class: n
      field: "Kin and clan"
      gloss: "a son; a boy"
      concept: [son, boy]
      source: {kind: coined}
    - form: "darekol"
      class: n
      field: "Kin and clan"
      gloss: "daughter"
      concept: daughter
      source: {kind: coined}
    - form: "nogas"
      class: n
      field: "Kin and clan"
      gloss: "brother"
      concept: brother
      source: {kind: coined}
    - form: "kabad"
      class: n
      field: "Kin and clan"
      gloss: "sister"
      concept: sister
      source: {kind: coined}
    - form: "nainsenak"
      class: n
      field: "Kin and clan"
      gloss: "grandmother"
      concept: grandmother
      built: ["nain", "senak"]
      source: {kind: coined}
    - form: "aboksenak"
      class: n
      field: "Kin and clan"
      gloss: "grandfather"
      concept: grandfather
      built: ["abok", "senak"]
      source: {kind: coined}
    - form: "groros"
      class: n
      field: "Kin and clan"
      gloss: "grandchild"
      concept: grandchild
      source: {kind: coined}
    - form: "brouglal"
      class: n
      field: "Kin and clan"
      gloss: "uncle"
      concept: uncle
      source: {kind: coined}
    - form: "shemikh"
      class: n
      field: "Kin and clan"
      gloss: "aunt"
      concept: aunt
      source: {kind: coined}
    - form: "mek"
      class: n
      field: "Kin and clan"
      gloss: "cousin"
      concept: cousin
      source: {kind: coined}
    - form: "drodhekat"
      class: n
      field: "Kin and clan"
      gloss: "husband"
      concept: husband
      source: {kind: coined}
    - form: "slonarabod"
      class: n
      field: "Kin and clan"
      gloss: "wife"
      concept: wife
      source: {kind: coined}
    - form: "onobor"
      class: n
      field: "Kin and clan"
      gloss: "ancestor"
      concept: ancestor
      source: {kind: coined}
    - form: "drobem"
      class: n
      field: "Kin and clan"
      gloss: "a descendant"
      concept: descendant
      source: {kind: coined}
    - form: "odho"
      class: n
      field: "Kin and clan"
      gloss: "orphan"
      concept: orphan
      source: {kind: coined}
    - form: "dashod"
      class: n
      field: "Kin and clan"
      gloss: "widow"
      concept: widow
      source: {kind: coined}
    - form: "hokudsenak"
      class: n
      field: "Kin and clan"
      gloss: "a grandparent"
      concept: grandparent
      built: ["hokud", "senak"]
      source: {kind: coined}
    - form: "graidhensel"
      class: n
      field: "Kin and clan"
      gloss: "nephew"
      concept: nephew
      source: {kind: coined}
    - form: "gedrobem"
      class: n
      field: "Kin and clan"
      gloss: "niece"
      concept: niece
      source: {kind: coined}
    - form: "hogdel"
      class: n
      field: "Kin and clan"
      gloss: "spouse"
      concept: spouse
      source: {kind: coined}
    - form: "slonekh"
      class: n
      field: "Kin and clan"
      gloss: "marriage"
      concept: marriage
      source: {kind: coined}
    - form: "bagetaik"
      class: v
      field: "Kin and clan"
      gloss: "to marry"
      concept: marry
      source: {kind: coined}
    - form: "ourel"
      class: n
      field: "Kin and clan"
      gloss: "a family"
      concept: family
      source: {kind: coined}
    - form: "groshel"
      class: n
      field: "Kin and clan"
      gloss: "kin; those of one's own blood"
      concept: kin
      source: {kind: coined}
    - form: "tanet"
      class: n
      field: "Kin and clan"
      gloss: "a lineage; the line of one's descent"
      concept: lineage
      source: {kind: coined}
    - form: "sluted"
      class: n
      field: "Kin and clan"
      gloss: "widower"
      concept: widower
      source: {kind: coined}
    - form: "drebig"
      class: n
      field: "Kin and clan"
      gloss: "friend"
      concept: friend
      source: {kind: coined}
    - form: "dotenkot"
      class: n
      field: "Raid, war and the dead"
      gloss: "enemy"
      concept: enemy
      source: {kind: coined}
    - form: "shesok"
      class: n
      field: "Kin and clan"
      gloss: "stranger"
      concept: stranger
      source: {kind: coined}
    - form: "demaral"
      class: n
      field: "Kin and clan"
      gloss: "neighbor"
      concept: neighbor
      source: {kind: coined}
    - form: "lesosased"
      class: n
      field: "Kin and clan"
      gloss: "companion"
      concept: companion
      source: {kind: coined}
    - form: "ralsek"
      class: n
      field: "Kin and clan"
      gloss: "guest"
      concept: guest
      source: {kind: coined}
    - form: "shado"
      class: n
      field: "Kin and clan"
      gloss: "host"
      concept: host
      source: {kind: coined}
    - form: "drangok"
      class: n
      field: "Kin and clan"
      gloss: "leader"
      concept: leader
      source: {kind: coined}
    - form: "shanol"
      class: n
      field: "Kin and clan"
      gloss: "follower"
      concept: follower
      source: {kind: coined}
    - form: "brolon"
      class: n
      field: "Kin and clan"
      gloss: "servant"
      concept: servant
      source: {kind: coined}
    - form: "debodhin"
      class: n
      field: "Kin and clan"
      gloss: "master"
      concept: master
      source: {kind: coined}
    - form: "goum"
      class: n
      field: "Kin and clan"
      gloss: "teacher"
      concept: teacher
      source: {kind: coined}
    - form: "eloug"
      class: n
      field: "Kin and clan"
      gloss: "student"
      concept: student
      source: {kind: coined}
    - form: "draded"
      class: n
      field: "House and goods"
      gloss: "a chair"
      concept: chair
      source: {kind: coined}
    - form: "gaidotat"
      class: n
      field: "House and goods"
      gloss: "a table"
      concept: table
      source: {kind: coined}
    - form: "shaleg"
      class: n
      field: "House and goods"
      gloss: "a bed"
      concept: bed
      source: {kind: coined}
    - form: "raidol"
      class: n
      field: "House and goods"
      gloss: "a floor"
      concept: floor
      source: {kind: coined}
    - form: "gotod"
      class: n
      field: "House and goods"
      gloss: "a wall"
      concept: wall
      source: {kind: coined}
    - form: "demag"
      class: n
      field: "House and goods"
      gloss: "a roof"
      concept: roof
      source: {kind: coined}
    - form: "tedob"
      class: n
      field: "House and goods"
      gloss: "an abode; a house; a home"
      concept: abode
      source: {kind: coined}
    - form: "tedobaglon"
      class: n
      field: "House and goods"
      gloss: "a hearth"
      concept: hearth
      built: ["tedob", "aglon"]
      source: {kind: coined}
    - form: "lagais"
      class: n
      field: "House and goods"
      gloss: "a door"
      concept: door
      source: {kind: coined}
    - form: "lilamid"
      class: n
      field: "House and goods"
      gloss: "a lock"
      concept: lock
      source: {kind: coined}
    - form: "beghek"
      class: n
      field: "House and goods"
      gloss: "a key"
      concept: key
      source: {kind: coined}
    - form: "elban"
      class: n
      field: "House and goods"
      gloss: "a window"
      concept: window
      source: {kind: coined}
    - form: "skasom"
      class: n
      field: "House and goods"
      gloss: "shutters"
      concept: shutters
      source: {kind: coined}
    - form: "skeghun"
      class: n
      field: "House and goods"
      gloss: "a cup"
      concept: cup
      source: {kind: coined}
    - form: "bronton"
      class: n
      field: "House and goods"
      gloss: "a bowl"
      concept: bowl
      source: {kind: coined}
    - form: "mosataim"
      class: n
      field: "House and goods"
      gloss: "a knife"
      concept: knife
      source: {kind: coined}
    - form: "raltel"
      class: n
      field: "House and goods"
      gloss: "a spoon"
      concept: spoon
      source: {kind: coined}
    - form: "koud"
      class: n
      field: "House and goods"
      gloss: "a pot"
      concept: pot
      source: {kind: coined}
    - form: "nobonatab"
      class: n
      field: "House and goods"
      gloss: "a lamp"
      concept: lamp
      source: {kind: coined}
    - form: "dratat"
      class: n
      field: "House and goods"
      gloss: "cloth"
      concept: cloth
      source: {kind: coined}
    - form: "demosh"
      class: n
      field: "House and goods"
      gloss: "clothes"
      concept: clothes
      source: {kind: coined}
    - form: "nodhedak"
      class: n
      field: "House and goods"
      gloss: "room"
      concept: room
      source: {kind: coined}
    - form: "skouram"
      class: n
      field: "House and goods"
      gloss: "ceiling"
      concept: ceiling
      source: {kind: coined}
    - form: "taram"
      class: n
      field: "House and goods"
      gloss: "seat"
      concept: seat
      source: {kind: coined}
    - form: "aighogor"
      class: n
      field: "House and goods"
      gloss: "bench"
      concept: bench
      source: {kind: coined}
    - form: "sluskoug"
      class: n
      field: "House and goods"
      gloss: "jar"
      concept: jar
      source: {kind: coined}
    - form: "dousoshel"
      class: n
      field: "House and goods"
      gloss: "bottle"
      concept: bottle
      source: {kind: coined}
    - form: "skudosh"
      class: n
      field: "House and goods"
      gloss: "basket"
      concept: basket
      source: {kind: coined}
    - form: "osnod"
      class: n
      field: "House and goods"
      gloss: "bag"
      concept: bag
      source: {kind: coined}
    - form: "lomet"
      class: n
      field: "House and goods"
      gloss: "hammer"
      concept: hammer
      source: {kind: coined}
    - form: "nogaskal"
      class: n
      field: "House and goods"
      gloss: "rope"
      concept: rope
      source: {kind: coined}
    - form: "bragaig"
      class: n
      field: "House and goods"
      gloss: "cord"
      concept: cord
      source: {kind: coined}
    - form: "dranelak"
      class: n
      field: "House and goods"
      gloss: "needle"
      concept: needle
      source: {kind: coined}
    - form: "sonob"
      class: n
      field: "House and goods"
      gloss: "flame"
      concept: flame
      source: {kind: coined}
    - form: "turadais"
      class: n
      field: "House and goods"
      gloss: "smoke"
      concept: smoke
      source: {kind: coined}
    - form: "grokarak"
      class: n
      field: "House and goods"
      gloss: "ash"
      concept: ash
      source: {kind: coined}
    - form: "nern"
      class: n
      field: "House and goods"
      gloss: "coal"
      concept: coal
      source: {kind: coined}
    - form: "seghelde"
      class: n
      field: "House and goods"
      gloss: "torch"
      concept: torch
      source: {kind: coined}
    - form: "momat"
      class: n
      field: "House and goods"
      gloss: "candle"
      concept: candle
      source: {kind: coined}
    - form: "saikesos"
      class: n
      field: "House and goods"
      gloss: "garment"
      concept: garment
      source: {kind: coined}
    - form: "goutai"
      class: n
      field: "House and goods"
      gloss: "shirt"
      concept: shirt
      source: {kind: coined}
    - form: "konunoub"
      class: n
      field: "House and goods"
      gloss: "cloak"
      concept: cloak
      source: {kind: coined}
    - form: "dushas"
      class: n
      field: "House and goods"
      gloss: "belt"
      concept: belt
      source: {kind: coined}
    - form: "dodot"
      class: n
      field: "House and goods"
      gloss: "shoe"
      concept: shoe
      source: {kind: coined}
    - form: "dre"
      class: n
      field: "House and goods"
      gloss: "boot"
      concept: boot
      source: {kind: coined}
    - form: "gadonotekh"
      class: n
      field: "House and goods"
      gloss: "gate"
      concept: gate
      source: {kind: coined}
    - form: "dik"
      class: n
      field: "House and goods"
      gloss: "barrier"
      concept: barrier
      source: {kind: coined}
    - form: "brodreso"
      class: n
      field: "House and goods"
      gloss: "wood"
      concept: wood
      source: {kind: coined}
    - form: "tahousal"
      class: n
      field: "House and goods"
      gloss: "metal"
      concept: metal
      source: {kind: coined}
    - form: "goteltarn"
      class: n
      field: "House and goods"
      gloss: "clay"
      concept: clay
      source: {kind: coined}
    - form: "taleb"
      class: n
      field: "House and goods"
      gloss: "leather"
      concept: leather
      source: {kind: coined}
    - form: "gokan"
      class: n
      field: "House and goods"
      gloss: "wool"
      concept: wool
      source: {kind: coined}
    - form: "dourde"
      class: n
      field: "House and goods"
      gloss: "thread"
      concept: thread
      source: {kind: coined}
    - form: "toudhebas"
      class: n
      field: "Land and weather"
      gloss: "earth"
      concept: earth
      source: {kind: coined}
    - form: "graid"
      class: n
      field: "Land and weather"
      gloss: "soil"
      concept: soil
      source: {kind: coined}
    - form: "lolorbod"
      class: n
      field: "Land and weather"
      gloss: "rock"
      concept: rock
      source: {kind: coined}
    - form: "sket"
      class: n
      field: "Land and weather"
      gloss: "sand"
      concept: sand
      source: {kind: coined}
    - form: "dogrokh"
      class: n
      field: "Land and weather"
      gloss: "mud"
      concept: mud
      source: {kind: coined}
    - form: "odeklos"
      class: n
      field: "Land and weather"
      gloss: "dust"
      concept: dust
      source: {kind: coined}
    - form: "ekom"
      class: n
      field: "Land and weather"
      gloss: "land"
      concept: land
      source: {kind: coined}
    - form: "mour"
      class: n
      field: "Land and weather"
      gloss: "mountain"
      concept: mountain
      source: {kind: coined}
    - form: "radelil"
      class: n
      field: "Land and weather"
      gloss: "hill"
      concept: hill
      source: {kind: coined}
    - form: "busesh"
      class: n
      field: "Land and weather"
      gloss: "a plain; flat open land"
      concept: plain-landform
      source: {kind: coined}
    - form: "golor"
      class: n
      field: "Land and weather"
      gloss: "field"
      concept: field
      source: {kind: coined}
    - form: "dagaingas"
      class: n
      field: "Land and weather"
      gloss: "cave"
      concept: cave
      source: {kind: coined}
    - form: "kodageb"
      class: n
      field: "Land and weather"
      gloss: "stream"
      concept: stream
      source: {kind: coined}
    - form: "baigorer"
      class: n
      field: "Land and weather"
      gloss: "lake"
      concept: lake
      source: {kind: coined}
    - form: "bornakdoshok"
      class: n
      field: "Land and weather"
      gloss: "ocean"
      concept: ocean
      built: ["bornak", "doshok"]
      source: {kind: coined}
    - form: "sasalorn"
      class: n
      field: "Land and weather"
      gloss: "shore"
      concept: shore
      source: {kind: coined}
    - form: "dokod"
      class: n
      field: "Land and weather"
      gloss: "ice"
      concept: ice
      source: {kind: coined}
    - form: "oush"
      class: n
      field: "Land and weather"
      gloss: "sky"
      concept: sky
      source: {kind: coined}
    - form: "greltek"
      class: n
      field: "Land and weather"
      gloss: "the moon; a month"
      concept: [moon, month]
      source: {kind: coined}
    - form: "roukadol"
      class: n
      field: "Land and weather"
      gloss: "star"
      concept: star
      source: {kind: coined}
    - form: "graltik"
      class: n
      field: "Land and weather"
      gloss: "cloud"
      concept: cloud
      source: {kind: coined}
    - form: "kekabam"
      class: n
      field: "Land and weather"
      gloss: "storm"
      concept: storm
      source: {kind: coined}
    - form: "oushkokeg"
      class: n
      field: "Land and weather"
      gloss: "thunder"
      concept: thunder
      built: ["oush", "kokeg"]
      source: {kind: coined}
    - form: "oushaglon"
      class: n
      field: "Land and weather"
      gloss: "lightning"
      concept: lightning
      built: ["oush", "aglon"]
      source: {kind: coined}
    - form: "orgor"
      class: n
      field: "Land and weather"
      gloss: "plant"
      concept: plant
      source: {kind: coined}
    - form: "kouder"
      class: n
      field: "Land and weather"
      gloss: "tree"
      concept: tree
      source: {kind: coined}
    - form: "dogak"
      class: n
      field: "Land and weather"
      gloss: "leaf"
      concept: leaf
      source: {kind: coined}
    - form: "nighusk"
      class: n
      field: "Land and weather"
      gloss: "root"
      concept: root
      source: {kind: coined}
    - form: "mabal"
      class: n
      field: "Land and weather"
      gloss: "branch"
      concept: branch
      source: {kind: coined}
    - form: "gotorel"
      class: n
      field: "Land and weather"
      gloss: "flower"
      concept: flower
      source: {kind: coined}
    - form: "skoroug"
      class: n
      field: "Land and weather"
      gloss: "fruit"
      concept: fruit
      source: {kind: coined}
    - form: "etaibomeg"
      class: n
      field: "Land and weather"
      gloss: "seed"
      concept: seed
      source: {kind: coined}
    - form: "sailol"
      class: n
      field: "Land and weather"
      gloss: "grass"
      concept: grass
      source: {kind: coined}
    - form: "belal"
      class: n
      field: "Herds and beasts"
      gloss: "animal"
      concept: animal
      source: {kind: coined}
    - form: "dekem"
      class: n
      field: "Herds and beasts"
      gloss: "beast"
      concept: beast
      source: {kind: coined}
    - form: "loudos"
      class: n
      field: "Herds and beasts"
      gloss: "bird"
      concept: bird
      source: {kind: coined}
    - form: "otorn"
      class: n
      field: "Herds and beasts"
      gloss: "insect"
      concept: insect
      source: {kind: coined}
    - form: "dibeser"
      class: n
      field: "Herds and beasts"
      gloss: "worm"
      concept: worm
      source: {kind: coined}
    - form: "hebok"
      class: adj
      field: "Land and weather"
      gloss: "wet"
      concept: wet
      source: {kind: coined}
    - form: "sheded"
      class: adj
      field: "Land and weather"
      gloss: "dry"
      concept: dry
      source: {kind: coined}
    - form: "sheghol"
      class: adj
      field: "Land and weather"
      gloss: "bright"
      concept: bright
      source: {kind: coined}
    - form: "toshonos"
      class: adj
      field: "Land and weather"
      gloss: "dark"
      concept: dark
      source: {kind: coined}
    - form: "umon"
      class: adj
      field: "Land and weather"
      gloss: "clear; without clouds"
      concept: clear-weather
      source: {kind: coined}
    - form: "skodanish"
      class: adj
      field: "Land and weather"
      gloss: "cloudy"
      concept: cloudy
      source: {kind: coined}
    - form: "mokared"
      class: n
      field: "Land and weather"
      gloss: "north"
      concept: north
      source: {kind: coined}
    - form: "nilosus"
      class: n
      field: "Land and weather"
      gloss: "south"
      concept: south
      source: {kind: coined}
    - form: "togash"
      class: n
      field: "Land and weather"
      gloss: "east"
      concept: east
      source: {kind: coined}
    - form: "damad"
      class: n
      field: "Land and weather"
      gloss: "west"
      concept: west
      source: {kind: coined}
    - form: "nobled"
      class: num
      field: "Numbers and colors"
      gloss: "one"
      concept: one
      source: {kind: coined}
    - form: "teker"
      class: num
      field: "Numbers and colors"
      gloss: "two"
      concept: two
      source: {kind: coined}
    - form: "mokek"
      class: num
      field: "Numbers and colors"
      gloss: "three"
      concept: three
      source: {kind: coined}
    - form: "kogol"
      class: num
      field: "Numbers and colors"
      gloss: "four"
      concept: four
      source: {kind: coined}
    - form: "bramad"
      class: num
      field: "Numbers and colors"
      gloss: "five"
      concept: five
      source: {kind: coined}
    - form: "gatak"
      class: num
      field: "Numbers and colors"
      gloss: "six"
      concept: six
      source: {kind: coined}
    - form: "kanik"
      class: num
      field: "Numbers and colors"
      gloss: "seven"
      concept: seven
      source: {kind: coined}
    - form: "gailail"
      class: num
      field: "Numbers and colors"
      gloss: "eight"
      concept: eight
      source: {kind: coined}
    - form: "rotam"
      class: num
      field: "Numbers and colors"
      gloss: "nine"
      concept: nine
      source: {kind: coined}
    - form: "aikes"
      class: num
      field: "Numbers and colors"
      gloss: "ten"
      concept: ten
      source: {kind: coined}
    - form: "tekeraikes"
      class: num
      field: "Numbers and colors"
      gloss: "twenty"
      concept: twenty
      built: ["teker", "aikes"]
      source: {kind: coined}
    - form: "lokeb"
      class: num
      field: "Numbers and colors"
      gloss: "a hundred"
      concept: hundred
      source: {kind: coined}
    - form: "aikeslokeb"
      class: num
      field: "Numbers and colors"
      gloss: "a thousand"
      concept: thousand
      built: ["aikes", "lokeb"]
      source: {kind: coined}
    - form: "kakig"
      class: adj
      field: "Numbers and colors"
      gloss: "first; the place before the second"
      concept: first
      source: {kind: coined}
    - form: "nagat"
      class: adj
      field: "Numbers and colors"
      gloss: "second; the place after the first"
      concept: second
      source: {kind: coined}
    - form: "slasekh"
      class: adj
      field: "Numbers and colors"
      gloss: "third; the place after the second"
      concept: third
      source: {kind: coined}
    - form: "kelunig"
      class: n
      field: "Numbers and colors"
      gloss: "a half"
      concept: half
      source: {kind: coined}
    - form: "shinsus"
      class: adj
      field: "Numbers and colors"
      gloss: "many"
      concept: many
      source: {kind: coined}
    - form: "asmaid"
      class: adj
      field: "Numbers and colors"
      gloss: "few"
      concept: few
      source: {kind: coined}
    - form: "agakh"
      class: pron
      field: "Numbers and colors"
      gloss: "none; nothing; not any"
      concept: none
      source: {kind: coined}
    - form: "kagil"
      class: num
      field: "Numbers and colors"
      gloss: "zero"
      concept: zero
      source: {kind: coined}
    - form: "dounem"
      class: part
      field: "Numbers and colors"
      gloss: "marks a number's position in order, such as fourth or fifth; placed before the cardinal: dounem kogol, fourth; dounem bramad, fifth"
      concept: ordinal-construction
      source: {kind: coined}
    - form: "lolagnok"
      class: n
      field: "Numbers and colors"
      gloss: "a quarter"
      concept: quarter
      source: {kind: coined}
    - form: "mogderok"
      class: n
      field: "Numbers and colors"
      gloss: "a whole; the entire thing"
      concept: whole
      source: {kind: coined}
    - form: "darkag"
      class: adj
      field: "Numbers and colors"
      gloss: "all"
      concept: all
      source: {kind: coined}
    - form: "belgosh"
      class: adj
      field: "Numbers and colors"
      gloss: "some"
      concept: some
      source: {kind: coined}
    - form: "genem"
      class: adj
      field: "Numbers and colors"
      gloss: "much"
      concept: much
      source: {kind: coined}
    - form: "barern"
      class: adj
      field: "Numbers and colors"
      gloss: "little"
      concept: little-quantity
      source: {kind: coined}
    - form: "gosesk"
      class: adj
      field: "Numbers and colors"
      gloss: "enough"
      concept: enough
      source: {kind: coined}
    - form: "kilorner"
      class: adv
      field: "Numbers and colors"
      gloss: "more"
      concept: more
      source: {kind: coined}
    - form: "drandekesh"
      class: adj
      field: "Numbers and colors"
      gloss: "less"
      concept: less
      source: {kind: coined}
    - form: "brorasek"
      class: adv
      field: "Numbers and colors"
      gloss: "most"
      concept: most
      source: {kind: coined}
    - form: "bebolous"
      class: adj
      field: "Numbers and colors"
      gloss: "least"
      concept: least
      source: {kind: coined}
    - form: "kobig"
      class: adj
      field: "Numbers and colors"
      gloss: "equal; the same in measure"
      concept: equal
      source: {kind: coined}
    - form: "aghad"
      class: adj
      field: "Numbers and colors"
      gloss: "each"
      concept: each
      source: {kind: coined}
    - form: "louketek"
      class: adj
      field: "Numbers and colors"
      gloss: "every"
      concept: every
      source: {kind: coined}
    - form: "nourkern"
      class: adj
      field: "Numbers and colors"
      gloss: "both (the two together)"
      concept: both
      source: {kind: coined}
    - form: "dounarn"
      class: adj
      field: "Numbers and colors"
      gloss: "either (one of two)"
      concept: either
      source: {kind: coined}
    - form: "tosob"
      class: adj
      field: "Numbers and colors"
      gloss: "neither (not one of two)"
      concept: neither
      source: {kind: coined}
    - form: "oudhash"
      class: adv
      field: "Numbers and colors"
      gloss: "about; roughly"
      concept: about
      source: {kind: coined}
    - form: "mokour"
      class: adv
      field: "Numbers and colors"
      gloss: "almost"
      concept: almost
      source: {kind: coined}
    - form: "hedas"
      class: adv
      field: "Numbers and colors"
      gloss: "exactly"
      concept: exactly
      source: {kind: coined}
    - form: "krelel"
      class: n
      field: "Numbers and colors"
      gloss: "a number"
      concept: number
      source: {kind: coined}
    - form: "nobalekh"
      class: n
      field: "Numbers and colors"
      gloss: "an amount"
      concept: amount
      source: {kind: coined}
    - form: "berogor"
      class: v
      field: "Numbers and colors"
      gloss: "to measure"
      concept: measure-verb
      source: {kind: coined}
    - form: "nisegour"
      class: v
      field: "Numbers and colors"
      gloss: "to count"
      concept: count-verb
      source: {kind: coined}
    - form: "menash"
      class: adj
      field: "Numbers and colors"
      gloss: "black"
      concept: black
      source: {kind: coined}
    - form: "neghel"
      class: adj
      field: "Numbers and colors"
      gloss: "white"
      concept: white
      source: {kind: coined}
    - form: "osen"
      class: adj
      field: "Numbers and colors"
      gloss: "red"
      concept: red
      source: {kind: coined}
    - form: "dredolak"
      class: adj
      field: "Numbers and colors"
      gloss: "green"
      concept: green
      source: {kind: coined}
    - form: "gribon"
      class: adj
      field: "Numbers and colors"
      gloss: "yellow"
      concept: yellow
      source: {kind: coined}
    - form: "shailon"
      class: adj
      field: "Numbers and colors"
      gloss: "blue"
      concept: blue
      source: {kind: coined}
    - form: "goblon"
      class: adj
      field: "Numbers and colors"
      gloss: "gray"
      concept: grey
      source: {kind: coined}
    - form: "tobesk"
      class: adj
      field: "Numbers and colors"
      gloss: "brown"
      concept: brown
      source: {kind: coined}
    - form: "slignor"
      class: adj
      field: "Numbers and colors"
      gloss: "light in color"
      concept: light-colour
      source: {kind: coined}
    - form: "karaim"
      class: adj
      field: "Numbers and colors"
      gloss: "pale"
      concept: pale
      source: {kind: coined}
    - form: "gidak"
      class: adj
      field: "Numbers and colors"
      gloss: "clear; easy to see through"
      concept: clear-appearance
      source: {kind: coined}
    - form: "terad"
      class: adj
      field: "Numbers and colors"
      gloss: "opaque"
      concept: opaque
      source: {kind: coined}
    - form: "grebak"
      class: adj
      field: "Numbers and colors"
      gloss: "transparent"
      concept: transparent
      source: {kind: coined}
    - form: "dorosh"
      class: adj
      field: "Numbers and colors"
      gloss: "shiny"
      concept: shiny
      source: {kind: coined}
    - form: "skosokh"
      class: adj
      field: "Numbers and colors"
      gloss: "dull; not shiny"
      concept: dull-appearance
      source: {kind: coined}
    - form: "hatodesk"
      class: adj
      field: "Numbers and colors"
      gloss: "plain; without a pattern"
      concept: plain-pattern
      source: {kind: coined}
    - form: "dadegag"
      class: adj
      field: "Numbers and colors"
      gloss: "spotted"
      concept: spotted
      source: {kind: coined}
    - form: "ladosarn"
      class: adj
      field: "Numbers and colors"
      gloss: "striped"
      concept: striped
      source: {kind: coined}
    - form: "brorous"
      class: v
      field: "Acts"
      gloss: "to be"
      concept: be
      source: {kind: coined}
    - form: "gemern"
      class: v
      field: "Acts"
      gloss: "to have"
      concept: have
      source: {kind: coined}
    - form: "grononak"
      class: v
      field: "Acts"
      gloss: "to come"
      concept: come
      source: {kind: coined}
    - form: "grailon"
      class: v
      field: "Acts"
      gloss: "to make"
      concept: make
      source: {kind: coined}
    - form: "goghos"
      class: v
      field: "Acts"
      gloss: "to do"
      concept: do
      source: {kind: coined}
    - form: "grosot"
      class: v
      field: "Acts"
      gloss: "to say"
      concept: say
      source: {kind: coined}
    - form: "godhad"
      class: v
      field: "Acts"
      gloss: "to know"
      concept: know
      source: {kind: coined}
    - form: "noganol"
      class: v
      field: "Acts"
      gloss: "to think"
      concept: think
      source: {kind: coined}
    - form: "sosmaikh"
      class: v
      field: "Acts"
      gloss: "to want"
      concept: want
      source: {kind: coined}
    - form: "hohala"
      class: v
      field: "Acts"
      gloss: "to live"
      concept: live
      source: {kind: coined}
    - form: "haraik"
      class: v
      field: "Acts"
      gloss: "to walk"
      concept: walk
      source: {kind: coined}
    - form: "krogad"
      class: v
      field: "Acts"
      gloss: "to run"
      concept: run
      source: {kind: coined}
    - form: "dadit"
      class: v
      field: "Acts"
      gloss: "to sit"
      concept: sit
      source: {kind: coined}
    - form: "odos"
      class: v
      field: "Acts"
      gloss: "to stand"
      concept: stand
      source: {kind: coined}
    - form: "desek"
      class: v
      field: "Acts"
      gloss: "to lie down"
      concept: lie-down
      source: {kind: coined}
    - form: "adash"
      class: v
      field: "Acts"
      gloss: "to bring"
      concept: bring
      source: {kind: coined}
    - form: "haisal"
      class: v
      field: "Acts"
      gloss: "to put"
      concept: put
      source: {kind: coined}
    - form: "brol"
      class: v
      field: "Acts"
      gloss: "to find"
      concept: find
      source: {kind: coined}
    - form: "brousuk"
      class: v
      field: "Acts"
      gloss: "to lose"
      concept: lose
      source: {kind: coined}
    - form: "baras"
      class: v
      field: "Acts"
      gloss: "to open"
      concept: open
      source: {kind: coined}
    - form: "dernes"
      class: v
      field: "Acts"
      gloss: "to close"
      concept: close
      source: {kind: coined}
    - form: "abid"
      class: v
      field: "Acts"
      gloss: "to begin"
      concept: begin
      source: {kind: coined}
    - form: "benud"
      class: v
      field: "Acts"
      gloss: "to end"
      concept: end
      source: {kind: coined}
    - form: "moumash"
      class: v
      field: "Acts"
      gloss: "to exist"
      concept: exist
      source: {kind: coined}
    - form: "kubnek"
      class: v
      field: "Acts"
      gloss: "to belong"
      concept: belong
      source: {kind: coined}
    - form: "brado"
      class: v
      field: "Acts"
      gloss: "to become"
      concept: become
      source: {kind: coined}
    - form: "haghol"
      class: v
      field: "Acts"
      gloss: "to remain"
      concept: remain
      source: {kind: coined}
    - form: "losk"
      class: v
      field: "Acts"
      gloss: "to leave"
      concept: leave
      source: {kind: coined}
    - form: "sousern"
      class: v
      field: "Acts"
      gloss: "to arrive"
      concept: arrive
      source: {kind: coined}
    - form: "bidhik"
      class: v
      field: "Acts"
      gloss: "to crawl"
      concept: crawl
      source: {kind: coined}
    - form: "kramas"
      class: v
      field: "Acts"
      gloss: "to climb"
      concept: climb
      source: {kind: coined}
    - form: "higros"
      class: v
      field: "Acts"
      gloss: "to jump"
      concept: jump
      source: {kind: coined}
    - form: "kedhon"
      class: v
      field: "Acts"
      gloss: "to fall"
      concept: fall
      source: {kind: coined}
    - form: "ebned"
      class: v
      field: "Acts"
      gloss: "to rise"
      concept: rise
      source: {kind: coined}
    - form: "doboukh"
      class: v
      field: "Acts"
      gloss: "to enter"
      concept: enter
      source: {kind: coined}
    - form: "shadash"
      class: v
      field: "Acts"
      gloss: "to exit"
      concept: exit
      source: {kind: coined}
    - form: "sandam"
      class: v
      field: "Acts"
      gloss: "to return"
      concept: return
      source: {kind: coined}
    - form: "abab"
      class: v
      field: "Acts"
      gloss: "to follow"
      concept: follow
      source: {kind: coined}
    - form: "bonetad"
      class: v
      field: "Acts"
      gloss: "to lead"
      concept: lead
      source: {kind: coined}
    - form: "tekled"
      class: v
      field: "Acts"
      gloss: "to carry"
      concept: carry
      source: {kind: coined}
    - form: "rilaib"
      class: v
      field: "Acts"
      gloss: "to move"
      concept: move
      source: {kind: coined}
    - form: "nakral"
      class: v
      field: "Acts"
      gloss: "to push"
      concept: push
      source: {kind: coined}
    - form: "oun"
      class: v
      field: "Acts"
      gloss: "to pull"
      concept: pull
      source: {kind: coined}
    - form: "soser"
      class: v
      field: "Acts"
      gloss: "to lift"
      concept: lift
      source: {kind: coined}
    - form: "osad"
      class: v
      field: "Acts"
      gloss: "to drop"
      concept: drop
      source: {kind: coined}
    - form: "togek"
      class: v
      field: "Acts"
      gloss: "to throw"
      concept: throw
      source: {kind: coined}
    - form: "naidsos"
      class: v
      field: "Acts"
      gloss: "to catch"
      concept: catch
      source: {kind: coined}
    - form: "taib"
      class: v
      field: "Acts"
      gloss: "to build"
      concept: build
      source: {kind: coined}
    - form: "benonaik"
      class: v
      field: "Acts"
      gloss: "to create"
      concept: create
      source: {kind: coined}
    - form: "gailgag"
      class: v
      field: "Acts"
      gloss: "to break"
      concept: break
      source: {kind: coined}
    - form: "shodlot"
      class: v
      field: "Acts"
      gloss: "to destroy"
      concept: destroy
      source: {kind: coined}
    - form: "alikh"
      class: v
      field: "Acts"
      gloss: "to repair"
      concept: repair
      source: {kind: coined}
    - form: "skekorosh"
      class: v
      field: "Acts"
      gloss: "to change"
      concept: change-verb
      source: {kind: coined}
    - form: "megod"
      class: v
      field: "Acts"
      gloss: "to tell"
      concept: tell
      source: {kind: coined}
    - form: "dragdosh"
      class: v
      field: "Acts"
      gloss: "to ask"
      concept: ask
      source: {kind: coined}
    - form: "nohorn"
      class: v
      field: "Acts"
      gloss: "to answer"
      concept: answer
      source: {kind: coined}
    - form: "satom"
      class: v
      field: "Acts"
      gloss: "to call"
      concept: call
      source: {kind: coined}
    - form: "kruler"
      class: v
      field: "Acts"
      gloss: "to shout"
      concept: shout
      source: {kind: coined}
    - form: "ahosk"
      class: v
      field: "Acts"
      gloss: "to whisper"
      concept: whisper
      source: {kind: coined}
    - form: "aleg"
      class: v
      field: "Acts"
      gloss: "to explain"
      concept: explain
      source: {kind: coined}
    - form: "houshogash"
      class: v
      field: "Acts"
      gloss: "to name"
      concept: name-verb
      source: {kind: coined}
    - form: "leresun"
      class: v
      field: "Acts"
      gloss: "to believe"
      concept: believe
      source: {kind: coined}
    - form: "oulgadil"
      class: v
      field: "Acts"
      gloss: "to understand"
      concept: understand
      source: {kind: coined}
    - form: "gudesil"
      class: v
      field: "Acts"
      gloss: "to remember"
      concept: remember
      source: {kind: coined}
    - form: "slamek"
      class: v
      field: "Acts"
      gloss: "to forget"
      concept: forget
      source: {kind: coined}
    - form: "kebag"
      class: v
      field: "Acts"
      gloss: "to learn"
      concept: learn
      source: {kind: coined}
    - form: "shigheb"
      class: v
      field: "Acts"
      gloss: "to teach"
      concept: teach
      source: {kind: coined}
    - form: "bagdal"
      class: v
      field: "Acts"
      gloss: "to decide"
      concept: decide
      source: {kind: coined}
    - form: "gukos"
      class: v
      field: "Acts"
      gloss: "to imagine"
      concept: imagine
      source: {kind: coined}
    - form: "dekais"
      class: v
      field: "Acts"
      gloss: "to need"
      concept: need-verb
      source: {kind: coined}
    - form: "rersig"
      class: v
      field: "Acts"
      gloss: "to wish"
      concept: wish-verb
      source: {kind: coined}
    - form: "mogin"
      class: v
      field: "Acts"
      gloss: "to hope"
      concept: hope-verb
      source: {kind: coined}
    - form: "galer"
      class: v
      field: "Acts"
      gloss: "to intend"
      concept: intend
      source: {kind: coined}
    - form: "skonkish"
      class: v
      field: "Acts"
      gloss: "to choose"
      concept: choose
      source: {kind: coined}
    - form: "moshab"
      class: v
      field: "Acts"
      gloss: "to prefer"
      concept: prefer
      source: {kind: coined}
    - form: "birmat"
      class: v
      field: "Acts"
      gloss: "to try"
      concept: try
      source: {kind: coined}
    - form: "lanabak"
      class: v
      field: "Acts"
      gloss: "to search"
      concept: search
      source: {kind: coined}
    - form: "nankak"
      class: v
      field: "Acts"
      gloss: "to meet"
      concept: meet
      source: {kind: coined}
    - form: "dreged"
      class: v
      field: "Acts"
      gloss: "to help"
      concept: help
      source: {kind: coined}
    - form: "atesh"
      class: v
      field: "Acts"
      gloss: "to share"
      concept: share
      source: {kind: coined}
    - form: "romel"
      class: v
      field: "Acts"
      gloss: "to trade"
      concept: trade
      source: {kind: coined}
    - form: "tatogel"
      class: v
      field: "Acts"
      gloss: "to buy"
      concept: buy
      source: {kind: coined}
    - form: "gensed"
      class: v
      field: "Acts"
      gloss: "to sell"
      concept: sell
      source: {kind: coined}
    - form: "slor"
      class: v
      field: "Acts"
      gloss: "to promise"
      concept: promise-verb
      source: {kind: coined}
    - form: "slekor"
      class: v
      field: "Acts"
      gloss: "to thank"
      concept: thank-verb
      source: {kind: coined}
    - form: "skadhel"
      class: v
      field: "Acts"
      gloss: "to forgive"
      concept: forgive-verb
      source: {kind: coined}
    - form: "tolonod"
      class: v
      field: "Acts"
      gloss: "to refuse"
      concept: refuse-verb
      source: {kind: coined}
    - form: "onosh"
      class: v
      field: "Acts"
      gloss: "to agree"
      concept: agree-verb
      source: {kind: coined}
    - form: "kredesod"
      class: v
      field: "Raid, war and the dead"
      gloss: "to fight"
      concept: fight
      source: {kind: coined}
    - form: "bodlad"
      class: v
      field: "Acts"
      gloss: "to hit"
      concept: hit
      source: {kind: coined}
    - form: "draitolak"
      class: v
      field: "Raid, war and the dead"
      gloss: "to kill"
      concept: kill
      source: {kind: coined}
    - form: "bekos"
      class: v
      field: "Raid, war and the dead"
      gloss: "to defend"
      concept: defend
      source: {kind: coined}
    - form: "saidhod"
      class: v
      field: "Raid, war and the dead"
      gloss: "to attack"
      concept: attack
      source: {kind: coined}
    - form: "kulsid"
      class: v
      field: "Raid, war and the dead"
      gloss: "to flee"
      concept: flee
      source: {kind: coined}
    - form: "dargailour"
      class: v
      field: "Acts"
      gloss: "to threaten"
      concept: threaten
      source: {kind: coined}
    - form: "kronak"
      class: v
      field: "Acts"
      gloss: "to stop"
      concept: stop
      source: {kind: coined}
    - form: "igag"
      class: v
      field: "Acts"
      gloss: "to continue"
      concept: continue
      source: {kind: coined}
    - form: "daisab"
      class: v
      field: "Acts"
      gloss: "to wait"
      concept: wait
      source: {kind: coined}
    - form: "droghoun"
      class: v
      field: "Acts"
      gloss: "to happen"
      concept: happen
      source: {kind: coined}
    - form: "sloukh"
      class: v
      field: "Acts"
      gloss: "to kneel"
      concept: kneel
      source: {kind: coined}
    - form: "menomesh"
      class: v
      field: "Acts"
      gloss: "to bend"
      concept: bend
      source: {kind: coined}
    - form: "darmek"
      class: v
      field: "Acts"
      gloss: "to lean"
      concept: lean
      source: {kind: coined}
    - form: "hikek"
      class: v
      field: "Acts"
      gloss: "to cover"
      concept: cover-verb
      source: {kind: coined}
    - form: "gerek"
      class: v
      field: "Acts"
      gloss: "to uncover"
      concept: uncover
      source: {kind: coined}
    - form: "duror"
      class: v
      field: "Acts"
      gloss: "to hide"
      concept: hide
      source: {kind: coined}
    - form: "kragaled"
      class: v
      field: "Acts"
      gloss: "to reveal"
      concept: reveal
      source: {kind: coined}
    - form: "danorkekh"
      class: v
      field: "Acts"
      gloss: "to lock"
      concept: lock-verb
      source: {kind: coined}
    - form: "gamob"
      class: v
      field: "Acts"
      gloss: "to unlock"
      concept: unlock
      source: {kind: coined}
    - form: "relanam"
      class: adv
      field: "Place and time"
      gloss: "here"
      concept: here
      source: {kind: coined}
    - form: "skoubanab"
      class: adv
      field: "Place and time"
      gloss: "there"
      concept: there
      source: {kind: coined}
    - form: "sakos"
      class: adv
      field: "Place and time"
      gloss: "somewhere"
      concept: somewhere
      source: {kind: coined}
    - form: "baiheglag"
      class: adv
      field: "Place and time"
      gloss: "nowhere"
      concept: nowhere
      source: {kind: coined}
    - form: "dairbok"
      class: adv
      field: "Place and time"
      gloss: "everywhere"
      concept: everywhere
      source: {kind: coined}
    - form: "kadaktoul"
      class: adv
      field: "Place and time"
      gloss: "near"
      concept: near
      source: {kind: coined}
    - form: "daboktos"
      class: adv
      field: "Place and time"
      gloss: "far"
      concept: far
      source: {kind: coined}
    - form: "kairag"
      class: part
      field: "Place and time"
      gloss: "beside"
      concept: beside
      source: {kind: coined}
    - form: "grem"
      class: part
      field: "Place and time"
      gloss: "between"
      concept: between
      source: {kind: coined}
    - form: "shakokh"
      class: part
      field: "Place and time"
      gloss: "among"
      concept: among
      source: {kind: coined}
    - form: "gaided"
      class: part
      field: "Place and time"
      gloss: "above"
      concept: above
      source: {kind: coined}
    - form: "skatash"
      class: part
      field: "Place and time"
      gloss: "below"
      concept: below
      source: {kind: coined}
    - form: "biskok"
      class: part
      field: "Place and time"
      gloss: "under"
      concept: under
      source: {kind: coined}
    - form: "goumel"
      class: part
      field: "Place and time"
      gloss: "over"
      concept: over
      source: {kind: coined}
    - form: "degoub"
      class: part
      field: "Place and time"
      gloss: "inside"
      concept: inside
      source: {kind: coined}
    - form: "degoules"
      class: part
      field: "Place and time"
      gloss: "outside"
      concept: outside
      source: {kind: coined}
    - form: "slakh"
      class: part
      field: "Place and time"
      gloss: "beyond"
      concept: beyond
      source: {kind: coined}
    - form: "bakrad"
      class: part
      field: "Place and time"
      gloss: "before; in front of"
      concept: before-spatial
      source: {kind: coined}
    - form: "kaikal"
      class: part
      field: "Place and time"
      gloss: "behind"
      concept: behind
      source: {kind: coined}
    - form: "noshek"
      class: adv
      field: "Place and time"
      gloss: "on the left"
      concept: left-direction
      source: {kind: coined}
    - form: "skigok"
      class: adv
      field: "Place and time"
      gloss: "on the right"
      concept: right-direction
      source: {kind: coined}
    - form: "kalekh"
      class: n
      field: "Place and time"
      gloss: "center"
      concept: center
      source: {kind: coined}
    - form: "dobrel"
      class: adv
      field: "Place and time"
      gloss: "up"
      concept: up
      source: {kind: coined}
    - form: "gontak"
      class: adv
      field: "Place and time"
      gloss: "down"
      concept: down
      source: {kind: coined}
    - form: "esnol"
      class: adv
      field: "Place and time"
      gloss: "forward"
      concept: forward
      source: {kind: coined}
    - form: "dobrot"
      class: adv
      field: "Place and time"
      gloss: "backward"
      concept: backward
      source: {kind: coined}
    - form: "kakibrod"
      class: part
      field: "Place and time"
      gloss: "toward"
      concept: toward
      source: {kind: coined}
    - form: "radod"
      class: part
      field: "Place and time"
      gloss: "away from"
      concept: away
      source: {kind: coined}
    - form: "rerod"
      class: part
      field: "Place and time"
      gloss: "through"
      concept: through
      source: {kind: coined}
    - form: "geg"
      class: part
      field: "Place and time"
      gloss: "across"
      concept: across
      source: {kind: coined}
    - form: "nanen"
      class: part
      field: "Place and time"
      gloss: "around"
      concept: around
      source: {kind: coined}
    - form: "kragos"
      class: part
      field: "Place and time"
      gloss: "in"
      concept: in
      source: {kind: coined}
    - form: "bobet"
      class: part
      field: "Place and time"
      gloss: "on"
      concept: "on"
      source: {kind: coined}
    - form: "tedel"
      class: part
      field: "Place and time"
      gloss: "at"
      concept: at
      source: {kind: coined}
    - form: "edlil"
      class: part
      field: "Place and time"
      gloss: "from"
      concept: from
      source: {kind: coined}
    - form: "nasegnol"
      class: part
      field: "Place and time"
      gloss: "to"
      concept: to
      source: {kind: coined}
    - form: "grarnor"
      class: n
      field: "Place and time"
      gloss: "a place; a location"
      concept: place-noun
      source: {kind: coined}
    - form: "mahakur"
      class: n
      field: "Place and time"
      gloss: "a position; where something stands"
      concept: position
      source: {kind: coined}
    - form: "telmosh"
      class: n
      field: "Place and time"
      gloss: "a direction; the way something lies"
      concept: direction
      source: {kind: coined}
    - form: "lelosh"
      class: n
      field: "Place and time"
      gloss: "a distance; the space between two things"
      concept: distance
      source: {kind: coined}
    - form: "ladha"
      class: n
      field: "Place and time"
      gloss: "time"
      concept: time
      source: {kind: coined}
    - form: "bresadail"
      class: n
      field: "Place and time"
      gloss: "a moment; a very short time"
      concept: moment
      source: {kind: coined}
    - form: "garug"
      class: n
      field: "Place and time"
      gloss: "day"
      concept: day
      source: {kind: coined}
    - form: "irdod"
      class: n
      field: "Place and time"
      gloss: "morning"
      concept: morning
      source: {kind: coined}
    - form: "garugkalekh"
      class: n
      field: "Place and time"
      gloss: "noon"
      concept: noon
      built: ["garug", "kalekh"]
      source: {kind: coined}
    - form: "debnor"
      class: n
      field: "Place and time"
      gloss: "evening"
      concept: evening
      source: {kind: coined}
    - form: "nokelkalekh"
      class: n
      field: "Place and time"
      gloss: "midnight"
      concept: midnight
      built: ["nokel", "kalekh"]
      source: {kind: coined}
    - form: "toushot"
      class: adv
      field: "Place and time"
      gloss: "now"
      concept: now
      source: {kind: coined}
    - form: "medodrat"
      class: adv
      field: "Place and time"
      gloss: "then"
      concept: then
      source: {kind: coined}
    - form: "garugtoushot"
      class: adv
      field: "Place and time"
      gloss: "today"
      concept: today
      built: ["garug", "toushot"]
      source: {kind: coined}
    - form: "garugdisak"
      class: adv
      field: "Place and time"
      gloss: "yesterday"
      concept: yesterday
      built: ["garug", "disak"]
      source: {kind: coined}
    - form: "garugbaita"
      class: adv
      field: "Place and time"
      gloss: "tomorrow"
      concept: tomorrow
      built: ["garug", "baita"]
      source: {kind: coined}
    - form: "disak"
      class: n
      field: "Place and time"
      gloss: "past"
      concept: past
      source: {kind: coined}
    - form: "kenon"
      class: n
      field: "Place and time"
      gloss: "present"
      concept: present
      source: {kind: coined}
    - form: "baita"
      class: n
      field: "Place and time"
      gloss: "future"
      concept: future
      source: {kind: coined}
    - form: "latan"
      class: part
      field: "Place and time"
      gloss: "before; earlier than"
      concept: before-time
      source: {kind: coined}
    - form: "slaisk"
      class: part
      field: "Place and time"
      gloss: "after"
      concept: after
      source: {kind: coined}
    - form: "argog"
      class: part
      field: "Place and time"
      gloss: "during"
      concept: during
      source: {kind: coined}
    - form: "skak"
      class: part
      field: "Place and time"
      gloss: "while"
      concept: while
      source: {kind: coined}
    - form: "ralbebor"
      class: part
      field: "Place and time"
      gloss: "until"
      concept: until
      source: {kind: coined}
    - form: "nalot"
      class: part
      field: "Place and time"
      gloss: "since (from a time onward)"
      concept: since-time
      source: {kind: coined}
    - form: "gonit"
      class: adv
      field: "Place and time"
      gloss: "always"
      concept: always
      source: {kind: coined}
    - form: "naidor"
      class: adv
      field: "Place and time"
      gloss: "often"
      concept: often
      source: {kind: coined}
    - form: "sheneghor"
      class: adv
      field: "Place and time"
      gloss: "sometimes"
      concept: sometimes
      source: {kind: coined}
    - form: "adhok"
      class: adv
      field: "Place and time"
      gloss: "rarely"
      concept: rarely
      source: {kind: coined}
    - form: "skolgod"
      class: adv
      field: "Place and time"
      gloss: "never"
      concept: never
      source: {kind: coined}
    - form: "brounad"
      class: adj
      field: "Place and time"
      gloss: "long-lasting; lasting a long time"
      concept: long-duration
      source: {kind: coined}
    - form: "geket"
      class: adj
      field: "Place and time"
      gloss: "short-lived; lasting a short time"
      concept: short-duration
      source: {kind: coined}
    - form: "krash"
      class: adj
      field: "Place and time"
      gloss: "brief; over quickly"
      concept: brief-duration
      source: {kind: coined}
    - form: "koneb"
      class: adj
      field: "Place and time"
      gloss: "lasting; continuing for a sustained time"
      concept: lasting-duration
      source: {kind: coined}
    - form: "rokish"
      class: adv
      field: "Place and time"
      gloss: "again"
      concept: again
      source: {kind: coined}
    - form: "lekek"
      class: adv
      field: "Place and time"
      gloss: "once"
      concept: once
      source: {kind: coined}
    - form: "ogaisal"
      class: adv
      field: "Place and time"
      gloss: "twice"
      concept: twice
      source: {kind: coined}
    - form: "modash"
      class: adv
      field: "Place and time"
      gloss: "repeatedly"
      concept: repeatedly
      source: {kind: coined}
    - form: "dokag"
      class: adv
      field: "Place and time"
      gloss: "already"
      concept: already
      source: {kind: coined}
    - form: "kruburbak"
      class: adv
      field: "Place and time"
      gloss: "still"
      concept: still
      source: {kind: coined}
    - form: "meghail"
      class: adv
      field: "Place and time"
      gloss: "yet"
      concept: yet
      source: {kind: coined}
    - form: "drolketaikh"
      class: adv
      field: "Place and time"
      gloss: "soon"
      concept: soon
      source: {kind: coined}
    - form: "nagokot"
      class: adv
      field: "Place and time"
      gloss: "later"
      concept: later
      source: {kind: coined}
    - form: "sares"
      class: adj
      field: "Place and time"
      gloss: "early"
      concept: early
      source: {kind: coined}
    - form: "ahair"
      class: adj
      field: "Place and time"
      gloss: "late"
      concept: late
      source: {kind: coined}
    - form: "regharson"
      class: adv
      field: "Place and time"
      gloss: "first (before the other events in a sequence)"
      concept: first-sequence
      source: {kind: coined}
    - form: "krarous"
      class: adj
      field: "Place and time"
      gloss: "next"
      concept: next
      source: {kind: coined}
    - form: "ronet"
      class: adj
      field: "Place and time"
      gloss: "last"
      concept: last
      source: {kind: coined}
    - form: "ledais"
      class: adv
      field: "Place and time"
      gloss: "finally"
      concept: finally
      source: {kind: coined}
    - form: "horegre"
      class: n
      field: "Place and time"
      gloss: "season"
      concept: season
      source: {kind: coined}
    - form: "botat"
      class: n
      field: "Place and time"
      gloss: "year"
      concept: year
      source: {kind: coined}
    - form: "skashosher"
      class: n
      field: "Place and time"
      gloss: "dawn"
      concept: dawn
      source: {kind: coined}
    - form: "giblash"
      class: n
      field: "Place and time"
      gloss: "dusk"
      concept: dusk
      source: {kind: coined}
    - form: "karek"
      class: pron
      field: "Common words"
      gloss: "I; me (the speaker)"
      concept: i
      source: {kind: coined}
    - form: "kisnok"
      class: pron
      field: "Common words"
      gloss: "my; mine (possession by the speaker)"
      concept: my
      source: {kind: coined}
    - form: "baihob"
      class: pron
      field: "Common words"
      gloss: "you (the person or people addressed)"
      concept: you-reference
      source: {kind: coined}
    - form: "tahak"
      class: pron
      field: "Common words"
      gloss: "your; yours (possession by the addressee)"
      concept: your
      source: {kind: coined}
    - form: "nadsodor"
      class: pron
      field: "Common words"
      gloss: "he; she; it"
      concept: [he, she, it]
      source: {kind: coined}
    - form: "grougho"
      class: pron
      field: "Common words"
      gloss: "they"
      concept: they
      source: {kind: coined}
    - form: "beradal"
      class: pron
      field: "Common words"
      gloss: "we; us (the speaker and others)"
      concept: we
      source: {kind: coined}
    - form: "ensot"
      class: pron
      field: "Common words"
      gloss: "our; ours (possession by the speaker and others)"
      concept: our
      source: {kind: coined}
    - form: "dralel"
      class: dem
      field: "Common words"
      gloss: "this"
      concept: this
      source: {kind: coined}
    - form: "groub"
      class: dem
      field: "Common words"
      gloss: "that"
      concept: that
      source: {kind: coined}
    - form: "badher"
      class: dem
      field: "Common words"
      gloss: "these"
      concept: these
      source: {kind: coined}
    - form: "arser"
      class: dem
      field: "Common words"
      gloss: "those"
      concept: those
      source: {kind: coined}
    - form: "krous"
      class: pron
      field: "Common words"
      gloss: "someone"
      concept: someone
      source: {kind: coined}
    - form: "braitad"
      class: pron
      field: "Common words"
      gloss: "anyone"
      concept: anyone
      source: {kind: coined}
    - form: "tountel"
      class: pron
      field: "Common words"
      gloss: "everyone"
      concept: everyone
      source: {kind: coined}
    - form: "dekal"
      class: pron
      field: "Common words"
      gloss: "no one; not any person"
      concept: no-one
      source: {kind: coined}
    - form: "kartukh"
      class: pron
      field: "Common words"
      gloss: "something"
      concept: something
      source: {kind: coined}
    - form: "lirkun"
      class: pron
      field: "Common words"
      gloss: "anything"
      concept: anything
      source: {kind: coined}
    - form: "begog"
      class: pron
      field: "Common words"
      gloss: "everything"
      concept: everything
      source: {kind: coined}
    - form: "otaim"
      class: pron
      field: "Common words"
      gloss: "oneself"
      concept: self
      source: {kind: coined}
    - form: "ogon"
      class: adj
      field: "Common words"
      gloss: "other; different from the one named"
      concept: other
      source: {kind: coined}
    - form: "slororos"
      class: adj
      field: "Common words"
      gloss: "another; one more"
      concept: another
      source: {kind: coined}
    - form: "lasheno"
      class: adj
      field: "Common words"
      gloss: "same; not different"
      concept: same
      source: {kind: coined}
    - form: "graldak"
      class: adj
      field: "Common words"
      gloss: "different; not the same"
      concept: different
      source: {kind: coined}
    - form: "slem"
      class: pron
      field: "Speech and the kept word"
      gloss: "who? (asks which person)"
      concept: question-who
      source: {kind: coined}
    - form: "logag"
      class: pron
      field: "Speech and the kept word"
      gloss: "what? (asks which thing)"
      concept: question-what
      source: {kind: coined}
    - form: "nagurn"
      class: pron
      field: "Speech and the kept word"
      gloss: "which? (asks which one of several)"
      concept: question-which
      source: {kind: coined}
    - form: "oled"
      class: adv
      field: "Speech and the kept word"
      gloss: "where? (asks the place)"
      concept: question-where
      source: {kind: coined}
    - form: "raistail"
      class: adv
      field: "Speech and the kept word"
      gloss: "when? (asks the time)"
      concept: question-when
      source: {kind: coined}
    - form: "arerkod"
      class: adv
      field: "Speech and the kept word"
      gloss: "why? (asks the reason)"
      concept: question-why
      source: {kind: coined}
    - form: "bedod"
      class: adv
      field: "Speech and the kept word"
      gloss: "how? (asks the manner)"
      concept: question-how
      source: {kind: coined}
    - form: "drotoukh"
      class: pron
      field: "Speech and the kept word"
      gloss: "how many? (asks the number)"
      concept: question-how-many
      source: {kind: coined}
    - form: "honoun"
      class: pron
      field: "Speech and the kept word"
      gloss: "how much? (asks the amount)"
      concept: question-how-much
      source: {kind: coined}
    - form: "kakrab"
      class: pron
      field: "Speech and the kept word"
      gloss: "whose? (asks who owns it)"
      concept: question-whose
      source: {kind: coined}
    - form: "brounol"
      class: pron
      field: "Speech and the kept word"
      gloss: "to whom? (asks who receives it)"
      concept: question-to-whom
      source: {kind: coined}
    - form: "grobebok"
      class: adv
      field: "Speech and the kept word"
      gloss: "from where? (asks the place something came from)"
      concept: question-from-where
      source: {kind: coined}
    - form: "nenam"
      class: adv
      field: "Speech and the kept word"
      gloss: "for what purpose? (asks the aim)"
      concept: question-for-what-purpose
      source: {kind: coined}
    - form: "ko"
      class: part
      field: "Speech and the kept word"
      gloss: "whether? (the word that opens a question answered yes or no)"
      concept: question-polar
      source: {kind: coined}
    - form: "baigoun"
      class: call
      field: "Speech and the kept word"
      gloss: "could you explain? (asks the speaker to say it plainer)"
      concept: question-clarification
      source: {kind: coined}
    - form: "boshik"
      class: call
      field: "Speech and the kept word"
      gloss: "yes"
      concept: "yes"
      source: {kind: coined}
    - form: "ga"
      class: part
      field: "Speech and the kept word"
      gloss: "not; no (the word that opens a refusal)"
      concept: [not, "no"]
      source: {kind: coined}
    - form: "narik"
      class: adj
      field: "Speech and the kept word"
      gloss: "true"
      concept: "true"
      source: {kind: coined}
    - form: "droraik"
      class: adj
      field: "Speech and the kept word"
      gloss: "false"
      concept: "false"
      source: {kind: coined}
    - form: "nelmal"
      class: n
      field: "Speech and the kept word"
      gloss: "truth"
      concept: truth
      source: {kind: coined}
    - form: "oteg"
      class: n
      field: "Speech and the kept word"
      gloss: "a lie; an intentionally deceptive statement"
      concept: lie-noun
      source: {kind: coined}
    - form: "lirash"
      class: adv
      field: "Speech and the kept word"
      gloss: "really; truly; genuinely (stresses that something is real or sincere)"
      concept: sincerity
      source: {kind: coined}
    - form: "dadon"
      class: adv
      field: "Speech and the kept word"
      gloss: "indeed"
      concept: indeed
      source: {kind: coined}
    - form: "tibor"
      class: adv
      field: "Speech and the kept word"
      gloss: "certainly"
      concept: certainly
      source: {kind: coined}
    - form: "dideg"
      class: adv
      field: "Speech and the kept word"
      gloss: "perhaps"
      concept: perhaps
      source: {kind: coined}
    - form: "bulog"
      class: adv
      field: "Speech and the kept word"
      gloss: "probably"
      concept: probably
      source: {kind: coined}
    - form: "kodal"
      class: adj
      field: "Speech and the kept word"
      gloss: "unlikely"
      concept: unlikely
      source: {kind: coined}
    - form: "brardososh"
      class: adj
      field: "Speech and the kept word"
      gloss: "sure; certain"
      concept: certain
      source: {kind: coined}
    - form: "skosogas"
      class: adj
      field: "Speech and the kept word"
      gloss: "uncertain; not sure"
      concept: uncertain
      source: {kind: coined}
    - form: "kases"
      class: adv
      field: "Speech and the kept word"
      gloss: "apparently"
      concept: apparently
      source: {kind: coined}
    - form: "ganedot"
      class: adv
      field: "Speech and the kept word"
      gloss: "supposedly"
      concept: supposedly
      source: {kind: coined}
    - form: "gasik"
      class: adv
      field: "Speech and the kept word"
      gloss: "in fact; actually"
      concept: in-fact
      source: {kind: coined}
    - form: "dradaisad"
      class: v
      field: "Speech and the kept word"
      gloss: "to doubt"
      concept: doubt-verb
      source: {kind: coined}
    - form: "bodail"
      class: v
      field: "Speech and the kept word"
      gloss: "to suspect"
      concept: suspect
      source: {kind: coined}
    - form: "rodlougoul"
      class: v
      field: "Speech and the kept word"
      gloss: "to guess"
      concept: guess-verb
      source: {kind: coined}
    - form: "hainash"
      class: v
      field: "Speech and the kept word"
      gloss: "to assume"
      concept: assume-verb
      source: {kind: coined}
    - form: "osok"
      class: adj
      field: "Speech and the kept word"
      gloss: "correct"
      concept: correct
      source: {kind: coined}
    - form: "seneted"
      class: adj
      field: "Speech and the kept word"
      gloss: "incorrect"
      concept: incorrect
      source: {kind: coined}
    - form: "dinon"
      class: v
      field: "Speech and the kept word"
      gloss: "to disagree"
      concept: disagree
      source: {kind: coined}
    - form: "krakad"
      class: n
      field: "Speech and the kept word"
      gloss: "a falsehood; a false claim, whether intentional or mistaken"
      concept: falsehood
      source: {kind: coined}
    - form: "roked"
      class: conj
      field: "Common words"
      gloss: "and"
      concept: and
      source: {kind: coined}
    - form: "tisen"
      class: conj
      field: "Common words"
      gloss: "or"
      concept: or
      source: {kind: coined}
    - form: "slotak"
      class: conj
      field: "Common words"
      gloss: "but"
      concept: but
      source: {kind: coined}
    - form: "ounad"
      class: conj
      field: "Common words"
      gloss: "nor"
      concept: nor
      source: {kind: coined}
    - form: "aish"
      class: conj
      field: "Common words"
      gloss: "because"
      concept: because
      source: {kind: coined}
    - form: "omig"
      class: adv
      field: "Common words"
      gloss: "therefore"
      concept: therefore
      source: {kind: coined}
    - form: "krosor"
      class: conj
      field: "Common words"
      gloss: "if"
      concept: if
      source: {kind: coined}
    - form: "drodsail"
      class: conj
      field: "Common words"
      gloss: "then (in a condition and its result)"
      concept: then-conditional
      source: {kind: coined}
    - form: "bralkon"
      class: conj
      field: "Common words"
      gloss: "unless"
      concept: unless
      source: {kind: coined}
    - form: "naskabekh"
      class: adv
      field: "Common words"
      gloss: "otherwise"
      concept: otherwise
      source: {kind: coined}
    - form: "grugas"
      class: conj
      field: "Common words"
      gloss: "although"
      concept: although
      source: {kind: coined}
    - form: "noloul"
      class: adv
      field: "Common words"
      gloss: "however"
      concept: however
      source: {kind: coined}
    - form: "sodheshod"
      class: adv
      field: "Common words"
      gloss: "nevertheless"
      concept: nevertheless
      source: {kind: coined}
    - form: "badesh"
      class: conj
      field: "Common words"
      gloss: "despite"
      concept: despite
      source: {kind: coined}
    - form: "rashik"
      class: adv
      field: "Common words"
      gloss: "instead"
      concept: instead
      source: {kind: coined}
    - form: "dairos"
      class: conj
      field: "Common words"
      gloss: "for; in order to; so that"
      concept: for-purpose
      source: {kind: coined}
    - form: "goroke"
      class: part
      field: "Common words"
      gloss: "like; as"
      concept: like
      source: {kind: coined}
    - form: "sladhod"
      class: part
      field: "Common words"
      gloss: "unlike"
      concept: unlike
      source: {kind: coined}
    - form: "drais"
      class: part
      field: "Common words"
      gloss: "as"
      concept: as
      source: {kind: coined}
    - form: "elin"
      class: part
      field: "Common words"
      gloss: "than"
      concept: than
      source: {kind: coined}
    - form: "nantad"
      class: conj
      field: "Common words"
      gloss: "either … or … (offers one of two possibilities)"
      concept: either-alternative
      source: {kind: coined}
    - form: "raiglal"
      class: conj
      field: "Common words"
      gloss: "neither … nor … (rules out both possibilities)"
      concept: neither-alternative
      source: {kind: coined}
    - form: "bradhe"
      class: conj
      field: "Common words"
      gloss: "both … and … (joins two things taken together)"
      concept: both-conjunction
      source: {kind: coined}
    - form: "nolbot"
      class: conj
      field: "Common words"
      gloss: "whether"
      concept: whether
      source: {kind: coined}
    - form: "braidhodeg"
      class: adv
      field: "Common words"
      gloss: "that is (to say)"
      concept: that-is
      source: {kind: coined}
    - form: "ganokh"
      class: adv
      field: "Common words"
      gloss: "namely"
      concept: namely
      source: {kind: coined}
    - form: "emekh"
      class: adv
      field: "Common words"
      gloss: "for example"
      concept: for-example
      source: {kind: coined}
    - form: "slarad"
      class: part
      field: "Common words"
      gloss: "except"
      concept: except
      source: {kind: coined}
    - form: "slabour"
      class: adv
      field: "Common words"
      gloss: "only"
      concept: only
      source: {kind: coined}
    - form: "slandelak"
      class: adv
      field: "Common words"
      gloss: "even"
      concept: even
      source: {kind: coined}
    - form: "soug"
      class: adv
      field: "Common words"
      gloss: "also"
      concept: also
      source: {kind: coined}
    - form: "gregad"
      class: adv
      field: "Common words"
      gloss: "especially"
      concept: especially
      source: {kind: coined}
    - form: "broularn"
      class: adj
      field: "Common words"
      gloss: "tiny"
      concept: tiny
      source: {kind: coined}
    - form: "doshok"
      class: adj
      field: "Common words"
      gloss: "huge"
      concept: huge
      source: {kind: coined}
    - form: "bodekek"
      class: adj
      field: "Common words"
      gloss: "long in space"
      concept: long
      source: {kind: coined}
    - form: "nesholour"
      class: adj
      field: "Common words"
      gloss: "short in space"
      concept: short
      source: {kind: coined}
    - form: "nabod"
      class: adj
      field: "Common words"
      gloss: "high"
      concept: high
      source: {kind: coined}
    - form: "besel"
      class: adj
      field: "Common words"
      gloss: "low"
      concept: low
      source: {kind: coined}
    - form: "skoko"
      class: adj
      field: "Common words"
      gloss: "tall"
      concept: tall
      source: {kind: coined}
    - form: "usoul"
      class: adj
      field: "Common words"
      gloss: "wide"
      concept: wide
      source: {kind: coined}
    - form: "krelmod"
      class: adj
      field: "Common words"
      gloss: "narrow"
      concept: narrow
      source: {kind: coined}
    - form: "skengod"
      class: adj
      field: "Common words"
      gloss: "heavy"
      concept: heavy
      source: {kind: coined}
    - form: "slil"
      class: adj
      field: "Common words"
      gloss: "light in weight"
      concept: light-weight
      source: {kind: coined}
    - form: "ketak"
      class: adj
      field: "Common words"
      gloss: "new"
      concept: new
      source: {kind: coined}
    - form: "hemeshoukh"
      class: adj
      field: "Common words"
      gloss: "fast"
      concept: fast
      source: {kind: coined}
    - form: "beldag"
      class: adj
      field: "Common words"
      gloss: "slow"
      concept: slow
      source: {kind: coined}
    - form: "ouma"
      class: adj
      field: "Common words"
      gloss: "easy"
      concept: easy
      source: {kind: coined}
    - form: "shodesk"
      class: adj
      field: "Common words"
      gloss: "difficult"
      concept: difficult
      source: {kind: coined}
    - form: "brotorn"
      class: adj
      field: "Common words"
      gloss: "better"
      concept: better
      source: {kind: coined}
    - form: "daghagod"
      class: adj
      field: "Common words"
      gloss: "worse"
      concept: worse
      source: {kind: coined}
    - form: "osham"
      class: adj
      field: "Common words"
      gloss: "best"
      concept: best
      source: {kind: coined}
    - form: "slokosait"
      class: adj
      field: "Common words"
      gloss: "worst"
      concept: worst
      source: {kind: coined}
    - form: "rogleles"
      class: adj
      field: "Common words"
      gloss: "important"
      concept: important
      source: {kind: coined}
    - form: "donougal"
      class: adj
      field: "Common words"
      gloss: "trivial"
      concept: trivial
      source: {kind: coined}
    - form: "shardal"
      class: adj
      field: "Common words"
      gloss: "necessary"
      concept: necessary
      source: {kind: coined}
    - form: "urkad"
      class: adj
      field: "Common words"
      gloss: "valuable"
      concept: valuable
      source: {kind: coined}
    - form: "disel"
      class: adj
      field: "Common words"
      gloss: "worthless"
      concept: worthless
      source: {kind: coined}
    - form: "bairidal"
      class: adj
      field: "Common words"
      gloss: "useful"
      concept: useful
      source: {kind: coined}
    - form: "kraigesh"
      class: adj
      field: "Common words"
      gloss: "useless"
      concept: useless
      source: {kind: coined}
    - form: "kirmoul"
      class: adj
      field: "Common words"
      gloss: "broken"
      concept: broken
      source: {kind: coined}
    - form: "esk"
      class: adj
      field: "Common words"
      gloss: "complete"
      concept: complete
      source: {kind: coined}
    - form: "odan"
      class: adj
      field: "Common words"
      gloss: "incomplete"
      concept: incomplete
      source: {kind: coined}
    - form: "slebab"
      class: adj
      field: "Common words"
      gloss: "honest"
      concept: honest
      source: {kind: coined}
    - form: "lelengab"
      class: adj
      field: "Common words"
      gloss: "dishonest"
      concept: dishonest
      source: {kind: coined}
    - form: "sherag"
      class: adv
      field: "Common words"
      gloss: "very"
      concept: very
      source: {kind: coined}
    - form: "haidhon"
      class: adv
      field: "Common words"
      gloss: "extremely"
      concept: extremely
      source: {kind: coined}
    - form: "skobe"
      class: adv
      field: "Common words"
      gloss: "somewhat"
      concept: somewhat
      source: {kind: coined}
    - form: "housoron"
      class: adv
      field: "Common words"
      gloss: "slightly"
      concept: slightly
      source: {kind: coined}
    - form: "skaikesh"
      class: adv
      field: "Common words"
      gloss: "barely"
      concept: barely
      source: {kind: coined}
    - form: "grodreb"
      class: adv
      field: "Common words"
      gloss: "too much"
      concept: too-much
      source: {kind: coined}
    - form: "abroug"
      class: adv
      field: "Common words"
      gloss: "too little"
      concept: too-little
      source: {kind: coined}
    - form: "krelulik"
      class: adj
      field: "Common words"
      gloss: "similar"
      concept: similar
      source: {kind: coined}
    - form: "shonaib"
      class: adj
      field: "Common words"
      gloss: "opposite"
      concept: opposite
      source: {kind: coined}
    - form: "ouglad"
      class: part
      field: "Common words"
      gloss: "can; able to do something"
      concept: can
      source: {kind: coined}
    - form: "maik"
      class: part
      field: "Common words"
      gloss: "cannot; unable to do something"
      concept: cannot
      source: {kind: coined}
    - form: "anel"
      class: adj
      field: "Common words"
      gloss: "possible"
      concept: possible
      source: {kind: coined}
    - form: "nolog"
      class: adj
      field: "Common words"
      gloss: "impossible"
      concept: impossible
      source: {kind: coined}
    - form: "kreder"
      class: part
      field: "Common words"
      gloss: "may; have permission to act"
      concept: may-permission
      source: {kind: coined}
    - form: "odoud"
      class: part
      field: "Common words"
      gloss: "might; it is possible that"
      concept: might-possibility
      source: {kind: coined}
    - form: "shadhokh"
      class: part
      field: "Common words"
      gloss: "must; have to"
      concept: must
      source: {kind: coined}
    - form: "krirsesk"
      class: part
      field: "Common words"
      gloss: "must not"
      concept: must-not
      source: {kind: coined}
    - form: "orkuk"
      class: part
      field: "Common words"
      gloss: "should; ought to"
      concept: ought
      source: {kind: coined}
    - form: "krig"
      class: adj
      field: "Common words"
      gloss: "required"
      concept: required
      source: {kind: coined}
    - form: "nekab"
      class: adj
      field: "Common words"
      gloss: "optional"
      concept: optional
      source: {kind: coined}
    - form: "skegdal"
      class: adj
      field: "Common words"
      gloss: "allowed"
      concept: allowed
      source: {kind: coined}
    - form: "grenosh"
      class: adj
      field: "Common words"
      gloss: "forbidden"
      concept: forbidden
      source: {kind: coined}
    - form: "roulake"
      class: v
      field: "Common words"
      gloss: "to permit"
      concept: permit
      source: {kind: coined}
    - form: "ineg"
      class: v
      field: "Common words"
      gloss: "to prohibit"
      concept: prohibit
      source: {kind: coined}
    - form: "lanos"
      class: adj
      field: "Common words"
      gloss: "free to act; not held back"
      concept: free
      source: {kind: coined}
    - form: "benor"
      class: adj
      field: "Common words"
      gloss: "held back; not free to act"
      concept: constrained
      source: {kind: coined}
    - form: "ohor"
      class: adj
      field: "Common words"
      gloss: "willing"
      concept: willing
      source: {kind: coined}
    - form: "droloutel"
      class: adj
      field: "Common words"
      gloss: "unwilling"
      concept: unwilling
      source: {kind: coined}
    - form: "iset"
      class: adj
      field: "Common words"
      gloss: "intended"
      concept: intended
      source: {kind: coined}
    - form: "raghas"
      class: adj
      field: "Common words"
      gloss: "accidental"
      concept: accidental
      source: {kind: coined}
    - form: "irned"
      class: call
      field: "Speech and the kept word"
      gloss: "hello"
      concept: hello
      source: {kind: coined}
    - form: "skangor"
      class: call
      field: "Speech and the kept word"
      gloss: "goodbye"
      concept: goodbye
      source: {kind: coined}
    - form: "misaig"
      class: call
      field: "Speech and the kept word"
      gloss: "welcome"
      concept: expression-welcome
      source: {kind: coined}
    - form: "antokol"
      class: call
      field: "Speech and the kept word"
      gloss: "please (a polite request)"
      concept: expression-please
      source: {kind: coined}
    - form: "dakes"
      class: call
      field: "Speech and the kept word"
      gloss: "thank you"
      concept: expression-thank-you
      source: {kind: coined}
    - form: "rarn"
      class: call
      field: "Speech and the kept word"
      gloss: "you are welcome (the reply to thanks)"
      concept: expression-youre-welcome
      source: {kind: coined}
    - form: "shek"
      class: call
      field: "Speech and the kept word"
      gloss: "excuse me"
      concept: expression-excuse-me
      source: {kind: coined}
    - form: "gorberak"
      class: call
      field: "Speech and the kept word"
      gloss: "sorry"
      concept: expression-sorry
      source: {kind: coined}
    - form: "kidhor"
      class: call
      field: "Speech and the kept word"
      gloss: "forgive me"
      concept: expression-forgive-me
      source: {kind: coined}
    - form: "sataisk"
      class: call
      field: "Speech and the kept word"
      gloss: "of course"
      concept: of-course
      source: {kind: coined}
    - form: "detam"
      class: call
      field: "Speech and the kept word"
      gloss: "listen! (a command to listen)"
      concept: expression-listen
      source: {kind: coined}
    - form: "bronab"
      class: call
      field: "Speech and the kept word"
      gloss: "look! (a command to look)"
      concept: expression-look
      source: {kind: coined}
    - form: "skelasem"
      class: call
      field: "Speech and the kept word"
      gloss: "wait! (a command to wait)"
      concept: expression-wait
      source: {kind: coined}
    - form: "kalash"
      class: call
      field: "Speech and the kept word"
      gloss: "come here! (a call to come near)"
      concept: expression-come-here
      source: {kind: coined}
    - form: "grakut"
      class: call
      field: "Speech and the kept word"
      gloss: "go away! (a command to leave)"
      concept: expression-go-away
      source: {kind: coined}
    - form: "digis"
      class: call
      field: "Speech and the kept word"
      gloss: "help! (a cry for help)"
      concept: expression-help
      source: {kind: coined}
    - form: "harkesk"
      class: call
      field: "Speech and the kept word"
      gloss: "stop! (a command to halt)"
      concept: expression-stop
      source: {kind: coined}
    - form: "neskok"
      class: call
      field: "Speech and the kept word"
      gloss: "what? (asks what was said, or shows surprise)"
      concept: expression-what
      source: {kind: coined}
    - form: "kabern"
      class: call
      field: "Speech and the kept word"
      gloss: "pardon? (a polite request to say it again)"
      concept: expression-pardon
      source: {kind: coined}
    - form: "kabir"
      class: call
      field: "Speech and the kept word"
      gloss: "again! (asks for it to be done again)"
      concept: expression-again
      source: {kind: coined}
    - form: "slonom"
      class: call
      field: "Speech and the kept word"
      gloss: "I understand"
      concept: expression-i-understand
      source: {kind: coined}
    - form: "gosir"
      class: call
      field: "Speech and the kept word"
      gloss: "I do not understand"
      concept: expression-i-do-not-understand
      source: {kind: coined}
    - form: "slutol"
      class: call
      field: "Speech and the kept word"
      gloss: "what do you mean? (asks what the speaker intends)"
      concept: expression-what-do-you-mean
      source: {kind: coined}
    - form: "shaim"
      class: call
      field: "Speech and the kept word"
      gloss: "how do you say it? (asks the word for a thing)"
      concept: expression-how-do-you-say
      source: {kind: coined}
    - form: "keral"
      class: call
      field: "Speech and the kept word"
      gloss: "what is this called? (asks the name of a thing)"
      concept: expression-what-is-this-called
      source: {kind: coined}
    - form: "olbas"
      class: call
      field: "Speech and the kept word"
      gloss: "really? (surprise, or a request for confirmation)"
      concept: expression-really
      source: {kind: coined}
    - form: "skomik"
      class: call
      field: "Speech and the kept word"
      gloss: "not at all (a polite reply)"
      concept: expression-not-at-all
      source: {kind: coined}
    - form: "kigot"
      class: n
      field: "Kin and clan"
      gloss: "person"
      concept: person
      source: {kind: coined}
    - form: "doker"
      class: n
      field: "Kin and clan"
      gloss: "people"
      concept: people
      source: {kind: coined}
    - form: "komarel"
      class: n
      field: "Kin and clan"
      gloss: "human"
      concept: human
      source: {kind: coined}
    - form: "norot"
      class: n
      field: "Kin and clan"
      gloss: "man"
      concept: man
      source: {kind: coined}
    - form: "skaidon"
      class: n
      field: "Kin and clan"
      gloss: "woman"
      concept: woman
      source: {kind: coined}
    - form: "broned"
      class: n
      field: "Kin and clan"
      gloss: "girl"
      concept: girl
      source: {kind: coined}
    - form: "nogaikh"
      class: n
      field: "Kin and clan"
      gloss: "adult"
      concept: adult
      source: {kind: coined}
    - form: "loboush"
      class: n
      field: "Kin and clan"
      gloss: "elder"
      concept: elder
      source: {kind: coined}
    - form: "tonokol"
      class: n
      field: "Kin and clan"
      gloss: "an individual; one person alone"
      concept: individual
      source: {kind: coined}
    - form: "noghok"
      class: n
      field: "Kin and clan"
      gloss: "a group"
      concept: group
      source: {kind: coined}
    - form: "shoul"
      class: n
      field: "Kin and clan"
      gloss: "a crowd"
      concept: crowd
      source: {kind: coined}
    - form: "motog"
      class: n
      field: "Kin and clan"
      gloss: "community"
      concept: community
      source: {kind: coined}
    - form: "kibagad"
      class: n
      field: "Kin and clan"
      gloss: "ruler"
      concept: ruler
      source: {kind: coined}
    - form: "nardol"
      class: n
      field: "Kin and clan"
      gloss: "a worker; one who does work"
      concept: worker
      source: {kind: coined}
    - form: "uge"
      class: n
      field: "Kin and clan"
      gloss: "artisan"
      concept: artisan
      source: {kind: coined}
    - form: "nakog"
      class: n
      field: "Kin and clan"
      gloss: "merchant"
      concept: merchant
      source: {kind: coined}
    - form: "nebnadhas"
      class: n
      field: "Kin and clan"
      gloss: "a name"
      concept: name-noun
      source: {kind: coined}
    - form: "nektarn"
      class: n
      field: "Kin and clan"
      gloss: "a title; a name of office or rank"
      concept: title
      source: {kind: coined}
    - form: "gugdos"
      class: n
      field: "Kin and clan"
      gloss: "rank; a place in a ladder of standing"
      concept: rank
      source: {kind: coined}
    - form: "gaisak"
      class: n
      field: "Kin and clan"
      gloss: "a custom; what a people usually does"
      concept: custom
      source: {kind: coined}
    - form: "loros"
      class: n
      field: "Kin and clan"
      gloss: "tradition"
      concept: tradition
      source: {kind: coined}
    - form: "bagudhod"
      class: n
      field: "Kin and clan"
      gloss: "a law"
      concept: law
      source: {kind: coined}
    - form: "bamodekil"
      class: n
      field: "Kin and clan"
      gloss: "a rule"
      concept: rule
      source: {kind: coined}
    - form: "shonin"
      class: n
      field: "Kin and clan"
      gloss: "order; things set in their place"
      concept: order-noun
      source: {kind: coined}
    - form: "odaig"
      class: n
      field: "Kin and clan"
      gloss: "a command; an order given"
      concept: command-noun
      source: {kind: coined}
    - form: "nabait"
      class: n
      field: "Kin and clan"
      gloss: "obedience"
      concept: obedience
      source: {kind: coined}
    - form: "kresosekosh"
      class: n
      field: "Kin and clan"
      gloss: "justice"
      concept: justice
      source: {kind: coined}
    - form: "dreghor"
      class: n
      field: "Kin and clan"
      gloss: "injustice"
      concept: injustice
      source: {kind: coined}
    - form: "broresk"
      class: adj
      field: "Kin and clan"
      gloss: "right; morally acceptable"
      concept: right-ethical
      source: {kind: coined}
    - form: "dodhorso"
      class: adj
      field: "Kin and clan"
      gloss: "wrong; morally unacceptable"
      concept: wrong-ethical
      source: {kind: coined}
    - form: "lelgid"
      class: n
      field: "Kin and clan"
      gloss: "peace"
      concept: peace
      source: {kind: coined}
    - form: "grakok"
      class: n
      field: "Kin and clan"
      gloss: "freedom"
      concept: freedom
      source: {kind: coined}
    - form: "grurel"
      class: n
      field: "Raid, war and the dead"
      gloss: "captivity"
      concept: captivity
      source: {kind: coined}
    - form: "gabolok"
      class: n
      field: "Kin and clan"
      gloss: "an exchange; a trade"
      concept: exchange-noun
      source: {kind: coined}
    - form: "rusadako"
      class: n
      field: "Kin and clan"
      gloss: "a debt"
      concept: debt
      source: {kind: coined}
    - form: "lekh"
      class: n
      field: "Kin and clan"
      gloss: "wealth"
      concept: wealth
      source: {kind: coined}
    - form: "gelos"
      class: n
      field: "Kin and clan"
      gloss: "poverty"
      concept: poverty
      source: {kind: coined}
    - form: "slodod"
      class: n
      field: "Kin and clan"
      gloss: "property"
      concept: property
      source: {kind: coined}
    - form: "slonik"
      class: n
      field: "Kin and clan"
      gloss: "ownership"
      concept: ownership
      source: {kind: coined}
    - form: "slakakobor"
      class: n
      field: "Kin and clan"
      gloss: "honor"
      concept: honor
      source: {kind: coined}
    - form: "lokousk"
      class: n
      field: "Kin and clan"
      gloss: "a secret"
      concept: secret
      source: {kind: coined}
    - form: "gegal"
      class: n
      field: "Kin and clan"
      gloss: "knowledge"
      concept: knowledge
      source: {kind: coined}
    - form: "radebem"
      class: n
      field: "Common words"
      gloss: "a thing"
      concept: thing
      source: {kind: coined}
    - form: "sheter"
      class: n
      field: "Common words"
      gloss: "a being; one that lives"
      concept: being
      source: {kind: coined}
    - form: "brernad"
      class: n
      field: "Common words"
      gloss: "life"
      concept: life
      source: {kind: coined}
    - form: "beshashat"
      class: n
      field: "Common words"
      gloss: "an origin; where something starts"
      concept: origin
      source: {kind: coined}
    - form: "krodekh"
      class: n
      field: "Common words"
      gloss: "beginning"
      concept: beginning
      source: {kind: coined}
    - form: "kahor"
      class: n
      field: "Common words"
      gloss: "an end; the last point of something"
      concept: end-noun
      source: {kind: coined}
    - form: "slailok"
      class: n
      field: "Common words"
      gloss: "completion"
      concept: completion
      source: {kind: coined}
    - form: "doughun"
      class: n
      field: "Common words"
      gloss: "a change"
      concept: change-noun
      source: {kind: coined}
    - form: "arados"
      class: n
      field: "Common words"
      gloss: "transformation"
      concept: transformation
      source: {kind: coined}
    - form: "merokh"
      class: n
      field: "Common words"
      gloss: "a part; a piece of a whole"
      concept: part
      source: {kind: coined}
    - form: "mobaib"
      class: n
      field: "Common words"
      gloss: "a cause; what makes something happen"
      concept: cause
      source: {kind: coined}
    - form: "kairor"
      class: n
      field: "Common words"
      gloss: "an effect; what follows from a cause"
      concept: effect
      source: {kind: coined}
    - form: "granes"
      class: n
      field: "Common words"
      gloss: "a reason; why something is so"
      concept: reason
      source: {kind: coined}
    - form: "ramek"
      class: n
      field: "Common words"
      gloss: "a purpose; what a thing is for"
      concept: purpose
      source: {kind: coined}
    - form: "nobos"
      class: n
      field: "Common words"
      gloss: "a kind; a sort of thing"
      concept: kind
      source: {kind: coined}
    - form: "kaltokh"
      class: adj
      field: "Common words"
      gloss: "real"
      concept: real
      source: {kind: coined}
    - form: "meshon"
      class: adj
      field: "Common words"
      gloss: "unreal"
      concept: unreal
      source: {kind: coined}
    - form: "urdas"
      class: adj
      field: "Common words"
      gloss: "natural"
      concept: natural
      source: {kind: coined}
    - form: "ronter"
      class: adj
      field: "Common words"
      gloss: "unnatural"
      concept: unnatural
      source: {kind: coined}
  sounds:
    edges:
      - {edge: openCluster, sounds: [br, dr, gr, kr, sk, sl]}
      - {edge: closeConsonant, sounds: [k, g, d, n, l, r, s, m, b, t, sh, kh]}
      - {edge: closeCluster, sounds: [sk, rn]}
    clusters: {max: 2}
  scope:
    cultures: [kelgarclt, bradharclt, lonagarclt, durraskclt, seilvriclt]
    addresses:
      - skill-peshtarilng
      - lore-peshtarclans
      - lore-kelgarclt
      - lore-bradharclt
      - lore-lonagarclt
      - lore-durraskclt
      - lore-seilvriclt
  tongues:
    - {tag: peshtari, meaning: a Peshtari name, language: skill-peshtarilng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: lodor, tongue: peshtari, gloss: "the speaking: the tongue's own name for itself"}
    - {name: Peshtari Language, tongue: translation}
    - {name: Peshtari, tongue: translation}
    - {name: peshtar, tongue: peshtari, gloss: "the people of the clans"}
    - {name: kelgar, tongue: peshtari}
    - {name: bradhar, tongue: peshtari}
    - {name: lonagar, tongue: peshtari}
    - {name: durrask, tongue: peshtari}
    - {name: seilvri, tongue: peshtari}
    - {name: teilvari, tongue: peshtari, kind: place, gloss: "the deep wood the Seilvri keep"}
    - {name: The Peshtar Clans, tongue: translation}
    - {name: The Three Tribes, tongue: translation}
    - {name: bronnakh, tongue: peshtari, kind: given}
    - {name: taskain, tongue: peshtari, kind: given}
    - {name: sennog, tongue: peshtari, kind: given}
    - {name: kadrum, tongue: peshtari, kind: given}
    - {name: neilwa, tongue: peshtari, kind: given}
    - {name: arvanir, tongue: peshtari, kind: given}
    - {name: keldet, tongue: peshtari}
    - {name: kelain, tongue: peshtari}
    - {name: galla, tongue: peshtari}
    - {name: morget, tongue: peshtari}
    - {name: hudka, tongue: peshtari}
    - {name: sumra, tongue: peshtari, kind: given}
    - {name: sailva, tongue: peshtari}
    - {name: verla, tongue: peshtari}
    - {name: lorgen, tongue: peshtari}
    - {name: korbakh, tongue: peshtari}
    - {name: dorrog, tongue: peshtari}
    - {name: hossud, tongue: peshtari}
    - {name: dumrosk, tongue: peshtari}
    - {name: selvan, tongue: peshtari}
    - {name: sedloban, tongue: peshtari, kind: place, built: [sedal, loban], gloss: the river glen}
    - name: garloban
      tongue: peshtari
      kind: place
      built: [garbod, loban]
      gloss: the cattle glen
    - {name: skelros, tongue: peshtari, kind: place, built: [skelan, roskal], gloss: the snow moor}
    - name: lourgel
      tongue: peshtari
      kind: place
      built: [loura, gelad]
      gloss: the mare pasture
    - {name: gronkel, tongue: peshtari, kind: place, built: [gronel, keldor], gloss: the herd wood}
    - {name: senlob, tongue: peshtari, kind: place, built: [senak, loban], gloss: the old glen}
    - name: rodgel
      tongue: peshtari
      kind: place
      built: [rodak, gelad]
      gloss: the blood pasture
    - name: laidhoban
      tongue: peshtari
      kind: place
      built: [laidhor, loban]
      gloss: the fog glen
    - {name: olban, tongue: peshtari, kind: place, built: [olag, loban], gloss: the sun glen}
    - {name: sorlek, tongue: peshtari, kind: place, built: [sorok, oslek], gloss: the salt fish}
    - {name: rosgel, tongue: peshtari, built: [roskal, gelad], gloss: the moor pasture}
    - {name: grakrad, tongue: peshtari, built: [grak, humrad], gloss: the stone stead}
    - {name: garrad, tongue: peshtari, built: [garbod, humrad], gloss: the cattle stead}
    - {name: skarrad, tongue: peshtari, built: [skarod, humrad], gloss: the horse stead}
    - {name: barrad, tongue: peshtari, built: [barod, humrad], gloss: the pig stead}
    - {name: dumrad, tongue: peshtari, built: [dummak, humrad], gloss: the count stead}
    - {name: lugrad, tongue: peshtari, built: [lugen, humrad], gloss: the small stead}
    - {name: slagrad, tongue: peshtari, built: [slagor, humrad], gloss: the spear stead}
    - {name: nokrad, tongue: peshtari, built: [nokel, humrad], gloss: the night stead}
    - {name: krosrad, tongue: peshtari, kind: place, built: [krosk, humrad], gloss: the raid stead}
    - {name: ardelrad, tongue: peshtari, built: [ardel, humrad], gloss: the deer stead}
    - {name: vailenri, tongue: peshtari, built: [vailen], gloss: the still wood}
    - {name: ardelri, tongue: peshtari, built: [ardel], gloss: the deer wood}
    - {name: sedalri, tongue: peshtari, built: [sedal], gloss: the stream wood}
    - {name: lobanri, tongue: peshtari, built: [loban], gloss: the glen wood}
    - {name: olbenri, tongue: peshtari, built: [olben], gloss: the gift place}
    - {name: nainri, tongue: peshtari, built: [nain], gloss: the mother's place}
    - {name: slounri, tongue: peshtari, built: [sloun], gloss: the wind place}
    - {name: barodri, tongue: peshtari, built: [barod], gloss: the pig wood}
    - {name: velwari, tongue: peshtari, gloss: the honey wood}
    - {name: ailwari, tongue: peshtari, gloss: the oak wood}
    - {name: neswari, tongue: peshtari, gloss: the nut wood}
    - {name: brounri, tongue: peshtari, built: [broun], gloss: the rain wood}
    - {name: tolasri, tongue: peshtari, built: [tolas], gloss: the households' wood}
    - {name: soranri, tongue: peshtari, built: [soran], gloss: the good wood}
    - {name: selanri, tongue: peshtari, built: [skelan], gloss: the snow wood}
    - {name: laidri, tongue: peshtari, built: [laidhor], gloss: the fog wood}
    - {name: dolwari, tongue: peshtari, built: [dolgar], gloss: the wood of the dead}
    - {name: lornari, tongue: peshtari, built: [lorn], gloss: the ring wood}
    - {name: bodelri, tongue: peshtari, built: [bodel], gloss: the children's wood}
    - {name: oldari, tongue: peshtari, built: [oldag], gloss: the great wood}
    - {name: olari, tongue: peshtari, built: [olag], gloss: the sun wood}
    - {name: lodelri, tongue: peshtari, built: [lodel], gloss: the place of words}
    - {name: alonri, tongue: peshtari, built: [aglon], gloss: the fire place}
    - {name: barlari, tongue: peshtari, built: [bargal], gloss: the bargain wood}
    - {name: oladri, tongue: peshtari, built: [kolad], gloss: the held wood}
    - {name: nolwari, tongue: peshtari, built: [nokel], gloss: the night wood}
    - {name: senwari, tongue: peshtari, built: [senak], gloss: the old ones' wood}
    - {name: raivri, tongue: peshtari, gloss: the ridge wood}
    - {name: lavri, tongue: peshtari, gloss: the ash wood}
    - {name: rinwari, tongue: peshtari, gloss: the root wood}
    - {name: silwari, tongue: peshtari, gloss: the fur wood}
    - {name: aiwenri, tongue: peshtari, gloss: the spring wood}
    - {name: vaswari, tongue: peshtari, gloss: the pass wood}
    - {name: venlari, tongue: peshtari, gloss: the moved wood}
    - {name: lirwari, tongue: peshtari, gloss: the stream-head wood}
    - {name: sowenri, tongue: peshtari, gloss: the shelter wood}
    - {name: ralwari, tongue: peshtari, gloss: the path wood}
    - {name: avelri, tongue: peshtari, gloss: the hive wood}
    - {name: lunwari, tongue: peshtari, gloss: the deer-path wood}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Pelwar}}

# terran_analog: "Irish, as the Peshtar clans' speech was first described: its short words, its leading a and o, its closings on a single consonant and its soft dh and gh inside a word. The Varkhad half adds hard closings on k, g and kh and the onsets br, dr, gr, kr, sk and sl. Irish writes no k and no v, so none of its words is taken."
---

The Peshtari Language is the tongue of Eilwìth's five tribal peoples: the [[lore-kelgarclt|Kelgar]], the [[lore-bradharclt|Bradhar]] and the [[lore-lonagarclt|Lonagar]] of the Peshtar country, the [[lore-durraskclt|Durrask]] of [[place-thornwold|the Thornwold]], and the [[lore-seilvriclt|Seilvri]] of [[place-teilvari|Teilvari]]. Its speakers call it _lodor_, the speaking. Fluency measures the range of what a speaker can say in it, from a lowland trader's few words of cattle, salt and price to the speech of a shaman reciting a clan's law. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

All five peoples speak Peshtari, each in a way of its own. The three tribes of [[lore-peshtarclans|the Peshtar]] speak three ways of it that each follows easily: the Kelgar quick and clipped, the Bradhar softest of the three, the Lonagar slow and rounded. The Durrask and the Seilvri went south from the Peshtar clans long ago, and their two ways of speaking have drifted furthest. A Durrask and a Seilvri speaking their own ways can barely follow each other, and each is hard going for a clansman of the north, but it is one tongue: the same words for herd, stone, fog and death stand in all five, and a speaker who slows down is understood.

Nobody writes it. The clans keep their law, their bargains and their dead in memory, and the shamans, the Gray Heads and the name-keepers hold the most. Lowlanders who write a Peshtari name set it down in the island's roman letters as they hear it.

## Where It Comes From

Peshtari is the speech of the [[lore-pelwarpepl|Pelwar]] refugees who reached Eilwìth after [[lore-pelwarmigr|the Pelwar Migration]], mixed with the speech of the [Varkhad]{.name data-type="lore/folk"} who followed them across the water and came among them. On the mainland the same two stocks merged into the Nordmen and the Varokh ([[lore-varkhadcnq|the Varkhad Conquest]]); on the island they merged again, among the clans that took no crown and no lowland holding, and their speech became this tongue. It is kin to [[skill-nordmalng|Nordmal]] and [[skill-varokhlng|Varokhi]] by that double root and is understood by neither.

Each half left its mark. From the Pelwar, herders and cultivators, come the open vowels _a_ and _o_, the glides _ai_ and _ou_, the liquids _l_, _r_ and _n_, the soft _dh_ and _gh_ inside a word, and most of the words of herd, pasture, kin and weather: _gelad_, a pasture, _nain_, mother, _laidhor_, fog. From the Varkhad come the hard closings on _k_, _g_ and _kh_, the consonant pairs that open a word, _br_, _dr_, _gr_, _kr_, _sk_ and _sl_, and the words of taking and fighting: _krosk_, a raid, _drakh_, war, _slagor_, a spear.

The five ways of speaking lean toward one half or the other. The Seilvri keep the Pelwar half almost alone, soft and full of _v_, _l_, _r_, _n_, _w_ and _s_, with no _k_, _g_ or _sh_ in their names. The Durrask keep the Varkhad half hardest, short words closed on _k_, _d_, _m_, _r_ or _sk_, with _u_ leading and the glides left out. The three Peshtar tribes stand between them.

## How Peshtari sounds

Peshtari is a herding people's speech of short words, soft in the middle and hard at the close: _grak_ is a stone, _loban_ a glen, _skarod_ a horse.

**The vowels.** _a_ and _o_ lead, _e_ follows, and _i_ and _u_ are rare, except among the Durrask, where _u_ leads. The glides _ai_ and _ou_ are common, as in _kaileg_, a shaman, and _broun_, rain; the Seilvri also say _ei_. Each has its plain value from the spelling guide.

**The consonants.** _d_, _r_, _n_, _l_, _g_, _k_, _b_, _s_ and _sh_ are the commonest, with _t_, _m_ and _h_, and _p_ only in a few old words, the people's own name _peshtar_ among them. The soft _dh_ and _gh_ stand only inside a word, and _kh_ mostly at its end, as in _drakh_. The Seilvri add _v_ and _w_.

**Clusters.** A word may open on _br_, _dr_, _gr_, _kr_, _sk_ or _sl_ and on no other pair. Inside a word two consonants may meet; three never do.

**Shapes and endings.** Most words have one or two syllables, closed on a single consonant, and few run past three: _roskal_ is the moor, _sedal_ a river, _graklorn_ a stone circle. Folk and tribe names end in _-ar_: _peshtar_, _kelgar_, _dolgar_, the dead.

**What Peshtari leaves out.** It has no _z_, _j_, _q_, _f_ or _y_, no _ch_ or _ts_, no catch and no marks. _th_ stands only in the old names of the gods, and _w_ and _v_ only in the Seilvri way of speaking.

## Stress

A word of two syllables is stressed on the first, and a longer word on the second-to-last, by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: _loban_ is LO-ban, _laidhor_ is LAI-dhor, and _graklorn_ is GRAK-lorn. No word needs an accent.

## How a Sentence Goes

Peshtari is spoken subject first, then the verb, then what it acts on, and a word that describes a thing follows it: _skelad krob garbod_, the war-chief takes cattle; _skarod soran_, a good horse. A plural adds _-en_: _skaroden_, horses. The verb does not change with the person or the time; a speaker says when with a word, _senak_, of old, or _nokel_, at night. A question opens with _ko_, and a refusal with _ga_. The tongue states no other grammar.

## Script and Literacy

Peshtari has no script. A clan cuts its cattle-mark into its beasts and its people's hands, a Lonagar clan notches its tally-poles, and a Durrask War-Leader carries the lines of the years sworn, but each is a mark that one clan reads, and none of them writes a word.

## Naming Traditions {#names}

Every one of the five peoples gives a person one name and no byname. Among strangers a person is known by what they belong to: a Kelgar, a Bradhar or a Lonagar by the clan, a Durrask by the stead, and a Seilvri by the clearing of their household. Each people shapes its names in its own way of speaking, and a speaker can tell a person's people from the name.

- **The Peshtar tribes.** A man's name ends in _-akh_, _-og_ or _-en_, and a woman's in _-a_, _-et_ or _-ain_: _Bronnakh_, _Sennog_, _Taskain_. A name has one or two syllables.
- **The Durrask.** A man's name ends in _-um_, _-ud_ or _-osk_, and a woman's in _-ka_ or _-ra_: _Kadrum_. A name is short and hard, often with a doubled consonant, and never holds _v_, _w_, _th_ or a glide.
- **The Seilvri.** A woman's name ends in _-a_, and a man's in _-ir_ or _-an_: _Neilwa_, _Arvanir_. A name has two or three syllables, favors _v_, _l_, _r_, _n_, _w_ and _s_, and holds no _k_, _g_ or _sh_. A wood or a place ends in _-ri_: _Teilvari_.

A people's own name ends in _-ar_ among the Peshtar and _-ask_ among the Durrask.

### Name Lists

**Women's names:** Taskain, Keldet, Kelain, Galla and Morget of the Peshtar tribes; Hudka and Sumra of the Durrask; Neilwa, Sailva and Verla of the Seilvri

**Men's names:** Bronnakh, Sennog, Lorgen, Korbakh and Dorrog of the Peshtar tribes; Kadrum, Hossud and Dumrosk of the Durrask; Arvanir and Selvan of the Seilvri

Each people names its children only in its own way, so the lists stay apart: a Durrask is never given a Seilvri name, nor a Seilvri a Durrask one.

Peshtari is unwritten, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so its register stands in lowercase; the prose of these pages capitalizes a name as it does any other.

## Peshtari Lexicon {#lexicon}

The speaking is _lodor_, a word _lodel_ and a stone _grak_. A clan is _drog_, a tribe _gorsa_ and a household _tolas_. This page is the word-hoard of the Peshtari: its words, the compounds that build new ones, and the register of every name the setting gives the five peoples, their places and their speech.

Peshtari is unwritten, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so a word or a name stands here in lowercase; the prose of these pages capitalizes a name as it does any other.

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited. A word made of smaller parts names them, joined by `+`, and the form is exactly those parts set together.

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-peshtarilng'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide, [[doc-prnncthlrn|Pronouncing Thalorna]].

### Word edges

A word may open on _br_, _dr_, _gr_, _kr_, _sk_ or _sl_ and on no other pair, and it closes on a vowel or on one of the consonants below.

```sql
SELECT CASE edge WHEN 'openCluster' THEN 'Pairs that may open a word' WHEN 'closeConsonant' THEN 'Consonants that close a word' WHEN 'vowelPair' THEN 'Vowels that run as one' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-peshtarilng' ORDER BY position
```

### Clusters

Two consonants may meet inside a word; three never do.

```sql
SELECT 'Most consonant letters together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-peshtarilng'
```

## Building words {#building-words}

One move makes the built words on this page: **two words set together** make one word for one thing. _grak_, a stone, and _lorn_, a ring, give _graklorn_, a stone circle. Most words are single roots. A plural adds _-en_, and the verb does not change.

## Words {#words}

### Speech and the kept word

The speaking is _lodor_, a word _lodel_, a promise _lodek_ and a bargain struck with a stranger _bargal_. The words of greeting, question, true and false are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Speech and the kept word'
ORDER BY position
```

### Kin and clan

Mother is _nain_, father _abok_ and a child _bodel_. A clan is _drog_ and a tribe _gorsa_. The words of kin and neighbors are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Kin and clan'
ORDER BY position
```

### Land and weather

A glen is _loban_, the moor _roskal_ and a river _sedal_. Fog is _laidhor_, snow _skelan_ and rain _broun_. The words of hills, plants and weather are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Land and weather'
ORDER BY position
```

### Herds and beasts

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Herds and beasts'
ORDER BY position
```

### Raid, war and the dead

A raid is _krosk_ and war _drakh_. Blood is _rodak_ and death _dolakh_. The words of fighting and the dead are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Raid, war and the dead'
ORDER BY position
```

### Common words

To speak is _lodas_, to take _krob_ and to give _benak_. Good is _soran_ and bad _gorbak_. The words that join and qualify are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Common words'
ORDER BY position
```

### Senses and feeling

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Senses and feeling'
ORDER BY position
```

### Body and needs

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Body and needs'
ORDER BY position
```

### House and goods

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'House and goods'
ORDER BY position
```

### Numbers and colors

A number stands as one word, and twenty and a thousand are built from smaller numbers. An ordinal puts its marker before the cardinal.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Numbers and colors'
ORDER BY position
```

### Place and time

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Place and time'
ORDER BY position
```

### Acts

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-peshtarilng' AND field = 'Acts'
ORDER BY position
```

## Scope {#scope}

The register below holds the names of the five peoples' notes. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'cultures' THEN 'culture' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-peshtarilng'
GROUP BY kind ORDER BY CASE kind WHEN 'cultures' THEN 0 WHEN 'addresses' THEN 1 END
```

## Attested names {#attested-names}

Every Peshtari name the setting gives, with the note where it is met. A name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'peshtari' THEN ', [[' || tongue_language || '|Peshtari]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-peshtarilng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-peshtarilng' ORDER BY position
```
