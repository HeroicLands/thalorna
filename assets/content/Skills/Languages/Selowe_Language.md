---
shortcode: selowelng
name: {full: Selowe Language, selw: {full: selowe}}
type: skill
subType: language
description: "The unwritten tongue of the Selowe, the sea-road people of the low islands beyond the Surta-samedra: open, light words full of l, a greeting that says a star brought you, and sea-roads kept in memory by the schools of navigators."
tags: []
data:
  roman: "aefiklmnoprstuwy0123456789-"
  core: true
  abbreviation: Sel.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  fields:
    - name: "Sea and sky"
      holds: "The sea, its swells and currents, the reefs and lagoons, the islands, the stars and the birds."
    - name: "Canoe and road"
      holds: "The canoe and its sail, the canoe-house, the sea-roads, the navigators and their schools."
    - name: "Kin and island"
      holds: "The lines that hold land, reef and canoes, and the standing of a person on an island."
    - {name: "Everyday speech", holds: "The greeting and the farewell."}
    - name: "Land and weather"
      holds: "The land, the water, the weather, the plants and the animals, and the four quarters."
    - name: "Kin and people"
      holds: "Kin, the people of an island and a person's standing: custom, law, trade and peace."
    - {name: "Body and feeling", holds: "The body, the senses, health, needs and the passions."}
    - name: "House and goods"
      holds: "The house, its furniture and tools, cloth, fire and what is worn."
    - name: "Ordinary words"
      holds: "The ordinary words: numbers, colours, actions, places, times, pronouns, questions, qualities and the rest."
  affixes:
    - form: "-ou"
      gloss: "one who keeps it"
      attaches: "replaces a closing vowel"
      replaces: vowel
      attachesTo: [n]
      examples: ["selo > selou, a navigator", "lemo > lemou, a name: keeps the swell"]
    - form: "-mon"
      gloss: "the house of it"
      attaches: "added"
      attachesTo: [n]
      examples: ["kelu > kelumon, a canoe-house", "yelu > yelumon, a school of navigators"]
    - form: "-we"
      gloss: "the people of it: a people, or the navigators of one school"
      attaches: "added"
      attachesTo: [n]
      examples: ["selo > selowe, the Selowe", "lemo > lemowe, the school of the swell"]
    - form: "-eli"
      gloss: "sees it; in a name"
      attaches: "replaces a closing vowel"
      replaces: vowel
      attachesTo: [n]
      examples: ["yelu > yeleli, a name: sees the stars"]
    - form: "-sa"
      gloss: "brings it; in a name or a greeting"
      attaches: "added"
      attachesTo: [n]
      examples:
        - "yelu > yelusa, the greeting: a star brought you"
        - "neki > nekisa, a canoe's name: the bird brings"
    - form: "-fe"
      gloss: "sails it; in a name or a farewell"
      attaches: "added"
      attachesTo: [n]
      examples:
        - "selo > selofe, the farewell: sail the road"
        - "tirau > tiraufe, a name: sails the current"
  words:
    - form: "selo"
      class: n
      field: "Sea and sky"
      gloss: "a sea-road: a known passage from one island to another, with its stars, swells and sea marks"
      source: {kind: coined}
    - form: "yelu"
      class: n
      field: "Sea and sky"
      gloss: "a star; a guide star that rises or sets on a point of the star ring"
      concept: star
      source: {kind: coined}
    - form: "lemo"
      class: n
      field: "Sea and sky"
      gloss: "a swell: the long wave raised by a far wind, which a navigator reads through the hull"
      source: {kind: coined}
    - {form: "tirau", class: n, field: "Sea and sky", gloss: "a current", source: {kind: coined}}
    - {form: "toli", class: n, field: "Sea and sky", gloss: "a reef", source: {kind: coined}}
    - {form: "esemo", class: n, field: "Sea and sky", gloss: "a lagoon", source: {kind: coined}}
    - {form: "arel", class: n, field: "Sea and sky", gloss: "an island", source: {kind: coined}}
    - {form: "neki", class: n, field: "Sea and sky", gloss: "a seabird", source: {kind: coined}}
    - form: "owa"
      class: adj
      field: "Kin and island"
      gloss: "high; standing above the sea"
      concept: high
      source: {kind: coined}
    - form: "kelu"
      class: n
      field: "Canoe and road"
      gloss: "a canoe: the outrigger hull that a line owns and names"
      source: {kind: coined}
    - form: "laufe"
      class: n
      field: "Canoe and road"
      gloss: "a sail of plaited leaf"
      source: {kind: coined}
    - form: "selou"
      class: n
      field: "Canoe and road"
      gloss: "a navigator: one who keeps sea-roads, opened by a school"
      built: ["selo", "-ou"]
      source: {kind: coined}
    - form: "kelumon"
      class: n
      field: "Canoe and road"
      gloss: "a canoe-house: the long house where a line keeps its canoes, builds them and feeds their crews"
      built: ["kelu", "-mon"]
      source: {kind: coined}
    - form: "yelumon"
      class: n
      field: "Canoe and road"
      gloss: "a school of navigators, and the house where it teaches"
      built: ["yelu", "-mon"]
      source: {kind: coined}
    - form: "foru"
      class: n
      field: "Canoe and road"
      gloss: "a navigator's ban: a thing a navigator may not do while keeping a road"
      source: {kind: coined}
    - form: "uteli"
      class: n
      field: "Kin and island"
      gloss: "a line: the kin descended through mothers, which holds land, reef and canoes"
      concept: lineage
      source: {kind: coined}
    - form: "yelusa"
      class: call
      field: "Everyday speech"
      gloss: "the greeting to one who has come over the sea: a star brought you"
      concept: [hello, expression-welcome]
      built: ["yelu", "-sa"]
      source: {kind: coined}
    - form: "selofe"
      class: call
      field: "Everyday speech"
      gloss: "the farewell to one going to sea: sail the road"
      concept: goodbye
      built: ["selo", "-fe"]
      source: {kind: coined}
    - form: "eli"
      class: v
      field: "Body and feeling"
      gloss: "to see"
      concept: see-verb
      source: {kind: coined}
    - form: "apinal"
      class: n
      field: "Body and feeling"
      gloss: "a sight; what is seen"
      concept: see-noun
      source: {kind: coined}
    - form: "enamo"
      class: v
      field: "Body and feeling"
      gloss: "to hear"
      concept: hear-verb
      source: {kind: coined}
    - form: "enakol"
      class: n
      field: "Body and feeling"
      gloss: "a sound"
      concept: hear-noun
      source: {kind: coined}
    - form: "lenol"
      class: v
      field: "Body and feeling"
      gloss: "to smell"
      concept: smell-verb
      source: {kind: coined}
    - form: "ipokal"
      class: n
      field: "Body and feeling"
      gloss: "a smell; a scent"
      concept: smell-noun
      source: {kind: coined}
    - form: "ofa"
      class: v
      field: "Body and feeling"
      gloss: "to taste"
      concept: taste-verb
      source: {kind: coined}
    - form: "ofelan"
      class: n
      field: "Body and feeling"
      gloss: "a taste; a flavor"
      concept: taste-noun
      source: {kind: coined}
    - form: "tamoka"
      class: v
      field: "Body and feeling"
      gloss: "to touch; to feel with the hand"
      concept: touch-verb
      source: {kind: coined}
    - form: "tamelo"
      class: n
      field: "Body and feeling"
      gloss: "a touch"
      concept: touch-noun
      source: {kind: coined}
    - form: "alepo"
      class: v
      field: "Body and feeling"
      gloss: "to look"
      concept: look
      source: {kind: coined}
    - form: "alakel"
      class: v
      field: "Body and feeling"
      gloss: "to watch; to observe attentively"
      concept: watch
      source: {kind: coined}
    - form: "sapelu"
      class: n
      field: "Body and feeling"
      gloss: "appearance"
      concept: appearance
      source: {kind: coined}
    - form: "lapesi"
      class: adj
      field: "Body and feeling"
      gloss: "visible"
      concept: visible
      source: {kind: coined}
    - form: "olemu"
      class: adj
      field: "Body and feeling"
      gloss: "invisible"
      concept: invisible
      source: {kind: coined}
    - form: "enata"
      class: v
      field: "Body and feeling"
      gloss: "to listen"
      concept: listen
      source: {kind: coined}
    - form: "kalaki"
      class: n
      field: "Body and feeling"
      gloss: "noise"
      concept: noise
      source: {kind: coined}
    - form: "welo"
      class: n
      field: "Body and feeling"
      gloss: "voice"
      concept: voice
      source: {kind: coined}
    - form: "nomen"
      class: n
      field: "Body and feeling"
      gloss: "silence"
      concept: silence
      source: {kind: coined}
    - form: "kalesu"
      class: adj
      field: "Body and feeling"
      gloss: "loud"
      concept: loud
      source: {kind: coined}
    - form: "pelono"
      class: adj
      field: "Body and feeling"
      gloss: "quiet"
      concept: quiet
      source: {kind: coined}
    - form: "ipulo"
      class: adj
      field: "Body and feeling"
      gloss: "fragrant"
      concept: fragrant
      source: {kind: coined}
    - form: "ipakel"
      class: adj
      field: "Body and feeling"
      gloss: "foul-smelling; having an unpleasant smell"
      concept: foul
      source: {kind: coined}
    - form: "sapal"
      class: adj
      field: "Body and feeling"
      gloss: "sweet"
      concept: sweet
      source: {kind: coined}
    - form: "tolin"
      class: adj
      field: "Body and feeling"
      gloss: "sour"
      concept: sour
      source: {kind: coined}
    - form: "kapilo"
      class: adj
      field: "Body and feeling"
      gloss: "bitter"
      concept: bitter
      source: {kind: coined}
    - form: "selapa"
      class: adj
      field: "Body and feeling"
      gloss: "salty"
      concept: salty
      source: {kind: coined}
    - form: "mulo"
      class: v
      field: "Body and feeling"
      gloss: "to feel a sensation"
      concept: feel-verb
      source: {kind: coined}
    - form: "mulaki"
      class: n
      field: "Body and feeling"
      gloss: "sensation"
      concept: sensation
      source: {kind: coined}
    - form: "lisal"
      class: adj
      field: "Body and feeling"
      gloss: "smooth"
      concept: smooth
      source: {kind: coined}
    - form: "kololan"
      class: adj
      field: "Body and feeling"
      gloss: "rough"
      concept: rough
      source: {kind: coined}
    - form: "nolil"
      class: adj
      field: "Body and feeling"
      gloss: "soft"
      concept: soft
      source: {kind: coined}
    - form: "tokoli"
      class: adj
      field: "Body and feeling"
      gloss: "hard to the touch; firm rather than soft"
      concept: hard-texture
      source: {kind: coined}
    - form: "apata"
      class: v
      field: "Body and feeling"
      gloss: "to notice"
      concept: notice
      source: {kind: coined}
    - form: "emola"
      class: v
      field: "Body and feeling"
      gloss: "to perceive"
      concept: perceive
      source: {kind: coined}
    - form: "alewo"
      class: v
      field: "Body and feeling"
      gloss: "to recognize"
      concept: recognize
      source: {kind: coined}
    - form: "isemo"
      class: v
      field: "Body and feeling"
      gloss: "to seem"
      concept: seem
      source: {kind: coined}
    - form: "kolaman"
      class: n
      field: "Body and feeling"
      gloss: "wrath; intense anger"
      concept: wrath
      source: {kind: coined}
    - form: "nipeka"
      class: n
      field: "Body and feeling"
      gloss: "envy"
      concept: envy
      source: {kind: coined}
    - form: "elemu"
      class: n
      field: "Body and feeling"
      gloss: "hope"
      concept: hope
      source: {kind: coined}
    - form: "asapel"
      class: n
      field: "Body and feeling"
      gloss: "greed"
      concept: greed
      source: {kind: coined}
    - form: "ukalo"
      class: n
      field: "Body and feeling"
      gloss: "boasting"
      concept: boasting
      source: {kind: coined}
    - form: "ukulan"
      class: n
      field: "Body and feeling"
      gloss: "pride"
      concept: pride
      source: {kind: coined}
    - form: "kimasan"
      class: n
      field: "Body and feeling"
      gloss: "lust"
      concept: lust
      source: {kind: coined}
    - form: "olapen"
      class: n
      field: "Body and feeling"
      gloss: "despair"
      concept: despair
      source: {kind: coined}
    - form: "osolen"
      class: n
      field: "Body and feeling"
      gloss: "disappointment"
      concept: disappointment
      source: {kind: coined}
    - form: "metalu"
      class: n
      field: "Body and feeling"
      gloss: "faith"
      concept: faith
      source: {kind: coined}
    - form: "salawa"
      class: n
      field: "Body and feeling"
      gloss: "joy"
      concept: joy
      source: {kind: coined}
    - form: "salaso"
      class: n
      field: "Body and feeling"
      gloss: "happiness"
      concept: happiness
      source: {kind: coined}
    - form: "malusi"
      class: n
      field: "Body and feeling"
      gloss: "pleasure"
      concept: pleasure
      source: {kind: coined}
    - form: "nemolu"
      class: n
      field: "Body and feeling"
      gloss: "contentment"
      concept: contentment
      source: {kind: coined}
    - form: "aselu"
      class: n
      field: "Body and feeling"
      gloss: "gratitude"
      concept: gratitude
      source: {kind: coined}
    - form: "emalo"
      class: n
      field: "Body and feeling"
      gloss: "admiration"
      concept: admiration
      source: {kind: coined}
    - form: "metalen"
      class: n
      field: "Body and feeling"
      gloss: "trust"
      concept: trust
      source: {kind: coined}
    - form: "kolupa"
      class: n
      field: "Body and feeling"
      gloss: "courage"
      concept: courage
      source: {kind: coined}
    - form: "lena"
      class: n
      field: "Body and feeling"
      gloss: "anger"
      concept: anger
      source: {kind: coined}
    - form: "olekal"
      class: n
      field: "Body and feeling"
      gloss: "hatred"
      concept: hatred
      source: {kind: coined}
    - form: "nipeku"
      class: n
      field: "Body and feeling"
      gloss: "jealousy"
      concept: jealousy
      source: {kind: coined}
    - form: "poloki"
      class: n
      field: "Body and feeling"
      gloss: "fear"
      concept: fear
      source: {kind: coined}
    - form: "polokal"
      class: n
      field: "Body and feeling"
      gloss: "terror"
      concept: terror
      source: {kind: coined}
    - form: "weluna"
      class: n
      field: "Body and feeling"
      gloss: "sadness"
      concept: sadness
      source: {kind: coined}
    - form: "welunal"
      class: n
      field: "Body and feeling"
      gloss: "grief"
      concept: grief
      source: {kind: coined}
    - form: "akepin"
      class: n
      field: "Body and feeling"
      gloss: "shame"
      concept: shame
      source: {kind: coined}
    - form: "okelan"
      class: n
      field: "Body and feeling"
      gloss: "guilt"
      concept: guilt
      source: {kind: coined}
    - form: "olewen"
      class: n
      field: "Body and feeling"
      gloss: "regret"
      concept: regret
      source: {kind: coined}
    - form: "nolanu"
      class: n
      field: "Body and feeling"
      gloss: "humility"
      concept: humility
      source: {kind: coined}
    - form: "tolima"
      class: n
      field: "Body and feeling"
      gloss: "confidence"
      concept: confidence
      source: {kind: coined}
    - form: "akepal"
      class: n
      field: "Body and feeling"
      gloss: "embarrassment"
      concept: embarrassment
      source: {kind: coined}
    - form: "lilela"
      class: n
      field: "Body and feeling"
      gloss: "compassion"
      concept: compassion
      source: {kind: coined}
    - form: "elesan"
      class: n
      field: "Body and feeling"
      gloss: "pity"
      concept: pity
      source: {kind: coined}
    - form: "elewan"
      class: n
      field: "Body and feeling"
      gloss: "sympathy"
      concept: sympathy
      source: {kind: coined}
    - form: "kolelin"
      class: n
      field: "Body and feeling"
      gloss: "resentment"
      concept: resentment
      source: {kind: coined}
    - form: "ofekal"
      class: n
      field: "Body and feeling"
      gloss: "contempt"
      concept: contempt
      source: {kind: coined}
    - form: "asolin"
      class: n
      field: "Body and feeling"
      gloss: "forgiveness"
      concept: forgiveness
      source: {kind: coined}
    - form: "kimol"
      class: n
      field: "Body and feeling"
      gloss: "desire"
      concept: desire
      source: {kind: coined}
    - form: "sewilan"
      class: n
      field: "Body and feeling"
      gloss: "longing"
      concept: longing
      source: {kind: coined}
    - form: "lenomen"
      class: n
      field: "Body and feeling"
      gloss: "satisfaction (desire fulfilled)"
      concept: satisfaction
      source: {kind: coined}
    - form: "leso"
      class: n
      field: "Body and feeling"
      gloss: "frustration"
      concept: frustration
      source: {kind: coined}
    - form: "punamil"
      class: n
      field: "Body and feeling"
      gloss: "curiosity"
      concept: curiosity
      source: {kind: coined}
    - form: "mulolan"
      class: n
      field: "Body and feeling"
      gloss: "confusion"
      concept: confusion
      source: {kind: coined}
    - form: "tasel"
      class: n
      field: "Body and feeling"
      gloss: "doubt"
      concept: doubt
      source: {kind: coined}
    - form: "metalan"
      class: n
      field: "Body and feeling"
      gloss: "certainty"
      concept: certainty
      source: {kind: coined}
    - form: "ipalo"
      class: n
      field: "Body and feeling"
      gloss: "surprise"
      concept: surprise
      source: {kind: coined}
    - form: "lokoman"
      class: n
      field: "Body and feeling"
      gloss: "boredom"
      concept: boredom
      source: {kind: coined}
    - form: "ene"
      class: n
      field: "Body and feeling"
      gloss: "anticipation"
      concept: anticipation
      source: {kind: coined}
    - form: "lulilul"
      class: n
      field: "Body and feeling"
      gloss: "belief"
      concept: belief
      source: {kind: coined}
    - form: "lefaman"
      class: n
      field: "Body and feeling"
      gloss: "reverence"
      concept: reverence
      source: {kind: coined}
    - form: "losalel"
      class: n
      field: "Body and feeling"
      gloss: "awe"
      concept: awe
      source: {kind: coined}
    - form: "kimamel"
      class: n
      field: "Body and feeling"
      gloss: "romantic love (eros)"
      concept: love-eros
      source: {kind: coined}
    - form: "lekawen"
      class: n
      field: "Body and feeling"
      gloss: "friendship; affectionate regard between friends (philia)"
      concept: love-philia
      source: {kind: coined}
    - form: "lenamu"
      class: n
      field: "Body and feeling"
      gloss: "the love of family (storge)"
      concept: love-storge
      source: {kind: coined}
    - form: "lowelen"
      class: n
      field: "Body and feeling"
      gloss: "selfless, universal love (agape)"
      concept: love-agape
      source: {kind: coined}
    - form: "melimen"
      class: n
      field: "Body and feeling"
      gloss: "affection"
      concept: affection
      source: {kind: coined}
    - form: "lapema"
      class: n
      field: "Body and feeling"
      gloss: "attraction"
      concept: attraction
      source: {kind: coined}
    - form: "melekon"
      class: n
      field: "Body and feeling"
      gloss: "intimacy"
      concept: intimacy
      source: {kind: coined}
    - form: "lasemo"
      class: n
      field: "Body and feeling"
      gloss: "devotion"
      concept: devotion
      source: {kind: coined}
    - form: "lakelen"
      class: n
      field: "Body and feeling"
      gloss: "loyalty"
      concept: loyalty
      source: {kind: coined}
    - form: "lekawel"
      class: n
      field: "Body and feeling"
      gloss: "companionship; being together with a companion"
      concept: companionship
      source: {kind: coined}
    - form: "kolekan"
      class: n
      field: "Body and feeling"
      gloss: "enmity"
      concept: enmity
      source: {kind: coined}
    - form: "ukala"
      class: n
      field: "Body and feeling"
      gloss: "the head"
      concept: head
      source: {kind: coined}
    - form: "ukalin"
      class: n
      field: "Body and feeling"
      gloss: "the hair"
      concept: hair
      source: {kind: coined}
    - form: "melaka"
      class: n
      field: "Body and feeling"
      gloss: "the face"
      concept: face
      source: {kind: coined}
    - form: "makul"
      class: n
      field: "Body and feeling"
      gloss: "the eye"
      concept: eye
      source: {kind: coined}
    - form: "tela"
      class: n
      field: "Body and feeling"
      gloss: "the ear"
      concept: ear
      source: {kind: coined}
    - form: "isolo"
      class: n
      field: "Body and feeling"
      gloss: "the nose"
      concept: nose
      source: {kind: coined}
    - form: "omel"
      class: n
      field: "Body and feeling"
      gloss: "the mouth"
      concept: mouth
      source: {kind: coined}
    - form: "sasali"
      class: n
      field: "Body and feeling"
      gloss: "the lip"
      concept: lip
      source: {kind: coined}
    - form: "kiso"
      class: n
      field: "Body and feeling"
      gloss: "the tooth"
      concept: tooth
      source: {kind: coined}
    - form: "lenoka"
      class: n
      field: "Body and feeling"
      gloss: "the tongue"
      concept: tongue
      source: {kind: coined}
    - form: "watol"
      class: n
      field: "Body and feeling"
      gloss: "the neck"
      concept: neck
      source: {kind: coined}
    - form: "pawel"
      class: n
      field: "Body and feeling"
      gloss: "the shoulder"
      concept: shoulder
      source: {kind: coined}
    - form: "kopa"
      class: n
      field: "Body and feeling"
      gloss: "the arm"
      concept: arm
      source: {kind: coined}
    - form: "kupelo"
      class: n
      field: "Body and feeling"
      gloss: "the elbow"
      concept: elbow
      source: {kind: coined}
    - form: "tipa"
      class: n
      field: "Body and feeling"
      gloss: "the hand"
      concept: hand
      source: {kind: coined}
    - form: "tipasipan"
      class: n
      field: "Body and feeling"
      gloss: "the finger"
      concept: finger
      built: ["tipa", "sipan"]
      source: {kind: coined}
    - form: "sawuwa"
      class: n
      field: "Body and feeling"
      gloss: "the fingernail"
      concept: nail
      source: {kind: coined}
    - form: "elopa"
      class: n
      field: "Body and feeling"
      gloss: "the chest"
      concept: chest
      source: {kind: coined}
    - form: "nemuka"
      class: n
      field: "Body and feeling"
      gloss: "the breast"
      concept: breast
      source: {kind: coined}
    - form: "malesu"
      class: n
      field: "Body and feeling"
      gloss: "the heart"
      concept: heart
      source: {kind: coined}
    - form: "wolen"
      class: n
      field: "Body and feeling"
      gloss: "the belly"
      concept: belly
      source: {kind: coined}
    - form: "ketul"
      class: n
      field: "Body and feeling"
      gloss: "the back"
      concept: back
      source: {kind: coined}
    - form: "lipen"
      class: n
      field: "Body and feeling"
      gloss: "the hip"
      concept: hip
      source: {kind: coined}
    - form: "pelepa"
      class: n
      field: "Body and feeling"
      gloss: "the leg"
      concept: leg
      source: {kind: coined}
    - form: "kemola"
      class: n
      field: "Body and feeling"
      gloss: "the knee"
      concept: knee
      source: {kind: coined}
    - form: "pelo"
      class: n
      field: "Body and feeling"
      gloss: "the foot"
      concept: foot
      source: {kind: coined}
    - form: "pelosipan"
      class: n
      field: "Body and feeling"
      gloss: "the toe"
      concept: toe
      built: ["pelo", "sipan"]
      source: {kind: coined}
    - form: "kolen"
      class: n
      field: "Body and feeling"
      gloss: "the skin"
      concept: skin
      source: {kind: coined}
    - form: "pewel"
      class: n
      field: "Body and feeling"
      gloss: "the bone"
      concept: bone
      source: {kind: coined}
    - form: "asil"
      class: n
      field: "Body and feeling"
      gloss: "blood"
      concept: blood
      source: {kind: coined}
    - form: "polakel"
      class: n
      field: "Body and feeling"
      gloss: "flesh"
      concept: flesh
      source: {kind: coined}
    - form: "molelan"
      class: n
      field: "Body and feeling"
      gloss: "forehead"
      concept: forehead
      source: {kind: coined}
    - form: "kasen"
      class: n
      field: "Body and feeling"
      gloss: "jaw"
      concept: jaw
      source: {kind: coined}
    - form: "kinal"
      class: n
      field: "Body and feeling"
      gloss: "chin"
      concept: chin
      source: {kind: coined}
    - form: "lapin"
      class: n
      field: "Body and feeling"
      gloss: "cheek"
      concept: cheek
      source: {kind: coined}
    - form: "koloni"
      class: n
      field: "Body and feeling"
      gloss: "throat"
      concept: throat
      source: {kind: coined}
    - form: "wolekal"
      class: n
      field: "Body and feeling"
      gloss: "stomach"
      concept: stomach
      source: {kind: coined}
    - form: "nitel"
      class: n
      field: "Body and feeling"
      gloss: "waist"
      concept: waist
      source: {kind: coined}
    - form: "nemane"
      class: n
      field: "Body and feeling"
      gloss: "spine"
      concept: spine
      source: {kind: coined}
    - form: "tupal"
      class: n
      field: "Body and feeling"
      gloss: "buttock"
      concept: buttock
      source: {kind: coined}
    - form: "tipakol"
      class: n
      field: "Body and feeling"
      gloss: "wrist"
      concept: wrist
      source: {kind: coined}
    - form: "tipawolen"
      class: n
      field: "Body and feeling"
      gloss: "palm"
      concept: palm
      built: ["tipa", "wolen"]
      source: {kind: coined}
    - form: "tipamolan"
      class: n
      field: "Body and feeling"
      gloss: "thumb"
      concept: thumb
      built: ["tipa", "molan"]
      source: {kind: coined}
    - form: "pelaken"
      class: n
      field: "Body and feeling"
      gloss: "thigh"
      concept: thigh
      source: {kind: coined}
    - form: "pelokol"
      class: n
      field: "Body and feeling"
      gloss: "ankle"
      concept: ankle
      source: {kind: coined}
    - form: "pelosel"
      class: n
      field: "Body and feeling"
      gloss: "heel"
      concept: heel
      source: {kind: coined}
    - form: "nulolo"
      class: n
      field: "Body and feeling"
      gloss: "sole"
      concept: sole
      source: {kind: coined}
    - form: "lafa"
      class: n
      field: "Body and feeling"
      gloss: "toenail"
      concept: toenail
      source: {kind: coined}
    - form: "polokan"
      class: n
      field: "Body and feeling"
      gloss: "muscle"
      concept: muscle
      source: {kind: coined}
    - form: "kalepi"
      class: n
      field: "Body and feeling"
      gloss: "fat"
      concept: fat
      source: {kind: coined}
    - form: "lilesal"
      class: n
      field: "Body and feeling"
      gloss: "sweat (noun)"
      concept: sweat
      source: {kind: coined}
    - form: "eyosal"
      class: n
      field: "Body and feeling"
      gloss: "tears"
      concept: tears
      source: {kind: coined}
    - form: "kakalon"
      class: n
      field: "Body and feeling"
      gloss: "saliva"
      concept: saliva
      source: {kind: coined}
    - form: "rukefa"
      class: n
      field: "Body and feeling"
      gloss: "brain"
      concept: brain
      source: {kind: coined}
    - form: "elopan"
      class: n
      field: "Body and feeling"
      gloss: "lung"
      concept: lung
      source: {kind: coined}
    - form: "atalo"
      class: n
      field: "Body and feeling"
      gloss: "liver"
      concept: liver
      source: {kind: coined}
    - form: "ewale"
      class: n
      field: "Body and feeling"
      gloss: "kidney"
      concept: kidney
      source: {kind: coined}
    - form: "welelon"
      class: n
      field: "Body and feeling"
      gloss: "intestine"
      concept: intestine
      source: {kind: coined}
    - form: "nepolu"
      class: n
      field: "Body and feeling"
      gloss: "genitals"
      concept: genitals
      source: {kind: coined}
    - form: "tulaki"
      class: n
      field: "Body and feeling"
      gloss: "womb"
      concept: womb
      source: {kind: coined}
    - form: "nepelo"
      class: n
      field: "Body and feeling"
      gloss: "penis"
      concept: penis
      source: {kind: coined}
    - form: "nepamo"
      class: n
      field: "Body and feeling"
      gloss: "vagina"
      concept: vagina
      source: {kind: coined}
    - form: "uleka"
      class: n
      field: "Body and feeling"
      gloss: "food"
      concept: food
      source: {kind: coined}
    - form: "eka"
      class: v
      field: "Body and feeling"
      gloss: "to eat"
      concept: eat
      source: {kind: coined}
    - form: "kelonu"
      class: n
      field: "Body and feeling"
      gloss: "a drink"
      concept: drink-noun
      source: {kind: coined}
    - form: "kelona"
      class: v
      field: "Body and feeling"
      gloss: "to drink"
      concept: drink-verb
      source: {kind: coined}
    - form: "kelon"
      class: n
      field: "Body and feeling"
      gloss: "water"
      concept: water
      source: {kind: coined}
    - form: "mesun"
      class: n
      field: "Body and feeling"
      gloss: "air"
      concept: air
      source: {kind: coined}
    - form: "mesalo"
      class: n
      field: "Body and feeling"
      gloss: "breath"
      concept: breath
      source: {kind: coined}
    - form: "mesaka"
      class: v
      field: "Body and feeling"
      gloss: "to breathe"
      concept: breathe
      source: {kind: coined}
    - form: "nopen"
      class: n
      field: "Body and feeling"
      gloss: "sleep"
      concept: sleep-noun
      source: {kind: coined}
    - form: "nopeka"
      class: v
      field: "Body and feeling"
      gloss: "to sleep"
      concept: sleep-verb
      source: {kind: coined}
    - form: "kelapin"
      class: n
      field: "Body and feeling"
      gloss: "urine"
      concept: urine
      source: {kind: coined}
    - form: "wonal"
      class: v
      field: "Body and feeling"
      gloss: "to urinate"
      concept: urinate
      source: {kind: coined}
    - form: "wapal"
      class: n
      field: "Body and feeling"
      gloss: "dung"
      concept: dung
      source: {kind: coined}
    - form: "wapaka"
      class: v
      field: "Body and feeling"
      gloss: "to defecate"
      concept: defecate
      source: {kind: coined}
    - form: "lokemi"
      class: n
      field: "Body and feeling"
      gloss: "warmth"
      concept: warmth
      source: {kind: coined}
    - form: "apulo"
      class: n
      field: "Body and feeling"
      gloss: "shelter"
      concept: shelter
      source: {kind: coined}
    - form: "ekalan"
      class: n
      field: "Body and feeling"
      gloss: "hunger"
      concept: hunger
      source: {kind: coined}
    - form: "ekalu"
      class: adj
      field: "Body and feeling"
      gloss: "hungry"
      concept: hungry
      source: {kind: coined}
    - form: "kelalan"
      class: n
      field: "Body and feeling"
      gloss: "thirst"
      concept: thirst
      source: {kind: coined}
    - form: "kelalu"
      class: adj
      field: "Body and feeling"
      gloss: "thirsty"
      concept: thirsty
      source: {kind: coined}
    - form: "mesapu"
      class: v
      field: "Body and feeling"
      gloss: "to inhale"
      concept: inhale
      source: {kind: coined}
    - form: "mesali"
      class: v
      field: "Body and feeling"
      gloss: "to exhale"
      concept: exhale
      source: {kind: coined}
    - form: "lonana"
      class: v
      field: "Body and feeling"
      gloss: "to suffocate"
      concept: suffocate
      source: {kind: coined}
    - form: "ketu"
      class: v
      field: "Body and feeling"
      gloss: "to wake"
      concept: wake
      source: {kind: coined}
    - form: "ketulo"
      class: adj
      field: "Body and feeling"
      gloss: "awake"
      concept: awake
      source: {kind: coined}
    - form: "nopelu"
      class: n
      field: "Body and feeling"
      gloss: "a dream"
      concept: dream
      source: {kind: coined}
    - form: "asane"
      class: n
      field: "Body and feeling"
      gloss: "rest (noun)"
      concept: rest
      source: {kind: coined}
    - form: "wenol"
      class: adj
      field: "Body and feeling"
      gloss: "tired"
      concept: tired
      source: {kind: coined}
    - form: "ole"
      class: v
      field: "Body and feeling"
      gloss: "to sweat"
      concept: sweat-verb
      source: {kind: coined}
    - form: "kolepi"
      class: n
      field: "Body and feeling"
      gloss: "heat"
      concept: heat
      source: {kind: coined}
    - form: "talepi"
      class: n
      field: "Body and feeling"
      gloss: "cold, the feeling or condition of being cold"
      concept: cold-noun
      source: {kind: coined}
    - form: "kolepa"
      class: adj
      field: "Body and feeling"
      gloss: "hot"
      concept: hot
      source: {kind: coined}
    - form: "lokemo"
      class: adj
      field: "Body and feeling"
      gloss: "warm"
      concept: warm
      source: {kind: coined}
    - form: "talo"
      class: adj
      field: "Body and feeling"
      gloss: "cool"
      concept: cool
      source: {kind: coined}
    - form: "talena"
      class: v
      field: "Body and feeling"
      gloss: "to freeze"
      concept: freeze
      source: {kind: coined}
    - form: "putakel"
      class: v
      field: "Body and feeling"
      gloss: "to burn"
      concept: burn
      source: {kind: coined}
    - form: "lasonu"
      class: n
      field: "Body and feeling"
      gloss: "safety"
      concept: safety
      source: {kind: coined}
    - form: "olapo"
      class: n
      field: "Body and feeling"
      gloss: "danger"
      concept: danger
      source: {kind: coined}
    - form: "lasoka"
      class: n
      field: "Body and feeling"
      gloss: "protection"
      concept: protection
      source: {kind: coined}
    - form: "nemita"
      class: n
      field: "Body and feeling"
      gloss: "sex"
      concept: sex
      source: {kind: coined}
    - form: "tulaka"
      class: v
      field: "Body and feeling"
      gloss: "to conceive"
      concept: conceive
      source: {kind: coined}
    - form: "leko"
      class: n
      field: "Body and feeling"
      gloss: "pregnancy"
      concept: pregnancy
      source: {kind: coined}
    - form: "tulakel"
      class: adj
      field: "Body and feeling"
      gloss: "pregnant"
      concept: pregnant
      source: {kind: coined}
    - form: "alekan"
      class: n
      field: "Body and feeling"
      gloss: "birth"
      concept: birth
      source: {kind: coined}
    - form: "aleka"
      class: v
      field: "Body and feeling"
      gloss: "to give birth"
      concept: give-birth
      source: {kind: coined}
    - form: "nemiwa"
      class: v
      field: "Body and feeling"
      gloss: "to nurse a child; to feed a child at the breast"
      concept: nurse
      source: {kind: coined}
    - form: "pulana"
      class: v
      field: "Body and feeling"
      gloss: "to grow"
      concept: grow
      source: {kind: coined}
    - form: "ketale"
      class: v
      field: "Body and feeling"
      gloss: "to age; to grow older"
      concept: age-verb
      source: {kind: coined}
    - form: "olunal"
      class: n
      field: "Body and feeling"
      gloss: "death"
      concept: death
      source: {kind: coined}
    - form: "olun"
      class: adj
      field: "Body and feeling"
      gloss: "dead"
      concept: dead
      source: {kind: coined}
    - form: "nelupo"
      class: adj
      field: "Body and feeling"
      gloss: "healthy; hale"
      concept: healthy
      source: {kind: coined}
    - form: "wepal"
      class: adj
      field: "Body and feeling"
      gloss: "sick; ill"
      concept: sick
      source: {kind: coined}
    - form: "wepakil"
      class: adj
      field: "Body and feeling"
      gloss: "injured; wounded"
      concept: injured
      source: {kind: coined}
    - form: "kalupe"
      class: adj
      field: "Body and feeling"
      gloss: "strong"
      concept: strong
      source: {kind: coined}
    - form: "molino"
      class: adj
      field: "Body and feeling"
      gloss: "weak"
      concept: weak
      source: {kind: coined}
    - form: "wenolon"
      class: adj
      field: "Body and feeling"
      gloss: "exhausted"
      concept: exhausted
      source: {kind: coined}
    - form: "kesewel"
      class: adj
      field: "Body and feeling"
      gloss: "full; satisfied after eating or drinking"
      concept: sated
      source: {kind: coined}
    - form: "talupa"
      class: adj
      field: "Body and feeling"
      gloss: "cold in temperature"
      concept: cold
      source: {kind: coined}
    - form: "kolepal"
      class: adj
      field: "Body and feeling"
      gloss: "feverish"
      concept: feverish
      source: {kind: coined}
    - form: "wepan"
      class: n
      field: "Body and feeling"
      gloss: "pain"
      concept: pain
      source: {kind: coined}
    - form: "wepaka"
      class: v
      field: "Body and feeling"
      gloss: "to hurt; to cause pain or injury to someone"
      concept: hurt-verb
      source: {kind: coined}
    - form: "wepola"
      class: n
      field: "Body and feeling"
      gloss: "ache"
      concept: ache
      source: {kind: coined}
    - form: "wepala"
      class: v
      field: "Body and feeling"
      gloss: "to suffer"
      concept: suffer
      source: {kind: coined}
    - form: "asila"
      class: v
      field: "Body and feeling"
      gloss: "to bleed"
      concept: bleed
      source: {kind: coined}
    - form: "nelupa"
      class: v
      field: "Body and feeling"
      gloss: "to heal"
      concept: heal
      source: {kind: coined}
    - form: "neluka"
      class: v
      field: "Body and feeling"
      gloss: "to recover"
      concept: recover
      source: {kind: coined}
    - form: "felile"
      class: adj
      field: "Body and feeling"
      gloss: "blind"
      concept: blind
      source: {kind: coined}
    - form: "telanoli"
      class: adj
      field: "Body and feeling"
      gloss: "deaf"
      concept: deaf
      built: ["tela", "noli"]
      source: {kind: coined}
    - form: "pelonoli"
      class: adj
      field: "Body and feeling"
      gloss: "lame"
      concept: lame
      built: ["pelo", "noli"]
      source: {kind: coined}
    - form: "kimalo"
      class: adj
      field: "Body and feeling"
      gloss: "alive"
      concept: alive
      source: {kind: coined}
    - form: "ketunal"
      class: adj
      field: "Body and feeling"
      gloss: "conscious"
      concept: conscious
      source: {kind: coined}
    - form: "ketupol"
      class: adj
      field: "Body and feeling"
      gloss: "unconscious"
      concept: unconscious
      source: {kind: coined}
    - form: "nepile"
      class: adj
      field: "Body and feeling"
      gloss: "Young"
      concept: young
      source: {kind: coined}
    - form: "temalin"
      class: adj
      field: "Body and feeling"
      gloss: "old in age (a living being)"
      concept: old
      source: {kind: coined}
    - form: "seluson"
      class: adj
      field: "Body and feeling"
      gloss: "aging; growing older"
      concept: aging
      source: {kind: coined}
    - form: "wepake"
      class: v
      field: "Body and feeling"
      gloss: "to hurt; to experience bodily pain"
      concept: hurt-pain
      source: {kind: coined}
    - form: "nepolo"
      class: n
      field: "Body and feeling"
      gloss: "testicle"
      concept: testicle
      source: {kind: coined}
    - form: "solakol"
      class: n
      field: "Kin and people"
      gloss: "mother"
      concept: mother
      source: {kind: coined}
    - form: "eson"
      class: n
      field: "Kin and people"
      gloss: "father"
      concept: father
      source: {kind: coined}
    - form: "lolalu"
      class: n
      field: "Kin and people"
      gloss: "parent"
      concept: parent
      source: {kind: coined}
    - form: "kepa"
      class: n
      field: "Kin and people"
      gloss: "child"
      concept: child
      source: {kind: coined}
    - form: "kepapuken"
      class: n
      field: "Kin and people"
      gloss: "son; boy"
      concept: [son, boy]
      built: ["kepa", "puken"]
      source: {kind: coined}
    - form: "kepalelo"
      class: n
      field: "Kin and people"
      gloss: "daughter; girl"
      concept: [daughter, girl]
      built: ["kepa", "lelo"]
      source: {kind: coined}
    - form: "tilo"
      class: n
      field: "Kin and people"
      gloss: "brother"
      concept: brother
      source: {kind: coined}
    - form: "temo"
      class: n
      field: "Kin and people"
      gloss: "sister"
      concept: sister
      source: {kind: coined}
    - form: "yorelun"
      class: n
      field: "Kin and people"
      gloss: "grandmother"
      concept: grandmother
      source: {kind: coined}
    - form: "kelaso"
      class: n
      field: "Kin and people"
      gloss: "grandfather"
      concept: grandfather
      source: {kind: coined}
    - form: "kepasipan"
      class: n
      field: "Kin and people"
      gloss: "grandchild"
      concept: grandchild
      built: ["kepa", "sipan"]
      source: {kind: coined}
    - form: "kokala"
      class: n
      field: "Kin and people"
      gloss: "uncle"
      concept: uncle
      source: {kind: coined}
    - form: "kilil"
      class: n
      field: "Kin and people"
      gloss: "aunt"
      concept: aunt
      source: {kind: coined}
    - form: "kepatemo"
      class: n
      field: "Kin and people"
      gloss: "cousin"
      concept: cousin
      built: ["kepa", "temo"]
      source: {kind: coined}
    - form: "kemaku"
      class: n
      field: "Kin and people"
      gloss: "husband"
      concept: husband
      source: {kind: coined}
    - form: "esepo"
      class: n
      field: "Kin and people"
      gloss: "wife"
      concept: wife
      source: {kind: coined}
    - form: "tasele"
      class: n
      field: "Kin and people"
      gloss: "ancestor"
      concept: ancestor
      source: {kind: coined}
    - form: "mekute"
      class: n
      field: "Kin and people"
      gloss: "descendant"
      concept: descendant
      source: {kind: coined}
    - form: "kepanoli"
      class: n
      field: "Kin and people"
      gloss: "orphan"
      concept: orphan
      built: ["kepa", "noli"]
      source: {kind: coined}
    - form: "lelonoli"
      class: n
      field: "Kin and people"
      gloss: "widow"
      concept: widow
      built: ["lelo", "noli"]
      source: {kind: coined}
    - form: "leta"
      class: n
      field: "Kin and people"
      gloss: "grandparent"
      concept: grandparent
      source: {kind: coined}
    - form: "tilokepa"
      class: n
      field: "Kin and people"
      gloss: "nephew"
      concept: nephew
      built: ["tilo", "kepa"]
      source: {kind: coined}
    - form: "temokepa"
      class: n
      field: "Kin and people"
      gloss: "niece"
      concept: niece
      built: ["temo", "kepa"]
      source: {kind: coined}
    - form: "wanome"
      class: n
      field: "Kin and people"
      gloss: "spouse"
      concept: spouse
      source: {kind: coined}
    - form: "melonu"
      class: n
      field: "Kin and people"
      gloss: "marriage"
      concept: marriage
      source: {kind: coined}
    - form: "melona"
      class: v
      field: "Kin and people"
      gloss: "to marry"
      concept: marry
      source: {kind: coined}
    - form: "ulemo"
      class: n
      field: "Kin and people"
      gloss: "family"
      concept: family
      source: {kind: coined}
    - form: "femele"
      class: n
      field: "Kin and people"
      gloss: "kin"
      concept: kin
      source: {kind: coined}
    - form: "pukinal"
      class: n
      field: "Kin and people"
      gloss: "widower"
      concept: widower
      source: {kind: coined}
    - form: "lekawi"
      class: n
      field: "Kin and people"
      gloss: "friend"
      concept: friend
      source: {kind: coined}
    - form: "sokela"
      class: n
      field: "Kin and people"
      gloss: "enemy"
      concept: enemy
      source: {kind: coined}
    - form: "olewan"
      class: n
      field: "Kin and people"
      gloss: "stranger"
      concept: stranger
      source: {kind: coined}
    - form: "feraman"
      class: n
      field: "Kin and people"
      gloss: "neighbor"
      concept: neighbor
      source: {kind: coined}
    - form: "lekamel"
      class: n
      field: "Kin and people"
      gloss: "companion"
      concept: companion
      source: {kind: coined}
    - form: "nekasi"
      class: n
      field: "Kin and people"
      gloss: "guest"
      concept: guest
      source: {kind: coined}
    - form: "nekasou"
      class: n
      field: "Kin and people"
      gloss: "host"
      concept: host
      built: ["nekasi", "-ou"]
      source: {kind: coined}
    - form: "kalupen"
      class: n
      field: "Kin and people"
      gloss: "leader"
      concept: leader
      source: {kind: coined}
    - form: "kapelo"
      class: n
      field: "Kin and people"
      gloss: "follower"
      concept: follower
      source: {kind: coined}
    - form: "asikol"
      class: n
      field: "Kin and people"
      gloss: "servant"
      concept: servant
      source: {kind: coined}
    - form: "mowelu"
      class: n
      field: "Kin and people"
      gloss: "master"
      concept: master
      source: {kind: coined}
    - form: "alolun"
      class: n
      field: "Kin and people"
      gloss: "teacher"
      concept: teacher
      source: {kind: coined}
    - form: "alukal"
      class: n
      field: "Kin and people"
      gloss: "student"
      concept: student
      source: {kind: coined}
    - form: "apuse"
      class: n
      field: "House and goods"
      gloss: "a chair"
      concept: chair
      source: {kind: coined}
    - form: "kesel"
      class: n
      field: "House and goods"
      gloss: "a table"
      concept: table
      source: {kind: coined}
    - form: "nopel"
      class: n
      field: "House and goods"
      gloss: "a bed"
      concept: bed
      source: {kind: coined}
    - form: "tapoli"
      class: n
      field: "House and goods"
      gloss: "a floor"
      concept: floor
      source: {kind: coined}
    - form: "walen"
      class: n
      field: "House and goods"
      gloss: "a wall"
      concept: wall
      source: {kind: coined}
    - form: "olapa"
      class: n
      field: "House and goods"
      gloss: "a roof"
      concept: roof
      source: {kind: coined}
    - form: "utelimon"
      class: n
      field: "House and goods"
      gloss: "an abode; a house; a home"
      concept: abode
      built: ["uteli", "-mon"]
      source: {kind: coined}
    - form: "kepo"
      class: n
      field: "House and goods"
      gloss: "fire"
      concept: fire
      source: {kind: coined}
    - form: "kepolon"
      class: n
      field: "House and goods"
      gloss: "a hearth"
      concept: hearth
      source: {kind: coined}
    - form: "lamoko"
      class: n
      field: "House and goods"
      gloss: "a door"
      concept: door
      source: {kind: coined}
    - form: "kolapi"
      class: n
      field: "House and goods"
      gloss: "a lock"
      concept: lock
      source: {kind: coined}
    - form: "nekule"
      class: n
      field: "House and goods"
      gloss: "a key"
      concept: key
      source: {kind: coined}
    - form: "ise"
      class: n
      field: "House and goods"
      gloss: "a window"
      concept: window
      source: {kind: coined}
    - form: "namuyel"
      class: n
      field: "House and goods"
      gloss: "shutters"
      concept: shutters
      source: {kind: coined}
    - form: "lopen"
      class: n
      field: "House and goods"
      gloss: "a cup"
      concept: cup
      source: {kind: coined}
    - form: "nelopa"
      class: n
      field: "House and goods"
      gloss: "a bowl"
      concept: bowl
      source: {kind: coined}
    - form: "kiwen"
      class: n
      field: "House and goods"
      gloss: "a knife"
      concept: knife
      source: {kind: coined}
    - form: "pemal"
      class: n
      field: "House and goods"
      gloss: "a spoon"
      concept: spoon
      source: {kind: coined}
    - form: "kalupo"
      class: n
      field: "House and goods"
      gloss: "a pot"
      concept: pot
      source: {kind: coined}
    - form: "kepolu"
      class: n
      field: "House and goods"
      gloss: "a lamp"
      concept: lamp
      source: {kind: coined}
    - form: "molika"
      class: n
      field: "House and goods"
      gloss: "cloth"
      concept: cloth
      source: {kind: coined}
    - form: "sikelun"
      class: n
      field: "House and goods"
      gloss: "clothes"
      concept: clothes
      source: {kind: coined}
    - form: "kewan"
      class: n
      field: "House and goods"
      gloss: "room"
      concept: room
      source: {kind: coined}
    - form: "isalo"
      class: n
      field: "House and goods"
      gloss: "ceiling"
      concept: ceiling
      source: {kind: coined}
    - form: "apusel"
      class: n
      field: "House and goods"
      gloss: "seat"
      concept: seat
      source: {kind: coined}
    - form: "kesalan"
      class: n
      field: "House and goods"
      gloss: "bench"
      concept: bench
      source: {kind: coined}
    - form: "lopal"
      class: n
      field: "House and goods"
      gloss: "jar"
      concept: jar
      source: {kind: coined}
    - form: "loponi"
      class: n
      field: "House and goods"
      gloss: "bottle"
      concept: bottle
      source: {kind: coined}
    - form: "wapelo"
      class: n
      field: "House and goods"
      gloss: "basket"
      concept: basket
      source: {kind: coined}
    - form: "wapema"
      class: n
      field: "House and goods"
      gloss: "bag"
      concept: bag
      source: {kind: coined}
    - form: "towen"
      class: n
      field: "House and goods"
      gloss: "hammer"
      concept: hammer
      source: {kind: coined}
    - form: "sena"
      class: n
      field: "House and goods"
      gloss: "rope"
      concept: rope
      source: {kind: coined}
    - form: "katalu"
      class: n
      field: "House and goods"
      gloss: "cord"
      concept: cord
      source: {kind: coined}
    - form: "kerata"
      class: n
      field: "House and goods"
      gloss: "needle"
      concept: needle
      source: {kind: coined}
    - form: "kepoli"
      class: n
      field: "House and goods"
      gloss: "flame"
      concept: flame
      source: {kind: coined}
    - form: "kepomal"
      class: n
      field: "House and goods"
      gloss: "smoke"
      concept: smoke
      source: {kind: coined}
    - form: "kepolan"
      class: n
      field: "House and goods"
      gloss: "ash"
      concept: ash
      source: {kind: coined}
    - form: "kepetan"
      class: n
      field: "House and goods"
      gloss: "coal"
      concept: coal
      source: {kind: coined}
    - form: "limi"
      class: n
      field: "House and goods"
      gloss: "torch"
      concept: torch
      source: {kind: coined}
    - form: "kepolen"
      class: n
      field: "House and goods"
      gloss: "candle"
      concept: candle
      source: {kind: coined}
    - form: "molila"
      class: n
      field: "House and goods"
      gloss: "garment"
      concept: garment
      source: {kind: coined}
    - form: "molikan"
      class: n
      field: "House and goods"
      gloss: "shirt"
      concept: shirt
      source: {kind: coined}
    - form: "molipal"
      class: n
      field: "House and goods"
      gloss: "cloak"
      concept: cloak
      source: {kind: coined}
    - form: "mosana"
      class: n
      field: "House and goods"
      gloss: "belt"
      concept: belt
      source: {kind: coined}
    - form: "sakesal"
      class: n
      field: "House and goods"
      gloss: "shoe"
      concept: shoe
      source: {kind: coined}
    - form: "ile"
      class: n
      field: "House and goods"
      gloss: "boot"
      concept: boot
      source: {kind: coined}
    - form: "lamolan"
      class: n
      field: "House and goods"
      gloss: "gate"
      concept: gate
      source: {kind: coined}
    - form: "walepa"
      class: n
      field: "House and goods"
      gloss: "barrier"
      concept: barrier
      source: {kind: coined}
    - form: "losuken"
      class: n
      field: "House and goods"
      gloss: "wood"
      concept: wood
      source: {kind: coined}
    - form: "kolipa"
      class: n
      field: "House and goods"
      gloss: "stone"
      concept: stone
      source: {kind: coined}
    - form: "kanuta"
      class: n
      field: "House and goods"
      gloss: "metal"
      concept: metal
      source: {kind: coined}
    - form: "mopel"
      class: n
      field: "House and goods"
      gloss: "clay"
      concept: clay
      source: {kind: coined}
    - form: "silekol"
      class: n
      field: "House and goods"
      gloss: "leather"
      concept: leather
      source: {kind: coined}
    - form: "elalan"
      class: n
      field: "House and goods"
      gloss: "wool"
      concept: wool
      source: {kind: coined}
    - form: "katalin"
      class: n
      field: "House and goods"
      gloss: "thread"
      concept: thread
      source: {kind: coined}
    - form: "apulen"
      class: n
      field: "Land and weather"
      gloss: "earth"
      concept: earth
      source: {kind: coined}
    - form: "lilona"
      class: n
      field: "Land and weather"
      gloss: "soil"
      concept: soil
      source: {kind: coined}
    - form: "kolipun"
      class: n
      field: "Land and weather"
      gloss: "rock"
      concept: rock
      source: {kind: coined}
    - form: "asena"
      class: n
      field: "Land and weather"
      gloss: "sand"
      concept: sand
      source: {kind: coined}
    - form: "umal"
      class: n
      field: "Land and weather"
      gloss: "mud"
      concept: mud
      source: {kind: coined}
    - form: "sepalo"
      class: n
      field: "Land and weather"
      gloss: "dust"
      concept: dust
      source: {kind: coined}
    - form: "walapo"
      class: n
      field: "Land and weather"
      gloss: "land"
      concept: land
      source: {kind: coined}
    - form: "owalen"
      class: n
      field: "Land and weather"
      gloss: "mountain"
      concept: mountain
      source: {kind: coined}
    - form: "wolopa"
      class: n
      field: "Land and weather"
      gloss: "hill"
      concept: hill
      source: {kind: coined}
    - form: "lekele"
      class: n
      field: "Land and weather"
      gloss: "valley"
      concept: valley
      source: {kind: coined}
    - form: "lapelu"
      class: n
      field: "Land and weather"
      gloss: "a plain; flat open land"
      concept: plain-landform
      source: {kind: coined}
    - form: "lakoma"
      class: n
      field: "Land and weather"
      gloss: "forest"
      concept: forest
      source: {kind: coined}
    - form: "nekemol"
      class: n
      field: "Land and weather"
      gloss: "field"
      concept: field
      source: {kind: coined}
    - form: "kolopen"
      class: n
      field: "Land and weather"
      gloss: "cave"
      concept: cave
      source: {kind: coined}
    - form: "kelalen"
      class: n
      field: "Land and weather"
      gloss: "river"
      concept: river
      source: {kind: coined}
    - form: "kelonil"
      class: n
      field: "Land and weather"
      gloss: "stream"
      concept: stream
      source: {kind: coined}
    - form: "lekel"
      class: n
      field: "Land and weather"
      gloss: "lake"
      concept: lake
      source: {kind: coined}
    - form: "lamen"
      class: n
      field: "Land and weather"
      gloss: "sea"
      concept: sea
      source: {kind: coined}
    - form: "feka"
      class: n
      field: "Land and weather"
      gloss: "ocean"
      concept: ocean
      source: {kind: coined}
    - form: "kasal"
      class: n
      field: "Land and weather"
      gloss: "shore"
      concept: shore
      source: {kind: coined}
    - form: "ulepan"
      class: n
      field: "Land and weather"
      gloss: "rain"
      concept: rain
      source: {kind: coined}
    - form: "sinopal"
      class: n
      field: "Land and weather"
      gloss: "snow"
      concept: snow
      source: {kind: coined}
    - form: "kelotal"
      class: n
      field: "Land and weather"
      gloss: "ice"
      concept: ice
      source: {kind: coined}
    - form: "olawen"
      class: n
      field: "Land and weather"
      gloss: "sky"
      concept: sky
      source: {kind: coined}
    - form: "lekan"
      class: n
      field: "Land and weather"
      gloss: "sun"
      concept: sun
      source: {kind: coined}
    - form: "lunewa"
      class: n
      field: "Land and weather"
      gloss: "moon; month"
      concept: [moon, month]
      source: {kind: coined}
    - form: "kasemo"
      class: n
      field: "Land and weather"
      gloss: "cloud"
      concept: cloud
      source: {kind: coined}
    - form: "weseka"
      class: n
      field: "Land and weather"
      gloss: "wind"
      concept: wind
      source: {kind: coined}
    - form: "kalawen"
      class: n
      field: "Land and weather"
      gloss: "storm"
      concept: storm
      source: {kind: coined}
    - form: "milola"
      class: n
      field: "Land and weather"
      gloss: "thunder"
      concept: thunder
      source: {kind: coined}
    - form: "kepewal"
      class: n
      field: "Land and weather"
      gloss: "lightning"
      concept: lightning
      source: {kind: coined}
    - form: "pulan"
      class: n
      field: "Land and weather"
      gloss: "plant"
      concept: plant
      source: {kind: coined}
    - form: "lakenu"
      class: n
      field: "Land and weather"
      gloss: "tree"
      concept: tree
      source: {kind: coined}
    - form: "pelaka"
      class: n
      field: "Land and weather"
      gloss: "leaf"
      concept: leaf
      source: {kind: coined}
    - form: "nipola"
      class: n
      field: "Land and weather"
      gloss: "root"
      concept: root
      source: {kind: coined}
    - form: "lali"
      class: n
      field: "Land and weather"
      gloss: "branch"
      concept: branch
      source: {kind: coined}
    - form: "selipa"
      class: n
      field: "Land and weather"
      gloss: "flower"
      concept: flower
      source: {kind: coined}
    - form: "molisu"
      class: n
      field: "Land and weather"
      gloss: "fruit"
      concept: fruit
      source: {kind: coined}
    - form: "katila"
      class: n
      field: "Land and weather"
      gloss: "seed"
      concept: seed
      source: {kind: coined}
    - form: "lopasu"
      class: n
      field: "Land and weather"
      gloss: "grass"
      concept: grass
      source: {kind: coined}
    - form: "kamilon"
      class: n
      field: "Land and weather"
      gloss: "animal"
      concept: animal
      source: {kind: coined}
    - form: "wakilu"
      class: n
      field: "Land and weather"
      gloss: "beast"
      concept: beast
      source: {kind: coined}
    - form: "nekimo"
      class: n
      field: "Land and weather"
      gloss: "bird"
      concept: bird
      source: {kind: coined}
    - form: "kememo"
      class: n
      field: "Land and weather"
      gloss: "fish"
      concept: fish
      source: {kind: coined}
    - form: "silawin"
      class: n
      field: "Land and weather"
      gloss: "insect"
      concept: insect
      source: {kind: coined}
    - form: "kolulen"
      class: n
      field: "Land and weather"
      gloss: "worm"
      concept: worm
      source: {kind: coined}
    - form: "kelono"
      class: adj
      field: "Land and weather"
      gloss: "wet"
      concept: wet
      source: {kind: coined}
    - form: "sepala"
      class: adj
      field: "Land and weather"
      gloss: "dry"
      concept: dry
      source: {kind: coined}
    - form: "lekano"
      class: adj
      field: "Land and weather"
      gloss: "bright"
      concept: bright
      source: {kind: coined}
    - form: "olenu"
      class: adj
      field: "Land and weather"
      gloss: "dark"
      concept: dark
      source: {kind: coined}
    - form: "lole"
      class: n
      field: "Land and weather"
      gloss: "clear weather; without clouds"
      concept: clear-weather
      source: {kind: coined}
    - form: "liso"
      class: adj
      field: "Land and weather"
      gloss: "cloudy"
      concept: cloudy
      source: {kind: coined}
    - form: "tamalon"
      class: n
      field: "Land and weather"
      gloss: "north"
      concept: north
      source: {kind: coined}
    - form: "olatan"
      class: n
      field: "Land and weather"
      gloss: "south"
      concept: south
      source: {kind: coined}
    - form: "enise"
      class: n
      field: "Land and weather"
      gloss: "east"
      concept: east
      source: {kind: coined}
    - form: "kelel"
      class: n
      field: "Land and weather"
      gloss: "west"
      concept: west
      source: {kind: coined}
    - form: "wolo"
      class: num
      field: "Ordinary words"
      gloss: "one"
      concept: one
      source: {kind: coined}
    - form: "kapun"
      class: num
      field: "Ordinary words"
      gloss: "two"
      concept: two
      source: {kind: coined}
    - form: "toleka"
      class: num
      field: "Ordinary words"
      gloss: "three"
      concept: three
      source: {kind: coined}
    - form: "panemo"
      class: num
      field: "Ordinary words"
      gloss: "four"
      concept: four
      source: {kind: coined}
    - form: "tipalen"
      class: num
      field: "Ordinary words"
      gloss: "five"
      concept: five
      source: {kind: coined}
    - form: "nakala"
      class: num
      field: "Ordinary words"
      gloss: "six"
      concept: six
      source: {kind: coined}
    - form: "lafun"
      class: num
      field: "Ordinary words"
      gloss: "seven"
      concept: seven
      source: {kind: coined}
    - form: "tunepu"
      class: num
      field: "Ordinary words"
      gloss: "eight"
      concept: eight
      source: {kind: coined}
    - form: "molini"
      class: num
      field: "Ordinary words"
      gloss: "nine"
      concept: nine
      source: {kind: coined}
    - form: "tipakapun"
      class: num
      field: "Ordinary words"
      gloss: "ten"
      concept: ten
      built: ["tipa", "kapun"]
      source: {kind: coined}
    - form: "kapun tipakapun"
      class: num
      field: "Ordinary words"
      gloss: "twenty"
      concept: twenty
      built: ["kapun", "tipakapun"]
      source: {kind: coined}
    - form: "asalon"
      class: num
      field: "Ordinary words"
      gloss: "a hundred"
      concept: hundred
      source: {kind: coined}
    - form: "tipakapun asalon"
      class: num
      field: "Ordinary words"
      gloss: "a thousand"
      concept: thousand
      built: ["tipakapun", "asalon"]
      source: {kind: coined}
    - form: "wolokan"
      class: adj
      field: "Ordinary words"
      gloss: "first in order or time"
      concept: [first, first-sequence]
      source: {kind: coined}
    - form: "kapunan"
      class: adj
      field: "Ordinary words"
      gloss: "second"
      concept: second
      source: {kind: coined}
    - form: "tolekan"
      class: adj
      field: "Ordinary words"
      gloss: "third"
      concept: third
      source: {kind: coined}
    - form: "kapelu"
      class: n
      field: "Ordinary words"
      gloss: "half"
      concept: half
      source: {kind: coined}
    - form: "molupa"
      class: adj
      field: "Ordinary words"
      gloss: "many"
      concept: many
      source: {kind: coined}
    - form: "sipana"
      class: adj
      field: "Ordinary words"
      gloss: "few"
      concept: few
      source: {kind: coined}
    - form: "noli"
      class: num
      field: "Ordinary words"
      gloss: "zero, nothing, none"
      concept: [none, zero]
      source: {kind: coined}
    - form: "walal"
      class: part
      field: "Ordinary words"
      gloss: "marks a number as fourth, fifth or later in a sequence; it stands before the number: walal panemo, fourth"
      concept: ordinal-construction
      source: {kind: coined}
    - form: "alelal"
      class: n
      field: "Ordinary words"
      gloss: "quarter"
      concept: quarter
      source: {kind: coined}
    - form: "apelu"
      class: adj
      field: "Ordinary words"
      gloss: "whole"
      concept: whole
      source: {kind: coined}
    - form: "kopalen"
      class: adj
      field: "Ordinary words"
      gloss: "all"
      concept: all
      source: {kind: coined}
    - form: "asepa"
      class: adj
      field: "Ordinary words"
      gloss: "some"
      concept: some
      source: {kind: coined}
    - form: "molema"
      class: adj
      field: "Ordinary words"
      gloss: "much"
      concept: much
      source: {kind: coined}
    - form: "sipeka"
      class: adj
      field: "Ordinary words"
      gloss: "little"
      concept: little-quantity
      source: {kind: coined}
    - form: "lenoma"
      class: adj
      field: "Ordinary words"
      gloss: "enough"
      concept: enough
      source: {kind: coined}
    - form: "molaka"
      class: adv
      field: "Ordinary words"
      gloss: "more"
      concept: more
      source: {kind: coined}
    - form: "sipaka"
      class: adv
      field: "Ordinary words"
      gloss: "less"
      concept: less
      source: {kind: coined}
    - form: "molapa"
      class: adv
      field: "Ordinary words"
      gloss: "most"
      concept: most
      source: {kind: coined}
    - form: "sipapa"
      class: adv
      field: "Ordinary words"
      gloss: "least"
      concept: least
      source: {kind: coined}
    - form: "lanimo"
      class: adj
      field: "Ordinary words"
      gloss: "equal"
      concept: equal
      source: {kind: coined}
    - form: "kawelo"
      class: adj
      field: "Ordinary words"
      gloss: "each"
      concept: each
      source: {kind: coined}
    - form: "kawenu"
      class: adj
      field: "Ordinary words"
      gloss: "every"
      concept: every
      source: {kind: coined}
    - form: "nenan"
      class: adj
      field: "Ordinary words"
      gloss: "both; two together"
      concept: both
      source: {kind: coined}
    - form: "supu"
      class: conj
      field: "Ordinary words"
      gloss: "both … and …; joins two things"
      concept: both-conjunction
      source: {kind: coined}
    - form: "resal"
      class: adj
      field: "Ordinary words"
      gloss: "either; one of two"
      concept: either
      source: {kind: coined}
    - form: "senel"
      class: conj
      field: "Ordinary words"
      gloss: "either … or …; joins two choices"
      concept: either-alternative
      source: {kind: coined}
    - form: "sorolol"
      class: adj
      field: "Ordinary words"
      gloss: "neither; not one of two"
      concept: neither
      source: {kind: coined}
    - form: "sama"
      class: conj
      field: "Ordinary words"
      gloss: "neither … nor …; joins two refusals"
      concept: neither-alternative
      source: {kind: coined}
    - form: "ilepa"
      class: adv
      field: "Ordinary words"
      gloss: "about"
      concept: about
      source: {kind: coined}
    - form: "ilenol"
      class: adv
      field: "Ordinary words"
      gloss: "almost"
      concept: almost
      source: {kind: coined}
    - form: "lamunel"
      class: adv
      field: "Ordinary words"
      gloss: "exactly"
      concept: exactly
      source: {kind: coined}
    - form: "katelo"
      class: n
      field: "Ordinary words"
      gloss: "number"
      concept: number
      source: {kind: coined}
    - form: "katilan"
      class: n
      field: "Ordinary words"
      gloss: "amount"
      concept: amount
      source: {kind: coined}
    - form: "katemo"
      class: v
      field: "Ordinary words"
      gloss: "to measure"
      concept: measure-verb
      source: {kind: coined}
    - form: "kateka"
      class: v
      field: "Ordinary words"
      gloss: "to count"
      concept: count-verb
      source: {kind: coined}
    - form: "alaral"
      class: adj
      field: "Ordinary words"
      gloss: "black"
      concept: black
      source: {kind: coined}
    - form: "lepawo"
      class: adj
      field: "Ordinary words"
      gloss: "white"
      concept: white
      source: {kind: coined}
    - form: "kepolo"
      class: adj
      field: "Ordinary words"
      gloss: "red"
      concept: red
      source: {kind: coined}
    - form: "olama"
      class: adj
      field: "Ordinary words"
      gloss: "green"
      concept: green
      source: {kind: coined}
    - form: "nalale"
      class: adj
      field: "Ordinary words"
      gloss: "yellow"
      concept: yellow
      source: {kind: coined}
    - form: "alaka"
      class: adj
      field: "Ordinary words"
      gloss: "blue"
      concept: blue
      source: {kind: coined}
    - form: "asasal"
      class: adj
      field: "Ordinary words"
      gloss: "gray"
      concept: grey
      source: {kind: coined}
    - form: "ipan"
      class: adj
      field: "Ordinary words"
      gloss: "brown"
      concept: brown
      source: {kind: coined}
    - form: "lepawan"
      class: adj
      field: "Ordinary words"
      gloss: "light in color"
      concept: light-colour
      source: {kind: coined}
    - form: "lepaki"
      class: adj
      field: "Ordinary words"
      gloss: "pale"
      concept: pale
      source: {kind: coined}
    - form: "olawan"
      class: adj
      field: "Ordinary words"
      gloss: "clear in appearance"
      concept: clear-appearance
      source: {kind: coined}
    - form: "akima"
      class: adj
      field: "Ordinary words"
      gloss: "opaque"
      concept: opaque
      source: {kind: coined}
    - form: "lese"
      class: adj
      field: "Ordinary words"
      gloss: "transparent"
      concept: transparent
      source: {kind: coined}
    - form: "mililal"
      class: adj
      field: "Ordinary words"
      gloss: "shiny"
      concept: shiny
      source: {kind: coined}
    - form: "salin"
      class: adj
      field: "Ordinary words"
      gloss: "dull"
      concept: dull-appearance
      source: {kind: coined}
    - form: "lapeso"
      class: adj
      field: "Ordinary words"
      gloss: "plain; without a pattern"
      concept: plain-pattern
      source: {kind: coined}
    - form: "kolipan"
      class: adj
      field: "Ordinary words"
      gloss: "spotted"
      concept: spotted
      source: {kind: coined}
    - form: "palal"
      class: adj
      field: "Ordinary words"
      gloss: "striped"
      concept: striped
      source: {kind: coined}
    - form: "ima"
      class: v
      field: "Ordinary words"
      gloss: "to be"
      concept: be
      source: {kind: coined}
    - form: "owalu"
      class: v
      field: "Ordinary words"
      gloss: "to have"
      concept: have
      source: {kind: coined}
    - form: "wanuka"
      class: v
      field: "Ordinary words"
      gloss: "to go"
      concept: go
      source: {kind: coined}
    - form: "malapo"
      class: v
      field: "Ordinary words"
      gloss: "to come"
      concept: come
      source: {kind: coined}
    - form: "apeko"
      class: v
      field: "Ordinary words"
      gloss: "to give"
      concept: give
      source: {kind: coined}
    - form: "lapu"
      class: v
      field: "Ordinary words"
      gloss: "to take"
      concept: take
      source: {kind: coined}
    - form: "kemo"
      class: v
      field: "Ordinary words"
      gloss: "to make"
      concept: make
      source: {kind: coined}
    - form: "kenola"
      class: v
      field: "Ordinary words"
      gloss: "to do"
      concept: do
      source: {kind: coined}
    - form: "kalemo"
      class: v
      field: "Ordinary words"
      gloss: "to say"
      concept: say
      source: {kind: coined}
    - form: "kalena"
      class: v
      field: "Ordinary words"
      gloss: "to speak"
      concept: speak
      source: {kind: coined}
    - form: "metama"
      class: v
      field: "Ordinary words"
      gloss: "to know"
      concept: know
      source: {kind: coined}
    - form: "elumo"
      class: v
      field: "Ordinary words"
      gloss: "to think"
      concept: think
      source: {kind: coined}
    - form: "kimo"
      class: v
      field: "Ordinary words"
      gloss: "to want"
      concept: want
      source: {kind: coined}
    - form: "kimala"
      class: v
      field: "Ordinary words"
      gloss: "to live"
      concept: live
      source: {kind: coined}
    - form: "olula"
      class: v
      field: "Ordinary words"
      gloss: "to die"
      concept: die
      source: {kind: coined}
    - form: "pelana"
      class: v
      field: "Ordinary words"
      gloss: "to walk"
      concept: walk
      source: {kind: coined}
    - form: "pelaki"
      class: v
      field: "Ordinary words"
      gloss: "to run"
      concept: run
      source: {kind: coined}
    - form: "sepu"
      class: v
      field: "Ordinary words"
      gloss: "to sit"
      concept: sit
      source: {kind: coined}
    - form: "ketola"
      class: v
      field: "Ordinary words"
      gloss: "to stand"
      concept: stand
      source: {kind: coined}
    - form: "nopaka"
      class: v
      field: "Ordinary words"
      gloss: "to lie down"
      concept: lie-down
      source: {kind: coined}
    - form: "kopelo"
      class: v
      field: "Ordinary words"
      gloss: "to hold"
      concept: hold
      source: {kind: coined}
    - form: "epasu"
      class: v
      field: "Ordinary words"
      gloss: "to bring"
      concept: bring
      source: {kind: coined}
    - form: "tapeko"
      class: v
      field: "Ordinary words"
      gloss: "to put"
      concept: put
      source: {kind: coined}
    - form: "ewala"
      class: v
      field: "Ordinary words"
      gloss: "to find"
      concept: find
      source: {kind: coined}
    - form: "olewa"
      class: v
      field: "Ordinary words"
      gloss: "to lose"
      concept: lose
      source: {kind: coined}
    - form: "apika"
      class: v
      field: "Ordinary words"
      gloss: "to open"
      concept: open
      source: {kind: coined}
    - form: "kolana"
      class: v
      field: "Ordinary words"
      gloss: "to close"
      concept: close
      source: {kind: coined}
    - form: "wokala"
      class: v
      field: "Ordinary words"
      gloss: "to begin"
      concept: begin
      source: {kind: coined}
    - form: "ketan"
      class: v
      field: "Ordinary words"
      gloss: "to end"
      concept: end
      source: {kind: coined}
    - form: "imalo"
      class: v
      field: "Ordinary words"
      gloss: "to exist"
      concept: exist
      source: {kind: coined}
    - form: "amepa"
      class: v
      field: "Ordinary words"
      gloss: "to belong"
      concept: belong
      source: {kind: coined}
    - form: "iwena"
      class: v
      field: "Ordinary words"
      gloss: "to become"
      concept: become
      source: {kind: coined}
    - form: "lemola"
      class: v
      field: "Ordinary words"
      gloss: "to remain"
      concept: remain
      source: {kind: coined}
    - form: "wanata"
      class: v
      field: "Ordinary words"
      gloss: "to leave"
      concept: leave
      source: {kind: coined}
    - form: "malata"
      class: v
      field: "Ordinary words"
      gloss: "to arrive"
      concept: arrive
      source: {kind: coined}
    - form: "kopeta"
      class: v
      field: "Ordinary words"
      gloss: "to crawl"
      concept: crawl
      source: {kind: coined}
    - form: "owapa"
      class: v
      field: "Ordinary words"
      gloss: "to climb"
      concept: climb
      source: {kind: coined}
    - form: "lopipa"
      class: v
      field: "Ordinary words"
      gloss: "to jump"
      concept: jump
      source: {kind: coined}
    - form: "apalo"
      class: v
      field: "Ordinary words"
      gloss: "to fall"
      concept: fall
      source: {kind: coined}
    - form: "lawepa"
      class: v
      field: "Ordinary words"
      gloss: "to rise"
      concept: rise
      source: {kind: coined}
    - form: "alemo"
      class: v
      field: "Ordinary words"
      gloss: "to enter"
      concept: enter
      source: {kind: coined}
    - form: "walemo"
      class: v
      field: "Ordinary words"
      gloss: "to exit"
      concept: exit
      source: {kind: coined}
    - form: "wanama"
      class: v
      field: "Ordinary words"
      gloss: "to return"
      concept: return
      source: {kind: coined}
    - form: "lekapa"
      class: v
      field: "Ordinary words"
      gloss: "to follow"
      concept: follow
      source: {kind: coined}
    - form: "kaluma"
      class: v
      field: "Ordinary words"
      gloss: "to lead"
      concept: lead
      source: {kind: coined}
    - form: "opelo"
      class: v
      field: "Ordinary words"
      gloss: "to carry"
      concept: carry
      source: {kind: coined}
    - form: "isena"
      class: v
      field: "Ordinary words"
      gloss: "to move"
      concept: move
      source: {kind: coined}
    - form: "tolapa"
      class: v
      field: "Ordinary words"
      gloss: "to push"
      concept: push
      source: {kind: coined}
    - form: "kelipo"
      class: v
      field: "Ordinary words"
      gloss: "to pull"
      concept: pull
      source: {kind: coined}
    - form: "owaka"
      class: v
      field: "Ordinary words"
      gloss: "to lift"
      concept: lift
      source: {kind: coined}
    - form: "kamosi"
      class: v
      field: "Ordinary words"
      gloss: "to drop"
      concept: drop
      source: {kind: coined}
    - form: "mutu"
      class: v
      field: "Ordinary words"
      gloss: "to throw"
      concept: throw
      source: {kind: coined}
    - form: "ketapo"
      class: v
      field: "Ordinary words"
      gloss: "to catch"
      concept: catch
      source: {kind: coined}
    - form: "kemolo"
      class: v
      field: "Ordinary words"
      gloss: "to build"
      concept: build
      source: {kind: coined}
    - form: "kemanu"
      class: v
      field: "Ordinary words"
      gloss: "to create"
      concept: create
      source: {kind: coined}
    - form: "polaka"
      class: v
      field: "Ordinary words"
      gloss: "to break"
      concept: break
      source: {kind: coined}
    - form: "nonen"
      class: v
      field: "Ordinary words"
      gloss: "to destroy"
      concept: destroy
      source: {kind: coined}
    - form: "kemapa"
      class: v
      field: "Ordinary words"
      gloss: "to repair"
      concept: repair
      source: {kind: coined}
    - form: "wenoma"
      class: v
      field: "Ordinary words"
      gloss: "to change"
      concept: change-verb
      source: {kind: coined}
    - form: "leyona"
      class: v
      field: "Ordinary words"
      gloss: "to tell"
      concept: tell
      source: {kind: coined}
    - form: "taleko"
      class: v
      field: "Ordinary words"
      gloss: "to ask"
      concept: ask
      source: {kind: coined}
    - form: "kalelo"
      class: v
      field: "Ordinary words"
      gloss: "to answer"
      concept: answer
      source: {kind: coined}
    - form: "kolamo"
      class: v
      field: "Ordinary words"
      gloss: "to call"
      concept: call
      source: {kind: coined}
    - form: "kalafo"
      class: v
      field: "Ordinary words"
      gloss: "to shout"
      concept: shout
      source: {kind: coined}
    - form: "irome"
      class: v
      field: "Ordinary words"
      gloss: "to whisper"
      concept: whisper
      source: {kind: coined}
    - form: "kosu"
      class: v
      field: "Ordinary words"
      gloss: "to explain"
      concept: explain
      source: {kind: coined}
    - form: "lemena"
      class: v
      field: "Ordinary words"
      gloss: "to name"
      concept: name-verb
      source: {kind: coined}
    - form: "oleka"
      class: v
      field: "Ordinary words"
      gloss: "to believe"
      concept: believe
      source: {kind: coined}
    - form: "metapi"
      class: v
      field: "Ordinary words"
      gloss: "to understand"
      concept: understand
      source: {kind: coined}
    - form: "asoke"
      class: v
      field: "Ordinary words"
      gloss: "to remember"
      concept: remember
      source: {kind: coined}
    - form: "lakakon"
      class: v
      field: "Ordinary words"
      gloss: "to forget"
      concept: forget
      source: {kind: coined}
    - form: "aluka"
      class: v
      field: "Ordinary words"
      gloss: "to learn"
      concept: learn
      source: {kind: coined}
    - form: "lola"
      class: v
      field: "Ordinary words"
      gloss: "to teach"
      concept: teach
      source: {kind: coined}
    - form: "ketoma"
      class: v
      field: "Ordinary words"
      gloss: "to decide"
      concept: decide
      source: {kind: coined}
    - form: "senelal"
      class: v
      field: "Ordinary words"
      gloss: "to imagine"
      concept: imagine
      source: {kind: coined}
    - form: "kasepa"
      class: v
      field: "Ordinary words"
      gloss: "to need"
      concept: need-verb
      source: {kind: coined}
    - form: "kimale"
      class: v
      field: "Ordinary words"
      gloss: "to wish"
      concept: wish-verb
      source: {kind: coined}
    - form: "susina"
      class: v
      field: "Ordinary words"
      gloss: "to hope"
      concept: hope-verb
      source: {kind: coined}
    - form: "kemolu"
      class: v
      field: "Ordinary words"
      gloss: "to intend"
      concept: intend
      source: {kind: coined}
    - form: "wasela"
      class: v
      field: "Ordinary words"
      gloss: "to choose"
      concept: choose
      source: {kind: coined}
    - form: "anonan"
      class: v
      field: "Ordinary words"
      gloss: "to prefer"
      concept: prefer
      source: {kind: coined}
    - form: "temola"
      class: v
      field: "Ordinary words"
      gloss: "to try"
      concept: try
      source: {kind: coined}
    - form: "namose"
      class: v
      field: "Ordinary words"
      gloss: "to search"
      concept: search
      source: {kind: coined}
    - form: "lekama"
      class: v
      field: "Ordinary words"
      gloss: "to meet"
      concept: meet
      source: {kind: coined}
    - form: "asaki"
      class: v
      field: "Ordinary words"
      gloss: "to help"
      concept: help
      source: {kind: coined}
    - form: "kelele"
      class: v
      field: "Ordinary words"
      gloss: "to share"
      concept: share
      source: {kind: coined}
    - form: "tapolo"
      class: v
      field: "Ordinary words"
      gloss: "to trade"
      concept: trade
      source: {kind: coined}
    - form: "tapoka"
      class: v
      field: "Ordinary words"
      gloss: "to buy"
      concept: buy
      source: {kind: coined}
    - form: "tapela"
      class: v
      field: "Ordinary words"
      gloss: "to sell"
      concept: sell
      source: {kind: coined}
    - form: "ketamel"
      class: v
      field: "Ordinary words"
      gloss: "to promise"
      concept: promise-verb
      source: {kind: coined}
    - form: "soman"
      class: v
      field: "Ordinary words"
      gloss: "to thank"
      concept: thank-verb
      source: {kind: coined}
    - form: "lelalal"
      class: v
      field: "Ordinary words"
      gloss: "to forgive"
      concept: forgive-verb
      source: {kind: coined}
    - form: "nolapa"
      class: v
      field: "Ordinary words"
      gloss: "to refuse"
      concept: refuse-verb
      source: {kind: coined}
    - form: "sikake"
      class: v
      field: "Ordinary words"
      gloss: "to agree"
      concept: agree-verb
      source: {kind: coined}
    - form: "peme"
      class: v
      field: "Ordinary words"
      gloss: "to fight"
      concept: fight
      source: {kind: coined}
    - form: "towaki"
      class: v
      field: "Ordinary words"
      gloss: "to hit"
      concept: hit
      source: {kind: coined}
    - form: "emasu"
      class: v
      field: "Ordinary words"
      gloss: "to kill"
      concept: kill
      source: {kind: coined}
    - form: "lulolal"
      class: v
      field: "Ordinary words"
      gloss: "to defend"
      concept: defend
      source: {kind: coined}
    - form: "molunu"
      class: v
      field: "Ordinary words"
      gloss: "to attack"
      concept: attack
      source: {kind: coined}
    - form: "saka"
      class: v
      field: "Ordinary words"
      gloss: "to flee"
      concept: flee
      source: {kind: coined}
    - form: "sonen"
      class: v
      field: "Ordinary words"
      gloss: "to threaten"
      concept: threaten
      source: {kind: coined}
    - form: "ketala"
      class: v
      field: "Ordinary words"
      gloss: "to stop"
      concept: stop
      source: {kind: coined}
    - form: "salapa"
      class: v
      field: "Ordinary words"
      gloss: "to continue"
      concept: continue
      source: {kind: coined}
    - form: "lemolu"
      class: v
      field: "Ordinary words"
      gloss: "to wait"
      concept: wait
      source: {kind: coined}
    - form: "iwala"
      class: v
      field: "Ordinary words"
      gloss: "to happen"
      concept: happen
      source: {kind: coined}
    - form: "kemuna"
      class: v
      field: "Ordinary words"
      gloss: "to kneel"
      concept: kneel
      source: {kind: coined}
    - form: "keluwa"
      class: v
      field: "Ordinary words"
      gloss: "to bend"
      concept: bend
      source: {kind: coined}
    - form: "kepelo"
      class: v
      field: "Ordinary words"
      gloss: "to lean"
      concept: lean
      source: {kind: coined}
    - form: "lorepa"
      class: v
      field: "Ordinary words"
      gloss: "to cover"
      concept: cover-verb
      source: {kind: coined}
    - form: "tolal"
      class: v
      field: "Ordinary words"
      gloss: "to uncover"
      concept: uncover
      source: {kind: coined}
    - form: "nipalu"
      class: v
      field: "Ordinary words"
      gloss: "to hide"
      concept: hide
      source: {kind: coined}
    - form: "nolun"
      class: v
      field: "Ordinary words"
      gloss: "to reveal"
      concept: reveal
      source: {kind: coined}
    - form: "amel"
      class: v
      field: "Ordinary words"
      gloss: "to lock"
      concept: lock-verb
      source: {kind: coined}
    - form: "pesela"
      class: v
      field: "Ordinary words"
      gloss: "to unlock"
      concept: unlock
      source: {kind: coined}
    - form: "isu"
      class: adv
      field: "Ordinary words"
      gloss: "here"
      concept: here
      source: {kind: coined}
    - form: "ila"
      class: adv
      field: "Ordinary words"
      gloss: "there"
      concept: there
      source: {kind: coined}
    - form: "ilaso"
      class: adv
      field: "Ordinary words"
      gloss: "somewhere"
      concept: somewhere
      source: {kind: coined}
    - form: "ilanol"
      class: adv
      field: "Ordinary words"
      gloss: "nowhere"
      concept: nowhere
      source: {kind: coined}
    - form: "tanin"
      class: adv
      field: "Ordinary words"
      gloss: "everywhere"
      concept: everywhere
      source: {kind: coined}
    - form: "wapi"
      class: adv
      field: "Ordinary words"
      gloss: "near"
      concept: near
      source: {kind: coined}
    - form: "lakel"
      class: adv
      field: "Ordinary words"
      gloss: "far"
      concept: far
      source: {kind: coined}
    - form: "apelo"
      class: part
      field: "Ordinary words"
      gloss: "beside"
      concept: beside
      source: {kind: coined}
    - form: "apesel"
      class: part
      field: "Ordinary words"
      gloss: "between"
      concept: between
      source: {kind: coined}
    - form: "apekal"
      class: part
      field: "Ordinary words"
      gloss: "among"
      concept: among
      source: {kind: coined}
    - form: "owapo"
      class: part
      field: "Ordinary words"
      gloss: "above"
      concept: above
      source: {kind: coined}
    - form: "keme"
      class: part
      field: "Ordinary words"
      gloss: "below"
      concept: below
      source: {kind: coined}
    - form: "kope"
      class: part
      field: "Ordinary words"
      gloss: "under"
      concept: under
      source: {kind: coined}
    - form: "anen"
      class: part
      field: "Ordinary words"
      gloss: "over"
      concept: over
      source: {kind: coined}
    - form: "alemu"
      class: part
      field: "Ordinary words"
      gloss: "inside"
      concept: inside
      source: {kind: coined}
    - form: "walemu"
      class: part
      field: "Ordinary words"
      gloss: "outside"
      concept: outside
      source: {kind: coined}
    - form: "koki"
      class: part
      field: "Ordinary words"
      gloss: "beyond"
      concept: beyond
      source: {kind: coined}
    - form: "wokalo"
      class: part
      field: "Ordinary words"
      gloss: "before; in front of (spatial)"
      concept: before-spatial
      source: {kind: coined}
    - form: "ketalo"
      class: part
      field: "Ordinary words"
      gloss: "behind"
      concept: behind
      source: {kind: coined}
    - form: "lepane"
      class: n
      field: "Ordinary words"
      gloss: "left (direction)"
      concept: left-direction
      source: {kind: coined}
    - form: "kapane"
      class: n
      field: "Ordinary words"
      gloss: "right (direction)"
      concept: right-direction
      source: {kind: coined}
    - form: "kokasu"
      class: n
      field: "Ordinary words"
      gloss: "center"
      concept: center
      source: {kind: coined}
    - form: "owake"
      class: adv
      field: "Ordinary words"
      gloss: "up"
      concept: up
      source: {kind: coined}
    - form: "olake"
      class: adv
      field: "Ordinary words"
      gloss: "down"
      concept: down
      source: {kind: coined}
    - form: "wokale"
      class: adv
      field: "Ordinary words"
      gloss: "forward"
      concept: forward
      source: {kind: coined}
    - form: "neso"
      class: adv
      field: "Ordinary words"
      gloss: "backward"
      concept: backward
      source: {kind: coined}
    - form: "wanalo"
      class: part
      field: "Ordinary words"
      gloss: "toward"
      concept: toward
      source: {kind: coined}
    - form: "wanalu"
      class: adv
      field: "Ordinary words"
      gloss: "away"
      concept: away
      source: {kind: coined}
    - form: "salape"
      class: part
      field: "Ordinary words"
      gloss: "through"
      concept: through
      source: {kind: coined}
    - form: "kolame"
      class: part
      field: "Ordinary words"
      gloss: "across"
      concept: across
      source: {kind: coined}
    - form: "nilope"
      class: part
      field: "Ordinary words"
      gloss: "around"
      concept: around
      source: {kind: coined}
    - form: "alun"
      class: part
      field: "Ordinary words"
      gloss: "in"
      concept: in
      source: {kind: coined}
    - form: "owalun"
      class: part
      field: "Ordinary words"
      gloss: "on"
      concept: "on"
      source: {kind: coined}
    - form: "anol"
      class: part
      field: "Ordinary words"
      gloss: "at"
      concept: at
      source: {kind: coined}
    - form: "leke"
      class: part
      field: "Ordinary words"
      gloss: "from"
      concept: from
      source: {kind: coined}
    - form: "wana"
      class: part
      field: "Ordinary words"
      gloss: "to"
      concept: to
      source: {kind: coined}
    - form: "apele"
      class: n
      field: "Ordinary words"
      gloss: "a place; a location"
      concept: place-noun
      source: {kind: coined}
    - form: "amoto"
      class: n
      field: "Ordinary words"
      gloss: "position"
      concept: position
      source: {kind: coined}
    - form: "wanalan"
      class: n
      field: "Ordinary words"
      gloss: "direction"
      concept: direction
      source: {kind: coined}
    - form: "lakelan"
      class: n
      field: "Ordinary words"
      gloss: "distance"
      concept: distance
      source: {kind: coined}
    - form: "tepelu"
      class: n
      field: "Ordinary words"
      gloss: "time"
      concept: time
      source: {kind: coined}
    - form: "ketasel"
      class: n
      field: "Ordinary words"
      gloss: "moment"
      concept: moment
      source: {kind: coined}
    - form: "lekanal"
      class: n
      field: "Ordinary words"
      gloss: "day"
      concept: day
      source: {kind: coined}
    - form: "olenal"
      class: n
      field: "Ordinary words"
      gloss: "night"
      concept: night
      source: {kind: coined}
    - form: "tosala"
      class: n
      field: "Ordinary words"
      gloss: "morning"
      concept: morning
      source: {kind: coined}
    - form: "lekamu"
      class: n
      field: "Ordinary words"
      gloss: "noon"
      concept: noon
      source: {kind: coined}
    - form: "panol"
      class: n
      field: "Ordinary words"
      gloss: "evening"
      concept: evening
      source: {kind: coined}
    - form: "walon"
      class: n
      field: "Ordinary words"
      gloss: "midnight"
      concept: midnight
      source: {kind: coined}
    - form: "isula"
      class: adv
      field: "Ordinary words"
      gloss: "now"
      concept: now
      source: {kind: coined}
    - form: "ilula"
      class: adv
      field: "Ordinary words"
      gloss: "then"
      concept: then
      source: {kind: coined}
    - form: "solol"
      class: adv
      field: "Ordinary words"
      gloss: "today"
      concept: today
      source: {kind: coined}
    - form: "wekal"
      class: adv
      field: "Ordinary words"
      gloss: "yesterday"
      concept: yesterday
      source: {kind: coined}
    - form: "mewa"
      class: adv
      field: "Ordinary words"
      gloss: "tomorrow"
      concept: tomorrow
      source: {kind: coined}
    - form: "wokalan"
      class: n
      field: "Ordinary words"
      gloss: "past"
      concept: past
      source: {kind: coined}
    - form: "isulan"
      class: n
      field: "Ordinary words"
      gloss: "present"
      concept: present
      source: {kind: coined}
    - form: "ketalan"
      class: n
      field: "Ordinary words"
      gloss: "future"
      concept: future
      source: {kind: coined}
    - form: "wokalu"
      class: part
      field: "Ordinary words"
      gloss: "before (temporal)"
      concept: before-time
      source: {kind: coined}
    - form: "ketalu"
      class: part
      field: "Ordinary words"
      gloss: "after"
      concept: after
      source: {kind: coined}
    - form: "lemolo"
      class: part
      field: "Ordinary words"
      gloss: "during"
      concept: during
      source: {kind: coined}
    - form: "lemoli"
      class: conj
      field: "Ordinary words"
      gloss: "while"
      concept: while
      source: {kind: coined}
    - form: "wanaku"
      class: part
      field: "Ordinary words"
      gloss: "until"
      concept: until
      source: {kind: coined}
    - form: "walaku"
      class: part
      field: "Ordinary words"
      gloss: "since a time"
      concept: since-time
      source: {kind: coined}
    - form: "sufi"
      class: adv
      field: "Ordinary words"
      gloss: "always"
      concept: always
      source: {kind: coined}
    - form: "lule"
      class: adv
      field: "Ordinary words"
      gloss: "often"
      concept: often
      source: {kind: coined}
    - form: "peyel"
      class: adv
      field: "Ordinary words"
      gloss: "sometimes"
      concept: sometimes
      source: {kind: coined}
    - form: "losi"
      class: adv
      field: "Ordinary words"
      gloss: "rarely"
      concept: rarely
      source: {kind: coined}
    - form: "kakal"
      class: adv
      field: "Ordinary words"
      gloss: "never"
      concept: never
      source: {kind: coined}
    - form: "lasenen"
      class: adj
      field: "Ordinary words"
      gloss: "lasting a long time"
      concept: long-duration
      source: {kind: coined}
    - form: "witalan"
      class: adj
      field: "Ordinary words"
      gloss: "lasting a short time"
      concept: short-duration
      source: {kind: coined}
    - form: "anome"
      class: adj
      field: "Ordinary words"
      gloss: "brief in duration"
      concept: brief-duration
      source: {kind: coined}
    - form: "tonel"
      class: adj
      field: "Ordinary words"
      gloss: "lasting; continuing for a sustained time"
      concept: lasting-duration
      source: {kind: coined}
    - form: "wepeta"
      class: adv
      field: "Ordinary words"
      gloss: "again"
      concept: again
      source: {kind: coined}
    - form: "wolomel"
      class: adv
      field: "Ordinary words"
      gloss: "once"
      concept: once
      source: {kind: coined}
    - form: "kapumel"
      class: adv
      field: "Ordinary words"
      gloss: "twice"
      concept: twice
      source: {kind: coined}
    - form: "lasan"
      class: adv
      field: "Ordinary words"
      gloss: "repeatedly"
      concept: repeatedly
      source: {kind: coined}
    - form: "kolawa"
      class: adv
      field: "Ordinary words"
      gloss: "already"
      concept: already
      source: {kind: coined}
    - form: "lemopa"
      class: adv
      field: "Ordinary words"
      gloss: "still"
      concept: still
      source: {kind: coined}
    - form: "sepaka"
      class: adv
      field: "Ordinary words"
      gloss: "yet"
      concept: yet
      source: {kind: coined}
    - form: "lulon"
      class: adv
      field: "Ordinary words"
      gloss: "soon"
      concept: soon
      source: {kind: coined}
    - form: "lotul"
      class: adv
      field: "Ordinary words"
      gloss: "later"
      concept: later
      source: {kind: coined}
    - form: "laro"
      class: adv
      field: "Ordinary words"
      gloss: "early"
      concept: early
      source: {kind: coined}
    - form: "seto"
      class: adv
      field: "Ordinary words"
      gloss: "late"
      concept: late
      source: {kind: coined}
    - form: "samosil"
      class: adj
      field: "Ordinary words"
      gloss: "next"
      concept: next
      source: {kind: coined}
    - form: "sonesal"
      class: adj
      field: "Ordinary words"
      gloss: "last"
      concept: last
      source: {kind: coined}
    - form: "semol"
      class: adv
      field: "Ordinary words"
      gloss: "finally"
      concept: finally
      source: {kind: coined}
    - form: "kaluwen"
      class: n
      field: "Ordinary words"
      gloss: "season"
      concept: season
      source: {kind: coined}
    - form: "taluwen"
      class: n
      field: "Ordinary words"
      gloss: "year"
      concept: year
      source: {kind: coined}
    - form: "malorel"
      class: n
      field: "Ordinary words"
      gloss: "dawn"
      concept: dawn
      source: {kind: coined}
    - form: "yonasal"
      class: n
      field: "Ordinary words"
      gloss: "dusk"
      concept: dusk
      source: {kind: coined}
    - form: "weko"
      class: pron
      field: "Ordinary words"
      gloss: "I; me (the speaker)"
      concept: i
      source: {kind: coined}
    - form: "pekilo"
      class: pron
      field: "Ordinary words"
      gloss: "my; mine (possession by the speaker)"
      concept: my
      source: {kind: coined}
    - form: "somi"
      class: pron
      field: "Ordinary words"
      gloss: "you; the person spoken to"
      concept: you-reference
      source: {kind: coined}
    - form: "tumalo"
      class: pron
      field: "Ordinary words"
      gloss: "your; yours (possession by the addressee)"
      concept: your
      source: {kind: coined}
    - form: "kesi"
      class: pron
      field: "Ordinary words"
      gloss: "he; she; it"
      concept: [he, she, it]
      source: {kind: coined}
    - form: "kesin"
      class: pron
      field: "Ordinary words"
      gloss: "they"
      concept: they
      source: {kind: coined}
    - form: "wesi"
      class: pron
      field: "Ordinary words"
      gloss: "we; us (the speaker and others)"
      concept: we
      source: {kind: coined}
    - form: "wesipe"
      class: pron
      field: "Ordinary words"
      gloss: "our; ours (possession by the speaker and others)"
      concept: our
      source: {kind: coined}
    - form: "isen"
      class: dem
      field: "Ordinary words"
      gloss: "this"
      concept: this
      source: {kind: coined}
    - form: "ilal"
      class: dem
      field: "Ordinary words"
      gloss: "that"
      concept: that
      source: {kind: coined}
    - form: "isan"
      class: dem
      field: "Ordinary words"
      gloss: "these"
      concept: these
      source: {kind: coined}
    - form: "ilan"
      class: dem
      field: "Ordinary words"
      gloss: "those"
      concept: those
      source: {kind: coined}
    - form: "lenal"
      class: pron
      field: "Ordinary words"
      gloss: "someone"
      concept: someone
      source: {kind: coined}
    - form: "siko"
      class: pron
      field: "Ordinary words"
      gloss: "anyone"
      concept: anyone
      source: {kind: coined}
    - form: "sopul"
      class: pron
      field: "Ordinary words"
      gloss: "everyone"
      concept: everyone
      source: {kind: coined}
    - form: "nolelo"
      class: pron
      field: "Ordinary words"
      gloss: "no one"
      concept: no-one
      source: {kind: coined}
    - form: "funa"
      class: pron
      field: "Ordinary words"
      gloss: "something"
      concept: something
      source: {kind: coined}
    - form: "lelol"
      class: pron
      field: "Ordinary words"
      gloss: "anything"
      concept: anything
      source: {kind: coined}
    - form: "lase"
      class: pron
      field: "Ordinary words"
      gloss: "everything"
      concept: everything
      source: {kind: coined}
    - form: "elapo"
      class: pron
      field: "Ordinary words"
      gloss: "self; oneself"
      concept: self
      source: {kind: coined}
    - form: "ewape"
      class: adj
      field: "Ordinary words"
      gloss: "other"
      concept: other
      source: {kind: coined}
    - form: "ewapi"
      class: adj
      field: "Ordinary words"
      gloss: "another"
      concept: another
      source: {kind: coined}
    - form: "lanil"
      class: adj
      field: "Ordinary words"
      gloss: "same"
      concept: same
      source: {kind: coined}
    - form: "ewapol"
      class: adj
      field: "Ordinary words"
      gloss: "different"
      concept: different
      source: {kind: coined}
    - form: "sakel"
      class: pron
      field: "Ordinary words"
      gloss: "who? (asks which person)"
      concept: question-who
      source: {kind: coined}
    - form: "unol"
      class: pron
      field: "Ordinary words"
      gloss: "what? (asks which thing)"
      concept: question-what
      source: {kind: coined}
    - form: "sakil"
      class: pron
      field: "Ordinary words"
      gloss: "which? (asks which one of several)"
      concept: question-which
      source: {kind: coined}
    - form: "sakal"
      class: adv
      field: "Ordinary words"
      gloss: "where? (asks the place)"
      concept: question-where
      source: {kind: coined}
    - form: "sakola"
      class: adv
      field: "Ordinary words"
      gloss: "when? (asks the time)"
      concept: question-when
      source: {kind: coined}
    - form: "sakopa"
      class: adv
      field: "Ordinary words"
      gloss: "why? (asks the reason)"
      concept: question-why
      source: {kind: coined}
    - form: "sakeno"
      class: adv
      field: "Ordinary words"
      gloss: "how? (asks the manner)"
      concept: question-how
      source: {kind: coined}
    - form: "sakama"
      class: pron
      field: "Ordinary words"
      gloss: "how many, how much? (asks the number or the amount)"
      concept: [question-how-many, question-how-much]
      source: {kind: coined}
    - form: "sakelan"
      class: pron
      field: "Ordinary words"
      gloss: "whose? (asks the owner)"
      concept: question-whose
      source: {kind: coined}
    - form: "laka"
      class: pron
      field: "Ordinary words"
      gloss: "to whom? (asks the receiver)"
      concept: question-to-whom
      source: {kind: coined}
    - form: "keso"
      class: adv
      field: "Ordinary words"
      gloss: "from where? (asks the source or origin)"
      concept: question-from-where
      source: {kind: coined}
    - form: "laso"
      class: adv
      field: "Ordinary words"
      gloss: "for what purpose? (asks the aim)"
      concept: question-for-what-purpose
      source: {kind: coined}
    - form: "kefa"
      class: part
      field: "Ordinary words"
      gloss: "marks a question answered with yes or no"
      concept: question-polar
      source: {kind: coined}
    - form: "kalepa"
      class: call
      field: "Ordinary words"
      gloss: "Could you explain?"
      concept: question-clarification
      source: {kind: coined}
    - form: "yewa"
      class: call
      field: "Ordinary words"
      gloss: "yes"
      concept: "yes"
      source: {kind: coined}
    - form: "kelol"
      class: call
      field: "Ordinary words"
      gloss: "no"
      concept: "no"
      source: {kind: coined}
    - form: "nulo"
      class: part
      field: "Ordinary words"
      gloss: "not"
      concept: not
      source: {kind: coined}
    - form: "metalo"
      class: adj
      field: "Ordinary words"
      gloss: "true"
      concept: "true"
      source: {kind: coined}
    - form: "kolemo"
      class: adj
      field: "Ordinary words"
      gloss: "false"
      concept: "false"
      source: {kind: coined}
    - form: "metalon"
      class: n
      field: "Ordinary words"
      gloss: "truth"
      concept: truth
      source: {kind: coined}
    - form: "seke"
      class: n
      field: "Ordinary words"
      gloss: "a lie; an intentionally deceptive statement"
      concept: lie-noun
      source: {kind: coined}
    - form: "kesol"
      class: adv
      field: "Ordinary words"
      gloss: "really, truly, genuinely"
      concept: sincerity
      source: {kind: coined}
    - form: "ese"
      class: adv
      field: "Ordinary words"
      gloss: "indeed"
      concept: indeed
      source: {kind: coined}
    - form: "akol"
      class: adv
      field: "Ordinary words"
      gloss: "certainly"
      concept: certainly
      source: {kind: coined}
    - form: "sanu"
      class: adv
      field: "Ordinary words"
      gloss: "perhaps"
      concept: perhaps
      source: {kind: coined}
    - form: "asel"
      class: adv
      field: "Ordinary words"
      gloss: "probably"
      concept: probably
      source: {kind: coined}
    - form: "lilu"
      class: adv
      field: "Ordinary words"
      gloss: "probably not"
      concept: unlikely
      source: {kind: coined}
    - form: "metalul"
      class: adj
      field: "Ordinary words"
      gloss: "sure"
      concept: certain
      source: {kind: coined}
    - form: "tese"
      class: adj
      field: "Ordinary words"
      gloss: "uncertain"
      concept: uncertain
      source: {kind: coined}
    - form: "raso"
      class: adv
      field: "Ordinary words"
      gloss: "apparently"
      concept: apparently
      source: {kind: coined}
    - form: "sokel"
      class: adv
      field: "Ordinary words"
      gloss: "supposedly"
      concept: supposedly
      source: {kind: coined}
    - form: "salel"
      class: adv
      field: "Ordinary words"
      gloss: "actually"
      concept: in-fact
      source: {kind: coined}
    - form: "tasela"
      class: v
      field: "Ordinary words"
      gloss: "to doubt"
      concept: doubt-verb
      source: {kind: coined}
    - form: "onu"
      class: v
      field: "Ordinary words"
      gloss: "to suspect"
      concept: suspect
      source: {kind: coined}
    - form: "olepa"
      class: v
      field: "Ordinary words"
      gloss: "to guess"
      concept: guess-verb
      source: {kind: coined}
    - form: "ketamo"
      class: v
      field: "Ordinary words"
      gloss: "to assume"
      concept: assume-verb
      source: {kind: coined}
    - form: "sene"
      class: adj
      field: "Ordinary words"
      gloss: "correct"
      concept: correct
      source: {kind: coined}
    - form: "solimol"
      class: adj
      field: "Ordinary words"
      gloss: "incorrect"
      concept: incorrect
      source: {kind: coined}
    - form: "kakol"
      class: v
      field: "Ordinary words"
      gloss: "to disagree"
      concept: disagree
      source: {kind: coined}
    - form: "oman"
      class: n
      field: "Ordinary words"
      gloss: "a falsehood; a false claim, whether intentional or mistaken"
      concept: falsehood
      source: {kind: coined}
    - form: "kemi"
      class: conj
      field: "Ordinary words"
      gloss: "and"
      concept: and
      source: {kind: coined}
    - form: "limal"
      class: conj
      field: "Ordinary words"
      gloss: "or"
      concept: or
      source: {kind: coined}
    - form: "tamesi"
      class: conj
      field: "Ordinary words"
      gloss: "but"
      concept: but
      source: {kind: coined}
    - form: "ponal"
      class: conj
      field: "Ordinary words"
      gloss: "nor"
      concept: nor
      source: {kind: coined}
    - form: "walapi"
      class: conj
      field: "Ordinary words"
      gloss: "because"
      concept: because
      source: {kind: coined}
    - form: "wanapi"
      class: conj
      field: "Ordinary words"
      gloss: "therefore"
      concept: therefore
      source: {kind: coined}
    - form: "aleme"
      class: conj
      field: "Ordinary words"
      gloss: "if"
      concept: if
      source: {kind: coined}
    - form: "sesan"
      class: conj
      field: "Ordinary words"
      gloss: "then, in a condition and its consequence"
      concept: then-conditional
      source: {kind: coined}
    - form: "yeme"
      class: conj
      field: "Ordinary words"
      gloss: "unless"
      concept: unless
      source: {kind: coined}
    - form: "enal"
      class: conj
      field: "Ordinary words"
      gloss: "otherwise"
      concept: otherwise
      source: {kind: coined}
    - form: "talemal"
      class: conj
      field: "Ordinary words"
      gloss: "although"
      concept: although
      source: {kind: coined}
    - form: "talepa"
      class: conj
      field: "Ordinary words"
      gloss: "however"
      concept: however
      source: {kind: coined}
    - form: "osul"
      class: conj
      field: "Ordinary words"
      gloss: "nevertheless"
      concept: nevertheless
      source: {kind: coined}
    - form: "talepo"
      class: part
      field: "Ordinary words"
      gloss: "despite"
      concept: despite
      source: {kind: coined}
    - form: "namo"
      class: part
      field: "Ordinary words"
      gloss: "instead"
      concept: instead
      source: {kind: coined}
    - form: "wanapo"
      class: part
      field: "Ordinary words"
      gloss: "for; in order to; so that (purpose)"
      concept: for-purpose
      source: {kind: coined}
    - form: "maso"
      class: part
      field: "Ordinary words"
      gloss: "like"
      concept: like
      source: {kind: coined}
    - form: "lakal"
      class: part
      field: "Ordinary words"
      gloss: "unlike"
      concept: unlike
      source: {kind: coined}
    - form: "lanipe"
      class: part
      field: "Ordinary words"
      gloss: "as"
      concept: as
      source: {kind: coined}
    - form: "tolepa"
      class: part
      field: "Ordinary words"
      gloss: "than"
      concept: than
      source: {kind: coined}
    - form: "neke"
      class: conj
      field: "Ordinary words"
      gloss: "whether"
      concept: whether
      source: {kind: coined}
    - form: "sone"
      class: conj
      field: "Ordinary words"
      gloss: "that is"
      concept: that-is
      source: {kind: coined}
    - form: "fosol"
      class: conj
      field: "Ordinary words"
      gloss: "namely"
      concept: namely
      source: {kind: coined}
    - form: "mekin"
      class: conj
      field: "Ordinary words"
      gloss: "for example"
      concept: for-example
      source: {kind: coined}
    - form: "nolepa"
      class: part
      field: "Ordinary words"
      gloss: "except"
      concept: except
      source: {kind: coined}
    - form: "woloka"
      class: adv
      field: "Ordinary words"
      gloss: "only"
      concept: only
      source: {kind: coined}
    - form: "iwepa"
      class: adv
      field: "Ordinary words"
      gloss: "even"
      concept: even
      source: {kind: coined}
    - form: "nolu"
      class: adv
      field: "Ordinary words"
      gloss: "also"
      concept: also
      source: {kind: coined}
    - form: "semel"
      class: adv
      field: "Ordinary words"
      gloss: "especially"
      concept: especially
      source: {kind: coined}
    - form: "molan"
      class: adj
      field: "Ordinary words"
      gloss: "big"
      concept: big
      source: {kind: coined}
    - form: "sipan"
      class: adj
      field: "Ordinary words"
      gloss: "small"
      concept: small
      source: {kind: coined}
    - form: "lorewu"
      class: adj
      field: "Ordinary words"
      gloss: "tiny"
      concept: tiny
      source: {kind: coined}
    - form: "esu"
      class: adj
      field: "Ordinary words"
      gloss: "huge"
      concept: huge
      source: {kind: coined}
    - form: "lakelo"
      class: adj
      field: "Ordinary words"
      gloss: "long in spatial length"
      concept: long
      source: {kind: coined}
    - form: "sipalo"
      class: adj
      field: "Ordinary words"
      gloss: "short in spatial length"
      concept: short
      source: {kind: coined}
    - form: "olapu"
      class: adj
      field: "Ordinary words"
      gloss: "low"
      concept: low
      source: {kind: coined}
    - form: "nikal"
      class: adj
      field: "Ordinary words"
      gloss: "tall"
      concept: tall
      source: {kind: coined}
    - form: "molapen"
      class: adj
      field: "Ordinary words"
      gloss: "wide"
      concept: wide
      source: {kind: coined}
    - form: "sipapen"
      class: adj
      field: "Ordinary words"
      gloss: "narrow"
      concept: narrow
      source: {kind: coined}
    - form: "towelu"
      class: adj
      field: "Ordinary words"
      gloss: "heavy"
      concept: heavy
      source: {kind: coined}
    - form: "lewipa"
      class: adj
      field: "Ordinary words"
      gloss: "light in weight"
      concept: light-weight
      source: {kind: coined}
    - form: "kesapon"
      class: adj
      field: "Ordinary words"
      gloss: "new"
      concept: new
      source: {kind: coined}
    - form: "temalon"
      class: adj
      field: "Ordinary words"
      gloss: "old; not new"
      concept: old-object
      source: {kind: coined}
    - form: "pelokal"
      class: adj
      field: "Ordinary words"
      gloss: "fast"
      concept: fast
      source: {kind: coined}
    - form: "pelonal"
      class: adj
      field: "Ordinary words"
      gloss: "slow"
      concept: slow
      source: {kind: coined}
    - form: "lenapo"
      class: adj
      field: "Ordinary words"
      gloss: "easy"
      concept: easy
      source: {kind: coined}
    - form: "kolepin"
      class: adj
      field: "Ordinary words"
      gloss: "difficult"
      concept: difficult
      source: {kind: coined}
    - form: "leson"
      class: adj
      field: "Ordinary words"
      gloss: "good"
      concept: good
      source: {kind: coined}
    - form: "lanolo"
      class: adj
      field: "Ordinary words"
      gloss: "bad"
      concept: bad
      source: {kind: coined}
    - form: "lesopen"
      class: adj
      field: "Ordinary words"
      gloss: "better"
      concept: better
      source: {kind: coined}
    - form: "kolupen"
      class: adj
      field: "Ordinary words"
      gloss: "worse"
      concept: worse
      source: {kind: coined}
    - form: "mekosel"
      class: adj
      field: "Ordinary words"
      gloss: "best"
      concept: best
      source: {kind: coined}
    - form: "mepeso"
      class: adj
      field: "Ordinary words"
      gloss: "worst"
      concept: worst
      source: {kind: coined}
    - form: "molukal"
      class: adj
      field: "Ordinary words"
      gloss: "important"
      concept: important
      source: {kind: coined}
    - form: "sipakal"
      class: adj
      field: "Ordinary words"
      gloss: "trivial"
      concept: trivial
      source: {kind: coined}
    - form: "kasepal"
      class: adj
      field: "Ordinary words"
      gloss: "necessary"
      concept: necessary
      source: {kind: coined}
    - form: "taponal"
      class: adj
      field: "Ordinary words"
      gloss: "valuable"
      concept: valuable
      source: {kind: coined}
    - form: "taponol"
      class: adj
      field: "Ordinary words"
      gloss: "worthless"
      concept: worthless
      source: {kind: coined}
    - form: "asakel"
      class: adj
      field: "Ordinary words"
      gloss: "useful"
      concept: useful
      source: {kind: coined}
    - form: "lasi"
      class: adj
      field: "Ordinary words"
      gloss: "useless"
      concept: useless
      source: {kind: coined}
    - form: "polakal"
      class: adj
      field: "Ordinary words"
      gloss: "broken"
      concept: broken
      source: {kind: coined}
    - form: "aroten"
      class: adj
      field: "Ordinary words"
      gloss: "complete"
      concept: complete
      source: {kind: coined}
    - form: "kalunan"
      class: adj
      field: "Ordinary words"
      gloss: "incomplete"
      concept: incomplete
      source: {kind: coined}
    - form: "moso"
      class: adj
      field: "Ordinary words"
      gloss: "honest"
      concept: honest
      source: {kind: coined}
    - form: "lolesil"
      class: adj
      field: "Ordinary words"
      gloss: "dishonest"
      concept: dishonest
      source: {kind: coined}
    - form: "moluka"
      class: adv
      field: "Ordinary words"
      gloss: "very"
      concept: very
      source: {kind: coined}
    - form: "fome"
      class: adv
      field: "Ordinary words"
      gloss: "extremely"
      concept: extremely
      source: {kind: coined}
    - form: "solun"
      class: adv
      field: "Ordinary words"
      gloss: "somewhat"
      concept: somewhat
      source: {kind: coined}
    - form: "lamo"
      class: adv
      field: "Ordinary words"
      gloss: "slightly"
      concept: slightly
      source: {kind: coined}
    - form: "alol"
      class: adv
      field: "Ordinary words"
      gloss: "barely"
      concept: barely
      source: {kind: coined}
    - form: "lepo"
      class: adv
      field: "Ordinary words"
      gloss: "too much"
      concept: too-much
      source: {kind: coined}
    - form: "solu"
      class: adv
      field: "Ordinary words"
      gloss: "too little"
      concept: too-little
      source: {kind: coined}
    - form: "lanilo"
      class: adj
      field: "Ordinary words"
      gloss: "similar"
      concept: similar
      source: {kind: coined}
    - form: "kolapa"
      class: adj
      field: "Ordinary words"
      gloss: "opposite"
      concept: opposite
      source: {kind: coined}
    - form: "okemo"
      class: v
      field: "Ordinary words"
      gloss: "to be able; can"
      concept: can
      source: {kind: coined}
    - form: "ketonol"
      class: v
      field: "Ordinary words"
      gloss: "to be unable; cannot"
      concept: cannot
      source: {kind: coined}
    - form: "lolel"
      class: adj
      field: "Ordinary words"
      gloss: "possible"
      concept: possible
      source: {kind: coined}
    - form: "sunelu"
      class: adj
      field: "Ordinary words"
      gloss: "impossible"
      concept: impossible
      source: {kind: coined}
    - form: "lenapa"
      class: v
      field: "Ordinary words"
      gloss: "to be permitted; may"
      concept: may-permission
      source: {kind: coined}
    - form: "keke"
      class: v
      field: "Ordinary words"
      gloss: "to be possible; might"
      concept: might-possibility
      source: {kind: coined}
    - form: "kelulo"
      class: v
      field: "Ordinary words"
      gloss: "to have to; must"
      concept: must
      source: {kind: coined}
    - form: "leluto"
      class: v
      field: "Ordinary words"
      gloss: "to be forbidden; must not"
      concept: must-not
      source: {kind: coined}
    - form: "pefelo"
      class: v
      field: "Ordinary words"
      gloss: "to be bound; should"
      concept: ought
      source: {kind: coined}
    - form: "nelota"
      class: adj
      field: "Ordinary words"
      gloss: "required"
      concept: required
      source: {kind: coined}
    - form: "unalel"
      class: adj
      field: "Ordinary words"
      gloss: "optional"
      concept: optional
      source: {kind: coined}
    - form: "lawa"
      class: adj
      field: "Ordinary words"
      gloss: "allowed"
      concept: allowed
      source: {kind: coined}
    - form: "siweken"
      class: adj
      field: "Ordinary words"
      gloss: "forbidden"
      concept: forbidden
      source: {kind: coined}
    - form: "lomuton"
      class: v
      field: "Ordinary words"
      gloss: "to permit"
      concept: permit
      source: {kind: coined}
    - form: "lenapol"
      class: v
      field: "Ordinary words"
      gloss: "to prohibit"
      concept: prohibit
      source: {kind: coined}
    - form: "lapelo"
      class: adj
      field: "Ordinary words"
      gloss: "free to act; unconstrained"
      concept: free
      source: {kind: coined}
    - form: "meselal"
      class: adj
      field: "Ordinary words"
      gloss: "constrained in action; not free to act"
      concept: constrained
      source: {kind: coined}
    - form: "lasalel"
      class: adj
      field: "Ordinary words"
      gloss: "willing"
      concept: willing
      source: {kind: coined}
    - form: "lalawa"
      class: adj
      field: "Ordinary words"
      gloss: "unwilling"
      concept: unwilling
      source: {kind: coined}
    - form: "telo"
      class: adj
      field: "Ordinary words"
      gloss: "intended"
      concept: intended
      source: {kind: coined}
    - form: "komanel"
      class: adj
      field: "Ordinary words"
      gloss: "accidental"
      concept: accidental
      source: {kind: coined}
    - form: "lelekon"
      class: n
      field: "Kin and people"
      gloss: "person"
      concept: person
      source: {kind: coined}
    - form: "loneko"
      class: n
      field: "Kin and people"
      gloss: "people"
      concept: people
      source: {kind: coined}
    - form: "lelonu"
      class: n
      field: "Kin and people"
      gloss: "human"
      concept: human
      source: {kind: coined}
    - form: "puken"
      class: n
      field: "Kin and people"
      gloss: "man"
      concept: man
      source: {kind: coined}
    - form: "lelo"
      class: n
      field: "Kin and people"
      gloss: "woman"
      concept: woman
      source: {kind: coined}
    - form: "lewapen"
      class: n
      field: "Kin and people"
      gloss: "adult"
      concept: adult
      source: {kind: coined}
    - form: "temalen"
      class: n
      field: "Kin and people"
      gloss: "elder"
      concept: elder
      source: {kind: coined}
    - form: "lewanu"
      class: n
      field: "Kin and people"
      gloss: "individual"
      concept: individual
      source: {kind: coined}
    - form: "selato"
      class: n
      field: "Kin and people"
      gloss: "group"
      concept: group
      source: {kind: coined}
    - form: "wanil"
      class: n
      field: "Kin and people"
      gloss: "crowd"
      concept: crowd
      source: {kind: coined}
    - form: "uteliwe"
      class: n
      field: "Kin and people"
      gloss: "clan"
      concept: clan
      built: ["uteli", "-we"]
      source: {kind: coined}
    - form: "anene"
      class: n
      field: "Kin and people"
      gloss: "tribe"
      concept: tribe
      source: {kind: coined}
    - form: "lala"
      class: n
      field: "Kin and people"
      gloss: "community"
      concept: community
      source: {kind: coined}
    - form: "kalumen"
      class: n
      field: "Kin and people"
      gloss: "ruler"
      concept: ruler
      source: {kind: coined}
    - form: "kemolan"
      class: n
      field: "Kin and people"
      gloss: "worker"
      concept: worker
      source: {kind: coined}
    - form: "peno"
      class: n
      field: "Kin and people"
      gloss: "artisan"
      concept: artisan
      source: {kind: coined}
    - form: "tapulou"
      class: n
      field: "Kin and people"
      gloss: "merchant"
      concept: merchant
      built: ["tapuli", "-ou"]
      source: {kind: coined}
    - form: "olil"
      class: n
      field: "Kin and people"
      gloss: "name"
      concept: name-noun
      source: {kind: coined}
    - form: "konu"
      class: n
      field: "Kin and people"
      gloss: "title"
      concept: title
      source: {kind: coined}
    - form: "apelan"
      class: n
      field: "Kin and people"
      gloss: "rank"
      concept: rank
      source: {kind: coined}
    - form: "kelawa"
      class: n
      field: "Kin and people"
      gloss: "custom"
      concept: custom
      source: {kind: coined}
    - form: "minan"
      class: n
      field: "Kin and people"
      gloss: "tradition"
      concept: tradition
      source: {kind: coined}
    - form: "lasolu"
      class: n
      field: "Kin and people"
      gloss: "law"
      concept: law
      source: {kind: coined}
    - form: "lasopa"
      class: n
      field: "Kin and people"
      gloss: "rule"
      concept: rule
      source: {kind: coined}
    - form: "lasoma"
      class: n
      field: "Kin and people"
      gloss: "order"
      concept: order-noun
      source: {kind: coined}
    - form: "lasokal"
      class: n
      field: "Kin and people"
      gloss: "command"
      concept: command-noun
      source: {kind: coined}
    - form: "rakalen"
      class: n
      field: "Kin and people"
      gloss: "obedience"
      concept: obedience
      source: {kind: coined}
    - form: "semalal"
      class: n
      field: "Kin and people"
      gloss: "justice"
      concept: justice
      source: {kind: coined}
    - form: "lewofo"
      class: n
      field: "Kin and people"
      gloss: "injustice"
      concept: injustice
      source: {kind: coined}
    - form: "lesoma"
      class: adj
      field: "Kin and people"
      gloss: "right; morally acceptable"
      concept: right-ethical
      source: {kind: coined}
    - form: "kolema"
      class: adj
      field: "Kin and people"
      gloss: "wrong; morally unacceptable"
      concept: wrong-ethical
      source: {kind: coined}
    - form: "nono"
      class: n
      field: "Kin and people"
      gloss: "peace"
      concept: peace
      source: {kind: coined}
    - form: "nifuna"
      class: n
      field: "Kin and people"
      gloss: "war"
      concept: war
      source: {kind: coined}
    - form: "lapelan"
      class: n
      field: "Kin and people"
      gloss: "freedom"
      concept: freedom
      source: {kind: coined}
    - form: "lakon"
      class: n
      field: "Kin and people"
      gloss: "captivity"
      concept: captivity
      source: {kind: coined}
    - form: "apekon"
      class: n
      field: "Kin and people"
      gloss: "gift"
      concept: gift
      source: {kind: coined}
    - form: "tapuli"
      class: n
      field: "Kin and people"
      gloss: "exchange"
      concept: exchange-noun
      source: {kind: coined}
    - form: "oye"
      class: n
      field: "Kin and people"
      gloss: "debt"
      concept: debt
      source: {kind: coined}
    - form: "taponan"
      class: n
      field: "Kin and people"
      gloss: "wealth"
      concept: wealth
      source: {kind: coined}
    - form: "samo"
      class: n
      field: "Kin and people"
      gloss: "poverty"
      concept: poverty
      source: {kind: coined}
    - form: "owalan"
      class: n
      field: "Kin and people"
      gloss: "property"
      concept: property
      source: {kind: coined}
    - form: "nasomi"
      class: n
      field: "Kin and people"
      gloss: "ownership"
      concept: ownership
      source: {kind: coined}
    - form: "samu"
      class: n
      field: "Kin and people"
      gloss: "honor"
      concept: honor
      source: {kind: coined}
    - form: "nipalan"
      class: n
      field: "Kin and people"
      gloss: "secret"
      concept: secret
      source: {kind: coined}
    - form: "metaman"
      class: n
      field: "Kin and people"
      gloss: "knowledge"
      concept: knowledge
      source: {kind: coined}
    - form: "ipalu"
      class: n
      field: "Ordinary words"
      gloss: "thing"
      concept: thing
      source: {kind: coined}
    - form: "imalan"
      class: n
      field: "Ordinary words"
      gloss: "being"
      concept: being
      source: {kind: coined}
    - form: "kimalan"
      class: n
      field: "Ordinary words"
      gloss: "life"
      concept: life
      source: {kind: coined}
    - form: "wokalon"
      class: n
      field: "Ordinary words"
      gloss: "origin"
      concept: origin
      source: {kind: coined}
    - form: "letu"
      class: n
      field: "Ordinary words"
      gloss: "beginning"
      concept: beginning
      source: {kind: coined}
    - form: "ketanal"
      class: n
      field: "Ordinary words"
      gloss: "end"
      concept: end-noun
      source: {kind: coined}
    - form: "kokefil"
      class: n
      field: "Ordinary words"
      gloss: "completion"
      concept: completion
      source: {kind: coined}
    - form: "wenomal"
      class: n
      field: "Ordinary words"
      gloss: "change"
      concept: change-noun
      source: {kind: coined}
    - form: "iwenal"
      class: n
      field: "Ordinary words"
      gloss: "transformation"
      concept: transformation
      source: {kind: coined}
    - form: "kapalen"
      class: n
      field: "Ordinary words"
      gloss: "part"
      concept: part
      source: {kind: coined}
    - form: "walapan"
      class: n
      field: "Ordinary words"
      gloss: "cause"
      concept: cause
      source: {kind: coined}
    - form: "wanapan"
      class: n
      field: "Ordinary words"
      gloss: "effect"
      concept: effect
      source: {kind: coined}
    - form: "walapal"
      class: n
      field: "Ordinary words"
      gloss: "reason"
      concept: reason
      source: {kind: coined}
    - form: "wanapol"
      class: n
      field: "Ordinary words"
      gloss: "purpose"
      concept: purpose
      source: {kind: coined}
    - form: "kakan"
      class: n
      field: "Ordinary words"
      gloss: "kind"
      concept: kind
      source: {kind: coined}
    - form: "lanema"
      class: adj
      field: "Ordinary words"
      gloss: "real"
      concept: real
      source: {kind: coined}
    - form: "nakase"
      class: adj
      field: "Ordinary words"
      gloss: "unreal"
      concept: unreal
      source: {kind: coined}
    - form: "mesoto"
      class: adj
      field: "Ordinary words"
      gloss: "natural"
      concept: natural
      source: {kind: coined}
    - form: "lolaka"
      class: adj
      field: "Ordinary words"
      gloss: "unnatural"
      concept: unnatural
      source: {kind: coined}
    - form: "lenapu"
      class: call
      field: "Ordinary words"
      gloss: "Please"
      concept: expression-please
      source: {kind: coined}
    - form: "asela"
      class: call
      field: "Ordinary words"
      gloss: "Thank you"
      concept: expression-thank-you
      source: {kind: coined}
    - form: "nolasel"
      class: call
      field: "Ordinary words"
      gloss: "You’re welcome"
      concept: expression-youre-welcome
      source: {kind: coined}
    - form: "kemelo"
      class: call
      field: "Ordinary words"
      gloss: "Excuse me"
      concept: expression-excuse-me
      source: {kind: coined}
    - form: "kolapan"
      class: call
      field: "Ordinary words"
      gloss: "Sorry"
      concept: expression-sorry
      source: {kind: coined}
    - form: "lesel"
      class: call
      field: "Ordinary words"
      gloss: "Forgive me"
      concept: expression-forgive-me
      source: {kind: coined}
    - form: "olel"
      class: call
      field: "Ordinary words"
      gloss: "Of course"
      concept: of-course
      source: {kind: coined}
    - form: "enatu"
      class: call
      field: "Ordinary words"
      gloss: "Listen"
      concept: expression-listen
      source: {kind: coined}
    - form: "alata"
      class: call
      field: "Ordinary words"
      gloss: "Look"
      concept: expression-look
      source: {kind: coined}
    - form: "latel"
      class: call
      field: "Ordinary words"
      gloss: "Wait"
      concept: expression-wait
      source: {kind: coined}
    - form: "malaki"
      class: call
      field: "Ordinary words"
      gloss: "Come here"
      concept: expression-come-here
      source: {kind: coined}
    - form: "sapon"
      class: call
      field: "Ordinary words"
      gloss: "Go away"
      concept: expression-go-away
      source: {kind: coined}
    - form: "asaka"
      class: call
      field: "Ordinary words"
      gloss: "Help!"
      concept: expression-help
      source: {kind: coined}
    - form: "lipol"
      class: call
      field: "Ordinary words"
      gloss: "Stop!"
      concept: expression-stop
      source: {kind: coined}
    - form: "sakano"
      class: call
      field: "Ordinary words"
      gloss: "What"
      concept: expression-what
      source: {kind: coined}
    - form: "fasol"
      class: call
      field: "Ordinary words"
      gloss: "Pardon"
      concept: expression-pardon
      source: {kind: coined}
    - form: "wepete"
      class: call
      field: "Ordinary words"
      gloss: "Again"
      concept: expression-again
      source: {kind: coined}
    - form: "yome"
      class: call
      field: "Ordinary words"
      gloss: "I understand"
      concept: expression-i-understand
      source: {kind: coined}
    - form: "sesal"
      class: call
      field: "Ordinary words"
      gloss: "I do not understand"
      concept: expression-i-do-not-understand
      source: {kind: coined}
    - form: "milal"
      class: call
      field: "Ordinary words"
      gloss: "What do you mean"
      concept: expression-what-do-you-mean
      source: {kind: coined}
    - form: "mamu"
      class: call
      field: "Ordinary words"
      gloss: "How do you say…"
      concept: expression-how-do-you-say
      source: {kind: coined}
    - form: "lalu"
      class: call
      field: "Ordinary words"
      gloss: "What is this called"
      concept: expression-what-is-this-called
      source: {kind: coined}
    - form: "luka"
      class: call
      field: "Ordinary words"
      gloss: "Really? (conversational surprise or request for confirmation)"
      concept: expression-really
      source: {kind: coined}
    - form: "nolako"
      class: call
      field: "Ordinary words"
      gloss: "not at all (conversational response)"
      concept: expression-not-at-all
      source: {kind: coined}
  names:
    pattern: ["{given}", "{given} of the {line}"]
    given:
      - "yeleli"
      - "lemou"
      - "tiraufe"
      - "arelsa"
      - "toleli"
      - "kelufe"
      - "lemeli"
      - "tirausa"
      - "yelufe"
      - "esemou"
      - "arelou"
      - "owasa"
    line: ["inamo", "kesolu", "wesira", "sapolu", "temalu"]
  elements:
    - {form: selo, position: opening, sense: a sea-road, examples: [selowe, selou]}
    - {form: yelu, position: opening, sense: a star, examples: [yeleli, yelufe, yeluwe]}
    - {form: lemo, position: opening, sense: a swell, examples: [lemou, lemeli, lemowe]}
    - {form: tirau, position: opening, sense: a current, examples: [tiraufe, tirausa]}
    - {form: toli, position: opening, sense: a reef, examples: [toleli, tolarel]}
    - {form: esemo, position: either, sense: a lagoon, examples: [esemou, esemo]}
    - form: arel
      position: either
      sense: an island
      examples: [arelsa, arelou, owarel, tolarel, nekarel]
    - {form: neki, position: opening, sense: a seabird, examples: [nekarel, nekisa]}
    - {form: owa, position: opening, sense: high, examples: [owarel, owasa]}
    - {form: kelu, position: opening, sense: a canoe, examples: [kelufe]}
    - {form: -eli, position: closing, sense: sees, examples: [yeleli, toleli, lemeli]}
    - {form: -ou, position: closing, sense: keeps, examples: [lemou, esemou, arelou]}
    - {form: -sa, position: closing, sense: brings, examples: [arelsa, tirausa, owasa, nekisa]}
    - {form: -fe, position: closing, sense: sails, examples: [tiraufe, kelufe, yelufe]}
    - form: -we
      position: closing
      sense: "the people of it: a people, or a school"
      examples: [selowe, lemowe, yeluwe]
  sounds:
    edges: [{edge: openCluster, sounds: []}, {edge: closeConsonant, sounds: [l, n]}]
    clusters: {max: 2}
  scope:
    cultures: [seloweclt]
    parents: [seloweislnds]
    addresses:
      - lore-seloweclt
      - skill-selowelng
      - place-seloweislnds
      - affiliation-selowe
      - place-owarel
      - being-yeleli
      - doc-seloweadvguide
  tongues:
    - {tag: selowe, meaning: a Selowe name, language: skill-selowelng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - name: selowe
      tongue: selowe
      kind: people
      built: [selo, -we]
      gloss: the people of the sea-roads
    - {name: Sea-Road People, tongue: translation}
    - {name: Selowe Language, tongue: translation}
    - {name: The Selowe Islands, tongue: translation}
    - {name: Selowe Adventurer's Guide, tongue: translation}
    - {name: owarel, tongue: selowe, kind: place, built: [owa, arel], gloss: the high island}
    - {name: tolarel, tongue: selowe, kind: place, built: [toli, arel], gloss: the reef island}
    - {name: esemo, tongue: selowe, kind: place, gloss: the lagoon}
    - {name: nekarel, tongue: selowe, kind: place, built: [neki, arel], gloss: the bird island}
    - name: lemowe
      tongue: selowe
      kind: body
      built: [lemo, -we]
      gloss: the people of the swell
    - name: yeluwe
      tongue: selowe
      kind: body
      built: [yelu, -we]
      gloss: the people of the stars
    - {name: inamo, tongue: selowe, kind: body}
    - {name: kesolu, tongue: selowe, kind: body}
    - {name: wesira, tongue: selowe, kind: body}
    - {name: sapolu, tongue: selowe, kind: body}
    - {name: temalu, tongue: selowe, kind: body}
    - {name: nekisa, tongue: selowe, built: [neki, -sa], gloss: the bird brings}
    - {name: The Turning, tongue: translation}
    - {name: The Bringing Home, tongue: translation}
    - {name: yeleli, tongue: selowe, kind: given, built: [yelu, -eli], gloss: sees the stars}
    - {name: lemou, tongue: selowe, kind: given, built: [lemo, -ou], gloss: keeps the swell}
    - {name: tiraufe, tongue: selowe, kind: given, built: [tirau, -fe], gloss: sails the current}
    - {name: arelsa, tongue: selowe, kind: given, built: [arel, -sa], gloss: brings the island}
    - {name: toleli, tongue: selowe, kind: given, built: [toli, -eli], gloss: sees the reef}
    - {name: kelufe, tongue: selowe, kind: given, built: [kelu, -fe]}
    - {name: lemeli, tongue: selowe, kind: given, built: [lemo, -eli]}
    - {name: tirausa, tongue: selowe, kind: given, built: [tirau, -sa]}
    - {name: yelufe, tongue: selowe, kind: given, built: [yelu, -fe]}
    - {name: esemou, tongue: selowe, kind: given, built: [esemo, -ou]}
    - {name: arelou, tongue: selowe, kind: given, built: [arel, -ou]}
    - {name: owasa, tongue: selowe, kind: given, built: [owa, -sa]}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Selowe (isolate)}}

# terran_analog: "The Chuukic tongues of the central Carolines, with Woleaian as the guide for syllable weight: its open syllables, its two- and three-syllable words, its leading a and e, its light consonants with l the commonest, and its words that close on a vowel or on l or n. Its labialized consonants, its doubled consonants, its long vowels and its ch are left out, its final consonant clusters are left out to keep the words readable, and none of its words, names or places is taken."
---

The Selowe Language is the tongue of the [[lore-seloweclt|Selowe]], the sea-road people of [[place-seloweislnds|the Selowe Islands]]. Fluency measures the range of what a speaker can say in it, from a colony trader's greeting, numbers and the names of goods to the speech of someone raised in a canoe-house and taught a school's roads. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

Every island of the Selowe speaks the same tongue, and every island speaks it a little differently. The people of [[place-owarel|Owarel]], the one high island, say their words slowly and fully. The atoll people clip the last vowel of a word when they are hurried, and the eastern atolls have words for reef fish and lagoon work that Owarel has never needed. A speaker from one end of the islands understands one from the other end at once.

The tongue is related to nothing spoken on the [[place-surtaislnds|Surta-samedra Islands]] or the mainland. The Selowe who sail to the island kings' ports trade in a few dozen words of the port speech and of the colonies' [[skill-vedyarlng|Vedyari]], and a colony factor who wants more than that hires a Selowe who grew up at his quay.

The schools of navigators speak the same tongue as everyone else, and they keep their roads in it. A road is taught as a long recitation of stars, swells, currents and sea marks in order, and a pupil learns it word for word. The words of a road are ordinary words. What a school keeps secret is which words, in which order, make which road.

## How the Selowe Language sounds

The Selowe Language is light and open, full of _l_, with words that end on a vowel or on a soft _l_ or _n_: _arel_ is an island, _esemo_ a lagoon, and _yelusa_ the greeting, a star brought you.

**The vowels.** There are five, _a_, _e_, _i_, _o_ and _u_, each with its plain value from the spelling guide. _a_ and _e_ lead, then _o_, then _i_ and _u_. Two vowels side by side are each said apart, except in the glides _au_ and _ou_: _tirau_, a current, is two syllables, and _lemou_, the name Keeps the Swell, is two.

**The consonants.** _f_, _k_, _l_, _m_, _n_, _p_, _r_, _s_, _t_, _w_ and _y_. _l_ is the commonest by far, then _s_, _k_, _m_ and _n_.

**Clusters.** Two consonants meet only inside a name, where one part ending on a consonant meets another beginning on one, as in _arelsa_. Three never stand together, and no word opens on two.

**Shapes and endings.** A word opens on a vowel or on one consonant. Most words have two or three syllables and names run to three or four. Most words end on a vowel, and the rest close on _l_ or _n_.

**What the Selowe Language leaves out.** It has no _b_, _d_, _g_, _h_, _j_, _v_ or _z_, none of the letter pairs _ch_, _sh_, _th_ or _ng_, no catch, no doubled consonant, no held vowel and no mark. The Vedyari of the colonies, with its breathy stops and its long words, sounds nothing like it.

## Stress

A word of two syllables is stressed on the first, and a longer word on the second-to-last, by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: _arel_ is A-rel, _selowe_ is se-LO-we, _owarel_ is o-WA-rel, and _esemo_ is e-SE-mo. No word needs an accent.

## How a Sentence Goes

A verb has one form, the one the dictionary gives, as in _weko yelu eli_, I see a star, and _wesi yelu eli_, we see a star. A Selowe pronoun is a word of its own: _weko_, I, _somi_, you, _wesi_, we, and _kesin_, they. One word, _kesi_, means he, she or it. A possessive is also a word of its own: _pekilo_, my, _tumalo_, your, and _wesipe_, our. A noun does not change for number: a number word or a plural pronoun says how many, as in _kapun yelu_, two stars. A sentence puts the subject first, then the object, then the verb: _weko yelu eli_, I see a star.

The word for not is _nulo_, and the word for no is _kelol_. _nulo_ stands before the verb: _weko yelu nulo eli_, I do not see a star. A question with a yes or no answer opens with _kefa_: _kefa somi yelu eli_, do you see a star? A question word takes the place of the thing asked and stays where that thing stands: _somi unol eli_, what do you see? The question words are _sakel_, who, _unol_, what, _sakal_, where, _sakola_, when, and _sakopa_, why. The word _walal_ stands before a number and marks it as fourth or later: _walal panemo_, fourth. In a built place name the describing word comes first: _owa_, high, and _arel_, an island, make _owarel_, the high island.

## Script and Literacy

The Selowe Language has no script. A line keeps its counts of fish, mats and debts on knotted cords of coconut fiber, a canoe-house keeps the count of a canoe's voyages in notches cut along a beam, and a school teaches the star ring with a ring of coral stones laid on the floor of its house. None of these writes a word. The schools refuse to let a road be written in any script, and a navigator who lets one be drawn on a colony chart has sold it.

## Greetings {#greetings}

A Selowe greets anyone who has come over the sea with _yelusa_, a star brought you, and the guest answers with the name of the island or port the canoe sailed from. Someone who arrives by an unknown road is asked which star. A navigator answers any question about a road with a lie, as courtesy allows, and nobody presses. A Selowe sees a canoe off with _selofe_, sail the road.

## Naming Traditions {#names}

A child is named by its mother's line at the first new moon after its birth, from the sea or the sky and something done with it. A name is two parts set together: _Yeleli_ is _yelu_, a star, and _-eli_, sees: Sees the Stars. _Lemou_ is _lemo_, a swell, and _-ou_, keeps: Keeps the Swell. Where the first part ends on a vowel and the second begins with one, the first vowel drops, so _toli_ and _-eli_ give _toleli_. Names are the same for men and women. A person is "of" the line of their mother for life, and a navigator is also named for the school that opened them: _Yeleli of the Inamo, of the Yeluwe_.

A line is named for an ancestress, and nobody now knows what most of the line names meant. A school is named with _-we_, the people of it, for the thing its navigators read first: the _Lemowe_ are the people of the swell and the _Yeluwe_ the people of the stars. The whole people are _selowe_, the people of the sea-roads, the same way.

An island is named by what it is: _Owarel_ is _owa_, high, and _arel_, an island, and _Tolarel_ is the reef island. A canoe takes a name of its own when its line launches it, built as a person's name is: _Nekisa_ is The Bird Brings.

### Name elements

**Openings:** the forms _selo_ (sea-road), _yelu_ (star), _lemo_ (swell), _tirau_ (current), _toli_ (reef), _esemo_ (lagoon), _arel_ (island), _neki_ (seabird), _owa_ (high), _kelu_ (canoe)

**Closings:** _-eli_ (sees), _-ou_ (keeps), _-sa_ (brings), _-fe_ (sails), and _-we_ (the people of it) for a people or a school

### Name Lists

**Given names:** Yeleli, Lemou, Tiraufe, Arelsa, Toleli, Kelufe, Lemeli, Tirausa, Yelufe, Esemou, Arelou, Owasa

**Lines:** Inamo, Kesolu, Wesira, Sapolu, Temalu

The Selowe Language is unwritten, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so its lists stand in lowercase in the data; the prose of these pages capitalizes a name as it does any other.

## Speaking with the Talimari {#talimari}

The [[lore-flktalimari|Talimari]] have no voice and the Selowe have no skin that speaks, so the two meet in the reduced speech of the arms and body that [[skill-talimarilng|Talimari Pattern-Speech]] calls movement-speech. Children of the Inamo line at Owarel learn its signs at the stream mouth where a few ocean bands brood, and a steersman of any island learns the signs for the helm. A canoe that meets a band at sea answers the welcome of the water by laying a paddle blade flat on the water until the color ends. Beyond plain matters the two peoples cannot talk, and no Selowe reads a band's fine speech.

## Selowe Lexicon {#lexicon}

A sea-road is _selo_, a star _yelu_, a swell _lemo_ and a canoe _kelu_. Water is _kelon_, the sea _lamen_ and an island _arel_. This page is the word-hoard of the Selowe: its words, the endings and compounds that build new ones, and the register of every name the setting gives the sea-road people, their islands, their lines and their schools.

The Selowe Language is unwritten, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so a word or a name stands here in lowercase; the prose of these pages capitalizes a name as it does any other.

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited. A word made of smaller parts names them, joined by `+`, and the form is exactly those parts set together, with the closing vowel of the first dropping where a vowel meets a vowel.

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-selowelng'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide, [[doc-prnncthlrn|Pronouncing Thalorna]].

### Word edges

A word opens on a vowel or on one consonant and closes on a vowel or on one of the consonants below.

```sql
SELECT CASE edge WHEN 'openCluster' THEN 'Pairs that may open a word' WHEN 'closeConsonant' THEN 'Consonants that close a word' WHEN 'vowelPair' THEN 'Vowels that run as one' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-selowelng' ORDER BY position
```

### Clusters

Two consonants meet only inside a name.

```sql
SELECT 'Most consonant letters together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-selowelng'
```

## Building words {#building-words}

Two moves make the built words on this page. **An ending on a noun** makes a keeper, a house, a people, a sight, a bringing or a sailing of it. **Two words set together** make one word for one thing: _kepa_, a child, and _puken_, a man, give _kepapuken_, a son, and _tipa_, a hand, and _kapun_, two, give _tipakapun_, ten. A number of two words, such as _kapun tipakapun_, twenty, is cited as it is said. Most words are single roots.

### Endings

```sql
SELECT '`' || form || '`' AS "Ending", attaches AS "Joins", gloss AS "Makes", coalesce(nullif(array_to_string(list_transform(examples, e -> regexp_replace(e, '^(\S+) > ([^\s,;]+)', '_\1_ > _\2_')), ', '), ''), '—') AS "Example"
FROM affixes
WHERE language = 'thalorna-note-skill-selowelng'
ORDER BY position
```

## Words {#words}

### Sea and sky

The sea-road _selo_ and its marks come first: the star _yelu_, the swell _lemo_, the current _tirau_, the reef _toli_, the lagoon _esemo_ and the island _arel_.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Sea and sky'
ORDER BY position
```

### Land and weather

The words of the land, the water, the weather and what grows.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Land and weather'
ORDER BY position
```

### Canoe and road

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Canoe and road'
ORDER BY position
```

### Kin and island

A line is _uteli_, and the house of a line is _utelimon_.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Kin and island'
ORDER BY position
```

### Kin and people

A woman is _lelo_, a man _puken_ and a child _kepa_.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Kin and people'
ORDER BY position
```

### Body and feeling

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Body and feeling'
ORDER BY position
```

### House and goods

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'House and goods'
ORDER BY position
```

### Ordinary words

Numbers count by hands: _wolo_, one, _kapun_, two, _toleka_, three, _panemo_, four and _tipalen_, five, with _tipakapun_, two hands, for ten.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Ordinary words'
ORDER BY position
```

### Everyday speech

The greeting _yelusa_ and the farewell _selofe_ open and close a meeting.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-selowelng' AND field = 'Everyday speech'
ORDER BY position
```

## Scope {#scope}

The register below holds every name of every note of the Selowe. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'cultures' THEN 'culture' WHEN 'parents' THEN 'parent' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-selowelng'
GROUP BY kind ORDER BY CASE kind WHEN 'cultures' THEN 0 WHEN 'parents' THEN 1 WHEN 'addresses' THEN 2 END
```

## Attested names {#attested-names}

Every name the setting gives the Selowe, their islands, their lines and their schools, with the note where it is met. A name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'selowe' THEN ', [[' || tongue_language || '|Selowe]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-selowelng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-selowelng' ORDER BY position
```

## See Also {#see-also}

[[lore-seloweclt|Selowe]]
: the people who speak it: their lines, their canoes and their schools

[[place-seloweislnds|The Selowe Islands]]
: the low islands where it is spoken

[[skill-talimarilng|Talimari Pattern-Speech]]
: the speech of the Talimari, whose movement-speech the Selowe learn
