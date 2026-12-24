---
shortcode: taqralng
name: {full: Taqra Language, en: [Wyrmhand Speech], taqr: {full: taqra}}
type: skill
subType: language
description: "The spoken tongue of the Wyrmhands, who hold the dragons' households: short words of a, i and u, closed on k, q, n, r or w, with no hiss in it, and no script of its own."
tags: []
data:
  roman: "achiklmnpqrtuwy0123456789-"
  core: true
  abbreviation: Taq.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  names:
    pattern: ["{given}", "{given} of {house}"]
    given:
      female: ["murtaki", "yuntali", "wiltaka", "pakriya", "lunqawi"]
      male: ["kiltaru", "arqitu", "tulwari", "chirwan", "quriyan"]
    house: ["qintarumqa", "chilwankuy"]
  fields:
    - {name: "The house", holds: "The dragon's household, its offices, its eggs and its dead."}
    - name: "The body"
      holds: "The Wyrmhand body: the hands, the great arms, the wings and the voice."
    - {name: "Speech and the cut", holds: "Speech, names and the claw-script."}
    - name: "The world outside"
      holds: "What lies beyond the dragon's ground, and the things of every day."
    - {name: "Common words", holds: "Verbs, qualities and calls used in every kind of talk."}
    - name: "Senses and feeling"
      holds: "What a speaker sees, hears, tastes and feels, and the passions and loves of a household."
    - name: "Goods and tools"
      holds: "The things of a household: seats, vessels, tools, cloth, lamps and what is worn."
    - {name: "Numbers and colors", holds: "Counting, measure and quantity, and the colors."}
    - name: "Place and time"
      holds: "Where and when: direction, nearness, the hours of the day, the seasons and the years."
    - {name: "Acts", holds: "What a person does: moving, making, speaking, thinking and fighting."}
  affixes:
    - form: "-ri"
      gloss: "the one who does it"
      kind: derivation
      attaches: "added"
      attachesTo: [n]
      examples: ["tukaw > tukawri, an egg-keeper", "tilqa > tilqari, an interpreter"]
  grammar: {verbs: {invariant: true}}
  words:
    - {form: ruqi, class: n, field: The house, gloss: a dragon}
    - {form: ruqima, class: n, field: The house, gloss: "the dragon of one's own house"}
    - {form: ankuy, class: n, field: The house, gloss: "a dragon's household; a named house"}
    - {form: ankuyni, class: n, field: The house, gloss: "one of a house"}
    - form: chaiwi
      class: n
      field: The house
      gloss: "the seneschal of a house, who holds the dragon's affairs"
    - {form: alwi, class: n, field: The house, gloss: "an elder of a house", concept: elder}
    - {form: tiwu, class: n, field: The house, gloss: "a hatchling; a child", concept: child}
    - {form: tilqa, class: n, field: The house, gloss: "a messenger between dragons"}
    - form: tilqari
      class: n
      field: The house
      gloss: "an interpreter, who speaks for a dragon to the world"
    - {form: tukaw, class: n, field: The house, gloss: an egg}
    - {form: tukawri, class: n, field: The house, gloss: an egg-keeper}
    - {form: qalqa, class: n, field: The house, gloss: a dying place}
    - {form: qalqari, class: n, field: The house, gloss: a death-guard}
    - {form: kipra, class: n, field: The house, gloss: a death-store}
    - form: puytu
      class: n
      field: The house
      gloss: "a house's treasury; the wealth at a dragon's door"
      concept: wealth
    - {form: wanta, class: n, field: The house, gloss: "a debt; a thing owed", concept: debt}
    - form: yirpa
      class: n
      field: The house
      gloss: "standing; one's place in a house"
      concept: rank
    - {form: wairu, class: n, field: The house, gloss: the dead}
    - {form: takwa, class: n, field: The body, gloss: "a fine hand; the small arm", concept: hand}
    - {form: rawqa, class: n, field: The body, gloss: "a great arm", concept: arm}
    - {form: chirak, class: n, field: The body, gloss: "the scythe-claw of a great arm"}
    - {form: piyuk, class: n, field: The body, gloss: a wing}
    - {form: kaltu, class: n, field: The body, gloss: "the tail and the hind body"}
    - {form: hunqa, class: n, field: The body, gloss: "the throat sac; the low voice"}
    - {form: parqi, class: n, field: The body, gloss: hide, concept: skin}
    - form: taqra
      class: n
      field: Speech and the cut
      gloss: "speech; the tongue itself, as its speakers name it"
    - form: hunqataqra
      class: n
      field: Speech and the cut
      gloss: "throat-speech: the speech of dragons"
      built: [hunqa, taqra]
    - form: qirwa
      class: n
      field: Speech and the cut
      gloss: "a cut; one sign of the claw-script"
    - form: qirwana
      class: n
      field: Speech and the cut
      gloss: "the claw-script; a stone cut with it"
    - {form: yaltu, class: n, field: Speech and the cut, gloss: a name, concept: name-noun}
    - form: lunqa
      class: n
      field: The world outside
      gloss: "a human; one of the short-lived"
      concept: human
    - {form: rituk, class: n, field: The world outside, gloss: a mage}
    - {form: lurqa, class: n, field: The world outside, gloss: "stone; rock", concept: stone}
    - {form: tirka, class: n, field: The world outside, gloss: fire, concept: fire}
    - form: chilwa
      class: n
      field: The world outside
      gloss: "cold; ice"
      concept: [cold-noun, ice]
    - {form: yawi, class: n, field: The world outside, gloss: water, concept: water}
    - {form: qinta, class: n, field: The world outside, gloss: a road}
    - {form: tupqa, class: n, field: The world outside, gloss: "food; a meal", concept: food}
    - {form: patuk, class: n, field: The world outside, gloss: meat, concept: flesh}
    - form: kuyta
      class: call
      field: Common words
      gloss: "welcome; be kept"
      concept: expression-welcome
    - form: ilwa
      class: adj
      field: Common words
      gloss: "warm; kept at its right heat or cold"
      concept: warm
    - {form: rumqa, class: adj, field: Common words, gloss: long, concept: long}
    - {form: tiqra, class: adj, field: Common words, gloss: young, concept: young}
    - {form: ruykai, class: v, field: Common words, gloss: "to keep; to tend"}
    - {form: tilqai, class: v, field: Common words, gloss: "to carry words"}
    - {form: tarkai, class: v, field: Common words, gloss: to climb, concept: climb}
    - {form: piyukai, class: v, field: Common words, gloss: to glide}
    - {form: tupqai, class: v, field: Common words, gloss: to eat, concept: eat}
    - form: "litwiwai"
      class: v
      field: "Senses and feeling"
      gloss: "to see"
      concept: see-verb
      source: {kind: coined}
    - form: "wamwikra"
      class: n
      field: "Senses and feeling"
      gloss: "a sight; what is seen"
      concept: see-noun
      source: {kind: coined}
    - form: "pimirai"
      class: v
      field: "Senses and feeling"
      gloss: "to hear"
      concept: hear-verb
      source: {kind: coined}
    - form: "ukrutu"
      class: n
      field: "Senses and feeling"
      gloss: "a sound"
      concept: hear-noun
      source: {kind: coined}
    - form: "lichutai"
      class: v
      field: "Senses and feeling"
      gloss: "to smell"
      concept: smell-verb
      source: {kind: coined}
    - form: "kunar"
      class: n
      field: "Senses and feeling"
      gloss: "a smell; a scent"
      concept: smell-noun
      source: {kind: coined}
    - form: "lupkinai"
      class: v
      field: "Senses and feeling"
      gloss: "to taste"
      concept: taste-verb
      source: {kind: coined}
    - form: "napra"
      class: n
      field: "Senses and feeling"
      gloss: "a taste; a flavor"
      concept: taste-noun
      source: {kind: coined}
    - form: "yulai"
      class: v
      field: "Senses and feeling"
      gloss: "to touch; to feel with the hand"
      concept: touch-verb
      source: {kind: coined}
    - form: "wankapkuq"
      class: n
      field: "Senses and feeling"
      gloss: "a touch"
      concept: touch-noun
      source: {kind: coined}
    - form: "malai"
      class: v
      field: "Senses and feeling"
      gloss: "to look"
      concept: look
      source: {kind: coined}
    - form: "kirai"
      class: v
      field: "Senses and feeling"
      gloss: "to watch; to observe attentively"
      concept: watch
      source: {kind: coined}
    - form: "lalma"
      class: n
      field: "Senses and feeling"
      gloss: "appearance; how a thing looks"
      concept: appearance
      source: {kind: coined}
    - form: "mulapu"
      class: adj
      field: "Senses and feeling"
      gloss: "visible"
      concept: visible
      source: {kind: coined}
    - form: "kuhu"
      class: adj
      field: "Senses and feeling"
      gloss: "invisible"
      concept: invisible
      source: {kind: coined}
    - form: "tukwiqai"
      class: v
      field: "Senses and feeling"
      gloss: "to listen"
      concept: listen
      source: {kind: coined}
    - form: "rimqi"
      class: n
      field: "Senses and feeling"
      gloss: "noise"
      concept: noise
      source: {kind: coined}
    - form: "kanuki"
      class: n
      field: "Senses and feeling"
      gloss: "voice"
      concept: voice
      source: {kind: coined}
    - form: "natirna"
      class: n
      field: "Senses and feeling"
      gloss: "silence"
      concept: silence
      source: {kind: coined}
    - form: "wupa"
      class: adj
      field: "Senses and feeling"
      gloss: "loud"
      concept: loud
      source: {kind: coined}
    - form: "wachaya"
      class: adj
      field: "Senses and feeling"
      gloss: "quiet"
      concept: quiet
      source: {kind: coined}
    - form: "uwik"
      class: adj
      field: "Senses and feeling"
      gloss: "fragrant"
      concept: fragrant
      source: {kind: coined}
    - form: "kachuqu"
      class: adj
      field: "Senses and feeling"
      gloss: "foul-smelling; having an unpleasant smell"
      concept: foul
      source: {kind: coined}
    - form: "haiwuk"
      class: adj
      field: "Senses and feeling"
      gloss: "sweet"
      concept: sweet
      source: {kind: coined}
    - form: "namu"
      class: adj
      field: "Senses and feeling"
      gloss: "sour"
      concept: sour
      source: {kind: coined}
    - form: "luni"
      class: adj
      field: "Senses and feeling"
      gloss: "bitter"
      concept: bitter
      source: {kind: coined}
    - form: "makrik"
      class: adj
      field: "Senses and feeling"
      gloss: "salty"
      concept: salty
      source: {kind: coined}
    - form: "kakaqai"
      class: v
      field: "Senses and feeling"
      gloss: "to feel a sensation"
      concept: feel-verb
      source: {kind: coined}
    - form: "walmi"
      class: n
      field: "Senses and feeling"
      gloss: "a sensation; what the body feels"
      concept: sensation
      source: {kind: coined}
    - form: "nikiqa"
      class: adj
      field: "Senses and feeling"
      gloss: "smooth"
      concept: smooth
      source: {kind: coined}
    - form: "chayunta"
      class: adj
      field: "Senses and feeling"
      gloss: "rough"
      concept: rough
      source: {kind: coined}
    - form: "rala"
      class: adj
      field: "Senses and feeling"
      gloss: "soft"
      concept: soft
      source: {kind: coined}
    - form: "rakamu"
      class: adj
      field: "Senses and feeling"
      gloss: "hard to the touch; firm, not soft"
      concept: hard-texture
      source: {kind: coined}
    - form: "yilirai"
      class: v
      field: "Senses and feeling"
      gloss: "to notice"
      concept: notice
      source: {kind: coined}
    - form: "wirakai"
      class: v
      field: "Senses and feeling"
      gloss: "to perceive"
      concept: perceive
      source: {kind: coined}
    - form: "nakwakai"
      class: v
      field: "Senses and feeling"
      gloss: "to recognize"
      concept: recognize
      source: {kind: coined}
    - form: "puwutai"
      class: v
      field: "Senses and feeling"
      gloss: "to seem"
      concept: seem
      source: {kind: coined}
    - form: "chanwak"
      class: n
      field: "Senses and feeling"
      gloss: "wrath; intense anger"
      concept: wrath
      source: {kind: coined}
    - form: "nakawi"
      class: n
      field: "Senses and feeling"
      gloss: "envy"
      concept: envy
      source: {kind: coined}
    - form: "luchan"
      class: n
      field: "Senses and feeling"
      gloss: "hope"
      concept: hope
      source: {kind: coined}
    - form: "lamka"
      class: n
      field: "Senses and feeling"
      gloss: "greed"
      concept: greed
      source: {kind: coined}
    - form: "chalna"
      class: n
      field: "Senses and feeling"
      gloss: "boasting"
      concept: boasting
      source: {kind: coined}
    - form: "kalpukur"
      class: n
      field: "Senses and feeling"
      gloss: "pride"
      concept: pride
      source: {kind: coined}
    - form: "rantun"
      class: n
      field: "Senses and feeling"
      gloss: "lust"
      concept: lust
      source: {kind: coined}
    - form: "yaimpu"
      class: n
      field: "Senses and feeling"
      gloss: "despair"
      concept: despair
      source: {kind: coined}
    - form: "ratak"
      class: n
      field: "Senses and feeling"
      gloss: "disappointment"
      concept: disappointment
      source: {kind: coined}
    - form: "tipapa"
      class: n
      field: "Senses and feeling"
      gloss: "faith"
      concept: faith
      source: {kind: coined}
    - form: "patranu"
      class: n
      field: "Senses and feeling"
      gloss: "joy"
      concept: joy
      source: {kind: coined}
    - form: "kaikak"
      class: n
      field: "Senses and feeling"
      gloss: "happiness"
      concept: happiness
      source: {kind: coined}
    - form: "putwi"
      class: n
      field: "Senses and feeling"
      gloss: "pleasure"
      concept: pleasure
      source: {kind: coined}
    - form: "wukwukin"
      class: n
      field: "Senses and feeling"
      gloss: "contentment"
      concept: contentment
      source: {kind: coined}
    - form: "kamwumkir"
      class: n
      field: "Senses and feeling"
      gloss: "gratitude"
      concept: gratitude
      source: {kind: coined}
    - form: "apru"
      class: n
      field: "Senses and feeling"
      gloss: "admiration"
      concept: admiration
      source: {kind: coined}
    - form: "yumun"
      class: n
      field: "Senses and feeling"
      gloss: "trust"
      concept: trust
      source: {kind: coined}
    - form: "pulnakwu"
      class: n
      field: "Senses and feeling"
      gloss: "courage"
      concept: courage
      source: {kind: coined}
    - form: "kuwitwu"
      class: n
      field: "Senses and feeling"
      gloss: "anger"
      concept: anger
      source: {kind: coined}
    - form: "achawik"
      class: n
      field: "Senses and feeling"
      gloss: "hatred"
      concept: hatred
      source: {kind: coined}
    - form: "winwita"
      class: n
      field: "Senses and feeling"
      gloss: "jealousy"
      concept: jealousy
      source: {kind: coined}
    - form: "kukwuti"
      class: n
      field: "Senses and feeling"
      gloss: "fear"
      concept: fear
      source: {kind: coined}
    - form: "yanapa"
      class: n
      field: "Senses and feeling"
      gloss: "terror"
      concept: terror
      source: {kind: coined}
    - form: "mukwu"
      class: n
      field: "Senses and feeling"
      gloss: "sadness"
      concept: sadness
      source: {kind: coined}
    - form: "pumki"
      class: n
      field: "Senses and feeling"
      gloss: "grief"
      concept: grief
      source: {kind: coined}
    - form: "hamilna"
      class: n
      field: "Senses and feeling"
      gloss: "shame"
      concept: shame
      source: {kind: coined}
    - form: "kaikaru"
      class: n
      field: "Senses and feeling"
      gloss: "guilt"
      concept: guilt
      source: {kind: coined}
    - form: "awumka"
      class: n
      field: "Senses and feeling"
      gloss: "regret"
      concept: regret
      source: {kind: coined}
    - form: "mutan"
      class: n
      field: "Senses and feeling"
      gloss: "humility"
      concept: humility
      source: {kind: coined}
    - form: "runpi"
      class: n
      field: "Senses and feeling"
      gloss: "confidence"
      concept: confidence
      source: {kind: coined}
    - form: "kalquli"
      class: n
      field: "Senses and feeling"
      gloss: "embarrassment"
      concept: embarrassment
      source: {kind: coined}
    - form: "nirma"
      class: n
      field: "Senses and feeling"
      gloss: "compassion"
      concept: compassion
      source: {kind: coined}
    - form: "aliyi"
      class: n
      field: "Senses and feeling"
      gloss: "pity"
      concept: pity
      source: {kind: coined}
    - form: "anampa"
      class: n
      field: "Senses and feeling"
      gloss: "sympathy"
      concept: sympathy
      source: {kind: coined}
    - form: "yakara"
      class: n
      field: "Senses and feeling"
      gloss: "resentment"
      concept: resentment
      source: {kind: coined}
    - form: "lukakwa"
      class: n
      field: "Senses and feeling"
      gloss: "contempt"
      concept: contempt
      source: {kind: coined}
    - form: "wikwi"
      class: n
      field: "Senses and feeling"
      gloss: "forgiveness"
      concept: forgiveness
      source: {kind: coined}
    - form: "aprak"
      class: n
      field: "Senses and feeling"
      gloss: "desire"
      concept: desire
      source: {kind: coined}
    - form: "akapa"
      class: n
      field: "Senses and feeling"
      gloss: "longing"
      concept: longing
      source: {kind: coined}
    - form: "lachik"
      class: n
      field: "Senses and feeling"
      gloss: "satisfaction; a desire fulfilled"
      concept: satisfaction
      source: {kind: coined}
    - form: "mampa"
      class: n
      field: "Senses and feeling"
      gloss: "frustration"
      concept: frustration
      source: {kind: coined}
    - form: "kawu"
      class: n
      field: "Senses and feeling"
      gloss: "curiosity"
      concept: curiosity
      source: {kind: coined}
    - form: "kilwak"
      class: n
      field: "Senses and feeling"
      gloss: "confusion"
      concept: confusion
      source: {kind: coined}
    - form: "natwa"
      class: n
      field: "Senses and feeling"
      gloss: "doubt; not being sure"
      concept: doubt
      source: {kind: coined}
    - form: "imka"
      class: n
      field: "Senses and feeling"
      gloss: "certainty"
      concept: certainty
      source: {kind: coined}
    - form: "mikrinti"
      class: n
      field: "Senses and feeling"
      gloss: "surprise"
      concept: surprise
      source: {kind: coined}
    - form: "kururka"
      class: n
      field: "Senses and feeling"
      gloss: "boredom"
      concept: boredom
      source: {kind: coined}
    - form: "rilur"
      class: n
      field: "Senses and feeling"
      gloss: "anticipation"
      concept: anticipation
      source: {kind: coined}
    - form: "tartapku"
      class: n
      field: "Senses and feeling"
      gloss: "belief"
      concept: belief
      source: {kind: coined}
    - form: "nunwa"
      class: n
      field: "Senses and feeling"
      gloss: "reverence"
      concept: reverence
      source: {kind: coined}
    - form: "pantu"
      class: n
      field: "Senses and feeling"
      gloss: "awe"
      concept: awe
      source: {kind: coined}
    - form: "murtuk"
      class: n
      field: "Senses and feeling"
      gloss: "romantic love"
      concept: love-eros
      source: {kind: coined}
    - form: "wukan"
      class: n
      field: "Senses and feeling"
      gloss: "friendship; affectionate regard between friends"
      concept: love-philia
      source: {kind: coined}
    - form: "lurawa"
      class: n
      field: "Senses and feeling"
      gloss: "the love of family"
      concept: love-storge
      source: {kind: coined}
    - form: "paikwarir"
      class: n
      field: "Senses and feeling"
      gloss: "selfless, universal love"
      concept: love-agape
      source: {kind: coined}
    - form: "nalku"
      class: n
      field: "Senses and feeling"
      gloss: "affection"
      concept: affection
      source: {kind: coined}
    - form: "tikwalki"
      class: n
      field: "Senses and feeling"
      gloss: "attraction"
      concept: attraction
      source: {kind: coined}
    - form: "yipripu"
      class: n
      field: "Senses and feeling"
      gloss: "intimacy"
      concept: intimacy
      source: {kind: coined}
    - form: "lilwik"
      class: n
      field: "Senses and feeling"
      gloss: "devotion"
      concept: devotion
      source: {kind: coined}
    - form: "wimaku"
      class: n
      field: "Senses and feeling"
      gloss: "loyalty"
      concept: loyalty
      source: {kind: coined}
    - form: "kuchiq"
      class: n
      field: "Senses and feeling"
      gloss: "companionship; being together with a companion"
      concept: companionship
      source: {kind: coined}
    - form: "kuwuchu"
      class: n
      field: "Senses and feeling"
      gloss: "enmity"
      concept: enmity
      source: {kind: coined}
    - form: "rakimqi"
      class: n
      field: "The body"
      gloss: "the head"
      concept: head
      source: {kind: coined}
    - form: "rika"
      class: n
      field: "The body"
      gloss: "the hair"
      concept: hair
      source: {kind: coined}
    - form: "wuwi"
      class: n
      field: "The body"
      gloss: "the face"
      concept: face
      source: {kind: coined}
    - form: "nacha"
      class: n
      field: "The body"
      gloss: "the eye"
      concept: eye
      source: {kind: coined}
    - form: "takwiqwa"
      class: n
      field: "The body"
      gloss: "the ear"
      concept: ear
      source: {kind: coined}
    - form: "tapkuy"
      class: n
      field: "The body"
      gloss: "the nose"
      concept: nose
      source: {kind: coined}
    - form: "ninwi"
      class: n
      field: "The body"
      gloss: "the mouth"
      concept: mouth
      source: {kind: coined}
    - form: "qiku"
      class: n
      field: "The body"
      gloss: "the lip"
      concept: lip
      source: {kind: coined}
    - form: "charma"
      class: n
      field: "The body"
      gloss: "the tooth"
      concept: tooth
      source: {kind: coined}
    - form: "puwak"
      class: n
      field: "The body"
      gloss: "the tongue"
      concept: tongue
      source: {kind: coined}
    - form: "limku"
      class: n
      field: "The body"
      gloss: "the neck"
      concept: neck
      source: {kind: coined}
    - form: "wamik"
      class: n
      field: "The body"
      gloss: "the shoulder"
      concept: shoulder
      source: {kind: coined}
    - form: "maprimwik"
      class: n
      field: "The body"
      gloss: "the elbow"
      concept: elbow
      source: {kind: coined}
    - form: "takwaqikran"
      class: n
      field: "The body"
      gloss: "the finger"
      concept: finger
      built: ["takwa", "qikran"]
      source: {kind: coined}
    - form: "kainpu"
      class: n
      field: "The body"
      gloss: "the fingernail"
      concept: nail
      source: {kind: coined}
    - form: "purpik"
      class: n
      field: "The body"
      gloss: "the chest"
      concept: chest
      source: {kind: coined}
    - form: "rikuqwak"
      class: n
      field: "The body"
      gloss: "the breast"
      concept: breast
      source: {kind: coined}
    - form: "yalpa"
      class: n
      field: "The body"
      gloss: "the heart"
      concept: heart
      source: {kind: coined}
    - form: "lanapak"
      class: n
      field: "The body"
      gloss: "the belly"
      concept: belly
      source: {kind: coined}
    - form: "wurimpa"
      class: n
      field: "The body"
      gloss: "the back"
      concept: back
      source: {kind: coined}
    - form: "artuna"
      class: n
      field: "The body"
      gloss: "the hip"
      concept: hip
      source: {kind: coined}
    - form: "mawulki"
      class: n
      field: "The body"
      gloss: "the leg"
      concept: leg
      source: {kind: coined}
    - form: "inkala"
      class: n
      field: "The body"
      gloss: "the knee"
      concept: knee
      source: {kind: coined}
    - form: "tuntik"
      class: n
      field: "The body"
      gloss: "the foot"
      concept: foot
      source: {kind: coined}
    - form: "tuntikqikran"
      class: n
      field: "The body"
      gloss: "the toe"
      concept: toe
      built: ["tuntik", "qikran"]
      source: {kind: coined}
    - form: "atitwuk"
      class: n
      field: "The body"
      gloss: "the bone"
      concept: bone
      source: {kind: coined}
    - form: "nunakwaq"
      class: n
      field: "The body"
      gloss: "blood"
      concept: blood
      source: {kind: coined}
    - form: "wunkur"
      class: n
      field: "The body"
      gloss: "forehead"
      concept: forehead
      source: {kind: coined}
    - form: "kipriyan"
      class: n
      field: "The body"
      gloss: "jaw"
      concept: jaw
      source: {kind: coined}
    - form: "hiruli"
      class: n
      field: "The body"
      gloss: "chin"
      concept: chin
      source: {kind: coined}
    - form: "turqi"
      class: n
      field: "The body"
      gloss: "cheek"
      concept: cheek
      source: {kind: coined}
    - form: "kimwiqi"
      class: n
      field: "The body"
      gloss: "throat"
      concept: throat
      source: {kind: coined}
    - form: "iwurantik"
      class: n
      field: "The body"
      gloss: "stomach"
      concept: stomach
      source: {kind: coined}
    - form: "nayachi"
      class: n
      field: "The body"
      gloss: "waist"
      concept: waist
      source: {kind: coined}
    - form: "tikachik"
      class: n
      field: "The body"
      gloss: "spine"
      concept: spine
      source: {kind: coined}
    - form: "punupkik"
      class: n
      field: "The body"
      gloss: "buttock"
      concept: buttock
      source: {kind: coined}
    - form: "yanu"
      class: n
      field: "The body"
      gloss: "wrist"
      concept: wrist
      source: {kind: coined}
    - form: "kaprimwak"
      class: n
      field: "The body"
      gloss: "palm"
      concept: palm
      source: {kind: coined}
    - form: "takwamitran"
      class: n
      field: "The body"
      gloss: "thumb"
      concept: thumb
      built: ["takwa", "mitran"]
      source: {kind: coined}
    - form: "walumuy"
      class: n
      field: "The body"
      gloss: "thigh"
      concept: thigh
      source: {kind: coined}
    - form: "malapak"
      class: n
      field: "The body"
      gloss: "ankle"
      concept: ankle
      source: {kind: coined}
    - form: "mihik"
      class: n
      field: "The body"
      gloss: "heel"
      concept: heel
      source: {kind: coined}
    - form: "takawu"
      class: n
      field: "The body"
      gloss: "sole"
      concept: sole
      source: {kind: coined}
    - form: "ayuma"
      class: n
      field: "The body"
      gloss: "toenail"
      concept: toenail
      source: {kind: coined}
    - form: "walkakwik"
      class: n
      field: "The body"
      gloss: "muscle"
      concept: muscle
      source: {kind: coined}
    - form: "tayaka"
      class: n
      field: "The body"
      gloss: "fat"
      concept: fat
      source: {kind: coined}
    - form: "rikumkiq"
      class: n
      field: "The body"
      gloss: "sweat"
      concept: sweat
      source: {kind: coined}
    - form: "nachayawi"
      class: n
      field: "The body"
      gloss: "tears"
      concept: tears
      built: ["nacha", "yawi"]
      source: {kind: coined}
    - form: "wikikwu"
      class: n
      field: "The body"
      gloss: "saliva"
      concept: saliva
      source: {kind: coined}
    - form: "yunulti"
      class: n
      field: "The body"
      gloss: "brain"
      concept: brain
      source: {kind: coined}
    - form: "kutki"
      class: n
      field: "The body"
      gloss: "lung"
      concept: lung
      source: {kind: coined}
    - form: "kulitik"
      class: n
      field: "The body"
      gloss: "liver"
      concept: liver
      source: {kind: coined}
    - form: "kakuchu"
      class: n
      field: "The body"
      gloss: "kidney"
      concept: kidney
      source: {kind: coined}
    - form: "kaqwi"
      class: n
      field: "The body"
      gloss: "intestine"
      concept: intestine
      source: {kind: coined}
    - form: "luchu"
      class: n
      field: "The body"
      gloss: "genitals"
      concept: genitals
      source: {kind: coined}
    - form: "kinkuwuki"
      class: n
      field: "The body"
      gloss: "womb"
      concept: womb
      source: {kind: coined}
    - form: "pakru"
      class: n
      field: "The body"
      gloss: "penis"
      concept: penis
      source: {kind: coined}
    - form: "pikripuq"
      class: n
      field: "The body"
      gloss: "vagina"
      concept: vagina
      source: {kind: coined}
    - form: "kurpapkaitrak"
      class: n
      field: "The body"
      gloss: "testicle"
      concept: testicle
      source: {kind: coined}
    - form: "naipru"
      class: n
      field: "The body"
      gloss: "a drink"
      concept: drink-noun
      source: {kind: coined}
    - form: "rapanai"
      class: v
      field: "The body"
      gloss: "to drink"
      concept: drink-verb
      source: {kind: coined}
    - form: "kuwaw"
      class: n
      field: "The body"
      gloss: "air"
      concept: air
      source: {kind: coined}
    - form: "mainpa"
      class: n
      field: "The body"
      gloss: "breath"
      concept: breath
      source: {kind: coined}
    - form: "lumkapai"
      class: v
      field: "The body"
      gloss: "to breathe"
      concept: breathe
      source: {kind: coined}
    - form: "lalwak"
      class: n
      field: "The body"
      gloss: "sleep"
      concept: sleep-noun
      source: {kind: coined}
    - form: "apkatai"
      class: v
      field: "The body"
      gloss: "to sleep"
      concept: sleep-verb
      source: {kind: coined}
    - form: "wawainku"
      class: n
      field: "The body"
      gloss: "urine"
      concept: urine
      source: {kind: coined}
    - form: "kultinai"
      class: v
      field: "The body"
      gloss: "to urinate"
      concept: urinate
      source: {kind: coined}
    - form: "tulaikwa"
      class: n
      field: "The body"
      gloss: "dung"
      concept: dung
      source: {kind: coined}
    - form: "kupratai"
      class: v
      field: "The body"
      gloss: "to defecate"
      concept: defecate
      source: {kind: coined}
    - form: "wutapa"
      class: n
      field: "The body"
      gloss: "warmth"
      concept: warmth
      source: {kind: coined}
    - form: "tiluq"
      class: n
      field: "The body"
      gloss: "shelter"
      concept: shelter
      source: {kind: coined}
    - form: "achatqak"
      class: n
      field: "The body"
      gloss: "hunger"
      concept: hunger
      source: {kind: coined}
    - form: "warkaquw"
      class: adj
      field: "The body"
      gloss: "hungry"
      concept: hungry
      source: {kind: coined}
    - form: "qiwar"
      class: n
      field: "The body"
      gloss: "thirst"
      concept: thirst
      source: {kind: coined}
    - form: "tipqu"
      class: adj
      field: "The body"
      gloss: "thirsty"
      concept: thirsty
      source: {kind: coined}
    - form: "rikanai"
      class: v
      field: "The body"
      gloss: "to inhale"
      concept: inhale
      source: {kind: coined}
    - form: "hamitai"
      class: v
      field: "The body"
      gloss: "to exhale"
      concept: exhale
      source: {kind: coined}
    - form: "nukirai"
      class: v
      field: "The body"
      gloss: "to suffocate"
      concept: suffocate
      source: {kind: coined}
    - form: "qiniqai"
      class: v
      field: "The body"
      gloss: "to wake"
      concept: wake
      source: {kind: coined}
    - form: "ramku"
      class: adj
      field: "The body"
      gloss: "awake"
      concept: awake
      source: {kind: coined}
    - form: "railwamwun"
      class: n
      field: "The body"
      gloss: "a dream"
      concept: dream
      source: {kind: coined}
    - form: "piwiya"
      class: n
      field: "The body"
      gloss: "rest; a pause from work"
      concept: rest
      source: {kind: coined}
    - form: "hapraila"
      class: adj
      field: "The body"
      gloss: "tired"
      concept: tired
      source: {kind: coined}
    - form: "chimunai"
      class: v
      field: "The body"
      gloss: "to sweat"
      concept: sweat-verb
      source: {kind: coined}
    - form: "yuqila"
      class: n
      field: "The body"
      gloss: "heat"
      concept: heat
      source: {kind: coined}
    - form: "mapqu"
      class: adj
      field: "The body"
      gloss: "hot"
      concept: hot
      source: {kind: coined}
    - form: "yiqilu"
      class: adj
      field: "The body"
      gloss: "cool"
      concept: cool
      source: {kind: coined}
    - form: "nituqai"
      class: v
      field: "The body"
      gloss: "to freeze"
      concept: freeze
      source: {kind: coined}
    - form: "chankukai"
      class: v
      field: "The body"
      gloss: "to burn"
      concept: burn
      source: {kind: coined}
    - form: "lakimwur"
      class: n
      field: "The body"
      gloss: "safety"
      concept: safety
      source: {kind: coined}
    - form: "mawuqu"
      class: n
      field: "The body"
      gloss: "danger"
      concept: danger
      source: {kind: coined}
    - form: "nawupu"
      class: n
      field: "The body"
      gloss: "protection"
      concept: protection
      source: {kind: coined}
    - form: "wuqinwu"
      class: n
      field: "The body"
      gloss: "sex"
      concept: sex
      source: {kind: coined}
    - form: "nuqulai"
      class: v
      field: "The body"
      gloss: "to conceive"
      concept: conceive
      source: {kind: coined}
    - form: "tuqwulnu"
      class: n
      field: "The body"
      gloss: "pregnancy"
      concept: pregnancy
      source: {kind: coined}
    - form: "chaqraruq"
      class: adj
      field: "The body"
      gloss: "pregnant"
      concept: pregnant
      source: {kind: coined}
    - form: "witichu"
      class: n
      field: "The body"
      gloss: "birth"
      concept: birth
      source: {kind: coined}
    - form: "yarai"
      class: v
      field: "The body"
      gloss: "to give birth"
      concept: give-birth
      source: {kind: coined}
    - form: "qakipai"
      class: v
      field: "The body"
      gloss: "to nurse a child; to feed a child at the breast"
      concept: nurse
      source: {kind: coined}
    - form: "qatunai"
      class: v
      field: "The body"
      gloss: "to grow"
      concept: grow
      source: {kind: coined}
    - form: "qitawai"
      class: v
      field: "The body"
      gloss: "to age; to grow older"
      concept: age-verb
      source: {kind: coined}
    - form: "mulwan"
      class: n
      field: "The body"
      gloss: "death"
      concept: death
      source: {kind: coined}
    - form: "latir"
      class: adj
      field: "The body"
      gloss: "dead; no longer alive"
      concept: dead
      source: {kind: coined}
    - form: "irama"
      class: adj
      field: "The body"
      gloss: "healthy; hale"
      concept: healthy
      source: {kind: coined}
    - form: "wuchar"
      class: adj
      field: "The body"
      gloss: "sick; ill"
      concept: sick
      source: {kind: coined}
    - form: "urtir"
      class: adj
      field: "The body"
      gloss: "injured; wounded"
      concept: injured
      source: {kind: coined}
    - form: "chiyu"
      class: adj
      field: "The body"
      gloss: "strong"
      concept: strong
      source: {kind: coined}
    - form: "qaqraw"
      class: adj
      field: "The body"
      gloss: "weak"
      concept: weak
      source: {kind: coined}
    - form: "mulna"
      class: adj
      field: "The body"
      gloss: "exhausted"
      concept: exhausted
      source: {kind: coined}
    - form: "nulala"
      class: adj
      field: "The body"
      gloss: "full; satisfied after eating or drinking"
      concept: sated
      source: {kind: coined}
    - form: "ipuk"
      class: adj
      field: "The body"
      gloss: "cold; low in temperature"
      concept: cold
      source: {kind: coined}
    - form: "pumita"
      class: adj
      field: "The body"
      gloss: "feverish"
      concept: feverish
      source: {kind: coined}
    - form: "qaqalu"
      class: n
      field: "The body"
      gloss: "pain"
      concept: pain
      source: {kind: coined}
    - form: "tutrawai"
      class: v
      field: "The body"
      gloss: "to hurt; to cause pain or injury to someone"
      concept: hurt-verb
      source: {kind: coined}
    - form: "kutapai"
      class: v
      field: "The body"
      gloss: "to ache"
      concept: ache
      source: {kind: coined}
    - form: "lurai"
      class: v
      field: "The body"
      gloss: "to suffer"
      concept: suffer
      source: {kind: coined}
    - form: "wanqamai"
      class: v
      field: "The body"
      gloss: "to bleed"
      concept: bleed
      source: {kind: coined}
    - form: "nikai"
      class: v
      field: "The body"
      gloss: "to heal"
      concept: heal
      source: {kind: coined}
    - form: "latai"
      class: v
      field: "The body"
      gloss: "to recover"
      concept: recover
      source: {kind: coined}
    - form: "nitquy"
      class: adj
      field: "The body"
      gloss: "blind"
      concept: blind
      source: {kind: coined}
    - form: "yinqutaq"
      class: adj
      field: "The body"
      gloss: "deaf"
      concept: deaf
      source: {kind: coined}
    - form: "kulkan"
      class: adj
      field: "The body"
      gloss: "lame"
      concept: lame
      source: {kind: coined}
    - form: "kinkak"
      class: adj
      field: "The body"
      gloss: "alive"
      concept: alive
      source: {kind: coined}
    - form: "wipaki"
      class: adj
      field: "The body"
      gloss: "conscious"
      concept: conscious
      source: {kind: coined}
    - form: "yaqwiqa"
      class: adj
      field: "The body"
      gloss: "unconscious"
      concept: unconscious
      source: {kind: coined}
    - form: "qatqu"
      class: adj
      field: "The body"
      gloss: "old; long in years, or not new"
      concept: [old, old-object]
      source: {kind: coined}
    - form: "ticharpuk"
      class: n
      field: "The body"
      gloss: "aging; growing older"
      concept: aging
      source: {kind: coined}
    - form: "lawuqai"
      class: v
      field: "The body"
      gloss: "to hurt; to feel bodily pain"
      concept: hurt-pain
      source: {kind: coined}
    - form: "waqruk"
      class: n
      field: "The house"
      gloss: "mother"
      concept: mother
      source: {kind: coined}
    - form: "achi"
      class: n
      field: "The house"
      gloss: "father"
      concept: father
      source: {kind: coined}
    - form: "arik"
      class: n
      field: "The house"
      gloss: "parent"
      concept: parent
      source: {kind: coined}
    - form: "qatwuy"
      class: n
      field: "The house"
      gloss: "a son; a boy"
      concept: [son, boy]
      source: {kind: coined}
    - form: "paiya"
      class: n
      field: "The house"
      gloss: "daughter"
      concept: daughter
      source: {kind: coined}
    - form: "uraili"
      class: n
      field: "The house"
      gloss: "brother"
      concept: brother
      source: {kind: coined}
    - form: "qawupra"
      class: n
      field: "The house"
      gloss: "sister"
      concept: sister
      source: {kind: coined}
    - form: "waqrukqatqu"
      class: n
      field: "The house"
      gloss: "grandmother"
      concept: grandmother
      built: ["waqruk", "qatqu"]
      source: {kind: coined}
    - form: "achiqatqu"
      class: n
      field: "The house"
      gloss: "grandfather"
      concept: grandfather
      built: ["achi", "qatqu"]
      source: {kind: coined}
    - form: "nimamuy"
      class: n
      field: "The house"
      gloss: "grandchild"
      concept: grandchild
      source: {kind: coined}
    - form: "qaihu"
      class: n
      field: "The house"
      gloss: "uncle"
      concept: uncle
      source: {kind: coined}
    - form: "wakwu"
      class: n
      field: "The house"
      gloss: "aunt"
      concept: aunt
      source: {kind: coined}
    - form: "matruwi"
      class: n
      field: "The house"
      gloss: "cousin"
      concept: cousin
      source: {kind: coined}
    - form: "walpaq"
      class: n
      field: "The house"
      gloss: "husband"
      concept: husband
      source: {kind: coined}
    - form: "uwiwu"
      class: n
      field: "The house"
      gloss: "wife"
      concept: wife
      source: {kind: coined}
    - form: "nururan"
      class: n
      field: "The house"
      gloss: "ancestor"
      concept: ancestor
      source: {kind: coined}
    - form: "murwupi"
      class: n
      field: "The house"
      gloss: "a descendant"
      concept: descendant
      source: {kind: coined}
    - form: "puchi"
      class: n
      field: "The house"
      gloss: "orphan"
      concept: orphan
      source: {kind: coined}
    - form: "rulatrak"
      class: n
      field: "The house"
      gloss: "widow"
      concept: widow
      source: {kind: coined}
    - form: "arikqatqu"
      class: n
      field: "The house"
      gloss: "a grandparent"
      concept: grandparent
      built: ["arik", "qatqu"]
      source: {kind: coined}
    - form: "kinaqruk"
      class: n
      field: "The house"
      gloss: "nephew"
      concept: nephew
      source: {kind: coined}
    - form: "pamqaq"
      class: n
      field: "The house"
      gloss: "niece"
      concept: niece
      source: {kind: coined}
    - form: "hupala"
      class: n
      field: "The house"
      gloss: "spouse"
      concept: spouse
      source: {kind: coined}
    - form: "qukruku"
      class: n
      field: "The house"
      gloss: "marriage"
      concept: marriage
      source: {kind: coined}
    - form: "nicharai"
      class: v
      field: "The house"
      gloss: "to marry"
      concept: marry
      source: {kind: coined}
    - form: "qinimik"
      class: n
      field: "The house"
      gloss: "a family"
      concept: family
      source: {kind: coined}
    - form: "liha"
      class: n
      field: "The house"
      gloss: "kin; those of one's own blood"
      concept: kin
      source: {kind: coined}
    - form: "kankantanik"
      class: n
      field: "The house"
      gloss: "a lineage; the line of one's descent"
      concept: lineage
      source: {kind: coined}
    - form: "kaprara"
      class: n
      field: "The house"
      gloss: "widower"
      concept: widower
      source: {kind: coined}
    - form: "natraquq"
      class: n
      field: "The house"
      gloss: "friend"
      concept: friend
      source: {kind: coined}
    - form: "tirwi"
      class: n
      field: "The house"
      gloss: "enemy"
      concept: enemy
      source: {kind: coined}
    - form: "akwun"
      class: n
      field: "The house"
      gloss: "stranger"
      concept: stranger
      source: {kind: coined}
    - form: "wuntu"
      class: n
      field: "The house"
      gloss: "neighbor"
      concept: neighbor
      source: {kind: coined}
    - form: "chachu"
      class: n
      field: "The house"
      gloss: "companion"
      concept: companion
      source: {kind: coined}
    - form: "nukarun"
      class: n
      field: "The house"
      gloss: "guest"
      concept: guest
      source: {kind: coined}
    - form: "chayarka"
      class: n
      field: "The house"
      gloss: "host"
      concept: host
      source: {kind: coined}
    - form: "qukriqwu"
      class: n
      field: "The house"
      gloss: "leader"
      concept: leader
      source: {kind: coined}
    - form: "qanpa"
      class: n
      field: "The house"
      gloss: "follower"
      concept: follower
      source: {kind: coined}
    - form: "wituka"
      class: n
      field: "The house"
      gloss: "servant"
      concept: servant
      source: {kind: coined}
    - form: "kamkun"
      class: n
      field: "The house"
      gloss: "master"
      concept: master
      source: {kind: coined}
    - form: "amqakruq"
      class: n
      field: "The house"
      gloss: "teacher"
      concept: teacher
      source: {kind: coined}
    - form: "waiwa"
      class: n
      field: "The house"
      gloss: "student"
      concept: student
      source: {kind: coined}
    - form: "yakricha"
      class: n
      field: "Goods and tools"
      gloss: "a chair"
      concept: chair
      source: {kind: coined}
    - form: "atimwi"
      class: n
      field: "Goods and tools"
      gloss: "a table"
      concept: table
      source: {kind: coined}
    - form: "wakanaq"
      class: n
      field: "Goods and tools"
      gloss: "a bed"
      concept: bed
      source: {kind: coined}
    - form: "kulmaimpa"
      class: n
      field: "Goods and tools"
      gloss: "a floor"
      concept: floor
      source: {kind: coined}
    - form: "chutrik"
      class: n
      field: "Goods and tools"
      gloss: "a wall"
      concept: wall
      source: {kind: coined}
    - form: "niqwuq"
      class: n
      field: "Goods and tools"
      gloss: "a roof"
      concept: roof
      source: {kind: coined}
    - form: "litwi"
      class: n
      field: "Goods and tools"
      gloss: "an abode; a house; a home"
      concept: abode
      source: {kind: coined}
    - form: "litwitirka"
      class: n
      field: "Goods and tools"
      gloss: "a hearth"
      concept: hearth
      built: ["litwi", "tirka"]
      source: {kind: coined}
    - form: "taprun"
      class: n
      field: "Goods and tools"
      gloss: "a door"
      concept: door
      source: {kind: coined}
    - form: "laninquy"
      class: n
      field: "Goods and tools"
      gloss: "a lock"
      concept: lock
      source: {kind: coined}
    - form: "ritruran"
      class: n
      field: "Goods and tools"
      gloss: "a key"
      concept: key
      source: {kind: coined}
    - form: "mitwuma"
      class: n
      field: "Goods and tools"
      gloss: "a window"
      concept: window
      source: {kind: coined}
    - form: "pitru"
      class: n
      field: "Goods and tools"
      gloss: "shutters"
      concept: shutters
      source: {kind: coined}
    - form: "rupraw"
      class: n
      field: "Goods and tools"
      gloss: "a cup"
      concept: cup
      source: {kind: coined}
    - form: "chuli"
      class: n
      field: "Goods and tools"
      gloss: "a bowl"
      concept: bowl
      source: {kind: coined}
    - form: "lanarnu"
      class: n
      field: "Goods and tools"
      gloss: "a knife"
      concept: knife
      source: {kind: coined}
    - form: "rutru"
      class: n
      field: "Goods and tools"
      gloss: "a spoon"
      concept: spoon
      source: {kind: coined}
    - form: "ritqaqaq"
      class: n
      field: "Goods and tools"
      gloss: "a pot"
      concept: pot
      source: {kind: coined}
    - form: "lanailpik"
      class: n
      field: "Goods and tools"
      gloss: "a lamp"
      concept: lamp
      source: {kind: coined}
    - form: "lakruy"
      class: n
      field: "Goods and tools"
      gloss: "cloth"
      concept: cloth
      source: {kind: coined}
    - form: "qulmitqa"
      class: n
      field: "Goods and tools"
      gloss: "clothes"
      concept: clothes
      source: {kind: coined}
    - form: "utwuq"
      class: n
      field: "Goods and tools"
      gloss: "room"
      concept: room
      source: {kind: coined}
    - form: "tili"
      class: n
      field: "Goods and tools"
      gloss: "ceiling"
      concept: ceiling
      source: {kind: coined}
    - form: "chakramwin"
      class: n
      field: "Goods and tools"
      gloss: "seat"
      concept: seat
      source: {kind: coined}
    - form: "kitqulma"
      class: n
      field: "Goods and tools"
      gloss: "bench"
      concept: bench
      source: {kind: coined}
    - form: "tamwakaq"
      class: n
      field: "Goods and tools"
      gloss: "jar"
      concept: jar
      source: {kind: coined}
    - form: "yuwama"
      class: n
      field: "Goods and tools"
      gloss: "bottle"
      concept: bottle
      source: {kind: coined}
    - form: "raiwu"
      class: n
      field: "Goods and tools"
      gloss: "basket"
      concept: basket
      source: {kind: coined}
    - form: "unta"
      class: n
      field: "Goods and tools"
      gloss: "bag"
      concept: bag
      source: {kind: coined}
    - form: "walan"
      class: n
      field: "Goods and tools"
      gloss: "hammer"
      concept: hammer
      source: {kind: coined}
    - form: "kitwu"
      class: n
      field: "Goods and tools"
      gloss: "rope"
      concept: rope
      source: {kind: coined}
    - form: "kutakwik"
      class: n
      field: "Goods and tools"
      gloss: "cord"
      concept: cord
      source: {kind: coined}
    - form: "qilnaichu"
      class: n
      field: "Goods and tools"
      gloss: "needle"
      concept: needle
      source: {kind: coined}
    - form: "uqwa"
      class: n
      field: "Goods and tools"
      gloss: "flame"
      concept: flame
      source: {kind: coined}
    - form: "luqwaqu"
      class: n
      field: "Goods and tools"
      gloss: "smoke"
      concept: smoke
      source: {kind: coined}
    - form: "qupachu"
      class: n
      field: "Goods and tools"
      gloss: "ash"
      concept: ash
      source: {kind: coined}
    - form: "kimquy"
      class: n
      field: "Goods and tools"
      gloss: "coal"
      concept: coal
      source: {kind: coined}
    - form: "mamqi"
      class: n
      field: "Goods and tools"
      gloss: "torch"
      concept: torch
      source: {kind: coined}
    - form: "raichak"
      class: n
      field: "Goods and tools"
      gloss: "candle"
      concept: candle
      source: {kind: coined}
    - form: "qulila"
      class: n
      field: "Goods and tools"
      gloss: "garment"
      concept: garment
      source: {kind: coined}
    - form: "lupra"
      class: n
      field: "Goods and tools"
      gloss: "shirt"
      concept: shirt
      source: {kind: coined}
    - form: "laikwu"
      class: n
      field: "Goods and tools"
      gloss: "cloak"
      concept: cloak
      source: {kind: coined}
    - form: "ikwar"
      class: n
      field: "Goods and tools"
      gloss: "belt"
      concept: belt
      source: {kind: coined}
    - form: "unuchan"
      class: n
      field: "Goods and tools"
      gloss: "shoe"
      concept: shoe
      source: {kind: coined}
    - form: "nilna"
      class: n
      field: "Goods and tools"
      gloss: "boot"
      concept: boot
      source: {kind: coined}
    - form: "wumwik"
      class: n
      field: "Goods and tools"
      gloss: "gate"
      concept: gate
      source: {kind: coined}
    - form: "kipaq"
      class: n
      field: "Goods and tools"
      gloss: "barrier"
      concept: barrier
      source: {kind: coined}
    - form: "pinki"
      class: n
      field: "Goods and tools"
      gloss: "wood"
      concept: wood
      source: {kind: coined}
    - form: "qamqiw"
      class: n
      field: "Goods and tools"
      gloss: "metal"
      concept: metal
      source: {kind: coined}
    - form: "mitraipu"
      class: n
      field: "Goods and tools"
      gloss: "clay"
      concept: clay
      source: {kind: coined}
    - form: "yaimkarwun"
      class: n
      field: "Goods and tools"
      gloss: "leather"
      concept: leather
      source: {kind: coined}
    - form: "kaqitu"
      class: n
      field: "Goods and tools"
      gloss: "wool"
      concept: wool
      source: {kind: coined}
    - form: "rawali"
      class: n
      field: "Goods and tools"
      gloss: "thread"
      concept: thread
      source: {kind: coined}
    - form: "arqa"
      class: n
      field: "The world outside"
      gloss: "earth"
      concept: earth
      source: {kind: coined}
    - form: "matwi"
      class: n
      field: "The world outside"
      gloss: "soil"
      concept: soil
      source: {kind: coined}
    - form: "rakaqra"
      class: n
      field: "The world outside"
      gloss: "rock"
      concept: rock
      source: {kind: coined}
    - form: "mulpaq"
      class: n
      field: "The world outside"
      gloss: "sand"
      concept: sand
      source: {kind: coined}
    - form: "nipriqwi"
      class: n
      field: "The world outside"
      gloss: "mud"
      concept: mud
      source: {kind: coined}
    - form: "tilqimku"
      class: n
      field: "The world outside"
      gloss: "dust"
      concept: dust
      source: {kind: coined}
    - form: "mirtutqa"
      class: n
      field: "The world outside"
      gloss: "land"
      concept: land
      source: {kind: coined}
    - form: "rahuqrin"
      class: n
      field: "The world outside"
      gloss: "mountain"
      concept: mountain
      source: {kind: coined}
    - form: "munqala"
      class: n
      field: "The world outside"
      gloss: "hill"
      concept: hill
      source: {kind: coined}
    - form: "pumaru"
      class: n
      field: "The world outside"
      gloss: "valley"
      concept: valley
      source: {kind: coined}
    - form: "iralu"
      class: n
      field: "The world outside"
      gloss: "a plain; flat open land"
      concept: plain-landform
      source: {kind: coined}
    - form: "rinkuta"
      class: n
      field: "The world outside"
      gloss: "forest"
      concept: forest
      source: {kind: coined}
    - form: "qitqimpi"
      class: n
      field: "The world outside"
      gloss: "field"
      concept: field
      source: {kind: coined}
    - form: "katimpuk"
      class: n
      field: "The world outside"
      gloss: "cave"
      concept: cave
      source: {kind: coined}
    - form: "yawiqinta"
      class: n
      field: "The world outside"
      gloss: "river"
      concept: river
      built: ["yawi", "qinta"]
      source: {kind: coined}
    - form: "kipulu"
      class: n
      field: "The world outside"
      gloss: "stream"
      concept: stream
      source: {kind: coined}
    - form: "umwaimku"
      class: n
      field: "The world outside"
      gloss: "lake"
      concept: lake
      source: {kind: coined}
    - form: "qupqak"
      class: n
      field: "The world outside"
      gloss: "sea"
      concept: sea
      source: {kind: coined}
    - form: "qupqakquw"
      class: n
      field: "The world outside"
      gloss: "ocean"
      concept: ocean
      built: ["qupqak", "quw"]
      source: {kind: coined}
    - form: "wakaqwu"
      class: n
      field: "The world outside"
      gloss: "shore"
      concept: shore
      source: {kind: coined}
    - form: "mipapran"
      class: n
      field: "The world outside"
      gloss: "rain"
      concept: rain
      source: {kind: coined}
    - form: "miqakur"
      class: n
      field: "The world outside"
      gloss: "snow"
      concept: snow
      source: {kind: coined}
    - form: "tucha"
      class: n
      field: "The world outside"
      gloss: "sky"
      concept: sky
      source: {kind: coined}
    - form: "wati"
      class: n
      field: "The world outside"
      gloss: "sun"
      concept: sun
      source: {kind: coined}
    - form: "rumitwuy"
      class: n
      field: "The world outside"
      gloss: "the moon; a month"
      concept: [moon, month]
      source: {kind: coined}
    - form: "rirpi"
      class: n
      field: "The world outside"
      gloss: "star"
      concept: star
      source: {kind: coined}
    - form: "yaipqa"
      class: n
      field: "The world outside"
      gloss: "cloud"
      concept: cloud
      source: {kind: coined}
    - form: "kayiqwu"
      class: n
      field: "The world outside"
      gloss: "wind"
      concept: wind
      source: {kind: coined}
    - form: "naiqa"
      class: n
      field: "The world outside"
      gloss: "storm"
      concept: storm
      source: {kind: coined}
    - form: "tucharimqi"
      class: n
      field: "The world outside"
      gloss: "thunder"
      concept: thunder
      built: ["tucha", "rimqi"]
      source: {kind: coined}
    - form: "tuchatirka"
      class: n
      field: "The world outside"
      gloss: "lightning"
      concept: lightning
      built: ["tucha", "tirka"]
      source: {kind: coined}
    - form: "chaqaq"
      class: n
      field: "The world outside"
      gloss: "plant"
      concept: plant
      source: {kind: coined}
    - form: "chumu"
      class: n
      field: "The world outside"
      gloss: "tree"
      concept: tree
      source: {kind: coined}
    - form: "uwurna"
      class: n
      field: "The world outside"
      gloss: "leaf"
      concept: leaf
      source: {kind: coined}
    - form: "arpaqwi"
      class: n
      field: "The world outside"
      gloss: "root"
      concept: root
      source: {kind: coined}
    - form: "chamuki"
      class: n
      field: "The world outside"
      gloss: "branch"
      concept: branch
      source: {kind: coined}
    - form: "taimpi"
      class: n
      field: "The world outside"
      gloss: "flower"
      concept: flower
      source: {kind: coined}
    - form: "laqatwi"
      class: n
      field: "The world outside"
      gloss: "fruit"
      concept: fruit
      source: {kind: coined}
    - form: "rutrinwa"
      class: n
      field: "The world outside"
      gloss: "seed"
      concept: seed
      source: {kind: coined}
    - form: "qiqapqi"
      class: n
      field: "The world outside"
      gloss: "grass"
      concept: grass
      source: {kind: coined}
    - form: "puratuw"
      class: n
      field: "The world outside"
      gloss: "animal"
      concept: animal
      source: {kind: coined}
    - form: "tuqriqwa"
      class: n
      field: "The world outside"
      gloss: "beast"
      concept: beast
      source: {kind: coined}
    - form: "ikitak"
      class: n
      field: "The world outside"
      gloss: "bird"
      concept: bird
      source: {kind: coined}
    - form: "amitiq"
      class: n
      field: "The world outside"
      gloss: "fish"
      concept: fish
      source: {kind: coined}
    - form: "hatqaru"
      class: n
      field: "The world outside"
      gloss: "insect"
      concept: insect
      source: {kind: coined}
    - form: "lanqiku"
      class: n
      field: "The world outside"
      gloss: "worm"
      concept: worm
      source: {kind: coined}
    - form: "chiqra"
      class: adj
      field: "The world outside"
      gloss: "wet"
      concept: wet
      source: {kind: coined}
    - form: "nuluk"
      class: adj
      field: "The world outside"
      gloss: "dry"
      concept: dry
      source: {kind: coined}
    - form: "narniqra"
      class: adj
      field: "The world outside"
      gloss: "bright"
      concept: bright
      source: {kind: coined}
    - form: "lamwi"
      class: adj
      field: "The world outside"
      gloss: "dark"
      concept: dark
      source: {kind: coined}
    - form: "aqrawan"
      class: adj
      field: "The world outside"
      gloss: "clear; without clouds"
      concept: clear-weather
      source: {kind: coined}
    - form: "marmurka"
      class: adj
      field: "The world outside"
      gloss: "cloudy"
      concept: cloudy
      source: {kind: coined}
    - form: "kaiti"
      class: n
      field: "The world outside"
      gloss: "north"
      concept: north
      source: {kind: coined}
    - form: "nipqik"
      class: n
      field: "The world outside"
      gloss: "south"
      concept: south
      source: {kind: coined}
    - form: "wanquwuw"
      class: n
      field: "The world outside"
      gloss: "east"
      concept: east
      source: {kind: coined}
    - form: "mapiqak"
      class: n
      field: "The world outside"
      gloss: "west"
      concept: west
      source: {kind: coined}
    - form: "rura"
      class: num
      field: "Numbers and colors"
      gloss: "one"
      concept: one
      source: {kind: coined}
    - form: "kuwur"
      class: num
      field: "Numbers and colors"
      gloss: "two"
      concept: two
      source: {kind: coined}
    - form: "nichuk"
      class: num
      field: "Numbers and colors"
      gloss: "three"
      concept: three
      source: {kind: coined}
    - form: "chipquy"
      class: num
      field: "Numbers and colors"
      gloss: "four"
      concept: four
      source: {kind: coined}
    - form: "luqik"
      class: num
      field: "Numbers and colors"
      gloss: "five"
      concept: five
      source: {kind: coined}
    - form: "wilta"
      class: num
      field: "Numbers and colors"
      gloss: "six"
      concept: six
      source: {kind: coined}
    - form: "kinaka"
      class: num
      field: "Numbers and colors"
      gloss: "seven"
      concept: seven
      source: {kind: coined}
    - form: "matraq"
      class: num
      field: "Numbers and colors"
      gloss: "eight"
      concept: eight
      source: {kind: coined}
    - form: "nulqa"
      class: num
      field: "Numbers and colors"
      gloss: "nine"
      concept: nine
      source: {kind: coined}
    - form: "waimku"
      class: num
      field: "Numbers and colors"
      gloss: "ten"
      concept: ten
      source: {kind: coined}
    - form: "kuwurwaimku"
      class: num
      field: "Numbers and colors"
      gloss: "twenty"
      concept: twenty
      built: ["kuwur", "waimku"]
      source: {kind: coined}
    - form: "muhi"
      class: num
      field: "Numbers and colors"
      gloss: "a hundred"
      concept: hundred
      source: {kind: coined}
    - form: "waimkumuhi"
      class: num
      field: "Numbers and colors"
      gloss: "a thousand"
      concept: thousand
      built: ["waimku", "muhi"]
      source: {kind: coined}
    - form: "milu"
      class: adj
      field: "Numbers and colors"
      gloss: "first; the place before the second"
      concept: first
      source: {kind: coined}
    - form: "upqu"
      class: adj
      field: "Numbers and colors"
      gloss: "second; the place after the first"
      concept: second
      source: {kind: coined}
    - form: "yiwa"
      class: adj
      field: "Numbers and colors"
      gloss: "third; the place after the second"
      concept: third
      source: {kind: coined}
    - form: "chunqumi"
      class: n
      field: "Numbers and colors"
      gloss: "a half"
      concept: half
      source: {kind: coined}
    - form: "wapqalu"
      class: adj
      field: "Numbers and colors"
      gloss: "many"
      concept: many
      source: {kind: coined}
    - form: "ramwa"
      class: adj
      field: "Numbers and colors"
      gloss: "few"
      concept: few
      source: {kind: coined}
    - form: "awumpi"
      class: pron
      field: "Numbers and colors"
      gloss: "none; nothing; not any"
      concept: none
      source: {kind: coined}
    - form: "napqan"
      class: num
      field: "Numbers and colors"
      gloss: "zero"
      concept: zero
      source: {kind: coined}
    - form: "chapra"
      class: part
      field: "Numbers and colors"
      gloss: "marks a number's position in order, such as fourth or fifth; placed before the cardinal: chapra chipquy, fourth; chapra luqik, fifth"
      concept: ordinal-construction
      source: {kind: coined}
    - form: "tilamkuk"
      class: n
      field: "Numbers and colors"
      gloss: "a quarter"
      concept: quarter
      source: {kind: coined}
    - form: "yawalmi"
      class: n
      field: "Numbers and colors"
      gloss: "a whole; the entire thing"
      concept: whole
      source: {kind: coined}
    - form: "mitaqin"
      class: adj
      field: "Numbers and colors"
      gloss: "all"
      concept: all
      source: {kind: coined}
    - form: "mikrupan"
      class: adj
      field: "Numbers and colors"
      gloss: "some"
      concept: some
      source: {kind: coined}
    - form: "kayimuy"
      class: adj
      field: "Numbers and colors"
      gloss: "much"
      concept: much
      source: {kind: coined}
    - form: "lunpamka"
      class: adj
      field: "Numbers and colors"
      gloss: "little"
      concept: little-quantity
      source: {kind: coined}
    - form: "chanta"
      class: adj
      field: "Numbers and colors"
      gloss: "enough"
      concept: enough
      source: {kind: coined}
    - form: "qahukwuy"
      class: adv
      field: "Numbers and colors"
      gloss: "more"
      concept: more
      source: {kind: coined}
    - form: "tinpak"
      class: adj
      field: "Numbers and colors"
      gloss: "less"
      concept: less
      source: {kind: coined}
    - form: "chanqurur"
      class: adv
      field: "Numbers and colors"
      gloss: "most"
      concept: most
      source: {kind: coined}
    - form: "numi"
      class: adj
      field: "Numbers and colors"
      gloss: "least"
      concept: least
      source: {kind: coined}
    - form: "hampuq"
      class: adj
      field: "Numbers and colors"
      gloss: "equal; the same in measure"
      concept: equal
      source: {kind: coined}
    - form: "kuqru"
      class: adj
      field: "Numbers and colors"
      gloss: "each"
      concept: each
      source: {kind: coined}
    - form: "inilta"
      class: adj
      field: "Numbers and colors"
      gloss: "every"
      concept: every
      source: {kind: coined}
    - form: "chiqar"
      class: adj
      field: "Numbers and colors"
      gloss: "both (the two together)"
      concept: both
      source: {kind: coined}
    - form: "qalwin"
      class: adj
      field: "Numbers and colors"
      gloss: "either (one of two)"
      concept: either
      source: {kind: coined}
    - form: "mupawin"
      class: adj
      field: "Numbers and colors"
      gloss: "neither (not one of two)"
      concept: neither
      source: {kind: coined}
    - form: "yakumi"
      class: adv
      field: "Numbers and colors"
      gloss: "about; roughly"
      concept: about
      source: {kind: coined}
    - form: "yapik"
      class: adv
      field: "Numbers and colors"
      gloss: "almost"
      concept: almost
      source: {kind: coined}
    - form: "pakrarqu"
      class: adv
      field: "Numbers and colors"
      gloss: "exactly"
      concept: exactly
      source: {kind: coined}
    - form: "qumwailti"
      class: n
      field: "Numbers and colors"
      gloss: "a number"
      concept: number
      source: {kind: coined}
    - form: "puwu"
      class: n
      field: "Numbers and colors"
      gloss: "an amount"
      concept: amount
      source: {kind: coined}
    - form: "pahinai"
      class: v
      field: "Numbers and colors"
      gloss: "to measure"
      concept: measure-verb
      source: {kind: coined}
    - form: "muchakai"
      class: v
      field: "Numbers and colors"
      gloss: "to count"
      concept: count-verb
      source: {kind: coined}
    - form: "nuchalka"
      class: adj
      field: "Numbers and colors"
      gloss: "black"
      concept: black
      source: {kind: coined}
    - form: "chawu"
      class: adj
      field: "Numbers and colors"
      gloss: "white"
      concept: white
      source: {kind: coined}
    - form: "larnuwi"
      class: adj
      field: "Numbers and colors"
      gloss: "red"
      concept: red
      source: {kind: coined}
    - form: "tanali"
      class: adj
      field: "Numbers and colors"
      gloss: "green"
      concept: green
      source: {kind: coined}
    - form: "wina"
      class: adj
      field: "Numbers and colors"
      gloss: "yellow"
      concept: yellow
      source: {kind: coined}
    - form: "nakalun"
      class: adj
      field: "Numbers and colors"
      gloss: "blue"
      concept: blue
      source: {kind: coined}
    - form: "marqaqiq"
      class: adj
      field: "Numbers and colors"
      gloss: "gray"
      concept: grey
      source: {kind: coined}
    - form: "ritra"
      class: adj
      field: "Numbers and colors"
      gloss: "brown"
      concept: brown
      source: {kind: coined}
    - form: "nunumin"
      class: adj
      field: "Numbers and colors"
      gloss: "light in color"
      concept: light-colour
      source: {kind: coined}
    - form: "chantampiq"
      class: adj
      field: "Numbers and colors"
      gloss: "pale"
      concept: pale
      source: {kind: coined}
    - form: "yaipurpa"
      class: adj
      field: "Numbers and colors"
      gloss: "clear; easy to see through"
      concept: clear-appearance
      source: {kind: coined}
    - form: "qilnan"
      class: adj
      field: "Numbers and colors"
      gloss: "opaque"
      concept: opaque
      source: {kind: coined}
    - form: "lumu"
      class: adj
      field: "Numbers and colors"
      gloss: "transparent"
      concept: transparent
      source: {kind: coined}
    - form: "kamuli"
      class: adj
      field: "Numbers and colors"
      gloss: "shiny"
      concept: shiny
      source: {kind: coined}
    - form: "yumpaiprak"
      class: adj
      field: "Numbers and colors"
      gloss: "dull; not shiny"
      concept: dull-appearance
      source: {kind: coined}
    - form: "mirti"
      class: adj
      field: "Numbers and colors"
      gloss: "plain; without a pattern"
      concept: plain-pattern
      source: {kind: coined}
    - form: "qutaqwu"
      class: adj
      field: "Numbers and colors"
      gloss: "spotted"
      concept: spotted
      source: {kind: coined}
    - form: "wutiqa"
      class: adj
      field: "Numbers and colors"
      gloss: "striped"
      concept: striped
      source: {kind: coined}
    - form: "yachitai"
      class: v
      field: "Acts"
      gloss: "to be"
      concept: be
      source: {kind: coined}
    - form: "qurikai"
      class: v
      field: "Acts"
      gloss: "to have"
      concept: have
      source: {kind: coined}
    - form: "kuqruqai"
      class: v
      field: "Acts"
      gloss: "to go"
      concept: go
      source: {kind: coined}
    - form: "lamqulai"
      class: v
      field: "Acts"
      gloss: "to come"
      concept: come
      source: {kind: coined}
    - form: "chamai"
      class: v
      field: "Acts"
      gloss: "to give"
      concept: give
      source: {kind: coined}
    - form: "ulpinai"
      class: v
      field: "Acts"
      gloss: "to take"
      concept: take
      source: {kind: coined}
    - form: "muqumai"
      class: v
      field: "Acts"
      gloss: "to make"
      concept: make
      source: {kind: coined}
    - form: "rinqalai"
      class: v
      field: "Acts"
      gloss: "to do"
      concept: do
      source: {kind: coined}
    - form: "minai"
      class: v
      field: "Acts"
      gloss: "to say"
      concept: say
      source: {kind: coined}
    - form: "rukikai"
      class: v
      field: "Acts"
      gloss: "to speak"
      concept: speak
      source: {kind: coined}
    - form: "malmirai"
      class: v
      field: "Acts"
      gloss: "to know"
      concept: know
      source: {kind: coined}
    - form: "rakai"
      class: v
      field: "Acts"
      gloss: "to think"
      concept: think
      source: {kind: coined}
    - form: "kaqwinai"
      class: v
      field: "Acts"
      gloss: "to want"
      concept: want
      source: {kind: coined}
    - form: "mukai"
      class: v
      field: "Acts"
      gloss: "to live"
      concept: live
      source: {kind: coined}
    - form: "nuraqai"
      class: v
      field: "Acts"
      gloss: "to die"
      concept: die
      source: {kind: coined}
    - form: "laqikai"
      class: v
      field: "Acts"
      gloss: "to walk"
      concept: walk
      source: {kind: coined}
    - form: "itai"
      class: v
      field: "Acts"
      gloss: "to run"
      concept: run
      source: {kind: coined}
    - form: "chapqiqai"
      class: v
      field: "Acts"
      gloss: "to sit"
      concept: sit
      source: {kind: coined}
    - form: "nirqaqai"
      class: v
      field: "Acts"
      gloss: "to stand"
      concept: stand
      source: {kind: coined}
    - form: "tampukai"
      class: v
      field: "Acts"
      gloss: "to lie down"
      concept: lie-down
      source: {kind: coined}
    - form: "wanukai"
      class: v
      field: "Acts"
      gloss: "to hold"
      concept: hold
      source: {kind: coined}
    - form: "likrawai"
      class: v
      field: "Acts"
      gloss: "to bring"
      concept: bring
      source: {kind: coined}
    - form: "antarai"
      class: v
      field: "Acts"
      gloss: "to put"
      concept: put
      source: {kind: coined}
    - form: "awikai"
      class: v
      field: "Acts"
      gloss: "to find"
      concept: find
      source: {kind: coined}
    - form: "yachamai"
      class: v
      field: "Acts"
      gloss: "to lose"
      concept: lose
      source: {kind: coined}
    - form: "ailwalai"
      class: v
      field: "Acts"
      gloss: "to open"
      concept: open
      source: {kind: coined}
    - form: "lankakai"
      class: v
      field: "Acts"
      gloss: "to close"
      concept: close
      source: {kind: coined}
    - form: "tatamai"
      class: v
      field: "Acts"
      gloss: "to begin"
      concept: begin
      source: {kind: coined}
    - form: "qipukai"
      class: v
      field: "Acts"
      gloss: "to end"
      concept: end
      source: {kind: coined}
    - form: "tawakai"
      class: v
      field: "Acts"
      gloss: "to exist"
      concept: exist
      source: {kind: coined}
    - form: "wumai"
      class: v
      field: "Acts"
      gloss: "to belong"
      concept: belong
      source: {kind: coined}
    - form: "pupai"
      class: v
      field: "Acts"
      gloss: "to become"
      concept: become
      source: {kind: coined}
    - form: "rilkakai"
      class: v
      field: "Acts"
      gloss: "to remain"
      concept: remain
      source: {kind: coined}
    - form: "yimai"
      class: v
      field: "Acts"
      gloss: "to leave"
      concept: leave
      source: {kind: coined}
    - form: "rilnumai"
      class: v
      field: "Acts"
      gloss: "to arrive"
      concept: arrive
      source: {kind: coined}
    - form: "iyanai"
      class: v
      field: "Acts"
      gloss: "to crawl"
      concept: crawl
      source: {kind: coined}
    - form: "chatiqai"
      class: v
      field: "Acts"
      gloss: "to jump"
      concept: jump
      source: {kind: coined}
    - form: "kulaqai"
      class: v
      field: "Acts"
      gloss: "to fall"
      concept: fall
      source: {kind: coined}
    - form: "uruqai"
      class: v
      field: "Acts"
      gloss: "to rise"
      concept: rise
      source: {kind: coined}
    - form: "mikwatai"
      class: v
      field: "Acts"
      gloss: "to enter"
      concept: enter
      source: {kind: coined}
    - form: "ripai"
      class: v
      field: "Acts"
      gloss: "to exit"
      concept: exit
      source: {kind: coined}
    - form: "mainirai"
      class: v
      field: "Acts"
      gloss: "to return"
      concept: return
      source: {kind: coined}
    - form: "wapriqai"
      class: v
      field: "Acts"
      gloss: "to follow"
      concept: follow
      source: {kind: coined}
    - form: "wakapai"
      class: v
      field: "Acts"
      gloss: "to lead"
      concept: lead
      source: {kind: coined}
    - form: "kantukai"
      class: v
      field: "Acts"
      gloss: "to carry"
      concept: carry
      source: {kind: coined}
    - form: "tiqrapai"
      class: v
      field: "Acts"
      gloss: "to move"
      concept: move
      source: {kind: coined}
    - form: "rapukai"
      class: v
      field: "Acts"
      gloss: "to push"
      concept: push
      source: {kind: coined}
    - form: "wimpupai"
      class: v
      field: "Acts"
      gloss: "to pull"
      concept: pull
      source: {kind: coined}
    - form: "tayiwai"
      class: v
      field: "Acts"
      gloss: "to lift"
      concept: lift
      source: {kind: coined}
    - form: "ripqiqai"
      class: v
      field: "Acts"
      gloss: "to drop"
      concept: drop
      source: {kind: coined}
    - form: "pupqawai"
      class: v
      field: "Acts"
      gloss: "to throw"
      concept: throw
      source: {kind: coined}
    - form: "marpiqai"
      class: v
      field: "Acts"
      gloss: "to catch"
      concept: catch
      source: {kind: coined}
    - form: "turkuqai"
      class: v
      field: "Acts"
      gloss: "to build"
      concept: build
      source: {kind: coined}
    - form: "patalai"
      class: v
      field: "Acts"
      gloss: "to create"
      concept: create
      source: {kind: coined}
    - form: "nimaqai"
      class: v
      field: "Acts"
      gloss: "to break"
      concept: break
      source: {kind: coined}
    - form: "kakwuqai"
      class: v
      field: "Acts"
      gloss: "to destroy"
      concept: destroy
      source: {kind: coined}
    - form: "namai"
      class: v
      field: "Acts"
      gloss: "to repair"
      concept: repair
      source: {kind: coined}
    - form: "uqwakai"
      class: v
      field: "Acts"
      gloss: "to change"
      concept: change-verb
      source: {kind: coined}
    - form: "yuliwai"
      class: v
      field: "Acts"
      gloss: "to tell"
      concept: tell
      source: {kind: coined}
    - form: "qaikwuwai"
      class: v
      field: "Acts"
      gloss: "to ask"
      concept: ask
      source: {kind: coined}
    - form: "takraqai"
      class: v
      field: "Acts"
      gloss: "to answer"
      concept: answer
      source: {kind: coined}
    - form: "ularai"
      class: v
      field: "Acts"
      gloss: "to call"
      concept: call
      source: {kind: coined}
    - form: "kichitai"
      class: v
      field: "Acts"
      gloss: "to shout"
      concept: shout
      source: {kind: coined}
    - form: "rulukai"
      class: v
      field: "Acts"
      gloss: "to whisper"
      concept: whisper
      source: {kind: coined}
    - form: "wipiqai"
      class: v
      field: "Acts"
      gloss: "to explain"
      concept: explain
      source: {kind: coined}
    - form: "qamqunai"
      class: v
      field: "Acts"
      gloss: "to name"
      concept: name-verb
      source: {kind: coined}
    - form: "upikai"
      class: v
      field: "Acts"
      gloss: "to believe"
      concept: believe
      source: {kind: coined}
    - form: "waqulai"
      class: v
      field: "Acts"
      gloss: "to understand"
      concept: understand
      source: {kind: coined}
    - form: "qimwaqai"
      class: v
      field: "Acts"
      gloss: "to remember"
      concept: remember
      source: {kind: coined}
    - form: "yankuqai"
      class: v
      field: "Acts"
      gloss: "to forget"
      concept: forget
      source: {kind: coined}
    - form: "mahakai"
      class: v
      field: "Acts"
      gloss: "to learn"
      concept: learn
      source: {kind: coined}
    - form: "talunai"
      class: v
      field: "Acts"
      gloss: "to teach"
      concept: teach
      source: {kind: coined}
    - form: "chutakai"
      class: v
      field: "Acts"
      gloss: "to decide"
      concept: decide
      source: {kind: coined}
    - form: "irmakai"
      class: v
      field: "Acts"
      gloss: "to imagine"
      concept: imagine
      source: {kind: coined}
    - form: "tawulai"
      class: v
      field: "Acts"
      gloss: "to need"
      concept: need-verb
      source: {kind: coined}
    - form: "naimiwai"
      class: v
      field: "Acts"
      gloss: "to wish"
      concept: wish-verb
      source: {kind: coined}
    - form: "mapulai"
      class: v
      field: "Acts"
      gloss: "to hope"
      concept: hope-verb
      source: {kind: coined}
    - form: "nutimai"
      class: v
      field: "Acts"
      gloss: "to intend"
      concept: intend
      source: {kind: coined}
    - form: "piwai"
      class: v
      field: "Acts"
      gloss: "to choose"
      concept: choose
      source: {kind: coined}
    - form: "laikrapai"
      class: v
      field: "Acts"
      gloss: "to prefer"
      concept: prefer
      source: {kind: coined}
    - form: "piqaqai"
      class: v
      field: "Acts"
      gloss: "to try"
      concept: try
      source: {kind: coined}
    - form: "chawurai"
      class: v
      field: "Acts"
      gloss: "to search"
      concept: search
      source: {kind: coined}
    - form: "yalnalai"
      class: v
      field: "Acts"
      gloss: "to meet"
      concept: meet
      source: {kind: coined}
    - form: "karukai"
      class: v
      field: "Acts"
      gloss: "to help"
      concept: help
      source: {kind: coined}
    - form: "riltuwai"
      class: v
      field: "Acts"
      gloss: "to share"
      concept: share
      source: {kind: coined}
    - form: "rinutai"
      class: v
      field: "Acts"
      gloss: "to trade"
      concept: trade
      source: {kind: coined}
    - form: "purapai"
      class: v
      field: "Acts"
      gloss: "to buy"
      concept: buy
      source: {kind: coined}
    - form: "qurumai"
      class: v
      field: "Acts"
      gloss: "to sell"
      concept: sell
      source: {kind: coined}
    - form: "wutulai"
      class: v
      field: "Acts"
      gloss: "to promise"
      concept: promise-verb
      source: {kind: coined}
    - form: "naipqarai"
      class: v
      field: "Acts"
      gloss: "to thank"
      concept: thank-verb
      source: {kind: coined}
    - form: "ranurai"
      class: v
      field: "Acts"
      gloss: "to forgive"
      concept: forgive-verb
      source: {kind: coined}
    - form: "tawirai"
      class: v
      field: "Acts"
      gloss: "to refuse"
      concept: refuse-verb
      source: {kind: coined}
    - form: "iqrimai"
      class: v
      field: "Acts"
      gloss: "to agree"
      concept: agree-verb
      source: {kind: coined}
    - form: "chikwaqai"
      class: v
      field: "Acts"
      gloss: "to fight"
      concept: fight
      source: {kind: coined}
    - form: "kalitai"
      class: v
      field: "Acts"
      gloss: "to hit"
      concept: hit
      source: {kind: coined}
    - form: "wiprirai"
      class: v
      field: "Acts"
      gloss: "to kill"
      concept: kill
      source: {kind: coined}
    - form: "nuntunai"
      class: v
      field: "Acts"
      gloss: "to defend"
      concept: defend
      source: {kind: coined}
    - form: "tunapai"
      class: v
      field: "Acts"
      gloss: "to attack"
      concept: attack
      source: {kind: coined}
    - form: "wararai"
      class: v
      field: "Acts"
      gloss: "to flee"
      concept: flee
      source: {kind: coined}
    - form: "inqiwai"
      class: v
      field: "Acts"
      gloss: "to threaten"
      concept: threaten
      source: {kind: coined}
    - form: "ruqrakai"
      class: v
      field: "Acts"
      gloss: "to stop"
      concept: stop
      source: {kind: coined}
    - form: "ratrikai"
      class: v
      field: "Acts"
      gloss: "to continue"
      concept: continue
      source: {kind: coined}
    - form: "taikarai"
      class: v
      field: "Acts"
      gloss: "to wait"
      concept: wait
      source: {kind: coined}
    - form: "chitai"
      class: v
      field: "Acts"
      gloss: "to happen"
      concept: happen
      source: {kind: coined}
    - form: "huturai"
      class: v
      field: "Acts"
      gloss: "to kneel"
      concept: kneel
      source: {kind: coined}
    - form: "qanarai"
      class: v
      field: "Acts"
      gloss: "to bend"
      concept: bend
      source: {kind: coined}
    - form: "nuqwuqai"
      class: v
      field: "Acts"
      gloss: "to lean"
      concept: lean
      source: {kind: coined}
    - form: "yinupai"
      class: v
      field: "Acts"
      gloss: "to cover"
      concept: cover-verb
      source: {kind: coined}
    - form: "alkarai"
      class: v
      field: "Acts"
      gloss: "to uncover"
      concept: uncover
      source: {kind: coined}
    - form: "panpakai"
      class: v
      field: "Acts"
      gloss: "to hide"
      concept: hide
      source: {kind: coined}
    - form: "chanakai"
      class: v
      field: "Acts"
      gloss: "to reveal"
      concept: reveal
      source: {kind: coined}
    - form: "wamkikai"
      class: v
      field: "Acts"
      gloss: "to lock"
      concept: lock-verb
      source: {kind: coined}
    - form: "chiquwai"
      class: v
      field: "Acts"
      gloss: "to unlock"
      concept: unlock
      source: {kind: coined}
    - form: "raipaqra"
      class: adv
      field: "Place and time"
      gloss: "here"
      concept: here
      source: {kind: coined}
    - form: "tarmapu"
      class: adv
      field: "Place and time"
      gloss: "there"
      concept: there
      source: {kind: coined}
    - form: "uruy"
      class: adv
      field: "Place and time"
      gloss: "somewhere"
      concept: somewhere
      source: {kind: coined}
    - form: "witaq"
      class: adv
      field: "Place and time"
      gloss: "nowhere"
      concept: nowhere
      source: {kind: coined}
    - form: "nataqa"
      class: adv
      field: "Place and time"
      gloss: "everywhere"
      concept: everywhere
      source: {kind: coined}
    - form: "rutinar"
      class: adv
      field: "Place and time"
      gloss: "near"
      concept: near
      source: {kind: coined}
    - form: "nimuq"
      class: adv
      field: "Place and time"
      gloss: "far"
      concept: far
      source: {kind: coined}
    - form: "miwuk"
      class: part
      field: "Place and time"
      gloss: "beside"
      concept: beside
      source: {kind: coined}
    - form: "kurapqi"
      class: part
      field: "Place and time"
      gloss: "between"
      concept: between
      source: {kind: coined}
    - form: "akrakak"
      class: part
      field: "Place and time"
      gloss: "among"
      concept: among
      source: {kind: coined}
    - form: "rilni"
      class: part
      field: "Place and time"
      gloss: "above"
      concept: above
      source: {kind: coined}
    - form: "qaruy"
      class: part
      field: "Place and time"
      gloss: "below"
      concept: below
      source: {kind: coined}
    - form: "parpa"
      class: part
      field: "Place and time"
      gloss: "under"
      concept: under
      source: {kind: coined}
    - form: "wipu"
      class: part
      field: "Place and time"
      gloss: "over"
      concept: over
      source: {kind: coined}
    - form: "kiwaqru"
      class: part
      field: "Place and time"
      gloss: "inside"
      concept: inside
      source: {kind: coined}
    - form: "maikukwa"
      class: part
      field: "Place and time"
      gloss: "outside"
      concept: outside
      source: {kind: coined}
    - form: "riqwun"
      class: part
      field: "Place and time"
      gloss: "beyond"
      concept: beyond
      source: {kind: coined}
    - form: "rawik"
      class: part
      field: "Place and time"
      gloss: "before; in front of"
      concept: before-spatial
      source: {kind: coined}
    - form: "malnak"
      class: part
      field: "Place and time"
      gloss: "behind"
      concept: behind
      source: {kind: coined}
    - form: "lartu"
      class: adv
      field: "Place and time"
      gloss: "on the left"
      concept: left-direction
      source: {kind: coined}
    - form: "latwin"
      class: adv
      field: "Place and time"
      gloss: "on the right"
      concept: right-direction
      source: {kind: coined}
    - form: "hulwa"
      class: n
      field: "Place and time"
      gloss: "center"
      concept: center
      source: {kind: coined}
    - form: "tuwipru"
      class: adv
      field: "Place and time"
      gloss: "up"
      concept: up
      source: {kind: coined}
    - form: "ruwaku"
      class: adv
      field: "Place and time"
      gloss: "down"
      concept: down
      source: {kind: coined}
    - form: "chalilir"
      class: adv
      field: "Place and time"
      gloss: "forward"
      concept: forward
      source: {kind: coined}
    - form: "tuwilka"
      class: adv
      field: "Place and time"
      gloss: "backward"
      concept: backward
      source: {kind: coined}
    - form: "timwur"
      class: part
      field: "Place and time"
      gloss: "toward"
      concept: toward
      source: {kind: coined}
    - form: "arupquy"
      class: part
      field: "Place and time"
      gloss: "away from"
      concept: away
      source: {kind: coined}
    - form: "kayipa"
      class: part
      field: "Place and time"
      gloss: "through"
      concept: through
      source: {kind: coined}
    - form: "mayuy"
      class: part
      field: "Place and time"
      gloss: "across"
      concept: across
      source: {kind: coined}
    - form: "kinwiq"
      class: part
      field: "Place and time"
      gloss: "around"
      concept: around
      source: {kind: coined}
    - form: "apiw"
      class: part
      field: "Place and time"
      gloss: "in"
      concept: in
      source: {kind: coined}
    - form: "timak"
      class: part
      field: "Place and time"
      gloss: "on"
      concept: "on"
      source: {kind: coined}
    - form: "linwa"
      class: part
      field: "Place and time"
      gloss: "at"
      concept: at
      source: {kind: coined}
    - form: "pikruy"
      class: part
      field: "Place and time"
      gloss: "from"
      concept: from
      source: {kind: coined}
    - form: "chumuwak"
      class: part
      field: "Place and time"
      gloss: "to"
      concept: to
      source: {kind: coined}
    - form: "kaitaqu"
      class: n
      field: "Place and time"
      gloss: "a place; a location"
      concept: place-noun
      source: {kind: coined}
    - form: "riprulmu"
      class: n
      field: "Place and time"
      gloss: "a position; where something stands"
      concept: position
      source: {kind: coined}
    - form: "inan"
      class: n
      field: "Place and time"
      gloss: "a direction; the way something lies"
      concept: direction
      source: {kind: coined}
    - form: "titquchi"
      class: n
      field: "Place and time"
      gloss: "a distance; the space between two things"
      concept: distance
      source: {kind: coined}
    - form: "manun"
      class: n
      field: "Place and time"
      gloss: "time"
      concept: time
      source: {kind: coined}
    - form: "winpan"
      class: n
      field: "Place and time"
      gloss: "a moment; a very short time"
      concept: moment
      source: {kind: coined}
    - form: "kitrun"
      class: n
      field: "Place and time"
      gloss: "day"
      concept: day
      source: {kind: coined}
    - form: "waiqra"
      class: n
      field: "Place and time"
      gloss: "night"
      concept: night
      source: {kind: coined}
    - form: "amapqa"
      class: n
      field: "Place and time"
      gloss: "morning"
      concept: morning
      source: {kind: coined}
    - form: "kitrunhulwa"
      class: n
      field: "Place and time"
      gloss: "noon"
      concept: noon
      built: ["kitrun", "hulwa"]
      source: {kind: coined}
    - form: "qaluwaka"
      class: n
      field: "Place and time"
      gloss: "evening"
      concept: evening
      source: {kind: coined}
    - form: "waiqrahulwa"
      class: n
      field: "Place and time"
      gloss: "midnight"
      concept: midnight
      built: ["waiqra", "hulwa"]
      source: {kind: coined}
    - form: "kapqi"
      class: adv
      field: "Place and time"
      gloss: "now"
      concept: now
      source: {kind: coined}
    - form: "kaqumuy"
      class: adv
      field: "Place and time"
      gloss: "then"
      concept: then
      source: {kind: coined}
    - form: "kitrunkapqi"
      class: adv
      field: "Place and time"
      gloss: "today"
      concept: today
      built: ["kitrun", "kapqi"]
      source: {kind: coined}
    - form: "kitrunchimpi"
      class: adv
      field: "Place and time"
      gloss: "yesterday"
      concept: yesterday
      built: ["kitrun", "chimpi"]
      source: {kind: coined}
    - form: "kitrunlaltiq"
      class: adv
      field: "Place and time"
      gloss: "tomorrow"
      concept: tomorrow
      built: ["kitrun", "laltiq"]
      source: {kind: coined}
    - form: "chimpi"
      class: n
      field: "Place and time"
      gloss: "past"
      concept: past
      source: {kind: coined}
    - form: "katwar"
      class: n
      field: "Place and time"
      gloss: "present"
      concept: present
      source: {kind: coined}
    - form: "laltiq"
      class: n
      field: "Place and time"
      gloss: "future"
      concept: future
      source: {kind: coined}
    - form: "nirmun"
      class: part
      field: "Place and time"
      gloss: "before; earlier than"
      concept: before-time
      source: {kind: coined}
    - form: "yatuy"
      class: part
      field: "Place and time"
      gloss: "after"
      concept: after
      source: {kind: coined}
    - form: "paluqwa"
      class: part
      field: "Place and time"
      gloss: "during"
      concept: during
      source: {kind: coined}
    - form: "ruchumu"
      class: part
      field: "Place and time"
      gloss: "while"
      concept: while
      source: {kind: coined}
    - form: "witapuq"
      class: part
      field: "Place and time"
      gloss: "until"
      concept: until
      source: {kind: coined}
    - form: "limqaq"
      class: part
      field: "Place and time"
      gloss: "since (from a time onward)"
      concept: since-time
      source: {kind: coined}
    - form: "kuqaltiq"
      class: adv
      field: "Place and time"
      gloss: "always"
      concept: always
      source: {kind: coined}
    - form: "pulta"
      class: adv
      field: "Place and time"
      gloss: "often"
      concept: often
      source: {kind: coined}
    - form: "karqin"
      class: adv
      field: "Place and time"
      gloss: "sometimes"
      concept: sometimes
      source: {kind: coined}
    - form: "pirnaka"
      class: adv
      field: "Place and time"
      gloss: "rarely"
      concept: rarely
      source: {kind: coined}
    - form: "qalapqu"
      class: adv
      field: "Place and time"
      gloss: "never"
      concept: never
      source: {kind: coined}
    - form: "titana"
      class: adj
      field: "Place and time"
      gloss: "long-lasting; lasting a long time"
      concept: long-duration
      source: {kind: coined}
    - form: "qapawa"
      class: adj
      field: "Place and time"
      gloss: "short-lived; lasting a short time"
      concept: short-duration
      source: {kind: coined}
    - form: "kikilpu"
      class: adj
      field: "Place and time"
      gloss: "brief; over quickly"
      concept: brief-duration
      source: {kind: coined}
    - form: "napraya"
      class: adj
      field: "Place and time"
      gloss: "lasting; continuing for a sustained time"
      concept: lasting-duration
      source: {kind: coined}
    - form: "yatra"
      class: adv
      field: "Place and time"
      gloss: "again"
      concept: again
      source: {kind: coined}
    - form: "humuk"
      class: adv
      field: "Place and time"
      gloss: "once"
      concept: once
      source: {kind: coined}
    - form: "hatumu"
      class: adv
      field: "Place and time"
      gloss: "twice"
      concept: twice
      source: {kind: coined}
    - form: "wirunu"
      class: adv
      field: "Place and time"
      gloss: "repeatedly"
      concept: repeatedly
      source: {kind: coined}
    - form: "yupatun"
      class: adv
      field: "Place and time"
      gloss: "already"
      concept: already
      source: {kind: coined}
    - form: "churiwi"
      class: adv
      field: "Place and time"
      gloss: "still"
      concept: still
      source: {kind: coined}
    - form: "niqwa"
      class: adv
      field: "Place and time"
      gloss: "yet"
      concept: yet
      source: {kind: coined}
    - form: "kiqarmu"
      class: adv
      field: "Place and time"
      gloss: "soon"
      concept: soon
      source: {kind: coined}
    - form: "yiqun"
      class: adv
      field: "Place and time"
      gloss: "later"
      concept: later
      source: {kind: coined}
    - form: "wukrik"
      class: adj
      field: "Place and time"
      gloss: "early"
      concept: early
      source: {kind: coined}
    - form: "kiqir"
      class: adj
      field: "Place and time"
      gloss: "late"
      concept: late
      source: {kind: coined}
    - form: "nuntaqa"
      class: adv
      field: "Place and time"
      gloss: "first (before the other events in a sequence)"
      concept: first-sequence
      source: {kind: coined}
    - form: "qirihu"
      class: adj
      field: "Place and time"
      gloss: "next"
      concept: next
      source: {kind: coined}
    - form: "mipa"
      class: adj
      field: "Place and time"
      gloss: "last"
      concept: last
      source: {kind: coined}
    - form: "qutwaiki"
      class: adv
      field: "Place and time"
      gloss: "finally"
      concept: finally
      source: {kind: coined}
    - form: "qaqaina"
      class: n
      field: "Place and time"
      gloss: "season"
      concept: season
      source: {kind: coined}
    - form: "chatqa"
      class: n
      field: "Place and time"
      gloss: "year"
      concept: year
      source: {kind: coined}
    - form: "maraprak"
      class: n
      field: "Place and time"
      gloss: "dawn"
      concept: dawn
      source: {kind: coined}
    - form: "qapilnu"
      class: n
      field: "Place and time"
      gloss: "dusk"
      concept: dusk
      source: {kind: coined}
    - form: "muwaha"
      class: pron
      field: "Common words"
      gloss: "I; me (the speaker)"
      concept: i
      source: {kind: coined}
    - form: "wamkuq"
      class: pron
      field: "Common words"
      gloss: "my; mine (possession by the speaker)"
      concept: my
      source: {kind: coined}
    - form: "mirar"
      class: pron
      field: "Common words"
      gloss: "you (the person or people addressed)"
      concept: you-reference
      source: {kind: coined}
    - form: "karta"
      class: pron
      field: "Common words"
      gloss: "your; yours (possession by the addressee)"
      concept: your
      source: {kind: coined}
    - form: "kiqwata"
      class: pron
      field: "Common words"
      gloss: "he; she; it"
      concept: [he, she, it]
      source: {kind: coined}
    - form: "raimpa"
      class: pron
      field: "Common words"
      gloss: "they"
      concept: they
      source: {kind: coined}
    - form: "watrurni"
      class: pron
      field: "Common words"
      gloss: "we; us (the speaker and others)"
      concept: we
      source: {kind: coined}
    - form: "tachan"
      class: pron
      field: "Common words"
      gloss: "our; ours (possession by the speaker and others)"
      concept: our
      source: {kind: coined}
    - form: "murmu"
      class: dem
      field: "Common words"
      gloss: "this"
      concept: this
      source: {kind: coined}
    - form: "uqraq"
      class: dem
      field: "Common words"
      gloss: "that"
      concept: that
      source: {kind: coined}
    - form: "qaima"
      class: dem
      field: "Common words"
      gloss: "these"
      concept: these
      source: {kind: coined}
    - form: "ayi"
      class: dem
      field: "Common words"
      gloss: "those"
      concept: those
      source: {kind: coined}
    - form: "kailar"
      class: pron
      field: "Common words"
      gloss: "someone"
      concept: someone
      source: {kind: coined}
    - form: "paqun"
      class: pron
      field: "Common words"
      gloss: "anyone"
      concept: anyone
      source: {kind: coined}
    - form: "kahaini"
      class: pron
      field: "Common words"
      gloss: "everyone"
      concept: everyone
      source: {kind: coined}
    - form: "chirpuk"
      class: pron
      field: "Common words"
      gloss: "no one; not any person"
      concept: no-one
      source: {kind: coined}
    - form: "watqa"
      class: pron
      field: "Common words"
      gloss: "something"
      concept: something
      source: {kind: coined}
    - form: "tanata"
      class: pron
      field: "Common words"
      gloss: "anything"
      concept: anything
      source: {kind: coined}
    - form: "muqwikuy"
      class: pron
      field: "Common words"
      gloss: "everything"
      concept: everything
      source: {kind: coined}
    - form: "chir"
      class: pron
      field: "Common words"
      gloss: "oneself"
      concept: self
      source: {kind: coined}
    - form: "waqwaq"
      class: adj
      field: "Common words"
      gloss: "other; different from the one named"
      concept: other
      source: {kind: coined}
    - form: "quriqu"
      class: adj
      field: "Common words"
      gloss: "another; one more"
      concept: another
      source: {kind: coined}
    - form: "pichinuq"
      class: adj
      field: "Common words"
      gloss: "same; not different"
      concept: same
      source: {kind: coined}
    - form: "namwaq"
      class: adj
      field: "Common words"
      gloss: "different; not the same"
      concept: different
      source: {kind: coined}
    - form: "nurni"
      class: pron
      field: "Speech and the cut"
      gloss: "who? (asks which person)"
      concept: question-who
      source: {kind: coined}
    - form: "lupquy"
      class: pron
      field: "Speech and the cut"
      gloss: "what? (asks which thing)"
      concept: question-what
      source: {kind: coined}
    - form: "umkir"
      class: pron
      field: "Speech and the cut"
      gloss: "which? (asks which one of several)"
      concept: question-which
      source: {kind: coined}
    - form: "chaichiqa"
      class: adv
      field: "Speech and the cut"
      gloss: "where? (asks the place)"
      concept: question-where
      source: {kind: coined}
    - form: "qainwaq"
      class: adv
      field: "Speech and the cut"
      gloss: "when? (asks the time)"
      concept: question-when
      source: {kind: coined}
    - form: "likaqaq"
      class: adv
      field: "Speech and the cut"
      gloss: "why? (asks the reason)"
      concept: question-why
      source: {kind: coined}
    - form: "chuqa"
      class: adv
      field: "Speech and the cut"
      gloss: "how? (asks the manner)"
      concept: question-how
      source: {kind: coined}
    - form: "lir"
      class: pron
      field: "Speech and the cut"
      gloss: "how many? (asks the number)"
      concept: question-how-many
      source: {kind: coined}
    - form: "rulqu"
      class: pron
      field: "Speech and the cut"
      gloss: "how much? (asks the amount)"
      concept: question-how-much
      source: {kind: coined}
    - form: "chuchuq"
      class: pron
      field: "Speech and the cut"
      gloss: "whose? (asks who owns it)"
      concept: question-whose
      source: {kind: coined}
    - form: "mumkik"
      class: pron
      field: "Speech and the cut"
      gloss: "to whom? (asks who receives it)"
      concept: question-to-whom
      source: {kind: coined}
    - form: "itaqa"
      class: adv
      field: "Speech and the cut"
      gloss: "from where? (asks the place something came from)"
      concept: question-from-where
      source: {kind: coined}
    - form: "tuqitur"
      class: adv
      field: "Speech and the cut"
      gloss: "for what purpose? (asks the aim)"
      concept: question-for-what-purpose
      source: {kind: coined}
    - form: "lukuwi"
      class: part
      field: "Speech and the cut"
      gloss: "whether? (marks a question answered yes or no)"
      concept: question-polar
      source: {kind: coined}
    - form: "tulwaw"
      class: call
      field: "Speech and the cut"
      gloss: "could you explain? (asks the speaker to say it plainer)"
      concept: question-clarification
      source: {kind: coined}
    - form: "qunwu"
      class: call
      field: "Speech and the cut"
      gloss: "yes"
      concept: "yes"
      source: {kind: coined}
    - form: "picha"
      class: call
      field: "Speech and the cut"
      gloss: "no"
      concept: "no"
      source: {kind: coined}
    - form: "tuwatu"
      class: part
      field: "Speech and the cut"
      gloss: "not"
      concept: not
      source: {kind: coined}
    - form: "punwutu"
      class: adj
      field: "Speech and the cut"
      gloss: "true"
      concept: "true"
      source: {kind: coined}
    - form: "likaikuq"
      class: adj
      field: "Speech and the cut"
      gloss: "false"
      concept: "false"
      source: {kind: coined}
    - form: "mutruk"
      class: n
      field: "Speech and the cut"
      gloss: "truth"
      concept: truth
      source: {kind: coined}
    - form: "lachatqiq"
      class: n
      field: "Speech and the cut"
      gloss: "a lie; an intentionally deceptive statement"
      concept: lie-noun
      source: {kind: coined}
    - form: "wapaya"
      class: adv
      field: "Speech and the cut"
      gloss: "really; truly; genuinely (stresses that something is real or sincere)"
      concept: sincerity
      source: {kind: coined}
    - form: "haila"
      class: adv
      field: "Speech and the cut"
      gloss: "indeed"
      concept: indeed
      source: {kind: coined}
    - form: "punkunwu"
      class: adv
      field: "Speech and the cut"
      gloss: "certainly"
      concept: certainly
      source: {kind: coined}
    - form: "chatqakar"
      class: adv
      field: "Speech and the cut"
      gloss: "perhaps"
      concept: perhaps
      source: {kind: coined}
    - form: "napiqi"
      class: adv
      field: "Speech and the cut"
      gloss: "probably"
      concept: probably
      source: {kind: coined}
    - form: "qiturmi"
      class: adj
      field: "Speech and the cut"
      gloss: "unlikely"
      concept: unlikely
      source: {kind: coined}
    - form: "tayin"
      class: adj
      field: "Speech and the cut"
      gloss: "sure; certain"
      concept: certain
      source: {kind: coined}
    - form: "pimu"
      class: adj
      field: "Speech and the cut"
      gloss: "uncertain; not sure"
      concept: uncertain
      source: {kind: coined}
    - form: "kilmuy"
      class: adv
      field: "Speech and the cut"
      gloss: "apparently"
      concept: apparently
      source: {kind: coined}
    - form: "wuwaikwu"
      class: adv
      field: "Speech and the cut"
      gloss: "supposedly"
      concept: supposedly
      source: {kind: coined}
    - form: "kayilu"
      class: adv
      field: "Speech and the cut"
      gloss: "in fact; actually"
      concept: in-fact
      source: {kind: coined}
    - form: "takukai"
      class: v
      field: "Speech and the cut"
      gloss: "to doubt"
      concept: doubt-verb
      source: {kind: coined}
    - form: "nulmanai"
      class: v
      field: "Speech and the cut"
      gloss: "to suspect"
      concept: suspect
      source: {kind: coined}
    - form: "ramaqai"
      class: v
      field: "Speech and the cut"
      gloss: "to guess"
      concept: guess-verb
      source: {kind: coined}
    - form: "alqiqai"
      class: v
      field: "Speech and the cut"
      gloss: "to assume"
      concept: assume-verb
      source: {kind: coined}
    - form: "maiqwi"
      class: adj
      field: "Speech and the cut"
      gloss: "correct"
      concept: correct
      source: {kind: coined}
    - form: "qikwuy"
      class: adj
      field: "Speech and the cut"
      gloss: "incorrect"
      concept: incorrect
      source: {kind: coined}
    - form: "kaiyirai"
      class: v
      field: "Speech and the cut"
      gloss: "to disagree"
      concept: disagree
      source: {kind: coined}
    - form: "taqripra"
      class: n
      field: "Speech and the cut"
      gloss: "a falsehood; a false claim, whether intentional or mistaken"
      concept: falsehood
      source: {kind: coined}
    - form: "maiqru"
      class: conj
      field: "Common words"
      gloss: "and"
      concept: and
      source: {kind: coined}
    - form: "chaitak"
      class: conj
      field: "Common words"
      gloss: "or"
      concept: or
      source: {kind: coined}
    - form: "wamuy"
      class: conj
      field: "Common words"
      gloss: "but"
      concept: but
      source: {kind: coined}
    - form: "qumwila"
      class: conj
      field: "Common words"
      gloss: "nor"
      concept: nor
      source: {kind: coined}
    - form: "waicha"
      class: conj
      field: "Common words"
      gloss: "because"
      concept: because
      source: {kind: coined}
    - form: "patrama"
      class: adv
      field: "Common words"
      gloss: "therefore"
      concept: therefore
      source: {kind: coined}
    - form: "wuy"
      class: conj
      field: "Common words"
      gloss: "if"
      concept: if
      source: {kind: coined}
    - form: "chanwatu"
      class: conj
      field: "Common words"
      gloss: "then (in a condition and its result)"
      concept: then-conditional
      source: {kind: coined}
    - form: "kiyuy"
      class: conj
      field: "Common words"
      gloss: "unless"
      concept: unless
      source: {kind: coined}
    - form: "yiwaka"
      class: adv
      field: "Common words"
      gloss: "otherwise"
      concept: otherwise
      source: {kind: coined}
    - form: "rukak"
      class: conj
      field: "Common words"
      gloss: "although"
      concept: although
      source: {kind: coined}
    - form: "lumacha"
      class: adv
      field: "Common words"
      gloss: "however"
      concept: however
      source: {kind: coined}
    - form: "pitqupqa"
      class: adv
      field: "Common words"
      gloss: "nevertheless"
      concept: nevertheless
      source: {kind: coined}
    - form: "taitwi"
      class: conj
      field: "Common words"
      gloss: "despite"
      concept: despite
      source: {kind: coined}
    - form: "manqik"
      class: adv
      field: "Common words"
      gloss: "instead"
      concept: instead
      source: {kind: coined}
    - form: "qanwuq"
      class: conj
      field: "Common words"
      gloss: "for; in order to; so that"
      concept: for-purpose
      source: {kind: coined}
    - form: "nupu"
      class: part
      field: "Common words"
      gloss: "like; as"
      concept: like
      source: {kind: coined}
    - form: "chalmi"
      class: part
      field: "Common words"
      gloss: "unlike"
      concept: unlike
      source: {kind: coined}
    - form: "mairmaq"
      class: part
      field: "Common words"
      gloss: "as"
      concept: as
      source: {kind: coined}
    - form: "quqrir"
      class: part
      field: "Common words"
      gloss: "than"
      concept: than
      source: {kind: coined}
    - form: "tumwu"
      class: conj
      field: "Common words"
      gloss: "either … or … (offers one of two possibilities)"
      concept: either-alternative
      source: {kind: coined}
    - form: "tiqin"
      class: conj
      field: "Common words"
      gloss: "neither … nor … (rules out both possibilities)"
      concept: neither-alternative
      source: {kind: coined}
    - form: "naitwuy"
      class: conj
      field: "Common words"
      gloss: "both … and … (joins two things taken together)"
      concept: both-conjunction
      source: {kind: coined}
    - form: "qilkiq"
      class: conj
      field: "Common words"
      gloss: "whether"
      concept: whether
      source: {kind: coined}
    - form: "wilatqaq"
      class: adv
      field: "Common words"
      gloss: "that is (to say)"
      concept: that-is
      source: {kind: coined}
    - form: "yukaqra"
      class: adv
      field: "Common words"
      gloss: "namely"
      concept: namely
      source: {kind: coined}
    - form: "qaiwiwu"
      class: adv
      field: "Common words"
      gloss: "for example"
      concept: for-example
      source: {kind: coined}
    - form: "qiyaha"
      class: part
      field: "Common words"
      gloss: "except"
      concept: except
      source: {kind: coined}
    - form: "mitwawa"
      class: adv
      field: "Common words"
      gloss: "only"
      concept: only
      source: {kind: coined}
    - form: "mulki"
      class: adv
      field: "Common words"
      gloss: "even"
      concept: even
      source: {kind: coined}
    - form: "wamatqir"
      class: adv
      field: "Common words"
      gloss: "also"
      concept: also
      source: {kind: coined}
    - form: "chakupi"
      class: adv
      field: "Common words"
      gloss: "especially"
      concept: especially
      source: {kind: coined}
    - form: "mitran"
      class: adj
      field: "Common words"
      gloss: "big"
      concept: big
      source: {kind: coined}
    - form: "qikran"
      class: adj
      field: "Common words"
      gloss: "small"
      concept: small
      source: {kind: coined}
    - form: "tapralmu"
      class: adj
      field: "Common words"
      gloss: "tiny"
      concept: tiny
      source: {kind: coined}
    - form: "quw"
      class: adj
      field: "Common words"
      gloss: "huge"
      concept: huge
      source: {kind: coined}
    - form: "ralin"
      class: adj
      field: "Common words"
      gloss: "short in space"
      concept: short
      source: {kind: coined}
    - form: "atan"
      class: adj
      field: "Common words"
      gloss: "high"
      concept: high
      source: {kind: coined}
    - form: "kirkayi"
      class: adj
      field: "Common words"
      gloss: "low"
      concept: low
      source: {kind: coined}
    - form: "chiqwawa"
      class: adj
      field: "Common words"
      gloss: "tall"
      concept: tall
      source: {kind: coined}
    - form: "mukra"
      class: adj
      field: "Common words"
      gloss: "wide"
      concept: wide
      source: {kind: coined}
    - form: "likutqan"
      class: adj
      field: "Common words"
      gloss: "narrow"
      concept: narrow
      source: {kind: coined}
    - form: "wartumpu"
      class: adj
      field: "Common words"
      gloss: "heavy"
      concept: heavy
      source: {kind: coined}
    - form: "runkulta"
      class: adj
      field: "Common words"
      gloss: "light in weight"
      concept: light-weight
      source: {kind: coined}
    - form: "pamqantu"
      class: adj
      field: "Common words"
      gloss: "new"
      concept: new
      source: {kind: coined}
    - form: "akanpuk"
      class: adj
      field: "Common words"
      gloss: "fast"
      concept: fast
      source: {kind: coined}
    - form: "palaqrin"
      class: adj
      field: "Common words"
      gloss: "slow"
      concept: slow
      source: {kind: coined}
    - form: "nutuy"
      class: adj
      field: "Common words"
      gloss: "easy"
      concept: easy
      source: {kind: coined}
    - form: "piqrartu"
      class: adj
      field: "Common words"
      gloss: "difficult"
      concept: difficult
      source: {kind: coined}
    - form: "tukruk"
      class: adj
      field: "Common words"
      gloss: "good"
      concept: good
      source: {kind: coined}
    - form: "nukwiq"
      class: adj
      field: "Common words"
      gloss: "bad"
      concept: bad
      source: {kind: coined}
    - form: "ruquna"
      class: adj
      field: "Common words"
      gloss: "better"
      concept: better
      source: {kind: coined}
    - form: "piqucha"
      class: adj
      field: "Common words"
      gloss: "worse"
      concept: worse
      source: {kind: coined}
    - form: "lirnur"
      class: adj
      field: "Common words"
      gloss: "best"
      concept: best
      source: {kind: coined}
    - form: "uqwuy"
      class: adj
      field: "Common words"
      gloss: "worst"
      concept: worst
      source: {kind: coined}
    - form: "tiqruchur"
      class: adj
      field: "Common words"
      gloss: "important"
      concept: important
      source: {kind: coined}
    - form: "putun"
      class: adj
      field: "Common words"
      gloss: "trivial"
      concept: trivial
      source: {kind: coined}
    - form: "kawamwa"
      class: adj
      field: "Common words"
      gloss: "necessary"
      concept: necessary
      source: {kind: coined}
    - form: "luwila"
      class: adj
      field: "Common words"
      gloss: "valuable"
      concept: valuable
      source: {kind: coined}
    - form: "litu"
      class: adj
      field: "Common words"
      gloss: "worthless"
      concept: worthless
      source: {kind: coined}
    - form: "quminpak"
      class: adj
      field: "Common words"
      gloss: "useful"
      concept: useful
      source: {kind: coined}
    - form: "kamkaqu"
      class: adj
      field: "Common words"
      gloss: "useless"
      concept: useless
      source: {kind: coined}
    - form: "laliku"
      class: adj
      field: "Common words"
      gloss: "broken"
      concept: broken
      source: {kind: coined}
    - form: "ipqita"
      class: adj
      field: "Common words"
      gloss: "complete"
      concept: complete
      source: {kind: coined}
    - form: "qatatraq"
      class: adj
      field: "Common words"
      gloss: "incomplete"
      concept: incomplete
      source: {kind: coined}
    - form: "mutqu"
      class: adj
      field: "Common words"
      gloss: "honest"
      concept: honest
      source: {kind: coined}
    - form: "chitatwu"
      class: adj
      field: "Common words"
      gloss: "dishonest"
      concept: dishonest
      source: {kind: coined}
    - form: "manpiruy"
      class: adv
      field: "Common words"
      gloss: "very"
      concept: very
      source: {kind: coined}
    - form: "manwan"
      class: adv
      field: "Common words"
      gloss: "extremely"
      concept: extremely
      source: {kind: coined}
    - form: "chipru"
      class: adv
      field: "Common words"
      gloss: "somewhat"
      concept: somewhat
      source: {kind: coined}
    - form: "layaiwa"
      class: adv
      field: "Common words"
      gloss: "slightly"
      concept: slightly
      source: {kind: coined}
    - form: "uqaltak"
      class: adv
      field: "Common words"
      gloss: "barely"
      concept: barely
      source: {kind: coined}
    - form: "wumipa"
      class: adv
      field: "Common words"
      gloss: "too much"
      concept: too-much
      source: {kind: coined}
    - form: "chataita"
      class: adv
      field: "Common words"
      gloss: "too little"
      concept: too-little
      source: {kind: coined}
    - form: "ralakwi"
      class: adj
      field: "Common words"
      gloss: "similar"
      concept: similar
      source: {kind: coined}
    - form: "kupuk"
      class: adj
      field: "Common words"
      gloss: "opposite"
      concept: opposite
      source: {kind: coined}
    - form: "ukaila"
      class: part
      field: "Common words"
      gloss: "can; able to do something"
      concept: can
      source: {kind: coined}
    - form: "rulwi"
      class: part
      field: "Common words"
      gloss: "cannot; unable to do something"
      concept: cannot
      source: {kind: coined}
    - form: "qanwaimka"
      class: adj
      field: "Common words"
      gloss: "possible"
      concept: possible
      source: {kind: coined}
    - form: "milpi"
      class: adj
      field: "Common words"
      gloss: "impossible"
      concept: impossible
      source: {kind: coined}
    - form: "narkuq"
      class: part
      field: "Common words"
      gloss: "may; have permission to act"
      concept: may-permission
      source: {kind: coined}
    - form: "lalqi"
      class: part
      field: "Common words"
      gloss: "might; it is possible that"
      concept: might-possibility
      source: {kind: coined}
    - form: "yuta"
      class: part
      field: "Common words"
      gloss: "must; have to"
      concept: must
      source: {kind: coined}
    - form: "chupqi"
      class: part
      field: "Common words"
      gloss: "must not"
      concept: must-not
      source: {kind: coined}
    - form: "kuma"
      class: part
      field: "Common words"
      gloss: "should; ought to"
      concept: ought
      source: {kind: coined}
    - form: "likuwuy"
      class: adj
      field: "Common words"
      gloss: "required"
      concept: required
      source: {kind: coined}
    - form: "nimpurpa"
      class: adj
      field: "Common words"
      gloss: "optional"
      concept: optional
      source: {kind: coined}
    - form: "mumwun"
      class: adj
      field: "Common words"
      gloss: "allowed"
      concept: allowed
      source: {kind: coined}
    - form: "wimarna"
      class: adj
      field: "Common words"
      gloss: "forbidden"
      concept: forbidden
      source: {kind: coined}
    - form: "kipqakai"
      class: v
      field: "Common words"
      gloss: "to permit"
      concept: permit
      source: {kind: coined}
    - form: "paqrirai"
      class: v
      field: "Common words"
      gloss: "to prohibit"
      concept: prohibit
      source: {kind: coined}
    - form: "chunpila"
      class: adj
      field: "Common words"
      gloss: "free to act; not held back"
      concept: free
      source: {kind: coined}
    - form: "turqima"
      class: adj
      field: "Common words"
      gloss: "held back; not free to act"
      concept: constrained
      source: {kind: coined}
    - form: "akuqwa"
      class: adj
      field: "Common words"
      gloss: "willing"
      concept: willing
      source: {kind: coined}
    - form: "qanaruk"
      class: adj
      field: "Common words"
      gloss: "unwilling"
      concept: unwilling
      source: {kind: coined}
    - form: "hatapqi"
      class: adj
      field: "Common words"
      gloss: "intended"
      concept: intended
      source: {kind: coined}
    - form: "atranwaq"
      class: adj
      field: "Common words"
      gloss: "accidental"
      concept: accidental
      source: {kind: coined}
    - form: "winwu"
      class: call
      field: "Speech and the cut"
      gloss: "hello"
      concept: hello
      source: {kind: coined}
    - form: "wurmuy"
      class: call
      field: "Speech and the cut"
      gloss: "goodbye"
      concept: goodbye
      source: {kind: coined}
    - form: "piwuqa"
      class: call
      field: "Speech and the cut"
      gloss: "please (a polite request)"
      concept: expression-please
      source: {kind: coined}
    - form: "mailni"
      class: call
      field: "Speech and the cut"
      gloss: "thank you"
      concept: expression-thank-you
      source: {kind: coined}
    - form: "tachu"
      class: call
      field: "Speech and the cut"
      gloss: "you are welcome (the reply to thanks)"
      concept: expression-youre-welcome
      source: {kind: coined}
    - form: "qaqrupru"
      class: call
      field: "Speech and the cut"
      gloss: "excuse me"
      concept: expression-excuse-me
      source: {kind: coined}
    - form: "upqatwiw"
      class: call
      field: "Speech and the cut"
      gloss: "sorry"
      concept: expression-sorry
      source: {kind: coined}
    - form: "kalmuk"
      class: call
      field: "Speech and the cut"
      gloss: "forgive me"
      concept: expression-forgive-me
      source: {kind: coined}
    - form: "mikulu"
      class: call
      field: "Speech and the cut"
      gloss: "of course"
      concept: of-course
      source: {kind: coined}
    - form: "qamara"
      class: call
      field: "Speech and the cut"
      gloss: "listen! (a command to listen)"
      concept: expression-listen
      source: {kind: coined}
    - form: "tawapqi"
      class: call
      field: "Speech and the cut"
      gloss: "look! (a command to look)"
      concept: expression-look
      source: {kind: coined}
    - form: "aimpaqu"
      class: call
      field: "Speech and the cut"
      gloss: "wait! (a command to wait)"
      concept: expression-wait
      source: {kind: coined}
    - form: "mapak"
      class: call
      field: "Speech and the cut"
      gloss: "come here! (a call to come near)"
      concept: expression-come-here
      source: {kind: coined}
    - form: "chutwa"
      class: call
      field: "Speech and the cut"
      gloss: "go away! (a command to leave)"
      concept: expression-go-away
      source: {kind: coined}
    - form: "wuchirwak"
      class: call
      field: "Speech and the cut"
      gloss: "help! (a cry for help)"
      concept: expression-help
      source: {kind: coined}
    - form: "mutraqa"
      class: call
      field: "Speech and the cut"
      gloss: "stop! (a command to halt)"
      concept: expression-stop
      source: {kind: coined}
    - form: "qanipqa"
      class: call
      field: "Speech and the cut"
      gloss: "what? (asks what was said, or shows surprise)"
      concept: expression-what
      source: {kind: coined}
    - form: "quhin"
      class: call
      field: "Speech and the cut"
      gloss: "pardon? (a polite request to say it again)"
      concept: expression-pardon
      source: {kind: coined}
    - form: "kaiyuma"
      class: call
      field: "Speech and the cut"
      gloss: "again! (asks for it to be done again)"
      concept: expression-again
      source: {kind: coined}
    - form: "qilpur"
      class: call
      field: "Speech and the cut"
      gloss: "I understand"
      concept: expression-i-understand
      source: {kind: coined}
    - form: "rumpur"
      class: call
      field: "Speech and the cut"
      gloss: "I do not understand"
      concept: expression-i-do-not-understand
      source: {kind: coined}
    - form: "chaha"
      class: call
      field: "Speech and the cut"
      gloss: "what do you mean? (asks what the speaker intends)"
      concept: expression-what-do-you-mean
      source: {kind: coined}
    - form: "ichuna"
      class: call
      field: "Speech and the cut"
      gloss: "how do you say it? (asks the word for a thing)"
      concept: expression-how-do-you-say
      source: {kind: coined}
    - form: "paqwatwa"
      class: call
      field: "Speech and the cut"
      gloss: "what is this called? (asks the name of a thing)"
      concept: expression-what-is-this-called
      source: {kind: coined}
    - form: "waipura"
      class: call
      field: "Speech and the cut"
      gloss: "really? (surprise, or a request for confirmation)"
      concept: expression-really
      source: {kind: coined}
    - form: "mankar"
      class: call
      field: "Speech and the cut"
      gloss: "not at all (a polite reply)"
      concept: expression-not-at-all
      source: {kind: coined}
    - form: "wikrakra"
      class: n
      field: "The house"
      gloss: "person"
      concept: person
      source: {kind: coined}
    - form: "chanimu"
      class: n
      field: "The house"
      gloss: "people"
      concept: people
      source: {kind: coined}
    - form: "chunwu"
      class: n
      field: "The house"
      gloss: "man"
      concept: man
      source: {kind: coined}
    - form: "qipquk"
      class: n
      field: "The house"
      gloss: "woman"
      concept: woman
      source: {kind: coined}
    - form: "tukritan"
      class: n
      field: "The house"
      gloss: "girl"
      concept: girl
      source: {kind: coined}
    - form: "qankutrin"
      class: n
      field: "The house"
      gloss: "adult"
      concept: adult
      source: {kind: coined}
    - form: "tuchumqa"
      class: n
      field: "The house"
      gloss: "an individual; one person alone"
      concept: individual
      source: {kind: coined}
    - form: "karutra"
      class: n
      field: "The house"
      gloss: "a group"
      concept: group
      source: {kind: coined}
    - form: "wupampin"
      class: n
      field: "The house"
      gloss: "a crowd"
      concept: crowd
      source: {kind: coined}
    - form: "pupru"
      class: n
      field: "The house"
      gloss: "clan"
      concept: clan
      source: {kind: coined}
    - form: "chatru"
      class: n
      field: "The house"
      gloss: "tribe"
      concept: tribe
      source: {kind: coined}
    - form: "yatwapqi"
      class: n
      field: "The house"
      gloss: "community"
      concept: community
      source: {kind: coined}
    - form: "chayiri"
      class: n
      field: "The house"
      gloss: "ruler"
      concept: ruler
      built: ["chayi", "-ri"]
      source: {kind: coined}
    - form: "paqaka"
      class: n
      field: "The house"
      gloss: "a worker; one who does work"
      concept: worker
      source: {kind: coined}
    - form: "chulikra"
      class: n
      field: "The house"
      gloss: "artisan"
      concept: artisan
      source: {kind: coined}
    - form: "paqwukri"
      class: n
      field: "The house"
      gloss: "merchant"
      concept: merchant
      built: ["paqwuk", "-ri"]
      source: {kind: coined}
    - form: "pulwairnu"
      class: n
      field: "The house"
      gloss: "a title; a name of office or rank"
      concept: title
      source: {kind: coined}
    - form: "winkumaq"
      class: n
      field: "The house"
      gloss: "a custom; what a people usually does"
      concept: custom
      source: {kind: coined}
    - form: "kulaiqa"
      class: n
      field: "The house"
      gloss: "tradition"
      concept: tradition
      source: {kind: coined}
    - form: "nurqiyu"
      class: n
      field: "The house"
      gloss: "a law"
      concept: law
      source: {kind: coined}
    - form: "rinumqan"
      class: n
      field: "The house"
      gloss: "a rule"
      concept: rule
      source: {kind: coined}
    - form: "qaqupiq"
      class: n
      field: "The house"
      gloss: "order; things set in their place"
      concept: order-noun
      source: {kind: coined}
    - form: "chayi"
      class: n
      field: "The house"
      gloss: "a command; an order given"
      concept: command-noun
      source: {kind: coined}
    - form: "amalu"
      class: n
      field: "The house"
      gloss: "obedience"
      concept: obedience
      source: {kind: coined}
    - form: "qiwucha"
      class: n
      field: "The house"
      gloss: "justice"
      concept: justice
      source: {kind: coined}
    - form: "chapiqaq"
      class: n
      field: "The house"
      gloss: "injustice"
      concept: injustice
      source: {kind: coined}
    - form: "chiqwatir"
      class: adj
      field: "The house"
      gloss: "right; morally acceptable"
      concept: right-ethical
      source: {kind: coined}
    - form: "kaitan"
      class: adj
      field: "The house"
      gloss: "wrong; morally unacceptable"
      concept: wrong-ethical
      source: {kind: coined}
    - form: "laita"
      class: n
      field: "The house"
      gloss: "peace"
      concept: peace
      source: {kind: coined}
    - form: "qikatak"
      class: n
      field: "The house"
      gloss: "war"
      concept: war
      source: {kind: coined}
    - form: "wuqachu"
      class: n
      field: "The house"
      gloss: "freedom"
      concept: freedom
      source: {kind: coined}
    - form: "aqrali"
      class: n
      field: "The house"
      gloss: "captivity"
      concept: captivity
      source: {kind: coined}
    - form: "qutra"
      class: n
      field: "The house"
      gloss: "a gift"
      concept: gift
      source: {kind: coined}
    - form: "paqwuk"
      class: n
      field: "The house"
      gloss: "an exchange; a trade"
      concept: exchange-noun
      source: {kind: coined}
    - form: "tayita"
      class: n
      field: "The house"
      gloss: "poverty"
      concept: poverty
      source: {kind: coined}
    - form: "kaiqwukuk"
      class: n
      field: "The house"
      gloss: "property"
      concept: property
      source: {kind: coined}
    - form: "tatwayik"
      class: n
      field: "The house"
      gloss: "ownership"
      concept: ownership
      source: {kind: coined}
    - form: "numupqa"
      class: n
      field: "The house"
      gloss: "honor"
      concept: honor
      source: {kind: coined}
    - form: "haqrak"
      class: n
      field: "The house"
      gloss: "a secret"
      concept: secret
      source: {kind: coined}
    - form: "kapqarwu"
      class: n
      field: "The house"
      gloss: "knowledge"
      concept: knowledge
      source: {kind: coined}
    - form: "kawiyu"
      class: n
      field: "Common words"
      gloss: "a thing"
      concept: thing
      source: {kind: coined}
    - form: "kakwapru"
      class: n
      field: "Common words"
      gloss: "a being; one that lives"
      concept: being
      source: {kind: coined}
    - form: "pamwunu"
      class: n
      field: "Common words"
      gloss: "life"
      concept: life
      source: {kind: coined}
    - form: "matiwar"
      class: n
      field: "Common words"
      gloss: "an origin; where something starts"
      concept: origin
      source: {kind: coined}
    - form: "wuramqi"
      class: n
      field: "Common words"
      gloss: "beginning"
      concept: beginning
      source: {kind: coined}
    - form: "hupqalna"
      class: n
      field: "Common words"
      gloss: "an end; the last point of something"
      concept: end-noun
      source: {kind: coined}
    - form: "raru"
      class: n
      field: "Common words"
      gloss: "completion"
      concept: completion
      source: {kind: coined}
    - form: "nakakwiw"
      class: n
      field: "Common words"
      gloss: "a change"
      concept: change-noun
      source: {kind: coined}
    - form: "naiwatqiq"
      class: n
      field: "Common words"
      gloss: "transformation"
      concept: transformation
      source: {kind: coined}
    - form: "aqurmin"
      class: n
      field: "Common words"
      gloss: "a part; a piece of a whole"
      concept: part
      source: {kind: coined}
    - form: "iwutra"
      class: n
      field: "Common words"
      gloss: "a cause; what makes something happen"
      concept: cause
      source: {kind: coined}
    - form: "qihi"
      class: n
      field: "Common words"
      gloss: "an effect; what follows from a cause"
      concept: effect
      source: {kind: coined}
    - form: "kumapak"
      class: n
      field: "Common words"
      gloss: "a reason; why something is so"
      concept: reason
      source: {kind: coined}
    - form: "yikwiq"
      class: n
      field: "Common words"
      gloss: "a purpose; what a thing is for"
      concept: purpose
      source: {kind: coined}
    - form: "witqalan"
      class: n
      field: "Common words"
      gloss: "a kind; a sort of thing"
      concept: kind
      source: {kind: coined}
    - form: "pirqun"
      class: adj
      field: "Common words"
      gloss: "real"
      concept: real
      source: {kind: coined}
    - form: "tunwaku"
      class: adj
      field: "Common words"
      gloss: "unreal"
      concept: unreal
      source: {kind: coined}
    - form: "paprilun"
      class: adj
      field: "Common words"
      gloss: "natural"
      concept: natural
      source: {kind: coined}
    - form: "yatwalwa"
      class: adj
      field: "Common words"
      gloss: "unnatural"
      concept: unnatural
      source: {kind: coined}
  sounds:
    edges:
      - {edge: openCluster, sounds: []}
      - {edge: closeConsonant, sounds: [k, q, n, r, w]}
      - {edge: closeCluster, sounds: []}
    clusters: {max: 2}
  scope:
    cultures: [wyrmhandclt]
    addresses: [skill-taqralng, lore-flkwyrmhand, lore-wyrmhandclt, doc-wyrmhandadvguide]
  tongues:
    - {tag: taqra, meaning: a Taqra name, language: skill-taqralng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: taqra, tongue: taqra, gloss: "the speaking: the tongue's own name for itself"}
    - {name: Taqra Language, tongue: translation}
    - {name: Wyrmhand Speech, tongue: translation}
    - {name: Wyrmhands, tongue: translation}
    - {name: Wyrmhand Folk, tongue: translation}
    - {name: Wyrmhand Adventurer's Guide, tongue: translation}
    - {name: The Unsayable Name, tongue: translation}
    - name: qintarumqa
      tongue: taqra
      kind: body
      gloss: "the long road: the house of Ch'umel Sh'aqal"
    - {name: The Long Road, tongue: translation}
    - name: chilwankuy
      tongue: taqra
      kind: body
      gloss: "the cold house: the house of the Listener"
    - {name: The Cold House, tongue: translation}
    - {name: murtaki, tongue: taqra, kind: given}
    - {name: yuntali, tongue: taqra, kind: given}
    - {name: wiltaka, tongue: taqra, kind: given}
    - {name: pakriya, tongue: taqra, kind: given}
    - {name: lunqawi, tongue: taqra, kind: given}
    - {name: kiltaru, tongue: taqra, kind: given}
    - {name: arqitu, tongue: taqra, kind: given}
    - {name: tulwari, tongue: taqra, kind: given}
    - {name: chirwan, tongue: taqra, kind: given}
    - {name: quriyan, tongue: taqra, kind: given}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Taqra}}
---

The Taqra Language is the spoken tongue of the [[lore-flkwyrmhand|Wyrmhands]], the folk who hold the dragons' households. Its speakers call it _taqra_, the speaking. Fluency measures the range of what a speaker can say in it, from a trader's few words of price and welcome at the edge of a dragon's ground to the speech of a seneschal settling a house's debts. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

Every household speaks Taqra, and every household speaks it a little differently: a house that has served a line of fire dragons in one waste for centuries has words of its own for ash, vents and the colors of heat, and a house of the ice has its own for crevasse and rime. Two houses understand each other at once, and the messengers who carry words between dragons smooth the differences as they go.

Taqra is the Wyrmhands' own speech among themselves. It is not the speech of dragons. A dragon speaks [[skill-dragonlng|Dragon Speech]], in a low voice that a Wyrmhand hears and can partly answer through the throat sac, and a Wyrmhand interpreter carries what a dragon says into Taqra or into a human tongue. Most Wyrmhands who deal with humans speak the tongue of the country round their dragon's ground as well, and speak it well.

Taqra has no script of its own. The household's records are kept in the claw-script of Dragon Speech, read aloud in Taqra, and in the human hands of the country round. The spellings on this page are the setting's one roman transcription of it.

## How Taqra sounds

Taqra is a tongue of short words and open vowels, made in a throat that also carries the low voice: _ruqi_ is a dragon, _ankuy_ a house, _chaiwi_ the seneschal.

**The vowels.** There are three: _a_, which leads, then _u_, then _i_. Each has its plain value from the spelling guide. Two pairs from the guide join them: _ai_, as in _eye_, in _chaiwi_, the seneschal, and _uy_ at the end of a syllable, in _ankuy_, a house. A _y_ before a vowel is the consonant of _yes_.

**The consonants.** _k_, _q_, _t_, _p_, _ch_, _r_, _l_, _w_, _y_, _m_, _n_ and _h_. _q_ is a _k_ made further back in the throat, and a plain _k_ is always an acceptable way to say it. _r_ and _q_ are the commonest after _k_.

**Clusters.** A word opens on a vowel or on one consonant, never on two. Two consonants may meet inside a word, as in _qalqa_, a dying place; three never do.

**Shapes and endings.** Most words have two or three syllables and end on a vowel; the rest close on _k_, _q_, _n_, _r_ or _w_, or on the pair _uy_: _tukaw_, an egg, _chirak_, the scythe-claw, _ankuy_, a house.

**What Taqra leaves out.** It has no _e_ and no _o_, no _s_, _sh_, _z_, _f_, _v_, _b_, _d_ or _g_, and no catch. A Wyrmhand speaking a human tongue learns those sounds; a Wyrmhand who learned late leaves a hiss short and a _d_ soft.

## Stress

A word of two syllables is stressed on the first, and a longer word on the second-to-last, by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: _ankuy_ is AN-kuy, _chaiwi_ is CHAI-wi, and _qalqari_ is qal-QA-ri. No word needs an accent.

## How a Sentence Goes

Taqra is spoken subject first, then what the verb acts on, then the verb, and a word that describes a thing follows it: _ankuy ilwa_, the house is warm; _ruqi tukaw ruykai_, the dragon keeps the egg. A noun does not change for number, and a verb does not change with the person or the time; a speaker says how many and when with a word. A word ending in _-ri_ names the one who does the thing: _tukaw_, an egg, gives _tukawri_, an egg-keeper. A verb ends in _-ai_: _tupqai_ is to eat and _tarkai_ to climb. The tongue states no other grammar.

## Greetings {#greetings}

A household greets a guest at the edge of its ground with _kuyta. ankuy ilwa._: welcome, and the house is warm, which is to say that the guest is under the dragon's protection while the guest keeps the house's terms. A guest answers _ankuy ilwa_ and gives a name. A Wyrmhand greets another of its own house with the house's name alone.

## Naming Traditions {#names}

A Wyrmhand has two names. The first is said in the low voice of Dragon Speech, given by its dragon, and no human throat can say it. The second is a Taqra name, given by the household's elders when the hatchling first climbs out of the lair, and it is the name humans use. A Taqra name has two or three syllables and closes on a vowel or on _n_; it carries no meaning of its own, and the elders choose it for its sound. Among strangers a Wyrmhand gives its Taqra name and its house: [Murtaki]{.name data-type="being/npc"} of [Qintarumqa]{.name data-type="affiliation"}.

A house is named in Taqra from two words joined. Where the second opens on a vowel it takes the place of the first word's last vowel, and otherwise the two are set side by side: _qinta_, a road, and _rumqa_, long, give Qintarumqa, the Long Road, and _chilwa_, cold, and _ankuy_, a house, give Chilwankuy, the Cold House.

The folk's own name for itself is said in the low voice and cut in claw-script, and it has no Taqra form. These pages call it the Unsayable Name. Wyrmhands is the human name for them, and they take it as a description of the work and not of themselves.

### Name Lists

**Women's names:** Murtaki, Yuntali, Wiltaka, Pakriya, Lunqawi

**Men's names:** Kiltaru, Arqitu, Tulwari, Chirwan, Quriyan

**Houses:** Qintarumqa (the Long Road), Chilwankuy (the Cold House)

The tongue has no capital letters, so its lists stand in lowercase; the prose of these pages capitalizes a name as it does any other.

## Taqra Lexicon {#lexicon}

A dragon is _ruqi_, a house _ankuy_ and an egg _tukaw_. The speaking is _taqra_. This page is the word-hoard of the Wyrmhands: its words, the ending and the compounds that build new ones, and the register of every name the setting gives the Wyrmhands, their houses and their speech.

Taqra has no script of its own, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so a word or a name stands here in lowercase; the prose of these pages capitalizes a name as it does any other.

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited. A word made of smaller parts names them, joined by `+`, and the form is exactly those parts set together.

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-taqralng'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide, [[doc-prnncthlrn|Pronouncing Thalorna]].

### Word edges

A word opens on a vowel or on one consonant and closes on a vowel or on one of the consonants below.

```sql
SELECT CASE edge WHEN 'openCluster' THEN 'Pairs that may open a word' WHEN 'closeConsonant' THEN 'Consonants that close a word' WHEN 'vowelPair' THEN 'Vowels that run as one' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-taqralng' ORDER BY position
```

### Clusters

Two consonants may meet inside a word; three never do.

```sql
SELECT 'Most consonant letters together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-taqralng'
```

## Building words {#building-words}

Two moves make the built words on this page. **An ending on a noun** names the one who does the thing: _tukaw_, an egg, gives _tukawri_, an egg-keeper. **Two words set together** make one word for one thing: _hunqa_, the throat sac, and _taqra_, the speaking, give _hunqataqra_, throat-speech. Where the second word opens on a vowel it takes the place of the first word's last vowel, and otherwise the two are set side by side, as in _qinta_ and _rumqa_, which give _qintarumqa_. Most words are single roots.

### Endings

```sql
SELECT '`' || form || '`' AS "Ending", attaches AS "Joins", gloss AS "Makes", coalesce(nullif(array_to_string(list_transform(examples, e -> regexp_replace(e, '^(\S+) > ([^\s,;]+)', '_\1_ > _\2_')), ', '), ''), '—') AS "Example"
FROM affixes
WHERE language = 'thalorna-note-skill-taqralng'
ORDER BY position
```

## Words {#words}

### The house

A dragon is _ruqi_ and the dragon of one's own house _ruqima_. A house is _ankuy_, its seneschal _chaiwi_ and its elder _alwi_. The words of kin and neighbors are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'The house'
ORDER BY position
```

### The body

A fine hand is _takwa_ and a great arm _rawqa_. A wing is _piyuk_ and the tail _kaltu_. The words of the body's needs, health and ills are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'The body'
ORDER BY position
```

### Speech and the cut

The speaking is _taqra_ and a name _yaltu_. A cut of the claw-script is _qirwa_. The words of greeting, question, true and false are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Speech and the cut'
ORDER BY position
```

### The world outside

Stone is _lurqa_, fire _tirka_ and water _yawi_. A road is _qinta_. The words of land, weather, plants and animals are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'The world outside'
ORDER BY position
```

### Common words

Warm is _ilwa_, long _rumqa_ and young _tiqra_. To keep is _ruykai_ and to eat _tupqai_. The words that join and qualify are set beside them.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Common words'
ORDER BY position
```

### Senses and feeling

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Senses and feeling'
ORDER BY position
```

### Goods and tools

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Goods and tools'
ORDER BY position
```

### Numbers and colors

A number stands as one word, and twenty and a thousand are built from smaller numbers. An ordinal puts its marker before the cardinal.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Numbers and colors'
ORDER BY position
```

### Place and time

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Place and time'
ORDER BY position
```

### Acts

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from"
FROM words
WHERE language = 'thalorna-note-skill-taqralng' AND field = 'Acts'
ORDER BY position
```

## Scope {#scope}

The register below holds every name of the Wyrmhand notes. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'cultures' THEN 'culture' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-taqralng'
GROUP BY kind ORDER BY CASE kind WHEN 'cultures' THEN 0 WHEN 'addresses' THEN 1 END
```

## Attested names {#attested-names}

Every name the setting gives the Wyrmhands, their houses and their speech, with the note where it is met. A name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'taqra' THEN ', [[' || tongue_language || '|Taqra]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-taqralng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-taqralng' ORDER BY position
```

## See Also {#see-also}

[[lore-flkwyrmhand|Wyrmhand Folk]]
: the people who speak it

[[lore-wyrmhandclt|Wyrmhands]]
: the households, their offices and what a Wyrmhand owes

[[skill-dragonlng|Dragon Speech]]
: the low voice, the display and the claw-script that Taqra interprets
