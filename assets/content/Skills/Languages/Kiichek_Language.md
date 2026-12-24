---
shortcode: kiichek
name: {full: Kì'ì'chek Language}
type: skill
subType: language
description: "The glottal, glyph-written tongue of the Kì'ìch'chik city-states, with short everyday words and richly compounded titles."
tags: []
data:
  roman: "abcehiklmnopqstuyáéíóúëì0123456789()–-'"
  core: true
  abbreviation: Kiichk.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  names:
    pattern: ["{given} {second}", "{given} {second} {third}"]
    given:
      female:
        - "Ch'akul"
        - "K'ankul"
        - "K'ushi"
        - "Nelush"
        - "P'enqal"
        - "Q'emul"
        - "Shelem"
        - "Toshel"
        - "Tsul"
        - "Ts'ultel"
        - "Ish'bal"
        - "Ishkul"
        - "Ch'alish"
        - "Ne'"
      male:
        - "Ch'akul"
        - "K'ankul"
        - "K'ushi"
        - "Nelush"
        - "P'enqal"
        - "Q'emul"
        - "Shelem"
        - "Toshel"
        - "Tsul"
        - "Ts'ultel"
        - "Ish'bal"
        - "Ishkul"
        - "Ch'alish"
        - "Ne'"
    second: ["Ne'ok", "Ts'alam", "Ne'", "Ishkul", "Q'aptel", "Ishtem", "Ish", "Puq'em"]
    third: ["Tsul", "Ish'bal", "Ts'ultel", "Shelem", "Q'emul", "K'ushi"]
  fields:
    - name: "Sky, sun and the count of days"
      holds: "The sun, the moon, the stars and the 340-day count run side by side, and the scribe's whole craft is reading where they meet."
    - {name: Water and land, holds: "The waters, the heights and the roads between them."}
    - {name: Living things, holds: "Beasts, birds and flowers."}
    - name: "Rank, temple and court"
      holds: "Lords, priests, scribes and the bonds between them."
    - {name: House and hearth, holds: "The things of a household."}
    - {name: Doing and being, holds: "The plain verbs and the adjectives."}
    - {name: Grammar words, holds: "The place words, and the numbers."}
    - name: Everyday speech
      holds: Ordinary reference, perception, feeling, kinship, bodily needs, objects, actions, quantities and relationships.
  affixes:
    - form: "-bal"
      gloss: "the one who serves it, or a person of that standing"
      attaches: "added"
      examples: ["p'ilam > p'ilambal, a scribe"]
    - form: "-mah"
      gloss: "the lord of it"
      attaches: "added"
      examples: ["ts'en > ts'enmah, the Sun Lord"]
    - form: "-alil"
      gloss: "one of its company; one from it, of a place"
      attaches: "added"
      examples:
        - "ts'om > ts'omalil, one who belongs"
        - "Shelem > Shelemalil"
        - "K'ankul > K'ankulalil"
        - "Ne'ok Ba'ate > Ne'ok Ba'atealil"
    - form: "-al"
      gloss: "the thing it rests in, or the one who tends it"
      attaches: "added"
      examples: ["ts'om > ts'omal, a foundation"]
    - form: "-il"
      gloss: "belonging to it"
      attaches: "added"
      examples: ["ts'en > ts'enil-, of the sun, in _ts'enilbal_"]
    - form: "-el"
      gloss: "the thing its act makes"
      attaches: "added"
      examples: ["k'ots- > k'otsel, the knotted cords"]
    - form: "-ok"
      gloss: "running with it, full of it"
      attaches: "added"
      examples: ["ne' > ne'ok, flowing"]
  elements:
    - form: kul-
      position: either
      sense: a lord's seat
      word: kulal
      examples: [kulal, kulmah, k'ankul, ishkul, ch'akul]
    - form: ts'al-
      position: opening
      sense: running water
      word: ts'alu
      examples: [ts'alu, ts'alam]
    - {form: k'an-, position: opening, sense: golden, word: k'anul, examples: [k'ankul]}
    - {form: ish-, position: opening, sense: silver, word: ishchek, examples: [ishkul]}
    - {form: ch'ak-, position: opening, sense: serpent, word: ch'akun, examples: [ch'akul]}
  words:
    - form: ts'en
      class: n
      field: Sky, sun and the count of days
      gloss: the sun; the solar count of 365 days
      concept: [sun, year]
    - {form: k'inish, class: n, field: "Sky, sun and the count of days", gloss: sunlight}
    - form: ts'uqal
      class: n
      field: Sky, sun and the count of days
      gloss: moonlight; the lunar count
    - form: ish'ilan
      class: n
      field: Sky, sun and the count of days
      gloss: a star; the stellar count
      concept: star
    - {form: ish, class: n, field: "Sky, sun and the count of days", gloss: a star}
    - form: tq'an
      class: n
      field: Sky, sun and the count of days
      gloss: an edge, a boundary, a joining; the count of 340 days
    - form: ts'umaq
      class: n
      field: Sky, sun and the count of days
      gloss: the night sky; cool
      concept: cool
      note: The primary class is noun, night sky. Its established secondary descriptive sense is cool in temperature.
    - {form: ha'maq, class: n, field: "Sky, sun and the count of days", gloss: a rainbow}
    - {form: shil'kaq, class: n, field: "Sky, sun and the count of days", gloss: a comet}
    - {form: ch'umal, class: n, field: "Sky, sun and the count of days", gloss: a wind spirit}
    - {form: ts'anish, class: n, field: "Sky, sun and the count of days", gloss: an eclipse}
    - {form: p'uqil, class: n, field: "Sky, sun and the count of days", gloss: a thundercloud}
    - form: k'aicha
      class: n
      field: Sky, sun and the count of days
      gloss: lightning
      concept: lightning
    - form: k'ayik
      class: n
      field: Sky, sun and the count of days
      gloss: a flame
      concept: flame
    - form: ts'amal
      class: num
      field: Sky, sun and the count of days
      gloss: zero; a shell, an empty thing
      concept: zero
    - form: ne'ik
      class: name
      field: Sky, sun and the count of days
      gloss: "the first day-sign of the 340-day count: water"
      note: "From ne', water."
    - form: ch'umik
      class: name
      field: Sky, sun and the count of days
      gloss: "the second day-sign of the 340-day count: wind"
      note: "From ch'umal, a wind spirit."
    - form: umaq
      class: name
      field: Sky, sun and the count of days
      gloss: "the third day-sign of the 340-day count: night"
      note: "From ts'umaq, the night sky."
    - form: shikel
      class: name
      field: Sky, sun and the count of days
      gloss: "the fourth day-sign of the 340-day count: seed"
      note: "From shikik, seed."
    - form: akun
      class: name
      field: Sky, sun and the count of days
      gloss: "the fifth day-sign of the 340-day count: serpent"
      note: "From ch'akun, a serpent."
    - form: ts'uqik
      class: name
      field: Sky, sun and the count of days
      gloss: "the sixth day-sign of the 340-day count: death"
      note: "From ts'uqil, dead."
    - form: amuk
      class: name
      field: Sky, sun and the count of days
      gloss: "the seventh day-sign of the 340-day count: crocodile"
      note: "From ts'amuk, a crocodile."
    - form: k'ush
      class: name
      field: Sky, sun and the count of days
      gloss: "the eighth day-sign of the 340-day count: maize"
      note: "From k'ushi, a maize ear."
    - form: tsulik
      class: name
      field: Sky, sun and the count of days
      gloss: "the ninth day-sign of the 340-day count: reed"
      note: "From tsul, a reed."
    - form: balik
      class: name
      field: Sky, sun and the count of days
      gloss: "the tenth day-sign of the 340-day count: jaguar"
      note: "From ish'bal, a jaguar."
    - form: shak'il
      class: name
      field: Sky, sun and the count of days
      gloss: "the eleventh day-sign of the 340-day count: eagle"
      note: "From shak'nal, an eagle."
    - form: pik'il
      class: name
      field: Sky, sun and the count of days
      gloss: "the twelfth day-sign of the 340-day count: owl"
      note: "From pik'ik, an owl."
    - form: kulim
      class: name
      field: Sky, sun and the count of days
      gloss: "the thirteenth day-sign of the 340-day count: stone"
      note: "From kulum, stone."
    - form: qatik
      class: name
      field: Sky, sun and the count of days
      gloss: "the fourteenth day-sign of the 340-day count: blade"
      note: "From k'ulqat, a knife."
    - form: p'uqul
      class: name
      field: Sky, sun and the count of days
      gloss: "the fifteenth day-sign of the 340-day count: storm"
      note: "From p'uqil, a thundercloud."
    - form: k'otsal
      class: name
      field: Sky, sun and the count of days
      gloss: "the sixteenth day-sign of the 340-day count: cord"
      note: "From k'ots-, to knot."
    - form: lanik
      class: name
      field: Sky, sun and the count of days
      gloss: "the seventeenth day-sign of the 340-day count: road"
      note: "From ish'lan, a road."
    - form: ish'il
      class: name
      field: Sky, sun and the count of days
      gloss: "the eighteenth day-sign of the 340-day count: star"
      note: "From ish, a star."
    - form: mel
      class: name
      field: Sky, sun and the count of days
      gloss: "the nineteenth day-sign of the 340-day count: moon"
      note: "From ish'mel, a moon bloom."
    - form: k'ayil
      class: name
      field: Sky, sun and the count of days
      gloss: "the twentieth day-sign of the 340-day count: flame"
      note: "From k'ayik, a flame."
    - form: ch'ulikal
      class: name
      field: Sky, sun and the count of days
      gloss: "the first month of the solar year: the new"
      built: [ch'ulik, -al]
    - form: ts'umaqal
      class: name
      field: Sky, sun and the count of days
      gloss: "the second month of the solar year: the cool nights"
      built: [ts'umaq, -al]
    - form: ne'shukal
      class: name
      field: Sky, sun and the count of days
      gloss: "the third month of the solar year: the dry"
      built: [ne'shuk, -al]
    - form: k'ayikal
      class: name
      field: Sky, sun and the count of days
      gloss: "the fourth month of the solar year: the flames"
      built: [k'ayik, -al]
    - form: shikal
      class: name
      field: Sky, sun and the count of days
      gloss: "the fifth month of the solar year: the seed"
      note: "From shikik, seed."
    - form: ne'al
      class: name
      field: Sky, sun and the count of days
      gloss: "the sixth month of the solar year: the water"
      built: [ne', -al]
    - form: ha'nakal
      class: name
      field: Sky, sun and the count of days
      gloss: "the seventh month of the solar year: the green"
      built: [ha'nak, -al]
    - form: p'uqilal
      class: name
      field: Sky, sun and the count of days
      gloss: "the eighth month of the solar year: the thunderclouds"
      built: [p'uqil, -al]
    - form: ch'akunal
      class: name
      field: Sky, sun and the count of days
      gloss: "the ninth month of the solar year: the serpent"
      built: [ch'akun, -al]
    - form: pakumal
      class: name
      field: Sky, sun and the count of days
      gloss: "the tenth month of the solar year: the sun blossom"
      built: [pakum, -al]
    - form: k'inishal
      class: name
      field: Sky, sun and the count of days
      gloss: "the eleventh month of the solar year: the sunlight"
      built: [k'inish, -al]
    - form: k'anishal
      class: name
      field: Sky, sun and the count of days
      gloss: "the twelfth month of the solar year: the golden flower"
      built: [k'anish, -al]
    - form: shok'alal
      class: name
      field: Sky, sun and the count of days
      gloss: "the thirteenth month of the solar year: the war"
      built: [shok'al, -al]
    - form: ts'uqilal
      class: name
      field: Sky, sun and the count of days
      gloss: "the fourteenth month of the solar year: the dead"
      built: [ts'uqil, -al]
    - form: ishanal
      class: name
      field: Sky, sun and the count of days
      gloss: "the fifteenth month of the solar year: the sleep"
      built: [ishan, -al]
    - form: shots'emal
      class: name
      field: Sky, sun and the count of days
      gloss: "the doors: the five days at the end of the solar year, outside its months"
      built: [shots'em, -al]
    - form: ts'amul
      class: name
      field: Sky, sun and the count of days
      gloss: "the first of the five days at the end of the solar year: the empty"
      note: "From ts'amal, zero."
    - form: ha'kik
      class: name
      field: Sky, sun and the count of days
      gloss: "the second of the five days at the end of the solar year: the cold"
      note: "From ha'kan, cold."
    - form: sh'an
      class: name
      field: Sky, sun and the count of days
      gloss: "the third of the five days at the end of the solar year: the hush"
      note: "From sh'anal, silence."
    - form: tq'al
      class: name
      field: Sky, sun and the count of days
      gloss: "the fourth of the five days at the end of the solar year: the edge"
      note: "From tq'an, an edge."
    - form: shots'ik
      class: name
      field: Sky, sun and the count of days
      gloss: "the fifth of the five days at the end of the solar year: the door"
      note: "From shots'em, a door."
    - {form: ne', class: n, field: Water and land, gloss: water, concept: water}
    - form: ne'ok
      class: adj
      field: Water and land
      gloss: running with water, flowing
      built: [ne', -ok]
    - form: ne'ts'ik
      class: n
      field: Water and land
      gloss: "an island: what stands above the water"
      built: [ne', ts'ik]
    - form: ha'nal
      class: n
      field: Water and land
      gloss: a river; land along a river
      concept: river
    - {form: shik'ul, class: n, field: Water and land, gloss: a lake, concept: lake}
    - {form: ts'alu, class: n, field: Water and land, gloss: a stream, concept: stream}
    - {form: ts'alam, class: n, field: Water and land, gloss: a spring, built: [ts'al-]}
    - {form: k'ukut, class: n, field: Water and land, gloss: a delta}
    - {form: ish'ik, class: n, field: Water and land, gloss: a lagoon}
    - {form: ch'uqil, class: n, field: Water and land, gloss: a sacred pool}
    - form: nal'ik
      class: n
      field: Water and land
      gloss: a spring; a spirit petal; free; free to act; unconstrained
      concept: free
      note: The primary class is noun, spring or spirit petal. Its established secondary descriptive sense is free to act.
    - {form: ts'aqa, class: n, field: Water and land, gloss: "a cascade, a waterfall"}
    - {form: ilkan, class: n, field: Water and land, gloss: a shore, concept: shore}
    - {form: no'tun, class: n, field: Water and land, gloss: a mountain range}
    - {form: ts'ultel, class: n, field: Water and land, gloss: a mountain, concept: mountain}
    - {form: k'atal, class: n, field: Water and land, gloss: a volcano}
    - {form: ch'imik, class: n, field: Water and land, gloss: a hill, concept: hill}
    - {form: ts'okil, class: n, field: Water and land, gloss: a cliff; sharp}
    - {form: ts'uqan, class: n, field: Water and land, gloss: a ravine}
    - form: kul'qat
      class: n
      field: Water and land
      gloss: a sacred peak, and the pyramid built as one
    - form: pu'talal
      class: n
      field: Water and land
      gloss: a step, a stair; what a climb rests on
      built: [pu'tal, -al]
    - {form: pu'uts, class: n, field: Water and land, gloss: a mesa}
    - {form: shi'lan, class: n, field: Water and land, gloss: lowlands}
    - {form: ts'amik, class: n, field: Water and land, gloss: a plateau}
    - {form: p'enqal, class: n, field: Water and land, gloss: a grassland}
    - {form: ish'lan, class: n, field: Water and land, gloss: "a path, a trail, a road"}
    - form: q'aptel
      class: n
      field: Water and land
      gloss: the border, the far edge of held land
    - {form: ish'bal, class: n, field: Living things, gloss: a jaguar}
    - {form: no'bal, class: n, field: Living things, gloss: a lion}
    - {form: shak'nal, class: n, field: Living things, gloss: an eagle}
    - {form: no'kin, class: n, field: Living things, gloss: a bear}
    - {form: ts'okum, class: n, field: Living things, gloss: a coyote}
    - {form: ts'amuk, class: n, field: Living things, gloss: a crocodile}
    - {form: ch'akun, class: n, field: Living things, gloss: a serpent}
    - {form: k'ushi, class: n, field: Living things, gloss: a maize ear}
    - {form: tsul, class: n, field: Living things, gloss: a reed}
    - {form: pik'ik, class: n, field: Living things, gloss: an owl}
    - {form: ha'ik, class: n, field: Living things, gloss: a river otter}
    - {form: shi'tal, class: n, field: Living things, gloss: a frog}
    - {form: ts'ilil, class: n, field: Living things, gloss: a swallow}
    - {form: shelem, class: n, field: Living things, gloss: a bird, concept: bird}
    - {form: p'ashel, class: n, field: Living things, gloss: a quetzal}
    - {form: ishtem, class: n, field: Living things, gloss: a claw}
    - {form: ul'om, class: n, field: Living things, gloss: maize}
    - {form: pakum, class: n, field: Living things, gloss: a sun blossom}
    - {form: ish'mel, class: n, field: Living things, gloss: a moon bloom}
    - {form: k'anish, class: n, field: Living things, gloss: a golden flower}
    - {form: shilto, class: n, field: Living things, gloss: a ghost orchid}
    - {form: ts'ikil, class: n, field: Living things, gloss: a jungle lily}
    - {form: k'ayul, class: n, field: Living things, gloss: a thunderbloom}
    - {form: ch'utem, class: n, field: Living things, gloss: a red thorn}
    - {form: shaq'ik, class: n, field: Living things, gloss: a water blossom}
    - form: ts'uma
      class: n
      field: Living things
      gloss: a mistflower; misty; misty
      note: The primary class is noun, mistflower. Its established secondary descriptive sense is misty.
    - {form: shik'tel, class: n, field: Living things, gloss: "an ancient tree, a sacred grove"}
    - {form: mah, class: n, field: "Rank, temple and court", gloss: a lord, concept: ruler}
    - form: ts'om
      class: n
      field: Rank, temple and court
      gloss: a bond, a belonging, a connection
    - form: ts'omalil
      class: n
      field: Rank, temple and court
      gloss: "one who belongs: a full member of a people"
      built: [ts'om, -alil]
    - form: ts'omal
      class: n
      field: Rank, temple and court
      gloss: a foundation, what a bond rests on
      built: [ts'om, -al]
    - form: ts'omilbal
      class: n
      field: Rank, temple and court
      gloss: a knight, a servant of the bond
      built: [ts'om, -il, -bal]
    - {form: mah'alil, class: n, field: "Rank, temple and court", gloss: the lord of a people}
    - {form: q'emul, class: adj, field: "Rank, temple and court", gloss: supreme}
    - form: "tq'anil"
      class: n
      field: "Rank, temple and court"
      gloss: a gate-name, the fourth name the gate priests give one who comes back from the waste
      built: ["tq'an", "-il"]
    - form: q'emulmah
      class: n
      field: Rank, temple and court
      gloss: an overlord, ruler of a city-state
      built: [q'emul, -mah]
    - form: ts'enmah
      class: n
      field: Rank, temple and court
      gloss: a king, the Sun Lord
      built: [ts'en, -mah]
    - form: ts'enilbal
      class: n
      field: Rank, temple and court
      gloss: a prince, heir to the sun
      built: [ts'en, -il, -bal]
    - {form: ish'kanmah, class: n, field: "Rank, temple and court", gloss: "a lady, a noblewoman"}
    - form: ha'nalmah
      class: n
      field: Rank, temple and court
      gloss: a landholder, chief of a district
      built: [ha'nal, -mah]
    - {form: k'anul, class: adj, field: "Rank, temple and court", gloss: golden}
    - form: k'anulmah
      class: n
      field: Rank, temple and court
      gloss: a noble lord of a city's court
      built: [k'anul, -mah]
    - form: kulal
      class: n
      field: Rank, temple and court
      gloss: a seat of a lord, and so of the city he rules from
      built: [kul-, -al]
    - form: kulmah
      class: n
      field: Rank, temple and court
      gloss: a subordinate lord, who holds a lesser seat
      built: [kul-, -mah]
    - form: k'ankul
      class: n
      field: "Rank, temple and court"
      gloss: the golden seat
      built: [k'an-, kul-]
    - form: ishkul
      class: n
      field: "Rank, temple and court"
      gloss: the silver seat
      built: [ish-, kul-]
    - form: ch'akul
      class: n
      field: "Rank, temple and court"
      gloss: the serpent seat
      built: [ch'ak-, kul-]
    - form: ts'enbal
      class: n
      field: Rank, temple and court
      gloss: a sun-priest, keeper of the count of days
      built: [ts'en, -bal]
    - {form: p'ilam, class: n, field: "Rank, temple and court", gloss: a glyph}
    - form: p'ilambal
      class: n
      field: Rank, temple and court
      gloss: a scribe, servant of the glyphs
      built: [p'ilam, -bal]
    - form: shok'al
      class: n
      field: Rank, temple and court
      gloss: a war, a campaign
      concept: war
    - form: shok'almah
      class: n
      field: Rank, temple and court
      gloss: a war-leader, named for one campaign
      built: [shok'al, -mah]
    - form: ch'umts'om
      class: n
      field: Rank, temple and court
      gloss: a herald, the speaking link
      built: [ch'um-, ts'om]
    - {form: p'ik'ul-, class: stem, field: "Rank, temple and court", gloss: "craft, trade"}
    - form: p'ik'ulbal
      class: n
      field: Rank, temple and court
      gloss: a guildsman, keeper of a craft
      built: [p'ik'ul-, -bal]
      concept: artisan
    - form: p'ik'ulmah
      class: n
      field: Rank, temple and court
      gloss: a master merchant, lord of the trade
      built: [p'ik'ul-, -mah]
    - form: nal'ikbal
      class: n
      field: Rank, temple and court
      gloss: a freeman
      built: [nal'ik, -bal]
    - {form: ch'ulmaq-, class: stem, field: "Rank, temple and court", gloss: bound}
    - form: ch'ulmaqbal
      class: n
      field: Rank, temple and court
      gloss: a serf, a bound one
      built: [ch'ulmaq-, -bal]
    - {form: ts'ik'i-, class: stem, field: "Rank, temple and court", gloss: shadow}
    - form: ts'ik'ibal
      class: n
      field: Rank, temple and court
      gloss: a slave, a shadowed one
      built: [ts'ik'i-, -bal]
    - {form: ch'alish, class: adj, field: "Rank, temple and court", gloss: "sacred, holy"}
    - form: ch'alishbal
      class: n
      field: Rank, temple and court
      gloss: a priest, servant of the sacred
      built: [ch'alish, -bal]
    - form: ul'omal
      class: n
      field: Rank, temple and court
      gloss: a maize-priest
      built: [ul'om, -al]
    - form: ch'umbal
      class: n
      field: Rank, temple and court
      gloss: a relay runner, a voice bearer
      built: [ch'um-, -bal]
    - form: ts'apel
      class: n
      field: Rank, temple and court
      gloss: the dedication of a finished sacred building
    - {form: k'ots-, class: stem, field: "Rank, temple and court", gloss: to knot}
    - form: k'otsel
      class: n
      field: Rank, temple and court
      gloss: the knotted cord-records
      built: [k'ots-, -el]
    - form: kul'al
      class: adj
      field: Rank, temple and court
      gloss: alive, living
      concept: alive
    - form: ch'alishmah
      class: n
      field: Rank, temple and court
      gloss: a god, a lord of the sacred
      built: [ch'alish, -mah]
    - form: p'iqalbal
      class: n
      field: Rank, temple and court
      gloss: a builder, a mason of sacred work
      built: [p'iqal, -bal]
    - form: ts'obanal
      class: n
      field: Rank, temple and court
      gloss: a reckoner, the one who tends a count
      built: [ts'oban, -al]
    - form: ish'lanbal
      class: n
      field: Rank, temple and court
      gloss: a road priest, a keeper of a road shrine
      built: [ish'lan, -bal]
    - form: ish'bal'ob
      class: n
      field: "Rank, temple and court"
      gloss: "a death-walker, a priest of the death jaguar"
    - form: ts'uqilob
      class: n
      field: "Rank, temple and court"
      gloss: "a lost soul, one who failed the passage below"
    - {form: pakul, class: n, field: House and hearth, gloss: a table, concept: table}
    - {form: ch'ishum, class: n, field: House and hearth, gloss: a chair, concept: chair}
    - {form: ts'uku, class: n, field: House and hearth, gloss: a pillow}
    - {form: ha'tan, class: n, field: House and hearth, gloss: a bowl, concept: bowl}
    - {form: shil'ik, class: n, field: House and hearth, gloss: a cup, concept: cup}
    - {form: ts'anul, class: n, field: House and hearth, gloss: a roof, concept: roof}
    - {form: shots'em, class: n, field: House and hearth, gloss: a door, concept: door}
    - {form: ts'iqal, class: n, field: House and hearth, gloss: a blanket}
    - {form: nal'ish, class: n, field: House and hearth, gloss: a spoon, concept: spoon}
    - {form: k'ulqat, class: n, field: House and hearth, gloss: a knife, concept: knife}
    - {form: ts'opil, class: n, field: House and hearth, gloss: a basket, concept: basket}
    - form: pu'chal
      class: n
      field: House and hearth
      gloss: a bed; full; full after eating or drinking; sated; full; satisfied after eating or drinking
      concept: [bed, sated]
      note: The primary class is noun, bed. Its established secondary descriptive sense is full or sated after food or drink.
    - {form: lu'she, class: n, field: House and hearth, gloss: a pot, concept: pot}
    - {form: k'ayish, class: n, field: House and hearth, gloss: firewood}
    - {form: ha'kin, class: n, field: House and hearth, gloss: a mirror}
    - {form: ts'alish, class: n, field: House and hearth, gloss: a window, concept: window}
    - {form: pik'al, class: n, field: House and hearth, gloss: a plate}
    - {form: shilum, class: n, field: House and hearth, gloss: a stool}
    - {form: ha'mal, class: n, field: House and hearth, gloss: a bucket; fearful}
    - form: ch'ishal
      class: n
      field: House and hearth
      gloss: the bitter bean drink
      concept: present
    - {form: ts'akun, class: v, field: Doing and being, gloss: to go, concept: go}
    - {form: ishan, class: v, field: Doing and being, gloss: to sleep, concept: sleep-verb}
    - {form: k'alish, class: v, field: Doing and being, gloss: to be, concept: [be, exist]}
    - form: ha'kan
      class: v
      field: Doing and being
      gloss: to have; cold; cold in temperature
      concept: [have, cold]
      note: The primary class is verb, have. Its established temperature sense is used descriptively as cold before k'alish; the subject and sentence role distinguish the uses.
    - {form: ts'ukal, class: v, field: Doing and being, gloss: to want, concept: want}
    - {form: ch'upan, class: v, field: Doing and being, gloss: to work}
    - {form: ts'ulam, class: v, field: Doing and being, gloss: to play}
    - {form: k'ayal, class: v, field: Doing and being, gloss: to see, concept: see-verb}
    - {form: nal'un, class: v, field: Doing and being, gloss: to eat, concept: eat}
    - {form: ts'ik'an, class: v, field: Doing and being, gloss: to drink, concept: drink-verb}
    - {form: ch'um-, class: stem, field: Doing and being, gloss: to speak, concept: speak}
    - {form: ch'umun, class: v, field: Doing and being, gloss: to speak, concept: speak}
    - {form: p'iqal, class: v, field: Doing and being, gloss: to build, concept: build}
    - {form: shilan, class: v, field: Doing and being, gloss: to walk, concept: walk}
    - {form: ha'tsul, class: v, field: Doing and being, gloss: to swim}
    - {form: ishkan, class: v, field: Doing and being, gloss: to think, concept: think}
    - {form: ts'anum, class: v, field: Doing and being, gloss: to rest}
    - {form: nal'ik'an, class: v, field: Doing and being, gloss: to dream}
    - {form: pu'tal, class: v, field: Doing and being, gloss: to climb, concept: climb}
    - {form: k'ai'an, class: v, field: Doing and being, gloss: to hear, concept: hear-verb}
    - {form: ch'upalum, class: v, field: Doing and being, gloss: to carry, concept: carry}
    - {form: ch'akal, class: adj, field: Doing and being, gloss: "big, large", concept: big}
    - {form: ts'ulun, class: adj, field: Doing and being, gloss: "small, tiny", concept: small}
    - {form: pukun, class: adj, field: Doing and being, gloss: round}
    - {form: nalum, class: adj, field: Doing and being, gloss: flat}
    - {form: kul'uk, class: adj, field: Doing and being, gloss: tall, concept: tall}
    - {form: shi'tan, class: adj, field: Doing and being, gloss: short, concept: short}
    - {form: ishchek, class: adj, field: Doing and being, gloss: silver}
    - {form: ts'umul, class: adj, field: Doing and being, gloss: red, concept: red}
    - {form: shilik, class: adj, field: Doing and being, gloss: blue, concept: blue}
    - {form: ha'nak, class: adj, field: Doing and being, gloss: green, concept: green}
    - {form: ch'upul, class: adj, field: Doing and being, gloss: white, concept: white}
    - {form: p'uqan, class: adj, field: Doing and being, gloss: black, concept: black}
    - {form: p'ikun, class: adj, field: Doing and being, gloss: soft, concept: soft}
    - {form: ch'ukun, class: adj, field: Doing and being, gloss: rough, concept: rough}
    - {form: ts'elun, class: adj, field: Doing and being, gloss: smooth, concept: smooth}
    - {form: nalish, class: adj, field: Doing and being, gloss: sticky}
    - {form: kulish, class: adj, field: Doing and being, gloss: hard, concept: hard-texture}
    - {form: k'ayich, class: adj, field: Doing and being, gloss: hot, concept: hot}
    - {form: ts'ikul, class: adj, field: Doing and being, gloss: warm, concept: warm}
    - {form: ish'alil, class: adj, field: Doing and being, gloss: beautiful}
    - {form: ts'upal, class: adj, field: Doing and being, gloss: ugly}
    - {form: nalich, class: adj, field: Doing and being, gloss: pure}
    - {form: ha'ikil, class: adj, field: Doing and being, gloss: dirty}
    - {form: kul'iq, class: adj, field: Doing and being, gloss: strong, concept: strong}
    - {form: pu'uch, class: adj, field: Doing and being, gloss: weak, concept: weak}
    - {form: ts'ikan, class: adj, field: Doing and being, gloss: happy}
    - {form: ch'atal, class: adj, field: Doing and being, gloss: sad}
    - {form: k'aichun, class: adj, field: Doing and being, gloss: angry}
    - {form: nal'al, class: adj, field: Doing and being, gloss: calm}
    - {form: ts'ik'al, class: adj, field: Doing and being, gloss: sick, concept: sick}
    - {form: nal'in, class: adj, field: Doing and being, gloss: healthy, concept: healthy}
    - {form: ts'alun, class: adj, field: Doing and being, gloss: empty}
    - {form: ts'uqil, class: adj, field: Doing and being, gloss: dead, concept: dead}
    - form: nelush
      class: adj
      field: Doing and being
      gloss: great, of high standing
      concept: important
    - {form: toshel, class: adj, field: Doing and being, gloss: "southward, of the south"}
    - {form: puq'em, class: adj, field: Doing and being, gloss: highborn}
    - form: ch'al
      class: part
      field: Grammar words
      gloss: beneath, under, within
      concept: [below, under]
    - form: ts'ik
      class: part
      field: Grammar words
      gloss: above, outside
      concept: [above, over]
    - form: shaq'al
      class: part
      field: Grammar words
      gloss: apart from, separate from; away
      concept: away
      note: A relation particle meaning apart from; before a motion verb it gives the direction away.
    - {form: pe', class: num, field: Grammar words, gloss: one, concept: one}
    - {form: q'o, class: num, field: Grammar words, gloss: two, concept: two}
    - {form: lishe, class: num, field: Grammar words, gloss: three, concept: three}
    - {form: mushe, class: num, field: Grammar words, gloss: four, concept: four}
    - {form: p'o, class: num, field: Grammar words, gloss: five, concept: five}
    - {form: ts'ishe, class: num, field: Grammar words, gloss: six, concept: six}
    - {form: nuq'el, class: num, field: Grammar words, gloss: seven, concept: seven}
    - {form: q'ishe, class: num, field: Grammar words, gloss: eight, concept: eight}
    - {form: pek'ash, class: num, field: Grammar words, gloss: nine, concept: nine}
    - {form: olek', class: num, field: Grammar words, gloss: ten, concept: ten}
    - {form: k'aqil, class: num, field: Grammar words, gloss: "a unit, the place of ones"}
    - {form: ts'ob, class: num, field: Grammar words, gloss: twenty, concept: twenty}
    - {form: pel'ush, class: num, field: Grammar words, gloss: four hundred}
    - {form: q'umpel, class: num, field: Grammar words, gloss: eight thousand}
    - {form: sholemash, class: num, field: Grammar words, gloss: one hundred and sixty thousand}
    - form: shi
      class: pron
      field: Everyday speech
      gloss: a third person; he or she without a sex distinction
    - {form: cham, class: adj, field: Everyday speech, gloss: male}
    - {form: ishal, class: adj, field: Everyday speech, gloss: female}
    - form: kil
      class: part
      field: Everyday speech
      gloss: of; introduces an owner or the person through whom a relationship is traced
    - form: ts'eqik
      class: part
      field: Everyday speech
      gloss: in the numbered position; follows a complete cardinal number to make an ordinal
    - form: p'eshal
      class: n
      field: Everyday speech
      gloss: an equal division; after a number, one of that many equal parts
    - form: p'ekun
      class: part
      field: Everyday speech
      gloss: at choice; any of the alternatives; please, as a courteous invitation to act; Please
      note: At your choice; a courteous invitation placed before the requested act. A choice particle; used alone or before a requested action it conventionally means please.
      concept: expression-please
    - {form: p'ekel, class: n, field: Everyday speech, gloss: "a part, a portion", concept: part}
    - form: ts'enek
      class: n
      field: Everyday speech
      gloss: an occurrence; a time an act happens, counted with a preceding numeral or quantity
    - form: ts'enalik
      class: adj
      field: Everyday speech
      gloss: in duration; lasting for the extent stated by a following size adjective
    - form: ch'ulikash
      class: adv
      field: Everyday speech
      gloss: at the beginning; first in a sequence; first; before the other events in a sequence
      concept: first-sequence
    - {form: ch'umalak, class: n, field: Everyday speech, gloss: the lower edge of a thing}
    - {form: ts'ukul, class: n, field: Everyday speech, gloss: a bend or joint}
    - {form: ts'il, class: n, field: Everyday speech, gloss: a small projecting or detached piece}
    - form: kulik
      class: n
      field: Everyday speech
      gloss: a hard protective plate, including a nail
    - form: p'akel
      class: n
      field: Everyday speech
      gloss: a break, a rupture; in a hope phrase, its failure
    - form: ch'ekel
      class: n
      field: Everyday speech
      gloss: an obstruction; in a desire phrase, its frustration
    - {form: sh'ukul, class: adj, field: Everyday speech, gloss: in disorder; confused}
    - {form: k'aitalik, class: adj, field: Everyday speech, gloss: able to see}
    - {form: k'aintalik, class: adj, field: Everyday speech, gloss: able to hear}
    - form: sh'ul
      class: adj
      field: Everyday speech
      gloss: near; close, including personal closeness
      concept: near
    - {form: ts'ombal, class: n, field: Everyday speech, gloss: a sibling of either sex}
    - form: ashshubal
      class: n
      field: Everyday speech
      gloss: a surviving spouse whose spouse has died
    - form: p'ikik
      class: adj
      field: Everyday speech
      gloss: worked or treated for use; of skin, tanned
    - form: p'il
      class: part
      field: Everyday speech
      gloss: in color; qualifies an appearance rather than weight
    - {form: p'ilash, class: n, field: Everyday speech, gloss: a visible pattern}
    - form: ch'ikalik
      class: adj
      field: Everyday speech
      gloss: transparent; allowing sight through
      concept: transparent
    - form: ch'ikul
      class: adv
      field: Everyday speech
      gloss: inward, into the body or an enclosing space; Why (question)
      concept: question-why
    - form: ts'ikulash
      class: adv
      field: Everyday speech
      gloss: outward, out of the body or an enclosing space
    - form: sh'amik
      class: adj
      field: Everyday speech
      gloss: old, no longer new; at its ending in a day phrase; old; not new
      concept: old-object
    - form: ch'ulik
      class: adj
      field: Everyday speech
      gloss: new; beginning in a day phrase
      concept: new
    - form: sh'ek
      class: adv
      field: Everyday speech
      gloss: again; back to an earlier place in a return expression; Again
      concept: [again, expression-again]
      note: An adverb, again; it can stand alone to request repetition.
    - form: ts'ashal
      class: n
      field: Everyday speech
      gloss: a standard of comparison; the thing against which a quantity or quality is compared
    - form: k'elalash
      class: adv
      field: Everyday speech
      gloss: by name; namely; namely
      concept: namely
    - form: k'ayelash
      class: adv
      field: Everyday speech
      gloss: as an example; for example
      concept: for-example
    - form: shaq'ash
      class: adv
      field: Everyday speech
      gloss: in the other case; otherwise; otherwise
      concept: otherwise
      note: A linking adverb meaning otherwise, in the other case.
    - {form: pe'ash, class: part, field: Everyday speech, gloss: only; solely, concept: only}
    - form: tsashash
      class: part
      field: Everyday speech
      gloss: even; includes a case beyond the expected ones
      concept: even
    - form: keash
      class: part
      field: Everyday speech
      gloss: also; adds another case
      concept: also
    - form: nalichash
      class: adv
      field: Everyday speech
      gloss: sincerely; truly in the speaker's assertion; really; truly; genuinely; de veras (asserting sincerity or reality)
      concept: sincerity
    - form: ish'tsalash
      class: adv
      field: Everyday speech
      gloss: certainly; with subjective certainty
      concept: certainly
      note: Asserts the speaker's certainty; it does not by itself establish the truth of the claim.
    - form: ish'umik
      class: adv
      field: Everyday speech
      gloss: perhaps; with uncertainty
      concept: perhaps
    - {form: ts'amesh, class: adv, field: Everyday speech, gloss: already, concept: already}
    - form: ts'anesh
      class: adv
      field: Everyday speech
      gloss: still; continuing
      concept: still
    - form: sh'ekish
      class: adv
      field: Everyday speech
      gloss: yet; up to the time in question, normally in questions and denials
      concept: yet
    - {form: ch'upik, class: adj, field: Everyday speech, gloss: useful, concept: useful}
    - {form: ts'ashikash, class: adj, field: Everyday speech, gloss: necessary, concept: necessary}
    - form: ch'ekik
      class: adj
      field: Everyday speech
      gloss: possible; capable of happening
      concept: possible
    - form: mah'ik
      class: part
      field: Everyday speech
      gloss: must; obligation to perform the following act
      concept: must
    - form: shu'ik
      class: part
      field: Everyday speech
      gloss: must not; prohibition of the following act
      concept: must-not
    - form: ts'omi
      class: part
      field: Everyday speech
      gloss: may; permission to perform the following act; may; have permission to act
      concept: may-permission
    - form: kul'ik
      class: part
      field: Everyday speech
      gloss: can; personal ability to perform the following act; can; able to do something (ability)
      concept: can
    - form: ts'anal
      class: adj
      field: Everyday speech
      gloss: sustained; continuing for a considerable time; as a manner word, attentively or steadily; lasting; continuing for a sustained time
      concept: lasting-duration
    - form: ts'ekik
      class: adj
      field: Everyday speech
      gloss: correct; exact, as a manner word exactly; exactly
      concept: [correct, exactly]
      note: Correct or exact as a description; exactly as a manner word before a verb. This is the ordinary descriptive-to-manner use stated in the grammar.
    - form: sh'aqal
      class: adj
      field: Everyday speech
      gloss: far; as a desire modifier, directed toward an absent person or thing
      concept: far
    - form: p'ishtsal
      class: n
      field: Everyday speech
      gloss: an act, an instance of doing something
    - form: ch'eshbal
      class: n
      field: Everyday speech
      gloss: a merchant, a person who trades
      concept: merchant
    - {form: ch'upanbal, class: n, field: Everyday speech, gloss: a worker, concept: worker}
    - form: k'ayel
      class: n
      field: Everyday speech
      gloss: a sight; what is seen
      concept: see-noun
    - {form: k'ainel, class: n, field: Everyday speech, gloss: a sound, concept: hear-noun}
    - {form: sh'umal, class: v, field: Everyday speech, gloss: to smell, concept: smell-verb}
    - form: sh'umel
      class: n
      field: Everyday speech
      gloss: a smell; a scent
      concept: smell-noun
    - {form: nal'ichan, class: v, field: Everyday speech, gloss: to taste, concept: taste-verb}
    - form: nal'ichel
      class: n
      field: Everyday speech
      gloss: a taste; a flavor
      concept: taste-noun
    - form: p'ishan
      class: v
      field: Everyday speech
      gloss: to touch; to feel with the hand
      concept: touch-verb
    - {form: p'ishel, class: n, field: Everyday speech, gloss: a touch, concept: touch-noun}
    - form: k'ayulun
      class: v
      field: Everyday speech
      gloss: to look; Look
      concept: [look, expression-look]
      note: A verb; the same bare form addresses the listener as the request look.
    - form: ts'anal k'ayulun
      class: v
      field: Everyday speech
      gloss: to watch; to observe attentively
      note: "Look steadily: an ordinary manner word precedes the verb, and the object precedes that group."
      concept: watch
    - {form: k'ayishal, class: n, field: Everyday speech, gloss: appearance, concept: appearance}
    - {form: k'ayishik, class: adj, field: Everyday speech, gloss: visible, concept: visible}
    - form: shu k'ayishik
      class: adj
      field: Everyday speech
      gloss: invisible
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: invisible
    - form: k'ayun
      class: v
      field: Everyday speech
      gloss: to listen; Listen
      concept: [listen, expression-listen]
      note: A verb; the same bare form addresses the listener as the request listen.
    - form: k'ainel ch'ukun
      class: n
      field: Everyday speech
      gloss: noise
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: noise
    - {form: ch'umel, class: n, field: Everyday speech, gloss: voice, concept: voice}
    - {form: p'alik, class: n, field: Everyday speech, gloss: word, concept: word}
    - {form: sh'anal, class: n, field: Everyday speech, gloss: silence, concept: silence}
    - {form: ch'umak, class: adj, field: Everyday speech, gloss: loud, concept: loud}
    - {form: sh'anik, class: adj, field: Everyday speech, gloss: quiet, concept: quiet}
    - {form: sh'umish, class: adj, field: Everyday speech, gloss: fragrant, concept: fragrant}
    - form: sh'umuk
      class: adj
      field: Everyday speech
      gloss: foul-smelling; having an unpleasant smell
      concept: foul
    - {form: nal'ishik, class: adj, field: Everyday speech, gloss: sweet, concept: sweet}
    - {form: ts'ishik, class: adj, field: Everyday speech, gloss: sour, concept: sour}
    - {form: ch'ishik, class: adj, field: Everyday speech, gloss: bitter, concept: bitter}
    - {form: ne'shik, class: adj, field: Everyday speech, gloss: salty, concept: salty}
    - form: p'ishul
      class: v
      field: Everyday speech
      gloss: to feel a sensation
      concept: feel-verb
    - {form: p'ishulal, class: n, field: Everyday speech, gloss: sensation, concept: sensation}
    - {form: k'aitul, class: v, field: Everyday speech, gloss: to notice, concept: notice}
    - {form: p'ishkan, class: v, field: Everyday speech, gloss: perceive, concept: perceive}
    - {form: k'ayishkan, class: v, field: Everyday speech, gloss: recognize, concept: recognize}
    - {form: k'ayishun, class: v, field: Everyday speech, gloss: seem, concept: seem}
    - form: k'aichumal kash
      class: n
      field: Everyday speech
      gloss: wrath; intense anger
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: wrath
    - form: ch'ukel
      class: n
      field: Everyday speech
      gloss: envy
      note: Envy of another's possessions or advantages; distinct from jealousy over a relationship.
      concept: envy
    - {form: nal'umal, class: n, field: Everyday speech, gloss: hope, concept: hope}
    - form: ts'ukalal kash
      class: n
      field: Everyday speech
      gloss: greed
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: greed
    - form: ch'umel nelush
      class: n
      field: Everyday speech
      gloss: boasting
      note: Conventionally self-praising talk; literally speech of high standing. It names the behavior, not every important speech.
      concept: boasting
    - {form: kul'ishal, class: n, field: Everyday speech, gloss: pride, concept: pride}
    - {form: ch'ashul, class: n, field: Everyday speech, gloss: lust, concept: lust}
    - form: shu nal'umal
      class: n
      field: Everyday speech
      gloss: despair
      note: Absence of hope, conventionally despair.
      concept: despair
    - form: nal'umal p'akel
      class: n
      field: Everyday speech
      gloss: disappointment
      note: "A hope's rupture: disappointment at an unmet expectation."
      concept: disappointment
    - {form: ch'alumal, class: n, field: Everyday speech, gloss: faith, concept: faith}
    - form: ts'ikanal
      class: n
      field: Everyday speech
      gloss: joy; happiness
      concept: [joy, happiness]
    - {form: p'ishal, class: n, field: Everyday speech, gloss: pleasure, concept: pleasure}
    - {form: nal'alal, class: n, field: Everyday speech, gloss: contentment, concept: contentment}
    - {form: ch'imal, class: n, field: Everyday speech, gloss: gratitude, concept: gratitude}
    - {form: k'ainelush, class: n, field: Everyday speech, gloss: admiration, concept: admiration}
    - {form: ts'ushal, class: n, field: Everyday speech, gloss: trust, concept: trust}
    - {form: kul'um, class: n, field: Everyday speech, gloss: courage, concept: courage}
    - {form: k'aichumal, class: n, field: Everyday speech, gloss: anger, concept: anger}
    - {form: shok'um, class: n, field: Everyday speech, gloss: hatred, concept: hatred}
    - form: ts'ushal ha'mel
      class: n
      field: Everyday speech
      gloss: jealousy
      note: "Trust-fear: jealous anxiety over losing an attachment; distinct from envy."
      concept: jealousy
    - {form: ha'mel, class: n, field: Everyday speech, gloss: fear, concept: fear}
    - form: ha'mel kash
      class: n
      field: Everyday speech
      gloss: terror
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: terror
    - {form: ch'atalal, class: n, field: Everyday speech, gloss: sadness, concept: sadness}
    - form: ch'atalal shaq'al
      class: n
      field: Everyday speech
      gloss: grief
      note: Sadness of separation or loss; conventionally grief.
      concept: grief
    - {form: p'uqel, class: n, field: Everyday speech, gloss: shame, concept: shame}
    - {form: p'uqshal, class: n, field: Everyday speech, gloss: guilt, concept: guilt}
    - {form: nal'ukel, class: n, field: Everyday speech, gloss: regret, concept: regret}
    - form: kul'ishal ts'ulun
      class: n
      field: Everyday speech
      gloss: humility
      note: "Small self-pride: humility, not humiliation."
      concept: humility
    - {form: kul'ushal, class: n, field: Everyday speech, gloss: confidence, concept: confidence}
    - form: p'uqel ts'ulun
      class: n
      field: Everyday speech
      gloss: embarrassment
      note: "Small shame: a socially awkward self-conscious feeling."
      concept: embarrassment
    - form: ch'atalashal
      class: n
      field: Everyday speech
      gloss: compassion
      concept: compassion
    - {form: ch'atalikash, class: n, field: Everyday speech, gloss: pity, concept: pity}
    - {form: ch'ataltsom, class: n, field: Everyday speech, gloss: sympathy, concept: sympathy}
    - form: shok'um ts'anal
      class: n
      field: Everyday speech
      gloss: resentment
      note: Enduring hatred or ill feeling; conventionally resentment.
      concept: resentment
    - form: k'ayel ts'upal
      class: n
      field: Everyday speech
      gloss: contempt
      note: "An ugly regard: looking down on someone; conventionally contempt."
      concept: contempt
    - {form: sh'alel, class: n, field: Everyday speech, gloss: forgiveness, concept: forgiveness}
    - {form: ts'ukalal, class: n, field: Everyday speech, gloss: desire, concept: desire}
    - form: ts'ukalal sh'aqal
      class: n
      field: Everyday speech
      gloss: longing
      note: Desire directed far away or toward someone absent; conventionally longing.
      concept: longing
    - form: ts'ukalal ts'amel
      class: n
      field: Everyday speech
      gloss: satisfaction (desire fulfilled)
      note: "Completed desire: satisfaction when a wish is fulfilled."
      concept: satisfaction
    - form: ts'ukalal ch'ekel
      class: n
      field: Everyday speech
      gloss: frustration
      note: "Obstructed desire: frustration at being prevented from attaining a goal."
      concept: frustration
    - form: ishkanal k'ayulun
      class: n
      field: Everyday speech
      gloss: curiosity
      note: "Looking thought: a wish to investigate or know; conventionally curiosity."
      concept: curiosity
    - form: ishkanal sh'ukul
      class: n
      field: Everyday speech
      gloss: confusion
      note: Disordered thought; confusion.
      concept: confusion
    - {form: ish'umal, class: n, field: Everyday speech, gloss: doubt, concept: doubt}
    - {form: ish'tsal, class: n, field: Everyday speech, gloss: certainty, concept: certainty}
    - {form: k'aitulal, class: n, field: Everyday speech, gloss: surprise, concept: surprise}
    - form: p'ishal ts'alun
      class: n
      field: Everyday speech
      gloss: boredom
      note: "Empty pleasure: the conventional expression for boredom."
      concept: boredom
    - form: ishkanal ch'ush
      class: n
      field: Everyday speech
      gloss: anticipation
      note: Thought toward what follows; conventionally anticipation.
      concept: anticipation
    - {form: ish'ulal, class: n, field: Everyday speech, gloss: belief, concept: belief}
    - {form: ch'alishal, class: n, field: Everyday speech, gloss: reverence, concept: reverence}
    - form: ch'alishal ha'mel
      class: n
      field: Everyday speech
      gloss: awe
      note: Reverence with fear; conventionally awe.
      concept: awe
    - form: ch'ashal
      class: n
      field: Everyday speech
      gloss: romantic love (eros)
      concept: love-eros
    - form: ts'omashal
      class: n
      field: Everyday speech
      gloss: friendship; affectionate regard between friends (philia)
      concept: love-philia
    - form: nalashal
      class: n
      field: Everyday speech
      gloss: the love of family (storge)
      concept: love-storge
    - form: keshashal
      class: n
      field: Everyday speech
      gloss: selfless, universal love (agape)
      concept: love-agape
    - {form: ashal, class: n, field: Everyday speech, gloss: affection, concept: affection}
    - form: ashal ts'ukalal
      class: n
      field: Everyday speech
      gloss: attraction
      note: Affection-directed desire; attraction toward a person.
      concept: attraction
    - form: ashal sh'ul
      class: n
      field: Everyday speech
      gloss: intimacy
      note: "Close affection: emotional or physical intimacy, without by itself asserting intercourse."
      concept: intimacy
    - form: ashal ts'anal
      class: n
      field: Everyday speech
      gloss: devotion
      note: Sustained affection or dedication; conventionally devotion.
      concept: devotion
    - {form: ts'omkul, class: n, field: Everyday speech, gloss: loyalty, concept: loyalty}
    - form: ts'omek
      class: n
      field: Everyday speech
      gloss: companionship; being together with a companion
      concept: companionship
    - {form: shok'ek, class: n, field: Everyday speech, gloss: enmity, concept: enmity}
    - {form: k'ulum, class: n, field: Everyday speech, gloss: the head, concept: head}
    - {form: sh'ikul, class: n, field: Everyday speech, gloss: the hair, concept: hair}
    - {form: k'ayum, class: n, field: Everyday speech, gloss: the face, concept: face}
    - {form: k'ayikash, class: n, field: Everyday speech, gloss: the eye, concept: eye}
    - {form: k'ainak, class: n, field: Everyday speech, gloss: the ear, concept: ear}
    - {form: sh'umak, class: n, field: Everyday speech, gloss: the nose, concept: nose}
    - {form: nalak, class: n, field: Everyday speech, gloss: the mouth, concept: mouth}
    - form: nalak tq'an
      class: n
      field: Everyday speech
      gloss: the lip
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: lip
    - {form: nalik, class: n, field: Everyday speech, gloss: the tooth, concept: tooth}
    - {form: nal'ichak, class: n, field: Everyday speech, gloss: the tongue, concept: tongue}
    - {form: k'ulnak, class: n, field: Everyday speech, gloss: the neck, concept: neck}
    - {form: ch'upak, class: n, field: Everyday speech, gloss: the shoulder, concept: shoulder}
    - {form: p'ishak, class: n, field: Everyday speech, gloss: the arm, concept: arm}
    - form: p'ishak ts'ukul
      class: n
      field: Everyday speech
      gloss: the elbow
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: elbow
    - {form: p'ishum, class: n, field: Everyday speech, gloss: the hand, concept: hand}
    - form: p'ishum ts'il
      class: n
      field: Everyday speech
      gloss: the finger
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: finger
    - form: p'ishum kulik
      class: n
      field: Everyday speech
      gloss: the fingernail
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: nail
    - {form: ch'ulak, class: n, field: Everyday speech, gloss: the chest, concept: chest}
    - {form: nal'shum, class: n, field: Everyday speech, gloss: the breast, concept: breast}
    - {form: kulam, class: n, field: Everyday speech, gloss: the heart, concept: heart}
    - {form: nalumak, class: n, field: Everyday speech, gloss: the belly, concept: belly}
    - {form: ch'upum, class: n, field: Everyday speech, gloss: the back, concept: back}
    - {form: shilak, class: n, field: Everyday speech, gloss: the hip, concept: hip}
    - {form: shilumak, class: n, field: Everyday speech, gloss: the leg, concept: leg}
    - form: shilumak ts'ukul
      class: n
      field: Everyday speech
      gloss: the knee
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: knee
    - {form: shilakum, class: n, field: Everyday speech, gloss: the foot, concept: foot}
    - form: shilakum ts'il
      class: n
      field: Everyday speech
      gloss: the toe
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: toe
    - {form: p'ishkal, class: n, field: Everyday speech, gloss: the skin, concept: skin}
    - {form: kulak, class: n, field: Everyday speech, gloss: the bone, concept: bone}
    - {form: ts'umulal, class: n, field: Everyday speech, gloss: blood, concept: blood}
    - {form: ch'ulal, class: n, field: Everyday speech, gloss: flesh, concept: flesh}
    - form: k'ulum k'ayum
      class: n
      field: Everyday speech
      gloss: forehead
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: forehead
    - form: nalak kulak
      class: n
      field: Everyday speech
      gloss: jaw
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: jaw
    - form: nalak ch'umalak
      class: n
      field: Everyday speech
      gloss: chin
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: chin
    - form: k'ayum p'ikun
      class: n
      field: Everyday speech
      gloss: cheek
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: cheek
    - {form: nalnak, class: n, field: Everyday speech, gloss: throat, concept: throat}
    - {form: nal'ulak, class: n, field: Everyday speech, gloss: stomach, concept: stomach}
    - form: nalumak tq'an
      class: n
      field: Everyday speech
      gloss: waist
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: waist
    - form: ch'upum kulak
      class: n
      field: Everyday speech
      gloss: spine
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: spine
    - form: ch'upum p'ishkal
      class: n
      field: Everyday speech
      gloss: buttock
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: buttock
    - form: p'ishum ts'ukul
      class: n
      field: Everyday speech
      gloss: wrist
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: wrist
    - form: p'ishum nalum
      class: n
      field: Everyday speech
      gloss: palm
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: palm
    - form: p'ishum ts'il ch'akal
      class: n
      field: Everyday speech
      gloss: thumb
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: thumb
    - form: shilumak ch'akal
      class: n
      field: Everyday speech
      gloss: thigh
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: thigh
    - form: shilakum ts'ukul
      class: n
      field: Everyday speech
      gloss: ankle
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: ankle
    - form: shilakum ch'upum
      class: n
      field: Everyday speech
      gloss: heel
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: heel
    - form: shilakum ch'al
      class: n
      field: Everyday speech
      gloss: sole
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: sole
    - form: shilakum kulik
      class: n
      field: Everyday speech
      gloss: toenail
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: toenail
    - {form: kul'umal, class: n, field: Everyday speech, gloss: muscle, concept: muscle}
    - {form: p'ukal, class: n, field: Everyday speech, gloss: fat, concept: fat}
    - {form: ne'p'ish, class: n, field: Everyday speech, gloss: sweat (noun), concept: sweat}
    - {form: ne'k'ai, class: n, field: Everyday speech, gloss: tears, concept: tears}
    - {form: ne'nal, class: n, field: Everyday speech, gloss: saliva, concept: saliva}
    - {form: ishkanak, class: n, field: Everyday speech, gloss: brain, concept: brain}
    - {form: h'ulum, class: n, field: Everyday speech, gloss: lung, concept: lung}
    - {form: ts'umalak, class: n, field: Everyday speech, gloss: liver, concept: liver}
    - {form: ne'kulak, class: n, field: Everyday speech, gloss: kidney, concept: kidney}
    - {form: nal'ishum, class: n, field: Everyday speech, gloss: intestine, concept: intestine}
    - {form: ch'ashak, class: n, field: Everyday speech, gloss: genitals, concept: genitals}
    - {form: nal'bish, class: n, field: Everyday speech, gloss: womb, concept: womb}
    - {form: ch'ashik, class: n, field: Everyday speech, gloss: penis, concept: penis}
    - {form: ch'ashum, class: n, field: Everyday speech, gloss: vagina, concept: vagina}
    - {form: ch'ashkul, class: n, field: Everyday speech, gloss: testicle, concept: testicle}
    - {form: nal'el, class: n, field: Everyday speech, gloss: food, concept: food}
    - {form: ts'ikel, class: n, field: Everyday speech, gloss: a drink, concept: drink-noun}
    - {form: h'ul, class: n, field: Everyday speech, gloss: air, concept: air}
    - {form: h'ulel, class: n, field: Everyday speech, gloss: breath, concept: breath}
    - {form: h'ulan, class: v, field: Everyday speech, gloss: to breathe, concept: breathe}
    - {form: ishanel, class: n, field: Everyday speech, gloss: sleep, concept: sleep-noun}
    - {form: ne'tsul, class: n, field: Everyday speech, gloss: urine, concept: urine}
    - {form: ne'tsulan, class: v, field: Everyday speech, gloss: to urinate, concept: urinate}
    - {form: nal'puk, class: n, field: Everyday speech, gloss: dung, concept: dung}
    - {form: nal'pukan, class: v, field: Everyday speech, gloss: to defecate, concept: defecate}
    - {form: ts'ikulal, class: n, field: Everyday speech, gloss: warmth, concept: warmth}
    - {form: sh'ulal, class: n, field: Everyday speech, gloss: shelter, concept: shelter}
    - {form: nal'uk, class: n, field: Everyday speech, gloss: hunger, concept: hunger}
    - {form: nal'ukik, class: adj, field: Everyday speech, gloss: hungry, concept: hungry}
    - {form: ts'ikuk, class: n, field: Everyday speech, gloss: thirst, concept: thirst}
    - {form: ts'ikukik, class: adj, field: Everyday speech, gloss: thirsty, concept: thirsty}
    - form: ch'ikul h'ulan
      class: v
      field: Everyday speech
      gloss: inhale
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: inhale
    - form: ts'ikulash h'ulan
      class: v
      field: Everyday speech
      gloss: exhale
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: exhale
    - {form: h'ulukan, class: v, field: Everyday speech, gloss: suffocate, concept: suffocate}
    - {form: ishatun, class: v, field: Everyday speech, gloss: wake, concept: wake}
    - {form: ishatik, class: adj, field: Everyday speech, gloss: awake, concept: awake}
    - {form: nal'ikel, class: n, field: Everyday speech, gloss: a dream, concept: dream}
    - {form: ts'anumel, class: n, field: Everyday speech, gloss: rest (noun), concept: rest}
    - {form: ts'anumik, class: adj, field: Everyday speech, gloss: tired, concept: tired}
    - {form: ne'p'ishan, class: v, field: Everyday speech, gloss: to sweat, concept: sweat-verb}
    - {form: k'ayichal, class: n, field: Everyday speech, gloss: heat, concept: heat}
    - form: ha'kanal
      class: n
      field: Everyday speech
      gloss: cold as a bodily need or temperature condition
      concept: cold-noun
    - {form: ha'kulun, class: v, field: Everyday speech, gloss: freeze, concept: freeze}
    - {form: sh'ukal, class: n, field: Everyday speech, gloss: safety, concept: safety}
    - {form: shok'ul, class: n, field: Everyday speech, gloss: danger, concept: danger}
    - {form: sh'ukel, class: n, field: Everyday speech, gloss: protection, concept: protection}
    - {form: ch'ashel, class: n, field: Everyday speech, gloss: sex, concept: sex}
    - {form: nal'bishan, class: v, field: Everyday speech, gloss: conceive, concept: conceive}
    - {form: nal'bishel, class: n, field: Everyday speech, gloss: pregnancy, concept: pregnancy}
    - {form: nal'bishik, class: adj, field: Everyday speech, gloss: pregnant, concept: pregnant}
    - {form: nal'tel, class: n, field: Everyday speech, gloss: birth, concept: birth}
    - {form: nal'tan, class: v, field: Everyday speech, gloss: give birth, concept: give-birth}
    - form: nal'shan
      class: v
      field: Everyday speech
      gloss: to nurse a child; to feed a child at the breast
      concept: nurse
    - {form: kul'ulan, class: v, field: Everyday speech, gloss: grow, concept: grow}
    - form: sh'umlan
      class: v
      field: Everyday speech
      gloss: to age; to grow older
      concept: age-verb
    - {form: ts'uqel, class: n, field: Everyday speech, gloss: death, concept: death}
    - form: p'akik
      class: adj
      field: Everyday speech
      gloss: injured; wounded; broken
      concept: [injured, broken]
    - form: ts'anumik kash
      class: adj
      field: Everyday speech
      gloss: exhausted
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: exhausted
    - form: ts'ik'al k'ayich
      class: adj
      field: Everyday speech
      gloss: feverish
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: feverish
    - {form: p'akil, class: n, field: Everyday speech, gloss: Pain, concept: pain}
    - form: p'akan
      class: v
      field: Everyday speech
      gloss: to hurt; to cause pain or injury to someone
      concept: hurt-verb
    - form: p'akil ts'anal
      class: n
      field: Everyday speech
      gloss: ache
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: ache
    - {form: p'akulun, class: v, field: Everyday speech, gloss: suffer, concept: suffer}
    - {form: ts'umulan, class: v, field: Everyday speech, gloss: Bleed, concept: bleed}
    - {form: nal'intan, class: v, field: Everyday speech, gloss: heal, concept: heal}
    - {form: nal'intun, class: v, field: Everyday speech, gloss: recover, concept: recover}
    - form: shu k'aitalik
      class: adj
      field: Everyday speech
      gloss: Blind
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: blind
    - form: shu k'aintalik
      class: adj
      field: Everyday speech
      gloss: deaf
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: deaf
    - {form: shilukik, class: adj, field: Everyday speech, gloss: lame, concept: lame}
    - {form: ishkanik, class: adj, field: Everyday speech, gloss: conscious, concept: conscious}
    - form: shu ishkanik
      class: adj
      field: Everyday speech
      gloss: unconscious
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unconscious
    - {form: kul'ulik, class: adj, field: Everyday speech, gloss: Young, concept: young}
    - form: sh'umlik
      class: adj
      field: Everyday speech
      gloss: old in age (a living being)
      concept: old
    - form: sh'umlel
      class: n
      field: Everyday speech
      gloss: aging; growing older
      concept: aging
    - form: p'akul
      class: v
      field: Everyday speech
      gloss: to hurt; to experience bodily pain
      concept: hurt-pain
    - {form: nalma, class: n, field: Everyday speech, gloss: mother, concept: mother}
    - {form: kulma, class: n, field: Everyday speech, gloss: father, concept: father}
    - form: nalma ke kulma
      class: n
      field: Everyday speech
      gloss: parent
      note: The mother-and-father relationship category includes either parent; it need not assert two present people.
      concept: parent
    - {form: nalbal, class: n, field: Everyday speech, gloss: child, concept: child}
    - form: nalbal cham
      class: n
      field: Everyday speech
      gloss: son; boy
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: [son, boy]
    - form: nalbal ishal
      class: n
      field: Everyday speech
      gloss: daughter; girl
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: [daughter, girl]
    - form: ts'ombal cham
      class: n
      field: Everyday speech
      gloss: brother
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: brother
    - form: ts'ombal ishal
      class: n
      field: Everyday speech
      gloss: sister
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: sister
    - form: nalma kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: grandmother
      note: Mother of a parent; the coordinated parent category remains inside the possession group.
      concept: grandmother
    - form: kulma kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: grandfather
      note: Father of a parent; the coordinated parent category remains inside the possession group.
      concept: grandfather
    - form: nalbal kil nalbal
      class: n
      field: Everyday speech
      gloss: grandchild
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: grandchild
    - form: ts'ombal cham kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: uncle
      note: Male sibling of a parent; includes either parental side.
      concept: uncle
    - form: ts'ombal ishal kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: aunt
      note: Female sibling of a parent; includes either parental side.
      concept: aunt
    - form: nalbal kil ts'ombal kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: cousin
      note: Child of a sibling of a parent. Each kil opens the relationship contained in the preceding noun phrase.
      concept: cousin
    - form: ashbal cham
      class: n
      field: Everyday speech
      gloss: husband
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: husband
    - form: ashbal ishal
      class: n
      field: Everyday speech
      gloss: wife
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: wife
    - {form: nalmahal, class: n, field: Everyday speech, gloss: ancestor, concept: ancestor}
    - {form: nalbalhal, class: n, field: Everyday speech, gloss: descendant, concept: descendant}
    - {form: nalshubal, class: n, field: Everyday speech, gloss: orphan, concept: orphan}
    - form: ashshubal ishal
      class: n
      field: Everyday speech
      gloss: widow
      note: Female surviving spouse; ashshubal explicitly says that the other spouse has died, not merely departed.
      concept: widow
    - form: nalma ke kulma kil nalma ke kulma
      class: n
      field: Everyday speech
      gloss: grandparent
      note: Parent of a parent, using the inclusive parent category at both levels.
      concept: grandparent
    - form: nalbal cham kil ts'ombal
      class: n
      field: Everyday speech
      gloss: nephew
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: nephew
    - form: nalbal ishal kil ts'ombal
      class: n
      field: Everyday speech
      gloss: niece
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: niece
    - {form: ashbal, class: n, field: Everyday speech, gloss: spouse, concept: spouse}
    - {form: ashtsom, class: n, field: Everyday speech, gloss: marriage, concept: marriage}
    - {form: ashtsoman, class: v, field: Everyday speech, gloss: marry, concept: marry}
    - {form: nalash, class: n, field: Everyday speech, gloss: family, concept: family}
    - {form: nalashbal, class: n, field: Everyday speech, gloss: kin, concept: kin}
    - {form: nalashhal, class: n, field: Everyday speech, gloss: lineage, concept: lineage}
    - form: ashshubal cham
      class: n
      field: Everyday speech
      gloss: widower
      note: Male surviving spouse; ashshubal explicitly says that the other spouse has died.
      concept: widower
    - {form: ts'omashbal, class: n, field: Everyday speech, gloss: friend, concept: friend}
    - {form: shok'bal, class: n, field: Everyday speech, gloss: enemy, concept: enemy}
    - {form: shaq'bal, class: n, field: Everyday speech, gloss: stranger, concept: stranger}
    - {form: sh'ulbal, class: n, field: Everyday speech, gloss: neighbor, concept: neighbor}
    - {form: ts'omekbal, class: n, field: Everyday speech, gloss: companion, concept: companion}
    - {form: sh'ulch'ulbal, class: n, field: Everyday speech, gloss: guest, concept: guest}
    - {form: sh'ulha'kanbal, class: n, field: Everyday speech, gloss: host, concept: host}
    - {form: ts'ulbal, class: n, field: Everyday speech, gloss: leader, concept: leader}
    - {form: ts'ekbal, class: n, field: Everyday speech, gloss: follower, concept: follower}
    - {form: ch'upbal, class: n, field: Everyday speech, gloss: servant, concept: servant}
    - {form: ch'upmah, class: n, field: Everyday speech, gloss: master, concept: master}
    - {form: ishkabal, class: n, field: Everyday speech, gloss: teacher, concept: teacher}
    - {form: ishkibal, class: n, field: Everyday speech, gloss: student, concept: student}
    - {form: sh'ulan, class: n, field: Everyday speech, gloss: a floor, concept: floor}
    - {form: sh'ulak, class: n, field: Everyday speech, gloss: a wall, concept: wall}
    - form: sh'ulum
      class: n
      field: Everyday speech
      gloss: an abode; a house; a home
      concept: abode
    - {form: k'ayalum, class: n, field: Everyday speech, gloss: a hearth, concept: hearth}
    - {form: k'eshul, class: n, field: Everyday speech, gloss: a lock, concept: lock}
    - {form: k'eshik, class: n, field: Everyday speech, gloss: a key, concept: key}
    - form: ts'alish sh'ukel
      class: n
      field: Everyday speech
      gloss: shutters
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: shutters
    - {form: k'aikul, class: n, field: Everyday speech, gloss: a lamp, concept: lamp}
    - {form: p'ilul, class: n, field: Everyday speech, gloss: cloth, concept: cloth}
    - form: p'ilul kesh
      class: n
      field: Everyday speech
      gloss: clothes
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: clothes
    - {form: sh'ulik, class: n, field: Everyday speech, gloss: room, concept: room}
    - form: sh'ulik ts'ik
      class: n
      field: Everyday speech
      gloss: ceiling
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: ceiling
    - {form: shilal, class: n, field: Everyday speech, gloss: seat, concept: seat}
    - form: shilal ch'akal
      class: n
      field: Everyday speech
      gloss: bench
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: bench
    - {form: ne'lum, class: n, field: Everyday speech, gloss: jar, concept: jar}
    - form: ne'lum k'ulnak
      class: n
      field: Everyday speech
      gloss: bottle
      note: Necked jar; a conventional container expression.
      concept: bottle
    - form: p'ilul sh'ulik
      class: n
      field: Everyday speech
      gloss: bag
      note: Cloth enclosure; conventional expression for a bag.
      concept: bag
    - {form: kul'pish, class: n, field: Everyday speech, gloss: hammer, concept: hammer}
    - {form: k'otsum, class: n, field: Everyday speech, gloss: rope, concept: rope}
    - {form: k'otsik, class: n, field: Everyday speech, gloss: cord, concept: cord}
    - {form: p'ilik, class: n, field: Everyday speech, gloss: needle, concept: needle}
    - {form: k'aih'ul, class: n, field: Everyday speech, gloss: smoke, concept: smoke}
    - {form: k'aipuk, class: n, field: Everyday speech, gloss: ash, concept: ash}
    - {form: k'aikulak, class: n, field: Everyday speech, gloss: coal, concept: coal}
    - {form: k'aitsik, class: n, field: Everyday speech, gloss: ember, concept: ember}
    - form: k'ayish kul'al
      class: n
      field: Everyday speech
      gloss: torch
      note: Living firewood; conventional expression for a portable burning torch, distinct from the named Living Flame rite.
      concept: torch
    - form: k'aip'uk
      class: n
      field: Everyday speech
      gloss: candle
      note: A lexical noun for a candle, with a fire-and-fat association; it does not assert a ritual use.
      concept: candle
    - form: p'ilul pe'
      class: n
      field: Everyday speech
      gloss: garment
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: garment
    - form: p'ilul ch'ulak
      class: n
      field: Everyday speech
      gloss: shirt
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: shirt
    - form: p'ilul ch'upum
      class: n
      field: Everyday speech
      gloss: cloak
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: cloak
    - form: p'ilul nalumak tq'an
      class: n
      field: Everyday speech
      gloss: belt
      note: Cloth of the belly-boundary, a band worn around the waist.
      concept: belt
    - form: p'ilul shilakum
      class: n
      field: Everyday speech
      gloss: shoe
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: shoe
    - form: p'ilul shilakum kul'uk
      class: n
      field: Everyday speech
      gloss: boot
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: boot
    - form: shots'em ch'akal
      class: n
      field: Everyday speech
      gloss: gate
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: gate
    - {form: sh'ukak, class: n, field: Everyday speech, gloss: barrier, concept: barrier}
    - {form: shikum, class: n, field: Everyday speech, gloss: wood, concept: wood}
    - {form: kulum, class: n, field: Everyday speech, gloss: stone; rock, concept: [stone, rock]}
    - form: k'ayikul
      class: n
      field: Everyday speech
      gloss: peridot
      note: The fire stone, which comes out of the black stone of the burning mountains; the gem of the land.
      built: [k'ayik, kulum]
      source: {kind: coined}
    - form: ha'maqul
      class: n
      field: Everyday speech
      gloss: opal
      note: The rainbow stone, for the colors it flashes.
      built: [ha'maq, kulum]
      source: {kind: coined}
    - form: shikul
      class: n
      field: Everyday speech
      gloss: garnet
      note: The seed stone, for its dark red rounded crystals.
      built: [shikik, kulum]
      source: {kind: coined}
    - form: ishul
      class: n
      field: Everyday speech
      gloss: diamond
      note: The star stone, hard and clear.
      built: [ish, kulum]
      source: {kind: coined}
    - form: shilikul
      class: n
      field: Everyday speech
      gloss: sapphire
      note: The blue stone.
      built: [shilik, kulum]
      source: {kind: coined}
    - form: ts'umkul
      class: n
      field: Everyday speech
      gloss: ruby
      note: The red stone.
      built: [ts'umul, kulum]
      source: {kind: coined}
    - form: k'otsul
      class: n
      field: Everyday speech
      gloss: agate
      note: The knotted stone, for its bands that ring it like tied cords.
      built: [k'otsik, kulum]
      source: {kind: coined}
    - form: ch'upkul
      class: n
      field: Everyday speech
      gloss: zeolite
      note: The white stone, whose crystals grow in the hollows of dark stone.
      built: [ch'upul, kulum]
      source: {kind: coined}
    - form: ha'nakel
      class: n
      field: Everyday speech
      gloss: jade
      note: The green stone, the money of lords.
      built: [ha'nak, -el]
      source: {kind: coined}
    - form: ha'kinkul
      class: n
      field: Everyday speech
      gloss: obsidian
      note: The mirror stone, for the mirrors polished from it.
      built: [ha'kin, kulum]
      source: {kind: coined}
    - form: p'uqikul
      class: n
      field: Everyday speech
      gloss: basalt
      note: The dark stone, heavy and black.
      built: [p'uqik, kulum]
      source: {kind: coined}
    - form: no'tunkul
      class: n
      field: Everyday speech
      gloss: andesite
      note: The stone of the mountain ranges, gray on their slopes.
      built: [no'tun, kulum]
      source: {kind: coined}
    - form: p'ilashkul
      class: n
      field: Everyday speech
      gloss: rhyolite
      note: The patterned stone, for its pale bands.
      built: [p'ilash, kulum]
      source: {kind: coined}
    - form: k'aipukul
      class: n
      field: Everyday speech
      gloss: pumice
      note: The ash stone, which falls with the ash of the burning mountains.
      built: [k'aipuk, kulum]
      source: {kind: coined}
    - form: ts'alamkul
      class: n
      field: Everyday speech
      gloss: sinter
      note: The spring stone, laid down around a hot spring.
      built: [ts'alam, kulum]
      source: {kind: coined}
    - form: sh'umkul
      class: n
      field: Everyday speech
      gloss: sulfur
      note: The smell stone, for its reek at the vents.
      built: [sh'umel, kulum]
      source: {kind: coined}
    - {form: kulishal, class: n, field: Everyday speech, gloss: metal, concept: metal}
    - form: p'uqulal
      class: n
      field: Everyday speech
      gloss: iron
      note: The dark metal, of blades, tools and nails.
      built: [p'uqan, kulishal]
    - form: kul'iqal
      class: n
      field: Everyday speech
      gloss: steel
      note: The strong metal, iron hardened at the forge.
      built: [kul'iq, kulishal]
    - form: k'anulal
      class: n
      field: Everyday speech
      gloss: gold
      note: The golden metal.
      built: [k'anul, kulishal]
      source: {kind: coined}
    - form: ishchekal
      class: n
      field: Everyday speech
      gloss: silver
      note: The silver metal, named from the word for its color.
      built: [ishchek, kulishal]
      source: {kind: coined}
    - form: ts'enulal
      class: n
      field: Everyday speech
      gloss: copper
      note: The sun metal, for its color.
      built: [ts'en, kulishal]
      source: {kind: coined}
    - form: ch'upulal
      class: n
      field: Everyday speech
      gloss: zinc
      note: The white metal.
      built: [ch'upul, kulishal]
      source: {kind: coined}
    - form: p'ikunal
      class: n
      field: Everyday speech
      gloss: lead
      note: The soft metal.
      built: [p'ikun, kulishal]
      source: {kind: coined}
    - form: kulishbal
      class: n
      field: Everyday speech
      gloss: a smith, a worker of metal
      built: [kulishal, -bal]
    - form: k'ayalkul
      class: n
      field: Everyday speech
      gloss: a forge
      note: The hearth of the hard metal.
      built: [k'ayalum, kulish]
    - form: ch'ulkulik
      class: n
      field: Everyday speech
      gloss: a breastplate
      note: The hard plate of the chest.
      built: [ch'ulak, kulik]
    - {form: p'ikul, class: n, field: Everyday speech, gloss: clay, concept: clay}
    - form: p'ishkal p'ikik
      class: n
      field: Everyday speech
      gloss: leather
      note: Worked skin; p'ikik in this material phrase specifies tanning, not raw skin.
      concept: leather
    - form: sh'ikul p'ikun
      class: n
      field: Everyday speech
      gloss: wool
      note: Soft animal hair; conventional material name for wool.
      concept: wool
    - {form: p'iltsil, class: n, field: Everyday speech, gloss: thread, concept: thread}
    - {form: sh'akan, class: n, field: Everyday speech, gloss: earth, concept: earth}
    - {form: sh'akul, class: n, field: Everyday speech, gloss: soil, concept: soil}
    - form: kulum ts'il
      class: n
      field: Everyday speech
      gloss: sand
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: sand
    - form: sh'akul ne'ok
      class: n
      field: Everyday speech
      gloss: mud
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: mud
    - form: sh'akul ts'il
      class: n
      field: Everyday speech
      gloss: dust
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: dust
    - {form: sh'akal, class: n, field: Everyday speech, gloss: land, concept: land}
    - form: ts'ultel ch'al
      class: n
      field: Everyday speech
      gloss: valley
      note: "Mountain-beneath: a conventional landform expression, not every place below a mountain."
      concept: valley
    - form: sh'akal nalum
      class: n
      field: Everyday speech
      gloss: a plain; flat open land
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: plain-landform
    - {form: shikesh, class: n, field: Everyday speech, gloss: forest, concept: forest}
    - {form: nal'ishak, class: n, field: Everyday speech, gloss: field, concept: field}
    - form: kulum sh'ulik
      class: n
      field: Everyday speech
      gloss: cave
      note: "Stone room: a cave or natural hollow in rock."
      concept: cave
    - {form: ne'kal, class: n, field: Everyday speech, gloss: sea, concept: sea}
    - form: ne'kal ch'akal
      class: n
      field: Everyday speech
      gloss: ocean
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: ocean
    - {form: ne'chan, class: n, field: Everyday speech, gloss: rain, concept: rain}
    - {form: ne'p'ul, class: n, field: Everyday speech, gloss: snow, concept: snow}
    - {form: ne'kul, class: n, field: Everyday speech, gloss: ice, concept: ice}
    - {form: h'ulal, class: n, field: Everyday speech, gloss: sky, concept: sky}
    - {form: ish'uqal, class: n, field: Everyday speech, gloss: moon, concept: moon}
    - {form: h'ulpum, class: n, field: Everyday speech, gloss: cloud, concept: cloud}
    - {form: h'ulun, class: n, field: Everyday speech, gloss: wind, concept: wind}
    - {form: h'ulshok, class: n, field: Everyday speech, gloss: storm, concept: storm}
    - {form: h'ulkai, class: n, field: Everyday speech, gloss: thunder, concept: thunder}
    - {form: shik, class: n, field: Everyday speech, gloss: plant, concept: plant}
    - {form: shikmah, class: n, field: Everyday speech, gloss: tree, concept: tree}
    - {form: shikpil, class: n, field: Everyday speech, gloss: leaf, concept: leaf}
    - {form: shikkul, class: n, field: Everyday speech, gloss: root, concept: root}
    - {form: shikpish, class: n, field: Everyday speech, gloss: branch, concept: branch}
    - {form: shikish, class: n, field: Everyday speech, gloss: flower, concept: flower}
    - {form: shiknal, class: n, field: Everyday speech, gloss: fruit, concept: fruit}
    - {form: shikik, class: n, field: Everyday speech, gloss: seed, concept: seed}
    - {form: shiktsil, class: n, field: Everyday speech, gloss: grass, concept: grass}
    - {form: ch'ekum, class: n, field: Everyday speech, gloss: animal, concept: animal}
    - form: ch'ekum ch'akal
      class: n
      field: Everyday speech
      gloss: beast
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: beast
    - {form: ne'chek, class: n, field: Everyday speech, gloss: fish, concept: fish}
    - {form: ch'ektsil, class: n, field: Everyday speech, gloss: insect, concept: insect}
    - {form: ch'eknal, class: n, field: Everyday speech, gloss: worm, concept: worm}
    - {form: ne'kik, class: adj, field: Everyday speech, gloss: wet, concept: wet}
    - {form: ne'shuk, class: adj, field: Everyday speech, gloss: dry, concept: dry}
    - {form: k'inishik, class: adj, field: Everyday speech, gloss: bright, concept: bright}
    - {form: p'uqik, class: adj, field: Everyday speech, gloss: dark, concept: dark}
    - form: shu h'ulpum
      class: adj
      field: Everyday speech
      gloss: clear weather; without clouds
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: clear-weather
    - {form: h'ulpumik, class: adj, field: Everyday speech, gloss: cloudy, concept: cloudy}
    - {form: nukal, class: n, field: Everyday speech, gloss: north, concept: north}
    - {form: toshal, class: n, field: Everyday speech, gloss: south, concept: south}
    - form: ts'en ch'ulun
      class: n
      field: Everyday speech
      gloss: east; dawn
      note: "The sun comes: a conventional direction phrase naming east, distinct from the moment of dawn. The sun comes: in a time context, dawn; the same phrase names east in a direction context."
      concept: [east, dawn]
    - form: ts'en ishan
      class: n
      field: Everyday speech
      gloss: west; dusk
      note: "The sun sleeps: a conventional direction phrase naming west, distinct from the moment of dusk. The sun sleeps: in a time context, dusk; the same phrase names west in a direction context."
      concept: [west, dusk]
    - form: p'o ts'ob
      class: num
      field: Everyday speech
      gloss: a hundred
      note: Five twenties; base-twenty quantity expression.
      concept: hundred
    - form: q'o pel'ush olek' ts'ob
      class: num
      field: Everyday speech
      gloss: a thousand
      note: Two four-hundreds and ten twenties; 2 × 400 + 10 × 20.
      concept: thousand
    - form: pe' ts'eqik
      class: num
      field: Everyday speech
      gloss: first in ordinal position
      note: One in-position; ts'eqik makes an ordinal from the complete preceding cardinal.
      concept: first
    - form: q'o ts'eqik
      class: num
      field: Everyday speech
      gloss: second
      note: Two in-position; an ordinal rather than a fraction or a moment of time.
      concept: second
    - form: lishe ts'eqik
      class: num
      field: Everyday speech
      gloss: third
      note: Three in-position; an ordinal.
      concept: third
    - form: q'o p'eshal
      class: num
      field: Everyday speech
      gloss: half
      note: One of two equal divisions; the preceding number supplies the denominator.
      concept: half
    - {form: tsal, class: part, field: Everyday speech, gloss: many; much, concept: [many, much]}
    - form: tsil
      class: part
      field: Everyday speech
      gloss: few; little
      concept: [few, little-quantity]
    - form: shu kish
      class: pron
      field: Everyday speech
      gloss: none; nothing
      note: Not any; a conventional bare quantity answer meaning none or nothing.
      concept: none
    - form: olek' pe' ts'eqik
      class: num
      field: Everyday speech
      gloss: productive expression of ordinal positions beyond third
      note: Eleventh, literally ten one in-position. Place ts'eqik after any complete cardinal, so ts'ob q'o ts'eqik is twenty-second.
      concept: ordinal-construction
    - form: mushe p'eshal
      class: num
      field: Everyday speech
      gloss: quarter
      note: One of four equal divisions; the preceding number supplies the denominator.
      concept: quarter
    - form: ts'amel
      class: adj
      field: Everyday speech
      gloss: whole; complete
      concept: [whole, complete]
    - {form: kesh, class: part, field: Everyday speech, gloss: all, concept: all}
    - {form: kish, class: part, field: Everyday speech, gloss: some, concept: some}
    - {form: ts'ash, class: part, field: Everyday speech, gloss: enough, concept: enough}
    - {form: tsash, class: part, field: Everyday speech, gloss: more, concept: more}
    - {form: tsish, class: part, field: Everyday speech, gloss: less, concept: less}
    - form: tsash kesh
      class: part
      field: Everyday speech
      gloss: most
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: most
    - form: tsish kesh
      class: part
      field: Everyday speech
      gloss: least
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: least
    - {form: p'ekik, class: adj, field: Everyday speech, gloss: equal, concept: equal}
    - form: pe' pe'
      class: part
      field: Everyday speech
      gloss: each
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: each
    - form: kesh pe' pe'
      class: part
      field: Everyday speech
      gloss: every
      note: "All, one by one: distributes a statement over each member of the set."
      concept: every
    - form: q'o kesh
      class: part
      field: Everyday speech
      gloss: both
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: both
    - form: q'o kish
      class: part
      field: Everyday speech
      gloss: either
      note: Either one of two, with the choice open.
      concept: either
    - form: q'o shu kish
      class: part
      field: Everyday speech
      gloss: neither
      note: Neither member of the two; the quantity scope stays inside the two-member group.
      concept: neither
    - {form: sh'ish, class: adv, field: Everyday speech, gloss: about, concept: about}
    - {form: ts'ashik, class: adv, field: Everyday speech, gloss: almost, concept: almost}
    - {form: ts'obel, class: n, field: Everyday speech, gloss: number, concept: number}
    - {form: tsalel, class: n, field: Everyday speech, gloss: amount, concept: amount}
    - {form: ts'ashan, class: v, field: Everyday speech, gloss: measure, concept: measure-verb}
    - {form: ts'oban, class: v, field: Everyday speech, gloss: count, concept: count-verb}
    - {form: k'anash, class: adj, field: Everyday speech, gloss: yellow, concept: yellow}
    - form: p'uqan ch'upul
      class: adj
      field: Everyday speech
      gloss: gray
      note: "Black-white: the conventional mixed-color expression for gray."
      concept: grey
    - {form: sh'akulik, class: adj, field: Everyday speech, gloss: brown, concept: brown}
    - form: k'inishik p'il
      class: adj
      field: Everyday speech
      gloss: light in color
      note: Bright in color; p'il explicitly restricts the quality to color rather than weight.
      concept: light-colour
    - form: ch'upikash
      class: adj
      field: Everyday speech
      gloss: pale
      note: Pale or washed-out in color; distinct from light in weight.
      concept: pale
    - form: k'ayishik nalich
      class: adj
      field: Everyday speech
      gloss: clear in appearance
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: clear-appearance
    - form: shu ch'ikalik
      class: adj
      field: Everyday speech
      gloss: opaque
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: opaque
    - {form: k'inishul, class: adj, field: Everyday speech, gloss: shiny, concept: shiny}
    - form: shu k'inishul
      class: adj
      field: Everyday speech
      gloss: dull
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: dull-appearance
    - form: shu p'ilash
      class: adj
      field: Everyday speech
      gloss: plain; without a pattern
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: plain-pattern
    - form: p'ilash pukun
      class: adj
      field: Everyday speech
      gloss: spotted
      note: "Round pattern: a surface bearing spots."
      concept: spotted
    - form: p'ilash ish'lan
      class: adj
      field: Everyday speech
      gloss: striped
      note: "Road pattern: a surface bearing stripes."
      concept: striped
    - {form: ch'ulun, class: v, field: Everyday speech, gloss: to come, concept: come}
    - {form: ch'iman, class: v, field: Everyday speech, gloss: to give, concept: give}
    - {form: p'itun, class: v, field: Everyday speech, gloss: to take, concept: take}
    - {form: p'ikan, class: v, field: Everyday speech, gloss: to make, concept: make}
    - {form: ch'ikan, class: v, field: Everyday speech, gloss: to do, concept: do}
    - {form: ch'uman, class: v, field: Everyday speech, gloss: to say, concept: say}
    - {form: ishkal, class: v, field: Everyday speech, gloss: to know, concept: know}
    - {form: kul'alan, class: v, field: Everyday speech, gloss: to live, concept: live}
    - {form: ts'uqanun, class: v, field: Everyday speech, gloss: to die, concept: die}
    - {form: shilkun, class: v, field: Everyday speech, gloss: to run, concept: run}
    - {form: shilalan, class: v, field: Everyday speech, gloss: to sit, concept: sit}
    - {form: kul'ukan, class: v, field: Everyday speech, gloss: to stand, concept: stand}
    - {form: naluman, class: v, field: Everyday speech, gloss: to lie down, concept: lie-down}
    - {form: p'ishkun, class: v, field: Everyday speech, gloss: to hold, concept: hold}
    - form: ch'upalum ch'ulun
      class: v
      field: Everyday speech
      gloss: to bring
      note: Carry and come, with one shared object before the group; conventional serial action bring.
      concept: bring
    - form: p'ishkun ts'akan
      class: v
      field: Everyday speech
      gloss: to put
      note: Hold and move into place, with the object before the group; conventional serial action put.
      concept: put
    - {form: k'aitun, class: v, field: Everyday speech, gloss: to find, concept: find}
    - {form: k'aitukan, class: v, field: Everyday speech, gloss: to lose, concept: lose}
    - {form: shots'an, class: v, field: Everyday speech, gloss: to open, concept: open}
    - {form: shots'un, class: v, field: Everyday speech, gloss: to close, concept: close}
    - {form: ch'ulan, class: v, field: Everyday speech, gloss: to begin, concept: begin}
    - {form: ts'aman, class: v, field: Everyday speech, gloss: to end, concept: end}
    - {form: ts'oman, class: v, field: Everyday speech, gloss: to belong, concept: belong}
    - {form: kul'tan, class: v, field: Everyday speech, gloss: to become, concept: become}
    - {form: ts'anan, class: v, field: Everyday speech, gloss: to remain, concept: remain}
    - {form: shaq'an, class: v, field: Everyday speech, gloss: to leave, concept: leave}
    - {form: ch'ulanun, class: v, field: Everyday speech, gloss: to arrive, concept: arrive}
    - form: ch'al shilan
      class: v
      field: Everyday speech
      gloss: to crawl
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: crawl
    - {form: shilpan, class: v, field: Everyday speech, gloss: to jump, concept: jump}
    - {form: pu'kan, class: v, field: Everyday speech, gloss: to fall, concept: fall}
    - {form: ts'ikanun, class: v, field: Everyday speech, gloss: to rise, concept: rise}
    - {form: ch'ikun, class: v, field: Everyday speech, gloss: to enter, concept: enter}
    - {form: ts'ikun, class: v, field: Everyday speech, gloss: to exit, concept: exit}
    - form: sh'ek ch'ulun
      class: v
      field: Everyday speech
      gloss: to return
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: return
    - {form: ts'ekan, class: v, field: Everyday speech, gloss: to follow, concept: follow}
    - {form: ts'ulan, class: v, field: Everyday speech, gloss: to lead, concept: lead}
    - {form: ts'akan, class: v, field: Everyday speech, gloss: to move, concept: move}
    - {form: p'ishpan, class: v, field: Everyday speech, gloss: to push, concept: push}
    - {form: p'ishpun, class: v, field: Everyday speech, gloss: to pull, concept: pull}
    - {form: p'ishtan, class: v, field: Everyday speech, gloss: to lift, concept: lift}
    - {form: p'ishpu'kan, class: v, field: Everyday speech, gloss: to drop, concept: drop}
    - {form: p'ishlan, class: v, field: Everyday speech, gloss: to throw, concept: throw}
    - {form: p'ishlatun, class: v, field: Everyday speech, gloss: to catch, concept: catch}
    - form: ch'ulik p'ikan
      class: v
      field: Everyday speech
      gloss: to create
      note: "Make newly: the manner modifier precedes the verb. Conventionally create rather than merely alter an existing object."
      concept: create
    - {form: p'akun, class: v, field: Everyday speech, gloss: to break, concept: break}
    - form: kash p'akun
      class: v
      field: Everyday speech
      gloss: to destroy
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: destroy
    - {form: p'akutan, class: v, field: Everyday speech, gloss: to repair, concept: repair}
    - {form: sh'utan, class: v, field: Everyday speech, gloss: to change, concept: change-verb}
    - {form: ch'umatan, class: v, field: Everyday speech, gloss: to tell, concept: tell}
    - {form: ch'iyan, class: v, field: Everyday speech, gloss: to ask, concept: ask}
    - {form: ch'eyun, class: v, field: Everyday speech, gloss: to answer, concept: answer}
    - form: ch'uman ch'ulun
      class: v
      field: Everyday speech
      gloss: to call
      note: Say come; conventional verbal expression for calling or summoning someone.
      concept: call
    - form: ch'umak ch'umun
      class: v
      field: Everyday speech
      gloss: to shout
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: shout
    - form: sh'anik ch'umun
      class: v
      field: Everyday speech
      gloss: to whisper
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: whisper
    - {form: ishkatan, class: v, field: Everyday speech, gloss: to explain, concept: explain}
    - {form: k'elman, class: v, field: Everyday speech, gloss: to name, concept: name-verb}
    - {form: ish'ulan, class: v, field: Everyday speech, gloss: to believe, concept: believe}
    - {form: ish'ekan, class: v, field: Everyday speech, gloss: to understand, concept: understand}
    - {form: ishkalan, class: v, field: Everyday speech, gloss: to remember, concept: remember}
    - {form: ishkalun, class: v, field: Everyday speech, gloss: to forget, concept: forget}
    - {form: ishkiban, class: v, field: Everyday speech, gloss: to learn, concept: learn}
    - {form: ishkaban, class: v, field: Everyday speech, gloss: to teach, concept: teach}
    - {form: ish'ekanun, class: v, field: Everyday speech, gloss: to decide, concept: decide}
    - {form: nal'ishkan, class: v, field: Everyday speech, gloss: to imagine, concept: imagine}
    - {form: ts'ashun, class: v, field: Everyday speech, gloss: to need, concept: need-verb}
    - form: ch'ush ts'ukal
      class: v
      field: Everyday speech
      gloss: to wish
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: wish-verb
    - {form: nal'uman, class: v, field: Everyday speech, gloss: to hope, concept: hope-verb}
    - {form: ish'antan, class: v, field: Everyday speech, gloss: to intend, concept: intend}
    - {form: p'ektan, class: v, field: Everyday speech, gloss: to choose, concept: choose}
    - form: tsash p'ektan
      class: v
      field: Everyday speech
      gloss: to prefer
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: prefer
    - form: p'ekun ch'ikan
      class: v
      field: Everyday speech
      gloss: to try
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: try
    - {form: k'ailan, class: v, field: Everyday speech, gloss: to search, concept: search}
    - {form: ts'omekan, class: v, field: Everyday speech, gloss: to meet, concept: meet}
    - {form: kul'iman, class: v, field: Everyday speech, gloss: to help, concept: help}
    - {form: p'ekan, class: v, field: Everyday speech, gloss: to share, concept: share}
    - {form: ch'eshan, class: v, field: Everyday speech, gloss: to trade, concept: trade}
    - form: ch'eshan p'itun
      class: v
      field: Everyday speech
      gloss: to buy
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: buy
    - form: ch'eshan ch'iman
      class: v
      field: Everyday speech
      gloss: to sell
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: sell
    - form: ts'omch'uman
      class: v
      field: Everyday speech
      gloss: to promise
      concept: promise-verb
    - {form: ch'imanun, class: v, field: Everyday speech, gloss: to thank, concept: thank-verb}
    - {form: sh'alan, class: v, field: Everyday speech, gloss: to forgive, concept: forgive-verb}
    - {form: sh'ukan, class: v, field: Everyday speech, gloss: to refuse, concept: refuse-verb}
    - {form: ts'omishkan, class: v, field: Everyday speech, gloss: to agree, concept: agree-verb}
    - {form: shok'an, class: v, field: Everyday speech, gloss: to fight, concept: fight}
    - {form: p'ishkanun, class: v, field: Everyday speech, gloss: to hit, concept: hit}
    - {form: ts'uqatan, class: v, field: Everyday speech, gloss: to kill, concept: kill}
    - {form: sh'ukanun, class: v, field: Everyday speech, gloss: to defend, concept: defend}
    - {form: shok'ulan, class: v, field: Everyday speech, gloss: to attack, concept: attack}
    - form: shaq'al shilkun
      class: v
      field: Everyday speech
      gloss: to flee
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: flee
    - {form: shok'uman, class: v, field: Everyday speech, gloss: to threaten, concept: threaten}
    - form: ts'akanun
      class: v
      field: Everyday speech
      gloss: to stop; Stop!
      concept: [stop, expression-stop]
      note: A verb; the same bare form addresses the listener as the request stop.
    - {form: ts'analun, class: v, field: Everyday speech, gloss: to continue, concept: continue}
    - form: ts'anun
      class: v
      field: Everyday speech
      gloss: to wait; Wait
      concept: [wait, expression-wait]
      note: A verb; the same bare form addresses the listener as the request wait.
    - {form: ch'ekun, class: v, field: Everyday speech, gloss: to happen, concept: happen}
    - form: ts'ukshilan
      class: v
      field: Everyday speech
      gloss: to kneel
      note: An ordinary invariant action verb, kneel; its lexical association is with bending the legs.
      concept: kneel
    - {form: ts'ukan, class: v, field: Everyday speech, gloss: to bend, concept: bend}
    - form: sh'ul kul'ukan
      class: v
      field: Everyday speech
      gloss: to lean
      note: Stand supported; conventionally lean. The manner word precedes the verb.
      concept: lean
    - {form: sh'ukalan, class: v, field: Everyday speech, gloss: to cover, concept: cover-verb}
    - {form: sh'ukalun, class: v, field: Everyday speech, gloss: to uncover, concept: uncover}
    - {form: k'aishukan, class: v, field: Everyday speech, gloss: to hide, concept: hide}
    - {form: k'aishutan, class: v, field: Everyday speech, gloss: to reveal, concept: reveal}
    - {form: k'eshan, class: v, field: Everyday speech, gloss: to lock, concept: lock-verb}
    - {form: k'eshun, class: v, field: Everyday speech, gloss: to unlock, concept: unlock}
    - {form: ch'i, class: adv, field: Everyday speech, gloss: Here, concept: here}
    - {form: ts'i, class: adv, field: Everyday speech, gloss: there, concept: there}
    - form: ch'i kish
      class: adv
      field: Everyday speech
      gloss: somewhere
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: somewhere
    - form: shu ch'i kish
      class: adv
      field: Everyday speech
      gloss: nowhere
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: nowhere
    - form: ch'i kesh
      class: adv
      field: Everyday speech
      gloss: everywhere
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: everywhere
    - {form: p'ishalash, class: part, field: Everyday speech, gloss: beside, concept: beside}
    - form: ch'ikal q'o
      class: part
      field: Everyday speech
      gloss: between
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: between
    - form: ch'ikal kesh
      class: part
      field: Everyday speech
      gloss: among
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: among
    - {form: ch'ikal, class: part, field: Everyday speech, gloss: Inside, concept: [inside, in]}
    - {form: ts'ikal, class: part, field: Everyday speech, gloss: outside, concept: outside}
    - form: tq'an ts'ikal
      class: part
      field: Everyday speech
      gloss: beyond
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: beyond
    - form: k'ayumal
      class: part
      field: Everyday speech
      gloss: before; in front of (spatial)
      concept: before-spatial
    - {form: ch'upumal, class: part, field: Everyday speech, gloss: behind, concept: behind}
    - form: p'ishil
      class: n
      field: Everyday speech
      gloss: left (direction)
      concept: left-direction
    - form: p'ishulash
      class: n
      field: Everyday speech
      gloss: right (direction)
      concept: right-direction
    - {form: ts'umal, class: n, field: Everyday speech, gloss: center, concept: center}
    - {form: ts'ikash, class: adv, field: Everyday speech, gloss: Up, concept: up}
    - {form: ch'alash, class: adv, field: Everyday speech, gloss: down, concept: down}
    - {form: k'ayumalash, class: adv, field: Everyday speech, gloss: forward, concept: forward}
    - {form: ch'upumalash, class: adv, field: Everyday speech, gloss: backward, concept: backward}
    - {form: ch'ul, class: part, field: Everyday speech, gloss: Toward, concept: [toward, to]}
    - {form: ch'ikalash, class: part, field: Everyday speech, gloss: through, concept: through}
    - {form: tq'anal, class: part, field: Everyday speech, gloss: across, concept: across}
    - {form: pukunal, class: part, field: Everyday speech, gloss: around, concept: around}
    - {form: p'ishkalash, class: part, field: Everyday speech, gloss: on, concept: on}
    - {form: ka, class: part, field: Everyday speech, gloss: at, concept: at}
    - {form: na, class: part, field: Everyday speech, gloss: from, concept: from}
    - form: sh'akalash
      class: n
      field: Everyday speech
      gloss: a place; a location
      concept: place-noun
    - {form: sh'ekal, class: n, field: Everyday speech, gloss: position, concept: position}
    - {form: ish'lanal, class: n, field: Everyday speech, gloss: direction, concept: direction}
    - {form: sh'aqel, class: n, field: Everyday speech, gloss: distance, concept: distance}
    - {form: ts'enal, class: n, field: Everyday speech, gloss: time, concept: time}
    - {form: ts'enik, class: n, field: Everyday speech, gloss: moment, concept: moment}
    - {form: ts'ena, class: n, field: Everyday speech, gloss: day, concept: day}
    - {form: p'uqal, class: n, field: Everyday speech, gloss: night, concept: night}
    - form: ts'ena ch'ulik
      class: n
      field: Everyday speech
      gloss: morning
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: morning
    - form: ts'ena ts'umal
      class: n
      field: Everyday speech
      gloss: noon
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: noon
    - form: ts'ena sh'amik
      class: n
      field: Everyday speech
      gloss: evening
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: evening
    - form: p'uqal ts'umal
      class: n
      field: Everyday speech
      gloss: midnight
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: midnight
    - {form: ch'ish, class: adv, field: Everyday speech, gloss: now, concept: now}
    - {form: ts'ish, class: adv, field: Everyday speech, gloss: then, concept: then}
    - form: ts'ena ch'ish
      class: adv
      field: Everyday speech
      gloss: today
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: today
    - form: ts'ena na'ish
      class: adv
      field: Everyday speech
      gloss: yesterday
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: yesterday
    - form: ts'ena ch'ush
      class: adv
      field: Everyday speech
      gloss: tomorrow
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: tomorrow
    - {form: na'ishal, class: n, field: Everyday speech, gloss: past, concept: past}
    - {form: ch'ushal, class: n, field: Everyday speech, gloss: future, concept: future}
    - form: na'ish
      class: part
      field: Everyday speech
      gloss: before (temporal)
      concept: before-time
    - {form: ch'ush, class: part, field: Everyday speech, gloss: after, concept: after}
    - form: ts'enal ch'ikal
      class: part
      field: Everyday speech
      gloss: during
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: during
    - form: ts'enal ke
      class: conj
      field: Everyday speech
      gloss: while
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: while
    - form: ts'enal tq'an
      class: part
      field: Everyday speech
      gloss: until
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: until
    - form: ts'enal na
      class: part
      field: Everyday speech
      gloss: since a time
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: since-time
    - form: ts'enal kesh
      class: adv
      field: Everyday speech
      gloss: always
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: always
    - form: ts'enal tsal
      class: adv
      field: Everyday speech
      gloss: often
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: often
    - form: ts'enal kish
      class: adv
      field: Everyday speech
      gloss: sometimes
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: sometimes
    - form: ts'enal tsil
      class: adv
      field: Everyday speech
      gloss: rarely
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: rarely
    - form: shu ts'enal kish
      class: adv
      field: Everyday speech
      gloss: never
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: never
    - form: ts'enalik ch'akal
      class: adj
      field: Everyday speech
      gloss: lasting a long time
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: long-duration
    - form: ts'enalik ts'ulun
      class: adj
      field: Everyday speech
      gloss: lasting a short time; brief in duration
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: [short-duration, brief-duration]
    - form: pe' ts'enek
      class: adv
      field: Everyday speech
      gloss: once
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: once
    - form: q'o ts'enek
      class: adv
      field: Everyday speech
      gloss: twice
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: twice
    - form: tsal ts'enek
      class: adv
      field: Everyday speech
      gloss: repeatedly
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: repeatedly
    - form: ch'ush sh'ul
      class: adv
      field: Everyday speech
      gloss: soon
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: soon
    - form: ch'ush sh'aqal
      class: adv
      field: Everyday speech
      gloss: later
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: later
    - form: na'ish ts'ekal
      class: adv
      field: Everyday speech
      gloss: early
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: early
    - form: ch'ush ts'ekal
      class: adv
      field: Everyday speech
      gloss: late
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: late
    - {form: ts'ekash, class: adv, field: Everyday speech, gloss: next, concept: next}
    - {form: ts'amikash, class: adv, field: Everyday speech, gloss: last, concept: last}
    - {form: ts'ameshash, class: adv, field: Everyday speech, gloss: finally, concept: finally}
    - {form: ts'enp'ek, class: n, field: Everyday speech, gloss: season, concept: season}
    - {form: ish'uqalal, class: n, field: Everyday speech, gloss: month, concept: month}
    - {form: ni, class: pron, field: Everyday speech, gloss: I; me (the speaker), concept: i}
    - form: kil ni
      class: part
      field: Everyday speech
      gloss: my; mine (possession by the speaker)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: my
    - form: ti
      class: pron
      field: Everyday speech
      gloss: you (person addressed; number as the language permits)
      concept: you-reference
    - form: kil ti
      class: part
      field: Everyday speech
      gloss: your; yours (possession by the addressee)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: your
    - form: shi cham
      class: pron
      field: Everyday speech
      gloss: He
      note: The third person specified as male; plain shi can refer to either sex.
      concept: he
    - form: shi ishal
      class: pron
      field: Everyday speech
      gloss: she
      note: The third person specified as female; plain shi can refer to either sex.
      concept: she
    - {form: sha, class: pron, field: Everyday speech, gloss: it, concept: it}
    - form: shi kesh
      class: pron
      field: Everyday speech
      gloss: they
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: they
    - form: ni kesh
      class: pron
      field: Everyday speech
      gloss: we; us (the speaker and others)
      note: The speaker's group; a conventional plural reference, not a claim that every person is included.
      concept: we
    - form: kil ni kesh
      class: part
      field: Everyday speech
      gloss: our; ours (possession by the speaker and others)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: our
    - {form: chi', class: dem, field: Everyday speech, gloss: This, concept: this}
    - {form: tsi', class: dem, field: Everyday speech, gloss: that, concept: that}
    - form: chi' kesh
      class: dem
      field: Everyday speech
      gloss: these
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: these
    - form: tsi' kesh
      class: dem
      field: Everyday speech
      gloss: those
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: those
    - form: ch'ekbal kish
      class: pron
      field: Everyday speech
      gloss: Someone
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: someone
    - form: ch'ekbal p'ekun
      class: pron
      field: Everyday speech
      gloss: anyone
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: anyone
    - form: ch'ekbal kesh
      class: n
      field: Everyday speech
      gloss: everyone; people
      note: An ordinary expression using the word order and phrase constructions in Everyday speech. The people in the relevant group; kesh does not make a claim about all humanity. A complete noun phrase, all the people in the relevant group; it expresses everyone in that group without asserting all humanity.
      concept: [everyone, people]
    - form: shu ch'ekbal kish
      class: pron
      field: Everyday speech
      gloss: no one
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: no-one
    - form: ch'ek kish
      class: pron
      field: Everyday speech
      gloss: Something
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: something
    - form: ch'ek p'ekun
      class: pron
      field: Everyday speech
      gloss: anything
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: anything
    - form: ch'ek kesh
      class: pron
      field: Everyday speech
      gloss: everything
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: everything
    - form: nish
      class: pron
      field: Everyday speech
      gloss: self; oneself (reflexive reference)
      concept: self
    - form: shaq'ulik
      class: adj
      field: Everyday speech
      gloss: other; different
      concept: [other, different]
    - form: shaq'ulik pe'
      class: pron
      field: Everyday speech
      gloss: another
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: another
    - {form: ts'omik, class: adj, field: Everyday speech, gloss: Same, concept: same}
    - form: ch'ib
      class: pron
      field: Everyday speech
      gloss: Who (question)
      concept: question-who
    - form: ch'ik
      class: pron
      field: Everyday speech
      gloss: What (question); What
      concept: [question-what, expression-what]
      note: An interrogative pronoun, what; it can stand alone as a request for identification or repetition.
    - form: ch'iyik
      class: pron
      field: Everyday speech
      gloss: Which (question)
      concept: question-which
    - form: ch'ika
      class: adv
      field: Everyday speech
      gloss: Where (question)
      concept: question-where
    - form: ch'itsen
      class: adv
      field: Everyday speech
      gloss: When (question)
      concept: question-when
    - form: ch'ishan
      class: adv
      field: Everyday speech
      gloss: How (question)
      concept: question-how
    - form: ch'itsal
      class: part
      field: Everyday speech
      gloss: How many (question); How much (question)
      concept: [question-how-many, question-how-much]
    - form: kil ch'ib
      class: part
      field: Everyday speech
      gloss: Whose (question)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: question-whose
    - form: ch'ul ch'ib
      class: part
      field: Everyday speech
      gloss: To whom (question)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: question-to-whom
    - form: na ch'ika
      class: adv
      field: Everyday speech
      gloss: From where (question)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: question-from-where
    - form: ch'ul ch'ikul
      class: adv
      field: Everyday speech
      gloss: For what purpose (question)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: question-for-what-purpose
    - form: chi
      class: part
      field: Everyday speech
      gloss: forming yes/no questions (question)
      concept: question-polar
    - form: chi sh'ek
      class: call
      field: Everyday speech
      gloss: requesting clarification (question); Pardon
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: [question-clarification, expression-pardon]
    - {form: ts'e, class: call, field: Everyday speech, gloss: Yes, concept: yes}
    - {form: shuk, class: call, field: Everyday speech, gloss: no, concept: no}
    - {form: shu, class: part, field: Everyday speech, gloss: Not, concept: not}
    - {form: ts'ekal, class: adj, field: Everyday speech, gloss: "True", concept: "true"}
    - form: shu ts'ekal
      class: adj
      field: Everyday speech
      gloss: "false"
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: "false"
    - {form: ts'ekel, class: n, field: Everyday speech, gloss: Truth, concept: truth}
    - form: ch'umel p'uqik
      class: n
      field: Everyday speech
      gloss: a lie; an intentionally deceptive statement
      note: "Dark speech: conventional intentional deception. False speech can be a mistake and has a different expression."
      concept: lie-noun
    - form: ts'e ts'ekal
      class: adv
      field: Everyday speech
      gloss: Indeed
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: indeed
    - form: ish'umik tsash
      class: adv
      field: Everyday speech
      gloss: Probably
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: probably
    - form: ish'umik tsish
      class: adv
      field: Everyday speech
      gloss: unlikely
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unlikely
    - form: ish'tsalik
      class: adj
      field: Everyday speech
      gloss: Sure
      note: Subjectively sure; certainty is distinct from truth and confidence in ability.
      concept: certain
    - form: shu ish'tsalik
      class: adj
      field: Everyday speech
      gloss: uncertain
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: uncertain
    - form: na k'ayel
      class: adv
      field: Everyday speech
      gloss: Apparently
      note: "From a sight: reports appearance or perceptible evidence, without asserting established truth."
      concept: apparently
    - form: na ch'umel
      class: adv
      field: Everyday speech
      gloss: supposedly
      note: "From speech: marks a reported claim, without asserting its truth."
      concept: supposedly
    - form: na ts'ekel
      class: adv
      field: Everyday speech
      gloss: Actually
      note: "From truth: introduces a correction or assertion about what actually holds."
      concept: in-fact
    - {form: ish'uman, class: v, field: Everyday speech, gloss: doubt, concept: doubt-verb}
    - {form: ish'ukal, class: v, field: Everyday speech, gloss: suspect, concept: suspect}
    - {form: ish'p'ekan, class: v, field: Everyday speech, gloss: guess, concept: guess-verb}
    - {form: ish'ulun, class: v, field: Everyday speech, gloss: assume, concept: assume-verb}
    - form: shu ts'ekik
      class: adj
      field: Everyday speech
      gloss: incorrect
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: incorrect
    - form: shu ts'omishkan
      class: v
      field: Everyday speech
      gloss: disagree
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: disagree
    - form: ch'umel shu ts'ekal
      class: n
      field: Everyday speech
      gloss: a falsehood; a false claim, whether intentional or mistaken
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: falsehood
    - {form: ke, class: conj, field: Everyday speech, gloss: And, concept: and}
    - {form: p'ekash, class: conj, field: Everyday speech, gloss: or, concept: or}
    - form: shak
      class: conj
      field: Everyday speech
      gloss: but; however
      concept: [but, however]
    - form: ke shu
      class: conj
      field: Everyday speech
      gloss: nor
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: nor
    - {form: k'ulik, class: conj, field: Everyday speech, gloss: Because, concept: because}
    - {form: k'ulash, class: conj, field: Everyday speech, gloss: therefore, concept: therefore}
    - {form: ch'esh, class: conj, field: Everyday speech, gloss: If, concept: if}
    - form: ts'esh
      class: conj
      field: Everyday speech
      gloss: then, in a condition and its consequence
      concept: then-conditional
    - form: ch'esh shu
      class: conj
      field: Everyday speech
      gloss: unless
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unless
    - form: ch'esh shak
      class: conj
      field: Everyday speech
      gloss: Although
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: although
    - form: shak ts'anesh
      class: conj
      field: Everyday speech
      gloss: nevertheless
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: nevertheless
    - form: shak ka
      class: part
      field: Everyday speech
      gloss: despite
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: despite
    - form: shaq'ash pe'
      class: adv
      field: Everyday speech
      gloss: instead
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: instead
    - form: ch'ul k'ulik
      class: conj
      field: Everyday speech
      gloss: for; in order to; so that (purpose)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: for-purpose
    - {form: p'ekal, class: part, field: Everyday speech, gloss: Like; as, concept: [like, as]}
    - form: shu p'ekal
      class: part
      field: Everyday speech
      gloss: unlike
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unlike
    - form: na ts'ashal
      class: part
      field: Everyday speech
      gloss: than
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: than
    - form: p'ekash pe'
      class: part
      field: Everyday speech
      gloss: Either
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: either-alternative
    - form: shu p'ekash
      class: part
      field: Everyday speech
      gloss: neither
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: neither-alternative
    - form: ke q'o
      class: part
      field: Everyday speech
      gloss: both
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: both-conjunction
    - form: chi p'ekash
      class: conj
      field: Everyday speech
      gloss: whether
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: whether
    - form: tsi' k'alish
      class: conj
      field: Everyday speech
      gloss: That is
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: that-is
    - form: shaq'al pe'
      class: part
      field: Everyday speech
      gloss: Except
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: except
    - form: tsash pe'ash
      class: adv
      field: Everyday speech
      gloss: especially
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: especially
    - form: ts'ulun kash
      class: adj
      field: Everyday speech
      gloss: tiny
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: tiny
    - form: ch'akal kash
      class: adj
      field: Everyday speech
      gloss: huge
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: huge
    - form: ish'lanik
      class: adj
      field: Everyday speech
      gloss: long in spatial length
      concept: long
    - {form: ts'ikik, class: adj, field: Everyday speech, gloss: high, concept: high}
    - {form: ch'alik, class: adj, field: Everyday speech, gloss: low, concept: low}
    - {form: p'ishik, class: adj, field: Everyday speech, gloss: wide, concept: wide}
    - form: shu p'ishik
      class: adj
      field: Everyday speech
      gloss: narrow
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: narrow
    - {form: kul'ukal, class: adj, field: Everyday speech, gloss: heavy, concept: heavy}
    - form: kul'ukal tsil
      class: adj
      field: Everyday speech
      gloss: light in weight
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: light-weight
    - {form: shilkunik, class: adj, field: Everyday speech, gloss: fast, concept: fast}
    - {form: shilanik, class: adj, field: Everyday speech, gloss: slow, concept: slow}
    - {form: ch'ikap'ikun, class: adj, field: Everyday speech, gloss: easy, concept: easy}
    - form: ch'ikakulish
      class: adj
      field: Everyday speech
      gloss: difficult
      concept: difficult
    - {form: nal'esh, class: adj, field: Everyday speech, gloss: good, concept: good}
    - {form: nal'ukish, class: adj, field: Everyday speech, gloss: bad, concept: bad}
    - form: nal'esh tsash
      class: adj
      field: Everyday speech
      gloss: better
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: better
    - form: nal'ukish tsash
      class: adj
      field: Everyday speech
      gloss: worse
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: worse
    - form: nal'esh tsash kesh
      class: adj
      field: Everyday speech
      gloss: best
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: best
    - form: nal'ukish tsash kesh
      class: adj
      field: Everyday speech
      gloss: worst
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: worst
    - form: nelush tsil
      class: adj
      field: Everyday speech
      gloss: trivial
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: trivial
    - {form: ch'eshik, class: adj, field: Everyday speech, gloss: valuable, concept: valuable}
    - form: shu ch'eshik
      class: adj
      field: Everyday speech
      gloss: worthless
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: worthless
    - form: shu ch'upik
      class: adj
      field: Everyday speech
      gloss: useless
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: useless
    - form: shu ts'amel
      class: adj
      field: Everyday speech
      gloss: incomplete
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: incomplete
    - {form: nalichum, class: adj, field: Everyday speech, gloss: honest, concept: honest}
    - {form: p'uqum, class: adj, field: Everyday speech, gloss: dishonest, concept: dishonest}
    - {form: kash, class: adv, field: Everyday speech, gloss: very, concept: very}
    - form: kash kash
      class: adv
      field: Everyday speech
      gloss: extremely
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: extremely
    - {form: kishash, class: adv, field: Everyday speech, gloss: somewhat, concept: somewhat}
    - {form: tsilash, class: adv, field: Everyday speech, gloss: slightly, concept: slightly}
    - form: ts'ashik tsilash
      class: adv
      field: Everyday speech
      gloss: barely
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: barely
    - form: tsal tq'an ts'ikal
      class: adv
      field: Everyday speech
      gloss: too much
      note: "Much beyond the boundary: excessive for the relevant limit or purpose."
      concept: too-much
    - form: tsil shu ts'ash
      class: adv
      field: Everyday speech
      gloss: too little
      note: "Little and not enough: insufficient for the relevant purpose."
      concept: too-little
    - {form: p'ekalik, class: adj, field: Everyday speech, gloss: similar, concept: similar}
    - {form: shaq'alik, class: adj, field: Everyday speech, gloss: opposite, concept: opposite}
    - form: shu kul'ik
      class: part
      field: Everyday speech
      gloss: cannot; unable to do something (lack of ability)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: cannot
    - form: shu ch'ekik
      class: adj
      field: Everyday speech
      gloss: impossible
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: impossible
    - form: ish'umik ch'ekik
      class: part
      field: Everyday speech
      gloss: might; an event is possible
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: might-possibility
    - form: nal'esh ch'ikan
      class: part
      field: Everyday speech
      gloss: Should
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: ought
    - {form: mah'ikik, class: adj, field: Everyday speech, gloss: Required, concept: required}
    - {form: p'ekunik, class: adj, field: Everyday speech, gloss: optional, concept: optional}
    - {form: ts'omikash, class: adj, field: Everyday speech, gloss: Allowed, concept: allowed}
    - {form: shu'ikik, class: adj, field: Everyday speech, gloss: forbidden, concept: forbidden}
    - {form: ts'omtan, class: v, field: Everyday speech, gloss: Permit, concept: permit}
    - {form: shu'iktan, class: v, field: Everyday speech, gloss: prohibit, concept: prohibit}
    - form: ts'omuk
      class: adj
      field: Everyday speech
      gloss: constrained in action; not free to act
      concept: constrained
    - {form: ts'ukalik, class: adj, field: Everyday speech, gloss: Willing, concept: willing}
    - form: shu ts'ukalik
      class: adj
      field: Everyday speech
      gloss: unwilling
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unwilling
    - {form: ish'antik, class: adj, field: Everyday speech, gloss: Intended, concept: intended}
    - form: shu ish'antik
      class: adj
      field: Everyday speech
      gloss: accidental
      note: Unintended; says that the event was not planned, rather than denying that it happened.
      concept: accidental
    - form: ch'ish nal'esh
      class: call
      field: Everyday speech
      gloss: Hello
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: hello
    - form: ish'lan nal'esh
      class: call
      field: Everyday speech
      gloss: Goodbye
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: goodbye
    - form: ch'ulun nal'esh
      class: call
      field: Everyday speech
      gloss: Welcome
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-welcome
    - form: ch'imal ti
      class: call
      field: Everyday speech
      gloss: Thank you
      note: Thanks to you; a conventional courtesy utterance with its addressee stated.
      concept: expression-thank-you
    - form: ch'imal ni ke ti
      class: call
      field: Everyday speech
      gloss: You're welcome
      note: "Thanks between me and you: a conventional acceptance of thanks, without an obligation of repayment."
      concept: expression-youre-welcome
    - form: ni k'ayulun
      class: call
      field: Everyday speech
      gloss: Excuse me
      note: Look at me, used as a conventional courteous request for attention. The addressee is the omitted subject.
      concept: expression-excuse-me
    - form: ni nal'ukel ha'kan
      class: call
      field: Everyday speech
      gloss: Sorry
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-sorry
    - form: ni sh'alan
      class: call
      field: Everyday speech
      gloss: Forgive me
      note: "Forgive me: ni is the object before the request verb; the addressee is the omitted subject."
      concept: expression-forgive-me
    - form: ts'e pe'ash
      class: call
      field: Everyday speech
      gloss: Of course
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: of-course
    - form: ch'i ch'ulun
      class: call
      field: Everyday speech
      gloss: Come here
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-come-here
    - form: shaq'al ts'akun
      class: call
      field: Everyday speech
      gloss: Go away
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-go-away
    - form: ni kul'iman
      class: call
      field: Everyday speech
      gloss: Help!
      note: "Help me: ni is the object before the request verb; the addressee is the omitted subject."
      concept: expression-help
    - form: ni ish'ekan
      class: call
      field: Everyday speech
      gloss: I understand
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-i-understand
    - form: ni shu ish'ekan
      class: call
      field: Everyday speech
      gloss: I do not understand
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-i-do-not-understand
    - form: ti ch'ik ish'antan
      class: call
      field: Everyday speech
      gloss: What do you mean
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-what-do-you-mean
    - form: ti ch'ishan ch'uman
      class: call
      field: Everyday speech
      gloss: How do you say…
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-how-do-you-say
    - form: k'elal kil chi' ch'ik k'alish
      class: call
      field: Everyday speech
      gloss: What is this called
      note: What is the name of this? The noun phrase k'elal kil chi' is the subject; the question word is the predicate before be.
      concept: expression-what-is-this-called
    - form: ts'ekal chi
      class: call
      field: Everyday speech
      gloss: Really? (conversational surprise or request for confirmation)
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: expression-really
    - form: shu kishash
      class: call
      field: Everyday speech
      gloss: not at all (conversational response)
      note: Not in any degree; conventional conversational denial or reassurance.
      concept: expression-not-at-all
    - {form: ch'ekbal, class: n, field: Everyday speech, gloss: Person, concept: person}
    - {form: ch'ekbalal, class: n, field: Everyday speech, gloss: human, concept: human}
    - form: ch'ekbal cham
      class: n
      field: Everyday speech
      gloss: Man
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: man
    - form: ch'ekbal ishal
      class: n
      field: Everyday speech
      gloss: woman
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: woman
    - {form: kul'ulbal, class: n, field: Everyday speech, gloss: Adult, concept: adult}
    - {form: sh'umlibal, class: n, field: Everyday speech, gloss: elder, concept: elder}
    - form: ch'ekbal pe'
      class: n
      field: Everyday speech
      gloss: Individual
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: individual
    - {form: ts'omesh, class: n, field: Everyday speech, gloss: group, concept: group}
    - form: ch'ekbal tsal
      class: n
      field: Everyday speech
      gloss: crowd
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: crowd
    - form: nalash ts'omesh
      class: n
      field: Everyday speech
      gloss: clan
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: clan
    - form: ts'omalil ts'omesh
      class: n
      field: Everyday speech
      gloss: tribe
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: tribe
    - form: sh'ulum ts'omesh
      class: n
      field: Everyday speech
      gloss: community
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: community
    - {form: k'elal, class: n, field: Everyday speech, gloss: Name, concept: name-noun}
    - {form: mah'el, class: n, field: Everyday speech, gloss: title, concept: title}
    - {form: mah'ek, class: n, field: Everyday speech, gloss: rank, concept: rank}
    - {form: ts'analel, class: n, field: Everyday speech, gloss: Custom, concept: custom}
    - form: ts'analel nalmahal
      class: n
      field: Everyday speech
      gloss: tradition
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: tradition
    - {form: mah'ul, class: n, field: Everyday speech, gloss: law, concept: law}
    - {form: mah'ulik, class: n, field: Everyday speech, gloss: rule, concept: rule}
    - form: ts'ekalal
      class: n
      field: Everyday speech
      gloss: Order
      note: An orderly arrangement; distinct from an imperative command.
      concept: order-noun
    - {form: mah'ch'umel, class: n, field: Everyday speech, gloss: command, concept: command-noun}
    - {form: ts'ekelash, class: n, field: Everyday speech, gloss: obedience, concept: obedience}
    - {form: ts'ekul, class: n, field: Everyday speech, gloss: Justice, concept: justice}
    - form: shu ts'ekul
      class: n
      field: Everyday speech
      gloss: injustice
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: injustice
    - form: ts'ekulik
      class: adj
      field: Everyday speech
      gloss: right; morally acceptable
      note: Morally acceptable; unrelated to a spatial right-hand direction.
      concept: right-ethical
    - form: shu ts'ekulik
      class: adj
      field: Everyday speech
      gloss: wrong; morally unacceptable
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: wrong-ethical
    - {form: nal'ash, class: n, field: Everyday speech, gloss: Peace, concept: peace}
    - {form: ts'omukal, class: n, field: Everyday speech, gloss: captivity, concept: captivity}
    - {form: ch'imel, class: n, field: Everyday speech, gloss: Gift, concept: gift}
    - {form: ch'eshel, class: n, field: Everyday speech, gloss: exchange, concept: exchange-noun}
    - {form: ch'imuk, class: n, field: Everyday speech, gloss: debt, concept: debt}
    - {form: ch'eshul, class: n, field: Everyday speech, gloss: Wealth, concept: wealth}
    - form: ch'eshul tsil
      class: n
      field: Everyday speech
      gloss: poverty
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: poverty
    - {form: ha'kel, class: n, field: Everyday speech, gloss: Property, concept: property}
    - {form: ha'kal, class: n, field: Everyday speech, gloss: ownership, concept: ownership}
    - {form: kul'ish, class: n, field: Everyday speech, gloss: Honor, concept: honor}
    - {form: k'aishukel, class: n, field: Everyday speech, gloss: Secret, concept: secret}
    - {form: ishkalel, class: n, field: Everyday speech, gloss: knowledge, concept: knowledge}
    - {form: ch'ek, class: n, field: Everyday speech, gloss: Thing, concept: thing}
    - {form: kul'ek, class: n, field: Everyday speech, gloss: being, concept: being}
    - {form: kul'alel, class: n, field: Everyday speech, gloss: Life, concept: life}
    - {form: na'kul, class: n, field: Everyday speech, gloss: origin, concept: origin}
    - {form: ch'ulel, class: n, field: Everyday speech, gloss: beginning, concept: beginning}
    - {form: ts'amelal, class: n, field: Everyday speech, gloss: End, concept: end-noun}
    - {form: ts'amalel, class: n, field: Everyday speech, gloss: completion, concept: completion}
    - {form: sh'utel, class: n, field: Everyday speech, gloss: Change, concept: change-noun}
    - form: sh'utel kash
      class: n
      field: Everyday speech
      gloss: transformation
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: transformation
    - {form: k'ulel, class: n, field: Everyday speech, gloss: Cause, concept: cause}
    - {form: k'ulelash, class: n, field: Everyday speech, gloss: effect, concept: effect}
    - {form: ishkanel, class: n, field: Everyday speech, gloss: Reason, concept: reason}
    - {form: ish'antel, class: n, field: Everyday speech, gloss: purpose, concept: purpose}
    - {form: ch'ekal, class: n, field: Everyday speech, gloss: Kind, concept: kind}
    - {form: kul'ekik, class: adj, field: Everyday speech, gloss: Real, concept: real}
    - form: shu kul'ekik
      class: adj
      field: Everyday speech
      gloss: unreal
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unreal
    - {form: shikikash, class: adj, field: Everyday speech, gloss: Natural, concept: natural}
    - form: shu shikikash
      class: adj
      field: Everyday speech
      gloss: unnatural
      note: An ordinary expression using the word order and phrase constructions in Everyday speech.
      concept: unnatural
    - form: ishkanal
      class: n
      field: Everyday speech
      gloss: thought; thinking as a mental activity
    - {form: k'aikun, class: v, field: Everyday speech, gloss: to burn, concept: burn}
    - {form: k'ayumel, class: n, field: Everyday speech, gloss: fire, concept: fire}
    - form: nal'ikshal
      class: n
      field: Everyday speech
      gloss: freedom; liberty to act without constraint
      concept: freedom
    - form: ilkanmah
      class: n
      field: "Rank, temple and court"
      gloss: "lord of the shore, who holds a harbor for the Sun Lord"
  sounds:
    edges:
      - {edge: openCluster, sounds: [tq', sh', h']}
      - {edge: closeConsonant, sounds: ["'", k, k', q, l, m, n, t, ch, sh, s, ts, b, h, y]}
    clusters: {max: 3}
  scope:
    folders: [tenlaya, teyumi, deitiesitsani, itsani, chakultzakul, hanalxilan]
    cultures: [kiichchikclt]
    lore:
      - kiichchikclt
      - osetakonaclt
      - tokchiliclt
      - kelwanukclt
      - shuqashclt
      - tikupilaritclt
      - kawiskakclt
    parents: [chakultzklrgn, hanalxilanrgn, hokpargn]
    addresses:
      - skill-kiichek
      - skill-chlxplmscrpt
      - skill-ktzlcrdscrpt
      - lore-kiichchikclt
      - affiliation-redstncmpct
      - lore-chumtsena
      - lore-itsaniclndr
      - place-chaltzumaq
  tongues:
    - {tag: kiichek, meaning: a Kì'ì'chek name, language: skill-kiichek}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: Builder of the Sacred Peak, tongue: translation}
    - {name: Central Kì'ìch'chik, tongue: translation}
    - {name: Ch'akul Tsa'kul, tongue: kiichek, kind: place}
    - {name: Ch'akul Tsa'kul Region, tongue: translation}
    - {name: Ch'al Ts'umaq, tongue: kiichek, kind: place}
    - {name: Ch'alish P'ilam, tongue: kiichek}
    - {name: Ch'alish P'ilam Script, tongue: translation}
    - {name: Faith of Ish'ilan Ch'alish, tongue: translation}
    - {name: Faith of K'anish Ha'kan, tongue: translation}
    - {name: Faith of K'ayik Ch'alish, tongue: translation}
    - {name: Faith of Nal'ik Ts'uqal, tongue: translation}
    - {name: Faith of P'iqal Kul'qat, tongue: translation}
    - {name: Faith of P'uqil Ch'akun, tongue: translation}
    - {name: Faith of Ts'en'ul Tq'an, tongue: translation}
    - {name: Faith of Ts'uqil Ish'bal, tongue: translation}
    - {name: Faith of Shaq'ik Ha'nal, tongue: translation}
    - {name: Faith of Shilan Ish'lan, tongue: translation}
    - {name: Ha'nal Ts'uma, tongue: kiichek, kind: place}
    - {name: Ha'nal Shi'lan, tongue: kiichek, kind: place}
    - {name: Ha'nal Shi'lan Region, tongue: translation}
    - {name: Ha'nal Shilik, tongue: kiichek, kind: place}
    - {name: Itsani Pantheon, tongue: translation}
    - {name: Ish'bal Ki'ahk, tongue: kiichek}
    - {name: Ish'bal Tsa'ku, tongue: kiichek, kind: place}
    - {name: Ish'bal Tsa'ku Region, tongue: translation}
    - {name: Ish'ilan Ch'alish, tongue: kiichek}
    - {name: Ish'ilankul, tongue: kiichek, kind: place}
    - {name: Ish'ilankul Region, tongue: translation}
    - {name: "Ishkul Ch'alish", tongue: kiichek, kind: place}
    - {name: Ishtem Tsul, tongue: kiichek, kind: given}
    - {name: K'anish Ha'kan, tongue: kiichek}
    - {name: K'ankul, tongue: kiichek, kind: place}
    - {name: K'ankul Region, tongue: translation}
    - {name: K'ayik Ch'akal, tongue: kiichek}
    - {name: K'ayik Ch'alish, tongue: kiichek}
    - {name: Kì'ìch'chik, tongue: kiichek, kind: place}
    - {name: Kì'ìch'chik Continent, tongue: translation}
    - {name: K'otsel, tongue: kiichek}
    - {name: Ha'kin, tongue: kiichek}
    - {name: Shok'al Kulum, tongue: kiichek}
    - {name: Tq'an P'ilam, tongue: kiichek}
    - {name: Ch'ishel, tongue: kiichek, built: [ch'ish-, -el]}
    - {name: Ha'nakel, tongue: kiichek, built: [ha'nak, -el]}
    - {name: K'otsel Cord Script, tongue: translation}
    - {name: K'ushi Ish'bal, tongue: kiichek, kind: place}
    - {name: K'ushi Ish'bal Region, tongue: translation}
    - {name: Kì'ì'chek, tongue: kiichek}
    - {name: Kì'ì'chek Language, tongue: translation}
    - {name: Kì'ì'chek Lexicon, tongue: translation}
    - {name: Kiichchik, tongue: kiichek, kind: place}
    - {name: Kul'qat Ts'umul, tongue: kiichek, kind: place, built: [kul'qat, ts'umul]}
    - {name: Nal'ik Ts'uqal, tongue: kiichek}
    - {name: Ne'ok Ba'ate, tongue: kiichek, kind: place}
    - {name: Ne'ok Ba'ate Region, tongue: translation}
    - {name: "Ne' Ki'ahkul", tongue: kiichek, kind: place}
    - {name: "Ne' P'ashel", tongue: kiichek, kind: place}
    - {name: Northern Kì'ìch'chik, tongue: translation}
    - {name: Owl Keepers, tongue: translation}
    - {name: P'enqal Ch'akal, tongue: kiichek}
    - {name: P'iqal Kul'qat, tongue: kiichek}
    - {name: P'uqil Ch'akun, tongue: kiichek}
    - {name: Pik'ob, tongue: kiichek}
    - {name: Pik'ul Ts'umaq, tongue: kiichek}
    - {name: Q'aptel Tsa'kul, tongue: kiichek, kind: place}
    - {name: Q'aptel Tsa'kul Region, tongue: translation}
    - {name: "Q'aptel'ul Ne'ok", tongue: kiichek, kind: place}
    - {name: "Ritual: Ish'ilan Ch'alish", tongue: translation}
    - {name: "Ritual: K'anish Ha'kan", tongue: translation}
    - {name: "Ritual: K'ayik Ch'alish", tongue: translation}
    - {name: "Ritual: Nal'ik Ts'uqal", tongue: translation}
    - {name: "Ritual: P'iqal Kul'qat", tongue: translation}
    - {name: "Ritual: P'uqil Ch'akun", tongue: translation}
    - {name: "Ritual: Ts'en'ul Tq'an", tongue: translation}
    - {name: "Ritual: Ts'uqil Ish'bal", tongue: translation}
    - {name: "Ritual: Shaq'ik Ha'nal", tongue: translation}
    - {name: "Ritual: Shilan Ish'lan", tongue: translation}
    - {name: Serpent Awakeners, tongue: translation}
    - {name: Southern Kì'ìch'chik, tongue: translation}
    - {name: The Blossom of Living Waters, tongue: translation}
    - {name: The Blue River, tongue: translation}
    - {name: The Death Jaguar, tongue: translation}
    - {name: The Dreamer in Moonlight, tongue: translation}
    - {name: The Fallen Pik'ik, tongue: translation}
    - {name: The Feathered Storm-Serpent, tongue: translation}
    - {name: The Golden Giver, tongue: translation}
    - {name: The Island of Swallows, tongue: translation}
    - {name: The Itsani Calendar, tongue: translation}
    - {name: The Misty River, tongue: translation}
    - {name: The Owl at the Threshold, tongue: translation}
    - {name: The Owl Keepers, tongue: translation}
    - {name: The Owl of the Serpent, tongue: translation}
    - {name: The Red Steps, tongue: translation}
    - {name: The Sacred Flame, tongue: translation}
    - {name: The Sacred Foundation, tongue: translation}
    - {name: The Sacred Star, tongue: translation}
    - {name: The Serpent Awakeners, tongue: translation}
    - {name: The Sun at the World's Edge, tongue: translation}
    - {name: The Ten of the Celestial Round, tongue: translation}
    - {name: The Walker of Paths, tongue: translation}
    # The strange works: the six sites a party can find
    - name: The Ninth Post
      tongue: translation
    - name: "Pek'ash Kulum"
      tongue: kiichek
      kind: place
      built: ["pek'ash", kulum]
      gloss: the ninth stone
    - {name: The Rain-Drum, tongue: translation}
    - name: "Ne'chan Ch'umel"
      tongue: kiichek
      kind: place
      built: ["ne'chan", "ch'umel"]
      gloss: the voice of the rain
    - {name: The Smooth Step, tongue: translation}
    - name: "Pu'talal Ts'elun"
      tongue: kiichek
      kind: place
      built: ["pu'talal", "ts'elun"]
      gloss: the smooth step
    - {name: The Quiet Sill, tongue: translation}
    - name: "Ish'lan Sh'anik"
      tongue: kiichek
      kind: place
      built: ["ish'lan", "sh'anik"]
      gloss: the quiet road
    - {name: The Cold Spine, tongue: translation}
    - name: "Ch'upum Ha'kanal"
      tongue: kiichek
      kind: place
      built: ["ch'upum", "ha'kanal"]
      gloss: the back of the cold
    # The register continues
    - name: The Walled City
      tongue: translation
    - {name: Ts'ab, tongue: kiichek, kind: given}
    - {name: Ts'en'ul Tq'an, tongue: kiichek}
    - {name: Ts'ilil Ne'ts'ik, tongue: kiichek, kind: place}
    - {name: Ts'okilkul, tongue: kiichek, kind: place}
    - {name: Ts'omal Ch'alish, tongue: kiichek, kind: place}
    - {name: Ts'uma No'tun, tongue: kiichek, kind: place}
    - {name: Ts'uma No'tun Region, tongue: translation}
    - {name: Ts'umaq K'alanil, tongue: kiichek}
    - {name: Ts'umaq'ob, tongue: kiichek}
    - {name: Ts'uqil Ish'bal, tongue: kiichek}
    - {name: "Ts'alam Ne'", tongue: kiichek, kind: place}
    - {name: "Ts'alam Ts'ultel", tongue: kiichek, kind: place}
    - {name: Shaq'ik Ha'nal, tongue: kiichek}
    - {name: Shelem, tongue: kiichek, kind: place}
    - {name: "Shelem Ch'alish", tongue: kiichek, kind: place}
    - {name: Shelem Ish'bal, tongue: kiichek, kind: place}
    - {name: Shelem Ish'bal Region, tongue: translation}
    - {name: Shelem Region, tongue: translation}
    - {name: Shik'ul Ch'akal, tongue: kiichek}
    - {name: Shilan Ish'lan, tongue: kiichek}
    - {name: "Ishkul Puq'em Tsul", tongue: kiichek, kind: given}
    - {name: "Nelush Ts'alam K'ushi", tongue: kiichek, kind: given}
    - {name: The Itsani Hierarchy, tongue: translation}
    - {name: The One Priesthood, tongue: translation}
    - {name: "Q'emul Tq'an", tongue: kiichek, built: ["q'emul", "tq'an"], gloss: Supreme Boundary}
    - {name: The Star House, tongue: translation}
    - name: "Ish'ilan Sh'ulum"
      tongue: kiichek
      built: ["ish'ilan", "sh'ulum"]
      gloss: the Star House
    - {name: The Blood-Workers, tongue: translation}
    - {name: "Ts'umul'ob", tongue: kiichek, built: ["ts'umul"], gloss: the Blood-Workers}
    - {name: The Severers, tongue: translation}
    - {name: "Shaq'al'ob", tongue: kiichek, built: ["shaq'al"], gloss: the Severers}
    # The waste: its countries, features and sites
    - name: The Ash Country
      tongue: translation
    - name: "K'aipukal"
      tongue: kiichek
      kind: place
      built: ["k'aipuk", "-al"]
      gloss: the ash-bed
    - {name: The Thirst, tongue: translation}
    - name: "Ts'ikukal"
      tongue: kiichek
      kind: place
      built: ["ts'ikuk", "-al"]
      gloss: the place of thirst
    - {name: The Sick Forest, tongue: translation}
    - name: "Shikesh Ts'ik'al"
      tongue: kiichek
      kind: place
      built: [shikesh, "ts'ik'al"]
      gloss: the sick forest
    - {name: The Dead Water, tongue: translation}
    - name: "Ne' Ts'uqil"
      tongue: kiichek
      kind: place
      built: ["ne'", "ts'uqil"]
      gloss: dead water
    - {name: The Long Winter, tongue: translation}
    - name: "Ne'kulal"
      tongue: kiichek
      kind: place
      built: ["ne'kul", "-al"]
      gloss: the ice-bed
    - {name: The Boiling Ground, tongue: translation}
    - name: "Ne' K'ayich"
      tongue: kiichek
      kind: place
      built: ["ne'", "k'ayich"]
      gloss: hot water
    - {name: The Dead Mountain, tongue: translation}
    - name: "Ts'ultel Ts'uqil"
      tongue: kiichek
      kind: place
      built: ["ts'ultel", "ts'uqil"]
      gloss: the dead mountain
    - {name: The Far Voice, tongue: translation}
    - name: "Ch'umel Sh'aqal"
      tongue: kiichek
      kind: given
      built: ["ch'umel", "sh'aqal"]
      gloss: the far voice
    - {name: The Far Flat, tongue: translation}
    - name: "Nalum Sh'aqal"
      tongue: kiichek
      kind: place
      built: [nalum, "sh'aqal"]
      gloss: the far flat
    - {name: The Bruise, tongue: translation}
    - name: "H'ulal Ts'upal"
      tongue: kiichek
      kind: place
      built: ["h'ulal", "ts'upal"]
      gloss: the ugly sky
    - {name: The Green Moonlight, tongue: translation}
    - name: "Ts'uqal Ha'nak"
      tongue: kiichek
      kind: place
      built: ["ts'uqal", "ha'nak"]
      gloss: green moonlight
    - {name: The Sweet Water, tongue: translation}
    - name: "Ne' Nal'ishik"
      tongue: kiichek
      kind: place
      built: ["ne'", "nal'ishik"]
      gloss: sweet water
    - {name: The Ice Shore, tongue: translation}
    - name: "Ilkan Ne'kul"
      tongue: kiichek
      kind: place
      built: [ilkan, "ne'kul"]
      gloss: the ice shore
    - {name: The Ash Stair, tongue: translation}
    - name: "Pu'talal K'aipuk"
      tongue: kiichek
      kind: place
      built: ["pu'talal", "k'aipuk"]
      gloss: the stair of ash
    - {name: The Seven Houses, tongue: translation}
    - name: "Nuq'el Ch'alish"
      tongue: kiichek
      kind: place
      built: ["nuq'el", "ch'alish"]
      gloss: the seven holy houses
    - {name: The Playing House, tongue: translation}
    - name: "Ts'ulam Ch'alish"
      tongue: kiichek
      kind: place
      built: ["ts'ulam", "ch'alish"]
      gloss: the holy playing house
    - {name: The Walking Groves, tongue: translation}
    - name: "Shik'tel Shilan"
      tongue: kiichek
      kind: place
      built: ["shik'tel", shilan]
      gloss: the groves that walk
    - {name: Mirror Mountain, tongue: translation}
    - name: "Ha'kin Ts'ultel"
      tongue: kiichek
      kind: place
      built: ["ha'kin", "ts'ultel"]
      gloss: Mirror Mountain
    - {name: The Dead Jaguar, tongue: translation}
    # The heartland seats: the people named in the seat notes
    - name: "Nelush Puq'em Ish'bal"
      tongue: kiichek
      kind: given
      built: [nelush, "puq'em", "ish'bal"]
    - name: "Ts'ultel Ishkul K'ushi"
      tongue: kiichek
      kind: given
      built: ["ts'ultel", ishkul, "k'ushi"]
    - {name: "Tsul Q'aptel Shelem", tongue: kiichek, kind: given, built: [tsul, "q'aptel", shelem]}
    - name: "Ishkul Ne'ok Ts'ultel"
      tongue: kiichek
      kind: given
      built: [ishkul, "ne'ok", "ts'ultel"]
    - name: "Ish'bal Ne'ok K'ushi"
      tongue: kiichek
      kind: given
      built: ["ish'bal", "ne'ok", "k'ushi"]
    - {name: "Ne' Puq'em Q'emul", tongue: kiichek, kind: given, built: ["ne'", "puq'em", "q'emul"]}
    # The painted pyramid of the Thirst
    - name: The Old Pyramid
      tongue: translation
    - name: "Kul'qat Sh'amik"
      tongue: kiichek
      kind: place
      built: ["kul'qat", "sh'amik"]
      gloss: the old pyramid
    # The creatures of the waste
    - name: The Ash Cairn
      tongue: translation
    - {name: "Kulikok", tongue: kiichek, built: [kulik, "-ok"], gloss: full of plates}
    - {name: The One More, tongue: translation}
    - {name: "Shush'ikul", tongue: kiichek, built: [shu, "sh'ikul"], gloss: hairless}
    - {name: The Jar-Keeper, tongue: translation}
    - {name: "Ne'lumal", tongue: kiichek, built: ["ne'lum", "-al"], gloss: the jar-keeper}
    - {name: The Threader, tongue: translation}
    - {name: "P'iltsilok", tongue: kiichek, built: ["p'iltsil", "-ok"], gloss: full of threads}
    - {name: The Mountain-Shaker, tongue: translation}
    - name: "Ts'ultel Ts'akanal"
      tongue: kiichek
      built: ["ts'ultel", "ts'akan", "-al"]
      gloss: the mountain that moves
    # Factions of the continent: the bodies and the people named in them
    - name: "P'alik Shilkunik"
      tongue: kiichek
      built: ["p'alik", "shilkunik"]
      gloss: the Swift Word
    - {name: The Swift Word, tongue: translation}
    - name: "Ish'lan K'aitsik"
      tongue: kiichek
      built: ["ish'lan", "k'aitsik"]
      gloss: the Ember Roads
    - {name: The Ember Roads, tongue: translation}
    - name: "Ch'upalel Ish'lan"
      tongue: kiichek
      built: ["ch'upalum", "-el", "ish'lan"]
      gloss: the Carried Road
    - {name: The Carried Road, tongue: translation}
    - {name: The River Houses, tongue: translation}
    - name: "P'ik'ul Sh'ulum"
      tongue: kiichek
      built: ["p'ik'ul-", "sh'ulum"]
      gloss: the houses of the trade
    - {name: The Keepers of the Court, tongue: translation}
    - name: "Ts'ulamalbal"
      tongue: kiichek
      built: ["ts'ulam", "-al", "-bal"]
      gloss: those who serve the court
    - {name: The Taking Societies, tongue: translation}
    - {name: The Red Cords, tongue: translation}
    - {name: "K'otsikbal", tongue: kiichek, built: ["k'otsik", "-bal"], gloss: the Red Cords}
    - {name: The Patterned Cloaks, tongue: translation}
    - name: "P'ilashbal"
      tongue: kiichek
      built: ["p'ilash", "-bal"]
      gloss: the Patterned Cloaks
    - {name: The Wall-Sworn, tongue: translation}
    - {name: "Sh'ulakbal", tongue: kiichek, built: ["sh'ulak", "-bal"], gloss: the Wall-Sworn}
    - {name: The Steel Kin, tongue: translation}
    - name: "Kul'iqal Nalash"
      tongue: kiichek
      built: ["kul'iqal", nalash]
      gloss: the family of the steel
    - {name: The Storm Fleet, tongue: translation}
    - name: "H'ulshok Ne'kal"
      tongue: kiichek
      built: ["h'ulshok", "ne'kal"]
      gloss: the storm on the sea
    - {name: "Nelush Puq'em", tongue: kiichek, kind: given, built: [nelush, "puq'em"]}
    - {name: "P'enqal Ne'ok", tongue: kiichek, kind: given, built: ["p'enqal", "ne'ok"]}
    - {name: "Shelem Ishtem Tsul", tongue: kiichek, kind: given, built: [shelem, ishtem, tsul]}
    - {name: "K'ushi Q'aptel", tongue: kiichek, kind: given, built: ["k'ushi", "q'aptel"]}
    # The ruins of the desert and the waste
    - name: The Green Spring
      tongue: translation
    - name: "Ts'alam Ha'nak"
      tongue: kiichek
      kind: place
      built: ["ts'alam", "ha'nak"]
      gloss: the green spring
    - {name: The Black Pyramid, tongue: translation}
    - name: "Kul'qat P'uqan"
      tongue: kiichek
      kind: place
      built: ["kul'qat", "p'uqan"]
      gloss: the black pyramid
    - {name: The Golden Hunger, tongue: translation}
    - name: "Nal'uk K'anul"
      tongue: kiichek
      kind: given
      built: ["nal'uk", "k'anul"]
      gloss: the golden hunger
    - {name: The Written Wall, tongue: translation}
    - name: "Sh'ulak P'ilam"
      tongue: kiichek
      kind: place
      built: ["sh'ulak", "p'ilam"]
      gloss: the wall of glyphs
    - {name: The Sleeping Pyramid, tongue: translation}
    - name: "Kul'qat Ishan"
      tongue: kiichek
      kind: place
      built: ["kul'qat", ishan]
      gloss: the sleeping pyramid
    - {name: The Salt House, tongue: translation}
    - name: "Sh'ulum Ne'shik"
      tongue: kiichek
      kind: place
      built: ["sh'ulum", "ne'shik"]
      gloss: the salt house
    - {name: The Drowned Pyramid, tongue: translation}
    - name: "Ch'al Ne'"
      tongue: kiichek
      kind: place
      built: ["ch'al", "ne'"]
      gloss: beneath the water
    - {name: The Pale City, tongue: translation}
    - name: "Kulal Ch'upul"
      tongue: kiichek
      kind: place
      built: [kulal, "ch'upul"]
      gloss: the white seat
    # The south as places: the people named in the southern settlements
    - name: "Ts'ultel Ne'"
      tongue: kiichek
      kind: given
      built: ["ts'ultel", "ne'"]
    - {name: "Tsul Ishkul", tongue: kiichek, kind: given, built: [tsul, ishkul]}
    - {name: "Nelush Ishtem", tongue: kiichek, kind: given, built: [nelush, ishtem]}
    - {name: "K'ushi Ts'alam", tongue: kiichek, kind: given, built: ["k'ushi", "ts'alam"]}
    - {name: "Toshel Ne'ok", tongue: kiichek, kind: given, built: [toshel, "ne'ok"]}
    - {name: "Ch'akul Ish", tongue: kiichek, kind: given, built: ["ch'akul", ish]}
    - {name: "P'enqal Q'aptel", tongue: kiichek, kind: given, built: ["p'enqal", "q'aptel"]}
    - {name: "P'enqal Ch'upul", tongue: kiichek, kind: given, built: ["p'enqal", "ch'upul"]}
    - {name: "Ts'alam Toshel Ish", tongue: kiichek, kind: given, built: ["ts'alam", toshel, ish]}
    # The heartland cities and the Sacred Mountain
    - name: "Kul'taq'an"
      tongue: kiichek
      kind: place
      gloss: the Seat of the Priests
    - {name: "Ishtal'hun", tongue: kiichek, kind: place, gloss: the Place of Obsidian Blood}
    - {name: "Tsa'mash", tongue: kiichek, kind: place, gloss: the Stone Heart}
    - name: "Ts'ultel Ch'alish"
      tongue: kiichek
      kind: place
      built: ["ts'ultel", "ch'alish"]
      gloss: the Sacred Mountain
    - name: "Ne' Ts'umul"
      tongue: kiichek
      kind: place
      built: ["ne'", "ts'umul"]
      gloss: Red Water
    - name: "Q'o Kul'qat"
      tongue: kiichek
      kind: place
      built: ["q'o", "kul'qat"]
      gloss: the Twin Pyramid
    - name: "Ne' Ch'akalkul"
      tongue: kiichek
      kind: place
      built: ["ne'", "ch'akal", "kul-"]
      gloss: the Great Water Seat
    - {name: "Lishep'ikum", tongue: kiichek, kind: place, gloss: the Thrice-Built}
    - name: "Ts'alukul"
      tongue: kiichek
      kind: place
      built: ["ts'alu", "kul-"]
      gloss: the City of Rivers
    - name: "Ch'al Pu'uts"
      tongue: kiichek
      kind: place
      built: ["ch'al", "pu'uts"]
      gloss: Beneath the Mesa
    - name: "Toshel Ishtem Ts'ultel"
      tongue: kiichek
      kind: given
      built: [toshel, ishtem, "ts'ultel"]
    - name: "P'enqal Ts'alam K'ushi"
      tongue: kiichek
      kind: given
      built: ["p'enqal", "ts'alam", "k'ushi"]
    - {name: "Ne' Ish Q'emul", tongue: kiichek, kind: given, built: ["ne'", ish, "q'emul"]}
    - {name: "Ch'akul Ne' Shelem", tongue: kiichek, kind: given, built: ["ch'akul", "ne'", shelem]}
    # The villages of the polities' settlement tables
    - name: "Ch'imik Ul'om"
      tongue: kiichek
      built: ["ch'imik", "ul'om"]
      gloss: the hill of maize
    - name: "Ts'alu Ha'nak"
      tongue: kiichek
      built: ["ts'alu", "ha'nak"]
      gloss: the green stream
    - name: "Ch'al Ts'okil"
      tongue: kiichek
      built: ["ch'al", "ts'okil"]
      gloss: beneath the cliff
    - {name: "Ilkan Ne'shik", tongue: kiichek, built: [ilkan, "ne'shik"], gloss: the salty shore}
    - name: "Ch'uqil Ha'nak"
      tongue: kiichek
      built: ["ch'uqil", "ha'nak"]
      gloss: the green pool
    - name: "Tq'an Shikesh"
      tongue: kiichek
      built: ["tq'an", shikesh]
      gloss: the edge of the forest
    - name: "Ts'okil Ne'chek"
      tongue: kiichek
      built: ["ts'okil", "ne'chek"]
      gloss: the cliff of fish
    - name: "Ts'uqan Ul'om"
      tongue: kiichek
      built: ["ts'uqan", "ul'om"]
      gloss: the ravine of maize
    - {name: "Ts'alu Ha'ik", tongue: kiichek, built: ["ts'alu", "ha'ik"], gloss: the otter stream}
    - {name: "Ish'ik Tsul", tongue: kiichek, built: ["ish'ik", tsul], gloss: the lagoon of reeds}
    - name: "Ch'imik Ts'uma"
      tongue: kiichek
      built: ["ch'imik", "ts'uma"]
      gloss: the hill of mist
    - name: "Ts'alu Shaq'ik"
      tongue: kiichek
      built: ["ts'alu", "shaq'ik"]
      gloss: the stream of water blossoms
    - name: "Ts'amik Ul'om"
      tongue: kiichek
      built: ["ts'amik", "ul'om"]
      gloss: the plateau of maize
    - name: "Ch'imik Ts'umul"
      tongue: kiichek
      built: ["ch'imik", "ts'umul"]
      gloss: the red hill
    - {name: "Ilkan Ne'chek", tongue: kiichek, built: [ilkan, "ne'chek"], gloss: the shore of fish}
    - {name: "Ts'alam Kulum", tongue: kiichek, built: ["ts'alam", kulum], gloss: the stone spring}
    - name: "Ts'uqan Ha'nak"
      tongue: kiichek
      built: ["ts'uqan", "ha'nak"]
      gloss: the green ravine
    - name: "Ts'amik Ch'upul"
      tongue: kiichek
      built: ["ts'amik", "ch'upul"]
      gloss: the white plateau
  retired:
    - {form: h'ulkay, instead: h'ulkai, why: closing y is not a spelling}
    - {form: k'ay, instead: k'ai, why: closing y is not a spelling}
    - {form: ne'k'ay, instead: ne'k'ai, why: closing y is not a spelling}
    - {form: Ts'ib, instead: P'ilam, why: an Earth word for writing}
    - {form: Tz'ib'al, instead: K'otsel, why: an Earth word for writing}
    - {form: Tzi'bal, instead: Ts'apel, why: an echo of an Earth word for writing}
    - {form: Ba'alam, instead: Ish'bal, why: an Earth word for the jaguar}
    - {form: Balam, instead: Ish'bal, why: an Earth word for the jaguar}
    - {form: Balamkul, instead: Ish'ilankul, why: an Earth place name}
    - {form: Ix'balam, instead: Ish'bal, why: built on an Earth word for the jaguar}
    - {form: No'balam, instead: No'bal, why: built on an Earth word for the jaguar}
    - {form: Witz, instead: Ts'ultel, why: an Earth word for a mountain}
    - {form: Witzal, instead: Puq'em, why: built on an Earth word for a mountain}
    - {form: K'awiil, instead: Q'aptel, why: an Earth god's name}
    - {form: K'awi'il'ul, instead: Q'aptel'ul, why: built on an Earth god's name}
    - {form: Tz'ikin, instead: Shelem, why: an Earth word for a bird}
    - {form: Xaman, instead: P'enqal, why: an Earth word}
    - {form: Ki'ik, instead: Ne'ok, why: an Earth word}
    - {form: Noj, instead: Nelush, why: an Earth word for great}
    - {form: Nohol, instead: Toshel, why: an Earth word for the south}
    - {form: Ha', instead: Ne', why: an Earth word for water}
    - {form: Ha'tz'ik, instead: Ne'ts'ik, why: built on an Earth word for water}
    - {form: Ha'tq'an, instead: Ne'tq'an, why: built on an Earth word for water}
    - {form: Ha'il, instead: Ne', why: built on an Earth word for water}
    - {form: K'in, instead: Ts'en, why: an Earth word for the sun}
    - {form: K'inmah, instead: Ts'enmah, why: built on an Earth word for the sun}
    - {form: K'inbal, instead: Ts'enbal, why: built on an Earth word for the sun}
    - {form: K'inilbal, instead: Ts'enilbal, why: built on an Earth word for the sun}
    - {form: K'in'ul, instead: Ts'en'ul, why: built on an Earth word for the sun}
    - {form: K'ul, instead: Ch'alish, why: an Earth word for holy}
    - {form: Ch'ul, instead: Ch'alish, why: an Earth word for holy}
    - {form: Ch'ul'bal, instead: Ch'alishbal, why: built on an Earth word for holy}
    - {form: Ch'ulba, instead: Shik'tel, why: built on an Earth word for holy}
    - {form: K'uk'al, instead: Q'emul, why: built on an Earth word for the quetzal}
    - {form: K'uk'almah, instead: Q'emulmah, why: built on an Earth word for the quetzal}
    - {form: K'ukul, instead: P'ashel, why: an Earth word for the quetzal}
    - {form: K'ixim, instead: Ishtem, why: an echo of an Earth word for maize}
    - {form: Ixim'al, instead: Ul'omal, why: built on an Earth word for maize}
    - {form: Tz'umaq'ob, instead: Ts'umaq'ob, why: Kì'ì'chek writes Ts' for this sound}
    - {form: Tz'ab, instead: Ts'ab, why: Kì'ì'chek writes Ts' for this sound}
    - {form: Tz'aq, instead: Ts'om, why: an Earth word}
    - {form: Tz'aqalil, instead: Ts'omalil, why: built on an Earth word}
    - {form: Tz'aqal, instead: Ts'omal, why: built on an Earth word}
    - {form: Tz'aqkanil, instead: Ts'omilbal, why: built on an Earth word}
    - {form: Ch'umtz'aq, instead: Ch'umts'om, why: built on an Earth word}
    - {form: Ixche, instead: Ish'mel, why: an echo of an Earth goddess's name}
    - {form: Xilba, instead: Shilto, why: an echo of an Earth underworld's name}
    - {form: Ch'umatz, instead: Shots'em, why: an Earth god's name}
    - {form: Ch'upal, instead: Lu'she, why: an Earth word}
    - {form: Oxp'iqum, instead: Lishep'ikum, why: built on an Earth number}
    - {form: Ka Kul'qat, instead: Q'o Kul'qat, why: built on an Earth number}
    - {form: Winal, instead: Ts'ob, why: an Earth count of twenty}
    - {form: Bak'al, instead: Pel'ush, why: an Earth count of four hundred}
    - {form: K'alab, instead: Sholemash, why: an Earth count}
    - {form: Jun, instead: Pe', why: an Earth number}
    - {form: Wak, instead: Ts'ishe, why: an Earth number}
    - {form: Wuqu, instead: Nuq'el, why: an Earth number}
    - {form: Waxak, instead: Q'ishe, why: an Earth number}
    - {form: Bolon, instead: Pek'ash, why: an Earth number}
    - {form: Lahun, instead: Olek', why: an Earth number}
    - {form: Buluk, instead: Olek' Pe', why: an Earth number}
    - {form: Lajun, instead: Olek' Q'o, why: an Earth number}
    - {form: Oxlahun, instead: Olek' Lishe, why: an Earth number}
    - {form: Kanlahun, instead: Olek' Mushe, why: an Earth number}
    - {form: Holahun, instead: Olek' P'o, why: an Earth number}
    - {form: Waklahun, instead: Olek' Ts'ishe, why: an Earth number}
    - {form: Wuqulahun, instead: Olek' Nuq'el, why: an Earth number}
    - {form: Waxaklahun, instead: Olek' Q'ishe, why: an Earth number}
    - {form: Bolonlahun, instead: Olek' Pek'ash, why: an Earth number}
    - {form: P'ek, instead: P'eshal, why: an Earth word}
    - {form: p'uq, instead: p'uqul, why: "an Earth word, the storm day-sign"}
    - {form: kul, instead: kulal, why: "an Earth word, a lord's seat"}
    - {form: ts'ek, instead: ts'eqik, why: "an Earth word, the ordinal particle"}
    - {form: ts'uk, instead: ts'ukul, why: "an Earth word, a bend or joint"}
    - {form: p'akal, instead: p'akil, why: "an Earth word, pain"}
    - {form: k'ul, instead: k'ulik, why: "an Earth word, because"}
    - {form: "Ki'ich'chik", instead: "Kì'ìch'chik", why: "the short i is written with a grave"}
    - {form: "Ki'i'chek", instead: "Kì'ì'chek", why: "the short i is written with a grave"}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Kì'ì'chek (independent isolate)}}

# terran_analog: the titles K'anulmah, Kulmah, Ts'enbal, P'ilambal, Shok'almah, Ch'umts'om and P'ik'ulmah stand for the Maya ajaw, sajal, ah k'in, aj ts'ib, nacom, ah kulel and ppolom; the K'ayik Kul'al is the Mesoamerican New Fire ceremony

# terran_analog: Kì'ì'chek reads a Mayan register—glottal stops, crisp ordinary consonants, counting by twenties, titles built with a lord-ending and a servant-ending. The words on this page are made to the rules and none is the Yucatec, K'iche' or Nahuatl word for its meaning.
---

Kì'ì'chek is a tongue of the Kì'ì'chek (independent isolate) family. Fluency measures how much of Kì'ì'chek a speaker commands, from a traveler's few words to the full speech of a native speaker. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

The roman inventory also keeps the curly catch apostrophe `'` in established names such as Ishkul Ch'alish and Ne' Ki'ahkul, as the phonetic rules below record. It has the same lexical catch role as the straight apostrophe, not a quotation or pause role. New ordinary words use the straight apostrophe.

## Overview

Kì'ì'chek is the ancient language of the [[place-kiichchik|Kì'ìch'chik city-states]], a civilization that predates human settlement of [[place-ankrscntnnt|Ankaris]] by millennia. It is spoken across a continent of its own and has no known relative anywhere on [[place-worldthlrn|Thalorna]]. To an outsider it is a run of glottal stops and sharp consonants broken by clear vowels, and in ceremonial performance its phrases rise at the end; pitch does not distinguish everyday word meanings.

Kì'ì'chek is written in hieroglyphs that record both sound and meaning. The language is bound up with Kì'ìch'chik cosmology and mathematics, and with the Kì'ìch'chik concern for order, rank, the astronomical cycles and the sacred balance of the natural and divine worlds.

## How Kì'ì'chek sounds

Kì'ì'chek is clipped and glottal, built of short syllables with separately sounded catches in the throat. Its flavor palette favors k, ch, ts and sh, clear vowels, and endings such as -al, -ik, -ul, -mah and -bal. Common words stay short. Avoid dense new clusters, obligatory pitch marks and strings of apostrophes.

**The vowels.** _a_, _i_, _u_ and _e_, with _o_ rarer.

**The consonants.** _k_, _ts_, _ch_, _p_ and _q_ are ordinary consonants; an apostrophe following one adds a separate catch. _S_ is as in sun, _sh_ as in ship, _ch_ as in church and _l_ as in let. A plain _k_ is fine for _q_.

**Clusters.** Few. Syllables are a consonant and a vowel, closing on _-l_, _-k_, _-n_ or _-m_.

**Endings.** Kì'ì'chek words end in _-al_, _-ik_, _-ul_, _-mah_ or _-bal_.

**Coining.** A new word may carry frequent glottal stops, as in _ne'_, _ish'bal_ and _k'ayik_, with no ejective needed. Ritual speech may rise at the end of a phrase. Questions are asked with words.

**What Kì'ì'chek leaves out.** New ordinary words normally carry no more than two apostrophes, written with the straight apostrophe. Established compounds keep their spellings. No word requires an ejective consonant or lexical tone.

## Phonology

### Consonants

Hard stops and sibilants dominate Kì'ì'chek, and they give its speech a percussive beat:

Glottal stops (')
: Fundamental to the language; often serve as syllable delimiters

Hard consonants
: K, T, P, Q, with their ordinary readings in the shared guide; a plain K is fine for Q

Sibilants
: SH as in ship, TS as at the end of cats, CH as in church, and S as in sun

Liquids
: L as in let, allowing for some softness amid the hardness

### Vowels

Five clear vowels, each pronounced distinctly:

- **A** (father)—bright, open
- **E** (met)—mid, unrounded
- **I** (machine)—high, clear
- **O** (go)—mid, rounded
- **U** (flute)—high, rounded

Vowels rarely diphthongize; each vowel sound stands alone. This clarity aids comprehension when chanting sacred texts or astronomical calculations.

### Stress and Prosody

Stress typically falls on the second-to-last syllable unless marked otherwise. Ceremonial speech may rise at phrase boundaries, while everyday speech is flatter. This is performance and context, not a lexical tone system: a pitch change does not create another word, and ordinary transcription needs no pitch marks. The canonical names write their short vowels with a grave, as [[doc-prnncthlrn|Pronouncing Thalorna]] does: **Kì'ì'chek** [/kɪʔˈɪʔtʃɛk/]{.ipa} is kih–'IH–'chek, and **Kì'ìch'chik** [/kɪʔˈɪtʃʔtʃik/]{.ipa} is kih–'ICH–'cheek. Both have three syllables, second-syllable stress and two separately sounded catches. K and CH remain ordinary consonants.

### Distinctive Phonetic Patterns

The recorded names follow these patterns:

- Names frequently begin with consonants such as K', B, T, H and N
- Glottal stops often mark syllable boundaries, preventing consonant clusters
- Vowel-final words are common, facilitating fluid speech
- Three-syllable names are the norm; longer names denote importance
- The sequences -ALAM, -IKAN, -TSUL, and -KUL appear frequently in compounds

## Grammar Notes

### Sentence Structure

Kì'ì'chek employs a **Subject-Object-Verb (SOV)** word order, fundamentally different from most Ankarian tongues:

Example
: _Ish'ik ha'nal nal'un_—"The lagoon (subj.) eats (verb) the river (obj.)"

The word order follows Kì'ìch'chik thought, which establishes who acts and what is acted upon before naming the action.

### Word Order for Modifiers

Adjectives follow nouns; adverbs precede verbs. The listener hears the thing first and its qualities after it.

## Everyday speech

Everyday Kì'ì'chek uses the same words across the city-states' mutually intelligible local dialects. The short forms below support a conversation, an ordinary letter or a work record. Temple titles and existing name compounds retain their established meanings. A bound stem is never spoken alone: ch'um- supports titles, while the ordinary free verb is ch'umun. Names do not automatically supply free vocabulary.

### Plain clauses and descriptions

Put the subject first, its object next and the invariant verb last. _Ni ne' ts'ik'an_ means “I drink water”; _ti nal'el nal'un_ means “You eat food.” The verb has the same form with I, you, a named person or a group, and in past or future statements. There is no required person, tense or mood ending. The separate words _ka_ and _na_ introduced below are location and source particles, not prefixes attached to a verb.

An adjective follows its noun: _ha'nal ch'akal_, a large river; _nalbal ishal_, a female child or daughter. A description ends with _k'alish_, be: _ha'nal ch'akal k'alish_, “The river is large”; _ni nal'in k'alish_, “I am healthy.” _Ha'nal k'alish_ says that a river exists. With an object, _ha'kan_ means have: _ni ne' ha'kan_, “I have water.” Its established descriptive homonym means cold: _ne' ha'kan k'alish_, “The water is cold.” The sentence roles make the difference clear. Neither word is respelled.

A manner word stands before the verb: _ni ts'anal k'ayulun_, “I watch attentively”; _ti sh'anik ch'umun_, “You speak quietly.” An adjective can serve as a manner word in this position without an ending. The dictionary gives each form one primary class; its gloss and usage note state any established descriptive sense or use as a request. Those uses keep the same spelling. Keep a recorded action group together after the object: _ni shil'ik ch'eshan p'itun_, “I buy a cup,” literally trade and take it; _ni shil'ik ch'eshan ch'iman_, “I sell a cup,” trade and give it. These groups share one subject and object. To change the actor, begin another complete clause.

A recipient has _ch'ul_ before it: _ni ne' ch'ul ti ch'iman_, “I give water to you.” The object and recipient both precede the final verb. A feeling can be something a person has: _ni ch'imal ha'kan_, “I feel gratitude”; _ni p'akil p'ishul_, “I feel pain,” states the bodily sensation. _Ni ti p'akan_ means “I hurt you,” causing pain; _ni p'akul_ means “I hurt,” experiencing it. The cause and experience are separate verbs.

### Reference, ownership and counting people

_Ni_ refers to the speaker, _ti_ to the addressee, _shi_ to another person and _sha_ to a nonpersonal thing. These same forms serve as subjects and objects. _Shi cham_ explicitly says he, and _shi ishal_ she; _shi_ alone leaves sex unstated. _Ni kesh_ is we, the speaker's group; _shi kesh_ is they, the relevant third-person group. In a group pronoun, kesh includes the stated group, not everyone in the world. _Nish_ refers back to the subject: _ni nish k'ayal_, “I see myself.”

_Chi'_ points to this and _tsi'_ to that; _chi' kesh_ and _tsi' kesh_ mean these and those. _Ch'ek_ is a thing, _ch'ekbal_ a person. With _kish_, some, these become _ch'ek kish_, something, and _ch'ekbal kish_, someone. _P'ekun_ leaves the choice open: _ch'ekbal p'ekun_, anyone. _Kesh_ gives everyone or everything in the relevant set. _Shu ch'ekbal kish_ means no one. _Shaq'ulik_ describes another or a different one, while _ts'omik_ says the same.

Place the thing possessed before _kil_ and its owner: _shil'ik kil ni_, my cup; _sh'ulum kil ti_, your house. The possession group can answer alone: _kil ni_, “Mine”; _kil ni kesh_, “Ours.” Body and kin words use the same construction: _p'ishum kil ni_, my hand; _nalma kil ti_, your mother. A following _kil_ group belongs inside the preceding relationship: _nalma kil nalma kil ni_ is my mother's mother. Keep each owner with its noun when the full group becomes an object: _ni shil'ik kil ti k'ayal_, “I see your cup.”

_Nalma ke kulma_ names the inclusive category parent, mother or father. In kin expressions the pair names that relationship, not a requirement that two parents are present. _Nalbal kil ts'ombal kil nalma ke kulma_ is a cousin, a child of a sibling of a parent. _Nalbal cham kil ts'ombal_ and _nalbal ishal kil ts'ombal_ are nephew and niece. If people in a discussion could be confused, use the actual parent or sibling's name in place of the category. _Ashbal_ is a spouse; _ashshubal_ specifically a surviving spouse after the other spouse's death. Merely being separated, shaq'al, does not make someone widowed. _Nalshubal_ is an orphan.

Nouns keep their dictionary form. A preceding number gives an exact count: _q'o ch'ekbal_, two people; _lishe shil'ik_, three cups. A following quantity gives an unnumbered group: _ch'ekbal tsal_, many people; _shil'ik kish_, some cups; _ch'ekbal kesh_, all the people under discussion. No plural ending is required. The head words in _p'ishum ts'il_, finger, and _shilakum ts'il_, toe, remain distinct: the first belongs to the hand, the second to the foot. _P'ishum nalum_ is the palm of the hand; no tree is meant.

### Places and movement

A location begins with _ka_: _ni ka sh'ulum k'alish_, “I am at home.” More specific relation words can replace it: _shil'ik ch'ikal sh'ulum k'alish_, “The cup is inside the house”; _shelem ts'ik shikmah k'alish_, “The bird is above the tree”; _ch'ekbal ch'al ts'anul k'alish_, “The person is under the roof.” _Ts'ik_ retains its established broader sense above or outside; _ts'ikal_ specifically says outside and _ch'ikal_ inside. _Ch'al_ can mean beneath or within a sheltering whole; these more specific words remove uncertainty.

_Chi' k'alish_ can point out “This exists,” while _sha ch'i k'alish_ says “It is here”: the final catch distinguishes _chi'_, this, from _ch'i_, here. _Ts'i_ means there. A destination follows _ch'ul_, a source _na_: _ni ch'ul ha'nal ts'akun_, “I go toward the river”; _ni na sh'ulum ch'ulun_, “I come from the house.” _Ch'ikal q'o_ gives between two stated things: _shil'ik ch'ikal q'o ha'tan ke lu'she k'alish_, “The cup is between the bowl and the pot.” _Ch'ikal kesh_ gives among a group.

Spatial _k'ayumal_, in front, and _ch'upumal_, behind, do not mean earlier and later. _P'ishil_ and _p'ishulash_ name left and right as directions. _Ts'en ch'ulun_, “the sun comes,” conventionally names east in a direction context and dawn in a time context. _Ts'en ishan_, “the sun sleeps,” similarly names west or dusk. _Nukal_ is north and _toshal_ south. A direction name does not identify another culture's people or extend Kì'ì'chek to the continent's northern language communities.

### Time, event shape and quantities

A time phrase before the subject frames the clause: _ts'ena na'ish ni ne' ts'ik'an_, “Yesterday I drank water”; _ts'ena ch'ush ni ch'ul ha'nal ts'akun_, “Tomorrow I go toward the river.” _Ch'ish_ says now, _ts'ish_ then; _na'ish_ orders events before a time and _ch'ush_ after it. _Ts'enal_ is time, _ts'enik_ a moment, _ts'ena_ a day and _p'uqal_ a night. The noun _ts'en_ keeps its sun and solar-year senses, while _ish'uqal_ names the moon itself; the existing _ts'uqal_ remains moonlight and the lunar count.

No aspect ending is needed. _Ni ts'amesh nal'un_ says “I have already eaten”; _ni ts'anesh nal'un_, “I am still eating.” _Ni sh'ek nal'un_ says “I eat again.” _Ni shu sh'ekish nal'un_ means “I have not eaten yet.” Context supplies the relevant time, and an explicit day or moment can make it precise. A noun with _ts'enalik ch'akal_ lasts a long time; _ish'lanik_ describes spatial length. _Ts'enal tq'an_ marks the time until a boundary, and _ts'enal na_ the time since a stated starting point. These are whole relation groups: _ni ts'enal tq'an ts'ena ch'ush ts'anun_, “I wait until tomorrow.”

Counting remains base twenty. _Olek' lishe_ is thirteen; _q'o ts'ob lishe_ is forty-three. Multiply a named scale by the number before it, then add lower places in descending order: _lishe pel'ush ts'ishe ts'ob p'o_ is 1,325. A single unmultiplied _ts'ob_ followed by units can name twenty and those units: _ts'ob q'o_ is twenty-two. _P'o ts'ob_ gives one hundred, and _q'o pel'ush olek' ts'ob_ one thousand. _Ts'amal_ is zero, a real empty place rather than an omitted spoken digit. The place-unit word _k'aqil_ does not replace the ordinary number _pe'_, one.

Add _ts'ek_ after a complete cardinal to give its position: _pe' ts'ek_, first; _olek' pe' ts'ek_, eleventh; _ts'ob q'o ts'ek_, twenty-second. This applies to later ordinals without a new list of number words. _Q'o p'ek_ is one of two equal divisions, half; _mushe p'ek_ is one of four, a quarter. For more than one share, state the numerator with the portion noun: _lishe p'ekel kil mushe p'ek_, three portions of a quarter, or three quarters. _Pe' pe'_ distributes one by one; _kesh pe' pe'_ says every member. _Shu kish_ answers none, whereas _ts'amal_ is the numeral zero.

_Tsash_ gives more, _tsish_ less and _ts'ash_ enough for the relevant purpose. _P'ekik_ is equal. _Ha'nal ch'akal tsash na ts'ashal tsi' k'alish_ means “The river is bigger than that”: the standard follows the whole group _na ts'ashal_. _Nal'esh tsash_ means better, and _nal'esh tsash kesh_ best in the comparison set. _Kul'ukal tsil_, light in weight, does not describe color; _k'inishik p'il_ explicitly means light in color. _Tsal tq'an ts'ikal_ says too much, much beyond the limit; _tsil shu ts'ash_, too little, an insufficient small quantity.

### Questions, denials and the scope of a claim

A question word takes the place of the missing information: _ch'ib ne' ts'ik'an_, “Who drinks water?”; _ti ch'ik k'ayal_, “What do you see?”; _ti ch'ika ts'akun_, “Where do you go?” _Kil ch'ib_ asks whose, _ch'ul ch'ib_ to whom, _na ch'ika_ from where and _ch'ul ch'ikul_ for what purpose. _Ti ch'itsal shil'ik ha'kan_ asks “How many cups do you have?” Here the quantity question occupies the same preceding position as a numeral. The same _ch'itsal_ asks how much of a substance.

A final _chi_ makes a yes/no question: _ti ne' ts'ik'an chi_, “Do you drink water?” Answer _ts'e_, yes, or _shuk_, no. _Chi sh'ek_ asks for clarification or a repeat. The catch matters: _chi_ asks whether, _chi'_ points to this, and _ch'i_ locates here. The familiar punctuation in these transcribed examples is an aid to the reader; the question is carried by its words, without claiming that a reader's question mark is a native glyph.

_Shu_ is the negative, spoken as one syllable. Place it directly before the predicate it denies: _ni shu nal'un_, “I do not eat”; _ne' shu ha'kan k'alish_, “The water is not cold.” Before a participant or quantity it denies that group: _shu ch'ekbal kish_, no one. With a verb group it denies the group as a whole. To deny only one of two acts, state separate clauses. _Shu mah'ik_ denies an obligation; it does not prohibit the act. The prohibition word _shu'ik_ positively says must not.

_Ts'ekel_ is truth, a claim's agreement with reality. _Ish'tsal_ is certainty, the speaker's being sure. _Kul'ushal_ is confidence in ability or expected success, and _ts'ushal_ trust in another's reliability. _Ni ish'tsal ha'kan_ says “I feel certain,” without proving the claim true. _Ch'umel shu ts'ekal_ is a false statement that may be an honest mistake; _ch'umel p'uqik_, dark speech, conventionally means an intentional lie. _Nalichash_ asserts sincerity, while _na k'ayel_ reports apparent evidence and _na ch'umel_ reported speech. _Ish'umik shi ch'ulun_ means “Perhaps that person comes.” None of these qualifications silently turns uncertainty into falsehood.

### Connections, permission and quoted speech

_Ke_ joins people or clauses, _p'ekash_ offers alternatives and _shak_ introduces a contrast. _K'ulik_ introduces a reason: _ni ka sh'ulum k'alish k'ulik ne'chan ch'ekun_, “I am at home because rain happens.” A condition begins with _ch'esh_ and its consequence with _ts'esh_: _ch'esh ne'chan ch'ekun, ts'esh ni ka sh'ulum k'alish_, “If it rains, then I am at home.” _Ch'esh shu_ means unless, if not; _shaq'ash_ introduces the other case. _Ch'ul k'ul_ gives a purpose: _ni ch'ul ha'nal ts'akun ch'ul k'ulik ni ne' ts'ik'an_, “I go to the river in order to drink water.” Repeat the subject in a full linked clause, especially when participants change.

A modal stands before its verb, after the object or place phrase: _ni ne' kul'ik ts'ik'an_, “I can drink water,” states ability; _ni ts'omi ts'akun_, “I may go,” states permission; _ni mah'ik ts'akun_, “I must go,” states obligation; _ni shu'ik ts'akun_, “I must not go,” states prohibition. _Ni shu kul'ik ts'akun_ says I cannot go; _ni shu mah'ik ts'akun_ says I am not required to go. _Ni ish'umik ch'ekik ts'akun_ says “I might go,” an event's possibility, not permission. _Nal'esh ch'ikan_ before a following action recommends it as something one should do: _ni nal'esh ch'ikan ts'anun_, “I should wait.” These are a few ordinary particles and recorded groups, not a person or mood paradigm.

Quoted speech keeps its complete sentence order. In common transcription a writer can set it after the speech clause with the reader's quotation marks: _shi ch'uman: “Ni ch'ulun.”_ means “That person says: ‘I come.'” The quotation's _ni_ refers to the quoted speaker. For a plain indirect report, name the speaker, use _ch'uman_, and then give the full claim with explicit participants: _shi ch'uman: shi ch'ulun_, “That person says that they come.” The transcription separates the clauses; this is not a newly invented native punctuation system. When ambiguity matters, repeat the person's name rather than relying on successive _shi_.

### Courtesy, affection and performance

An ordinary request uses the bare verb with the addressee understood: _k'ayun_, listen; _ts'anun_, wait. Objects and locations still come before it: _ni kul'iman_, “Help me”; _ni sh'alan_, “Forgive me”; _ch'i ch'ulun_, “Come here.” _P'ekun_ makes a courteous request: _p'ekun ni kul'iman_, “Please help me.” _Ch'ish nal'esh_, good now, greets; _ish'lan nal'esh_, good road, takes leave; _ch'ulun nal'esh_ welcomes. These fixed courtesy expressions keep their conventional meanings rather than requiring the listener to reconstruct a full clause. _Ch'imal ti_ thanks the listener, and _ch'imal ni ke ti_ accepts thanks. _Ni nal'ukel ha'kan_ expresses regret, “I am sorry.”

For conversation repair, _ni ish'ekan_ says “I understand,” and _ni shu ish'ekan_ “I do not understand.” _Ti ch'ik ish'antan_ asks “What do you mean?”; _ti ch'ishan ch'uman_ asks “How do you say…?” with the intended thing supplied by context or a pointing gesture. _K'elal kil chi' ch'ik k'alish_ asks “What is this called?” or literally “What is the name of this?” _Ts'ekal chi_ expresses surprise or asks “Really?” The four loves are separate nouns: _ch'ashal_ romantic love, _ts'omashal_ affectionate friendship, _nalashal_ family love and _keshashal_ selfless love extended without kinship or repayment. _Ch'ashul_ is lust. _Ts'omek_ names companionship, the experience of being with a companion, rather than treating it as another love. _Ni ch'ul ti ch'ashal ha'kan_ says “I feel romantic love for you”; replacing that noun with _ts'omashal_ gives affectionate friendship. Neither phrase silently asserts sexual desire.

Verse and formal performance can use these same invariant clauses, repetitions and explicit parallel noun groups. Keep the subject or relationship explicit when it is needed for meaning. Ceremonial phrase rises and deliberate pauses can shape delivery, but leave the written words and their lexical catches intact. New verse should be written from the recorded free words and usable constructions; these examples do not translate or replace existing poems.

### Ordinary dictionary

The entries below give free words and complete usable expressions. Their classes describe the expression in use; a noun phrase does not become a verb merely because its translated gloss contains an action. Conventional idioms retain the meanings stated in their entries. The semantic fields above keep their established vocabulary as well.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss"
FROM words
WHERE language = 'thalorna-note-skill-kiichek' AND field = 'Everyday speech'
ORDER BY position
```

## Script and Literacy

Kì'ì'chek writing—[[skill-chlxplmscrpt|Ch'alish P'ilam]], "the glyphs of Ch'alish", after [[lore-ixilanchalixdty|Ish'ilan Ch'alish]], the goddess whom tradition credits with composing the first codex—records **meaning, not speech**. Each glyph is a concept, and two or three glyphs together make a further concept, the first usually the head and those after it modifying it, as Kì'ì'chek puts adjectives after the noun. A text says what happened or what was meant. Nobody in it is quoted exactly and grammar is never written out; an ending such as _-ok_ or _-bal_ is a sound that a glyph may write but that context usually supplies. The script has no spelling. Every spoken sound is written in the roman transcription on this page, which is what lets a reader say a word.

Where the script does write sounds, as in a name, it uses syllable signs. A closing consonant takes a syllable whose vowel is silent, usually an echo of the vowel before it: _Ch'akul_ is _cha-ku-lu_. A catch is left to the reader.

Key script features:

Glyphs
: Signs for concepts (water, jaguar, maize, sky), combined two or three at a time into further concepts

Syllable signs
: Signs that write a sound, used for names and for the endings a scribe wants fixed

Common hand
: Simple signs built from a few strokes, each filling an undrawn square cell and set in columns two signs wide. A row of two reads left to right, then the next row down, then the next column. A miner writes in chalk on a shaft wall, a carpenter in chalk on a slate or wooden palette, a merchant with a stylus on bark paper, and a scribe with brush or pen on vellum, where the hand becomes calligraphy

Ceremonial hand
: Every sign drawn as its own picture inside a drawn box, on temple walls, monuments, pyramids and posts around a village common. It shares its readings with the common hand and is not an elaboration of it

Alongside the glyphs runs a second system entirely: the [[skill-ktzlcrdscrpt|K'otsel]], knotted cord records in colored thread, carrying tribute tallies, census and the day-counts, tied and read only by the priestly scribes.

Literacy is a sliding scale. Almost everyone knows the 24 core glyphs and a few more specific to their trade. Many people know a good number of two-glyph compounds and a couple of three-glyph ones. Scribes know the most: four- and five-glyph compounds, the lesser-known glyphs and the sound of every glyph, so reading by sound is a scribal skill. Priests know fewer glyphs than scribes but all the sacred glyphs, which even scribes may not. The northern nations do not use the script or the language, and Kì'ìch'chik scribes write about them as foreigners. K'otsel records numbers, positions and conventional messages; it is not a writing of arbitrary spoken sentences. The [[skill-chlxplmscrpt|script note]] gives the core glyphs, the hands and their surfaces.

## Historical Development

Kì'ì'chek emerged in the earliest Kì'ìch'chik settlements, before their calendar and its astronomical mathematics were worked out. Over millennia it took in words for watching the sky, for building and for ritual, while its core structure stayed the same.

Formal speech and the sacred texts keep older verb forms and syllable patterns that everyday conversation has dropped. The Kì'ìch'chik keep them out of reverence for what their ancestors knew.

## Regional Dialects

The Kì'ìch'chik city-states share one language, with mutually intelligible local dialects. The temples and their shared religion hold the dialects together, and so does the traffic along the roads between the city-states. The northern Indigenous nations are outside Kì'ìch'chik culture and this language community; their languages are distinct and are not Kì'ìch'chik dialects.

## Sample Phrases

_Ish'bal ch'alish ts'ik ts'en k'alish_
: “The sacred jaguar is above the sun.” A blessing stated as a complete ordinary clause.

_Ni kesh ch'ul kul'qat pu'tal_
: “We climb toward the sacred peak.”

_Ha'nal ts'uma ne'ok k'alish_
: “The misty river is flowing.”

_Ts'ena na'ish ni ne' ts'ik'an_
: “Yesterday I drank water.”

_Ni ch'ul ti ts'omashal ha'kan_
: “I feel friendship toward you.” Literally, “I have affectionate friendship toward you.”

## Related Languages

Kì'ì'chek stands in **complete isolation** on Thalorna: no other language shares its grammar, its sounds or its roots. Whether the isolation comes from an old separation (a diaspora of its own) or only from the great age of the language and the Kì'ìch'chik civilization is an open question.

Kì'ì'chek and the other languages of Thalorna borrow little from each other. A few names of Kì'ìch'chik goods have reached the maritime pidgins (e.g., _ch'ishal_—the bitter bean drink), and Kì'ì'chek speakers take pride in keeping foreign words out of their own tongue.

## Naming Traditions

### Structure and Convention

Kì'ìch'chik names are **compound forms without gender distinction**—a person's name is equally valid regardless of sex. A name is often a short statement of a quality, a deed or the circumstances of a birth.

### Components

1. **Primary element**: A descriptor, animal, natural force, or deity name (e.g., K'ushi, Tsul, Ts'ultel, Ish'bal)
2. **Secondary element**: Modifies or completes the meaning (e.g., Ne'ok, Ts'alam, Ne')
3. **Tertiary element** (optional): For high-ranking individuals or complex biographical claims (e.g., Ch'akul Ts'ultel Ish'bal Tsul)

Names with three or more elements signal importance: nobility, priesthood or great deeds. Commoners typically carry two-element names.

### Philosophical Naming

A name can record a circumstance of a life. A child born during floods might be named _Ne' Ishkul_ ("water within the lake") to mark the auspicious conjunction. A warrior who survived wounds might be renamed _Tsul Ne'ok_ ("strength flows") to mark that survival.

### Titles and Honorifics

Titles are appended to names, not fused:

_Q'emulmah_
: "Overlord" (ruler of a city-state)

_Ha'nalmah_
: "Landholder" (chief of a district)

_Ts'omalil_
: "One Who Belongs" (full citizen)

### House Names

A name of three or more elements is too long for the household, and the Kì'ìch'chik shorten it by taking its _first element whole_. The first element is the first name-word of the compound, spoken exactly as it stands in the full name, glottal stops included: it is never clipped to a syllable, never given an ending, and never replaced by a pet name, because each element is already a word with its own meaning. That short form is the _house name_.

- _Ch'akul Ts'ultel Ish'bal Tsul_ is _Ch'akul_ at home.
- _Ish'bal Ts'omalil K'inish_ is _Ish'bal_. A connector such as _Ts'omalil_ is never the house name, even where it stands second.
- _Shak'nal Mah'alil Shilan_ is _Shak'nal_. _Mah'alil_ is a rank word, and no title or rank word is ever the house name.
- _Ne' Ishkul_ and _Tsul Ne'ok_ have no house name. A two-element name is short already and is spoken whole by everyone.

The house name follows rank. Kin, the household and people of equal standing use it, and so does anyone of higher standing speaking to someone below. Someone of lower standing never does: a farmer addresses a lord by the full name, a priest of lesser grade addresses a hierarch by the full name, and a title is always appended to the full name and never to the house name. The full name is also the only name in the record. The K'otsel census cords and the Ch'alish P'ilam glyphs carry the full compound, and a house name is never knotted or written.

## Name Lists

### Names

Any name suits anyone. Each is built by the structure under Naming Traditions.

- Ne' Ishkul
- Tsul Ne'ok
- K'ushi Ts'alam
- Ts'ultel Ne'
- Ish'bal Q'aptel
- Ch'akul Ishtem
- Shelem Ne'ok
- Nelush Ts'alam
- P'enqal Ish
- Q'emul Puq'em
- K'ankul Ne'
- Toshel Ishkul
- Ch'alish Ne'ok
- Ish'bal Ts'alam
- Ishkul Q'aptel
- Tsul Ishtem
- Ne' Ts'alam
- K'ushi Ne'ok Tsul
- Ts'ultel Ts'alam Ish'bal
- Ch'akul Ne' Shelem
- Shelem Q'aptel Q'emul
- Nelush Ishkul K'ushi
- Q'emul Ts'alam Ts'ultel
- K'ankul Ne'ok Ish'bal
- Toshel Ish Tsul
- P'enqal Puq'em Shelem

## External References

- [[skill-kiichek#lexicon|Kì'ì'chek Lexicon]] (every word, the endings that build new ones, and the register of names)
- Historical records of Kì'ìch'chik city-states
- Astronomical texts encoding calendar mathematics in Kì'ì'chek

## Lexicon and Naming Reference

The sections below are the full reference—the phonetic and naming rules, and the
working vocabulary.

## Phonetic Rules

Syllables
: Kì'ìch'chik words are typically 2-4 syllables, with occasional longer words for important concepts.

Consonants
: Common consonants include:

    Glottal stops
    : `'`

    Hard sounds
    : `k`, `t`, `p`, `q`

    Soft sounds
    : `s`, `ts`, `sh`, `ch`, `l`

Vowels
: The five vowels (a, e, i, o, u) are pronounced clearly.

Stress
: Stress generally falls on the second-to-last syllable unless otherwise specified.

## Naming Rules

1.  **Structure**:
    - Names often follow a descriptive phrase format: _noun + verb + descriptor_, e.g., “Jaguar prowls beneath the moon.”

2.  **House Names**:
    - A formal name of three or more elements is shortened for informal use to its first element, whole, as set out under House Names above; a two-element name is not shortened.

3.  **Titles**:
    - Titles are appended to names to denote rank or role, e.g., _Q'emulmah_ (Overlord), _Ha'nalmah_ (Landholder).

4.  **Connector Words**:
    - **Member of Tribe**: _Ts'omalil_ (“One Who Belongs”).
    - **Leader of Tribe**: _Mah'alil_ (“Lord of the Tribe”).
    - **Tq'an**
      - **Meaning**: _Edge, boundary, or connection_
      - **Usage**: Often used to describe a transitional or liminal state, such as the edge of a natural feature (e.g., horizon, riverbank, or dawn) or the point of connection between two elements. It can imply a sense of joining or being on the verge of something.
    - **Ch'al**
      - **Meaning**: _Beneath, under, or within_
      - **Usage**: Commonly appears in phrases that describe something located under or within a larger feature, such as beneath the moonlight, under a tree, or within sacred waters. It suggests immersion, protection, or positioning relative to something overarching.
    - **Ts'ik**
      - **Usage**: Represents something elevated, external, or outside of an encompassing space.
      - **Examples**:
        - _Ts'ik k'inish_ ("Above the sunlight")
        - _Ts'ik ha'nal_ ("Outside the river")
    - **Shaq'al**
      - **Usage**: Indicates disconnection, separation, or being apart from something.
      - **Examples**:
        - _Shaq'al shik'tel_ ("Separate from the sacred grove")
        - _Shaq'al k'inish_ ("Disconnected from the sunlight")

## Reference Grammar

### Sentence Structure

Basic Word Order
: Subject-Object-Verb (SOV)

    Example
    : _Ish'ik ha'nal nal'un_ (“The lagoon eats the river”)

Modifiers
: Adjectives follow nouns, adverbs precede verbs.

    Example
    : _Ha'nal ts'uma ts'akun_ (“The misty river goes”)

## Vocabulary

### Verbs

Ts'akun
: To go

Ishan
: To sleep

K'alish
: To be

Ha'kan
: To have

Ts'ukal
: To want

Ch'upan
: To work

Ts'ulam
: To play

K'ayal
: To see

Nal'un
: To eat

Ts'ik'an
: To drink

Ch'umun
: To speak

P'iqal
: To build

Shilan
: To walk

Ha'tsul
: To swim

Ishkan
: To think

Ts'anum
: To rest

Nal'ik'an
: To dream

Pu'tal
: To climb

K'ai'an
: To hear

Ch'upalum
: To carry

### Nouns

Pakul
: Table

Ch'ishum
: Chair

Ts'uku
: Pillow

Ha'tan
: Bowl

Shil'ik
: Cup

Ts'anul
: Roof

Shots'em
: Door

Ts'iqal
: Blanket

Nal'ish
: Spoon

K'ulqat
: Knife

Ts'opil
: Basket

Pu'chal
: Bed

Ish'lan
: Path/Trail

Lu'she
: Pot

K'ayish
: Firewood

Ha'kin
: Mirror

Ts'alish
: Window

Pik'al
: Plate

Shilum
: Stool

Ha'mal
: Bucket

P'ilam
: Glyph

Shok'al
: War, a campaign

K'ayik
: Flame

Kulal
: Seat (of a lord, and so of the city he rules from)

### Adjectives

#### Size and Shape

Ch'akal—Big, large; Ts'ulun—Small, tiny; Pukun—Round; Ts'okil—Sharp; Nalum—Flat; Kul'uk—Tall; Shi'tan—Short

#### Color

K'anul—Golden; Ishchek—Silver; Ts'umul—Red; Shilik—Blue; Ha'nak—Green; Ch'upul—White; P'uqan—Black

#### Texture

P'ikun—Soft; Ch'ukun—Rough; Ts'elun—Smooth; Nalish—Sticky; Kulish—Hard

#### Temperature

Ha'kan—Cold; K'ayich—Hot; Ts'ikul—Warm; Ts'umaq—Cool

#### Quality

Ish'alil—Beautiful; Ts'upal—Ugly; Ch'alish—Sacred, holy; Nalich—Pure; Ha'ikil—Dirty; Kul'iq—Strong; Pu'uch—Weak

#### Emotions

Ts'ikan—Happy; Ch'atal—Sad; K'aichun—Angry; Nal'al—Calm; Ha'mal—Fearful

#### State

Ts'ik'al—Sick; Nal'in—Healthy; Pu'chal—Full; Ts'alun—Empty; Kul'al—Alive; Ts'uqil—Dead

### Structure of the Kì'ìch'chik Numerical System

Base Numbers (1–19)
: The numbers from one to ten are single words; eleven to nineteen are _olek'_ (ten) followed by the unit, as two words.

Multiples of 20
: Numbers from 20 onward are combinations of multiples of 20, with separate terms for higher powers of 20:

    K'aqil
    : 1 (20⁰)

    Ts'ob
    : 20 (20¹)

    Pel'ush
    : 400 (20²)

    Q'umpel
    : 8,000 (20³)

    Sholemash
    : 160,000 (20⁴) Higher powers follow similar patterns, though rarely used in daily life.

Positional Representation
: Each place represents a power of 20, with the first position for units, the second for 20s, the third for 400s, and so on.

### Kì'ìch'chik Numbers and Words

#### Base Numbers (1–19):

Pe'
: 1

Q'o
: 2

Lishe
: 3

Mushe
: 4

P'o
: 5

Ts'ishe
: 6

Nuq'el
: 7

Q'ishe
: 8

Pek'ash
: 9

Olek'
: 10

Olek' Pe'
: 11

Olek' Q'o
: 12

Olek' Lishe
: 13

Olek' Mushe
: 14

Olek' P'o
: 15

Olek' Ts'ishe
: 16

Olek' Nuq'el
: 17

Olek' Q'ishe
: 18

Olek' Pek'ash
: 19

#### Higher Multiples:

K'aqil
: Unit

Ts'ob
: 20

Pel'ush
: 400

Q'umpel
: 8,000

Sholemash
: 160,000

#### Combining Numbers

Numbers are expressed hierarchically, starting from the highest value and descending to the lowest:

Example
: 1,325 = 3 × 400 + 6 × 20 + 5

- Lishe Pel'ush = 3 × 400 (three Pel'ushes)
- Ts'ishe Ts'ob = 6 × 20 (six Ts'obs)
- P'o = 5 Full Expression: _Lishe Pel'ush Ts'ishe Ts'ob P'o_

Example
: 57,724 = 7 × 8,000 + 4 × 400 + 6 × 20 + 4

- Nuq'el Q'umpel = 7 × 8,000 (seven Q'umpels)
- Mushe Pel'ush = 4 × 400 (four Pel'ushes)
- Ts'ishe Ts'ob = 6 × 20 (six Ts'obs)
- Mushe = 4 Full Expression: _Nuq'el Q'umpel Mushe Pel'ush Ts'ishe Ts'ob Mushe_

#### Zero

The concept of zero, critical in Kì'ìch'chik mathematics, is expressed as **Ts'amal** (“Shell” or “Empty”), reflecting its original representation.

### Natural Features

1.  **Ne'** - Water

2.  **Ha'nal** - River

3.  **Shik'ul** - Lake

4.  **Ts'alu** - Stream

5.  **K'ukut** - Delta

6.  **Ish'ik** - Lagoon

7.  **Ch'uqil** - Sacred Pool

8.  **Nal'ik** - Spring

9.  **Ts'aqa** - Cascade/Waterfall

10. **Ilkan** - Shore

11. **No'tun** - Mountain Range

12. **K'atal** - Volcano

13. **Ch'imik** - Hill

14. **Ts'okil** - Cliff

15. **Ts'uqan** - Ravine

16. **Kul'qat** - Sacred Peak

17. **Pu'uts** - Mesa

18. **Shi'lan** - Lowlands

19. **Ts'amik** - Plateau

20. **Ne'ts'ik** - Island (_ne'_ water + _ts'ik_ above: what stands above the water)

### Flora

1.  **Pakum** - Sun Blossom

2.  **Ish'mel** - Moon Bloom

3.  **K'anish** - Golden Flower

4.  **Shilto** - Ghost Orchid

5.  **Ts'ikil** - Jungle Lily

6.  **K'ayul** - Thunderbloom

7.  **Nal'ik** - Spirit Petal

8.  **Ch'utem** - Red Thorn

9.  **Shaq'ik** - Water Blossom

10. **Ts'uma** - Mistflower

### Fauna

1.  **Ish'bal** - Jaguar

2.  **Shak'nal** - Eagle

3.  **No'kin** - Bear

4.  **Ts'okum** - Coyote

5.  **Ts'amuk** - Crocodile

6.  **Ch'akun** - Serpent

7.  **Pik'ik** - Owl

8.  **Ha'ik** - River Otter

9.  **Shi'tal** - Frog

10. **No'bal** - Lion

11. **Ts'ilil** - Swallow

### Celestial and Spiritual Concepts

1.  **K'inish** - Sunlight

2.  **Ts'uqal** - Moonlight

3.  **Ish'ilan** - Star

4.  **Ha'maq** - Rainbow

5.  **Shil'kaq** - Comet

6.  **Ch'umal** - Wind Spirit

7.  **Ts'anish** - Eclipse

8.  **P'uqil** - Thundercloud

9.  **K'aicha** - Lightning

10. **Ts'umaq** - Night Sky

11. **K'inish'ilan** - The bright star seen only at the edges of the day, before sunrise or after sunset (_k'inish_ sunlight + _ish'ilan_ star)

12. **Ch'al Ts'umaq** - The underworld (_ch'al_ beneath + _ts'umaq_ night sky)

### Sacred Concepts

1.  **Ish'kanmah** - Golden Noblewoman

2.  **Shik'tel** - Ancient Tree/Sacred Grove

3.  [K'ayik Kul'al]{.name data-type="lore/custom"} - The Living Flame: the rite that kindles every hearth anew from one fire when the Ts'en and Tq'an counts come back into phase (_k'ayik_ flame + _kul'al_ alive)

4.  **Member of Tribe**:
    - **Kì'ì'chek**: _Ts'omalil_ (_ts'om_ = connection or belonging, _alil_ = of the group)

    - **Meaning**: "One Who Belongs"

    - **Example**: _Ish'bal Ts'omalil K'inish_ ("Jaguar of the Tribe of the Sun")

5.  **Leader of Tribe**:
    - **Kì'ì'chek**: _Mah'alil_ (_mah_ = lord, _alil_ = of the group)

    - **Meaning**: "Lord of the Tribe"

    - **Example**: _Shak'nal Mah'alil Shilan_ ("Eagle, Leader of the Tribe of the Plains")

### Titles

1.  **Overlord**:
    - **Kì'ì'chek**: _Q'emulmah_ (_q'emul_ = supreme, _mah_ = lord)
    - **Meaning**: "Supreme Lord"

2.  **King**:
    - **Kì'ì'chek**: _Ts'enmah_ (_ts'en_ = sun, _mah_ = lord)
    - **Meaning**: "Lord of the Sun"

3.  **Prince**:
    - **Kì'ì'chek**: _Ts'enilbal_ (_ts'en_ = sun, _ilbal_ = shining one)
    - **Meaning**: "Heir to the Sun"

4.  **Knight**:
    - **Kì'ì'chek**: _Ts'omilbal_ (_ts'om_ = bond, _-il_ = of it, _bal_ = servant)
    - **Meaning**: "Servant of the Bond"

5.  **Lady**:
    - **Kì'ì'chek**: _Ish'kanmah_ (_ish'kan_ = golden, _mah_ = lord)
    - **Meaning**: "Golden Noblewoman"

6.  **Landholder**:
    - **Kì'ì'chek**: _Ha'nalmah_ (_ha'nal_ = land or river, _mah_ = lord)
    - **Meaning**: "Lord of the Land"

7.  **Guildsman**:
    - **Kì'ì'chek**: _P'ik'ulbal_ (_p'ik'ul_ = craft or trade, _bal_ = servant)
    - **Meaning**: "Keeper of the Craft"

8.  **Freeman**:
    - **Kì'ì'chek**: _Nal'ikbal_ (_nal'ik_ = free, _bal_ = person)
    - **Meaning**: "Independent One"

9.  **Serf**:
    - **Kì'ì'chek**: _Ch'ulmaqbal_ (_ch'ulmaq_ = bound, _bal_ = person)
    - **Meaning**: "Bound One"

10. **Slave**:
    - **Kì'ì'chek**: _Ts'ik'ibal_ (_ts'ik'i_ = shadow, _bal_ = person)
    - **Meaning**: "Shadowed One"

11. **Noble Lord**:
    - **Kì'ì'chek**: _K'anulmah_ (_k'anul_ = golden, _mah_ = lord)
    - **Meaning**: "Golden Lord," a noble of a city's court

12. **Subordinate Lord**:
    - **Kì'ì'chek**: _Kulmah_ (_kul-_ = seat, _mah_ = lord)
    - **Meaning**: "Lord of a Seat," who holds a lesser center for the Ts'enmah

13. **Sun-Priest**:
    - **Kì'ì'chek**: _Ts'enbal_ (_ts'en_ = sun, _bal_ = servant)
    - **Meaning**: "Servant of the Sun," keeper of the count of days

14. **Scribe**:
    - **Kì'ì'chek**: _P'ilambal_ (_p'ilam_ = glyph, _bal_ = servant)
    - **Meaning**: "Servant of the Glyphs"

15. **War-Leader**:
    - **Kì'ì'chek**: _Shok'almah_ (_shok'al_ = war, _mah_ = lord)
    - **Meaning**: "Lord of the War," named for one campaign

16. **Herald**:
    - **Kì'ì'chek**: _Ch'umts'om_ (_ch'um_ = to speak, _ts'om_ = connection)
    - **Meaning**: "The Speaking Link," who carries a lord's word

17. **Master Merchant**:
    - **Kì'ì'chek**: _P'ik'ulmah_ (_p'ik'ul_ = craft or trade, _mah_ = lord)
    - **Meaning**: "Lord of the Trade"

## Kì'ì'chek Lexicon {#lexicon}

A scribe of [[affiliation-ixilankul|Ish'ilankul]] learns two things before a single glyph: the counts, and the endings. A word in Kì'ì'chek names a thing, and an ending says who stands toward it: _p'ilam_ is a glyph, and the _p'ilambal_ is the one who serves the glyphs; _ts'en_ is the sun, the _ts'enmah_ is the lord who rules under it, and the _ts'enbal_ is the priest who keeps its count. The same handful of endings make every title in a Kì'ìch'chik court, so a ruler's whole household can be read from its titles alone.

This page is the word-hoard of the [[place-kiichchik|Kì'ìch'chik]] city-states: the words the language note uses, what each ending makes of them, the rules a new word is built by, and the register of every name the setting gives to the continent's realms, gods, rites and scripts.

The sound of Kì'ì'chek is percussive. An apostrophe is a separately sounded catch in the throat, a glottal stop, including after an ordinary consonant: _k'ayik_, _ne'_, _ish'bal_. Stress falls on the second-last syllable, and the five vowels never glide into one another.

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited: a noun bare, a verb bare. A form that closes on a hyphen is a bound stem, which never stands alone. A word made of smaller parts names the pieces the form is made of, joined by `+`, and the form is exactly what they make.

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-kiichek'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide; see [[doc-prnncthlrn|Pronouncing Thalorna]].

### Word edges

A word opens on a vowel, on a single consonant or on the pair below, and closes on a vowel or on one of the consonants below. A bound stem, written with a closing hyphen, closes on anything.

```sql
SELECT CASE edge WHEN 'openCluster' THEN 'Pairs that may open a word' WHEN 'closeConsonant' THEN 'Consonants that close a word' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-kiichek' ORDER BY position
```

### Clusters

```sql
SELECT 'Most consonants together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-kiichek'
```

## Building words {#building-words}

Two moves make every built word on this page. **A compound** sets two words side by side, the first naming what the second is about: _ne'_ water and _ts'ik_ above make _ne'ts'ik_, an island, what stands above the water. **An ending on a word** says what part the word plays, and the endings stand below. A title takes its ending last, so _ts'en_ with _-il_ and then _-bal_ is _ts'enilbal_, the prince, the one who serves what belongs to the sun.

### Suffixes

```sql
SELECT '`' || form || '`' AS "Suffix", attaches AS "Stem", gloss AS "Makes", coalesce(nullif(array_to_string(list_transform(examples, e -> regexp_replace(e, '^(\S+) > ([^\s,;]+)', '_\1_ > _\2_')), ', '), ''), '—') AS "Example"
FROM affixes
WHERE language = 'thalorna-note-skill-kiichek'
ORDER BY position
```

## Words {#words}

### Sky, sun and the count of days

Four counts run at once, and each has its word: _ts'en_, the sun and its year; _ts'uqal_, the moon; _ish'ilan_, the stars; and _tq'an_, the count of 340 days that is also the word for an edge or a joining. A date is written as the meeting of several counts, and the sixty-eight-year _K'ayik Kul'al_, the Living Flame, falls where _ts'en_ and _tq'an_ come back into phase. Zero, _ts'amal_, is a shell: the empty thing that holds a place.

### Water and land

Water is _ne'_, and the land is named by what water does to it: _ne'ts'ik_, an island, is what stands above the water, and _ne'ok_ is land or a river running with it. The sacred heights are _kul'qat_, the peak a pyramid is built to stand for, and every great road is an _ish'lan_.

### Living things

The great beasts give their names to peoples and realms: the jaguar, _ish'bal_; the eagle, _shak'nal_; the bird, _shelem_; the serpent, _ch'akun_. Flowers carry the light they bloom in, so the sun blossom is _pakum_ and the moon bloom _ish'mel_.

### Rank, temple and court

A title is a word with an ending: _-mah_ makes the lord of a thing and _-bal_ the one who serves it. So the _ts'enmah_ is the Sun Lord and the _ts'enbal_ the priest who keeps his count; the _p'ilambal_ serves the glyphs, the _ch'alishbal_ serves the sacred, and the _ch'umbal_ carries a lord's spoken word along the roads. A people's members are _ts'omalil_, those who belong by the _ts'om_, the bond.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from", coalesce(array_to_string(list_transform(attested, a -> '[[' || a || '|]]'), ', '), '—') AS "Attested"
FROM words
WHERE language = 'thalorna-note-skill-kiichek' AND field = 'Rank, temple and court' AND split_part(class, ' ', 1) IN ('name', 'stem', 'pref')
ORDER BY position
```

### House and hearth

The words of the house are plain nouns, and few of them take endings.

### Doing and being

A verb is cited bare. An adjective follows its noun: _ha'nal ts'uma_, a misty river. Three words here, _nelush_, _toshel_ and _puq'em_, are met mostly in names.

```sql
SELECT form AS "Form", class AS "Class", gloss AS "Gloss", built_text AS "Built from", coalesce(array_to_string(list_transform(attested, a -> '[[' || a || '|]]'), ', '), '—') AS "Attested"
FROM words
WHERE language = 'thalorna-note-skill-kiichek' AND field = 'Doing and being' AND split_part(class, ' ', 1) IN ('name', 'stem', 'pref')
ORDER BY position
```

### Grammar words

Three short words say where a thing stands: _ch'al_ beneath it, _ts'ik_ above it, _shaq'al_ apart from it. The numbers count by twenties. One to ten are single words; eleven to nineteen are _olek'_, ten, followed by the unit as a second word, so _olek' lishe_ is thirteen. Above them stand the powers of twenty: _ts'ob_, _pel'ush_, _q'umpel_ and _sholemash_.

## Making names {#making-names}

**A Kì'ìch'chik person** carries a compound of words, each element a word with its meaning, and the name reads as a short statement: _Ne' Ishkul_, water within the lake; _Tsul Ne'ok_, strength flows. A commoner carries two elements; three or more mark a noble, a priest or a person of great deeds, and such a name is shortened at home to its first element, never to a title or a connector. Titles are appended after the full name and never fused to it.

**A realm or a city** is named as a person is, by words set side by side: _Shelem_, the land of birds; _P'enqal Ch'akal_, the great grassland; _Ish'ilankul_, the seat of the stars, with _-kul_, the seat, closing the name of a city that rules.

**A god** is named by two words, a thing and its quality, and the Itsani faiths carry those names whole: _K'ayik Ch'alish_, the sacred flame; _Ts'en'ul Tq'an_, the sun at the world's edge.

## Scope {#scope}

The register below holds every name of every note of the Kì'ìch'chik lands and their gods. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'folders' THEN 'folder' WHEN 'cultures' THEN 'culture' WHEN 'lore' THEN 'lore' WHEN 'parents' THEN 'parent' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind = 'types' THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-kiichek'
GROUP BY kind ORDER BY CASE kind WHEN 'folders' THEN 0 WHEN 'cultures' THEN 1 WHEN 'lore' THEN 2 WHEN 'parents' THEN 3 WHEN 'addresses' THEN 4 END
```

## Attested names {#attested-names}

Every name the setting gives a place, people, god, rite or script of the Kì'ìch'chik lands, with the note where it is met. A name built from this page shows how; a name the tongue uses that is not built from it shows `—`, and a name in the reader's tongue is listed so that the register is complete.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'kiichek' THEN ', [[' || tongue_language || '|Ki''i''chek Language]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-kiichek' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue",
       coalesce(array_to_string(list_transform(built, x -> '`' || x || '`'), ' + '), '—') AS "Built from"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-kiichek' ORDER BY position
```

## Retired names {#retired-names}

A retired name is one the setting does not write: an Earth word, or a name built on one. Each stands below with the name written in its place, and no page writes it.

```sql
SELECT '`' || form || '`' AS "Retired",
       coalesce(array_to_string(list_transform(instead, x -> '`' || x || '`'), ', '), '—') AS "Written instead",
       why AS "Why"
FROM retired WHERE language = 'thalorna-note-skill-kiichek' ORDER BY position
```
