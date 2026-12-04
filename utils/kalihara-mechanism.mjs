/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The Kalihara mechanism-vocabulary guard (`npm run lint:kalihara-mechanism`).
 *
 * Kalihara's inherited works are described by what is observed, never by how
 * they work. The guard fails every use of the mechanism vocabulary (energy,
 * field, power source, machine, engine, resonance, frequency, circuit,
 * technology, device, with their plurals and the forms built on them) in:
 *
 * - every Kalihara place;
 * - every note tagged `ithari-work` or `kaan-sul`;
 * - every Kalihara item;
 * - the Kalihara scenario.
 *
 * "Kalihara" here is what the frontmatter declares (see `kalihara-notes.mjs`).
 * The whole note is read, frontmatter included, since a description is prose.
 *
 * Findings are written `file:line:column: error: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout and
 * the exit status is 1 when there is a finding.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    ITEM_TYPES,
    SCENARIO,
    WORK_TAGS,
    kaliharaNotes,
    lineCol,
    readNotes,
    report,
    runCli,
} from "./kalihara-notes.mjs";

/** The command-line usage. */
export const USAGE = [
    "Usage: node utils/kalihara-mechanism.mjs [--help] [DIRECTORY]",
    "",
    "  DIRECTORY  the directory holding assets/content; defaults to the current directory",
    "  --help     print this text",
    "",
    "Exit status: 1 when an inherited work is described by mechanism vocabulary; 0 otherwise.",
].join("\n");

/** Each word of the vocabulary with the pattern that finds it and the forms built on it. */
export const VOCABULARY = [
    ["energy", /\benerg(?:y|ies|etic|etically)\b/gi],
    ["field", /\bfields?\b/gi],
    ["power source", /\bpower[\s-]+sources?\b/gi],
    ["machine", /\bmachine(?:s|ry|ries)?\b/gi],
    ["engine", /\bengine(?:s|ry|ered|ering)?\b/gi],
    ["resonance", /\bresonan(?:ce|ces|t|tly)\b/gi],
    ["frequency", /\bfrequenc(?:y|ies)\b/gi],
    ["circuit", /\bcircuit(?:s|ry)?\b/gi],
    ["technology", /\btechnolog(?:y|ies|ical|ically)\b/gi],
    ["device", /\bdevices?\b/gi],
];

/**
 * Whether the guard reads a note.
 *
 * @param {{fm: object, address: string|null}} note
 * @param {Set<object>} onIsland The notes the frontmatter places on Kalihara.
 * @returns {boolean}
 */
export function inScope(note, onIsland) {
    if (note.address === SCENARIO) return true;
    const tags = Array.isArray(note.fm.tags) ? note.fm.tags.map(String) : [];
    if (tags.some((t) => WORK_TAGS.has(t))) return true;
    if (!onIsland.has(note)) return false;
    return note.fm.type === "place" || ITEM_TYPES.has(note.fm.type);
}

/**
 * Checks the notes of a content root.
 *
 * @param {{root?: string}} [options] The directory holding `assets/content`.
 * @returns {{findings: Array<{file: string, line: number, column: number, message: string}>, summary: string[]}}
 */
export function check({ root = "." } = {}) {
    const all = readNotes(root);
    const onIsland = kaliharaNotes(all);
    const notes = all.filter((n) => inScope(n, onIsland));
    const findings = [];
    for (const note of notes) {
        for (const [word, re] of VOCABULARY) {
            for (const m of note.text.matchAll(re)) {
                const { line, column } = lineCol(note.text, m.index);
                findings.push({
                    file: note.abs,
                    line,
                    column,
                    message: `"${m[0]}" is mechanism vocabulary (${word}); state what is observed, never how a work does it`,
                });
            }
        }
    }
    findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.column - b.column);
    return { findings, summary: [`kalihara-mechanism: ${notes.length} notes in scope`] };
}

/** Runs the guard over a content tree and prints what it finds. */
export function main(root = ".") {
    const { findings, summary } = check({ root });
    return report("kalihara-mechanism", findings, summary);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = runCli(process.argv.slice(2), USAGE, main);
}
