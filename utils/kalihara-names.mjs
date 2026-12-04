/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The Kalihara name guard (`npm run lint:kalihara-names`).
 *
 * Every Kalihari name a Kalihara note declares resolves to the Kalihari
 * language note (`skill-kalihrlng`). The names checked are read from
 * frontmatter only:
 *
 * - each entry of `name.kali` of a note the frontmatter places on Kalihara;
 * - the `name.full` of each Kalihara being, whose name is a Kalihari given
 *   name and lineage.
 *
 * The language note supplies what a name resolves to: the names of
 * `data.register` whose `tongue` is `kalihari`, the `data.names.given` lists
 * (one list, or a list per gender) and every other list of `data.names`
 * (`lineage`), and the stems and words of `data.words`. A name resolves when,
 * with marks and case folded, it is
 *
 * - one of those names, or
 * - two names separated by a space, each of which resolves as one of those
 *   names, or
 * - parts joined by hyphens, each of which is a stem or word of `data.words`
 *   (a leading or trailing hyphen on the form is ignored) or one of those
 *   names.
 *
 * Findings are written `file:line:column: error: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout and
 * the exit status is 1 when there is a finding.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { fold, kaliharaNotes, readNotes, report, runCli } from "./kalihara-notes.mjs";

/** The command-line usage. */
export const USAGE = [
    "Usage: node utils/kalihara-names.mjs [--help] [DIRECTORY]",
    "",
    "  DIRECTORY  the directory holding assets/content; defaults to the current directory",
    "  --help     print this text",
    "",
    "Exit status: 1 when a Kalihari name in a Kalihara note does not resolve to the Kalihari language note; 0 otherwise.",
].join("\n");

/** The language note whose lists Kalihari names resolve to. */
export const LANGUAGE = "skill-kalihrlng";

/** A name for comparison: folded, whitespace collapsed. */
const key = (s) => fold(s).replace(/\s+/g, " ").trim();

/** The strings of a list, or of a map of lists. */
function strings(value) {
    if (Array.isArray(value)) return value.flatMap(strings);
    if (value && typeof value === "object") return Object.values(value).flatMap(strings);
    return typeof value === "string" ? [value] : [];
}

/**
 * The names and word forms a language note declares.
 *
 * @param {object} fm The language note's frontmatter.
 * @returns {{names: Set<string>, forms: Set<string>}}
 */
export function languageLists(fm) {
    const d = fm?.data && typeof fm.data === "object" ? fm.data : {};
    const names = new Set();
    for (const r of Array.isArray(d.register) ? d.register : []) {
        if (r?.tongue === "kalihari" && typeof r.name === "string") names.add(key(r.name));
    }
    for (const [list, value] of Object.entries(d.names ?? {})) {
        if (list !== "pattern") for (const n of strings(value)) names.add(key(n));
    }
    const forms = new Set();
    for (const w of Array.isArray(d.words) ? d.words : []) {
        if (typeof w?.form === "string") forms.add(key(w.form).replace(/^-+|-+$/g, ""));
    }
    return { names, forms };
}

/**
 * Whether a name resolves to the language note's lists.
 *
 * @param {string} name
 * @param {{names: Set<string>, forms: Set<string>}} lists
 * @returns {boolean}
 */
export function resolves(name, lists) {
    const k = key(name);
    if (lists.names.has(k)) return true;
    const words = k.split(" ");
    if (words.length > 1) return words.every((w) => lists.names.has(w));
    const parts = k.split("-");
    return parts.length > 1 && parts.every((p) => p && (lists.forms.has(p) || lists.names.has(p)));
}

/** The line and column of the first line of a note's text that carries `needle`. */
function locate(text, needle) {
    const lines = text.split("\n");
    for (let i = 1; i < lines.length; i++) {
        const at = lines[i].indexOf(needle);
        if (at >= 0) return { line: i + 1, column: at + 1 };
    }
    return {};
}

/**
 * Checks the notes of a content root.
 *
 * @param {{root?: string}} [options] The directory holding `assets/content`.
 * @returns {{findings: Array<{file: string, line?: number, column?: number, message: string}>, summary: string[]}}
 */
export function check({ root = "." } = {}) {
    const notes = readNotes(root);
    const language = notes.find((n) => n.address === LANGUAGE);
    if (!language) {
        return {
            findings: [
                {
                    file: path.join(root, "assets/content"),
                    message: `no note has the address ${LANGUAGE}`,
                },
            ],
            summary: [],
        };
    }
    const lists = languageLists(language.fm);
    const findings = [];
    let checked = 0;
    for (const note of kaliharaNotes(notes)) {
        const name = note.fm.name;
        if (!name || typeof name !== "object") continue;
        const subjects = [];
        if (Array.isArray(name.kali))
            for (const n of name.kali) if (typeof n === "string") subjects.push(["name.kali", n]);
        if (note.fm.type === "being" && typeof name.full === "string")
            subjects.push(["name.full", name.full]);
        for (const [field, value] of subjects) {
            checked++;
            if (resolves(value, lists)) continue;
            findings.push({
                file: note.abs,
                ...locate(note.text, value),
                message: `"${value}" in ${field} is in no list of ${LANGUAGE}: it is not a register name, a given name or lineage, or built of the language's stems`,
            });
        }
    }
    return {
        findings,
        summary: [
            `kalihara-names: ${checked} names read against ${lists.names.size} listed names and ${lists.forms.size} word forms`,
        ],
    };
}

/** Runs the guard over a content tree and prints what it finds. */
export function main(root = ".") {
    const { findings, summary } = check({ root });
    return report("kalihara-names", findings, summary);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = runCli(process.argv.slice(2), USAGE, main);
}
