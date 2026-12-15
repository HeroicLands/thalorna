---
shortcode: tarvenlng
name: {full: Tarveni Language}
type: skill
subType: language
description: "The blunt, expressive tongue of Tarvénia, native to a dozen dialects across its kingdoms and city-states."
tags: []
data:
  roman: "abcdeghiklmnoprstuvwyzABCDEGHIKLMNOPRSTUVWYZáéíóúëÁÉÍÓÚË0123456789"
  core: true
  family: skill-vylarilng
  abbreviation: Tarv.
  classModifiers: [m, f, "n"]
  fields:
    - name: The word given
      holds: "The oath and the contract, the sworn man, the debt of honor, the curse, judgment, penalty, guilt and the witness."
    - name: The company and the trade of arms
      holds: "The company and its captain, the sworn soldier and the comrade, the sword, the spear, the bow and the sling, horse and camp, siege, war and the homecoming."
    - name: The household
      holds: "The household and the holding, the husband, brother and sister, the child, the fosterling, marriage, dowry and will, the house name and the earned name, the guest and the host."
    - name: "Kings, councils and the free city"
      holds: "The kingdom and the king's hall, the council of a free city and its vote, the magistracy, the tax and the tax farmer, the steward, the envoy, the guard and the herald."
    - name: The village and its shrine
      holds: "The village priest and the shrine, the altar, the omen, the hearth fire and the household gods, the soul and the pure."
    - name: The old mountain speech
      holds: "The words the tongue took from the older speech of the mountains: the Mother beneath the later gods, her caves and stones, the dead who walk the roads at night, the hearth and the threshold, the peaks, the weather and the flocks."
    - name: "Land, the high country and the weather"
      holds: "Land, field and harvest, sheep, lakes, valleys, mountains and passes, the wood and the cedar, the seasons, snow, rain, the sun, the moon and the stars, and water."
    - name: "The body, life and death"
      holds: "Blood, wounds and the physician, death and dying, the tomb."
    - name: Coin and trade
      holds: "The merchant, the price, interest and the moneylender, the scale, the warehouse, the coins, wine and salt."
    - name: Craft and the forge
      holds: "The craft, the bench, the apprentice, the forge, the metals, the hammer and the made thing."
    - name: "Speech, song and the learned"
      holds: "Speaking and singing, the speech, the tongue, the letter, the history, wisdom and knowing, magic and the mage, the University."
    - name: "Towns, holdings and the road"
      holds: "The holding and the manor, the town and its square, the arch and the column, water, the cistern and the drain, the bathhouse, the granary and the lamp, stone, brick and the quarry, the hill, the horse fair."
    - name: The coast and the sea
      holds: "The sea, ships, the harbor, oars and sails, islands, storms and pirates."
    - name: Time and the year
      holds: "The month, the morning and the evening, the festival and the reckoning."
    - name: Qualities
      holds: "The words that describe: high and small, free and whole, wise, weighty and enduring, last, white and red."
    - name: "Doing, going and being"
      holds: "The verbs of ordinary speech, cited by the infinitive."
    - name: Numbers and grammar words
      holds: "The numbers, the pronouns, the article and the particles."
    - name: Feelings and personal bonds
      holds: "The passions, the four loves, affection, friendship, trust, doubt and the feelings named in ordinary speech."
  affixes:
    - form: "-i"
      where: "after a consonant"
      gloss: "one from it, of a place"
      attaches: "added"
      examples: ["Ardalis > Ardalisi", "Kávrenath > Kávrenathi", "Threskon > Threskoni"]
    - form: "-n"
      where: "after a vowel"
      gloss: "one from it, of a place"
      attaches: "added"
      examples: ["Lezkora > Lezkoran", "Thórgila > Thórgilan", "Ornetho > Ornethon"]
  words:
    - form: semna
      class: n f
      field: The word given
      gloss: "a contract; above all, a company's contract for its service"
      source: {kind: worn}
    - form: daro
      class: n m
      field: The word given
      gloss: "a sworn man; a soldier under contract"
      source: {kind: inherited, form: dharos}
    - form: tholza
      class: n f
      field: The word given
      gloss: "a vow; a binding laid on oneself alone"
      source: {kind: worn}
    - form: kelmo
      class: n n
      field: The word given
      gloss: "a curse"
      source: {kind: worn, form: kelmaron}
    - form: keltho
      class: adj
      field: The word given
      gloss: "accursed; said of a man who broke his contract"
      source: {kind: worn, form: kelmarthos}
    - form: orhen
      class: n n
      field: The word given
      gloss: "a debt of honor; an insult that must be answered before the same witnesses"
      source: {kind: worn, form: orfenon}
    - form: orhenad
      class: v
      field: The word given
      gloss: "to owe; to stand under a debt of honor"
      source: {kind: inherited, form: orfenathen}
    - form: kuthra
      class: n f
      field: The word given
      gloss: "a penalty; what a broken contract costs"
      source: {kind: worn}
    - form: damla
      class: n f
      field: The word given
      gloss: "guilt; a stain on a company's name"
      source: {kind: worn, form: dhamolis}
    - {form: nazda, class: n f, field: The word given, gloss: "a judgment", source: {kind: worn}}
    - form: nazdo
      class: n m
      field: The word given
      gloss: "a judge"
      source: {kind: inherited, form: nazdos}
    - form: lozo
      class: n m
      field: The word given
      gloss: "a speaker; one who argues another's case"
      source: {kind: inherited, form: lozos}
    - form: thidro
      class: n m
      field: The word given
      gloss: "a keeper of seals; the notary who seals a contract"
      source: {kind: worn, form: thidharos}
    - form: thizaro
      class: n n
      field: The word given
      gloss: "a notary's seal"
      source: {kind: borrowed, language: skill-vylarilng, form: thizaron}
    - form: zamolis
      class: n f
      field: The word given
      gloss: "guilt, as the law writes it"
      source: {kind: borrowed, language: skill-vylarilng, form: zamolis}
    - form: zaro
      class: n m
      field: The word given
      gloss: "a brother sworn to one of the orders"
      source: {kind: borrowed, language: skill-vylarilng, form: zaros}
    - form: nezora
      class: n f
      field: The word given
      gloss: a debt in money
      source: {kind: borrowed, language: skill-vylarilng, form: nezora}
      concept: [debt]
    - form: dakta
      class: n f
      field: The word given
      gloss: "a charter; a grant written and sealed"
      source: {kind: worn, form: dhaktela}
    - form: ventha
      class: n f
      field: The word given
      gloss: "banishment"
      source: {kind: worn, form: wenthodis}
    - form: goitsa
      class: n f
      field: The word given
      gloss: "an oath stone; a standing stone sworn upon, older than any shrine"
      source: {kind: substrate}
    - form: thramo
      class: n m
      field: The company and the trade of arms
      gloss: "a company; a captain and the men sworn to him for a season"
      source: {kind: worn, form: thramezos}
    - form: thramzo
      class: n m
      field: The company and the trade of arms
      gloss: "a soldier of a company"
      source: {kind: worn, form: thramezan}
    - form: thrumar
      class: n m
      field: The company and the trade of arms
      gloss: "a captain; the one a company swears to"
      source: {kind: inherited}
    - form: thrumad
      class: v
      field: The company and the trade of arms
      gloss: to lead
      source: {kind: inherited}
      concept: [lead]
    - form: takzo
      class: n m
      field: The company and the trade of arms
      gloss: "a sergeant"
      source: {kind: worn, form: takezos}
    - form: holvo
      class: n m
      field: The company and the trade of arms
      gloss: "a comrade; one who rides beside another, and is kin for it"
      source: {kind: worn, form: holwethos}
    - form: zumbro
      class: n m
      field: The company and the trade of arms
      gloss: "a helper; a camp follower"
      source: {kind: inherited, form: zumbros}
    - form: kadzo
      class: n n
      field: The company and the trade of arms
      gloss: "a sword"
      source: {kind: worn, form: kadzimon}
    - form: gred
      class: n f
      field: The company and the trade of arms
      gloss: "a spear"
      source: {kind: worn, form: ghretala}
    - form: gaima
      class: n f
      field: The company and the trade of arms
      gloss: "a bow; the crossbow"
      source: {kind: worn}
    - form: lirka
      class: n f
      field: The company and the trade of arms
      gloss: "a sling"
      source: {kind: worn}
    - form: selba
      class: n f
      field: The company and the trade of arms
      gloss: "a breastplate"
      source: {kind: worn}
    - form: gul
      class: n m
      field: The company and the trade of arms
      gloss: "a horseman"
      source: {kind: worn, form: ghulmandos}
    - form: gulma
      class: n f
      field: The company and the trade of arms
      gloss: "a troop of horse"
      source: {kind: worn}
    - form: durga
      class: n f
      field: The company and the trade of arms
      gloss: "a camp"
      source: {kind: worn, form: dhurgalis}
    - form: thurgo
      class: n n
      field: The company and the trade of arms
      gloss: "a siege"
      source: {kind: worn, form: thurgezon}
    - form: gruma
      class: n f
      field: The company and the trade of arms
      gloss: "war"
      source: {kind: worn}
    - form: kordad
      class: v
      field: The company and the trade of arms
      gloss: to fight
      source: {kind: inherited}
      concept: [fight]
    - form: haukel
      class: n f
      field: The company and the trade of arms
      gloss: "a trumpet"
      source: {kind: worn, form: faukela}
    - form: velza
      class: n f
      field: The company and the trade of arms
      gloss: "a homecoming; the return from a contract with money in hand"
      source: {kind: worn, form: welzora}
    - form: kemtho
      class: n m
      field: The company and the trade of arms
      gloss: "a wall"
      concept: wall
      source: {kind: worn, form: kembothos}
    - form: brutha
      class: n f
      field: The company and the trade of arms
      gloss: "a bridge"
      source: {kind: worn, form: brutheka}
    - form: krauna
      class: n f
      field: The company and the trade of arms
      gloss: "a siege engine"
      source: {kind: worn}
    - form: halvad
      class: v
      field: The company and the trade of arms
      gloss: "to be away; to be gone under contract"
      source: {kind: inherited, form: falwathen}
    - form: zork
      class: n m
      field: The household
      gloss: "the head of a household; whoever runs the holding while the men are away"
      source: {kind: worn, form: zorkos}
    - form: sora
      class: n m
      field: The household
      gloss: "kin; those of one household, blood or no"
      source: {kind: worn}
    - form: sembro
      class: n m
      field: The household
      gloss: "a brother"
      concept: brother
      source: {kind: worn, form: semrothos}
    - form: sembra
      class: n f
      field: The household
      gloss: "a sister"
      source: {kind: worn}
      concept: sister
    - form: nur
      class: n n
      field: The household
      gloss: "a child"
      concept: child
      source: {kind: worn, form: nurizon}
    - form: kambo
      class: n m
      field: The household
      gloss: "a husband"
      concept: husband
      source: {kind: worn, form: kambethos}
    - form: kamza
      class: n f
      field: The household
      gloss: "a marriage; arranged, and not dictated"
      source: {kind: worn}
    - {form: gebra, class: n f, field: The household, gloss: "a dowry", source: {kind: worn}}
    - form: lemva
      class: n f
      field: The household
      gloss: "a will"
      source: {kind: worn, form: lemwisa}
    - form: aipsa
      class: n f
      field: The household
      gloss: "a taking in; the receiving of a fosterling or a stranger into a household"
      source: {kind: worn}
    - {form: harla, class: n n, field: The household, gloss: "a house name", source: {kind: worn}}
    - form: kiramharlen
      class: n n
      field: The household
      gloss: "an earned name; a name a company gives a man"
      source: {kind: inherited}
    - form: neharlo
      class: n n
      field: The household
      gloss: "an unnaming; the striking of a name from a company's roll"
      source: {kind: inherited, form: neharlon}
    - form: dumvo
      class: n m
      field: The household
      gloss: a guest
      source: {kind: worn, form: dumwaros}
      concept: [guest]
    - form: haldo
      class: n m
      field: The household
      gloss: a host
      source: {kind: worn, form: haldethos}
      concept: [host]
    - form: thelvaralo
      class: n n
      field: The household
      gloss: "a noble house"
      source: {kind: inherited, form: thelwaralon}
    - form: orzo
      class: n n
      field: "Kings, councils and the free city"
      gloss: "a kingdom"
      source: {kind: worn, form: orzalon}
    - form: orzad
      class: v
      field: "Kings, councils and the free city"
      gloss: "to rule"
      source: {kind: inherited}
    - form: harka
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a king's hall"
      source: {kind: worn}
    - form: kurtha
      class: n f
      field: "Kings, councils and the free city"
      gloss: "the council of a free city"
      source: {kind: worn}
    - form: kurth
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a councillor"
      source: {kind: worn, form: kurthos}
    - form: dil
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a vote"
      source: {kind: worn, form: dhilmara}
    - form: talkalo
      class: n n
      field: "Kings, councils and the free city"
      gloss: "a magistracy"
      source: {kind: inherited, form: talkalon}
    - form: sokda
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a tax"
      source: {kind: worn, form: sokata}
    - form: sokedo
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a tax farmer"
      source: {kind: inherited, form: sokatos}
    - form: karzo
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a steward"
      source: {kind: worn, form: karezos}
    - form: hel
      class: n m
      field: "Kings, councils and the free city"
      gloss: "an envoy"
      source: {kind: worn, form: felzos}
    - form: thaur
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a guard"
      source: {kind: worn, form: thauros}
    - form: kaltho
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a herald"
      source: {kind: worn, form: kalzothos}
    - form: therna
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a muster roll"
      source: {kind: worn}
    - form: sokato
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a tax farmer of the empire, or of anyone a Tarvenan likes no better"
      source: {kind: borrowed, language: skill-vylarilng, form: sokatos}
    - form: zilmara
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a vote of an imperial council"
      source: {kind: borrowed, language: skill-vylarilng, form: zilmara}
    - form: zaktela
      class: n f
      field: "Kings, councils and the free city"
      gloss: "a royal charter"
      source: {kind: borrowed, language: skill-vylarilng, form: zaktela}
    - form: zórala
      class: n f
      field: "Kings, councils and the free city"
      gloss: "the watch of a free city"
      source: {kind: borrowed, language: skill-vylarilng, form: zorala}
    - form: daima
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a paymaster; whoever holds a company's contract"
      source: {kind: worn}
    - form: daimelalo
      class: n n
      field: "Kings, councils and the free city"
      gloss: "a paymaster's standing; the right to hire companies"
      source: {kind: inherited, form: daimelalon}
    - form: anziro
      class: adj
      field: "Kings, councils and the free city"
      gloss: "masterless; of a soldier with no contract and no captain"
      source: {kind: worn, form: anzirothos}
    - form: zirtho
      class: n m
      field: Kings, councils and the free city
      gloss: a rank; one step of a company's order
      source: {kind: worn, form: zirothos}
      concept: [rank]
    - form: verosalo
      class: n n
      field: "Kings, councils and the free city"
      gloss: "the freedom of a free city; a share in it"
      source: {kind: inherited, form: werosalon}
    - form: palvo
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a resident; a free man living in another's town"
      source: {kind: worn, form: palwethos}
    - form: gulmal
      class: n m
      field: "Kings, councils and the free city"
      gloss: "a knight"
      source: {kind: worn, form: ghulmalen}
    - form: sarko
      class: n m
      field: The village and its shrine
      gloss: "a priest; usually a man of the village"
      source: {kind: worn, form: sarkenandos}
    - form: sarkenanda
      class: n f
      field: The village and its shrine
      gloss: "a priestess"
      source: {kind: inherited}
    - form: nekai
      class: n n
      field: The village and its shrine
      gloss: "a wayside shrine"
      source: {kind: worn, form: nekaimon}
    - form: kur
      class: n f
      field: The village and its shrine
      gloss: "an altar"
      source: {kind: worn, form: kurdhalis}
    - form: ulthad
      class: v
      field: The village and its shrine
      gloss: "to hallow"
      source: {kind: inherited}
    - form: ulthando
      class: n n
      field: The village and its shrine
      gloss: "a hallowing"
      source: {kind: inherited, form: ulthandon}
    - form: kurzalis
      class: n f
      field: The village and its shrine
      gloss: "an altar of a great temple"
      source: {kind: borrowed, language: skill-vylarilng, form: kurzalis}
    - form: odeth
      class: n n
      field: The village and its shrine
      gloss: "an omen"
      source: {kind: worn, form: odhethon}
    - form: delmaro
      class: adj
      field: The village and its shrine
      gloss: "pure"
      source: {kind: inherited, form: dhelmaros}
    - form: karalzo
      class: n n
      field: The village and its shrine
      gloss: "the hearth fire"
      source: {kind: inherited, form: "k'aralzon"}
    - form: karalzis
      class: n m
      field: The village and its shrine
      gloss: "the household gods; those of the hearth"
      source: {kind: inherited}
    - form: dir
      class: n n
      field: The village and its shrine
      gloss: "the soul"
      source: {kind: worn, form: dhirawon}
    - form: ziko
      class: n n
      field: The village and its shrine
      gloss: "fate, as the priests teach it"
      source: {kind: borrowed, language: skill-vylarilng, form: zikon}
    - form: menutsa
      class: n f
      field: The old mountain speech
      gloss: "the Mother; the goddess of the earth beneath the later gods"
      source: {kind: substrate}
    - form: ikorra
      class: n f
      field: The old mountain speech
      gloss: "a cave shrine; a cave where the Mother is kept"
      source: {kind: substrate}
    - form: ukuts
      class: n f
      field: The old mountain speech
      gloss: "a cave"
      source: {kind: substrate}
    - form: itsarde
      class: n n
      field: The old mountain speech
      gloss: "an offering left at a cave mouth"
      source: {kind: substrate}
    - form: tsinga
      class: n f
      field: The old mountain speech
      gloss: "a wise-woman; a village healer of the Mother's"
      source: {kind: substrate}
    - form: gatsa
      class: n f
      field: The old mountain speech
      gloss: "the night procession; the dead of a valley walking the roads with a light before them"
      source: {kind: substrate}
    - form: arduts
      class: n n
      field: The old mountain speech
      gloss: "a dead road; a road the procession walks"
      source: {kind: substrate}
    - form: ezkobe
      class: n n
      field: The old mountain speech
      gloss: "a lantern for the dead, set on a threshold"
      source: {kind: substrate}
    - form: zekudi
      class: n m
      field: The old mountain speech
      gloss: "the old ones; the dead of a house"
      source: {kind: substrate}
    - form: motsar
      class: n n
      field: The old mountain speech
      gloss: "a charm against the dead"
      source: {kind: substrate}
    - form: urtsa
      class: n f
      field: The old mountain speech
      gloss: "a hearth stone"
      source: {kind: substrate}
    - form: belarts
      class: n f
      field: The old mountain speech
      gloss: "a threshold"
      source: {kind: substrate}
    - form: garrunda
      class: n f
      field: The old mountain speech
      gloss: "a peak"
      source: {kind: substrate}
    - form: oztuka
      class: n f
      field: The old mountain speech
      gloss: "a crag"
      source: {kind: substrate}
    - form: kolzar
      class: n f
      field: The old mountain speech
      gloss: "scree"
      source: {kind: substrate}
    - form: itsur
      class: n n
      field: The old mountain speech
      gloss: "a gorge"
      source: {kind: substrate}
    - form: ugar
      class: n m
      field: The old mountain speech
      gloss: "a spring in the rock"
      source: {kind: substrate}
    - form: galtsur
      class: n f
      field: The old mountain speech
      gloss: "a high meadow"
      source: {kind: substrate}
    - form: zoldur
      class: n f
      field: The old mountain speech
      gloss: "a mountain storm"
      source: {kind: substrate}
    - form: ozkar
      class: n n
      field: The old mountain speech
      gloss: "hail"
      source: {kind: substrate}
    - form: ozkur
      class: n f
      field: The old mountain speech
      gloss: "the wind off the peaks"
      source: {kind: substrate}
    - form: durka
      class: n f
      field: The old mountain speech
      gloss: "fog in the passes"
      source: {kind: substrate}
    - form: mozkar
      class: n f
      field: The old mountain speech
      gloss: "the snowmelt flood"
      source: {kind: substrate}
    - form: atsek
      class: n f
      field: The old mountain speech
      gloss: "a ewe"
      source: {kind: substrate}
    - form: kanrek
      class: n m
      field: The old mountain speech
      gloss: "a ram"
      source: {kind: substrate}
    - form: guzta
      class: n f
      field: The old mountain speech
      gloss: "a goat"
      source: {kind: substrate}
    - form: betsur
      class: n f
      field: The old mountain speech
      gloss: "cheese"
      source: {kind: substrate}
    - form: tsalats
      class: n f
      field: The old mountain speech
      gloss: "a bell; the bell of a bellwether"
      source: {kind: substrate}
    - form: ular
      class: n m
      field: The old mountain speech
      gloss: "a shepherd"
      source: {kind: substrate}
    - form: tsaber
      class: n f
      field: The old mountain speech
      gloss: "a sheepfold"
      source: {kind: substrate}
    - form: bedar
      class: n m
      field: The old mountain speech
      gloss: "a shepherd's hut"
      source: {kind: substrate}
    - form: izurka
      class: n f
      field: The old mountain speech
      gloss: "the summer drive; the move of the flocks up to the high meadows"
      source: {kind: substrate}
    - form: ekuts
      class: n f
      field: The old mountain speech
      gloss: "a sheepdog"
      source: {kind: substrate}
    - form: garruts
      class: n f
      field: The old mountain speech
      gloss: "a wolf"
      source: {kind: substrate}
    - form: ziduák
      class: n m
      field: The old mountain speech
      gloss: "a vulture"
      source: {kind: substrate}
    - form: zurga
      class: n f
      field: The old mountain speech
      gloss: "a cairn on a pass"
      source: {kind: substrate}
    - form: ikentsa
      class: n f
      field: The old mountain speech
      gloss: "the midsummer fire"
      source: {kind: substrate}
    - form: gortsada
      class: n f
      field: The old mountain speech
      gloss: "a verse-duel; two singers making verse against each other at a fair, on a theme given them"
      source: {kind: substrate}
    - form: bortsula
      class: n f
      field: The old mountain speech
      gloss: "a winter byre"
      source: {kind: substrate}
    - form: galdur
      class: n n
      field: The old mountain speech
      gloss: "an avalanche"
      source: {kind: substrate}
    - form: tsukur
      class: n f
      field: The old mountain speech
      gloss: "a beech wood"
      source: {kind: substrate}
    - form: lezkor
      class: n f
      field: The old mountain speech
      gloss: "a rock shelter"
      source: {kind: substrate}
    - form: beruzta
      class: n f
      field: The old mountain speech
      gloss: "a chestnut tree"
      source: {kind: substrate}
    - form: kotsude
      class: n n
      field: The old mountain speech
      gloss: "a chough"
      source: {kind: substrate}
    - form: ugatsune
      class: n n
      field: The old mountain speech
      gloss: "a holy well; a spring the Mother keeps"
      source: {kind: substrate}
    - form: tsolur
      class: n f
      field: The old mountain speech
      gloss: "a hay meadow"
      source: {kind: substrate}
    - form: udurts
      class: n f
      field: The old mountain speech
      gloss: "the evil eye; harm laid by a look, which a wise-woman lifts"
      source: {kind: substrate}
    - form: orma
      class: n f
      field: Land, the high country and the weather
      gloss: land
      source: {kind: worn, form: yormalis}
      concept: [land]
    - form: poltha
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a field"
      source: {kind: worn}
    - form: kolsama
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a harvest"
      source: {kind: inherited}
    - form: ked
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a sheep"
      source: {kind: worn}
    - form: thol
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a lake"
      source: {kind: worn}
    - form: nebra
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a valley"
      source: {kind: worn}
    - form: orneth
      class: n m
      field: Land, the high country and the weather
      gloss: a mountain, as seen from below
      source: {kind: worn, form: ronethos}
      concept: [mountain]
    - form: gando
      class: n m
      field: "Land, the high country and the weather"
      gloss: "a pass"
      source: {kind: worn, form: ganothos}
    - form: kaldrema
      class: n f
      field: Land, the high country and the weather
      gloss: a wood
      source: {kind: inherited}
      concept: [forest]
    - form: tharzo
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a cedar"
      source: {kind: worn, form: tharozos}
    - form: nelmis
      class: n f
      field: "Land, the high country and the weather"
      gloss: "snow"
      source: {kind: worn}
    - form: nelza
      class: n f
      field: "Land, the high country and the weather"
      gloss: "winter"
      source: {kind: worn}
    - form: hurdis
      class: n f
      field: "Land, the high country and the weather"
      gloss: "rain"
      source: {kind: worn}
    - form: herthe
      class: n f
      field: "Land, the high country and the weather"
      gloss: "summer"
      source: {kind: worn}
    - form: ohra
      class: n f
      field: "Land, the high country and the weather"
      gloss: "autumn"
      source: {kind: worn, form: ofrema}
    - form: korvath
      class: n m
      field: Land, the high country and the weather
      gloss: the sun
      source: {kind: worn, form: korwathis}
      concept: [sun]
    - form: als
      class: n f
      field: Land, the high country and the weather
      gloss: the moon
      source: {kind: worn, form: yalzemis}
      concept: [moon]
    - form: iltha
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a star"
      source: {kind: worn}
    - form: ulmer
      class: n f
      field: "Land, the high country and the weather"
      gloss: "water"
      concept: water
      source: {kind: worn}
    - form: lizel
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a flower"
      source: {kind: worn}
    - form: thorga
      class: n f
      field: "Land, the high country and the weather"
      gloss: "a tower"
      source: {kind: worn}
    - form: brud
      class: n f
      field: "The body, life and death"
      gloss: "blood"
      concept: blood
      source: {kind: worn, form: brudhamis}
    - form: irtho
      class: n n
      field: "The body, life and death"
      gloss: "a wound"
      source: {kind: worn, form: rithezon}
    - form: irthezo
      class: n m
      field: "The body, life and death"
      gloss: "a surgeon"
      source: {kind: inherited, form: rithezos}
    - form: kolva
      class: n f
      field: The body, life and death
      gloss: death
      source: {kind: worn, form: kholwazis}
      concept: [death]
    - form: kalmad
      class: v
      field: "The body, life and death"
      gloss: "to die"
      concept: die
      source: {kind: worn}
    - form: dembro
      class: n n
      field: "The body, life and death"
      gloss: "a tomb"
      source: {kind: worn, form: dhemrolon}
    - form: zemrolo
      class: n n
      field: "The body, life and death"
      gloss: "a tomb of cut stone in a city"
      source: {kind: borrowed, language: skill-vylarilng, form: zemrolon}
    - form: dembrolara
      class: n f
      field: "The body, life and death"
      gloss: "a field of tombs"
      source: {kind: inherited, form: dhemrolara}
    - form: delmo
      class: n m
      field: Coin and trade
      gloss: a merchant
      source: {kind: worn, form: delamos}
      concept: [merchant]
    - form: verdo
      class: n f
      field: Coin and trade
      gloss: "a price"
      source: {kind: worn, form: werdakis}
    - form: hezumalo
      class: n n
      field: Coin and trade
      gloss: "interest"
      source: {kind: inherited, form: fezumalon}
    - form: hezmo
      class: n m
      field: Coin and trade
      gloss: "a moneylender"
      source: {kind: worn, form: fezumos}
    - {form: thrada, class: n f, field: Coin and trade, gloss: "a scale", source: {kind: worn}}
    - form: selvo
      class: n n
      field: Coin and trade
      gloss: "a warehouse"
      source: {kind: worn, form: selwaron}
    - form: solden
      class: n n
      field: Coin and trade
      gloss: "the gold coin"
      source: {kind: borrowed, language: skill-vylarilng, form: solden}
    - form: solko
      class: n n
      field: Coin and trade
      gloss: "a weight"
      source: {kind: worn, form: solkimon}
    - form: kyézilo
      class: n n
      field: Coin and trade
      gloss: "a wedge; a small coin cut from a bar"
      source: {kind: inherited, form: kezilon}
    - form: entho
      class: n n
      field: Coin and trade
      gloss: "wine"
      source: {kind: worn, form: yenthizon}
    - {form: thres, class: n m, field: Coin and trade, gloss: "salt", source: {kind: worn}}
    - form: lorrame
      class: n m
      field: Coin and trade
      gloss: "silk; cloth from Provénzia"
      source: {kind: borrowed, language: skill-provnzlng, form: lorrame}
    - form: pálmeza
      class: n f
      field: Craft and the forge
      gloss: "a craft"
      source: {kind: inherited}
    - form: garta
      class: n f
      field: Craft and the forge
      gloss: "a bench"
      source: {kind: worn, form: ghartema}
    - form: kolme
      class: n m
      field: Craft and the forge
      gloss: "an apprentice"
      source: {kind: worn, form: kolmethos}
    - form: thumba
      class: n f
      field: Craft and the forge
      gloss: "a forge"
      source: {kind: worn}
    - form: talbo
      class: n n
      field: Craft and the forge
      gloss: "steel"
      source: {kind: worn, form: thalbezon}
    - form: adzo
      class: n n
      field: Craft and the forge
      gloss: "copper"
      source: {kind: worn, form: radzimon}
    - form: els
      class: n n
      field: Craft and the forge
      gloss: "gold"
      source: {kind: worn, form: ethlon}
    - form: ankro
      class: n n
      field: Craft and the forge
      gloss: "silver"
      source: {kind: worn, form: ankron}
    - form: turdo
      class: n n
      field: Craft and the forge
      gloss: "bronze"
      source: {kind: worn, form: thurdimon}
    - form: malka
      class: n f
      field: Craft and the forge
      gloss: "a hammer"
      source: {kind: worn}
    - form: tambad
      class: v
      field: Craft and the forge
      gloss: to make
      concept: [make, create]
      source: {kind: inherited}
    - form: tambando
      class: n n
      field: Craft and the forge
      gloss: "a work"
      source: {kind: inherited, form: tambandon}
    - form: dokad
      class: v
      field: Speech, song and the learned
      gloss: to speak
      concept: [speak, say]
      source: {kind: inherited}
    - form: dokme
      class: n n
      field: "Speech, song and the learned"
      gloss: "a speech"
      source: {kind: worn, form: dokemon}
    - form: sormad
      class: v
      field: "Speech, song and the learned"
      gloss: "to sing"
      source: {kind: worn}
    - form: tharlema
      class: n f
      field: "Speech, song and the learned"
      gloss: "a tongue"
      source: {kind: inherited}
    - form: semzo
      class: n n
      field: "Speech, song and the learned"
      gloss: "a letter"
      source: {kind: worn, form: semarzon}
    - form: oldemo
      class: n n
      field: "Speech, song and the learned"
      gloss: "a history; the sung account of a company's deeds"
      source: {kind: inherited, form: oldhemon}
    - form: olzemo
      class: n n
      field: "Speech, song and the learned"
      gloss: "a chronicle; a history written down"
      source: {kind: borrowed, language: skill-vylarilng, form: olzemon}
    - form: galtho
      class: n m
      field: Speech, song and the learned
      gloss: a student
      source: {kind: worn, form: ghalethos}
      concept: [student]
    - form: kosthemo
      class: n m
      field: "Speech, song and the learned"
      gloss: "an initiate"
      source: {kind: inherited, form: kosthemos}
    - form: marendis
      class: n f
      field: "Speech, song and the learned"
      gloss: "wisdom"
      source: {kind: inherited}
    - form: kezdad
      class: v
      field: "Speech, song and the learned"
      gloss: "to know"
      concept: know
      source: {kind: inherited}
    - form: thórdima
      class: n f
      field: "Speech, song and the learned"
      gloss: "magic"
      source: {kind: inherited}
    - form: thordimo
      class: n m
      field: "Speech, song and the learned"
      gloss: "a mage"
      source: {kind: inherited, form: thordimos}
    - form: zetmarendalo
      class: n n
      field: "Speech, song and the learned"
      gloss: "the University"
      source: {kind: borrowed, language: skill-vylarilng, form: zetmarendalon}
    - form: lorezo
      class: n m
      field: "Speech, song and the learned"
      gloss: "a lecturer"
      source: {kind: borrowed, language: skill-vylarilng, form: lorezos}
    - form: sourime
      class: n m
      field: "Speech, song and the learned"
      gloss: "a singer from Provénzia"
      source: {kind: borrowed, language: skill-provnzlng, form: sourime}
    - form: olnare
      class: n m
      field: "Speech, song and the learned"
      gloss: "a love song, in the Provenzal manner"
      source: {kind: borrowed, language: skill-provnzlng, form: olnare}
    - form: tholmesa
      class: n f
      field: "Speech, song and the learned"
      gloss: "a lover's vow, in the Provenzal manner"
      source: {kind: borrowed, language: skill-provnzlng, form: tolmesa}
    - form: solmere
      class: n m
      field: "Speech, song and the learned"
      gloss: "longing, as the Provénzians sing it"
      source: {kind: borrowed, language: skill-provnzlng, form: solmere}
    - form: kombrelalo
      class: n n
      field: "Towns, holdings and the road"
      gloss: "a holding; land and house together"
      source: {kind: inherited, form: komrelalon}
    - form: kombra
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a manor; the house at the heart of a holding"
      source: {kind: worn}
    - form: thegaimo
      class: n m
      field: "Towns, holdings and the road"
      gloss: "a town house"
      source: {kind: inherited, form: thegaimos}
    - form: emba
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a town square"
      source: {kind: worn, form: rembalis}
    - form: thirúthrima
      class: n f
      field: "Towns, holdings and the road"
      gloss: "the bound of a town"
      source: {kind: inherited, form: thrima}
    - form: kambelo
      class: n n
      field: "Towns, holdings and the road"
      gloss: "an arch"
      source: {kind: inherited, form: kambelon}
    - form: dorka
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a column"
      source: {kind: worn}
    - form: ulmerpodera
      class: n f
      field: "Towns, holdings and the road"
      gloss: "an aqueduct"
      source: {kind: inherited, form: ulmerpodhera}
    - form: dúmbezo
      class: n n
      field: "Towns, holdings and the road"
      gloss: "a cistern"
      source: {kind: inherited, form: dhumbezon}
    - form: sodra
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a drain"
      source: {kind: worn, form: sodhrakis}
    - form: thubla
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a bathhouse"
      source: {kind: worn}
    - form: selka
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a granary"
      source: {kind: worn}
    - form: ithra
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a lamp"
      concept: lamp
      source: {kind: worn}
    - form: paltho
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a brick"
      source: {kind: worn, form: palthokis}
    - form: kálmezar
      class: n n
      field: "Towns, holdings and the road"
      gloss: "marble"
      source: {kind: inherited}
    - form: grumba
      class: n n
      field: "Towns, holdings and the road"
      gloss: "a quarry"
      source: {kind: worn, form: grumbalon}
    - form: maltho
      class: n m
      field: Towns, holdings and the road
      gloss: a hill
      source: {kind: worn, form: malkothos}
      concept: [hill]
    - form: arthauna
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a horse fair; the races and trading at the autumn fair"
      source: {kind: inherited, form: rathauna}
    - form: orne
      class: n f
      field: The coast and the sea
      gloss: "the sea"
      source: {kind: worn}
    - form: threna
      class: n f
      field: The coast and the sea
      gloss: "a ship"
      source: {kind: worn}
    - form: kemthrena
      class: n f
      field: The coast and the sea
      gloss: "a wall-ship; the great merchant hull"
      source: {kind: coined}
      built: [kemtho, threna]
    - form: palthrena
      class: n f
      field: The coast and the sea
      gloss: "an oar-ship; the galley"
      source: {kind: coined}
      built: [palgo, threna]
    - form: volkema
      class: n f
      field: The coast and the sea
      gloss: "a harbor"
      source: {kind: inherited, form: wolkhema}
    - form: palgo
      class: n n
      field: The coast and the sea
      gloss: "an oar"
      source: {kind: worn, form: palgezon}
    - form: lenzo
      class: n n
      field: The coast and the sea
      gloss: "a sail"
      source: {kind: worn, form: lenthizon}
    - form: thersa
      class: n f
      field: The coast and the sea
      gloss: "an island"
      source: {kind: worn}
    - form: brazema
      class: n f
      field: The coast and the sea
      gloss: "a storm at sea"
      source: {kind: inherited}
    - form: erzo
      class: n m
      field: The coast and the sea
      gloss: "a pirate"
      source: {kind: worn, form: rezothos}
    - {form: oltra, class: n f, field: Time and the year, gloss: "a month", source: {kind: worn}}
    - form: prama
      class: n f
      field: Time and the year
      gloss: "the morning"
      source: {kind: worn}
    - form: hilta
      class: n f
      field: Time and the year
      gloss: "the evening"
      source: {kind: worn}
    - form: lordo
      class: n n
      field: Time and the year
      gloss: "a festival"
      source: {kind: worn, form: lordemon}
    - form: zertha
      class: n f
      field: Time and the year
      gloss: "the founding; the year the reckoning starts from"
      source: {kind: worn}
    - form: thelvar
      class: adj
      field: Qualities
      gloss: high; noble
      source: {kind: worn, form: thelwaros}
      concept: [high]
    - form: nis
      class: adj
      field: Qualities
      gloss: small
      source: {kind: worn, form: nizelos}
      concept: [small]
    - form: ervo
      class: adj
      field: Qualities
      gloss: free
      source: {kind: worn, form: rewothos}
      concept: [free]
    - form: zed
      class: adj
      field: Qualities
      gloss: whole
      source: {kind: worn, form: zetimos}
      concept: [whole, complete]
    - form: zeno
      class: adj
      field: Qualities
      gloss: "wise"
      source: {kind: worn, form: zenothos}
    - {form: dorandar, class: adj, field: Qualities, gloss: "enduring", source: {kind: inherited}}
    - form: orthe
      class: adj
      field: Qualities
      gloss: last
      source: {kind: worn, form: orthemos}
      concept: [last]
    - form: ilto
      class: adj
      field: Qualities
      gloss: "white"
      concept: white
      source: {kind: worn, form: iltheros}
    - form: thal
      class: adj
      field: Qualities
      gloss: "red"
      concept: red
      source: {kind: worn, form: thaluros}
    - form: lokad
      class: v
      field: "Doing, going and being"
      gloss: "to come"
      concept: come
      source: {kind: inherited}
    - form: tigad
      class: v
      field: "Doing, going and being"
      gloss: "to go"
      concept: go
      source: {kind: inherited}
    - form: oked
      class: v
      field: "Doing, going and being"
      gloss: "to see"
      concept: see-verb
      source: {kind: inherited}
    - form: vagad
      class: v
      field: Doing, going and being
      gloss: to show
      source: {kind: inherited, form: wakathen}
      concept: [reveal]
    - form: daimad
      class: v
      field: "Doing, going and being"
      gloss: "to give"
      concept: give
      source: {kind: inherited}
    - form: lozed
      class: v
      field: Doing, going and being
      gloss: to carry
      source: {kind: inherited}
      concept: [carry]
    - form: ombid
      class: v
      field: "Doing, going and being"
      gloss: "to sit"
      concept: sit
      source: {kind: inherited}
    - form: nembed
      class: v
      field: Doing, going and being
      gloss: to fall
      source: {kind: inherited}
      concept: [fall]
    - form: urzid
      class: v
      field: Doing, going and being
      gloss: to rise
      source: {kind: inherited}
      concept: [rise]
    - form: gaurad
      class: v
      field: Doing, going and being
      gloss: to build
      source: {kind: inherited, form: ghaurathen}
      concept: [build]
    - form: thaurad
      class: v
      field: "Doing, going and being"
      gloss: "to keep"
      source: {kind: inherited}
    - form: thernad
      class: v
      field: "Doing, going and being"
      gloss: "to live"
      concept: live
      source: {kind: inherited}
    - form: tavre
      class: num
      field: Numbers and grammar words
      gloss: "two"
      concept: two
      source: {kind: worn, form: tawemer}
    - form: helza
      class: num
      field: Numbers and grammar words
      gloss: "four"
      concept: four
      source: {kind: worn, form: felzur}
    - form: olmi
      class: num
      field: Numbers and grammar words
      gloss: "five"
      concept: five
      source: {kind: worn, form: yolemiks}
    - form: neth
      class: num
      field: Numbers and grammar words
      gloss: "seven"
      concept: seven
      source: {kind: worn, form: ranethur}
    - form: zorma
      class: num
      field: Numbers and grammar words
      gloss: "eight"
      concept: eight
      source: {kind: worn}
    - form: dorke
      class: num
      field: Numbers and grammar words
      gloss: "twelve"
      source: {kind: worn}
    - form: thamba
      class: num
      field: Numbers and grammar words
      gloss: "a thousand"
      concept: thousand
      source: {kind: worn}
    - form: en
      class: pron
      field: Numbers and grammar words
      gloss: I
      source: {kind: inherited}
      concept: [i]
    - form: ko
      class: pron
      field: Numbers and grammar words
      gloss: you, one person
      source: {kind: inherited}
      concept: [you-reference]
    - form: enoi
      class: pron
      field: Numbers and grammar words
      gloss: we
      source: {kind: inherited}
      concept: [we]
    - form: ath
      class: art
      field: Numbers and grammar words
      gloss: "the; the article, the same for every gender"
      source: {kind: worn, form: alathos}
    - {form: "drenko", class: n m, field: "The company and the trade of arms", gloss: "Warrior"}
    - {form: "dun", class: "part", field: "Numbers and grammar words", gloss: "With"}
    - {form: "ek", class: "part", field: "Numbers and grammar words", gloss: "And"}
    - {form: "enthráth", class: "part", field: "Numbers and grammar words", gloss: "Between"}
    - {form: "kothren", class: n m, field: "The household", gloss: "Brother"}
    - {form: "meru", class: "pron", field: "Numbers and grammar words", gloss: "My"}
    - form: thavid
      class: v
      field: Doing, going and being
      gloss: to hear
      concept: hear-verb
      source: {kind: inherited, form: thawithen}
    - form: nelthad
      class: v
      field: Doing, going and being
      gloss: to smell; to catch the scent of something
      concept: smell-verb
      source: {kind: coined}
    - form: tirmad
      class: v
      field: Doing, going and being
      gloss: to taste
      concept: taste-verb
      source: {kind: coined}
    - form: tolvad
      class: v
      field: Doing, going and being
      gloss: to touch; to feel with the hand
      concept: touch-verb
      source: {kind: coined}
    - form: silkad
      class: v
      field: Doing, going and being
      gloss: to look; to direct the eyes at something
      concept: look
      source: {kind: coined}
    - form: silkared
      class: v
      field: Doing, going and being
      gloss: to watch; to observe attentively
      concept: watch
      source: {kind: coined}
    - form: thavrelad
      class: v
      field: Doing, going and being
      gloss: to listen; to attend to sound
      concept: listen
      source: {kind: coined}
    - form: kramena
      class: n
      field: The body, life and death
      gloss: noise; a disturbing or indistinct sound
      concept: noise
      source: {kind: coined}
    - form: ar thavandon
      class: n n
      field: The body, life and death
      gloss: silence; no sound
      concept: silence
      built: [ar, thavandon]
    - form: kramo
      class: adj
      field: Qualities
      gloss: loud; of great sound volume
      concept: loud
      source: {kind: coined}
    - form: dun dadro nelthis
      class: part
      field: Qualities
      gloss: fragrant; with a pleasant scent; dadro qualifies the scent in this fixed description
      concept: fragrant
      built: [dun, dadro, nelthis]
    - form: dun korethos nelthis
      class: part
      field: Qualities
      gloss: foul-smelling; with an unpleasant scent
      concept: foul
      built: [dun, korethos, nelthis]
    - form: zarved
      class: v
      field: Doing, going and being
      gloss: to feel a bodily sensation
      concept: feel-verb
      source: {kind: coined}
    - form: okzedad
      class: v
      field: Doing, going and being
      gloss: to notice; to become aware of something
      concept: notice
      source: {kind: coined}
    - form: zarvoked
      class: v
      field: Doing, going and being
      gloss: to perceive; to apprehend through the senses
      concept: perceive
      source: {kind: coined}
    - form: membroked
      class: v
      field: Doing, going and being
      gloss: to recognize; to identify as previously known
      concept: recognize
      source: {kind: coined}
    - form: daimad okandon
      class: v
      field: Doing, going and being
      gloss: to seem; to give an appearance; daimad dadro okandon means to seem good
      concept: seem
      built: [daimad, okandon]
    - form: galeza
      class: n
      field: Feelings and personal bonds
      gloss: joy; happiness
      concept: [joy, happiness]
      source: {kind: coined}
    - form: membron ol orhena
      class: n
      field: Feelings and personal bonds
      gloss: gratitude; grateful remembrance of a kindness received
      concept: gratitude
      built: [membron, ol, orhena]
    - form: velda ol ko
      class: n f
      field: Feelings and personal bonds
      gloss: admiration; esteem felt or shown toward you; replace ko with the person or thing admired; the whole expression names felt regard rather than only public reputation
      concept: admiration
      built: [velda, ol, ko]
    - form: melvar ternandon
      class: n n
      field: Feelings and personal bonds
      gloss: terror; overwhelming fear
      concept: terror
      built: [melvar, ternandon]
    - form: zelmira ol anhalvandon
      class: n f
      field: Feelings and personal bonds
      gloss: grief; sorrow over a loss
      concept: grief
      built: [zelmira, ol, anhalvandon]
    - form: varelon ol dunandon
      class: n n
      field: Feelings and personal bonds
      gloss: confidence; trust in one's ability, without asserting factual truth
      concept: confidence
      built: [varelon, ol, dunandon]
    - form: vethanvelda nis
      class: n f
      field: Feelings and personal bonds
      gloss: embarrassment; a small passing feeling of shame
      concept: embarrassment
      built: [vethanvelda, nis]
    - form: zelmira hir ko
      class: n f
      field: Feelings and personal bonds
      gloss: pity; sorrow for your distress; replace ko with the person pitied
      concept: pity
      built: [zelmira, hir, ko]
    - form: zelmira dun ko
      class: n f
      field: Feelings and personal bonds
      gloss: sympathy; sorrow shared with you; replace ko with the person whose sorrow is shared
      concept: sympathy
      built: [zelmira, dun, ko]
    - form: membron ol anvelda
      class: n
      field: Feelings and personal bonds
      gloss: resentment; bitter feeling over remembered dishonor or ill treatment
      concept: resentment
      built: [membron, ol, anvelda]
    - form: anorhena
      class: n
      field: Feelings and personal bonds
      gloss: forgiveness; release from a wrong or debt
      concept: forgiveness
      source: {kind: coined}
    - form: dorandar avandon
      class: n n
      field: Feelings and personal bonds
      gloss: longing; sustained yearning for someone or something absent
      concept: longing
      built: [dorandar, avandon]
    - form: avandon tambro
      class: n n
      field: Feelings and personal bonds
      gloss: satisfaction; the feeling of having a desire fulfilled
      concept: satisfaction
      built: [avandon, tambro]
    - form: avandon ar tambro
      class: n n
      field: Feelings and personal bonds
      gloss: frustration; distress at a desire left unfulfilled or blocked
      concept: frustration
      built: [avandon, ar, tambro]
    - form: avandon ol kezdandon
      class: n n
      field: Feelings and personal bonds
      gloss: curiosity; desire for knowledge, rather than knowledge already obtained
      concept: curiosity
      built: [avandon, ol, kezdandon]
    - form: zed varelon
      class: n n
      field: Feelings and personal bonds
      gloss: certainty; complete conviction that a claim is true, which may be mistaken
      concept: certainty
      built: [zed, varelon]
    - form: melvar velda ol ko
      class: n f
      field: Feelings and personal bonds
      gloss: reverence; profound respect felt or shown toward you; replace ko with the revered person or thing
      concept: reverence
      built: [melvar, velda, ol, ko]
    - form: ternandon ek velda ol ko
      class: n
      field: Feelings and personal bonds
      gloss: awe; fear mingled with admiring wonder toward you; replace ko with the person or thing inspiring it
      concept: awe
      built: [ternandon, ek, velda, ol, ko]
    - form: avandon ol konandon
      class: n n
      field: Feelings and personal bonds
      gloss: attraction; a felt desire to draw close to another person
      concept: attraction
      built: [avandon, ol, konandon]
    - form: konandon ol nethora
      class: n n
      field: Feelings and personal bonds
      gloss: intimacy; emotional closeness, the closeness of hearts
      concept: intimacy
      built: [konandon, ol, nethora]
    - form: zed gerpalo
      class: n
      field: Feelings and personal bonds
      gloss: devotion; wholehearted loving dedication to a person or cause
      concept: devotion
      built: [zed, gerpalo]
    - form: thaurandon ol konandon
      class: n n
      field: Feelings and personal bonds
      gloss: loyalty; faithful keeping of a bond or association, without requiring a formal oath
      concept: loyalty
      built: [thaurandon, ol, konandon]
    - form: konandon dun ko
      class: n n
      field: Feelings and personal bonds
      gloss: companionship; being in company with you; replace ko with another person
      concept: companionship
      built: [konandon, dun, ko]
    - form: zirnon dun ko
      class: n n
      field: Feelings and personal bonds
      gloss: enmity; hostility between oneself and you; replace ko with the other person
      concept: enmity
      built: [zirnon, dun, ko]
    - form: dadro
      class: adj
      field: Qualities
      gloss: good; pleasant when describing a scent or experience
      concept: good
      source: {kind: coined}
    - form: membron
      class: n
      field: Speech, song and the learned
      gloss: remembering; remembrance
      source: {kind: coined}
    - form: orhena
      class: n
      field: Feelings and personal bonds
      gloss: a favor; a kindness received and the social debt it leaves; distinct from orhen, an insult requiring an answer
      source: {kind: coined}
    - form: hir
      class: part
      field: Numbers and grammar words
      gloss: for; on behalf of; the person concerned follows hir
      source: {kind: coined}
    - form: gerpalo
      class: n
      field: The word given
      gloss: duty; an obligation or commitment to a person or cause
      source: {kind: coined}
    - form: tambro
      class: adj
      field: Qualities
      gloss: fulfilled; accomplished
      source: {kind: coined}
    - form: enthamis
      class: n f
      field: The body, life and death
      gloss: a face
      concept: face
      source: {kind: coined}
    - form: gombrisa
      class: n f
      field: The body, life and death
      gloss: the elbow
      concept: elbow
      source: {kind: coined}
    - form: krinemon
      class: n n
      field: The body, life and death
      gloss: the knee
      concept: knee
      source: {kind: coined}
    - form: enthama
      class: n f
      field: The body, life and death
      gloss: a cheek; either side of the face
      concept: cheek
      source: {kind: coined}
    - form: dekis solteros
      class: n f
      field: The body, life and death
      gloss: the thumb; the broad opposing finger. In this fixed anatomical name solteros distinguishes the substantial opposing digit from the other fingers.
      concept: thumb
      built: [dekis, solteros]
    - form: valkrinon
      class: n n
      field: The body, life and death
      gloss: the ankle; the joint of the foot
      concept: ankle
      source: {kind: coined}
    - form: nurhenza
      class: n f
      field: The body, life and death
      gloss: the vagina; the birth passage
      concept: vagina
      source: {kind: coined}
    - form: pazad
      class: v
      field: Doing, going and being
      gloss: to eat
      concept: eat
      source: {kind: coined}
    - form: vimad
      class: v
      field: Doing, going and being
      gloss: to drink
      concept: drink-verb
      source: {kind: coined}
    - form: zirvad
      class: v
      field: Doing, going and being
      gloss: to breathe
      concept: breathe
      source: {kind: coined}
    - form: lothad
      class: v
      field: Doing, going and being
      gloss: to sleep
      concept: sleep-verb
      source: {kind: coined}
    - form: zilvad
      class: v
      field: Doing, going and being
      gloss: to urinate
      concept: urinate
      source: {kind: coined}
    - form: pumzad
      class: v
      field: Doing, going and being
      gloss: to defecate
      concept: defecate
      source: {kind: coined}
    - form: hos
      class: part
      field: Towns, holdings and the road
      gloss: out; outside; beyond; outward; out from a named source
      concept: [outside, beyond]
      source: {kind: coined}
    - form: zirvad ir
      class: v
      field: Doing, going and being
      gloss: to inhale; to draw breath inward. Ir names the inward direction of the breath after zirvad in this fixed action expression.
      concept: inhale
      built: [zirvad, ir]
    - form: zirvad hos
      class: v
      field: Doing, going and being
      gloss: to exhale; to send breath outward. Hos names the outward direction of the breath after zirvad in this fixed action expression.
      concept: exhale
      built: [zirvad, hos]
    - form: dunad
      class: v
      field: Doing, going and being
      gloss: to be able; to have the ability to perform the following named action
      concept: can
      source: {kind: coined}
    - form: ar dunad zirvad
      class: v
      field: Doing, going and being
      gloss: to suffocate; to be unable to draw breath because breathing is blocked or breathable air is absent. Ar negates ability to breathe in this particular physical expression.
      concept: suffocate
      built: [ar, dunad, zirvad]
    - form: anlothad
      class: v
      field: Doing, going and being
      gloss: to wake; to cease sleeping
      concept: wake
      source: {kind: coined}
    - form: zarvelad
      class: v
      field: Doing, going and being
      gloss: to sweat; to exude perspiration
      concept: sweat-verb
      source: {kind: coined}
    - form: nelvad
      class: v
      field: Doing, going and being
      gloss: to freeze; to become frozen or turn to ice
      concept: freeze
      source: {kind: coined}
    - form: kremed
      class: v
      field: Doing, going and being
      gloss: to burn
      concept: burn
      source: {kind: coined}
    - form: irthavon
      class: n n
      field: The body, life and death
      gloss: danger; a risk of harm
      concept: danger
      source: {kind: coined}
    - form: holimad
      class: v
      field: Doing, going and being
      gloss: to begin; to start an action or process
      concept: begin
      source: {kind: coined}
    - form: holimad nur ir nurkovra
      class: v
      field: Doing, going and being
      gloss: to conceive; to begin a child in the womb. Nur is the child begun, and ir nurkovra locates the beginning in the womb.
      concept: conceive
      built: [holimad, nur, ir, nurkovra]
    - form: kerandon ol nur ir nurkovra
      class: n n
      field: The body, life and death
      gloss: pregnancy; the carrying of a child in the womb. The whole expression names gestation, not the care of a born child held in the arms.
      concept: pregnancy
      built: [kerandon, ol, nur, ir, nurkovra]
    - form: kerad
      class: v
      field: Doing, going and being
      gloss: to have; to hold or possess a named thing
      concept: [have, hold]
      source: {kind: coined}
    - form: kerad nur ir nurkovra
      class: v
      field: Doing, going and being
      gloss: to be pregnant; to carry a child in the womb. Nur is the child carried, and ir nurkovra locates that carrying in the womb.
      concept: pregnant
      built: [kerad, nur, ir, nurkovra]
    - form: nurezad
      class: v
      field: Doing, going and being
      gloss: to give birth
      concept: give-birth
      source: {kind: coined}
    - form: sulmenad
      class: v
      field: Doing, going and being
      gloss: to nurse a child; to feed a child at the breast
      concept: nurse
      source: {kind: coined}
    - form: nured
      class: v
      field: Doing, going and being
      gloss: to grow; to increase in size or maturity
      concept: grow
      source: {kind: coined}
    - form: ankelad
      class: v
      field: Doing, going and being
      gloss: to age; to grow older
      concept: age-verb
      source: {kind: coined}
    - form: dun irtho
      class: part
      field: The body, life and death
      gloss: injured; with a wound. This fixed physical condition describes a wounded person or animal.
      concept: injured
      built: [dun, irtho]
    - form: irthena
      class: n f
      field: The body, life and death
      gloss: pain; bodily suffering
      concept: pain
      source: {kind: coined}
    - form: irthenad
      class: v
      field: Doing, going and being
      gloss: to hurt someone; to cause pain or injury
      concept: hurt-verb
      source: {kind: coined}
    - form: zarved irthena
      class: v
      field: Doing, going and being
      gloss: to ache; to hurt; to experience bodily pain. The sufferer is the subject; irthena is the pain sensed, unlike irthenad, cause injury.
      concept: [ache, hurt-pain]
      built: [zarved, irthena]
    - form: thaurad irthena
      class: v
      field: Doing, going and being
      gloss: to suffer; to bear bodily pain. In this conventional expression keep or harbor names enduring the pain, rather than causing it.
      concept: suffer
      built: [thaurad, irthena]
    - form: linkad
      class: v
      field: Doing, going and being
      gloss: to let go; to release a named thing
      source: {kind: coined}
    - form: linkad brud
      class: v
      field: Doing, going and being
      gloss: to bleed; to lose blood from the body. The whole expression conventionally describes blood escaping through a wound or other bodily opening.
      concept: bleed
      built: [linkad, brud]
    - form: anirthezad
      class: v
      field: Doing, going and being
      gloss: to heal a wound or injury
      concept: heal
      source: {kind: coined}
    - form: ankelmed
      class: v
      field: Doing, going and being
      gloss: to recover; to become well again after sickness
      concept: recover
      source: {kind: coined}
    - form: okarno
      class: adj
      field: The body, life and death
      gloss: blind; having a bodily impairment of sight, rather than merely being unable to see in darkness or through an obstacle
      concept: blind
      source: {kind: coined}
    - form: thavarno
      class: adj
      field: The body, life and death
      gloss: deaf; having a bodily impairment of hearing, rather than merely facing an inaudible sound
      concept: deaf
      source: {kind: coined}
    - form: valmarno
      class: adj
      field: The body, life and death
      gloss: lame; physically impaired in walking, including difficulty rather than only complete inability to walk
      concept: lame
      source: {kind: coined}
    - form: halvizon
      class: n n
      field: The household
      gloss: an orphan
      concept: orphan
      source: {kind: coined}
    - form: nurethos ol sembro
      class: n m
      field: The household
      gloss: a nephew; a brother's son. Sembra replaces sembro for a sister's son.
      concept: nephew
      built: [nurethos, ol, sembro]
    - form: nuretha ol sembro
      class: n f
      field: The household
      gloss: a niece; a brother's daughter. Sembra replaces sembro for a sister's daughter.
      concept: niece
      built: [nuretha, ol, sembro]
    - form: kambo ves kambetha
      class: n
      field: The household
      gloss: a spouse; a husband or wife
      concept: spouse
      built: [kambo, ves, kambetha]
    - form: kambezad
      class: v
      field: Doing, going and being
      gloss: to marry; to enter into marriage
      concept: marry
      source: {kind: coined}
    - form: verezos ol holvethon
      class: n m
      field: The household
      gloss: a friend; a person in a bond of affectionate friendship. This whole expression names personal friendship rather than a position in a company.
      concept: friend
      built: [verezos, ol, holvethon]
    - form: verezos dun ko
      class: n m
      field: The household
      gloss: a companion; a person sharing your company. Ko names the person accompanied and can be replaced by a name; this does not require riding beside a commander.
      concept: companion
      built: [verezos, dun, ko]
    - form: thrumador
      class: n
      field: The household
      gloss: a leader; a person who leads a group or undertaking
      concept: leader
      source: {kind: coined}
    - form: sedon ol karalzo
      class: n n
      field: Towns, holdings and the road
      gloss: a hearth; the physical place of the kept fire. This whole place expression distinguishes the hearth from karalzo, the fire itself.
      concept: hearth
      built: [sedon, ol, karalzo]
    - form: henza
      class: n f
      field: Towns, holdings and the road
      gloss: a door
      concept: door
      source: {kind: coined}
    - form: prekai
      class: n f
      field: Towns, holdings and the road
      gloss: shutters; the coverings of a window
      concept: shutters
      source: {kind: coined}
    - form: vembrai
      class: n f
      field: Towns, holdings and the road
      gloss: clothes; clothing collectively
      concept: clothes
      source: {kind: coined}
    - form: ombela teremos
      class: n f
      field: Towns, holdings and the road
      gloss: a bench; a long seat for several people. This fixed furnishing name does not imply a master's workshop position.
      concept: bench
      built: [ombela, teremos]
    - form: hunela
      class: n f
      field: Towns, holdings and the road
      gloss: a cord; a line for tying or measuring
      concept: cord
      source: {kind: coined}
    - form: hunela solteros
      class: n f
      field: Towns, holdings and the road
      gloss: a rope; a thick cord. The whole expression names a substantial cord used for pulling or securing things.
      concept: rope
      built: [hunela, solteros]
    - form: vembra
      class: n f
      field: Towns, holdings and the road
      gloss: a garment; an article of clothing
      concept: garment
      source: {kind: coined}
    - form: zalhunela
      class: n f
      field: Towns, holdings and the road
      gloss: a belt; a fastening worn around the waist or hips
      concept: belt
      source: {kind: coined}
    - form: valmkovra teremos
      class: n f
      field: Towns, holdings and the road
      gloss: a boot; a long shoe extending up the leg
      concept: boot
      built: [valmkovra, teremos]
    - form: kaldre
      class: n f
      field: Towns, holdings and the road
      gloss: wood; the material of trees
      concept: wood
      source: {kind: coined}
    - form: talor
      class: n n
      field: Towns, holdings and the road
      gloss: stone; a rock; a piece of stone
      concept: [stone, rock]
      source: {kind: coined}
    - form: hunela nis
      class: n f
      field: Towns, holdings and the road
      gloss: thread; a fine cord for sewing
      concept: thread
      built: [hunela, nis]
    - form: oreza
      class: n f
      field: Land, the high country and the weather
      gloss: earth; soil; the ground's loose surface material
      concept: [earth, soil]
      source: {kind: coined}
    - form: oreza ol salkon
      class: n f
      field: Land, the high country and the weather
      gloss: sand; loose grains of earth. The whole conventional expression also names sand away from a shore.
      concept: sand
      built: [oreza, ol, salkon]
    - form: oreza ek ulmer
      class: n f
      field: Land, the high country and the weather
      gloss: mud; earth mixed with water. The whole material expression names their wet mixture.
      concept: mud
      built: [oreza, ek, ulmer]
    - form: ormela
      class: n f
      field: Land, the high country and the weather
      gloss: dust; fine dry particles of earth or other material
      concept: dust
      source: {kind: coined}
    - form: orma levros
      class: n f
      field: Land, the high country and the weather
      gloss: a plain; flat open land. The whole geographical expression names a level tract, whether owned or not.
      concept: plain-landform
      built: [orma, levros]
    - form: siretha nis
      class: n f
      field: Land, the high country and the weather
      gloss: a stream; a small watercourse
      concept: stream
      built: [siretha, nis]
    - form: brazmo
      class: n
      field: Land, the high country and the weather
      gloss: a storm; violent wind and weather on land or sea
      concept: storm
      source: {kind: coined}
    - form: ulhis
      class: n m
      field: Land, the high country and the weather
      gloss: a fish
      concept: fish
      source: {kind: coined}
    - form: ormis
      class: n f
      field: Land, the high country and the weather
      gloss: a worm; a long soft animal without legs
      concept: worm
      source: {kind: coined}
    - form: kaldran
      class: n m
      field: Land, the high country and the weather
      gloss: a tree; a woody plant with a lasting trunk
      concept: tree
      source: {kind: coined}
    - form: lamothos ol kaldran
      class: n m
      field: Land, the high country and the weather
      gloss: a branch; a limb of a tree. This is the conventional botanical use of the whole expression.
      concept: branch
      built: [lamothos, ol, kaldran]
    - form: arzun
      class: num
      field: Numbers and grammar words
      gloss: zero; no units in a count
      concept: zero
      source: {kind: coined}
    - form: ir sedon ol neth
      class: part
      field: Numbers and grammar words
      gloss: in seventh position; an ordinal position expressed with ir sedon ol followed by a number. Replace neth, seven, with another number to specify that position in a sequence.
      concept: ordinal-construction
      built: [ir, sedon, ol, neth]
    - form: zed konalon
      class: n n
      field: Numbers and grammar words
      gloss: all; the whole group under discussion, with every member included. Ol followed by a noun names the relevant set; the whole expression includes each member without exception.
      concept: [all, every]
      built: [zed, konalon]
    - form: ozelos
      class: adj
      field: Numbers and grammar words
      gloss: equal; having the same amount, measure or standing
      concept: equal
      source: {kind: coined}
    - form: zed tavre
      class: num
      field: Numbers and grammar words
      gloss: both; the whole two-member set, with neither member excluded
      concept: both
      built: [zed, tavre]
    - form: urkis ol tavre
      class: pron
      field: Numbers and grammar words
      gloss: either one; one of two, with the choice open between the pair
      concept: either
      built: [urkis, ol, tavre]
    - form: ar urkis ol tavre
      class: pron
      field: Numbers and grammar words
      gloss: neither one; not one of two
      concept: neither
      built: [ar, urkis, ol, tavre]
    - form: ozethi
      class: adv
      field: Numbers and grammar words
      gloss: about; approximately in number or measure
      concept: about
      source: {kind: coined}
    - form: ozon
      class: n n
      field: Numbers and grammar words
      gloss: a number; a count of units
      concept: number
      source: {kind: coined}
    - form: thradinad
      class: v
      field: Doing, going and being
      gloss: to measure; to determine an extent or quantity
      concept: measure-verb
      source: {kind: coined}
    - form: ozimad
      class: v
      field: Doing, going and being
      gloss: to count; to reckon units
      concept: count-verb
      source: {kind: coined}
    - form: hunelen
      class: adj
      field: Qualities
      gloss: striped; patterned with long bands
      concept: striped
      source: {kind: coined}
    - form: ared
      class: v
      field: Doing, going and being
      gloss: to be; to have a named identity or quality, or occupy a named place
      concept: be
      source: {kind: coined}
    - form: kured
      class: v
      field: Doing, going and being
      gloss: to take
      concept: take
      source: {kind: coined}
    - form: ertad
      class: v
      field: Doing, going and being
      gloss: to do; to perform an action or task
      concept: do
      source: {kind: coined}
    - form: pelmad
      class: v
      field: Doing, going and being
      gloss: to think
      concept: think
      source: {kind: coined}
    - form: aved
      class: v
      field: Doing, going and being
      gloss: to want; to desire
      concept: [want, wish-verb]
      source: {kind: coined}
    - form: valmad
      class: v
      field: Doing, going and being
      gloss: to walk; to go on foot
      concept: walk
      source: {kind: coined}
    - form: alvad
      class: v
      field: Doing, going and being
      gloss: to run
      concept: run
      source: {kind: coined}
    - form: thaled
      class: v
      field: Doing, going and being
      gloss: to stand
      concept: stand
      source: {kind: coined}
    - form: nalid
      class: v
      field: Doing, going and being
      gloss: to lie down
      concept: lie-down
      source: {kind: coined}
    - form: ambred
      class: v
      field: Doing, going and being
      gloss: to bring
      concept: bring
      source: {kind: coined}
    - form: lendad
      class: v
      field: Doing, going and being
      gloss: to put; to set or lay a thing in its place
      concept: put
      source: {kind: coined}
    - form: halved
      class: v
      field: Doing, going and being
      gloss: to find
      concept: find
      source: {kind: coined}
    - form: anhalved
      class: v
      field: Doing, going and being
      gloss: to lose
      concept: lose
      source: {kind: coined}
    - form: olmad
      class: v
      field: Doing, going and being
      gloss: to open
      concept: open
      source: {kind: coined}
    - form: anolmad
      class: v
      field: Doing, going and being
      gloss: to close
      concept: close
      source: {kind: coined}
    - form: orthemad
      class: v
      field: Doing, going and being
      gloss: to end; to bring to an end
      concept: end
      source: {kind: coined}
    - form: dumva ared
      class: v
      field: Doing, going and being
      gloss: "a house exists; there is a house. Ared is used absolutely here: replace dumva with the actual subject whose existence is asserted."
      concept: exist
      built: [dumva, ared]
    - form: ared ol ko
      class: v
      field: Doing, going and being
      gloss: to belong to you; to be yours. Ko is the possessor after ol and can be replaced by a name or another pronoun; the owned thing is the subject.
      concept: belong
      built: [ared, ol, ko]
    - form: pelzad
      class: v
      field: Doing, going and being
      gloss: to become; to enter a named state
      concept: become
      source: {kind: coined}
    - form: dorad
      class: v
      field: Doing, going and being
      gloss: to remain; to continue in a place, state or action
      concept: [remain, continue]
      source: {kind: coined}
    - form: tigad hos sedon ol dumva
      class: v
      field: Doing, going and being
      gloss: to leave the house; to depart from a named place. Dumva identifies the place left and can be replaced by the actual source location.
      concept: leave
      built: [tigad, hos, sedon, ol, dumva]
    - form: lokad hir dumva
      class: v
      field: Doing, going and being
      gloss: to arrive at the house; to come to a destination. Hir marks the goal in this fixed movement expression; replace dumva with the actual destination.
      concept: arrive
      built: [lokad, hir, dumva]
    - form: valmad zel
      class: v
      field: Doing, going and being
      gloss: to crawl; to move low along the ground. Zel gives the low direction or level of movement in this conventional expression.
      concept: crawl
      built: [valmad, zel]
    - form: urzvalmad
      class: v
      field: Doing, going and being
      gloss: to climb; to move upward on a surface
      concept: climb
      source: {kind: coined}
    - form: urzalvad
      class: v
      field: Doing, going and being
      gloss: to jump; to spring upward
      concept: jump
      source: {kind: coined}
    - form: tigad ir
      class: v
      field: Doing, going and being
      gloss: to enter; to go in. Ir follows the action here and can introduce the actual place entered.
      concept: enter
      built: [tigad, ir]
    - form: tigad hos
      class: v
      field: Doing, going and being
      gloss: to exit; to go out. Hos follows the action here and can introduce the actual place left.
      concept: exit
      built: [tigad, hos]
    - form: antigad
      class: v
      field: Doing, going and being
      gloss: to return; to go back, whether or not returning from a contract with pay
      concept: return
      source: {kind: coined}
    - form: solkad
      class: v
      field: Doing, going and being
      gloss: to follow; to go after a person or moving thing
      concept: follow
      source: {kind: coined}
    - form: sedad
      class: v
      field: Doing, going and being
      gloss: to move; to change place
      concept: move
      source: {kind: coined}
    - form: prendad
      class: v
      field: Doing, going and being
      gloss: to push; to exert force away from oneself
      concept: push
      source: {kind: coined}
    - form: zunded
      class: v
      field: Doing, going and being
      gloss: to pull; to draw toward oneself
      concept: pull
      source: {kind: coined}
    - form: lozed us
      class: v
      field: Doing, going and being
      gloss: to lift; to carry upward. Us names the upward direction after lozed in this fixed action expression.
      concept: lift
      built: [lozed, us]
    - form: daimad nembandon hir tolkemon
      class: v
      field: Doing, going and being
      gloss: to drop a pot; to give the pot a fall. Tolkemon is the thing caused to fall, marked by hir in this conventional expression; replace it with the actual dropped object.
      concept: drop
      built: [daimad, nembandon, hir, tolkemon]
    - form: helzad
      class: v
      field: Doing, going and being
      gloss: to throw; to send an object through the air
      concept: throw
      source: {kind: coined}
    - form: kurad
      class: v
      field: Doing, going and being
      gloss: to catch; to seize a moving thing
      concept: catch
      source: {kind: coined}
    - form: kermad
      class: v
      field: Doing, going and being
      gloss: to break; to separate or damage a thing by force
      concept: break
      source: {kind: coined}
    - form: kermad zed
      class: v
      field: Doing, going and being
      gloss: to destroy; to break completely. In this conventional action expression zed describes the completeness of the destruction, not the original object's wholeness.
      concept: destroy
      built: [kermad, zed]
    - form: ankermad
      class: v
      field: Doing, going and being
      gloss: to repair; to undo damage or breakage
      concept: repair
      source: {kind: coined}
    - form: pelzed
      class: v
      field: Doing, going and being
      gloss: to change; to alter something
      concept: change-verb
      source: {kind: coined}
    - form: narad
      class: v
      field: Doing, going and being
      gloss: to tell; to relate information or a story to someone
      concept: tell
      source: {kind: coined}
    - form: pethad
      class: v
      field: Doing, going and being
      gloss: to ask a question or make a request
      concept: ask
      source: {kind: coined}
    - form: pethred
      class: v
      field: Doing, going and being
      gloss: to answer; to respond to a question or request
      concept: answer
      source: {kind: coined}
    - form: kramed
      class: v
      field: Doing, going and being
      gloss: to call out; to shout
      concept: [call, shout]
      source: {kind: coined}
    - form: dokad dun thavandon nis
      class: v
      field: Doing, going and being
      gloss: to whisper; to speak with a small breathy, unvoiced sound. The whole conventional expression names whispering rather than any quiet voiced murmur.
      concept: whisper
      built: [dokad, dun, thavandon, nis]
    - form: lambizad
      class: v
      field: Doing, going and being
      gloss: to explain; to make a meaning clear in words
      concept: explain
      source: {kind: coined}
    - form: daimad harlen
      class: v
      field: Doing, going and being
      gloss: to name; to give a name. The person or thing named is identified with hir in the concrete naming use.
      concept: name-verb
      built: [daimad, harlen]
    - form: varelad
      class: v
      field: Doing, going and being
      gloss: to believe; to hold a claim true or trust a named person
      concept: believe
      source: {kind: coined}
    - form: lambired
      class: v
      field: Doing, going and being
      gloss: to understand; to grasp a meaning or reason
      concept: understand
      source: {kind: coined}
    - form: membrad
      class: v
      field: Doing, going and being
      gloss: to remember
      concept: remember
      source: {kind: coined}
    - form: anmembrad
      class: v
      field: Doing, going and being
      gloss: to forget
      concept: forget
      source: {kind: coined}
    - form: marendad
      class: v
      field: Doing, going and being
      gloss: to learn; to acquire knowledge or skill
      concept: learn
      source: {kind: coined}
    - form: marended
      class: v
      field: Doing, going and being
      gloss: to teach; to impart knowledge or skill
      concept: teach
      source: {kind: coined}
    - form: nazdad
      class: v
      field: Doing, going and being
      gloss: to decide; to settle what is to be done
      concept: decide
      source: {kind: coined}
    - form: vethoked
      class: v
      field: Doing, going and being
      gloss: to imagine; to form an image in one's mind
      concept: imagine
      source: {kind: coined}
    - form: gerpad
      class: v
      field: Doing, going and being
      gloss: to need; to require a named thing
      concept: need-verb
      source: {kind: coined}
    - form: orvad
      class: v
      field: Doing, going and being
      gloss: to hope
      concept: hope-verb
      source: {kind: coined}
    - form: avrenad
      class: v
      field: Doing, going and being
      gloss: to intend; to have an act or outcome deliberately in mind
      concept: intend
      source: {kind: coined}
    - form: tavkured
      class: v
      field: Doing, going and being
      gloss: to choose; to take one from alternatives
      concept: choose
      source: {kind: coined}
    - form: aved mazeron
      class: v
      field: Doing, going and being
      gloss: to prefer; to want one option more. The preferred object follows mazeron; mazer introduces the alternative in this fixed action expression.
      concept: prefer
      built: [aved, mazeron]
    - form: tarvenad
      class: v
      field: Doing, going and being
      gloss: to try; to attempt a named action
      concept: try
      source: {kind: coined}
    - form: sekerad
      class: v
      field: Doing, going and being
      gloss: to search; to look for a named thing
      concept: search
      source: {kind: coined}
    - form: konad
      class: v
      field: Doing, going and being
      gloss: to meet; to come together with a named person
      concept: meet
      source: {kind: coined}
    - form: zumbrad
      class: v
      field: Doing, going and being
      gloss: to help; to assist
      concept: help
      source: {kind: coined}
    - form: solthad
      class: v
      field: Doing, going and being
      gloss: to share; to divide something among people
      concept: share
      source: {kind: coined}
    - form: delad
      class: v
      field: Doing, going and being
      gloss: to trade; to buy and sell
      concept: trade
      source: {kind: coined}
    - form: kurelad
      class: v
      field: Doing, going and being
      gloss: to buy; to acquire for a price
      concept: buy
      source: {kind: coined}
    - form: daimelad
      class: v
      field: Doing, going and being
      gloss: to sell; to give in exchange for a price
      concept: sell
      source: {kind: coined}
    - form: zarled
      class: v
      field: Doing, going and being
      gloss: to promise; to undertake to do something
      concept: promise-verb
      source: {kind: coined}
    - form: membrad orhena
      class: v
      field: Doing, going and being
      gloss: to express thanks; to acknowledge a kindness received. The whole conventional expression recalls the favor gratefully, without naming an addressee by itself.
      concept: thank-verb
      built: [membrad, orhena]
    - form: anorhenad
      class: v
      field: Doing, going and being
      gloss: to forgive; to release someone from a wrong or what is owed
      concept: forgive-verb
      source: {kind: coined}
    - form: ar aved
      class: v
      field: Doing, going and being
      gloss: to refuse; not to consent to the following proposed action or thing
      concept: refuse-verb
      built: [ar, aved]
    - form: varelad dun ko
      class: v
      field: Doing, going and being
      gloss: to agree with you; to share your belief or judgment. Ko names the other party and can be replaced by a name.
      concept: agree-verb
      built: [varelad, dun, ko]
    - form: malked
      class: v
      field: Doing, going and being
      gloss: to hit; to strike
      concept: hit
      source: {kind: coined}
    - form: kolvad
      class: v
      field: Doing, going and being
      gloss: to kill; to cause death
      concept: kill
      source: {kind: coined}
    - form: lusad
      class: v
      field: Doing, going and being
      gloss: to defend; to protect someone or something against harm
      concept: defend
      source: {kind: coined}
    - form: holimad kordandon hir ko
      class: v
      field: Doing, going and being
      gloss: to attack you; to begin a fight against you. Hir identifies the target in this fixed hostile expression; ko can be replaced by a name.
      concept: attack
      built: [holimad, kordandon, hir, ko]
    - form: alvad hos sedon ol irthavon
      class: v
      field: Doing, going and being
      gloss: to flee; to run away from danger. The source is the place of danger; a named danger source can replace irthavon.
      concept: flee
      built: [alvad, hos, sedon, ol, irthavon]
    - form: vagad irthavon
      class: v
      field: Doing, going and being
      gloss: to threaten; to show one's intention to cause harm. The whole conventional expression signals the speaker's agency and harmful intent, rather than an innocent warning of danger.
      concept: threaten
      built: [vagad, irthavon]
    - form: sistad
      class: v
      field: Doing, going and being
      gloss: to stop; to cease
      concept: stop
      source: {kind: coined}
    - form: sisted
      class: v
      field: Doing, going and being
      gloss: to wait; to remain until an expected time or event
      concept: wait
      source: {kind: coined}
    - form: tambired
      class: v
      field: Doing, going and being
      gloss: to happen; to occur
      concept: happen
      source: {kind: coined}
    - form: krined
      class: v
      field: Doing, going and being
      gloss: to bend; to lean; to bow
      concept: [bend, lean]
      source: {kind: coined}
    - form: krined hir krinemon
      class: v
      field: Doing, going and being
      gloss: to kneel; to bend down onto the knee. The whole posture expression names lowering the body onto a knee.
      concept: kneel
      built: [krined, hir, krinemon]
    - form: kovrad
      class: v
      field: Doing, going and being
      gloss: to cover; to put a covering over something
      concept: cover-verb
      source: {kind: coined}
    - form: ankovrad
      class: v
      field: Doing, going and being
      gloss: to uncover; to remove a covering
      concept: uncover
      source: {kind: coined}
    - form: keltherad
      class: v
      field: Doing, going and being
      gloss: to hide; to conceal an object or person from view
      concept: hide
      source: {kind: coined}
    - form: zundelad
      class: v
      field: Doing, going and being
      gloss: to lock; to fasten with a lock
      concept: lock-verb
      source: {kind: coined}
    - form: anzundelad
      class: v
      field: Doing, going and being
      gloss: to unlock; to release a lock
      concept: unlock
      source: {kind: coined}
    - form: ir alatho sedon
      class: part
      field: Towns, holdings and the road
      gloss: there; in that place over there. Alatho points to the distant place in this fixed location expression.
      concept: there
      built: [ir, alatho, sedon]
    - form: ir zed konalon ol sedon
      class: part
      field: Towns, holdings and the road
      gloss: everywhere; in the whole set of places, with no relevant place excluded
      concept: everywhere
      built: [ir, zed, konalon, ol, sedon]
    - form: nol
      class: part
      field: Towns, holdings and the road
      gloss: beside; at the side of a named thing
      concept: beside
      source: {kind: coined}
    - form: zirun
      class: n n
      field: Towns, holdings and the road
      gloss: the center; the middle
      concept: center
      source: {kind: coined}
    - form: hir sedon thelvar
      class: part
      field: Towns, holdings and the road
      gloss: up; toward a higher place. Thelvar describes the high destination after hir in this fixed movement expression.
      concept: up
      built: [hir, sedon, thelvar]
    - form: hir sedon zel
      class: part
      field: Towns, holdings and the road
      gloss: down; toward a lower place. Zel locates the low destination in this fixed movement expression.
      concept: down
      built: [hir, sedon, zel]
    - form: hir prasedon
      class: part
      field: Towns, holdings and the road
      gloss: forward; toward the front
      concept: forward
      built: [hir, prasedon]
    - form: hir anprasedon
      class: part
      field: Towns, holdings and the road
      gloss: backward; toward the rear
      concept: backward
      built: [hir, anprasedon]
    - form: hir dumva
      class: part
      field: Towns, holdings and the road
      gloss: toward the house; to the house. This whole goal expression names a destination; replace dumva with the actual destination.
      concept: [toward, to]
      built: [hir, dumva]
    - form: hos denon sedon
      class: part
      field: Towns, holdings and the road
      gloss: away; out from this place. Denon identifies the present place from which movement proceeds.
      concept: away
      built: [hos, denon, sedon]
    - form: hos sedon ol dumva
      class: part
      field: Towns, holdings and the road
      gloss: from the house; from a named source location. Replace dumva with the actual source place.
      concept: from
      built: [hos, sedon, ol, dumva]
    - form: teredon ol sedon ek sedon
      class: n n
      field: Towns, holdings and the road
      gloss: distance; the extent between two places. The first sedon and second sedon are replaced by the actual endpoint places.
      concept: distance
      built: [teredon, ol, sedon, ek]
    - form: ken
      class: part
      field: Time and the year
      gloss: when; while; during the time of the following named event or clause. It also asks when an event occurs in an explicit question.
      concept: while
      source: {kind: coined}
    - form: hir kanel ol kolsama
      class: part
      field: Time and the year
      gloss: until the harvest; up to the time of a named event. Replace kolsama with the endpoint event.
      concept: until
      built: [hir, kanel, ol, kolsama]
    - form: hos kanel ol kolsama
      class: part
      field: Time and the year
      gloss: since the harvest; from the time of a named event onward. Replace kolsama with the starting event.
      concept: since-time
      built: [hos, kanel, ol, kolsama]
    - form: ir zed konalon ol kanel
      class: part
      field: Time and the year
      gloss: always; at every relevant time, with none excluded
      concept: always
      built: [ir, zed, konalon, ol, kanel]
    - form: ir zolmos kanel
      class: part
      field: Time and the year
      gloss: often; on many occasions. The whole temporal expression uses kanel for an occasion, without asserting a plural ending.
      concept: often
      built: [ir, zolmos, kanel]
    - form: ir ithros kanel
      class: part
      field: Time and the year
      gloss: rarely; on few occasions. The whole temporal expression uses kanel for an occasion.
      concept: rarely
      built: [ir, ithros, kanel]
    - form: nis ol kanel
      class: adj
      field: Time and the year
      gloss: short; brief in duration. Ol kanel specifies time rather than physical size in this fixed description.
      concept: [short-duration, brief-duration]
      built: [nis, ol, kanel]
    - form: dorandar ol kanel
      class: adj
      field: Time and the year
      gloss: lasting; enduring through time. The whole expression describes sustained duration.
      concept: lasting-duration
      built: [dorandar, ol, kanel]
    - form: tavre kanel
      class: n n
      field: Time and the year
      gloss: twice; two occasions, used as a temporal adjunct to an action
      concept: twice
      built: [tavre, kanel]
    - form: zolmos kanel
      class: n n
      field: Time and the year
      gloss: repeatedly; many occasions, used as a temporal adjunct to an action
      concept: repeatedly
      built: [zolmos, kanel]
    - form: hir denkanai
      class: part
      field: Time and the year
      gloss: yet; up to now. Ar with an action and this temporal expression gives not yet.
      concept: yet
      built: [hir, denkanai]
    - form: urzandon ol korvath
      class: n n
      field: Time and the year
      gloss: dawn; the rising of the sun. The whole expression names dawn-time.
      concept: dawn
      built: [urzandon, ol, korvath]
    - form: nembandon ol korvath
      class: n n
      field: Time and the year
      gloss: dusk; the falling of the sun. The whole expression names sunset twilight.
      concept: dusk
      built: [nembandon, ol, korvath]
    - form: alatho
      class: pron
      field: Numbers and grammar words
      gloss: that; yonder; pointing to a distant person or thing
      concept: that
      source: {kind: coined}
    - form: zed konalon ol verezos
      class: n n
      field: Numbers and grammar words
      gloss: everyone; the whole set of people under discussion, with every person included
      concept: everyone
      built: [zed, konalon, ol, verezos]
    - form: zed konalon ol lathon
      class: n n
      field: Numbers and grammar words
      gloss: everything; the whole set of things under discussion, with every thing included
      concept: everything
      built: [zed, konalon, ol, lathon]
    - form: ozelos urkis
      class: adj
      field: Numbers and grammar words
      gloss: the same; one and identical. The whole identity expression is stronger than mere equality in value.
      concept: same
      built: [ozelos, urkis]
    - form: eza ir kethos sedon
      class: part
      field: Numbers and grammar words
      gloss: where?; in which place? Kethos identifies the questioned place in this fixed location question.
      concept: question-where
      built: [eza, ir, kethos, sedon]
    - form: eza ken
      class: part
      field: Numbers and grammar words
      gloss: when?; at what time?
      concept: question-when
      built: [eza, ken]
    - form: eza kethos ozon
      class: n n
      field: Numbers and grammar words
      gloss: how many?; what number? Ol followed by the counted thing identifies what is counted.
      concept: question-how-many
      built: [eza, kethos, ozon]
    - form: eza kethos zolmon
      class: n n
      field: Numbers and grammar words
      gloss: how much?; what amount? Ol followed by the measured substance identifies what is measured.
      concept: question-how-much
      built: [eza, kethos, zolmon]
    - form: eza hir kedis
      class: part
      field: Numbers and grammar words
      gloss: to whom?; toward which person? Hir marks the recipient or goal in this fixed question.
      concept: question-to-whom
      built: [eza, hir, kedis]
    - form: eza hos kethos sedon
      class: part
      field: Numbers and grammar words
      gloss: from where?; out from which place? Kethos identifies the questioned source place.
      concept: question-from-where
      built: [eza, hos, kethos, sedon]
    - form: eza hir kethis
      class: part
      field: Numbers and grammar words
      gloss: for what purpose?; for what end? Hir marks the sought purpose in this fixed question.
      concept: question-for-what-purpose
      built: [eza, hir, kethis]
    - form: eza ko dokad kethis
      class: call
      field: Numbers and grammar words
      gloss: what do you mean?; what are you saying? Ko is the person addressed and kethis the questioned content of dokad.
      concept: [question-clarification, expression-what-do-you-mean]
      built: [eza, ko, dokad, kethis]
    - form: denon ared varelin
      class: call
      field: Speech, song and the learned
      gloss: yes; this is true. Denon points to the claim being affirmed.
      concept: yes
      built: [denon, ared, varelin]
    - form: denon ar ared varelin
      class: call
      field: Speech, song and the learned
      gloss: no; this is not true. Ar negates the truth of the claim pointed to by denon.
      concept: no
      built: [denon, ar, ared, varelin]
    - form: denon ared varelin varlai
      class: call
      field: Speech, song and the learned
      gloss: indeed; this truly is so, an emphatic assertion of the claim pointed to by denon
      concept: [indeed, of-course]
      built: [denon, ared, varelin, varlai]
    - form: sa dokandon ol ko
      class: part
      field: Speech, song and the learned
      gloss: supposedly; according to what you say. The whole reporting expression attributes the claim to ko without endorsing its truth; replace ko with the actual reporter.
      concept: supposedly
      built: [sa, dokandon, ol, ko]
    - form: tavvarelad
      class: v
      field: Doing, going and being
      gloss: to doubt; to be divided in belief
      concept: doubt-verb
      source: {kind: coined}
    - form: varelad zikai
      class: v
      field: Doing, going and being
      gloss: to suspect; to believe tentatively that something may be so. Zikai marks the uncertainty in this fixed action expression.
      concept: suspect
      built: [varelad, zikai]
    - form: dokad dun ar kezdandon
      class: v
      field: Doing, going and being
      gloss: to guess; to state something without knowledge. The whole conventional expression describes an uncertain answer, rather than a lie told with knowledge.
      concept: guess-verb
      built: [dokad, dun, ar, kezdandon]
    - form: lendad varelon
      class: v
      field: Doing, going and being
      gloss: to assume; to set something down as a belief or premise, without asserting proof
      concept: assume-verb
      built: [lendad, varelon]
    - form: alethvarelad
      class: v
      field: Doing, going and being
      gloss: to disagree; to hold a different judgment from someone
      concept: disagree
      source: {kind: coined}
    - form: hir denon
      class: part
      field: Numbers and grammar words
      gloss: therefore; for this reason. Denon points to the preceding proposition, treated as the reason for the following one.
      concept: therefore
      built: [hir, denon]
    - form: zai denon ar ared varelin tha en tigad
      class: call
      field: Numbers and grammar words
      gloss: otherwise I go; if this is not true, then I go. Denon points to the preceding proposition; replace en tigad with the actual consequence.
      concept: otherwise
      built: [zai, denon, ar, ared, varelin, tha, en, tigad]
    - form: zai ko lokad ves ko ar lokad
      class: conj
      field: Numbers and grammar words
      gloss: whether you come or do not come. Both alternatives are stated; replace the repeated subject and action to name another open alternative.
      concept: whether
      built: [zai, ko, lokad, ves, ar]
    - form: denon ared
      class: part
      field: Numbers and grammar words
      gloss: that is; this means. This fixed introductory expression points to the preceding claim and introduces its explanatory restatement.
      concept: that-is
      built: [denon, ared]
    - form: dokad harlen
      class: part
      field: Numbers and grammar words
      gloss: namely; to say its name. This fixed introductory expression gives the exact identification following a general description.
      concept: namely
      built: [dokad, harlen]
    - form: hos denon
      class: part
      field: Numbers and grammar words
      gloss: except this; with this left outside the set. Replace denon with the actual excluded member.
      concept: except
      built: [hos, denon]
    - form: melvarathi nis
      class: adj
      field: Qualities
      gloss: tiny; very small in absolute size, rather than merely smallest within a set
      concept: tiny
      built: [melvarathi, nis]
    - form: alvos
      class: adj
      field: Qualities
      gloss: fast; moving or happening quickly
      concept: fast
      source: {kind: coined}
    - form: mazeron dadro
      class: adj
      field: Qualities
      gloss: better; more good than the stated comparison. Mazer introduces the compared alternative in the concrete use.
      concept: better
      built: [mazeron, dadro]
    - form: dadro mazer zed konalon
      class: adj
      field: Qualities
      gloss: best; better than the whole comparison set of other relevant alternatives. The described subject is excluded from that set; all the other relevant alternatives are included after mazer, not merely one rival.
      concept: best
      built: [dadro, mazer, zed, konalon]
    - form: solkimos ol gerpalo
      class: adj
      field: Qualities
      gloss: important; weighty in duty or consequence. The whole expression describes what is at stake, not physical weight alone.
      concept: important
      built: [solkimos, ol, gerpalo]
    - form: nis ol gerpalo
      class: adj
      field: Qualities
      gloss: trivial; small in consequence or importance
      concept: trivial
      built: [nis, ol, gerpalo]
    - form: gerpalen
      class: adj
      field: Qualities
      gloss: required; necessary; needed for the stated act or purpose
      concept: [necessary, required]
      source: {kind: coined}
    - form: kerad solteros verdar
      class: v
      field: Doing, going and being
      gloss: to be valuable; to have substantial worth. Solteros describes the high value of verdar in this fixed expression.
      concept: valuable
      built: [kerad, solteros, verdar]
    - form: kerad ar verdar
      class: v
      field: Doing, going and being
      gloss: to be worthless; to have no worth at all. Ar verdar gives zero worth in this conventional expression, not merely a low price.
      concept: worthless
      built: [kerad, ar, verdar]
    - form: ozelos sa
      class: adj
      field: Qualities
      gloss: similar; equal in some respect to the thing following sa. The relevant respect comes from context.
      concept: similar
      built: [ozelos, sa]
    - form: ar dunad
      class: v
      field: Doing, going and being
      gloss: to be unable; cannot perform the following named action. This denies ability, not permission.
      concept: cannot
      built: [ar, dunad]
    - form: estharad
      class: v
      field: Doing, going and being
      gloss: to have permission; to be permitted to perform the following named action. This grants permission without asserting ability.
      concept: may-permission
      source: {kind: coined}
    - form: zikai tambired
      class: v
      field: Doing, going and being
      gloss: might happen; may possibly occur. Zikai marks possibility and does not grant permission.
      concept: might-possibility
      built: [zikai, tambired]
    - form: gerpalad
      class: v
      field: Doing, going and being
      gloss: to be obliged; to be under a requirement to perform the following named action
      concept: must
      source: {kind: coined}
    - form: gerpalad ar ertad
      class: v
      field: Doing, going and being
      gloss: must not act; to be obliged to refrain. Ar negates the action after gerpalad, not the obligation; replace ertad with the prohibited action.
      concept: must-not
      built: [gerpalad, ar, ertad]
    - form: dadrad
      class: v
      field: Doing, going and being
      gloss: to be well advised; ought to perform the following named action. This is advice, not compulsion.
      concept: ought
      source: {kind: coined}
    - form: estharen
      class: adj
      field: Numbers and grammar words
      gloss: allowed; permitted by the relevant person or authority, whether or not a matter of law
      concept: allowed
      source: {kind: coined}
    - form: anestharen
      class: adj
      field: Numbers and grammar words
      gloss: forbidden; under an actual prohibition by the relevant person or authority, rather than merely lacking express permission
      concept: forbidden
      source: {kind: coined}
    - form: estharen ek ar gerpalen
      class: adj
      field: Numbers and grammar words
      gloss: optional; permitted and not required. The whole expression excludes both compulsion and prohibition.
      concept: optional
      built: [estharen, ek, ar, gerpalen]
    - form: esthared
      class: v
      field: Doing, going and being
      gloss: to permit a named person to perform the action under discussion; to grant permission
      concept: permit
      source: {kind: coined}
    - form: anesthared
      class: v
      field: Doing, going and being
      gloss: to prohibit a named person from performing the action under discussion; to impose a prohibition
      concept: prohibit
      source: {kind: coined}
    - form: dadro nardelon
      class: call
      field: Speech, song and the learned
      gloss: hello; good day, an ordinary daytime greeting
      concept: hello
      built: [dadro, nardelon]
    - form: en aved dadro kanel hir ko
      class: call
      field: Speech, song and the learned
      gloss: goodbye; I wish you good time. The whole conventional friendly parting wish addresses ko, you, without issuing an order.
      concept: goodbye
      built: [en, aved, dadro, kanel, hir, ko]
    - form: dadro lokandon
      class: call
      field: Speech, song and the learned
      gloss: welcome; a good coming, a greeting offered by a host to an arriving guest
      concept: expression-welcome
      built: [dadro, lokandon]
    - form: en aved
      class: call
      field: Speech, song and the learned
      gloss: please; I would like it, a courteous request whose desired act is understood from the exchange
      concept: expression-please
      built: [en, aved]
    - form: en membrad orhena
      class: call
      field: Speech, song and the learned
      gloss: thank you; I gratefully remember the kindness, addressed to the person thanked
      concept: expression-thank-you
      built: [en, membrad, orhena]
    - form: denon ared ar nezora
      class: call
      field: Speech, song and the learned
      gloss: you are welcome; this is no debt, a response to thanks that releases the recipient from repayment
      concept: expression-youre-welcome
      built: [denon, ared, ar, nezora]
    - form: en aved ko linkad en
      class: call
      field: Speech, song and the learned
      gloss: excuse me; I ask you to let me pass or leave me room. The whole courteous request makes ko the actor of linkad and en its object.
      concept: expression-excuse-me
      built: [en, aved, ko, linkad]
    - form: en thaurad zelmira
      class: call
      field: Speech, song and the learned
      gloss: I am sorry; I harbor sorrow for what happened, an expression of emotional regret rather than bodily pain
      concept: expression-sorry
      built: [en, thaurad, zelmira]
    - form: en aved ko anorhenad en
      class: call
      field: Speech, song and the learned
      gloss: forgive me; I ask you to forgive me. In this courteous request ko is the forgiving person and en the person forgiven.
      concept: expression-forgive-me
      built: [en, aved, ko, anorhenad]
    - form: ko thavrelad
      class: call
      field: Speech, song and the learned
      gloss: listen!; a direct appeal to the addressed person to listen attentively
      concept: expression-listen
      built: [ko, thavrelad]
    - form: ko silkad
      class: call
      field: Speech, song and the learned
      gloss: look!; a direct appeal to the addressed person to look
      concept: expression-look
      built: [ko, silkad]
    - form: ko sisted
      class: call
      field: Speech, song and the learned
      gloss: wait!; a direct appeal to the addressed person to wait
      concept: expression-wait
      built: [ko, sisted]
    - form: ko lokad ir denon sedon
      class: call
      field: Speech, song and the learned
      gloss: come here!; a direct appeal to the addressed person to come to this place
      concept: expression-come-here
      built: [ko, lokad, ir, denon, sedon]
    - form: ko tigad hos denon sedon
      class: call
      field: Speech, song and the learned
      gloss: go away!; a direct appeal to the addressed person to leave this place
      concept: expression-go-away
      built: [ko, tigad, hos, denon, sedon]
    - form: ko zumbrad en
      class: call
      field: Speech, song and the learned
      gloss: help!; a direct appeal asking the addressed person to help the speaker
      concept: expression-help
      built: [ko, zumbrad, en]
    - form: ko sistad
      class: call
      field: Speech, song and the learned
      gloss: stop!; a direct appeal to the addressed person to stop
      concept: expression-stop
      built: [ko, sistad]
    - form: eza ko dokad antigai
      class: call
      field: Speech, song and the learned
      gloss: pardon?; please say that again. This fixed question politely requests a repetition of the previous utterance.
      concept: expression-pardon
      built: [eza, ko, dokad, antigai]
    - form: en lambired
      class: call
      field: Speech, song and the learned
      gloss: I understand, an ordinary acknowledgment of comprehension
      concept: expression-i-understand
      built: [en, lambired]
    - form: en ar lambired
      class: call
      field: Speech, song and the learned
      gloss: I do not understand, an ordinary acknowledgment of lack of comprehension
      concept: expression-i-do-not-understand
      built: [en, ar, lambired]
    - form: eza ko dokad denon sa kethis
      class: call
      field: Speech, song and the learned
      gloss: how do you say this?; in what manner do you say it? Denon names or points to the desired expression.
      concept: expression-how-do-you-say
      built: [eza, ko, dokad, denon, sa, kethis]
    - form: eza kethis harlen ol denon
      class: call
      field: Speech, song and the learned
      gloss: what is this called?; what is the name of this? A fixed question without an expressed copula.
      concept: expression-what-is-this-called
      built: [eza, kethis, harlen, ol, denon]
    - form: eza varlai
      class: call
      field: Speech, song and the learned
      gloss: really?; requesting confirmation, expressing surprise or asking ironically
      concept: expression-really
      built: [eza, varlai]
    - form: ar urkis
      class: call
      field: Speech, song and the learned
      gloss: not at all; not even one degree, an emphatic negative response
      concept: expression-not-at-all
      built: [ar, urkis]
    - form: konalon ol sorthalon
      class: n n
      field: Kings, councils and the free city
      gloss: a tribe; an associated group of clans. In this conventional collective expression sorthalon identifies the clan units making up the group.
      concept: tribe
      built: [konalon, ol, sorthalon]
    - form: zesima ankelos
      class: n f
      field: Kings, councils and the free city
      gloss: a tradition; an old inherited custom. The whole expression identifies a custom handed down over time.
      concept: tradition
      built: [zesima, ankelos]
    - form: henthos
      class: n m
      field: Kings, councils and the free city
      gloss: a rule; a stated standard governing conduct
      concept: rule
      source: {kind: coined}
    - form: esthvelda
      class: n f
      field: Kings, councils and the free city
      gloss: justice; fair regard for each person's rights and due
      concept: justice
      source: {kind: coined}
    - form: anesthvelda
      class: n f
      field: Kings, councils and the free city
      gloss: injustice; denial of a person's rights or due
      concept: injustice
      source: {kind: coined}
    - form: dadro ol gerpalo
      class: adj
      field: Kings, councils and the free city
      gloss: right; morally good or acceptable, distinct from merely correct or right-hand direction
      concept: right-ethical
      built: [dadro, ol, gerpalo]
    - form: korethos ol gerpalo
      class: adj
      field: Kings, councils and the free city
      gloss: wrong; morally bad or unacceptable, not merely unlawful
      concept: wrong-ethical
      built: [korethos, ol, gerpalo]
    - form: ervon
      class: n n
      field: Kings, councils and the free city
      gloss: freedom; the condition of being free, rather than only citizenship of a free city
      concept: freedom
      source: {kind: coined}
    - form: hrenkon
      class: n n
      field: Kings, councils and the free city
      gloss: property; a thing owned
      concept: property
      source: {kind: coined}
    - form: zolmos hrenkon
      class: n n
      field: Kings, councils and the free city
      gloss: wealth; a great amount of property or means
      concept: wealth
      built: [zolmos, hrenkon]
    - form: ithros hrenkon
      class: n n
      field: Kings, councils and the free city
      gloss: poverty; little property or means
      concept: poverty
      built: [ithros, hrenkon]
    - form: kerandon ol hrenkon
      class: n n
      field: Kings, councils and the free city
      gloss: ownership; the holding of property as one's own, rather than temporary physical possession
      concept: ownership
      built: [kerandon, ol, hrenkon]
    - form: keltheron lathon
      class: n n
      field: Kings, councils and the free city
      gloss: a secret; a matter kept hidden. This whole general expression names concealed information or affairs, without limiting them to a craft secret.
      concept: secret
      built: [keltheron, lathon]
    - form: arelon
      class: n n
      field: Qualities
      gloss: a being; an entity that exists
      concept: being
      source: {kind: coined}
    - form: pelzandon ol enthamis
      class: n n
      field: Qualities
      gloss: a transformation; a change of form or appearance
      concept: transformation
      built: [pelzandon, ol, enthamis]
    - form: tambando ol holethon
      class: n n
      field: Qualities
      gloss: an effect; what is brought about by a cause
      concept: effect
      built: [tambando, ol, holethon]
    - form: arelos
      class: adj
      field: Qualities
      gloss: real; existing in fact
      concept: real
      source: {kind: coined}
    - form: anarelos
      class: adj
      field: Qualities
      gloss: unreal; not existing in fact
      concept: unreal
      source: {kind: coined}
    - form: verdar
      class: n
      field: Qualities
      gloss: worth; the value of a thing, whether or not it is offered at a price
      source: {kind: coined}
    - form: keltheron
      class: adj
      field: Qualities
      gloss: hidden; kept out of view or knowledge
      source: {kind: coined}
    - form: dun denon
      class: part
      field: Numbers and grammar words
      gloss: also; together with this. The whole additive expression adds an item or proposition to the preceding one.
      concept: also
      built: [dun, denon]
    - form: korneth
      class: n m
      field: The company and the trade of arms
      gloss: "horse"
      source: {kind: coined}

    - form: korna
      class: n f
      field: Speech, song and the learned
      gloss: "mare"
      source: {kind: coined}

    - form: kornuro
      class: n n
      field: Speech, song and the learned
      gloss: "foal"
      source: {kind: coined}

    - form: kornazdo
      class: n m
      field: The company and the trade of arms
      gloss: "horse-judge"
      source: {kind: coined}
      built: [korneth, nazdo]

    - form: soral
      class: n n
      field: The word given
      gloss: "vowel sound"
      source: {kind: coined}

    - form: teth
      class: n n
      field: Speech, song and the learned
      gloss: "tooth"
      source: {kind: coined}

    - form: tendra
      class: n f
      field: Time and the year
      gloss: "age in years"
      source: {kind: coined}

    - form: karna
      class: n f
      field: Speech, song and the learned
      gloss: "stanza of eight lines"
      source: {kind: coined}

    - form: sormo
      class: n n
      field: Speech, song and the learned
      gloss: "song or sung verse"
      source: {kind: coined}

    - {form: nar, class: n n, field: Time and the year, gloss: "day", source: {kind: coined}}

    - {form: tarnela, class: n f, field: Time and the year, gloss: "year", source: {kind: coined}}

    - form: karza
      class: num
      field: Numbers and grammar words
      gloss: "three"
      source: {kind: coined}

    - form: selta
      class: num
      field: Numbers and grammar words
      gloss: "six"
      source: {kind: coined}

    - form: urkis
      class: num
      field: Numbers and grammar words
      gloss: [one]
      source: {kind: coined}
      concept: one
    - form: zelma
      class: n f
      field: Coin and trade
      gloss: "coin or money paid"
      source: {kind: coined}

    - form: langa
      class: n f
      field: Speech, song and the learned
      gloss: "long narrative poem"
      source: {kind: coined}

    - form: karna ol langa
      class: n n
      field: Speech, song and the learned
      gloss: "line of a long poem"
      built: [karna, ol, langa]

    - form: nurma
      class: n f
      field: Speech, song and the learned
      gloss: "mother"
      source: {kind: coined}

    - form: nurela
      class: n f
      field: Speech, song and the learned
      gloss: "girl"
      source: {kind: coined}

    - form: nuron
      class: n n
      field: Speech, song and the learned
      gloss: "boy"
      source: {kind: coined}

    - form: elte
      class: n n
      field: Speech, song and the learned
      gloss: "father"
      source: {kind: coined}

    - form: moldre
      class: n n
      field: The company and the trade of arms
      gloss: "mule"
      source: {kind: coined}

    - form: mulene
      class: n n
      field: Speech, song and the learned
      gloss: "miller"
      source: {kind: coined}

    - form: olmela
      class: n f
      field: Speech, song and the learned
      gloss: "lease"
      source: {kind: coined}

    - form: zembre
      class: n n
      field: Speech, song and the learned
      gloss: "signature or signed name"
      source: {kind: coined}

    - form: zermad
      class: v
      field: Doing, going and being
      gloss: "sign a document with one's name"
      source: {kind: coined}

    - form: kelza
      class: n f
      field: The company and the trade of arms
      gloss: "crossbow"
      source: {kind: coined}

    - form: kelzaro
      class: n m
      field: The company and the trade of arms
      gloss: "crossbowman"
      source: {kind: coined}
      built: [kelza]

    - form: temel
      class: n f
      field: Speech, song and the learned
      gloss: "theme for a verse bout"
      source: {kind: coined}

    - form: arnad
      class: v
      field: Doing, going and being
      gloss: "stamp one's feet in judgment"
      source: {kind: coined}

    - form: navera
      class: n f
      field: Speech, song and the learned
      gloss: "lantern"
      source: {kind: coined}

    - form: pelza
      class: n f
      field: Coin and trade
      gloss: "wage or pay"
      source: {kind: coined}

    - form: tharo
      class: n n
      field: Speech, song and the learned
      gloss: "roof"
      source: {kind: coined}

    - form: sormar
      class: n n
      field: Speech, song and the learned
      gloss: "singer of a verse-duel"
      source: {kind: coined}

    - form: urzele
      class: num
      field: Numbers and grammar words
      gloss: "each"
      source: {kind: coined}

    - form: venora
      class: n f
      field: Speech, song and the learned
      gloss: "woman"
      source: {kind: coined}

    - form: orven
      class: n m
      field: Speech, song and the learned
      gloss: [a bird; a feathered animal, man]
      source: {kind: coined}
      concept: bird
    - form: nural
      class: n n
      field: The coast and the sea
      gloss: "spring season"
      source: {kind: coined}

    - form: mustra
      class: n f
      field: Speech, song and the learned
      gloss: "muster or assembly for enrollment"
      source: {kind: coined}

    - form: temadar
      class: n n
      field: Speech, song and the learned
      gloss: "theme-giver of a verse-duel"
      source: {kind: coined}

    - form: threka
      class: n f
      field: Time and the year
      gloss: "a spring muster"
      source: {kind: coined}

    - form: welri
      class: num
      field: Numbers and grammar words
      gloss: "any"
      source: {kind: coined}

    - form: thur
      class: part
      field: Numbers and grammar words
      gloss: "through"
      source: {kind: coined}

    - form: koretha
      class: n f
      field: Speech, song and the learned
      gloss: "bad practice or fault in conduct"
      source: {kind: coined}

    - form: matha
      class: n f
      field: Speech, song and the learned
      gloss: "a measure applied in judging"
      source: {kind: coined}

    - form: andunela
      class: n f
      field: Speech, song and the learned
      gloss: "hard effort"
      source: {kind: coined}

    - form: solka
      class: n f
      field: Speech, song and the learned
      gloss: "weight carried as an obligation"
      source: {kind: coined}

    - form: karzad
      class: v
      field: Doing, going and being
      gloss: "manage a holding"
      source: {kind: coined}

    - form: threma
      class: n f
      field: Speech, song and the learned
      gloss: "a matter understood through experience"
      source: {kind: coined}

    - form: thilra
      class: n f
      field: Speech, song and the learned
      gloss: "boundary line"
      source: {kind: coined}

    - form: thidre
      class: n n
      field: Speech, song and the learned
      gloss: "notary"
      source: {kind: coined}

    - form: pelmone
      class: n n
      field: The word given
      gloss: "a person's thought or judgment"
      source: {kind: coined}

    - {form: nathre, class: n n, field: Time and the year, gloss: "night", source: {kind: coined}}

    - form: okande
      class: n n
      field: Speech, song and the learned
      gloss: "sight or view"
      source: {kind: coined}

    - form: korla
      class: n f
      field: Coin and trade
      gloss: "yard of a house or fair"
      source: {kind: coined}

    - form: ankelmelo
      class: adj
      field: Qualities
      gloss: "sound in bodily health"
      source: {kind: coined}

    - form: kurelor
      class: n n
      field: Speech, song and the learned
      gloss: "buyer"
      source: {kind: coined}

    - form: zarlad
      class: v
      field: Doing, going and being
      gloss: "swear an oath"
      source: {kind: coined}

    - form: setdokad
      class: v
      field: Doing, going and being
      gloss: "tell a deliberate lie"
      source: {kind: coined}

    - {form: anralvo, class: adj, field: Qualities, gloss: "slow", source: {kind: coined}}

    - form: orthemadon
      class: n n
      field: Speech, song and the learned
      gloss: "completion or ending"
      source: {kind: coined}

    - form: seted
      class: v
      field: Doing, going and being
      gloss: "cheat a person of agreed payment"
      source: {kind: coined}

    - form: sathad
      class: v
      field: Doing, going and being
      gloss: "plant a crop"
      source: {kind: coined}

    - form: kolsamo
      class: n n
      field: Speech, song and the learned
      gloss: "mowing or reaping"
      source: {kind: coined}

    - form: valero
      class: n n
      field: Land, the high country and the weather
      gloss: road
      source: {kind: coined}
    - form: deno
      class: n n
      field: Speech, song and the learned
      gloss: "the matter just stated"
      source: {kind: coined}

    - form: kraveldo
      class: n n
      field: Speech, song and the learned
      gloss: "crow"
      source: {kind: coined}

    - form: tambande
      class: n n
      field: Speech, song and the learned
      gloss: "finished work"
      source: {kind: coined}

    - {form: kalga, class: n f, field: The word given, gloss: "gate", source: {kind: coined}}

    - form: arvo
      class: n m
      field: The village and its shrine
      gloss: "god"
      source: {kind: coined}

    - {form: edran, class: n n, field: The word given, gloss: "ladder", source: {kind: coined}}

    - form: siretha
      class: n f
      field: The coast and the sea
      gloss: [a river; running water, river]
      source: {kind: coined}
      concept: river
    - {form: sulkon, class: n n, field: The word given, gloss: "cough", source: {kind: coined}}

    - form: sulkad
      class: v
      field: Doing, going and being
      gloss: "cough"
      source: {kind: coined}

    - {form: nalvo, class: n n, field: The word given, gloss: "bed", source: {kind: coined}}

    - form: gorad
      class: v
      field: Doing, going and being
      gloss: "shoot a crossbow"
      source: {kind: coined}

    - form: anavren
      class: adj
      field: Qualities
      gloss: "accidental, without intention"
      source: {kind: coined}

    - form: arvil
      class: n n
      field: The coast and the sea
      gloss: "season"
      source: {kind: coined}

    - form: othra
      class: n f
      field: The word given
      gloss: "rite, including funeral rites"
      source: {kind: coined}

    - form: lambis
      class: n f
      field: Speech, song and the learned
      gloss: "a word spoken"
      source: {kind: coined}

    - form: Thizaro Lambis
      class: n f
      field: Speech, song and the learned
      gloss: "the Sealed Word, the Order's institutional name"
      built: [thizaro, lambis]

    - form: pel
      class: n n
      field: The company and the trade of arms
      gloss: "crossbow bolt"
      source: {kind: coined}

    - {form: geril, class: n n, field: The word given, gloss: "arrow", source: {kind: coined}}

    - form: nizelad
      class: v
      field: Doing, going and being
      gloss: "bite"
      source: {kind: coined}

    - {form: mandro, class: adj, field: Qualities, gloss: "empty", source: {kind: coined}}

    - form: pral
      class: part
      field: Numbers and grammar words
      gloss: "before in time or sequence"
      source: {kind: coined}

    - form: lither
      class: part
      field: Numbers and grammar words
      gloss: "behind a person in a marching order"
      source: {kind: coined}

    - form: huzad
      class: v
      field: Doing, going and being
      gloss: "face or turn one's face toward"
      source: {kind: coined}

    - form: zured
      class: v
      field: Doing, going and being
      gloss: "strike or erase a name from a roll"
      source: {kind: coined}

    - form: nelvos
      class: adj
      field: Qualities
      gloss: [cold; having a low temperature, cold]
      source: {kind: coined}
      concept: cold
    - form: lomeros
      class: adj
      field: Qualities
      gloss: [soft to the touch, gentle]
      source: {kind: coined}
      concept: soft
    - form: ansolkimos
      class: adj
      field: Qualities
      gloss: [light in weight, light in weight or lighter than an earlier state]
      source: {kind: coined}
      concept: light-weight
    - form: dolkon
      class: n n
      field: The household
      gloss: "back of a person"
      source: {kind: coined}

    - form: zelmad
      class: v
      field: Doing, going and being
      gloss: "pay an agreed wage or penalty"
      source: {kind: coined}

    - {form: pelre, class: adj, field: Qualities, gloss: "new", source: {kind: coined}}

    - form: hramad
      class: v
      field: Doing, going and being
      gloss: "continue"
      source: {kind: coined}

    - form: hurpad
      class: v
      field: Doing, going and being
      gloss: "fill a place or vessel"
      source: {kind: coined}

    - form: merad
      class: v
      field: Doing, going and being
      gloss: "earn through a deed"
      source: {kind: coined}

    - form: aldor
      class: n n
      field: The coast and the sea
      gloss: "river bank"
      source: {kind: coined}

    - form: pethrandon
      class: n n
      field: The word given
      gloss: "an answer"
      source: {kind: coined}

    - form: thelor
      class: n n
      field: Land, the high country and the weather
      gloss: plateau
      source: {kind: coined}
    - form: legreth
      class: n f
      field: The company and the trade of arms
      gloss: "legion"
      source: {kind: coined}

    - form: legro
      class: n m
      field: The company and the trade of arms
      gloss: "legate commanding a legion"
      source: {kind: coined}

    - form: bandro
      class: n n
      field: The old mountain speech
      gloss: "military standard"
      source: {kind: coined}

    - form: gardro
      class: n n
      field: The old mountain speech
      gloss: "military engineer"
      source: {kind: coined}

    - form: kordre
      class: n f
      field: The old mountain speech
      gloss: "shield"
      source: {kind: coined}

    - form: tordar
      class: n n
      field: Kings, councils and the free city
      gloss: "lord holding territory"
      source: {kind: coined}

    - form: orzel
      class: n n
      field: Kings, councils and the free city
      gloss: "lordship's territory"
      source: {kind: coined}

    - {form: ethro, class: n n, field: The word given, gloss: "witness", source: {kind: coined}}

    - form: samed
      class: v
      field: Doing, going and being
      gloss: "answer a public accusation"
      source: {kind: coined}

    - form: thira
      class: n f
      field: The old mountain speech
      gloss: "water trough"
      source: {kind: coined}

    - form: ker
      class: n n
      field: The old mountain speech
      gloss: "knife"
      source: {kind: coined}

    - form: nenos
      class: adj
      field: Qualities
      gloss: "plain and direct in speech"
      source: {kind: coined}

    - form: galthos
      class: adj
      field: Qualities
      gloss: "hard or unyielding"
      source: {kind: coined}

    - form: gauro
      class: n n
      field: The old mountain speech
      gloss: "horn used for military signals"
      source: {kind: coined}

    - form: goured
      class: v
      field: Doing, going and being
      gloss: "blow a horn"
      source: {kind: coined}

    - form: pelad
      class: v
      field: Doing, going and being
      gloss: "paint a shield or object"
      source: {kind: coined}

    - form: kornel
      class: n n
      field: The old mountain speech
      gloss: "quilted coat"
      source: {kind: coined}

    - form: ardal
      class: n n
      field: The old mountain speech
      gloss: "iron"
      source: {kind: coined}

    - form: lotaro
      class: n n
      field: The old mountain speech
      gloss: "iron bar"
      source: {kind: coined}

    - form: tulven
      class: n n
      field: The old mountain speech
      gloss: "cloak"
      source: {kind: coined}

    - form: thalve
      class: n n
      field: The household
      gloss: "head of a person"
      source: {kind: coined}

    - form: dekazu
      class: n n
      field: The old mountain speech
      gloss: [a hand; also the power a master holds over a person, hand]
      source: {kind: coined}
      concept: hand
    - form: kordar
      class: n m
      field: The company and the trade of arms
      gloss: "soldier hired for a campaign"
      source: {kind: coined}

    - form: granad
      class: v
      field: Doing, going and being
      gloss: "balance a heavy stone"
      source: {kind: coined}

    - form: lebro
      class: n n
      field: The old mountain speech
      gloss: "lever"
      source: {kind: coined}

    - form: selad
      class: v
      field: Doing, going and being
      gloss: "whet a weapon edge"
      source: {kind: coined}

    - {form: galona, class: n f, field: Time and the year, gloss: "hour", source: {kind: coined}}

    - form: zilko
      class: n n
      field: The old mountain speech
      gloss: "echo"
      source: {kind: coined}

    - form: lomed
      class: v
      field: Doing, going and being
      gloss: "laugh"
      source: {kind: coined}

    - form: kurnel
      class: n n
      field: The old mountain speech
      gloss: "quiver"
      source: {kind: coined}

    - form: perad
      class: v
      field: Doing, going and being
      gloss: "spare a person from killing"
      source: {kind: coined}

    - form: melkar
      class: n n
      field: The old mountain speech
      gloss: "meat"
      source: {kind: coined}

    - form: luren
      class: n n
      field: The old mountain speech
      gloss: "end of a passage or account"
      source: {kind: coined}

    - form: zelorma
      class: n f
      field: The old mountain speech
      gloss: "low country"
      source: {kind: coined}
      built: [zel, orma]

    - form: kernra
      class: n f
      field: Land, the high country and the weather
      gloss: grain
      source: {kind: coined}
    - form: thar
      class: n n
      field: The old mountain speech
      gloss: "staff or pole"
      source: {kind: coined}

    - form: barthar
      class: n n
      field: Land, the high country and the weather
      gloss: baggage train or its loads
      source: {kind: coined}
    - form: zelvema
      class: n f
      field: The old mountain speech
      gloss: "edge or lip of a height"
      source: {kind: coined}

    - form: lenthos
      class: adj
      field: Qualities
      gloss: "easy to travel"
      source: {kind: coined}

    - form: tambavon
      class: n n
      field: The old mountain speech
      gloss: [a purpose; the intended end of an action, intended design of a military action]
      source: {kind: coined}
      concept: purpose
    - form: kalman
      class: n n
      field: The body, life and death
      gloss: "dead body or dead person"
      source: {kind: coined}

    - form: kelmad
      class: v
      field: Doing, going and being
      gloss: "curse a person"
      source: {kind: coined}

    - form: zenoton
      class: n n
      field: The household
      gloss: "a reason for an act"
      source: {kind: coined}

    - form: pethandon
      class: n n
      field: Kings, councils and the free city
      gloss: [a question; an asking, an asking or request]
      source: {kind: coined}
    - form: gathad
      class: v
      field: Doing, going and being
      gloss: "expend people in a military action"
      source: {kind: coined}

    - form: korema
      class: n f
      field: The old mountain speech
      gloss: "cliff face"
      source: {kind: coined}

    - form: madro
      class: n n
      field: Land, the high country and the weather
      gloss: mouth of a person or gorge
      source: {kind: coined}
    - form: nasdelos
      class: adj
      field: Qualities
      gloss: "correct in statement or conduct"
      source: {kind: coined}

    - form: dalmor
      class: n n
      field: The old mountain speech
      gloss: "shoulder"
      source: {kind: coined}

    - form: loztalor
      class: n n
      field: Land, the high country and the weather
      gloss: bag of stones
      source: {kind: coined}
    - form: makra
      class: n f
      field: The old mountain speech
      gloss: "carried stores"
      source: {kind: coined}

    - form: alatar
      class: adv
      field: Numbers and grammar words
      gloss: "far away"
      source: {kind: coined}

    - form: trumed
      class: v
      field: Doing, going and being
      gloss: "drive an animal forward"
      source: {kind: coined}

    - form: tirkel
      class: n n
      field: The old mountain speech
      gloss: "wheel"
      source: {kind: coined}

    - form: karvamon
      class: n n
      field: The old mountain speech
      gloss: "smoke"
      source: {kind: coined}

    - form: ilteron
      class: n n
      field: The old mountain speech
      gloss: "sky"
      source: {kind: coined}

    - {form: kaure, class: adj, field: Qualities, gloss: "black", source: {kind: coined}}

    - form: semba
      class: n f
      field: The old mountain speech
      gloss: "join between adjoining shields or boards"
      source: {kind: coined}

    - form: luthron
      class: n n
      field: Time and the year
      gloss: "daylight"
      source: {kind: coined}

    - form: luthros
      class: adj
      field: Qualities
      gloss: "bright with daylight"
      source: {kind: coined}

    - form: nardzirun
      class: n n
      field: The old mountain speech
      gloss: "noon"
      source: {kind: coined}

    - form: antigkramon
      class: n n
      field: The old mountain speech
      gloss: "military recall sounded on horns"
      source: {kind: coined}

    - form: anervon
      class: n n
      field: The old mountain speech
      gloss: "being trapped or held without an exit"
      source: {kind: coined}

    - {form: thauron, class: n n, field: The household, gloss: "garrison", source: {kind: coined}}

    - form: vevelda
      class: n f
      field: The old mountain speech
      gloss: "pride"
      source: {kind: coined}

    - form: kovrathal
      class: n n
      field: The old mountain speech
      gloss: "helmet"
      source: {kind: coined}

    - form: dak
      class: n n
      field: The old mountain speech
      gloss: "depth"
      source: {kind: coined}

    - form: ithros
      class: num
      field: Numbers and grammar words
      gloss: [few, little in quantity; few, few or diminished in quantity]
      source: {kind: coined}
      concept: [few, little-quantity]
    - form: lamothos
      class: n n
      field: The household
      gloss: [the arm, arm of a person]
      source: {kind: coined}
      concept: arm
    - form: anthurkos
      class: adj
      field: Qualities
      gloss: "weak through exertion"
      source: {kind: coined}

    - form: lomandon
      class: n n
      field: The old mountain speech
      gloss: "laughter"
      source: {kind: coined}

    - form: urtis
      class: adv
      field: Numbers and grammar words
      gloss: "only"
      source: {kind: coined}

    - form: letima
      class: n f
      field: The old mountain speech
      gloss: "list"
      source: {kind: coined}

    - form: karzore
      class: num
      field: Numbers and grammar words
      gloss: "third"
      source: {kind: coined}

    - form: samdon
      class: n n
      field: The old mountain speech
      gloss: "height"
      source: {kind: coined}

    - form: enthe
      class: adj
      field: Qualities
      gloss: "sheer or vertical like a wall"
      source: {kind: coined}

    - form: salkon
      class: n n
      field: The coast and the sea
      gloss: [a shore, coast]
      source: {kind: coined}
      concept: shore
    - form: lokanti
      class: adv
      field: Numbers and grammar words
      gloss: "in future time"
      source: {kind: coined}

    - form: solkadon
      class: adv
      field: Numbers and grammar words
      gloss: "slowly"
      source: {kind: coined}

    - form: helzed
      class: v
      field: "Doing, going and being"
      gloss: "send someone or something toward a destination or away"
      source: {kind: coined}
    - form: talerad
      class: v
      field: "Doing, going and being"
      gloss: "cut or carve material, including a road through rock"
      source: {kind: coined}
    - form: karuna
      class: n f
      field: "Towns, holdings and the road"
      gloss: "a cart for carrying people or goods"
      source: {kind: coined}
    - form: solten
      class: n n
      field: "The body, life and death"
      gloss: "a side or flank; one surface beside the front and back"
      source: {kind: coined}
    - form: lozandon
      class: n n
      field: "Doing, going and being"
      gloss: "a burden or load to be carried"
      source: {kind: coined}
    - form: antigandon
      class: n n
      field: "Doing, going and being"
      gloss: "a return; going back to an earlier place"
      source: {kind: coined}
    - form: helzandon
      class: n n
      field: "Doing, going and being"
      gloss: "a throw or cast of an object"
      source: {kind: coined}
    - form: gorandon
      class: n n
      field: "The company and the trade of arms"
      gloss: "a shot from a bow or crossbow"
      source: {kind: coined}
    - form: umeltad
      class: v
      field: "Doing, going and being"
      gloss: "rest or pause for bodily recovery"
      source: {kind: coined}
    - form: hreth
      class: n n
      field: "Land, the high country and the weather"
      gloss: "a ford; a shallow crossing in a river"
      source: {kind: coined}
    - form: lendandon
      class: n n
      field: "Doing, going and being"
      gloss: "placement; setting a thing in its place"
      source: {kind: coined}
    - form: a
      class: n n
      field: "Speech, song and the learned"
      gloss: "the name of the vowel a"
      source: {kind: coined}
    - form: e
      class: n n
      field: "Speech, song and the learned"
      gloss: "the name of the vowel e"
      source: {kind: coined}
    - form: o
      class: n n
      field: "Speech, song and the learned"
      gloss: "the name of the vowel o"
      source: {kind: coined}

    - form: ir
      class: part
      field: Numbers and grammar words
      gloss: "in; into; at a time, as in _ir nural_, in the spring"
      source: {kind: inherited, form: ir}
      concept: [inside, in]
    - form: us
      class: part
      field: Numbers and grammar words
      gloss: "on; up onto; over, as in _us kemtho_, over the wall"
      source: {kind: inherited, form: us}
      concept: [above, over]
    - form: zel
      class: part
      field: Numbers and grammar words
      gloss: "down; under; below, as in _zel talor_, under the stone"
      source: {kind: inherited, form: dhel}
      concept: [below, under]
    - form: tha
      class: part
      field: Numbers and grammar words
      gloss: "then; so that; opening what follows from a condition or from what was said, or the end an act serves"
      source: {kind: inherited, form: tha}
      concept: [then-conditional, for-purpose]
    - form: thauren
      class: adj
      field: The word given
      gloss: "kept; holding to his vow and held on his company's roll; the word a sworn man answers the roll with"
      source: {kind: coined}
    - form: umbar
      class: num
      field: Numbers and grammar words
      gloss: "ten; _tavre umbar_ is twenty, and _helza umbar_ forty"
      source: {kind: inherited, form: umbaris}
      concept: ten
    - form: lukma
      class: num
      field: Numbers and grammar words
      gloss: "nine"
      source: {kind: inherited, form: lukemar}
      concept: nine
    - form: karvel
      class: num
      field: Numbers and grammar words
      gloss: "a hundred"
      source: {kind: inherited, form: karvelon}
      concept: hundred
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  names:
    pattern: "{given} {house}"
    given:
      female:
        - "Ilthera"
        - "Lizela"
        - "Ulma"
        - "Kolsa"
        - "Tholma"
        - "Kaldra"
        - "Hilthera"
        - "Prámiza"
        - "Oltrema"
        - "Volkema"
        - "Brazema"
        - "Nelma"
        - "Hurda"
        - "Alzema"
        - "Thélvara"
        - "Ervotha"
        - "Zédima"
        - "Zenotha"
        - "Orthema"
        - "Thalura"
        - "Nizela"
        - "Dorándara"
        - "Galtsa"
        - "Tsukurra"
        - "Zolta"
        - "Ozka"
        - "Tsola"
        - "Dúrreka"
        - "Ikentsa"
        - "Mozkarra"
        - "Itsurre"
        - "Betsa"
        - "Tsala"
        - "Átseka"
        - "Garrunda"
      male:
        - "Kanarrek"
        - "Ularrek"
        - "Ugarrek"
        - "Bedarrek"
        - "Kotsude"
        - "Zurgade"
        - "Thelvar"
        - "Ervotho"
        - "Zedmo"
        - "Zenoth"
        - "Orthemo"
        - "Ilthero"
        - "Thaluro"
        - "Nizel"
        - "Korvath"
        - "Ornetho"
        - "Ganoth"
        - "Oztuk"
        - "Garrutsa"
        - "Zekudi"
        - "Tharozo"
        - "Gulmaleno"
        - "Dorándaro"
        - "Gaimel"
        - "Kaldro"
        - "Brazemo"
        - "Volkemo"
        - "Tholmar"
        - "Nebralo"
        - "Alzemo"
        - "Oltremo"
        - "Hilther"
    house:
      - "Ervothandis"
      - "Zedimis"
      - "Zenothis"
      - "Orthemandis"
      - "Iltheris"
      - "Thaluris"
      - "Korvathandis"
      - "Ornetis"
      - "Ganotis"
      - "Thelvaris"
      - "Kaldris"
      - "Tholmaris"
      - "Brazis"
      - "Volkemis"
      - "Lizelis"
      - "Ulmis"
      - "Hiltheris"
      - "Oltris"
      - "Garrundeta"
      - "Galtsuregi"
      - "Tsukurreta"
      - "Zolduregi"
      - "Ozkuregi"
      - "Tsoluregi"
      - "Ikentsis"
      - "Mozkarreta"
      - "Betsuris"
      - "Kanarris"
      - "Ularris"
      - "Ugarreta"
  sounds:
    edges:
      - {edge: openCluster, sounds: [pr, tr, kr, br, dr, gr, thr, hr]}
      - {edge: closeConsonant, sounds: [d, k, l, n, r, s, th, ts]}
    clusters: {max: 3}
  tongues:
    - {tag: tarveni, meaning: a Tarveni name}
    - {tag: translation, meaning: a name given in the language of these pages}
    - tag: other:<tongue>
      meaning: "a name in another tongue of the setting, as its speakers give it"
    - {tag: other, meaning: a name in no tongue these pages name}
  register:
    - {name: "Zenotha Tholmaris", tongue: tarveni}
    - {name: "Átseka", tongue: tarveni}
    - {name: "Betsa", tongue: tarveni}
    - {name: "Ekutsa", tongue: tarveni}
    - {name: "Kolzarra", tongue: tarveni}
    - {name: "Ozka", tongue: tarveni}
    - {name: "Oztuk", tongue: tarveni}
    - {name: "Tsala", tongue: tarveni}
    - {name: "Uguzta", tongue: tarveni}
    - {name: Kárenna, tongue: tarveni}
    - {name: Graveth, tongue: tarveni}
    - {name: Dometh, tongue: tarveni}
    - {name: Ostaran, tongue: tarveni}
    - {name: Dorvás, tongue: tarveni}
    - {name: The Árdavonian Priest, tongue: translation}
    - {name: Hálrikos, tongue: tarveni}
    - {name: Bránthira, tongue: tarveni}
    - {name: Sélvara, tongue: tarveni}
    - {name: Valskir, tongue: tarveni}
    - {name: Dalven, tongue: tarveni}
    - {name: Thorvek, tongue: tarveni}
    - {name: Knight of the Western Marches, tongue: translation}
    - {name: Eldira, tongue: tarveni}
    - {name: Eldira Garrundeta, tongue: tarveni}
    - {name: Torvaleth, tongue: tarveni}
    - {name: Tornis, tongue: tarveni}
    - {name: Kubri, tongue: tarveni}
    - {name: Kalen, tongue: tarveni}
    - {name: Álmera Desolardran, tongue: tarveni}
    - {name: Alvaren Graveth, tongue: tarveni}
    - {name: Alvarik Árenthar, tongue: tarveni}
    - {name: Ánira Órseneth, tongue: tarveni}
    - {name: Banrik Káriselda, tongue: tarveni}
    - {name: Dálena Valaron, tongue: tarveni}
    - {name: Dometh Ornethran, tongue: tarveni}
    - {name: Élsaro Durgana, tongue: tarveni}
    - {name: Estara Sánriseth, tongue: tarveni}
    - {name: Ervotho Bránthira, tongue: tarveni}
    - {name: Galver Ornethran, tongue: tarveni}
    - {name: Haldena Durgana, tongue: tarveni}
    - {name: Holren Álvanar, tongue: tarveni}
    - {name: Ilmara Ornethran, tongue: tarveni}
    - {name: Kolrith Delvanor, tongue: tarveni}
    - {name: Pálina Sánriseth, tongue: tarveni}
    - {name: Gerthan Gútharen, tongue: tarveni}
    - {name: Ríthara Dómivar, tongue: tarveni}
    - {name: Oztuk Kanarris, tongue: tarveni}
    - {name: Zekudi Ozkuregi, tongue: tarveni}
    - {name: Korvath Dorvás, tongue: tarveni}
    - {name: Ozka Ularris, tongue: tarveni}
    - {name: Nelma Thaluris, tongue: tarveni}
    - {name: Ulma, tongue: tarveni}
    - {name: Hurda, tongue: tarveni}
    - {name: Kaldrén Gútharen, tongue: tarveni}
    - {name: Velmar Gútharen, tongue: tarveni}
    - {name: Alethra Ornetis, tongue: tarveni}
    - {name: Zolta Thelvaris, tongue: tarveni}
    - {name: Taviro Delvanor, tongue: tarveni}
    - {name: Tharla Durgana, tongue: tarveni}
    - {name: Thésira Delvanor, tongue: tarveni}
    - {name: Tórsaro Thalidran, tongue: tarveni}
    - {name: Valaren Álvanar, tongue: tarveni}
    - {name: Zórila Dómivar, tongue: tarveni}
    - {name: Tarvenan, tongue: tarveni}
    - {name: Asturath, tongue: tarveni}
    - {name: Dúrgalis, tongue: tarveni}
    - {name: Council of Dúrgalis, tongue: translation}
    - {name: Eskarath, tongue: tarveni}
    - {name: Galtsurath, tongue: tarveni, built: [galtsur], gloss: the high meadow}
    - {name: Free City of Valthari, tongue: translation}
    - {name: Struck from the Roll, tongue: translation}
    - {name: Unfree, tongue: translation}
    - {name: Resident, tongue: translation}
    - {name: Freeman of the City, tongue: translation}
    - {name: Guild Master, tongue: translation}
    - {name: House Factor, tongue: translation}
    - {name: House Head, tongue: translation}
    - {name: Councilor, tongue: translation}
    - {name: First of the Council, tongue: translation}
    - {name: Chancellor, tongue: translation}
    - {name: Treasurer, tongue: translation}
    - {name: Harbormaster, tongue: translation}
    - {name: Master of the Mint, tongue: translation}
    - {name: Consul Abroad, tongue: translation}
    - {name: Captain of the Watch, tongue: translation}
    - {name: Warden of the Weights, tongue: translation}
    - {name: Arbitrator, tongue: translation}
    - {name: Free Territory of Eskarath, tongue: translation}
    - {name: Kinless, tongue: translation}
    - {name: Bondservant, tongue: translation}
    - {name: Dependent, tongue: translation}
    - {name: Kinsman, tongue: translation}
    - {name: Householder, tongue: translation}
    - {name: Elder, tongue: translation}
    - {name: Chieftain, tongue: translation}
    - {name: Delegate, tongue: translation}
    - {name: Speaker of the Council, tongue: translation}
    - {name: Lawkeeper, tongue: translation}
    - {name: Host-Caller, tongue: translation}
    - {name: Truce-Warden, tongue: translation}
    - {name: Water-Warden, tongue: translation}
    - {name: Guide, tongue: translation}
    - {name: Envoy, tongue: translation}
    - {name: Keeper of the Feud, tongue: translation}
    - {name: Galvaren, tongue: tarveni}
    - {name: Kávrenath, tongue: tarveni}
    - {name: Kingdom of Asturath, tongue: translation}
    - {name: Ardalis, tongue: tarveni}
    - {name: Tsaberis, tongue: tarveni}
    - {name: Zurgando, tongue: tarveni}
    - {name: The Cairn Pass, tongue: translation}
    - {name: Harka Thelvar, tongue: tarveni}
    - {name: The High Hall, tongue: translation}
    - {name: Keeper of the Hall, tongue: translation}
    - {name: Banished, tongue: translation}
    - {name: Freeholder, tongue: translation}
    - {name: Sworn Man, tongue: translation}
    - {name: Mountain Lord, tongue: translation}
    - {name: Royal House, tongue: translation}
    - {name: Keeper of the Stone, tongue: translation}
    - {name: Warden of the Plateau Gate, tongue: translation}
    - {name: Warden of the Iron, tongue: translation}
    - {name: Drove-Warden, tongue: translation}
    - {name: Captain of the Ban, tongue: translation}
    - {name: Keeper of the Roll, tongue: translation}
    - {name: Steward of the King's Valleys, tongue: translation}
    - {name: Outlaw, tongue: translation}
    - {name: Freeman, tongue: translation}
    - {name: Gentry, tongue: translation}
    - {name: Knight, tongue: translation}
    - {name: Lesser Nobility, tongue: translation}
    - {name: Greater Nobility, tongue: translation}
    - {name: Prince or Princess of the Blood, tongue: translation}
    - {name: Sovereign, tongue: translation}
    - {name: King, tongue: translation}
    - {name: Queen, tongue: translation}
    - {name: Queen Consort, tongue: translation}
    - {name: Prince Consort, tongue: translation}
    - {name: Prince, tongue: translation}
    - {name: Princess, tongue: translation}
    - {name: Steward, tongue: translation}
    - {name: Constable, tongue: translation}
    - {name: Marshal, tongue: translation}
    - {name: Chamberlain, tongue: translation}
    - {name: Justiciar, tongue: translation}
    - {name: Butler, tongue: translation}
    - {name: Admiral, tongue: translation}
    - {name: Sheriff, tongue: translation}
    - {name: Coroner, tongue: translation}
    - {name: Escheator, tongue: translation}
    - {name: Warden of the March, tongue: translation}
    - {name: Castellan, tongue: translation}
    - {name: Governor, tongue: translation}
    - {name: Lieutenant, tongue: translation}
    - {name: Forester, tongue: translation}
    - {name: Purveyor, tongue: translation}
    - {name: Regent, tongue: translation}
    - {name: Privy Councilor, tongue: translation}
    - {name: King of Arms, tongue: translation}
    - {name: Herald, tongue: translation}
    - {name: Master of the Horse, tongue: translation}
    - {name: Master of the Hunt, tongue: translation}
    - {name: Falconer, tongue: translation}
    - {name: Banneret, tongue: translation}
    - {name: Captain, tongue: translation}
    - {name: Serjeant, tongue: translation}
    - {name: Manorial Officer, tongue: translation}
    - {name: Kingdom of Galvaren, tongue: translation}
    - {name: Kingdom of Lyenrik, tongue: translation}
    - {name: Kingdom of Tarvénia, tongue: translation}
    - {name: Tarvena, tongue: tarveni}
    - {name: Lyenrik, tongue: tarveni}
    - {name: Ornetho, tongue: tarveni}
    - {name: Ólvestra, tongue: tarveni}
    - {name: Lezkora, tongue: tarveni}
    - {name: Herthema, tongue: tarveni}
    - {name: Council of Herthema, tongue: translation}
    - {name: Tarvénia Region, tongue: translation}
    - {name: Tarvénia, tongue: tarveni}
    - {name: Thornhill Manor, tongue: other}
    - {name: Toravar Range, tongue: translation}
    - {name: The Toravar, tongue: translation}
    - {name: Thórgila, tongue: tarveni}
    - {name: Council of Thórgila, tongue: translation}
    - {name: Polthamis, tongue: tarveni}
    - {name: The Great Temple of Árdavon, tongue: translation}
    - {name: The Twin Gate, tongue: translation}
    - {name: The Ólvestran Cell, tongue: translation}
    - {name: Nebralis, tongue: tarveni}
    - {name: Council of Nebralis, tongue: translation}
    - {name: Alderman, tongue: translation}
    - {name: Horse-Judge, tongue: translation}
    - {name: Notary, tongue: translation}
    - {name: Durvolka, tongue: tarveni, built: [durka, volkema], gloss: the fog harbor}
    - {name: Ulhera, tongue: tarveni, built: [ulhis], gloss: the fish town}
    - {name: Ezkoba, tongue: tarveni, built: [ezkobe], gloss: the lantern}
    - {name: Kaurema, tongue: tarveni, built: [kaure, korema], gloss: the black cliff}
    - {name: The Black Cliffs, tongue: translation}
    - {name: Ganoth Ervothandis, tongue: tarveni}
    - {name: Nelma Ularris, tongue: tarveni}
    - {name: Korvath Thaluris, tongue: tarveni}
    - {name: The Drowned Road, tongue: translation}
    - {name: The Road, tongue: translation}
    - {name: Wrecker, tongue: translation}
    - {name: Shore Kin, tongue: translation}
    - {name: Teller, tongue: translation}
    - {name: Harbor Teller, tongue: translation}
    - {name: Teller of Ezkoba, tongue: translation}
    - {name: Grave-Keeper, tongue: translation}
    - {name: Bondman, tongue: translation}
    - {name: Shipmaster, tongue: translation}
    - {name: Lord, tongue: translation}
    - {name: Prince of the Blood, tongue: translation}
    - {name: Prince of the Headland, tongue: translation}
    - {name: Lord of the Table, tongue: translation}
    - {name: Master of the Table, tongue: translation}
    - {name: Keeper of the Seal, tongue: translation}
    - {name: Keeper of the Salt, tongue: translation}
    - {name: Master of the Fleet, tongue: translation}
    - {name: Marshal of the Ban, tongue: translation}
    - {name: Warden of the Strand, tongue: translation}
    - {name: Harbor Reeve, tongue: translation}
    - {name: Warden of Wrecks, tongue: translation}
    - {name: Keeper of the Lamp, tongue: translation}
    - {name: Valthari, tongue: tarveni}
    - {name: Konsezarath, tongue: tarveni}
    - {name: Lesser House, tongue: translation}
    - {name: Roll of Great Houses, tongue: translation}
    - {name: Master of a Trade, tongue: translation}
    - {name: Reeve of Threskon, tongue: translation}
    - {name: Orthema Ikentsis, tongue: tarveni}
    - {name: Pilots' Guild of Valthari, tongue: translation}
    - {name: The Taruzeli Quarter, tongue: translation}
    - {name: The Shipyards of Valthari, tongue: translation}
    - {name: The Charter Hall, tongue: translation}
    - {name: Threskon, tongue: tarveni, built: [thres, salkon], gloss: the salt shore}
    - {name: Tarveni Language, tongue: translation}
    - {name: Tarveni, tongue: tarveni}
    - {name: Tarvénia Adventurer's Guide, tongue: translation}
    - {name: Tarvénia Falls Away, tongue: translation}
    - {name: The First High King, tongue: translation}
    - {name: The Falling Away, tongue: translation}
    - {name: The Battle of the Horn Gorge, tongue: translation}
    - {name: The Fourth Expedition, tongue: translation}
    - {name: The Horn Gorge, tongue: translation}
    - {name: The Gorge of the Recall, tongue: translation}
    - {name: The Founding of the Sealed Word, tongue: translation}
    - {name: The Chartering at Ólvestra, tongue: translation}
    - {name: The Order of the Sealed Word, tongue: translation}
    - {name: The Oath-Wardens, tongue: translation}
    - {name: Thizarlambizon, tongue: other:vylari}
    - {name: Tavemyenthamis, tongue: other:vylari}
    - {name: Elztholmeza, tongue: other:vylari}
    - {name: Zargelza, tongue: other:vylari}
    - {name: The Lowlands Taken, tongue: translation}
    - {name: The Occupation of Lyenrik, tongue: translation}
    - {name: The Occupation, tongue: translation}
    - {name: The Lowland March, tongue: translation}
    - {name: Tórsaro, tongue: tarveni}
    - {name: The Song of the Lower End, tongue: translation}
    - {name: The Long Poem of the Gorge, tongue: translation}
    - {name: The Verses of the Thórgila Fair, tongue: translation}
    - {name: The Sling and the Hail, tongue: translation}
    - {name: The Mother's Yes and No, tongue: translation}
    - {name: How the First Stone Was Set, tongue: translation}
    - {name: The Light at the Front, tongue: translation}
    - {name: The Pay of the Eleven, tongue: translation}
    - {name: The Roll at the Thresholds, tongue: translation}
    - {name: The Calling of the Roll, tongue: translation}
    - {name: The Adept and the Hail, tongue: translation}
    - {name: How Dúrgalis Paid for Its Liars, tongue: translation}
    - {name: Belartsa, tongue: tarveni, built: [belarts]}
    - {name: Lírkeza, tongue: tarveni, built: [lirka]}
    - {name: Ozkarre, tongue: tarveni, built: [ozkar]}
    - {name: Kotsude, tongue: tarveni, built: [kotsude]}
    - {name: Kanarrek, tongue: tarveni, built: [kanrek]}
    - {name: Beruzta, tongue: tarveni, built: [beruzta]}
    - {name: Ornetho Iltheris, tongue: tarveni}
    - {name: Bishop Ornetho, tongue: translation}
    - {name: Ilthero Zedimis, tongue: tarveni}
    - {name: King Ilthero III, tongue: translation}
    - {name: King Ilthero, tongue: translation}
    - {name: Gaimel Korvathandis, tongue: tarveni}
    - {name: Father Gaimel, tongue: translation}
    - {name: Dorándaro Orthemandis, tongue: tarveni}
    - {name: Alderman Dorándaro Orthemandis, tongue: translation}
    - {name: Alderman Dorándaro, tongue: translation}
    - {name: Oltrema Lizelis, tongue: tarveni}
    - {name: Lady Oltrema Lizelis, tongue: translation}
    - {name: Nizel Ganotis, tongue: tarveni}
    - {name: Lord Nizel Ganotis, tongue: translation}
    - {name: Lord Nizel, tongue: translation}
    - {name: Zekudi Ornetis, tongue: tarveni}
    - {name: Guard Captain Zekudi, tongue: translation}
    - {name: Zenotha Ulmis, tongue: tarveni}
    - {name: Lady Zenotha Ulmis, tongue: translation}
    - {name: Lady Zenotha, tongue: translation}
    - {name: Ervotho Tholmaris, tongue: tarveni}
    - {name: Lord Ervotho Tholmaris, tongue: translation}
    - {name: Herald Emeritus, tongue: translation}
    - {name: Ilthera Hiltheris, tongue: tarveni}
    - {name: Magistrate Ilthera, tongue: translation}
    - {name: Tharozo Brazis, tongue: tarveni}
    - {name: Lord Tharozo, tongue: translation}
    - {name: Thélvara Volkemis, tongue: tarveni}
    - {name: Priestess-Keeper Thélvara, tongue: translation}
    - {name: Volkemo Kaldris, tongue: tarveni}
    - {name: Duke Volkemo, tongue: translation}
    - {name: Garrutsa Galtsuregi, tongue: tarveni}
    - {name: Smuggling Magnate Garrutsa, tongue: translation}
    - {name: Orthemo Tsukurreta, tongue: tarveni}
    - {name: Captain Orthemo Tsukurreta, tongue: translation}
    - {name: Captain Orthemo, tongue: translation}
    - {name: Hilthera Tsoluregi, tongue: tarveni}
    - {name: Lady Hilthera Tsoluregi, tongue: translation}
    - {name: Master of Commerce, tongue: translation}
    - {name: Dúrreka Ikentsis, tongue: tarveni}
    - {name: Lady Merchant Dúrreka, tongue: translation}
    - {name: Zédima Zenothis, tongue: tarveni}
    - {name: Bedarrek Mozkarreta, tongue: tarveni}
    - {name: Merchant-Lord Bedarrek, tongue: translation}
    - {name: Thaluro Zenothis, tongue: tarveni}
    - {name: Archbishop Thaluro Zenothis, tongue: translation}
    - {name: Archbishop Thaluro, tongue: translation}
    - {name: Brazema Betsuris, tongue: tarveni}
    - {name: Captain-Admiral Brazema, tongue: translation}
    - {name: Tholmar Gútharen, tongue: tarveni}
    - {name: Captain Tholmar Gútharen, tongue: translation}
    - {name: Captain Tholmar, tongue: translation}
    - {name: Zurgade Ugarreta, tongue: tarveni}
    - {name: Lord Zurgade of Thornhill Manor, tongue: translation}
    - {name: Lord Zurgade, tongue: translation}
    - {name: Nebralo Ozkuregi, tongue: tarveni}
    - {name: Sir Nebralo Ozkuregi, tongue: translation}
    - {name: Sir Nebralo, tongue: translation}
    - {name: Kotsude Kanarris, tongue: tarveni}
    - {name: Ser Kotsude, tongue: translation}
    - {name: Thalsira, tongue: tarveni, built: [thal, siretha], gloss: the red river}
    - {name: Enthara, tongue: tarveni, built: [entho], gloss: wine}
    - {name: Bruthena, tongue: tarveni, built: [brutha], gloss: a bridge}
    - {name: Zenoth Oltris, tongue: tarveni}
    - {name: King Zenoth, tongue: translation}
    - {name: Court of Pleas, tongue: translation}
    - {name: Roll of Houses, tongue: translation}
    - {name: Tower Road, tongue: translation}
    - {name: Heir of Lyenrik, tongue: translation}
    - {name: Castellan of Ornetho, tongue: translation}
    - {name: Crown Councilor, tongue: translation}
    - {name: Keeper of the Roll of Houses, tongue: translation}
    - {name: Master of the Pleas, tongue: translation}
    - {name: Marshal of Lyenrik, tongue: translation}
    - {name: Warden of the Towers, tongue: translation}
    - {name: Towerkeeper, tongue: translation}
    - {name: Receiver of the Dues, tongue: translation}
    - {name: Master of the Granaries, tongue: translation}
    - {name: Bailiff, tongue: translation}
    - {name: River Warden, tongue: translation}
    - {name: Master of the Fair, tongue: translation}
    - {name: Grumagando, tongue: tarveni, built: [gruma, gando], gloss: the war pass}
    - {name: The War Pass, tongue: translation}
    - {name: Legrotherna, tongue: tarveni, built: [legro, therna], gloss: "the legate's roll"}
    - {name: "The Legate's Roll", tongue: translation}
    - {name: The Roll of the March, tongue: translation}
    - {name: Kemthoza, tongue: tarveni, built: [kemtho], gloss: the walling}
    - {name: Thumbalero, tongue: tarveni, built: [thumba, valero], gloss: the forge road}
    - {name: The Forge Road, tongue: translation}
    - {name: "The Pilgrims' Path", tongue: translation}
    - {name: Ithrakemtho, tongue: tarveni, built: [ithra, kemtho], gloss: the lamp wall}
    - {name: The Lamp Wall, tongue: translation}
    - {name: The Upper House, tongue: translation}
    - {name: Hrethumba, tongue: tarveni, built: [hreth, thumba], gloss: the ford forge}
    - {name: The Ford Forge, tongue: translation}
    - {name: The Lower House, tongue: translation}
    - {name: Harkatalor, tongue: tarveni, built: [harka, talor], gloss: the stone hall}
    - {name: "The King's Castle", tongue: translation}
    - {name: The Castle of the Kings of Asturath, tongue: translation}
    - {name: Ithrathorga, tongue: tarveni, built: [ithra, thorga], gloss: the lamp towers}
    - {name: The Thalsira Towers, tongue: translation}
    - {name: The Towers of the Thalsira, tongue: translation}
    - {name: The Chain of Towers, tongue: translation}
    - {name: Kraveldo, tongue: tarveni, built: [kraveldo], gloss: the crow}
    - {name: The Crows, tongue: translation}
    - {name: The Crow Company, tongue: translation}
    - {name: Dilkorla, tongue: tarveni, built: [dil, korla], gloss: the yard of the vote}
    - {name: The Village Assembly, tongue: translation}
    - {name: The Assembly, tongue: translation}
    - {name: Zurgaregi, tongue: tarveni, built: [zurga], gloss: the house of the pass-cairn}
    - {name: Tharozo Zurgaregi, tongue: tarveni}
    - {name: Baron Tharozo, tongue: translation}
    - {name: Bedarrek Ulmis, tongue: tarveni}
    - {name: Bedarrek of the Bough, tongue: translation}
    - {name: Volkemo Hiltheris, tongue: tarveni}
    - {name: Hammer-Priest Volkemo, tongue: translation}
    - {name: The Green Bough, tongue: translation}
    - {name: Western March, tongue: translation}
    - {name: The Western March, tongue: translation}
    - {name: Western Marches, tongue: translation}
    - {name: Gray Highlands, tongue: translation}
    - {name: The Summer War, tongue: translation}
    - {name: Ularrek Garrundeta, tongue: tarveni}
    - {name: High King Ularrek, tongue: translation}
    - {name: King Ularrek, tongue: translation}
    - {name: Alzemo Zolduregi, tongue: tarveni}
    - {name: King Alzemo, tongue: translation}
    - {name: King Alzemo of Asturath, tongue: translation}
    - {name: Estaril Dómivar, tongue: tarveni}
    - {name: Warden Estaril, tongue: translation}
    - {name: Ugarrek Tsoluregi, tongue: tarveni}
    - {name: Lord Ugarrek, tongue: translation}
    - {name: Thelvar Mozkarreta, tongue: tarveni}
    - {name: Horse-Judge Thelvar, tongue: translation}
    - {name: Brazemo Tholmaris, tongue: tarveni}
    - {name: First Brazemo, tongue: translation}
    - {name: Gulmaleno Thelvaris, tongue: tarveni}
    - {name: First Gulmaleno, tongue: translation}
    - {name: Merchant-Captain Gulmaleno, tongue: translation}
    - {name: Kaldro Kanarris, tongue: tarveni}
    - {name: Baron Kaldro, tongue: translation}
    - {name: Tholma Ozkuregi, tongue: tarveni}
    - {name: Mother Tholma, tongue: translation}
    - {name: Hilther Betsuris, tongue: tarveni}
    - {name: Brother Hilther, tongue: translation}
    - {name: Prámiza Mozkarreta, tongue: tarveni}
    - {name: Captain Prámiza, tongue: translation}
    - {name: Oztuk Iltheris, tongue: tarveni}
    - {name: First Marendos Oztuk, tongue: translation}
    - {name: Alzema Thaluris, tongue: tarveni}
    - {name: Voice Alzema, tongue: translation}
    - {name: Hilther Oltris, tongue: tarveni}
    - {name: Castellan Hilther, tongue: translation}
    - {name: Oltremo, tongue: tarveni}
    - {name: "Átseka Volkemis", tongue: tarveni}
    - {name: "Lady Átseka", tongue: translation}
    - {name: the lady of Enthara, tongue: translation}
    - {name: Zedmo Oltris, tongue: tarveni}
    - {name: Prince Zedmo, tongue: translation}
    - {name: Dorándara Hiltheris, tongue: tarveni}
    - {name: Lady Dorándara, tongue: translation}
    - {name: the Master of the Pleas, tongue: translation}
    - {name: Tholmar Volkemis, tongue: tarveni}
    - {name: Keeper Tholmar, tongue: translation}
    - {name: Kaldra Lizelis, tongue: tarveni}
    - {name: Towerkeeper Kaldra, tongue: translation}
    - {name: Nebralo Zedimis, tongue: tarveni}
    - {name: Bailiff Nebralo, tongue: translation}
    - {name: Gaimel Ornetis, tongue: tarveni}
    - {name: River Warden Gaimel, tongue: translation}
    - {name: Volkema Ganotis, tongue: tarveni}
    - {name: Ugarrek Thaluris, tongue: tarveni}
    - {name: Lord Ugarrek Thaluris, tongue: translation}
    - {name: the Marshal of the Ban, tongue: translation}
    - {name: Itsurre Kanarris, tongue: tarveni}
    - {name: Zurgade Kaldris, tongue: tarveni}
    - {name: Oztuk Ularris, tongue: tarveni}
    - {name: Oltremo Thelvaris, tongue: tarveni}
    - {name: Reeve Oltremo, tongue: translation}
    - {name: Tharozo Ulmis, tongue: tarveni}
    - {name: Betsa Korvathandis, tongue: tarveni}
    - {name: Ervotha Kanarris, tongue: tarveni}
    - {name: Chancellor Ervotha, tongue: translation}
    - {name: Kaldro Thaluris, tongue: tarveni}
    - {name: Treasurer Kaldro, tongue: translation}
    - {name: Mozkarra Betsuris, tongue: tarveni}
    - {name: Harbormaster Mozkarra, tongue: translation}
    - {name: Garrunda Iltheris, tongue: tarveni}
    - {name: Thelvar Ikentsis, tongue: tarveni}
    - {name: Consul Thelvar, tongue: translation}
    - {name: Ozka Tholmaris, tongue: tarveni}
    - {name: Captain Ozka, tongue: translation}
    - {name: Nizela Orthemandis, tongue: tarveni}
    - {name: Ornetho Tholmaris, tongue: tarveni}
    - {name: Guild Master Ornetho, tongue: translation}
    - {name: Ulma Ozkuregi, tongue: tarveni}
    - {name: Thelvar Tsoluregi, tongue: tarveni}
    - {name: Drove-Warden Thelvar, tongue: translation}
    - {name: Ganoth Mozkarreta, tongue: tarveni}
    - {name: Sir Ganoth, tongue: translation}
    - {name: Garrutsa Ugarreta, tongue: tarveni}
    - {name: Herald Garrutsa, tongue: translation}
    - {name: Brazemo Ugarreta, tongue: tarveni}
    - {name: the Steward of Dúrgalis, tongue: translation}
    - {name: Tsola Galtsuregi, tongue: tarveni}
    - {name: the Notary of Dúrgalis, tongue: translation}
    - {name: Lizela Volkemis, tongue: tarveni}
    - {name: Teller Lizela, tongue: translation}
    - {name: Zekudi Betsuris, tongue: tarveni}
    - {name: Grave-Keeper Zekudi, tongue: translation}
    - {name: Tsukurra Ozkuregi, tongue: tarveni}
    - {name: Wise-Woman Tsukurra, tongue: translation}
    - {name: Thalura Iltheris, tongue: tarveni}
    - {name: Adept Thalura, tongue: translation}
    - {name: Ilthero Betsuris, tongue: tarveni}
    - {name: First Ilthero, tongue: translation}
    - {name: Orthemo Ulmis, tongue: tarveni}
    - {name: Warden Orthemo, tongue: translation}
    - {name: Council of Ólvestra, tongue: translation}
    - {name: Temple City of Polthamis, tongue: translation}
    - {name: Prelate, tongue: translation}
    - {name: Canon, tongue: translation}
    - {name: Townsman, tongue: translation}
    - {name: Hretholvo, tongue: tarveni, built: [hreth, holvo], gloss: the ford-comrade}
    - {name: The Ford-Warden, tongue: translation}
    - {name: Urtsazork, tongue: tarveni, built: [urtsa, zork], gloss: the hearth-stone householder}
    - {name: The Hearth-Keeper, tongue: translation}
    - {name: kemthrena, tongue: tarveni, built: [kemtho, threna], gloss: the wall-ship}
    - {name: palthrena, tongue: tarveni, built: [palgo, threna], gloss: the oar-ship}
    - {name: Ozkalga, tongue: tarveni, built: [ozkur, kalga], gloss: the wind gate}
    - {name: Thorgitsur, tongue: tarveni, built: [thorga, itsur], gloss: the tower gorge}
    - {name: Beruztal, tongue: tarveni, built: [beruzta, talor], gloss: the chestnut stone}
    - {name: Tsukurmal, tongue: tarveni, built: [tsukur, maltho], gloss: the beech hill}
    - {name: Ugarnis, tongue: tarveni, built: [ugar, nis], gloss: the little spring}
    - {name: Guztaber, tongue: tarveni, built: [guzta, tsaber], gloss: the goat fold}
    - {name: Bedarthol, tongue: tarveni, built: [bedar, thol], gloss: the hut lake}
    - {name: Korvolka, tongue: tarveni, built: [korema, volkema], gloss: the cliff harbor}
    - {name: Palgorne, tongue: tarveni, built: [palgo, orne], gloss: the oar sea}
    - {name: Brazkalga, tongue: tarveni, built: [brazema, kalga], gloss: the storm gate}
    - {name: Iltorne, tongue: tarveni, built: [ilto, orne], gloss: the white sea}
    - {name: Ulhersa, tongue: tarveni, built: [ulhis, thersa], gloss: the fish island}
    - {name: Durkithra, tongue: tarveni, built: [durka, ithra], gloss: the fog lamp}
    - {name: Tsolnebra, tongue: tarveni, built: [tsolur, nebra], gloss: the hay valley}
    - {name: Kaldrenis, tongue: tarveni, built: [kaldre, nis], gloss: the little wood}
    - {name: Palthemba, tongue: tarveni, built: [paltho, emba], gloss: the brick square}
    - {name: Kermaltho, tongue: tarveni, built: [kernra, maltho], gloss: the grain hill}
    - {name: Selkorma, tongue: tarveni, built: [selka, orma], gloss: the granary land}
    - {name: Thalpoltha, tongue: tarveni, built: [thal, poltha], gloss: the red field}
    - {name: Hrethaldor, tongue: tarveni, built: [hreth, aldor], gloss: the ford bank}
    - {name: Thresulma, tongue: tarveni, built: [thres, ulmer], gloss: the salt water}
    - {name: Iltothres, tongue: tarveni, built: [ilto, thres], gloss: the white salt}
    - {name: Tholnis, tongue: tarveni, built: [thol, nis], gloss: the little lake}
    - {name: Ulhemba, tongue: tarveni, built: [ulhis, emba], gloss: the fish square}
    - {name: Palgonis, tongue: tarveni, built: [palgo, nis], gloss: the little oar}
    - {name: Gandathor, tongue: tarveni, built: [gando, thorga], gloss: the pass tower}
    - {name: Oztunis, tongue: tarveni, built: [oztuka, nis], gloss: the little crag}
    - {name: Galtsando, tongue: tarveni, built: [galtsur, gando], gloss: the meadow pass}
  retired:
    - form: Biltzarrath
      instead: Galtsurath
      why: "a name built of a word of an Earth tongue, for the assembly"
    - form: Consejarath
      instead: Konsezarath
      why: "respelled to Pronouncing Thalorna: no c outside ch, and Tarveni writes no j"
    - form: Montaña
      instead: Ornetho
      why: "a name built of words of an Earth tongue, for the mountain"
    - form: Solárden
      instead: Herthema
      why: "a name built of words of an Earth tongue, for the sun wall"
    - form: Valderas
      instead: Polthamis
      why: "a name built of words of an Earth tongue, for the valley fields"
    - form: Valdés
      instead: Nebralis
      why: "a name built of words of an Earth tongue, for the valley water"
    - form: Maréndal
      instead: Durvolka
      why: "a name built of words of an Earth tongue, for the sea valley"
    - form: Ornethe
      instead: Durvolka
      why: "a harbor name too close to Ornetho, the walled city of Lyenrik"
    - form: Torreviga
      instead: Thórgila
      why: "a name built of words of an Earth tongue, for the tower hill"
    - form: Peñalthár
      instead: Lezkora
      why: "a name built of words of an Earth tongue, for the rock hill"
    - form: Castamere
      instead: Dúrgalis
      why: "a name built of words of an Earth tongue, for the camp by the sea"
    - form: Floréth
      instead: Ervotho
      why: "a name built of words of an Earth tongue, for a given name of flower"
    - form: Lizéth
      instead: Ervotho
      why: "a whole given name of an Earth tongue, and a woman's name"
    - form: Maríthran
      instead: Ornethran
      why: "a name built of words of an Earth tongue, for a clan of the sea"
    - form: Castírenna
      instead: Durgana
      why: "a name built of words of an Earth tongue, for a clan of the camp"
    - {form: Andrés, instead: Dalven, why: an Earth personal name}
    - {form: Lorca, instead: Thorvek, why: an Earth personal name}
    - {form: Pédroth, instead: Gerthan, why: an Earth personal name}
    - {form: Sofíenna, instead: Alethra, why: an Earth personal name}
    - {form: Júlisa, instead: Ilmara, why: an Earth personal name}
    - {form: Sánrik, instead: Velmar, why: an Earth personal name}
    - {form: Thalísa, instead: Eldira, why: an Earth personal name}
    - {form: Iztéban, instead: Ostaran, why: an Earth personal name}
    - {form: Grácena, instead: Haldena, why: an Earth personal name}
    - {form: Rodrén, instead: Kaldrén, why: an Earth personal name}
    - {form: Mársel, instead: Hesmár, why: an Earth personal name}
    - {form: Júlena, instead: Ilsena, why: an Earth personal name}
    - {form: Júlrek, instead: Orvék, why: an Earth personal name}
    - {form: Táresa, instead: Auvela, why: an Earth personal name}
    - {form: Rósena, instead: Lismera, why: an Earth personal name}
    - {form: Maríela, instead: Nevira, why: an Earth personal name}
    - {form: Nátalia, instead: Hiralda, why: an Earth personal name}
    - {form: Lórena, instead: Dornesa, why: an Earth personal name}
    - {form: Lúkasen, instead: Ukaren, why: an Earth personal name}
    - {form: Bérnaro, instead: Hornaro, why: an Earth personal name}
    - {form: Rámilo, instead: Zelmiro, why: an Earth personal name}
    - {form: Gonzárik, instead: Gurzanik, why: an Earth personal name}
    - {form: Jiménael, instead: Vilmara, why: an Earth personal name}
    - {form: Isáris, instead: Utheris, why: an Earth personal name}
    - {form: Márietha, instead: Bevetha, why: an Earth personal name}
    - {form: Lucíra, instead: Zulira, why: an Earth personal name}
    - {form: Alkássar, instead: Dorvás, why: an Earth personal name}
    - form: Árenthal
      instead: Árenthar
      why: "a name closing on l, which Tarveni lacks at the end of a word"
    - {form: Cáriselda, instead: Káriselda, why: "a name written with c, which Tarveni lacks"}
    - {form: Calen, instead: Kalen, why: "a name written with c, which Tarveni lacks"}
    - {form: Cárenna, instead: Kárenna, why: "a name written with c, which Tarveni lacks"}
    - form: Valárion
      instead: Valaron
      why: "a name with the vowels i and o side by side, which Tarveni lacks"
    - {form: Sánriceth, instead: Sánriseth, why: "a name written with c, which Tarveni lacks"}
    - {form: Jútharen, instead: Gútharen, why: "a name written with j, which Tarveni lacks"}
    - {form: Jólren, instead: Holren, why: "a name written with j, which Tarveni lacks"}
    - form: Álvianar
      instead: Álvanar
      why: "a name with the vowels i and a side by side, which Tarveni lacks"
    - {form: Kúbrý, instead: Kubri, why: "a name written with y, which Tarveni lacks"}
    - form: Léonrik
      instead: Lyenrik
      why: "a name with the vowels e and o side by side, which Tarveni lacks"
    - form: Ólvestria
      instead: Ólvestra
      why: "a name with the vowels i and a side by side, which Tarveni lacks"
    - form: Társia
      instead: Zolta
      why: "a name with the vowels i and a side by side, which Tarveni lacks"
    - {form: Társila, instead: Zolta, why: "a whole given name of an Earth tongue"}
    - form: Thária
      instead: Tharla
      why: "a name with the vowels i and a side by side, which Tarveni lacks"
    - form: Thésia
      instead: Thésira
      why: "a name with the vowels i and a side by side, which Tarveni lacks"
    - {form: kiézilo, instead: kyézilo, why: "respelled to the guide: a glide is written y"}
    - {form: Lienrik, instead: Lyenrik, why: "respelled to the guide: a glide is written y"}
    - {form: Lucien Vasquez, instead: Gulmaleno Thelvaris, why: "an Earth personal name"}
    - {form: Drogo, instead: Oltremo, why: "an Earth personal name"}
    - {form: Veronica Aldorina, instead: Alzema Thaluris, why: "an Earth personal name"}
    - {form: Anselmo Veroniani, instead: Oztuk Iltheris, why: "an Earth personal name"}
    - {form: Kekhebon Yegis, instead: Hilther Oltris, why: "a name outside the Tarveni palette"}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Pelwar}}

# terran_analog: Tarveni is patterned on Castilian in tone (hard finals kept, stressed short vowels broken to ie, consonants voiced between vowels, an acute only where stress moves off the guide's rule) over an older mountain speech shaped like Basque (the trilled rr, the ts, no f, no initial r), in the way Castilian grew up against the Basque country. Its earth mother and the dead who walk the roads at night are patterned on Mari and on the Galician night procession; their words, like every substrate word, are coined to the old speech's shape and checked against Earth word lists, Basque among them. Every inherited word is derived by the tables below from an ancient Vilari root.
---

Tarveni is a tongue of the [Pelwar Family]{.name data-type="lore"}. Fluency measures how much of Tarveni a speaker commands, from a traveler's few words to the full speech of a native speaker. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

Tarveni is the forceful, expressive tongue of the [[lore-tarvenanclt|Tarvenan]] kingdoms and city-states scattered across the southern peninsula. Blunt where [[skill-vylarilng|Vilari]] is formal, passionate where [[skill-provnzlng|Provenzal]] is artful, Tarveni reflects the directness and fierce pride of its speakers—a people who have resisted imperial rule and cultivated independent city-state cultures for centuries.

## Overview

Tarveni is a language of assertion. Speakers pride themselves on clarity and force of expression; indirectness is considered weakness or deceit. The language employs strong stress patterns, rolled consonants, and emphatic vowels that carry emotional weight even in casual conversation. A heated argument in Tarveni can sound like warfare; a tender declaration sounds like a solemn oath.

The [[skill-tarvenlng#lexicon|Tarveni Lexicon]] gives the words with their sources, including the store the tongue keeps from the older speech of the mountains.

The language varies significantly across the kingdoms and city-states of [[place-tarvenirgn|Tarvénia]], yet all speakers maintain fierce loyalty to their regional variant as the "true" Tarveni. Despite these internal variations, mutual intelligibility remains high—Tarvenans from different realms can converse readily, though each is acutely aware of subtle differences in accent and vocabulary.

## How Tarveni sounds

Tarveni is blunt and hard-edged. Its everyday words are short, two syllables most often and some only one; its learned and built words run to four and five, and its names to two or three. It keeps its final consonants, trills its _rr_, and carries an older mountain speech under it.

**The vowels.** _a_, _e_ and _o_ lead; _i_ and _u_ are fewer. Each is short and firm. _ye_ stands where a stressed vowel breaks, as in _kyézilo_ and _Lyenrik_.

**The consonants.** _r_, _n_, _l_ and _s_ are common, and the stops _d_, _k_, _t_, _b_ and _g_ carry the weight between them; _d_ stands between vowels and at the end of a verb (_odeth_, _lokad_). _th_ is the sound of _thin_ and is used sparingly, as in _korvath_. _z_, _ts_ and _rr_ belong above all to the mountain words and the old houses (_garrunda_, _ukuts_, _Tsukurreta_).

**Clusters.** Two consonants meet inside a word: _rr_, _nd_, _mb_, _rk_, _ld_, _lt_, and a stop before _r_ (_sembro_, _tavre_, _thidro_). Where _m_ meets _r_ in an inherited word, a _b_ stands between them (_sembro_, _kombra_); the learned _zemrolo_ keeps the empire's spelling.

**Endings.** A word ends on _-o_, _-a_ or _-e_ (_orne_, _tavre_), or on _-n_, _-r_, _-l_, _-s_, _-d_ or _-th_ (_orhen_, _ulmer_, _lizel_, _nelmis_, _lokad_, _korvath_). Verbs end in _-ad_, _-ed_ or _-id_. The mountain words also end on _-k_ and _-ts_ (_zork_, _ukuts_). Women's names end in _-a_; men's in _-o_, _-ek_ or a consonant (_Thelvar_, _Hilther_, _Oztuk_). Houses end in _-is_ or _-andis_, and the old mountain houses in _-eta_ or _-egi_ (_Ugarreta_, _Ozkuregi_).

**What Tarveni leaves out.** It has no _f_, no _r_ at the start of a word, and no _kh_, _gh_, _ph_ or _dh_. No word ends on _m_, _p_, _t_, _b_, _g_, _v_ or _z_. It has no acute except where stress moves off the guide's rule.

## Phonology

Tarveni employs a rich inventory of consonants with strong distinctions between voiced and unvoiced, and particularly emphasizes strong rhotic consonants:

**Consonants:** The language features a prominent rolled /r/ (rr represents the strongest form) and a strong distinction between dental and alveolar stops (d/t). Initial consonant clusters are common and often pronounced with clarity (_tr-, dr-, kr-, gr-_). Word-final consonants are regularly preserved, unlike in Provenzal.

**Vowels:** Tarveni maintains five vowels (a, e, i, o, u) and uses diphthongs sparingly.

**Stress and Accent:** Stress falls by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], as in Vilari: a word of two syllables on the first (FER-rik), a longer word on the second-to-last (ran-ZI-o), and an acute marks any stress the rule would not choose. How the dialects differ is set out under [[skill-tarvenlng#regional-dialects|Regional Dialects]].

**Distinctive Features:** Tarveni speakers trill their /r/ sounds, and this feature is associated with educated speech and formal contexts. The language permits complex consonant clusters at word boundaries and internal positions, making it sound more consonant-heavy than Vilari or Provenzal.

## Grammar Notes

**Word Order:** Tarveni employs a basic SVO word order but allows significant flexibility for emphasis and stylistic variation.

**Gender:** Tarveni maintains three genders (masculine, feminine, neuter). Gender assignment is largely semantic in origin but has become grammaticalized.

**Derivational Morphology:** Tarveni shows extensive use of suffix chains for derivation—a single root can be modified through multiple suffixes to create words with precise meanings. This allows economy of vocabulary and precision of expression.

## Ordinary expressions

_En oked korvath_ means "I see the sun"; _en thavid dokela_, "I hear a voice"; and _en thaurad ulmer_, "I keep water". These particular spoken utterances put the speaker first, then the action and its object, as in the older examples below. _En nelthad nelthis_ smells a scent; _en tirmad tirmis_ tastes a flavor; _en tolvad dekazu_ touches a hand; and _en zarved zarvandon_ feels a bodily sensation. _En silkad korvath_ directs the eyes toward the sun; _en silkared korvath_ watches it attentively.

_Dun dadro nelthis_ describes something fragrant, with a pleasant scent. _Dun korethos nelthis_ describes an unpleasant scent. In these fixed descriptions the quality belongs to the scent after _dun_, "with". _Ath lizel daimad dadro okandon_ means "The flower seems good": it gives a good appearance. This use reports an appearance rather than guaranteeing the flower's quality.

_En thaurad kremila_ expresses anger held within, and _en thaurad galeza_ joy. These are particular ordinary feeling expressions with _thaurad_, keep or harbor. _Zarved_ is bodily sensation. _Vethzamolis_ names felt guilt over one's own wrongdoing. The older _damla_ keeps the stain on a company's name, and _zamolis_ the law's guilt.

_Orhena_ is a kindness received and the social debt it leaves. _Orhen_ remains the debt of honor arising from an insult. _Membron ol orhena_ is gratitude, grateful remembrance of a kindness. _Velda ol ko_ names admiration, esteem felt or shown toward you; the whole expression is used for appreciative regard. A name or the thing admired can replace _ko_. _Melvar velda ol ko_ gives profound reverence, and _ternandon ek velda ol ko_ joins fearful wonder to that esteem as awe.

_Avrethon_ is contentment, peaceful satisfaction with what one has. _Avandon tambro_ names the feeling of a desire fulfilled; _avandon ar tambro_ the frustration of a desire blocked or unfulfilled. _Dorandar avandon_ is sustained yearning for someone or something absent. _Solmere_ retains longing in the manner of the Provénzian songs. _Varelon ol dunandon_ is confidence in one's ability; _zed varelon_ certainty that a claim is true, which can be mistaken. Truth itself is _varelza_.

_Nethoron_ is romantic love; _holvethon_ the affection of friends; _sorethon_ the love of family; and _ulthnethoron_ selfless love given without seeking a return. Sexual lust is _bruzeza_. _Zed gerpalo_ is wholehearted loving devotion, and _thaurandon ol konandon_ loyalty to a bond without requiring a formal oath. _Konandon dun ko_ is companionship with you; _konandon ol nethora_ emotional intimacy, closeness of hearts. _Zelmira hir ko_ is pity for your distress; _zelmira dun ko_ sympathy that shares your sorrow. _Hir_ names the person concerned or benefited, while _dun_ marks accompaniment or sharing in these expressions.

_En pazad paza_ means "I eat food", and _en vimad ulmer_, "I drink water". _En zirvad ir_ draws breath inward; _en zirvad hos_ sends it outward. _En ar dunad zirvad_ is the physical cry "I cannot breathe" when the airway is blocked or breathable air is absent; it is not a statement about lacking permission to breathe. _En lothad_ means "I sleep"; _en anlothad_, "I wake". These particular utterances retain the listed action citations.

_En holimad nur ir nurkovra_ describes conception; _en kerad nur ir nurkovra_ says "I am pregnant". The child is in the womb in these particular expressions. _Kerandon ol nur ir nurkovra_ names that pregnancy. _En nurezad_ says "I give birth" and _en sulmenad nur_, "I nurse a child at the breast". _Nur_ is an ordinary child; the ancient legal category in the imperial word is not needed here.

_En zarved irthena_ says "I ache": the speaker senses bodily pain. _En irthenad ko_ says "I hurt you": the speaker causes another's pain. _En thaurad irthena_ bears pain, while _en linkad brud_ bleeds, blood escaping the body. _Okarno_ names impaired sight. _Thavarno_ names impaired hearing, and _valmarno_ difficulty walking caused by bodily impairment. Darkness, silence or a blocked road alone do not establish those conditions.

_Aipsa_ keeps the old taking-in of a fosterling or stranger. _Sora_ includes kin of the household by blood or adoption. _Nurethos ol sembro_ is a brother's son; _nuretha ol sembro_, a brother's daughter. _Sembra_ replaces _sembro_ for the corresponding children of a sister. _Verezos ol holvethon_ is a personal friend, and _verezos dun ko_ a companion sharing your company; the old company roles retain their narrower uses.

_Karalzo_ is the kept fire. _Sedon ol karalzo_ is its physical place, the hearth. _Ombela teremos_ is a long seat for several people; the old master's bench and right to it retain their craft meaning. _Vembra_ is one garment, _vembrai_ clothing collectively. _Hunela_ is a cord; _hunela solteros_ a rope, and _hunela nis_ fine sewing thread. These are individually listed expressions, with no new agreement or plural rule implied.

_Kaldre_ is wood as a material; _kaldran_ a tree, and _kaldrema_ a forest. _Orma_ is land; _orma levros_ a geographical plain whether owned or not. _Oreza ek ulmer_ names mud as a wet mixture, and _oreza ol salkon_ sand even away from a shore. _Brazmo_ is a storm on land or sea; the older sea-storm and mountain-storm words keep their own settings.

_Ath tolkemon ared ir sedon ol neth_ puts the pot in seventh position. Replace _neth_, seven, with _zorma_, eight, to put it in eighth position. The ordinal expression names a numbered place in a sequence, without adding an ending to the number. _Arzun_ counts no units. _Zed konalon ol tolkemon_ includes every pot in the group under discussion; _zed tavre_ includes both members of a pair. _Urkis ol tavre_ chooses either one, and _ar urkis ol tavre_ chooses neither. These particular set expressions do not depend on the imperial adjective's agreement forms.

_En ared zeno_ means "I am wise"; _en ared ir dumva_, "I am in a house". _Dumva ared_ says that a house exists. _Ath tolkemon ared ol ko_ says the pot belongs to you: the pot is the subject and _ko_ the possessor. _En ertad gerpalo_ performs a duty; _en tambad tolkemon_ makes a pot. _Tambad_ keeps its making sense. _En kerad tolkemon_ has or holds a pot; _en kured tolkemon_ takes it.

_En tigad hos sedon ol dumva_ leaves the house; _en lokad hir dumva_ arrives at the house. The first expression names the place left after _hos sedon ol_; the second names the goal after _hir_. _En tigad ir dumva_ enters the house; _en tigad hos dumva_ exits it. _En antigad_ returns, without requiring a contract or pay. _En valmad zel_ crawls low along the ground; _en urzvalmad orneth_ climbs the mountain; _en urzalvad_ jumps. _En lozed us tolkemon_ lifts the pot. _En daimad nembandon hir tolkemon_ drops the pot: _hir tolkemon_ identifies the thing given a fall. Replace the pot with the actual dropped thing.

_En dokad dun thavandon nis_ whispers in a breathy, unvoiced sound. A quiet voiced murmur alone is not this conventional whispering expression. _En daimad harlen hir nur_ gives a child a name. _En membrad orhena_ expresses thanks for a kindness; a recipient is not silently included in that utterance. _En varelad dun ko_ agrees with your judgment. _En holimad kordandon hir ko_ begins a fight against you. _En vagad irthavon_ is a threat that signals my intention to cause harm; reporting an outside danger without that intention is not this threatening use.

_En aved mazeron paza mazer vima_ prefers food to drink: food is the preferred option and drink the alternative after _mazer_. _En ozimad tolkemon_ counts pots, and _en thradinad ulmer_ measures water. _Ozethi helza_ is approximately four. The listed spoken examples establish these uses of the citations; they do not supply a new person or tense paradigm.

_En sisted ir dumva_ waits in the house, and _denon tambired_ says "This happens". _En krined hir krinemon_ kneels, bending down onto the knee. _En kovrad tolkemon_ covers a pot; _en ankovrad tolkemon_ uncovers it. _Ath tolkemon ared ir alatho sedon_ puts the pot there, in the place pointed out. _Hir dumva_ means "toward the house" or "to the house" as a whole destination expression; a named place replaces _dumva_. _En tigad hir sedon thelvar_ goes up toward a high place, and _en tigad hir sedon zel_ goes down. _Ath tolkemon ared nol dumva_ places the pot beside the house; _hos dumva_ puts it outside or beyond the house's bounds.

_Teredon ol dumva ek orne_ is the distance between a house and a town: the two places after _ol_ and _ek_ are the endpoints. _En sisted hir kanel ol kolsama_ waits until the harvest; _en thernad hos kanel ol kolsama_ has lived since the harvest, with the starting event after _ol_. _En dokad ken ko lokad_ says "I speak while you come"; _ken_ introduces the simultaneous event. _En lokad tavre kanel_ comes twice, on two occasions. _En lokad zolmos kanel_ comes repeatedly; _en lokad ir ithros kanel_ comes rarely. These are cited occasion expressions, without new count or plural endings. _Ath dokandon ared nis ol kanel_ describes a short speech; _ath dokandon ared dorandar ol kanel_ a lasting one. _Urzandon ol korvath_ is the listed dawn expression, and _nembandon ol korvath_ dusk.

_En_, _ko_ and _enoi_ name I, you and we. _Ath tolkemon ol en_ is my pot; _ath tolkemon ared ol en_ says the pot is mine. _Ath tolkemon ol enoi_ is our pot. In these examples the possessive follows the possessed noun, as _meru_ follows _kothren_ in the older reconciliation formula. _En oked vethis_ says "I see myself": _vethis_ points back to the subject _en_. _Ko oked vethis_ similarly points back to _ko_, not a third person. _Zed konalon ol verezos_ includes everyone in the relevant group, and _zed konalon ol lathon_ everything under discussion.

_Eza ko lokad ken?_ asks "When do you come?"; _eza ko ared ir kethos sedon?_ asks "Where are you?". _Eza kethos ozon ol tolkemon ko kerad?_ asks how many pots you have, and _eza kethos zolmon ol ulmer ko kerad?_ how much water. _Eza ko daimad tolkemon hir kedis?_ asks to whom you give the pot; _eza ko lokad hos kethos sedon?_ asks from where you come. _Eza ko ertad denon hir kethis?_ asks for what purpose you do this. In these particular questions the opening identifies what is sought, and the remaining clause keeps its named subject and action. _Eza harlen ol kedis ared denon?_ asks whose name this is. _Eza ko dokad kethis?_ requests clarification of what you are saying.

_Denon ared varelin_ affirms "Yes, this is true"; _denon ar ared varelin_ denies it. _Denon ared varelin varlai_ asserts it emphatically as indeed or of course. _Sa dokandon ol ko, denon ared varelin_ reports "According to you, this is true", without adopting the claim as the speaker's own knowledge. _Dun denon_ adds "also", together with the preceding item or proposition. _En varelad zikai denon_ suspects tentatively that this is so; _en dokad dun ar kezdandon_ guesses without knowing. _En lendad varelon_ sets down a belief as a premise; _en alethvarelad dun ko_ holds a different judgment from yours.

_Zai ko lokad tha en tigad_ means "If you come, then I go". _Zai ko ar lokad tha en tigad_ gives "Unless you come, I go": not coming is the condition for my going. _Zai denon ar ared varelin tha en tigad_ says "Otherwise I go", with _denon_ pointing to the previous claim. _En ar kezdad zai ko lokad ves ko ar lokad_ does not know whether you come or do not come; the two complete alternatives remain open. _Ves en tigad ves ko tigad_ gives either my going or yours, while _ar en tigad ul ar ko tigad_ excludes both, and _ul en tigad ul ko tigad_ includes both. These are concrete paired clauses, without new finite forms.

_Ath tolkemon ared mazeron dadro mazer ath ombela_ says the pot is better than the chair. _Ath tolkemon ared dadro mazer zed konalon ol tolkemon_ calls it best against the whole relevant set of other pots, excluding the pot being described. The comparison includes every other relevant alternative. _En kerad solteros verdar_ describes substantial worth in the subject; _en kerad ar verdar_ no worth at all in the subject. _Verdar_ names worth beyond a price offered in trade; the older _verdo_ remains a price. _Gerpalo_ names duty; _solkimos ol gerpalo_ describes importance, weight in what is owed or at stake. _Nis ol gerpalo_ describes a trivial consequence.

_En dunad tigad_ says I am able to go; _en ar dunad tigad_ denies that ability. _En estharad tigad_ says I have permission to go. _Zikai denon tambired_ says this might happen, granting nobody permission. _En gerpalad tigad_ says I must go; _en gerpalad ar tigad_ says I must not go, the duty being to refrain. _En dadrad tigad_ says I ought to go, as advice rather than compulsion. _Ath gerpalo ared gerpalen_ calls a duty required; _ath gerpalo ared estharen ek ar gerpalen_ calls it optional, both permitted and not required. _Denon ared anestharen_ places the proposed act under prohibition. In a discussion about going, _en esthared ko_ grants you permission and _en anesthared ko_ forbids you. These individually listed modal uses distinguish ability, permission, obligation and advice, without a new mood or passive construction. The old _orhenad_ still owes the honor debt arising from an insult.

_Dadro nardelon_ greets someone by day. _Dadro lokandon_ welcomes an arriving guest. _En aved dadro kanel hir ko_ wishes you good time at parting. _En aved_ courteously requests the act understood in the exchange. _En membrad orhena_, addressed to the giver of a kindness, says thank you; _denon ared ar nezora_ answers that no repayment is owed. _En thaurad zelmira_ expresses sorrow and regret. _En aved ko anorhenad en_ asks you to forgive me, while _en aved ko linkad en_ courteously asks you to let me pass or leave room. These whole requests state both the acting person and the speaker affected; they do not introduce a general object or command paradigm.

_Ko thavrelad_, _ko silkad_, _ko sisted_ and _ko sistad_ are direct appeals to listen, look, wait and stop. _Ko lokad ir denon sedon_ calls you here; _ko tigad hos denon sedon_ sends you away; _ko zumbrad en_ asks you to help me. _Eza ko dokad antigai?_ requests a repetition. _En lambired_ and _en ar lambired_ acknowledge understanding or its absence. _Eza ko dokad denon sa kethis?_ asks how to say this; _eza kethis harlen ol denon?_ asks its name. _Eza varlai?_ asks really, including surprise or irony. These appeals and questions are whole spoken formulas, not a new imperative ending.

_Konalon ol sorthalon_ is an associated group of clans, a tribe. _Zesima ankelos_ names an inherited tradition. _Esthvelda_ is justice, fair regard for rights and due, and _anesthvelda_ their denial. _Ervon_ is the condition of being free, beyond the narrower freedom of a free city. _Hrenkon_ is property; _zolmos hrenkon_ wealth and _ithros hrenkon_ poverty. _Kerandon ol hrenkon_ is ownership, not merely holding a borrowed thing. _Keltheron lathon_ is a secret matter in general, without changing the craft secret. _Pelzandon ol enthamis_ names a transformation of form or appearance, and _tambando ol holethon_ an effect made by a cause. _Arelon_ names a being that exists; _arelos_ calls it real, _anarelos_ unreal.

## Script & Literacy

Tarveni is written in the [[skill-semrnscrpt|Semaron]], the Vilérian alphabet, which is the common script of [[place-aureldirgn|Aureldia]] and was taken up here as everywhere else in the region—a people who spent centuries refusing the empire's rule write in the empire's letters and see no contradiction in it. Regional scribal traditions have developed distinctive features: the southern kingdoms favor rounder letterforms, while the more austere northern regions use angular, geometric styles.

The alphabet pinches in one place, and Tarveni has not repaired it. Vilari fixes stress by position, so the imperial letters were never given any way to mark it—where a Tarveni word takes its stress off the rule, as its acute shows in the roman, the script writes it exactly as it would a word that keeps the rule, so a pair a speaker would never confuse reaches the page as a single string of letters. A Tarvenan reads such a page aloud and decides as he goes, which is no hardship to a people who carry most of their literature in the mouth; an imperial clerk working from a Tarveni document has only the letters, and they do not tell him which of the pair is meant.

True literacy is confined to the clergy, professional scribes, and a minority of the nobility (perhaps 10-20%)—many Tarvenan lords consider reading a scribe's business, not a warrior's. Guildsmen in the coastal trading centers may possess basic functional literacy—recognizing trade marks, numerals, and simple words—but rely on scribes and solicitors for contracts and legal documents. Inland and rural populations are almost entirely non-literate. The Tarvenan cultural emphasis on poetry and epic tradition means that non-literate speakers preserve extensive oral literature through memorization and performance.

## Historical Development

Tarveni developed from Proto-Pelwar stock, but followed a distinctive evolutionary path that preserved many archaic features lost in other branches. The language shows evidence of significant contact with pre-Pelwar populations of the peninsula, particularly in the large number of "exotic" vocabulary items (words with no clear Pelwar etymology).

The political fragmentation of Tarvénia into competing kingdoms prevented the linguistic standardization seen in Vilari. Instead, Tarveni developed as a family of related dialects, each associated with a major city or kingdom. This diversity is a source of both pride (each kingdom claims its dialect is the "truest" Tarveni) and occasional difficulty in trade and diplomacy.

## Regional Dialects {#regional-dialects}

**Astúrathi Tarveni:** The speech of the mountainous interior heartland, characterized by interdental pronunciation of /z/ and strong stress patterns. Considered archaic by coastal speakers but prestigious among scholars and warriors of the High King's court.

**Lyenrik Tarveni:** The dialect of the fertile central-southern lowlands, showing the most regular grammar and widest vocabulary. Tends toward clear vowel articulation and careful consonant distinction. Often treated as the closest thing to a "standard" Tarveni, though no kingdom would admit it.

**Galvari Tarveni:** The dialect of the Galvaren shore, shaped by seafaring life and contact with maritime trade. Shows unique phonetic developments—vowel reduction in unstressed syllables, softened consonant clusters—and some vocabulary divergence from inland speech. Speakers of other Tarvenan dialects find this variant noticeably different.

**Valthari Tarveni:** The speech of the great southern port city, showing greater Provenzal and maritime influence than any other dialect. Lenient consonant articulation and heavy borrowing from trade languages make it the most accessible variant to outsiders, and the most common lingua franca between Tarvenan regions.

## Sample Phrases

"Ath daro thaurad ath goitsa."
: "The sworn man keeps the oath stone." (A compliment implying that a man can be trusted; _ath_ "the," _daro_ "a sworn man," _thaurad_ "to keep," _goitsa_ "an oath stone.")

"Orhen ek orma!"
: "A debt of honor and the land!" (Battle cry or oath; _orhen_ "a debt of honor," _ek_ "and," _orma_ "land.")

"Kothren meru, en dokad dun ko."
: "My brother, I speak with you." (Formal reconciliation or alliance; _kothren_ "brother," _meru_ "my," _en_ "I," _dokad_ "to speak," _dun_ "with," _ko_ "you.")

"Ath ked tigad enthráth ath thol ek ath orneth."
: "The sheep goes between the lake and the mountain." (An everyday sentence of the high valleys; _ked_ "a sheep," _tigad_ "to go," _enthráth_ "between," _thol_ "a lake," _ek_ "and," _orneth_ "a mountain.")

"Ath ulmer tigad dun ath brud."
: "The water goes with the blood." (Poetic usage connecting land to people; _ulmer_ "water," _tigad_ "to go," _dun_ "with," _brud_ "blood.")

## Related Languages

Tarveni shares its deepest roots with Vilari and other Pelwar tongues, yet stands apart in many features. Speakers of Vilari find Tarveni difficult due to its phonetic complexity. Provenzal and Tarveni speakers can often understand each other in trade contexts, though the emotional and poetic registers differ markedly.

The relationship to [[skill-elvndrlng|Élavendri]] is limited; while both are Pelwar-derived, their phonological systems diverge significantly. Tarveni has no clear affinity with [[skill-nordmalng|Nordmal Language]] or [[skill-varokhlng|Varokhi Language]], though scholars recognize ancient common ancestry.

## Naming Traditions

Tarvenan naming practices reflect the region's fierce independence and pride in lineage. Names are typically chosen to evoke qualities of strength, courage, or ancestral connection. Many names are compound forms, combining roots for strength, valor, or connection to specific geographic features (rivers, mountains, cities).

Patronymic traditions are strong—a person is often identified as "the son/daughter of [parent's name]" in formal contexts, and these patronymics can become hereditary surnames over generations. The use of place-names as personal identifiers is also common (_Alvaren of the Vale_, _Garveth of the Gray Highlands_).

Tarvenan women frequently retain their birth names after marriage, and in some kingdoms may choose to use a matronymic rather than patronymic. The practice of earning an epithet through deed or achievement is widespread and highly valued.

## Male Given Names

Kanarrek, Ularrek, Ugarrek, Bedarrek, Kotsude, Zurgade, Thelvar, Ervotho, Zedmo, Zenoth, Orthemo, Ilthero, Thaluro, Nizel, Korvath, Ornetho, Ganoth, Oztuk, Garrutsa, Zekudi, Tharozo, Gulmaleno, Dorándaro, Gaimel, Kaldro, Brazemo, Volkemo, Tholmar, Nebralo, Alzemo, Oltremo, Hilther

## Female Given Names

Ilthera, Lizela, Ulma, Kolsa, Tholma, Kaldra, Hilthera, Prámiza, Oltrema, Volkema, Brazema, Nelma, Hurda, Alzema, Thélvara, Ervotha, Zédima, Zenotha, Orthema, Thalura, Nizela, Dorándara, Galtsa, Tsukurra, Zolta, Ozka, Tsola, Dúrreka, Ikentsa, Mozkarra, Itsurre, Betsa, Tsala, Átseka, Garrunda

## Clan Names

Ervothandis, Zedimis, Zenothis, Orthemandis, Iltheris, Thaluris, Korvathandis, Ornetis, Ganotis, Thelvaris, Kaldris, Tholmaris, Brazis, Volkemis, Lizelis, Ulmis, Hiltheris, Oltris, Garrundeta, Galtsuregi, Tsukurreta, Zolduregi, Ozkuregi, Tsoluregi, Ikentsis, Mozkarreta, Betsuris, Kanarris, Ularris, Ugarreta

## Tarveni Lexicon {#lexicon}

On the road down from the passes a company is coming home. The captain is _thrumar_ and the men are sworn to him for the season, _daro_, sworn men, by the contract, _semna_, that every one of them can recite. In the villages they pass, a lantern stands on each threshold, because it is the season when the dead walk the roads, and every word the villagers have for that is older than the tongue the company speaks.

This is the word-hoard of Tarveni, the tongue of the Tarvenans. It is the daughter of ancient Vilari that kept the most of the ancestor's grammar after the empire's own speech: three genders. It kept them with help. Before the Pelwar came into the peninsula the mountains had a speech of their own, and that speech settled into Tarveni as the empire's never did, leaving its trilled _rr_, its _ts_, and a store of words for the high country, the flocks, and a goddess older than any of the Aureldian gods. This page gives every word with its source, the shape every word of the old speech keeps, and the few words taken back from the empire and from [[place-provenzrgn|Provénzia]].

## How to read the dictionary {#how-to-read-the-dictionary}

An entry gives the word as it is cited: a noun or an adjective in its basic form, a verb in its infinitive. It names the form the word came from, marked as the table of sources below sets out. Its meaning is given in Tarveni. A word made of smaller parts names them.

### Sources

| Source       | From                                           | Meaning                                                                                       |
| ------------ | ---------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `*`          | [[skill-vylarilng#lexicon\|Vilari Lexicon]]    | inherited: the ancient Vilari form, as the Vilari lexicon gives it                            |
| `substrate`  | —                                              | from the old mountain speech, which left no other record; the word keeps that speech's shape  |
| `vylari:`    | [[skill-vylarilng#lexicon\|Vilari Lexicon]]    | a learned word, taken from imperial Vilari: the imperial form, as the Vilari lexicon gives it |
| `provenzal:` | [[skill-provnzlng#lexicon\|Provenzal Lexicon]] | a loan from Provenzal: the Provenzal form, as the Provenzal lexicon gives it                  |
| `worn:`      | —                                              | a small word worn down; the ancient form is named                                             |

### Fields

```sql
SELECT name AS "Field", holds AS "What it holds"
FROM fields
WHERE language = 'thalorna-note-skill-tarvenlng'
ORDER BY position
```

## Sounds and spelling {#sounds-and-spelling}

Its words are written in the setting's one guide; see [[doc-prnncthlrn|Pronouncing Thalorna]].

The tongue has no `f`, and the old mountain speech had none either.

### Word edges

```sql
SELECT CASE edge WHEN 'openCluster' THEN 'Pairs that may open a word' WHEN 'closeConsonant' THEN 'Consonants that close a word' END AS "Edge", coalesce(nullif(array_to_string(list_transform(sounds, x -> '`' || x || '`'), ', '), ''), '—') AS "Sounds"
FROM edges WHERE language = 'thalorna-note-skill-tarvenlng' ORDER BY position
```

### Clusters

```sql
SELECT 'Most consonants together inside a word' AS "Rule", max AS "Count"
FROM clusters WHERE language = 'thalorna-note-skill-tarvenlng'
```

## The old mountain speech {#the-old-mountain-speech}

The speech the Pelwar found in the mountains left no inscription and no name for itself, and nobody has found its people. Its words stand in Tarveni in a shape no inherited word has. Every syllable is a consonant and a vowel, with at most one consonant closing it; `rr` stands between vowels and `ts` anywhere; and no word of it opens on `r` or holds an `f` or a `p`.

## The learned and borrowed words {#the-learned-and-borrowed-words}

A few words came back into the tongue from the empire's schools and temples, in the empire's spelling, keeping the `z` the imperial tongue made of an ancient `dh` and the hard stops it never voiced: the inherited altar is _kur_ and the learned one _kurzalis_. A handful more came up the coast from Provénzia with its songs and its silk.

## Words {#words}

### The word given

A Tarvenan owes the word he gave before he owes anything else, because it is the only thing about him another man can rely on, and the oath words are the oldest and plainest in the tongue. The contract a company signs is _semna_, the word the empire uses for any binding between two parties. A man under one is _daro_, a sworn man, and the ancient word for one under an oath is the word every Tarvenan mercenary is called by abroad.

Breaking a contract is worse than cowardice, because cowardice is a fact about one man and a broken contract is a fact about everyone who marched with him. The penalty is _kuthra_; the guilt is _damla_, and it attaches to the company's name and not only to its captain's. The oath itself is sworn on a stone older than the tongue, a _goitsa_, and that word is not Pelwar at all.

### The company and the trade of arms

Taking pay for arms carries no shame in Tarvénia, and the tongue's war words are the ones a hired company uses. _Thramo_, a legion in the empire's speech, is a company: a captain and the men who have sworn to him for a season. The captain is _thrumar_. The companion who rides beside him, _holvo_, is kin in every way that operates day to day, whatever the blood.

Most of the company's gear keeps its inherited name. The bow, _gaima_, names the crossbow every Tarvenan company is known for abroad, and the sling, _lirka_, is still the herd boy's first weapon. The return from a contract with money in hand is _velza_, the word the empire keeps for a general's triumph.

### The household

A household runs for years at a time without its men, and the word for the one who runs it, _zork_, takes no notice of whether that is a husband or a wife. The household absorbs cousins, fosterlings and the veteran of a dead brother's company, and the tongue has words for all of them. _Aipsa_, which in the empire is a legal adoption, is the taking of anyone into a household, and _sora_, those of one blood, is used with a straight face of people who share none.

### Kings, councils and the free city

A Tarvenan wants a king weak enough to be argued with, and the vocabulary of government is the empire's vocabulary with the edges filed off. The kingdom is _orzo_ and to rule is _orzad_, but the free city's council, _kurtha_, and its vote, _dil_, are the words a Tarvenan says with pride. The tax farmer, _sokedo_, is no more welcome here than a mage.

### The village and its shrine

A village keeps its shrine, its own priest who is usually a local man, and its own festival calendar, and resists any attempt to regularize any of the three. The shrine words are inherited and plain: _sarko_, a priest, _nekai_, a wayside shrine, _kur_, an altar. The learned _kurzalis_, the same word in the empire's spelling, means an altar in a great temple, and a Tarvenan uses it of the temple establishments he is cool toward.

### The old mountain speech

Before the Pelwar came into the peninsula the mountains had a speech of their own, and the Tarvenans call it nothing more than the old mountain speech. Its people left no history that anyone has found, and their words are still in Tarveni, thickest in the high valleys of [[place-asturath|Asturath]] and the marches. They hold the trilled _rr_ and the _ts_ that no inherited word has, and they never open on _r_ or carry an _f_ or a _p_.

Under the gods of the [[affiliation-arldnpnthn|Aureldian pantheon]] the mountain villages keep an older one, and every word for her is from this speech. She is _menutsa_, the Mother, and she is kept in caves, _ikorra_, where offerings, _itsarde_, are left at the mouth. Her wise-women, _tsinga_, are the village healers a Tarvenan tolerates and [[affiliation-ordoarcanis|Thordimalon]]'s mage he does not. On certain nights the dead of a valley walk the roads in a line with a light carried before them, the _gatsa_, and a house sets an _ezkobe_, a lantern for the dead, on its threshold, _belarts_, so that they pass by.

The high country's own words are here too: the peaks and the scree, the mountain storm and the hail, the ewe, the ram, the bell on the bellwether and the shepherd who drives the flock up to the summer meadow.

### Land, the high country and the weather

The inherited land words are the lowland farmer's: field, harvest, valley, lake. The mountains have the old speech's words for their parts, and the inherited _orneth_ is a mountain only as seen from below. A pass is _gando_, the word the Áelendan kept as the name element _gan_.

### The body, life and death

A people this heavily armed has a short and exact vocabulary for wounds, and a longer one, from the old mountain speech, for what the dead do afterward. The inherited words are the ones a company's surgeon uses: _brud_, blood, _irtho_, a wound, _irthezo_, the man who closes one.

### Coin and trade

Money flows home from other people's wars, and a village of no importance can be surprisingly well supplied. The trade words are inherited and few; the moneylender, _hezmo_, lends against a contract as readily as against land.

### Craft and the forge

[[affiliation-sacredforge|The Sacred Forge]] is honored here, and the smith who makes a company's blades is a man of standing. _Thumba_ is a forge and _talbo_ steel.

### Speech, song and the learned

Tarveni is a language of assertion, and a speech, _dokme_, is said plainly or not at all. A few learned words came back from the empire's schools. Magic is _thórdima_ and a mage _thordimo_, a word said with the distaste kept for a tax farmer, _sokedo_.

The deeds of a company are recited in _oldemo_, a history, the word the empire uses for a book; in Tarvénia it is a long poem sung after supper by someone who was there. The learned _olzemo_, the same word in the empire's spelling, is a chronicle written down, and the two are not thought to be the same kind of thing.

### Towns, holdings and the road

A Tarvenan holding is _kombrelalo_, the land and the house together, run by whoever is home. The manor at its heart is _kombra_, which in the empire is a villa. The towns are smaller than Provénzia's and older, with an arch, _kambelo_, over the road in and a square, _emba_, inside it where a free city's council meets in the open.

### The coast and the sea

The [Galvari coast]{.name data-type="place/feature"} and the free port of [[place-valthari|Valthari]] look outward, and the sea words came down from the empire's fleet unchanged in sense. The great merchant hull is the _kemthrena_, the wall-ship, and the galley is the _palthrena_, the oar-ship.

### Time and the year

Every village keeps its own festival calendar, _lordo_ by _lordo_, and resists every attempt to make it agree with the next valley's.

### Qualities

The quality a Tarvenan most wants named in him is _ervo_, free.

### Doing, going and being

A verb is cited by its infinitive, and every verb closes on _-ad_, _-ed_ or _-id_.

### Numbers and grammar words

The article _ath_, one form for every gender, is the ancient "yonder" worn to its stressed syllable, the same word Provenzal wore to _at_.

## Attested names {#attested-names}

Every name in the scope of the Tarveni tongue—the Tarvenans, their kingdoms, free cities and marches, their orders and offices, the tongue itself—with every note where it is met. A name in the reader's tongue is listed so that the register is complete, and it is not built. A Tarveni name whose **Built from** cell shows `—` is one the lexicon does not yet make.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-tarvenlng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue",
       coalesce(array_to_string(list_transform(built, x -> '`' || x || '`'), ' + '), '—') AS "Built from"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-tarvenlng' ORDER BY position
```

### Retired names

A retired name is one the setting does not write. Each stands below with the name written in its place, and no page writes it.

```sql
SELECT '`' || form || '`' AS "Retired",
       coalesce(array_to_string(list_transform(instead, x -> '`' || x || '`'), ', '), '—') AS "Written instead",
       why AS "Why"
FROM retired WHERE language = 'thalorna-note-skill-tarvenlng' ORDER BY position
```
