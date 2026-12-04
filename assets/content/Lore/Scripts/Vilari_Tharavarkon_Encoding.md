---
shortcode: vyltharavarkonenc
name: {full: Vilari Tharavarkon Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: vyl
  font: thuravark-carved-bound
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
    á: A
    é: E
    í: I
    ó: ODEL
    ú: U
    ai: AI
    au: AU
    oi: OI
    b: BRELD
    d: DRESK
    f: FOSK
    g: GELDRA
    h: HVELM
    k: KNERV
    q: KNERV
    l: LA
    m: MERV
    n: NELTH
    p: PA
    r: RELTH
    s: SVELD
    t: TING
    v: VULD
    w: WA
    y: JA
    z: ZA
    th: THRESK
    dh: DHA
    kh: KHA
    gh: GHA
    sh: [SVELD, HVELM]
    ts: [TING, SVELD]
    ny: [NELTH, JA]
    "'": []
    "-": []
  rules: {normalization: NFC, matching: longest-first, roundTrip: none}
---

This encoding writes [[skill-vylarilng|Vilari]] in thuravark-carved-bound, the face of the [[skill-thrvrknscrpt|Tharavarkon]]. A passage selects it with `enc=vyltharavarkonenc`. The note supplies its language and font. Roman word spaces are retained.

The Tharavarkon cuts most Vilari sounds with a stave of their own. Five sounds of the Vilari inventory have none: _sh_, _ts_, _ny_, _q_ and the catch. This encoding writes them with neighboring staves or not at all, as listed below, so it makes no round-trip promise. Where several spellings share a sign, decoding returns every one of them in brackets, separated by `|`.

## From the Spelling Guide to Tharavarkon

- **The script has one case.** Its Roman spelling is lowercase.
- **Each vowel is its stave**, and _o_ is the stave _odel_.
- **_ai_, _au_ and _oi_ are staves of their own**, the three characters the imperial recension adds to the twenty-eight staves of Thuravark.
- **The digraphs are staves:** _th_, _dh_, _kh_ and _gh_.
- **_y_ is the glide stave _j_**, always a consonant, as the guide reads it.
- **An acute vowel is the plain vowel.** The runes cut no stress. **_ë_ is the vowel _e_.**
- **_sh_ is _s_ and _h_, _ts_ is _t_ and _s_, and _ny_ is _n_ and the glide _j_.** The row has no stave for these sounds.
- **_q_ is the stave _k_.** The row has no _q_.
- **The catch writes nothing.** The row has no catch stroke.
- **A hyphen writes nothing**, so the two halves of a compound are cut together.
- **The numerals** 0 to 9 are the Thuravark numerals.
- **The crown** around the name of a god, a founder or a reigning emperor is the literal pair `⟦CROWN_OPEN⟧` and `⟦CROWN_CLOSE⟧`, set on either side of the name.

Characters outside the declared Roman inventory are refused.

Punctuation, quotation marks, verse boundaries and name marks follow the shared Roman standard. Literal glyph codes between `⟦` and `⟧` select the font’s signs directly.
