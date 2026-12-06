/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { isDeepStrictEqual } from "node:util";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { WORD_CLASS_BASES, parseWordClass } from "@heroiclands/package-build/engine/word-classes";
import { coreReport } from "@heroiclands/package-build/engine/core-report";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import {
    lexicalSectionsFor,
    insertLexicalSections,
} from "@heroiclands/package-build/engine/lexical-sections";
import { checkLanguageWords } from "@heroiclands/package-build/engine/language-words";
import { lintNote } from "@heroiclands/package-build/engine/frontmatter-lint";
import { ENGINE_NOTE_SCHEMAS } from "@heroiclands/package-build/engine/note-schemas";
import { NOTE_SCHEMAS } from "@heroiclands/package-build/sohl/note-schemas";
import { NOTE_VOCABULARY } from "@heroiclands/package-build/engine/note-vocabulary";
import { renderRuns } from "@heroiclands/package-build/engine/content-scripts";
import { aelwythiEncoding } from "./aelwythi-encoding.mjs";
import { notePath } from "./note-index.mjs";

function note(file) {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
}
const language = note(notePath("skill-aelwthlng"));
const inventory = note(notePath("doc-coreconcepts"));
const spelling = note(notePath("doc-aelwsemaronenc"));
const glossaryWords = language.fm.data.words.filter(
    (word) =>
        WORD_CLASS_BASES.find(({ token }) => token === parseWordClass(word.class).base)?.glossary,
);
const records = [language, inventory, spelling].map((value) => ({
    ...value.fm,
    package: "thalorna",
    system: "note",
    file: value.file,
}));

test("Aelwythi records an expression for every concept in the current inventory", () => {
    const expected = new Set(inventory.fm.data.concepts.map(({ id }) => id));
    const words = language.fm.data.words;
    const actual = new Set(words.flatMap((word) => [word.concept ?? []].flat()));
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing concepts",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown concepts",
    );
    for (const word of words) {
        assert(word.form.trim(), "coverage needs an actual word or expression");
        assert(
            [word.gloss].flat().every((sense) => sense.trim()),
            `${word.form} needs a meaning`,
        );
    }
    const report = coreReport(records, { language: "aelwthlng" });
    assert.equal(report.languages[0].total, expected.size);
    assert.equal(report.languages[0].covered, expected.size);
    assert.deepEqual(report.languages[0].missing, []);
    const projected = dictionaryAndTermRows(records).dictionary;
    assert.equal(
        projected.length,
        glossaryWords.length,
        "the published dictionary includes every glossary word",
    );
    // Homophones share a spelling, so an entry is found by its spelling and its senses.
    for (const word of glossaryWords) {
        const entries = projected.filter(({ name }) => name === word.form);
        assert(entries.length, `${word.form} must reach the dictionary`);
        assert(
            entries.some((entry) =>
                isDeepStrictEqual(
                    entry.senses.map(({ text }) => text),
                    [word.gloss].flat(),
                ),
            ),
            word.form,
        );
    }
    console.log(`${expected.size} concepts expressed by ${words.length} entries`);
});

test("the expanded Aelwythi entries satisfy the installed frontmatter and lexicon contracts", () => {
    assert.deepEqual(
        lintNote(language, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(language, { index: { notes: [language, inventory] } }), []);
});

test("every Aelwythi expression and declared variant renders through its actual dictionary and font", () => {
    const { ctx, encode, glyphProblems } = aelwythiEncoding();
    const findings = [];
    for (const word of language.fm.data.words) {
        for (const form of [word.form, ...(word.variants ?? [])]) {
            const rendered = renderRuns(`[${form}]{enc=aelwsemaronenc}`, ctx);
            const encoded = encode(form);
            if (rendered.errors.length || encoded.findings.length)
                findings.push({ form, rendered: rendered.errors, encoded: encoded.findings });
            else {
                assert(
                    rendered.markdown.includes(encoded.text),
                    `actual native output for ${form}`,
                );
                assert.deepEqual(glyphProblems(encoded.text), [], form);
            }
        }
    }
    assert.deepEqual(
        findings,
        [],
        "every form must satisfy the encoding; unresolved spellings remain findings",
    );
});

test("the published word list appears after its reading guidance and before the naming tables", () => {
    const body = language.raw.replace(/^---\n[\s\S]*?\n---\n/, "");
    const sections = lexicalSectionsFor(records).get("thalorna-note-skill-aelwthlng");
    assert(sections?.length, "frontmatter must request a real published dictionary");
    const rendered = insertLexicalSections(body, sections).markdown;
    const entries = [...rendered.matchAll(/\.dictionary-entry\}/g)];
    const spellings = new Map();
    for (const { form } of glossaryWords) {
        const key = form.normalize("NFC");
        spellings.set(key, (spellings.get(key) ?? 0) + 1);
    }
    const homographs = [...spellings.values()].filter((count) => count > 1).length;
    assert.equal(
        entries.length,
        glossaryWords.length + homographs,
        "every entry is published once, and a shared spelling heads its entries",
    );
    assert(rendered.indexOf("Questions are given") < entries[0].index);
    assert(entries.at(-1).index < rendered.indexOf("## How to read the tables"));
    for (const word of glossaryWords)
        assert(rendered.includes(`**${word.form}**`), `${word.form} needs a visible headword`);
    assert(rendered.includes("_v._"), "word classes reach the reader");
    assert(
        rendered.includes("A testicle; an anatomical use"),
        "modern sense definitions reach the reader",
    );
});
