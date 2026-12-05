---
shortcode: zxxchalishceremonialenc
name: {full: Chalish Ceremonial Literal Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: zxx
  font: chalish-pilam-ceremonial
  mappings: {}
  rules: {normalization: NFC, matching: longest-first, roundTrip: exact}
  accepts: []
---

This encoding writes literal glyph codes in chalish-pilam-ceremonial. Glyph names inside `⟦` and `⟧` are the selected font’s codes. Word spaces are retained and occupy blank cells in vertical scrolls. The encoding writes each sound as a literal code point, and so round-trips exactly by construction.
