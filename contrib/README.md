# Contrib

This folder holds finished one-off programs, each with its tests and data file.
Nothing here is part of the documented surface: no npm script runs a program
here, and no contributor needs one. The tests run with the utility tests, so
each program keeps working as the tree around it changes, and a sweep stays
rerunnable on a branch that merged other work first.

| Program                  | What it does                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `araelwen-sweep.mjs`     | Respells the Araelwen forms listed in `fixtures/araelwen-respellings.json` in note and changeset prose, and renames the files that carry them.                    |
| `guide-sweep.mjs`        | Respells the forms listed in `guide-sweep.json` in note and changeset prose.                                                                                      |
| `vileria-sweep.mjs`      | Respells the Vylaria and Khazryn name families, plus the forms in `fixtures/place-name-respellings.json`; its span and protection helpers serve the other sweeps. |
| `vowel-y-sweep.mjs`      | Respells every vowel _y_ in prose and frontmatter by the rule in `utils/vowel-y.mjs` and the data in `utils/fixtures/vowel-y-respellings.json`.                   |
| `split-paired-verse.mjs` | Splits each paired verse block into an English block and a block holding the native and roman lines.                                                              |

Each program's header comment gives its usage. `utils/encoding-preservation.mjs`
imports the Vileria and vowel-y respellers from here, so those two programs and
their helpers stay importable at these paths.
