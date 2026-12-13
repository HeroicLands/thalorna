---
shortcode: vylndrkngs
name: {full: The End of the Vyalendri Kingship}
type: lore
subType: history
description: "By tradition about 70 AF the line of the eleventh and last Maharava of Vyalendra ended, and the Loom-Council took the kings' audience hall and has governed the city from it since."
tags: [history, vedyara]
data:
  culture: vedyariclt
  packFolder: vedyara
  events:
    - when: ~70
      kind: dissolution
      depth: region
      sources:
        - place-vyalendra3
        - affiliation-vyalendra2
        - place-sandyagrha
        - affiliation-twilighths
        - place-vyalendraland
      summary: >-
        The line of the eleventh and last Maharava of Vyalendra ends, and the Loom-Council of the chartered shrenis takes the audience hall of the kings, sets sixty-one seats in a ring where the dais stood, and governs the city-state from it. The king's pleasure-house passes to the Twilight House by a grant it holds and shows to nobody.
      standing: single-source
      where:
        locus: [place-vyalendra3]
        reach:
          - place: place-vyalendraland
            how: >-
              the loom villages answer to the houses of the Loom-Masters and have had no king above them for a long age
            knowledge: named
          - place: place-sandyagrha
            how: >-
              the royal pleasure-house becomes the principal house of the Twilight House, which tradition dates to the last king's reign
            knowledge: named
      who:
        - {ref: affiliation-vyalendra2, role: actor}
        - {ref: affiliation-twilighths, role: witness}
      accounts:
        - by: affiliation-vyalendra2
          says: >-
            The line ended, and the Council sat down in the hall. The step the dais stood on was left, and a Speaker addresses the Council from beside it and never on it.
          agrees: partly
          withholds: how the line ended
        - by: affiliation-twilighths
          says: The grant is sound.
          agrees: partly
          withholds: the deed, which the House shows to nobody
      unresolved:
        - how the last Maharava's line ended, which no Loom-Master wants read aloud in the cloth-court
        - the date, which tradition places in the first century AF and no record fixes
---

The guide who takes a visitor up to the palace quarter of [[place-vyalendra3|Vyalendra]] stops at the door of the audience hall and points at the floor. "The dais stood there. They took it out. They left the step." Inside, sixty-one seats stand in a ring, one to each chartered shrena, and the Speaker of the [Loom-Council]{.name data-type="affiliation/governmental"} addresses them from beside the step and never from on it.

[The End of the Vyalendri Kingship]{.name ref=lore-vylndrkngs lang=en} is that hall. The [[affiliation-vyalendra2|city-state]] had Maharavas once, and the line of the eleventh and last of them ended—by tradition about 70 AF, which no record fixes more closely. The Council of the shrenis took the kings' hall and has governed from it since. The loom villages of [[place-vyalendraland|Vyalendra Land]] have had no king above them for a long age; each answers to the house of the Loom-Master whose shrena has worked there since anyone can name.

How the line ended is the thing nobody says. The last king laid out a pleasure-house four streets from the hall, and when his line ended it passed to [[affiliation-twilighths|the Twilight House]] by a grant the House holds and shows to nobody. The House is traditionally dated to that same reign, and its principal house, [[place-sandyagrha|Sandyagriha]], is a royal foundation that outlived the court that founded it. The Council has never tested the grant. The reason given is that the deed is sound; the reason understood is that testing it would require an accounting of how the line ended, and no Loom-Master wants that accounting read aloud in the cloth-court.

## See Also {#see-also}

[[affiliation-vyalendra2|Vyalendra]]
: the city-state the Council governs

[[place-vyalendra3|Vyalendra]]
: the city and its palace quarter

[[affiliation-twilighths|The Twilight House]] · [[place-sandyagrha|Sandyagriha]]
: the House and the king's pleasure-house
