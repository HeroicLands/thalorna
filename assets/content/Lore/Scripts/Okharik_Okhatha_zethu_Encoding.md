---
shortcode: okhaokhathazethuenc
name: {full: Okharik Okhatha-zethu Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: okha
  font: qalezu-hand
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
    b: BA
    d: DURAS
    f: FA
    g: GITHAR
    h: HALZI
    k: KA
    l: LAGUN
    m: MELNU
    n: NELGIR
    p: PA
    r: RETHU
    s: SELQUR
    t: TULAZ
    v: FA
    w: WALIR
    y: YA
    z: ZAGUL
    ch: TJA
    j: TJA
    sh: SHENULET
    th: THELQEN
    kh: KHA
    gh: GHA
    dh: [DURAS, HALZI]
    zh: [ZAGUL, HALZI]
    ny: [NELGIR, YA]
    ng: [NELGIR, GITHAR]
    a: []
    e: []
    ë: []
    i: []
    o: []
    u: []
    á: []
    é: []
    í: []
    ó: []
    ú: []
    "'": CATCH
    "-": []
  rules:
    normalization: NFC
    matching: longest-first
    roundTrip: none
    contextual-mappings:
      - {match: a, at: start, emit: CATCH}
      - {match: e, at: start, emit: CATCH}
      - {match: ë, at: start, emit: CATCH}
      - {match: i, at: start, emit: CATCH}
      - {match: o, at: start, emit: CATCH}
      - {match: u, at: start, emit: CATCH}
      - {match: á, at: start, emit: CATCH}
      - {match: é, at: start, emit: CATCH}
      - {match: í, at: start, emit: CATCH}
      - {match: ó, at: start, emit: CATCH}
      - {match: ú, at: start, emit: CATCH}
---

This encoding writes [[skill-okharclng|Okharik]] in qalezu-hand, the face of the [[skill-qalzscrscrpt|Qalezu]] signs that the [[skill-okhthztscrpt|Okhatha-zethu]] shares. A passage selects it with `enc=okhaokhathazethuenc`. The note supplies its language and font. Roman word spaces are retained.

It writes Okh-zethu proper, the consonantal form of the sacred texts and inscriptions, because the face carries none of the vowel signs of Okh-zethu-vowel. Several Okharik sounds have no sign of their own: the vowels and vowel pairs, _v_, _dh_, _zh_, _ny_ and _ng_, and _j_ shares the sign of _ch_. This encoding writes them with neighboring signs or not at all, as listed below, so it makes no round-trip promise. Where several spellings share a sign, decoding returns every one of them in brackets, separated by `|`.

## From the Spelling Guide to Okhatha-zethu

- **The script has no case.** Its Roman spelling is lowercase.
- **Each consonant is its sign.** Okharik has no _q_, so the sign _qenuwa_ never appears in it.
- **The digraphs _th_, _sh_, _kh_ and _gh_ are one sign each.**
- **_ch_ and _j_ are the one sign _tja_.**
- **_y_ is the glide sign _ya_**, always a consonant, as the guide reads it. The _y_ of _iy_ is that sign too.
- **_v_ is the sign of _f_.**
- **_dh_ is _d_ and _h_, _zh_ is _z_ and _h_, _ny_ is _n_ and _y_, and _ng_ is _n_ and _g_.** The script has no sign for these sounds.
- **A vowel is not written**, nor a vowel pair, nor the acute that marks stress in the roman, except at the start of a word, where it is the catch. **_ë_ is the vowel _e_.**
- **The catch** `'` is the catch sign. The face draws a catch and the sign after it as the catch-before form.
- **A hyphen writes nothing**, so a stem and its ending are written together.
- **The numerals** 0 to 9 are the Qalezu numerals.

Characters outside the declared Roman inventory are refused.

Punctuation, quotation marks, verse boundaries and name marks follow the shared Roman standard. Literal glyph codes between `⟦` and `⟧` select the font’s signs directly.
