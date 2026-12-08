/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * What the glossary guards read from the content index.
 *
 * Every fact comes from the package's JSONL content index
 * (`build/content-index/thalorna-metadata.jsonl`, written by
 * `npm run build:content-index`) and from `package-build.config.yaml`; no
 * note's frontmatter is parsed here. A glossary is a record's `data.glossary`:
 * a list of entries with a `name`, a `definition` and an optional `common`
 * flag. A culture reaches its language through `data.lang`, a key of the
 * `languages` map in the configuration, whose `note` is the language note's
 * address. A language note lists the words it registers in `data.register`,
 * each with a `tongue`, and the `tag`s of `data.tongues` it owns carry its own
 * address as `language`. The notes' prose, which the index does not carry, is
 * read from source only by the guards that look for a word's use.
 *
 * What a glossary entry shows a reader, and the plural of a word, come from
 * package-build's `dictionary` and `terms` relations derived from the same
 * records: an entry with no `definition` of its own shows the senses of the
 * dictionary word, inherited word, rank or office it names, and a noun's
 * plural is its dictionary word's `plural`, else its language's
 * `data.grammar.plural` rule.
 */

import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { canonicalKey, readCanonicalKey } from "@heroiclands/package-build/engine/address";
import { flattenPublishedAddresses } from "@heroiclands/package-build/engine/address-values";
import {
    dictionaryAndTermRows,
    pluralByRule,
} from "@heroiclands/package-build/engine/dictionary-rows";
import { isNoteRecord } from "@heroiclands/package-build/engine/index-records";
import { CONTENT_DIR } from "./note-index.mjs";

/** The content index the guards read, relative to the root. */
export const INDEX_FILE = "build/content-index/thalorna-metadata.jsonl";

/** The remedy a guard prints when the index is missing or unreadable. */
const REBUILD = "run `npm run build:deps && npm run build:content-index` first";

/**
 * The configuration the guards need: the content package and the note each
 * `languages` key names.
 *
 * @param {string} [root] The directory holding `package-build.config.yaml`.
 * @returns {{contentPackage: string | undefined, languages: Map<string, string>}}
 */
export function guardConfig(root = ".") {
    const languages = new Map();
    let config;
    try {
        config = YAML.parse(fs.readFileSync(path.join(root, "package-build.config.yaml"), "utf8"));
    } catch {
        // A tree without a configuration maps no language.
    }
    for (const [key, value] of Object.entries(config?.languages ?? {})) {
        if (typeof value?.note === "string") languages.set(key, value.note);
    }
    const pkg = config?.contentPackage;
    return { contentPackage: typeof pkg === "string" ? pkg : undefined, languages };
}

/**
 * The package's note records from a content index, with every published
 * Address written as its canonical string.
 *
 * @param {string} file The JSONL index.
 * @param {string} [contentPackage] Only this package's records are kept.
 * @returns {Array<Record<string, any>>}
 * @throws {Error} A located diagnostic when the index is missing, malformed or empty.
 */
export function readIndex(file, contentPackage) {
    let text;
    try {
        text = fs.readFileSync(file, "utf8");
    } catch (error) {
        throw new Error(
            `${file}: error: cannot read the content index (${error.code ?? error.message}); ${REBUILD}`,
        );
    }
    const records = [];
    for (const [at, line] of text.split("\n").entries()) {
        if (!line.trim()) continue;
        let record;
        try {
            record = JSON.parse(line);
        } catch (error) {
            throw new Error(`${file}:${at + 1}: error: malformed content index: ${error.message}`);
        }
        if (!record || typeof record !== "object" || Array.isArray(record)) continue;
        if (!isNoteRecord(record) || typeof record.file?.path !== "string") continue;
        if (contentPackage && record.package !== contentPackage) continue;
        if (typeof record.type !== "string" || record.shortcode == null) continue;
        records.push(flattenPublishedAddresses(record));
    }
    if (!records.length)
        throw new Error(`${file}: error: the content index holds no notes; ${REBUILD}`);
    return records;
}

/**
 * A note's address as `<type>-<shortcode>`.
 *
 * @param {Record<string, any>} record
 * @returns {string}
 */
export const addressOf = (record) => `${record.type}-${record.shortcode}`;

/**
 * An address value as `<type>-<shortcode>`, whether written that way or as a
 * canonical `<package>-<system>-<type>-<shortcode>` of the content package.
 *
 * @param {unknown} value
 * @param {string} [contentPackage]
 * @returns {string | undefined}
 */
export function localAddress(value, contentPackage) {
    if (typeof value !== "string" || !value) return undefined;
    const tuple = readCanonicalKey(value);
    if (tuple?.type && tuple.shortcode != null) {
        if (contentPackage && tuple.package !== contentPackage) return value;
        return `${tuple.type}-${tuple.shortcode}`;
    }
    return value;
}

/**
 * The file of a record, relative to the root.
 *
 * @param {Record<string, any>} record
 * @returns {string}
 */
export const sourceOf = (record) => `${CONTENT_DIR}/${record.file.path}`;

/** A term's name for comparison: NFC, without case. */
const nameKey = (name) => String(name).normalize("NFC").toLowerCase();

/** The derived relations of each record set, computed once. */
const RELATIONS = new WeakMap();

/**
 * The `dictionary` and `terms` rows of a record set, for every audience.
 *
 * @param {Array<Record<string, any>>} records From {@link readIndex}.
 * @returns {{dictionary: Array<Record<string, any>>, terms: Array<Record<string, any>>}}
 */
export function relations(records) {
    let rows = RELATIONS.get(records);
    if (!rows) {
        rows = dictionaryAndTermRows(records, records, { audience: "all" });
        RELATIONS.set(records, rows);
    }
    return rows;
}

/**
 * The glossary entries of every note that declares a glossary. An entry is
 * `explained` when it states a `definition` or the term a reader sees under
 * its name carries a sense. Its `plurals` are the declared plurals of the
 * word in each language its term resolves to.
 *
 * @param {Array<Record<string, any>>} records From {@link readIndex}.
 * @returns {Array<{file: string, address: string, entries: Array<{name: string, definition?: string, common: boolean, explained: boolean, plurals: string[]}>}>}
 */
export function glossaries(records) {
    const { dictionary, terms } = relations(records);
    const termsOf = new Map();
    for (const row of terms) {
        if (typeof row.owner !== "string" || typeof row.name !== "string") continue;
        const key = `${row.owner}\n${nameKey(row.name)}`;
        if (!termsOf.has(key)) termsOf.set(key, []);
        termsOf.get(key).push(row);
    }
    const pluralsOf = new Map();
    for (const row of dictionary) {
        if (typeof row.plural !== "string" || !row.plural || typeof row.name !== "string") continue;
        const key = `${row.language}\n${nameKey(row.name)}`;
        if (!pluralsOf.has(key)) pluralsOf.set(key, new Set());
        pluralsOf.get(key).add(row.plural);
    }
    const grammarOf = new Map();
    for (const record of records) {
        if (record.type === "skill" && record.subType === "language")
            grammarOf.set(ownerOf(record), record.data?.grammar);
    }

    const found = [];
    for (const record of records) {
        const list = record.data?.glossary;
        if (!Array.isArray(list)) continue;
        const owner = ownerOf(record);
        const entries = list
            .filter((e) => e && typeof e.name === "string" && e.name.trim())
            .map((e) => {
                const name = e.name.trim();
                const definition = typeof e.definition === "string" ? e.definition : undefined;
                const rows = termsOf.get(`${owner}\n${nameKey(name)}`) ?? [];
                const sensed = rows.some((row) =>
                    (Array.isArray(row.senses) ? row.senses : []).some(
                        (sense) => typeof sense?.text === "string" && sense.text.trim(),
                    ),
                );
                const plurals = new Set();
                for (const language of new Set(rows.map((row) => row.language))) {
                    if (typeof language !== "string") continue;
                    const stated = pluralsOf.get(`${language}\n${nameKey(name)}`);
                    if (stated) for (const plural of stated) plurals.add(plural);
                    else {
                        const ruled = pluralByRule(name, grammarOf.get(language));
                        if (ruled) plurals.add(ruled);
                    }
                }
                return {
                    name,
                    definition,
                    common: e.common === true,
                    explained: Boolean(definition?.trim()) || sensed,
                    plurals: [...plurals],
                };
            });
        found.push({ file: sourceOf(record), address: addressOf(record), entries });
    }
    return found;
}

/** A record's canonical Address, as the derived relations name an owner or a language. */
const ownerOf = (record) => canonicalKey(record.package, "note", record.type, record.shortcode);

/**
 * Each language note's native words: the `data.register` names whose `tongue`
 * is a tag the note owns. An entry that states a `kind` is a proper name, not a
 * term, and is left out.
 *
 * @param {Array<Record<string, any>>} records From {@link readIndex}.
 * @param {string} [contentPackage]
 * @returns {Map<string, {file: string, words: string[]}>} By language address.
 */
export function nativeWords(records, contentPackage) {
    const result = new Map();
    for (const record of records) {
        if (record.type !== "skill" || record.subType !== "language") continue;
        const address = addressOf(record);
        const own = new Set(
            (Array.isArray(record.data?.tongues) ? record.data.tongues : [])
                .filter(
                    (t) =>
                        typeof t?.tag === "string" &&
                        localAddress(t.language, contentPackage) === address,
                )
                .map((t) => t.tag),
        );
        const words = [];
        for (const entry of Array.isArray(record.data?.register) ? record.data.register : []) {
            if (typeof entry?.name !== "string" || !own.has(entry.tongue)) continue;
            if (typeof entry.kind === "string" && entry.kind !== "") continue;
            words.push(entry.name);
        }
        result.set(address, { file: sourceOf(record), words });
    }
    return result;
}

/**
 * The English words each culture note declares in its `data.english` table:
 * the demonym, adjective, plural and land. These are English words for the
 * people, not words of the culture's own tongue, so no glossary entry explains
 * them.
 *
 * @param {Array<Record<string, any>>} records From {@link readIndex}.
 * @returns {Map<string, Set<string>>} Compared forms (NFC, without case), by culture note address.
 */
export function englishWords(records) {
    const result = new Map();
    for (const record of records) {
        if (record.type !== "lore" || record.subType !== "culture") continue;
        const table = record.data?.english;
        if (!table || typeof table !== "object") continue;
        const keys = new Set();
        for (const field of ["demonym", "adjective", "plural", "land"]) {
            if (typeof table[field] === "string" && table[field].trim())
                keys.add(nameKey(table[field].trim()));
        }
        result.set(addressOf(record), keys);
    }
    return result;
}

/**
 * The cultures of each language: the notes of `lore/culture` whose `data.lang`
 * maps to the language's address.
 *
 * @param {Array<Record<string, any>>} records From {@link readIndex}.
 * @param {ReturnType<typeof guardConfig>} config
 * @returns {Map<string, string[]>} Culture note addresses, by language address.
 */
export function culturesByLanguage(records, { contentPackage, languages }) {
    const result = new Map();
    for (const record of records) {
        if (record.type !== "lore" || record.subType !== "culture") continue;
        const language = localAddress(languages.get(record.data?.lang), contentPackage);
        if (!language) continue;
        if (!result.has(language)) result.set(language, []);
        result.get(language).push(addressOf(record));
    }
    return result;
}

/**
 * The guards' command line: `[root] [--index <file>] [--strict]`. The index
 * defaults to {@link INDEX_FILE} under the root.
 *
 * @param {string[]} args
 * @returns {{root: string, index: string, strict: boolean}}
 */
export function parseArgs(args) {
    let root = ".";
    let index;
    let strict = false;
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg === "--strict") strict = true;
        else if (arg === "--index") {
            index = args[++i];
            if (!index || index.startsWith("--")) throw new Error("--index needs a JSONL file");
        } else if (arg.startsWith("--")) throw new Error(`unknown argument \`${arg}\``);
        else root = arg;
    }
    return { root, index: index ?? path.join(root, INDEX_FILE), strict };
}

/** A class list of a `{…}` attribute block holds `.verse`. */
const VERSE_ATTRIBUTES = /^\{(?:[^}\n]*\s)?\.verse(?=[\s}])[^}\n]*\}/;

/**
 * Blanks each inline `[…]{.verse}` quotation of a text, brackets and
 * attributes included, keeping every other code unit and every newline in
 * place. A quotation does not cross a blank line.
 *
 * @param {string} source
 * @returns {string}
 */
export function blankInlineVerse(source) {
    const out = source.split("");
    for (const m of source.matchAll(/\]\{/g)) {
        const end = m.index;
        const attrs = VERSE_ATTRIBUTES.exec(source.slice(end + 1));
        if (!attrs) continue;
        let depth = 0;
        let open = -1;
        for (let i = end - 1; i >= 0; i--) {
            const c = source[i];
            if (c === "\n" && source[i - 1] === "\n") break;
            if (source[i - 1] === "\\") continue;
            if (c === "]") depth++;
            else if (c === "[") {
                if (depth === 0) {
                    open = i;
                    break;
                }
                depth--;
            }
        }
        if (open < 0) continue;
        const stop = end + 1 + attrs[0].length;
        for (let i = open; i < stop; i++) if (out[i] !== "\n") out[i] = " ";
    }
    return out.join("");
}

/**
 * The lines of a note's prose with their 1-based line numbers. Frontmatter,
 * fenced code and inline code are blanked, and so is verse when `skipVerse` is
 * set: each `.verse` div and each inline `[…]{.verse}` quotation. Blanked text
 * keeps its length so columns stay true.
 *
 * @param {string} raw The note's text.
 * @param {{skipVerse?: boolean}} [options]
 * @returns {Array<{line: number, text: string}>}
 */
export function proseLines(raw, { skipVerse = false } = {}) {
    const lines = (skipVerse ? blankInlineVerse(raw) : raw).split("\n");
    let i = 0;
    if (lines[0]?.trim() === "---") {
        const end = lines.findIndex((l, j) => j > 0 && l.trim() === "---");
        if (end < 0) return [];
        i = end + 1;
    }
    const out = [];
    let fence = null;
    let verse = false;
    for (; i < lines.length; i++) {
        const text = lines[i].replace(/\r$/, "");
        const opener = text.match(/^\s*(`{3,}|~{3,})/);
        if (fence) {
            if (opener && opener[1][0] === fence[0] && opener[1].length >= fence.length)
                fence = null;
            continue;
        }
        if (verse) {
            if (/^\s*:::\s*$/.test(text)) verse = false;
            continue;
        }
        if (skipVerse && /^\s*:::\s*(?:\{\.verse(?:\s[^}]*)?\}|verse\s*\{[^}]*\})\s*$/.test(text)) {
            verse = true;
            continue;
        }
        if (opener) {
            fence = opener[1];
            continue;
        }
        out.push({ line: i + 1, text: text.replace(/`[^`\n]*`/g, (m) => " ".repeat(m.length)) });
    }
    return out;
}
