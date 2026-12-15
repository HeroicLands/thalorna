/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The explained-word guard (`npm run lint:glossary-explained`).
 *
 * Every word of a culture's own tongue that a note uses has an entry in the
 * glossary of a culture that speaks the tongue, and every glossary entry
 * explains its word. A language note's native words are the `data.register`
 * names whose `tongue` is a tag the note owns, so a name rendered into English
 * (`tongue: translation`) is not one. A culture speaks a language when its
 * `data.lang` maps to the language note in the `languages` map of
 * `package-build.config.yaml`. A language that no culture speaks has no
 * glossary to hold its words and is not read.
 *
 * Two rules report:
 *
 * 1. **`unexplained-word`** — a native word used in a note's prose with no
 *    entry of that name (compared without case) in the glossary of any culture
 *    of its language. A word a culture of its language declares in its
 *    `data.english` table (demonym, adjective, plural or land) is an English
 *    word, not one of the tongue, and needs no entry. One finding per word, on
 *    its first use in note order.
 * 2. **`empty-explanation`** — a glossary entry that explains nothing: it has
 *    no `definition` text, and the term a reader sees under its name carries
 *    no sense of a dictionary word (its language's own or inherited through
 *    `data.family`), rank or office.
 *
 * An entry with no `definition` of its own that shows such a sense explains
 * its word.
 *
 * The register, the glossaries, the culture-to-language map and the notes to
 * search come from the content index; a note's source (outside frontmatter and
 * code) is read only to find where a word is used and to locate an entry.
 * Language notes are not searched, since they list their words.
 *
 * Findings are written `file:line:column: warning: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout. A
 * finding is written with warning severity and the exit status is 0 while any
 * remain; the `--strict` flag makes a finding exit 1, and CI runs the guard with
 * it. A missing or unreadable index is an error and exits 1.
 *
 *     npm run build:deps && npm run build:content-index
 *     node utils/glossary-explained.mjs [root] [--index <metadata.jsonl>] [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    culturesByLanguage,
    englishWords,
    glossaries,
    guardConfig,
    nativeWords,
    parseArgs,
    proseLines,
    readIndex,
    sourceOf,
} from "./glossary-index.mjs";

/** A word of prose: letters with inner apostrophes and hyphens. */
const TOKEN = /[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu;

/** The shortest word the guard looks for. */
const MIN_LENGTH = 3;

const words = (text) => [...text.toLowerCase().matchAll(TOKEN)].map((m) => m[0]);

/**
 * The words of a note's prose, with where each first occurs.
 *
 * @param {string} raw
 * @returns {{tokens: Map<string, {line: number, column: number}>, lines: Array<{line: number, text: string}>}}
 */
function readProse(raw) {
    const lines = proseLines(raw);
    const tokens = new Map();
    for (const { line, text } of lines) {
        for (const m of text.toLowerCase().matchAll(TOKEN)) {
            if (!tokens.has(m[0])) tokens.set(m[0], { line, column: m.index + 1 });
        }
    }
    return { tokens, lines };
}

/**
 * Where a word first occurs in a note's prose, or undefined.
 *
 * @param {ReturnType<typeof readProse>} prose
 * @param {string} word The word or phrase.
 */
function firstUse(prose, word) {
    const parts = words(word);
    if (!parts.length) return undefined;
    const at = prose.tokens.get(parts[0]);
    if (!at || parts.length === 1) return at;
    const phrase = new RegExp(
        `(?<![\\p{L}\\p{M}\\p{N}])${parts
            .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
            .join("[^\\p{L}\\p{M}\\p{N}]+")}(?![\\p{L}\\p{M}\\p{N}])`,
        "iu",
    );
    for (const { line, text } of prose.lines) {
        const m = phrase.exec(text);
        if (m) return { line, column: m.index + 1 };
    }
    return undefined;
}

/** The line and column of a glossary entry's name in its note, for a locator. */
function entryLocator(raw, name) {
    const lines = raw.split("\n");
    const start = lines.findIndex((l) => /^\s{2}glossary:/.test(l));
    for (let i = Math.max(start, 0); i < lines.length; i++) {
        const column = lines[i].indexOf(name);
        if (/name:/.test(lines[i]) && column >= 0) return { line: i + 1, column: column + 1 };
    }
    return { line: Math.max(start, 0) + 1, column: 1 };
}

/**
 * Checks every note of a content index.
 *
 * @param {object} options
 * @param {string} [options.root] The directory holding `assets/content` and `package-build.config.yaml`.
 * @param {Array<Record<string, any>>} options.records From {@link readIndex}.
 * @returns {{findings: Array<{file: string, line: number, column: number, severity: "warning", rule: string, message: string}>, checked: number, words: number}}
 */
export function check({ root = ".", records }) {
    const config = guardConfig(root);
    const findings = [];

    const glossaryOf = new Map();
    for (const g of glossaries(records)) glossaryOf.set(g.address, g);
    for (const g of glossaryOf.values()) {
        const raw = fs.readFileSync(path.join(root, g.file), "utf8");
        for (const entry of g.entries) {
            if (entry.explained) continue;
            findings.push({
                file: g.file,
                ...entryLocator(raw, entry.name),
                severity: "warning",
                rule: "empty-explanation",
                message: `the glossary entry "${entry.name}" has no definition and names no word, rank or office with a sense`,
            });
        }
    }

    const english = englishWords(records);
    const wanted = [];
    const natives = nativeWords(records, config.contentPackage);
    for (const [language, cultures] of culturesByLanguage(records, config)) {
        const native = natives.get(language);
        if (!native) continue;
        const explained = new Set(
            cultures.flatMap((c) => [
                ...(glossaryOf.get(c)?.entries ?? [])
                    .filter((e) => e.explained)
                    .map((e) => e.name.normalize("NFC").toLowerCase()),
                ...(english.get(c) ?? []),
            ]),
        );
        const seen = new Set();
        for (const word of native.words) {
            const key = word.normalize("NFC").toLowerCase();
            if (seen.has(key) || explained.has(key) || [...key].length < MIN_LENGTH) continue;
            seen.add(key);
            wanted.push({ word, language, cultures });
        }
    }

    const found = new Map();
    let checked = 0;
    for (const record of records) {
        if (record.type === "skill" && record.subType === "language") continue;
        checked++;
        const file = sourceOf(record);
        const prose = readProse(fs.readFileSync(path.join(root, file), "utf8"));
        for (const item of wanted) {
            if (found.has(item)) continue;
            const at = firstUse(prose, item.word);
            if (at) found.set(item, { file, ...at });
        }
    }
    for (const [item, at] of found) {
        findings.push({
            ...at,
            severity: "warning",
            rule: "unexplained-word",
            message: `"${item.word}" is a word of ${item.language} with no explaining entry in the glossary of ${item.cultures.join(" or ")}`,
        });
    }
    findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.column - b.column);
    return { findings, checked, words: wanted.length };
}

/** Runs the guard over a content index and prints what it finds. */
export function main(args) {
    let options;
    let records;
    try {
        options = parseArgs(args);
        records = readIndex(options.index, guardConfig(options.root).contentPackage);
    } catch (error) {
        console.error(`glossary-explained: ${error.message}`);
        return 1;
    }
    const { root, strict } = options;
    const result = check({ root, records });
    for (const f of result.findings) {
        const shown = path.relative(process.cwd(), path.resolve(root, f.file));
        console.error(`${shown}:${f.line}:${f.column}: ${f.severity}: ${f.message} [${f.rule}]`);
    }
    console.log(
        `glossary-explained: ${result.checked} notes checked against ${result.words} unexplained-candidate words, ${result.findings.length} findings`,
    );
    return strict && result.findings.length ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = main(process.argv.slice(2));
}
