---
shortcode: valtsemaronenc
name: {full: Valtari Semaron Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: valt
  font: semaron-kuriale
  mappings:
    "0": DIGIT_ZERO
    "1": DIGIT_ONE
    "2": DIGIT_TWO
    "3": DIGIT_THREE
    "4": DIGIT_FOUR
    "5": DIGIT_FIVE
    "6": DIGIT_SIX
    "7": DIGIT_SEVEN
    "8": DIGIT_EIGHT
    "9": DIGIT_NINE
    a: ANKRON_MIN
    A: ANKRON_MAJ
    b: BRUTHEKA_MIN
    B: BRUTHEKA_MAJ
    d: DEKAZU_MIN
    D: DEKAZU_MAJ
    e: ELZA_MIN
    E: ELZA_MAJ
    f: FUNELA_MIN
    F: FUNELA_MAJ
    g: GULMOS_MIN
    G: GULMOS_MAJ
    i: ILTHERA_MIN
    I: ILTHERA_MAJ
    k: KALPEZA_MIN
    K: KALPEZA_MAJ
    l: LIZELA_MIN
    L: LIZELA_MAJ
    m: MEZARA_MIN
    M: MEZARA_MAJ
    n: NELAMIS_MIN
    N: NELAMIS_MAJ
    o: ORNETHE_MIN
    O: ORNETHE_MAJ
    p: POZERA_MIN
    P: POZERA_MAJ
    r: RONETHOS_MIN
    R: RONETHOS_MAJ
    s: SIRETHA_MIN
    S: SIRETHA_MAJ
    t: TALOTHOS_MIN
    T: TALOTHOS_MAJ
    u: ULMERA_MIN
    U: ULMERA_MAJ
    v: VARTHOS_MIN
    V: VARTHOS_MAJ
    w: WA_MIN
    W: WA_MAJ
    y: YALZEMIS_MIN
    Y: YALZEMIS_MAJ
    z: ZARGON_MIN
    Z: ZARGON_MAJ
    sh: SHELMORA_MIN
    Sh: SHELMORA_MAJ
    "-": []
  rules: {normalization: NFC, matching: longest-first, roundTrip: none}
---

This encoding writes [[skill-valtarlng|Valtari]] in semaron-kuriale. A passage selects it with `enc=valtsemaronenc`. The note supplies its language and font. Roman word spaces are retained.

Valtari has no settled spelling of its own in any script, so this encoding writes the roman spelling of [[doc-prnncthlrn|Pronouncing Thalorna]] letter by letter. Most Valtari sounds have a letter of their own. The vowel pairs _ai_, _au_ and _oi_ have none, and this encoding writes each with the letters of its two vowels, in one stated form for each sound. Valtari writes no diaeresis, so the two letters always read as the pair, and decoding returns the roman as it was written, apart from the hyphen.

## From the Spelling Guide to Semaron

- **Each letter is its own.** A small letter is the minuscule and a capital the majuscule.
- **_sh_ is one letter**, the Semaron _sh_. _Sh_ is its majuscule.
- **_y_ is the glide letter _y_**, always a consonant, as the guide reads it.
- **_ai_, _au_ and _oi_ are written as their two vowel letters.** Valtari writes no diaeresis, so the two letters always read as the pair.
- **_w_ is the letter _w_**, one of the two letters the Semaron carries for its neighbors' tongues.
- **A hyphen writes nothing.** The script has no hyphen, so the two halves of a doubled word or a compound are written together: _nair-nair_ is written as _nairnair_, and decodes so.
- **The numerals** 0 to 9 are the Semaron numerals.

Valtari has no long vowel, no _h_, no catch and no mark, so the long-vowel curl and the catch stroke of the Semaron never appear in it. Characters outside the declared Roman inventory are refused.

Punctuation, quotation marks, verse boundaries and name marks follow the shared Roman standard. Literal glyph codes between `⟦` and `⟧` select the font’s signs directly.
