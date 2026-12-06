#!/usr/bin/env node
/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */

/** Review the approved Aelwythi spelling migration without changing English sources. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { scanRuns } from "@heroiclands/package-build/engine/content-scripts";
import { scanSpans } from "@heroiclands/package-build/engine/content-spans";
import { scanVerse } from "@heroiclands/package-build/engine/content-verse";
import { scanScrolls } from "@heroiclands/package-build/engine/content-scroll";
import { scanBlocks } from "@heroiclands/package-build/engine/content-blocks";
import { parseExtensionAttributes } from "@heroiclands/package-build/engine/extension-attributes";
import { readDocument, readLanguageNote } from "./aelwythi-note.mjs";
import { CONTENT_DIR, notePath } from "./note-index.mjs";
import { respellVowelYWords } from "./vowel-y.mjs";

const LETTERS = /['’]?[\p{L}\p{M}]+(?:[-‐‑'’][\p{L}\p{M}]+)*(?:['’])?/gu;
const fold = (text) => text.normalize("NFC").toLowerCase();
const likeCase = (source, lower) =>
    source[0] === source[0].toUpperCase() ? lower[0].toUpperCase() + lower.slice(1) : lower;

/** The approved possessive/contraction spelling; hyphen choices are candidates. */
export function orthographyCandidate(word) {
    const suffix = word === word.toUpperCase() ? "ES" : "es";
    if (/^(?:it|that|there|what|who|here|he|she|let)['’]s$/i.test(word))
        return word.replace(/['’]/gu, "");
    let result = word
        .replace(/['’]s$/iu, suffix)
        .replace(/(?<=[\p{L}\p{M}])['’]$/u, suffix)
        .replace(/['’]/gu, "");
    if (/^(?:candle|kandle)[-‐‑]light$/i.test(result)) result = result.replace(/[-‐‑]/gu, "");
    else result = result.replace(/[-‐‑]/gu, " ");
    return result;
}

/** Mechanical candidates plus the reviewed whole-word readings. A reviewed
 * word takes the vowel marks the guide reads it by; ch and qu remain unchanged,
 * and a vowel y is i (`vowel-y.mjs`), but in the forms its fixture holds.
 * A word the language note retires is written as the note now spells it.
 * Reviewed collision spellings live in the note.
 */
export function respellWord(word) {
    return currentSpelling(respellVowelYWords(respellLetters(word)));
}

let current;
/** The lower-case `retired` rows of the language note, words and phrases, as folded old
 * form to new form. */
function currentForms() {
    current ??= new Map(
        (readDocument(notePath("skill-aelwthlng")).data.data.retired ?? [])
            .filter(
                ({ form, instead }) =>
                    typeof form === "string" &&
                    typeof instead === "string" &&
                    form === form.toLowerCase(),
            )
            .map(({ form, instead }) => [fold(form), instead]),
    );
    return current;
}

/** A word's spelling in the language note's current form, in the case it was written. A
 * compound split into separate words takes the note's phrase when it has one, and
 * otherwise each word's current spelling.
 */
function currentSpelling(word) {
    const instead = currentForms().get(fold(word));
    if (!instead) return /\s/u.test(word) ? word.split(/(\s+)/u).map(currentWord).join("") : word;
    return inCase(word, instead);
}

/** One word of a split compound in the language note's current form. */
function currentWord(word) {
    const instead = /\s/u.test(word) ? undefined : currentForms().get(fold(word));
    return instead ? inCase(word, instead) : word;
}

/** The current spelling in the case the source was written, word by word for a phrase
 * of the same length. */
function inCase(word, instead) {
    const words = word.split(/(\s+)/u);
    const insteads = instead.split(/(\s+)/u);
    if (words.length > 1 && words.length === insteads.length)
        return insteads
            .map((part, index) => (index % 2 ? words[index] : inCase(words[index], part)))
            .join("");
    return word === word.toUpperCase() && word !== word.toLowerCase() ?
            instead.toUpperCase()
        :   likeCase(word, instead);
}

let longest;
/** The most words in one retired phrase of the language note. */
function longestPhrase() {
    longest ??= Math.max(1, ...[...currentForms().keys()].map((form) => form.split(" ").length));
    return longest;
}

/** The language note's current phrase for the tokens of `text` from `start`, longest
 * first, as one edit; only spaces or tabs separate the words of a phrase. A phrase is
 * matched as written and after the mechanical rules, as a split compound is. */
function currentPhrase(text, tokens, start) {
    const forms = currentForms();
    for (let end = Math.min(tokens.length, start + longestPhrase()); end > start + 1; end--) {
        const span = tokens.slice(start, end);
        if (span.some((token, k) => k && !/^[ \t]+$/u.test(text.slice(span[k - 1].to, token.from))))
            continue;
        const words = span.map(({ from, to }) => text.slice(from, to));
        const instead =
            forms.get(
                words.map((word) => fold(respellVowelYWords(respellLetters(word)))).join(" "),
            ) ?? forms.get(words.map(fold).join(" "));
        if (!instead) continue;
        const from = span[0].from,
            to = span.at(-1).to,
            form = text.slice(from, to);
        return { from, to, form, replacement: inCase(form, instead), count: end - start };
    }
}

/** The respelling of consecutive tokens of one text run, as edits: a retired phrase of the
 * language note takes the words it spans, and every other token is respelled alone. */
function runEdits(text, tokens) {
    const edits = [];
    for (let index = 0; index < tokens.length;) {
        const phrase = currentPhrase(text, tokens, index);
        if (phrase) {
            const { count, ...edit } = phrase;
            edits.push(edit);
            index += count;
            continue;
        }
        const { from, to } = tokens[index++];
        const form = text.slice(from, to);
        edits.push({ from, to, form, replacement: respellWord(form) });
    }
    return edits;
}

/** English words whose vowels the guide reads differently from their letters. */
const REVIEWED = new Map([
    ["sceptic", "skeptìk"],
    ["exact", "ìgzà́kt"],
    ["courteous", "kù́rtiòs"],
    ["conquer", "kongkòr"],
    ["offering", "ófòrìng"],
    ["pack", "pàk"],
    ["silence", "sailòns"],
]);

function respellLetters(word) {
    word = orthographyCandidate(word);
    const reviewed = REVIEWED.get(fold(word));
    if (reviewed) {
        if (word === word.toUpperCase()) return reviewed.toUpperCase();
        if (fold(word) === "sceptic")
            return [...reviewed]
                .map((letter, index) =>
                    word[index] === word[index].toUpperCase() ? letter.toUpperCase() : letter,
                )
                .join("");
        return likeCase(word, reviewed);
    }
    return word.replace(/sc(?=[eiy])|ck|ch|c|x/gi, (group, offset, whole) => {
        if (/^ch$/i.test(group)) return group;
        const lower = group.toLowerCase();
        const replacement =
            lower === "sc" ?
                /^scept/i.test(whole) ?
                    "sk"
                :   "s"
            : lower === "ck" ? "k"
            : lower === "x" ?
                offset === 0 ? "z"
                : offset === 1 && /^ex[aeiou]/i.test(whole) ? "gz"
                : "ks"
            : /[eiy]/i.test(whole[offset + group.length] ?? "") ? "s"
            : "k";
        return whole === whole.toUpperCase() ?
                replacement.toUpperCase()
            :   likeCase(group, replacement);
    });
}
/** Text with every word respelled, a retired phrase of the language note taking the words
 * it spans. */
export function respellText(text) {
    const tokens = [...text.matchAll(LETTERS)].map((match) => ({
        from: match.index,
        to: match.index + match[0].length,
    }));
    let result = "",
        at = 0;
    for (const edit of runEdits(text, tokens)) {
        result += text.slice(at, edit.from) + edit.replacement;
        at = edit.to;
    }
    return result + text.slice(at);
}

/** Every authoritative spelling, including paradigm forms and naming references. */
export function languageForms(file) {
    const document = readDocument(file);
    const data = document.data.data;
    const forms = [];
    const add = (form, at, kind) => {
        if (typeof form === "string") forms.push({ form, file, at, kind });
    };
    data.words.forEach((word, index) => {
        add(word.form, `data.words[${index}].form`, "word");
        (word.variants ?? []).forEach((form, variant) =>
            add(form, `data.words[${index}].variants[${variant}]`, "variant"),
        );
    });
    const names = (value, at) => {
        if (typeof value === "string") add(value, at, "name");
        else if (Array.isArray(value))
            value.forEach((item, index) => names(item, `${at}[${index}]`));
        else if (value && typeof value === "object")
            for (const [key, item] of Object.entries(value))
                if (key !== "pattern") names(item, `${at}.${key}`);
    };
    names(data.names, "data.names");
    (data.elements ?? []).forEach((element, index) => {
        add(element.form, `data.elements[${index}].form`, "element");
        (element.examples ?? []).forEach((form, example) =>
            add(form, `data.elements[${index}].examples[${example}]`, "name-example"),
        );
    });
    (data.register ?? []).forEach((entry, index) => {
        add(entry.name, `data.register[${index}].name`, "registered-name");
        (entry.built ?? []).forEach((form, part) =>
            add(form, `data.register[${index}].built[${part}]`, "element-reference"),
        );
    });
    for (const [index, paradigm] of readLanguageNote(file).data.presentParadigms.entries()) {
        add(paradigm.verb, `presentParadigms[${index}].verb`, "grammar");
        for (const [key, form] of Object.entries(paradigm.forms))
            add(form, `presentParadigms[${index}].forms.${key}`, "grammar");
    }
    return forms;
}

const AELWYTHI_ENCODINGS = new Set([
    "aelwsemaronenc",
    "doc-aelwsemaronenc",
    "thalorna-note-doc-aelwsemaronenc",
]);
const isAelwythiEncoding = (value) =>
    typeof value === "string" && AELWYTHI_ENCODINGS.has(fold(value));
const selectedLanguage = (attributes, fallback) =>
    attributes.lang ??
    (isAelwythiEncoding(attributes.enc) ? "aelw"
    : attributes.enc && attributes.enc !== "default" ? "und"
    : fallback);
const hasAelwythiSelector = (source) =>
    [...source.matchAll(/\b(lang|enc)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s}]+))/g)].some((match) =>
        match[1] === "lang" ?
            /^(?:aelw|art-x-aelw)$/i.test(match[2] ?? match[3] ?? match[4])
        :   isAelwythiEncoding(match[2] ?? match[3] ?? match[4]),
    );

/**
 * Exact token edits inside authored Aelwythi runs, excluding targets and attributes.
 *
 * @param {string} source
 * @param {(word: string) => string} [respell] - The respelling of one token.
 */
export function scopedEdits(source, respell = respellWord) {
    const starts = [0];
    for (const match of source.matchAll(/\n/g)) starts.push(match.index + 1);
    const spans = scanSpans(source).spans;
    const byStart = new Map(spans.map((span) => [span.start, span]));
    const runs = scanRuns(source, {}).runs;
    const ranges = runs.map((run) => {
        const span = byStart.get(run.start);
        return run.kind === "span" ?
                {
                    from: run.start + 1,
                    to: span.contentEnd,
                    lang: selectedLanguage(Object.fromEntries(span.attrs), run.lang),
                }
            :   { from: starts[run.start + 1], to: starts[run.end], lang: run.lang };
    });
    const replaceRange = (range) => {
        const index = ranges.findIndex(
            (other) => other.from === range.from && other.to === range.to,
        );
        if (index < 0) ranges.push(range);
        else ranges[index] = range;
    };
    // Read selectors from the authored constructs too: a published scanner may
    // expose their attributes before it uses enc to infer a run's language.
    for (const span of spans) {
        const attributes = Object.fromEntries(span.attrs);
        if (attributes.lang || (attributes.enc && attributes.enc !== "default"))
            replaceRange({
                from: span.start + 1,
                to: span.contentEnd,
                lang: selectedLanguage(attributes),
            });
    }
    const divs = [];
    const collectDivs = (text, offset = 0) => {
        for (const block of scanBlocks(text).blocks) {
            if (block.name !== "div") continue;
            divs.push({ ...block, start: offset + block.start, end: offset + block.end });
            collectDivs(block.body, offset + block.start + 1);
        }
    };
    collectDivs(source);
    for (const block of [...divs, ...scanVerse(source).blocks, ...scanScrolls(source).blocks]) {
        const attributes = block.attributes;
        if (attributes.lang || (attributes.enc && attributes.enc !== "default"))
            replaceRange({
                from: starts[block.start + 1],
                to: starts[block.end],
                lang: selectedLanguage(attributes),
            });
    }
    const masked = [];
    for (const span of spans) masked.push([span.contentEnd, span.end]);
    for (const match of source.matchAll(/\{[^{}\n]*\}/g))
        masked.push([match.index, match.index + match[0].length]);
    for (const match of source.matchAll(/\[\[([^\]\n]+)\]\](?:\{([^}\n]*)\})?/g)) {
        const bar = match[1].indexOf("|");
        const attributes = parseExtensionAttributes(match[2] ?? "").values;
        const ownLang = selectedLanguage(attributes);
        if (bar < 0) masked.push([match.index, match.index + match[0].length]);
        else {
            masked.push([match.index, match.index + 2 + bar + 1]);
            if (ownLang)
                ranges.push({
                    from: match.index + 2 + bar + 1,
                    to: match.index + 2 + match[1].length,
                    lang: ownLang,
                });
        }
    }
    for (const match of source.matchAll(/\]\([^\n)]*\)/g))
        masked.push([match.index, match.index + match[0].length]);
    for (const match of source.matchAll(/<[^>\n]+>|⟦[^]*?(?:⟧|$)/g))
        masked.push([match.index, match.index + match[0].length]);
    // Code is never respelled: fenced blocks and inline code spans. A scroll
    // fence holds authored text, not code.
    for (const match of source.matchAll(
        /^([ \t]*)(`{3,}|~{3,})(?![ \t]*scroll\b)[^\n]*\n[^]*?(?:^\1?\2[ \t]*$|(?![^]))/gmu,
    ))
        masked.push([match.index, match.index + match[0].length]);
    for (const match of source.matchAll(/(`+)(?!`)[^\n]*?(?<!`)\1(?!`)/gu))
        masked.push([match.index, match.index + match[0].length]);
    // Eligible tokens group into runs: consecutive tokens with the same owning range and
    // no skipped token between them. The default respelling matches retired phrases
    // within a run; any other respelling takes one token at a time.
    const groups = [];
    let run;
    for (const match of source.matchAll(LETTERS)) {
        const from = match.index,
            to = from + match[0].length;
        const owner =
            masked.some(([a, b]) => a < to && b > from) ? undefined : (
                ranges
                    .filter((range) => range.from <= from && range.to >= to)
                    .sort((a, b) => a.to - a.from - (b.to - b.from))[0]
            );
        if (!/^(?:aelw|art-x-aelw)$/i.test(owner?.lang ?? "")) {
            run = undefined;
            continue;
        }
        if (run?.owner !== owner) groups.push((run = { owner, tokens: [] }));
        run.tokens.push({ from, to });
    }
    return groups.flatMap(({ tokens }) =>
        respell === respellWord ?
            runEdits(source, tokens)
        :   tokens.map(({ from, to }) => {
                const form = source.slice(from, to);
                return { from, to, form, replacement: respell(form) };
            }),
    );
}

export function migrationReport(root = process.cwd()) {
    const relative = (file) => path.relative(root, file).split(path.sep).join("/");
    const noteFile = path.join(root, notePath("skill-aelwthlng", root));
    const forms = languageForms(noteFile).map((form) => ({ ...form, file: relative(form.file) }));
    const content = path.join(root, CONTENT_DIR);
    for (const relativeFile of fs
        .readdirSync(content, { recursive: true, encoding: "utf8" })
        .filter((file) => file.endsWith(".md"))
        .sort()) {
        const file = path.join(content, relativeFile);
        const source = fs.readFileSync(file, "utf8");
        if (!hasAelwythiSelector(source)) continue;
        for (const edit of scopedEdits(source))
            forms.push({
                form: edit.form,
                file: relative(file),
                at: edit.from,
                kind: "tagged-content",
            });
    }
    const groups = new Map();
    for (const item of forms) {
        // Full forms and component tokens are both reported; token-only copies
        // make collisions in phrases and names visible without inventing senses.
        for (const form of new Set([item.form, ...(item.form.match(LETTERS) ?? [])])) {
            const target = fold(respellText(form));
            if (!groups.has(target)) groups.set(target, new Map());
            const originals = groups.get(target),
                original = fold(form);
            if (!originals.has(original)) originals.set(original, []);
            originals.get(original).push({ ...item, form });
        }
    }
    const collisions = [...groups]
        .filter(([, originals]) => originals.size > 1)
        .map(([result, originals]) => ({
            result,
            originals: [...originals]
                .sort(([a], [b]) => a.localeCompare(b, "en"))
                .map(([original, occurrences]) => ({ original, occurrences })),
        }))
        .sort((a, b) => a.result.localeCompare(b.result, "en"));
    const unmapped = forms
        .filter(({ form }) => /['’`‐‑-]/u.test(form))
        .map((item) => ({
            ...item,
            result: respellText(item.form),
            marks: [...new Set(item.form.match(/['’`‐‑-]/gu))],
        }));
    return {
        purpose: "Candidate review only; this program never writes or overrides authored spellings",
        reviewedSpellings: { scent: "sent", thick: "thìk", sceptic: "skeptìk" },
        sharedLexemes: { cold: "kold" },
        sourceSha256: createHash("sha256").update(fs.readFileSync(noteFile)).digest("hex"),
        formCount: forms.length,
        changedFormCount: forms.filter(({ form }) => respellText(form) !== form).length,
        collisions,
        unmapped,
    };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    process.stdout.write(JSON.stringify(migrationReport(), null, 2) + "\n");
}
