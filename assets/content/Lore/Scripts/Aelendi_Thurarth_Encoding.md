---
shortcode: aelethurarthenc
name: {full: Áelendi Thurarth Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: aele
  font: thuravark-carved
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
    a: A
    e: E
    ë: E
    i: I
    o: ODEL
    u: U
    á: [A, ACUTE]
    é: [E, ACUTE]
    í: [I, ACUTE]
    ó: [ODEL, ACUTE]
    ú: [U, ACUTE]
    ai: AI
    au: AU
    oi: OI
    d: DRESK
    g: GELDRA
    h: HVELM
    k: KNERV
    l: LA
    m: MERV
    n: NELTH
    p: PA
    r: RELTH
    s: SVELD
    t: TING
    th: THRESK
    dh: DHA
    kh: KHA
    gh: GHA
    ng: NGA
    "-": []
  rules: {normalization: NFC, matching: longest-first, roundTrip: none}
---

This encoding writes [[skill-aelendlng|Áelendi]] in the staves of the [[skill-thrvrdhscrpt|Thurarth]]. A passage selects it with `enc=aelethurarthenc`. The note supplies its language and font. Roman word spaces are retained.

The Thurarth staves are the letters of [[skill-thuravarkscript|Thuravark]] in the same order, so this encoding sets them in thuravark-carved, the Thuravark face. Every Áelendi sound has its own stave or its own pair of staves, and decoding returns the roman as it was written, apart from _ë_ and the hyphen, which this encoding writes as _e_ and as nothing. It therefore makes no round-trip promise.

## From the Spelling Guide to Thurarth

- **The script has one case.** Its Roman spelling is lowercase.
- **Each vowel is its stave**, and _o_ is the stave _odel_.
- **_ai_, _au_ and _oi_ are staves of their own.** **_ei_ is the staves _e_ and _i_**, which always read as the pair, because the guide reads _e_ before _i_ as _ei_.
- **The long vowel _aa_ is the stave _a_ twice.**
- **The digraphs are staves:** _th_, _dh_, _kh_, _gh_ and _ng_. The old cuttings keep separate staves for _kh_, _gh_ and _dh_.
- **An acute vowel is the vowel and the acute mark**, which the face draws as the stave twice.
- **_ë_ is the vowel _e_**, and decodes as _e_.
- **A hyphen writes nothing**, so the two halves of a compound are cut together.
- **The numerals** 0 to 9 are the Thuravark numerals.

Characters outside the declared Roman inventory are refused.

Punctuation, quotation marks, verse boundaries and name marks follow the shared Roman standard. Literal glyph codes between `⟦` and `⟧` select the font’s signs directly. The wards and the shadow-name convention of the [[skill-thrvrdhscrpt|Thurarth]] have no glyph in the face.
