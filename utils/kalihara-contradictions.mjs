/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The Kalihara contradiction guard (`npm run lint:kalihara-contradictions`).
 *
 * Fails every surviving claim that contradicts Kalihara's settled facts: its
 * distance from the mainland, that it is not the westernmost land, that it is
 * one tropical island, that its people are Kaliharan and its precursors
 * Ithári, that it has one script, no church and no arsenal, and never fought a
 * war of conquest.
 *
 * A pattern that names a retired Kalihara form (`global`) is matched in every
 * note. Every other pattern (`kalihara`) states a claim about the island and is
 * matched only in a note the frontmatter places on Kalihara. A pattern is a
 * regular expression over the note's text folded to lower case with marks
 * removed and apostrophes straightened, matched on word boundaries.
 *
 * A claim about the island that sits in a negated clause is the settled fact
 * stated correctly, not a contradiction: a clause that has never, no, not,
 * without, nor, neither, none, cannot or an `n't` contraction before or inside
 * the match is skipped. A clause ends at a period, semicolon, colon, comma,
 * question mark, exclamation mark or line break.
 *
 * Findings are written `file:line:column: error: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout and
 * the exit status is 1 when there is a finding.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { fold, kaliharaNotes, lineCol, readNotes, report, runCli } from "./kalihara-notes.mjs";

/** The command-line usage. */
export const USAGE = [
    "Usage: node utils/kalihara-contradictions.mjs [--help] [DIRECTORY]",
    "",
    "  DIRECTORY  the directory holding assets/content; defaults to the current directory",
    "  --help     print this text",
    "",
    "Exit status: 1 when a note contradicts Kalihara's settled facts; 0 otherwise.",
].join("\n");

/** The claims, their scope and the fact each contradicts. `source` is a regular expression over folded text. */
export const PATTERNS = [
    {
        name: "distance",
        source: "(?:one|a) (?:hundred leagues|thousand miles) (?:west|east|from|off|out|across|beyond)",
        scope: "kalihara",
        fact: "the island lies 450 to 700 miles from the mainland, about a week's sail with luck",
    },
    {
        name: "crossing",
        source: "three (?:to|or) four weeks(?:'s?)? (?:downwind|sail|sailing|out|outbound|across)",
        scope: "kalihara",
        fact: "the outbound crossing is about a week with luck",
    },
    {
        name: "westernmost",
        source: "(?:the world's westernmost|westernmost (?:land|island|country|realm|shore|coast|place) (?:of|in|on) (?:the )?(?:known )?(?:world|thalorna|map))",
        scope: "kalihara",
        fact: "Kì'ìch'chik lies farther west; Kalihara is not the westernmost land",
    },
    {
        name: "south",
        source: "south of the known world",
        scope: "kalihara",
        fact: "Kalihara lies west, not south",
    },
    {
        name: "islands",
        source: "kaliharan islands",
        scope: "global",
        fact: "Kalihara is one island",
    },
    {
        name: "climate",
        source: "tropical-and-temperate",
        scope: "kalihara",
        fact: "Kalihara is tropical",
    },
    {
        name: "itharan",
        source: "itharan",
        scope: "global",
        fact: "the people are Kaliharan and the precursors Ithári",
    },
    {
        name: "confederation",
        source: "kalihara confederation",
        scope: "global",
        fact: "the polity is Kalihara",
    },
    {
        name: "scripts",
        source: "five different writing systems",
        scope: "kalihara",
        fact: "Kalihara has one script, Luaithári",
    },
    {
        name: "church",
        source: "(?:institutional church|thari[-' ]?vaan church|church of thari[-' ]?vaan)",
        scope: "kalihara",
        fact: "Thári'vaan has no church",
    },
    {
        name: "arsenal",
        source: "(?:the|an?|its|island's|kalihara's) arsenal(?! of)",
        scope: "kalihara",
        fact: "an island that never made war keeps no arsenal",
    },
    {
        name: "conquest",
        source: "(?:(?:kalihara|the kaliharans?|the island)(?: [a-z']+){0,3} (?:waged|fought|launched|mounted|began|led) (?:a |an |its |their )?(?:war|wars|campaign|campaigns) of conquest|(?:kalihara's|kaliharan) (?:war|wars|campaign|campaigns) of conquest)",
        scope: "kalihara",
        fact: "Kalihara never fought a war of conquest",
    },
];

/** A pattern as a regular expression over folded text, on word boundaries. */
const regexFor = (source) => new RegExp(`(?<![a-z0-9])${source}(?![a-z0-9])`, "g");

/** A word that negates the claim after it in the same clause. */
const NEGATION =
    /(?<![a-z0-9])(?:never|no|not|without|nor|neither|none|cannot|[a-z]+n't)(?![a-z0-9])/;

/** The characters that end a clause. */
const CLAUSE_END = /[.;:,?!\n]/;

/**
 * A word that opens a new assertion inside a clause, ending the reach of a negator before it.
 * The conjunctions "or" and "nor" continue a negation over further objects of the same verb, so
 * they are absent; "and" ends the reach because it joins a new verb or subject.
 */
const CONTRAST =
    /(?<![a-z0-9])(?:but|yet|however|although|while|whereas|and|though|except)(?![a-z0-9])/;

/**
 * Whether the nearest negator before the end of a match governs the match: it stands in the
 * same clause, and no contrast word or "and" lies between it and the start of the match.
 *
 * @param {string} folded The folded text.
 * @param {number} index The start of the match.
 * @param {number} end The end of the match.
 * @returns {boolean} True when the match is negated.
 */
export function isNegated(folded, index, end) {
    let start = index;
    while (start > 0 && !CLAUSE_END.test(folded[start - 1])) start--;
    const span = folded.slice(start, end);
    const negators = [...span.matchAll(new RegExp(NEGATION.source, "g"))];
    if (!negators.length) return false;
    const last = negators[negators.length - 1];
    const between = span.slice(last.index + last[0].length, Math.max(index - start, 0));
    return !CONTRAST.test(between);
}

/** Folds a text one character to one character, so offsets in the folded text are offsets in the original. */
function foldKeep(text) {
    let out = "";
    for (const ch of text) {
        const f = fold(ch);
        out += f.length === ch.length ? f : (f[0] ?? ch).padEnd(ch.length, " ").slice(0, ch.length);
    }
    return out;
}

/**
 * Checks the notes of a content root.
 *
 * @param {{root?: string}} [options] The directory holding `assets/content`.
 * @returns {{findings: Array<{file: string, line: number, column: number, message: string}>, summary: string[]}}
 */
export function check({ root = "." } = {}) {
    const notes = readNotes(root);
    const onIsland = kaliharaNotes(notes);
    const findings = [];
    const counts = new Map(PATTERNS.map((p) => [p.name, 0]));
    for (const note of notes) {
        const patterns = PATTERNS.filter((p) => p.scope === "global" || onIsland.has(note));
        if (!patterns.length) continue;
        const folded = foldKeep(note.text);
        for (const p of patterns) {
            for (const m of folded.matchAll(regexFor(p.source))) {
                if (p.scope === "kalihara" && isNegated(folded, m.index, m.index + m[0].length))
                    continue;
                const { line, column } = lineCol(note.text, m.index);
                counts.set(p.name, counts.get(p.name) + 1);
                findings.push({
                    file: note.abs,
                    line,
                    column,
                    message: `"${note.text.slice(m.index, m.index + m[0].length)}" contradicts Kalihara: ${p.fact}`,
                });
            }
        }
    }
    const summary = PATTERNS.map((p) => `  ${String(counts.get(p.name)).padStart(3)}  ${p.name}`);
    return {
        findings,
        summary: [`kalihara-contradictions: ${notes.length} notes read`, ...summary],
    };
}

/** Runs the guard over a content tree and prints what it finds. */
export function main(root = ".") {
    const { findings, summary } = check({ root });
    return report("kalihara-contradictions", findings, summary);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = runCli(process.argv.slice(2), USAGE, main);
}
