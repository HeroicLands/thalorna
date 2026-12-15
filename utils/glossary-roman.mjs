/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The common-word guard (`npm run lint:glossary-roman`).
 *
 * A culture's common words, its glossary entries marked `common: true`, are set
 * in roman wherever they appear. The guard collects every such entry from the
 * notes' `data.glossary` and reports each such word, or an inflection of it,
 * that an italic span of a note's prose consists of: the word with `s`, `es`,
 * `'s`, or `ies` for a final `y`, and the word's own plural with `'s` (its
 * dictionary word's `plural`, else its language's `data.grammar.plural` rule).
 * A span is read as it renders: a link or a `[…]{…}` span shows its label. Only
 * a span that shows exactly one common word, beside at most punctuation, is a
 * finding. A span with other words is a phrase, a title or a foreign-language
 * quotation, and italics are right for it. A span that cites a word as a word
 * is not a finding either; it is recognised by its form, never by a list of
 * words: a morpheme written with a hyphen at its edge (`-blet`, `thurs-`), or a
 * span that follows one of these phrases: `the word`, `the words`, `the term`,
 * `the terms`, `the name`, `the names`, `the ending`, `the endings`, `the
 * suffix`, `the prefix`, `the stem`, `the root`, `the form`, `the forms`, `the
 * particle`, `the morpheme`, `as in`, `such as`, `for example` and `e.g.`.
 * The phrases are an accepted tradeoff: they also let a plain use through
 * ("Lords such as _jarls_ rule."), because the guard reads the words before a
 * span and not their sense. Verse (`.verse` divs and inline `[…]{.verse}`
 * quotations), the titles of works (`[…]{.name data-type="lore/literature"}`),
 * notes of `subType: literature`, code and frontmatter are not read. The
 * entries and the notes to read come from the content index; the italic spans
 * are the only thing read from a note's source.
 *
 * Findings are written `file:line:column: warning: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout. A
 * finding is written with warning severity and the exit status is 0 while any
 * remain; the `--strict` flag makes a finding exit 1, and CI runs the guard with
 * it. A missing or unreadable index is an error and exits 1.
 *
 *     npm run build:deps && npm run build:content-index
 *     node utils/glossary-roman.mjs [root] [--index <metadata.jsonl>] [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    glossaries,
    guardConfig,
    parseArgs,
    proseLines,
    readIndex,
    sourceOf,
} from "./glossary-index.mjs";

/** An italic span: `_x_` or `*x*`, never the bold `**x**` or a word-internal mark. */
const ITALIC = /(?<![\w*_\\])([*_])(?![\s*_])([^*_\n]+?)(?<![\s\\])\1(?![\w*_])/gu;

/** A word as a reader sees it: letters and digits, joined by apostrophes or hyphens. */
const WORD = /[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu;

/**
 * The words before an italic span that mark it as a word cited as a word: the
 * text before the span ends with one of these, then at most a colon, comma,
 * bracket or quotation mark.
 */
const CITING =
    /\b(?:the\s+(?:word|words|term|terms|name|names|ending|endings|suffix|prefix|stem|root|form|forms|particle|morpheme)|as\s+in|such\s+as|for\s+example|e\.g\.)[\s:,(“"']*$/iu;

/** Lowercase NFC, the key every form and every candidate is compared under. */
const key = (text) => text.normalize("NFC").toLowerCase().replace(/\s+/g, " ");

/**
 * The text an italic span shows a reader: a wikilink's label (else its
 * address), a `[…](…)` link's text and a `[…]{…}` span's label, with the title
 * of a work (`data-type="lore/literature"`) shown as nothing.
 *
 * @param {string} span The Markdown between the italic marks.
 * @returns {string}
 */
export function visibleText(span) {
    return span
        .replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_m, target, label) => label ?? target)
        .replace(/\[([^\]]*)\]\{([^}]*)\}/g, (_m, label, attrs) =>
            /data-type="lore\/literature"/.test(attrs) ? "" : label,
        )
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
}

/**
 * The forms a word is written in: itself and its regular inflections.
 *
 * @param {string} word
 * @returns {string[]} Lowercase forms.
 */
export function forms(word) {
    const w = key(word);
    const set = new Set([w, `${w}s`, `${w}es`, `${w}'s`, `${w}’s`]);
    if (/[^aeiou]y$/.test(w)) set.add(`${w.slice(0, -1)}ies`);
    return [...set];
}

/**
 * The common words of every glossary, as a map from each written form to the
 * entry's name.
 *
 * @param {Array<Record<string, any>>} records Content index records.
 * @returns {Map<string, string>}
 */
export function commonForms(records) {
    const map = new Map();
    for (const { entries } of glossaries(records)) {
        for (const entry of entries) {
            if (!entry.common) continue;
            const written = [
                ...forms(entry.name),
                ...entry.plurals.flatMap((plural) => {
                    const p = key(plural);
                    return [p, `${p}'s`, `${p}’s`];
                }),
            ];
            for (const form of written) if (!map.has(form)) map.set(form, entry.name);
        }
    }
    return map;
}

/** The most words in any form of a {@link commonForms} map. */
const longestForms = new WeakMap();

/**
 * The common words a piece of text shows, each as whole words: the longest
 * form that starts at a word wins, and the words of a form are separated only
 * by whitespace.
 *
 * @param {string} text Reader-visible text.
 * @param {Map<string, string>} common From {@link commonForms}.
 * @returns {Array<{word: string, entry: string}>}
 */
export function termsIn(text, common) {
    let longest = longestForms.get(common);
    if (longest === undefined) {
        longest = 1;
        for (const form of common.keys()) longest = Math.max(longest, form.split(" ").length);
        longestForms.set(common, longest);
    }
    const words = [...text.matchAll(WORD)];
    const found = [];
    for (let i = 0; i < words.length;) {
        let matched = 0;
        for (let n = Math.min(longest, words.length - i); n >= 1 && !matched; n--) {
            const first = words[i];
            const last = words[i + n - 1];
            const run = text.slice(first.index, last.index + last[0].length);
            const gaps = words.slice(i + 1, i + n).every((w, j) => {
                const prev = words[i + j];
                return /^\s+$/.test(text.slice(prev.index + prev[0].length, w.index));
            });
            const entry = gaps && common.get(key(run));
            if (entry) {
                found.push({ word: run.replace(/\s+/g, " "), entry });
                matched = n;
            }
        }
        i += matched || 1;
    }
    return found;
}

/**
 * Whether an italic span cites a word as a word: a morpheme written with a
 * hyphen at either edge, or a span that follows a phrase naming a word.
 *
 * @param {string} shown The span as a reader sees it.
 * @param {string} before The line's text before the span.
 * @returns {boolean}
 */
export function isCited(shown, before) {
    return /^\s*-|-\s*$/.test(shown.replace(/[\s.,;:!?)"”’']+$/u, "")) || CITING.test(before);
}

/**
 * Italic uses of the common words in one note's text: each span that shows
 * exactly one common word and is not a cited word.
 *
 * @param {string} raw The note's text.
 * @param {Map<string, string>} common From {@link commonForms}.
 * @returns {Array<{line: number, column: number, word: string, entry: string}>}
 */
export function italicUses(raw, common) {
    const found = [];
    for (const { line, text } of proseLines(raw, { skipVerse: true })) {
        for (const m of text.matchAll(ITALIC)) {
            const shown = visibleText(m[2]);
            const terms = termsIn(shown, common);
            if (terms.length !== 1) continue;
            const { word, entry } = terms[0];
            if ((shown.match(WORD) ?? []).length !== word.split(" ").length) continue;
            if (isCited(shown, text.slice(0, m.index))) continue;
            found.push({ line, column: m.index + 1, word, entry });
        }
    }
    return found;
}

/**
 * Checks every note of a content index.
 *
 * @param {object} options
 * @param {string} [options.root] The directory holding `assets/content`.
 * @param {Array<Record<string, any>>} options.records From {@link readIndex}.
 * @returns {{findings: Array<{file: string, line: number, column: number, severity: "warning", message: string}>, checked: number, common: number}}
 */
export function check({ root = ".", records }) {
    const common = commonForms(records);
    const findings = [];
    let checked = 0;
    for (const record of records) {
        if (record.subType === "literature") continue;
        checked++;
        const file = sourceOf(record);
        const raw = fs.readFileSync(path.join(root, file), "utf8");
        for (const use of italicUses(raw, common)) {
            findings.push({
                file,
                line: use.line,
                column: use.column,
                severity: "warning",
                message: `"${use.word}" is a common word of a glossary (${use.entry}) and is set in roman, not italics`,
            });
        }
    }
    return { findings, checked, common: new Set(common.values()).size };
}

/** Runs the guard over a content index and prints what it finds. */
export function main(args) {
    let options;
    let records;
    try {
        options = parseArgs(args);
        records = readIndex(options.index, guardConfig(options.root).contentPackage);
    } catch (error) {
        console.error(`glossary-roman: ${error.message}`);
        return 1;
    }
    const { root, strict } = options;
    const result = check({ root, records });
    for (const f of result.findings) {
        const shown = path.relative(process.cwd(), path.resolve(root, f.file));
        console.error(`${shown}:${f.line}:${f.column}: ${f.severity}: ${f.message}`);
    }
    console.log(
        `glossary-roman: ${result.checked} notes checked against ${result.common} common words, ${result.findings.length} findings`,
    );
    return strict && result.findings.length ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = main(process.argv.slice(2));
}
