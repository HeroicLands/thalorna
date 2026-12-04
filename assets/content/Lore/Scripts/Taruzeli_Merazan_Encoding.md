---
shortcode: tarumerazanenc
name: {full: Taruzeli Merazan Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: taru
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
    j: TJA
    k: KA
    l: LAGUN
    m: MELNU
    n: NELGIR
    p: PA
    q: QENUWA
    r: RETHU
    s: SELQUR
    t: TULAZ
    v: FA
    y: YA
    z: ZAGUL
    sh: SHENULET
    kh: KHA
    bb: BA_DBL
    dd: DURAS_DBL
    ff: FA_DBL
    gg: GITHAR_DBL
    hh: HALZI_DBL
    jj: TJA_DBL
    kk: KA_DBL
    ll: LAGUN_DBL
    mm: MELNU_DBL
    nn: NELGIR_DBL
    pp: PA_DBL
    qq: QENUWA_DBL
    rr: RETHU_DBL
    ss: SELQUR_DBL
    tt: TULAZ_DBL
    vv: FA_DBL
    yy: YA_DBL
    zz: ZAGUL_DBL
    ssh: SHENULET_DBL
    shsh: SHENULET_DBL
    kkh: KHA_DBL
    khkh: KHA_DBL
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
    "-": []
  rules: {normalization: NFC, matching: longest-first, roundTrip: none}
---

This encoding writes [[skill-taruzelilng|Taruzeli]] in the [[skill-merazanscrpt|Merazan]], the ledger-hand, with the signs of qalezu-hand. A passage selects it with `enc=tarumerazanenc`. The note supplies its language and font. Roman word spaces are retained.

The Merazan draws consonants only, and its vowel points have no sign in qalezu-hand, so this encoding writes Taruzeli unpointed, the way a letter or a poem is written. It makes no round-trip promise: a vowel writes nothing, and _f_ and _v_ share one sign. Where several spellings share a sign, decoding returns every one of them in brackets, separated by `|`.

## From the Spelling Guide to Merazan

- **Each consonant is its sign**, and its Roman spelling is lowercase. The Merazan has no capitals.
- **_sh_ and _kh_ are one sign each.**
- **_j_ is the sign _tja_.**
- **_v_ is the sign of _f_.**
- **_y_ is the sign _ya_**, always a consonant, as the guide reads it.
- **A consonant written twice** with no vowel between is that sign's doubled form, and so is a letter doubled before a digraph that begins with it (_ssh_, _kkh_).
- **A vowel is not written**, and neither is the acute that marks stress in the roman or the diaeresis.
- **A hyphen writes nothing**, so a bound stem such as _fusan-_ is written as its consonants alone.
- **The numerals** 0 to 9 are the Qalezu numerals.

Taruzeli has no catch, no _w_ and no _th_, _ch_ or _gh_, so those signs of the Qalezu never appear in it. Characters outside the declared Roman inventory are refused.

Punctuation, quotation marks, verse boundaries and name marks follow the shared Roman standard. Literal glyph codes between `⟦` and `⟧` select the font’s signs directly.
