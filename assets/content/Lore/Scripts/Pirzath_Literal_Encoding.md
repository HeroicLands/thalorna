---
shortcode: zxxpirzathenc
name: {full: Pirzath Literal Encoding}
type: doc
subType: reference
data:
  packFolder: languages
  language: zxx
  font: pirzath-hand
  accepts: []
  mappings: {}
  rules: {normalization: NFC, matching: longest-first, roundTrip: exact}
---

Pirzath letter specimens use the font’s named glyphs inside `⟦` and `⟧`. This encoding selects Pirzath Hand without assigning a language to a specimen. The encoding writes each sound as a literal code point, and so round-trips exactly by construction.
