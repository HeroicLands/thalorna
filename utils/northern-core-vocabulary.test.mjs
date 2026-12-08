/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import {
    beforeEncodingMigration,
    assertEncodingMigrationPreserved,
    assertPublicLanguageProjections,
    contentHash,
    baselineProse,
} from "./encoding-preservation.mjs";
import { encodingReference, referenceContext } from "./encoding-reference.mjs";
import { encodeWithLanguage } from "@heroiclands/package-build/engine/encoding-language";
import { serializeLexicon } from "@heroiclands/package-build/engine/encoding-lexicon";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { WORD_CLASS_BASES, parseWordClass } from "@heroiclands/package-build/engine/word-classes";
import { createHash } from "node:crypto";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import { coreReport } from "@heroiclands/package-build/engine/core-report";
import { lintNote } from "@heroiclands/package-build/engine/frontmatter-lint";
import { checkLanguageWords } from "@heroiclands/package-build/engine/language-words";
import { namesFindings } from "@heroiclands/package-build/engine/language-names";
import { ENGINE_NOTE_SCHEMAS } from "@heroiclands/package-build/engine/note-schemas";
import { NOTE_SCHEMAS } from "@heroiclands/package-build/sohl/note-schemas";
import {
    NOTE_VOCABULARY,
    BEING_LOOK_VOCABULARY,
} from "@heroiclands/package-build/engine/note-vocabulary";
import { notePath } from "./note-index.mjs";
const read = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
};
const language = read(notePath("skill-nordmalng"));
const inventory = read(notePath("doc-coreconcepts"));
const expected = new Set(inventory.fm.data.concepts.map(({ id }) => id));
const glossary = new Set(
    WORD_CLASS_BASES.filter(({ glossary }) => glossary).map(({ token }) => token),
);
const words = language.fm.data.words;
const coreStart = words.findIndex((w) => w.field === "Everyday speech");
assert(coreStart > 0);
const nameWords = words.slice(0, coreStart);
test("Nordmal expresses the inventory through ordinary dictionary citations", () => {
    const actual = new Set(
        words
            .filter((w) => glossary.has(parseWordClass(w.class).base))
            .flatMap((w) => [w.concept ?? []].flat()),
    );
    assert.equal(expected.size, 921);
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing ordinary expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown concept ids",
    );
});

const record = ({ fm, file }) => ({ ...fm, file, package: "thalorna", system: "note" });
const records = [language, inventory].map(record);
const ordinary = words.filter((w) => glossary.has(parseWordClass(w.class).base));
const hash = (value) =>
    createHash("sha256")
        .update(typeof value === "string" ? value : JSON.stringify(value))
        .digest("hex");

test("Nordmal preserves its names, elements, old meanings and existing prose", () => {
    const before = beforeEncodingMigration(language.file);
    assertEncodingMigrationPreserved(language, before);
    const oldWords = before.fm.data.words;
    const core = oldWords.findIndex((word) => word.field === "Everyday speech");
    assert.equal(
        contentHash(oldWords.slice(0, core).map(({ concept, ...word }) => word)),
        "1f8d301b4b48cb2b5956e6f8b370f7ef94430075bb8ab463609302e589529423",
    );
    const { words: _words, fields, roman: _roman, ...data } = before.fm.data;
    const addedName = { name: "Hlusmil Svartrunar", tongue: "nordmal" };
    assert.deepEqual(data.register[1], addedName);
    assert(language.fm.data.register.some((entry) => entry.name === addedName.name.toLowerCase()));
    const end = data.register.findIndex((entry) => entry.name === "Aldvar");
    assert(end >= 0);
    const oldRegister = data.register
        .slice(0, end + 1)
        .filter((entry) => entry.name !== addedName.name);
    assert.equal(
        contentHash({ ...before.fm, data: { ...data, register: oldRegister } }),
        "cda0750d48fd983dd4952d5669981f854083a9a5d3070077279b6a639e61cfb1",
    );
    assert.equal(
        contentHash(fields.slice(0, -1)),
        "22d7f42365d332f3d9911cf643f6a822e334f7c0439f861f87ef09f1f2e276fc",
    );
    assert.deepEqual(language.fm.data.fields.at(-1), {
        name: "Everyday speech",
        holds: "Ordinary words and expressions for perception, feeling, bodily life, relationships, things, actions and conversation.",
    });
    assert.equal(
        contentHash(
            splitFrontmatter(before.raw).body.replace(
                /### Everyday speech\n[\s\S]*?(?=## Related Languages)/u,
                "",
            ),
        ),
        "47fdc3900c1794a8243c24189d85e4361681b52c6bd571c1cad0f2953ac1e779",
    );
    assert.equal(
        // Keep the original historical hash: only this approved link label changed.
        contentHash(
            baselineProse(before, language.file).replace(
                "[[place-domsey|Domsei]]",
                "[[place-domsey|Domsey]]",
            ),
        ),
        "b12fbad2c377724f1494fd020457d4873f8dd3a7f4ad558c9758fabee6b34a17",
    );
    for (const word of words.filter((word) =>
        ["stem", "name", "pref"].includes(parseWordClass(word.class).base),
    ))
        assert.equal(word.concept, undefined, word.form);
    for (const id of ["bone", "blood", "fire", "green", "grey", "hand", "black", "water"])
        assert(
            ordinary.some((word) => [word.concept ?? []].flat().includes(id)),
            id,
        );
});

test("Nordmal geography corrections preserve unrelated baseline prose", () => {
    const altered = {
        ...language,
        raw: language.raw.replace(
            "Nordmal speakers are known for direct, forceful speech",
            "Nordmal speakers are known for direct, gentle speech",
        ),
    };
    assert.notEqual(altered.raw, language.raw);
    assert.throws(() => assertEncodingMigrationPreserved(altered), /original reading changed/u);
});

test("Nordmal keeps secondary verse senses on their canonical citations", () => {
    const expectedNotes = {
        alva: "As a noun in verse, alva means ale.",
        heik: "As an adverb in verse: homeward, to one's home.",
        snarv: "As a verb in verse: wind or turn a line or tally.",
        ald: "As a noun in verse: an old person.",
    };
    for (const [form, note] of Object.entries(expectedNotes)) {
        const matches = words.filter((w) => w.form === form);
        assert.equal(matches.length, 1, form);
        assert.equal(matches[0].note, note, form);
    }
});

test("Nordmal projects every actual ordinary class and meaning into its dictionary", () => {
    const dictionary = dictionaryAndTermRows(records).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-nordmalng",
    );
    assert.equal(dictionary.length, ordinary.length);
    for (const w of ordinary) {
        const row = dictionary.find((r) => r.name.normalize("NFC") === w.form.normalize("NFC"));
        assert(row, w.form);
        assert.equal(row.depth, 0, w.form);
        assert.equal(row.class, w.class, w.form);
        assert.deepEqual(
            row.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
    }
    const report = coreReport(records, { language: language.fm.shortcode }).languages[0];
    assert.equal(report.total, expected.size);
    assert.equal(report.covered, expected.size);
});

test("Nordmal satisfies its frontmatter, word and name contracts", () => {
    assert.deepEqual(
        lintNote(language, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(language, { index: { notes: [language, inventory] } }), []);
    assert.deepEqual(namesFindings(language, BEING_LOOK_VOCABULARY), []);
});

test("Nordmal core expressions keep its spelling palette and real constituent classes", () => {
    const defined = new Set(words.map((w) => w.form.normalize("NFC")));
    for (const w of ordinary) assert.equal(w.form.trim(), w.form, w.form);
    for (const w of words.filter((w) => w.concept !== undefined)) {
        assert.equal(w.form.trim(), w.form, w.form);
        assert(!/w|kh|gh|zh|dh/iu.test(w.form), w.form);
        for (const token of w.form.split(/\s+/u)) {
            assert(/^[a-záéíóú]+$/u.test(token), token);
            const syllables = token.match(/[aeiouyáéíóú]+/gu)?.length ?? 0;
            assert(syllables > 0 && syllables <= 3, token);
            assert(defined.has(token), `${w.form}: undefined constituent ${token}`);
        }
    }
    const body = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "body").map((c) => c.id),
    );
    const verbs = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "verbs").map((c) => c.id),
    );
    for (const w of words)
        for (const id of [w.concept ?? []].flat()) {
            assert(glossary.has(parseWordClass(w.class).base), `${w.form}: bound/name tag ${id}`);
            if (body.has(id)) assert.equal(parseWordClass(w.class).base, "n", `${w.form}: ${id}`);
            if (verbs.has(id)) assert.equal(parseWordClass(w.class).base, "v", `${w.form}: ${id}`);
        }
});

test("Nordmal publishes the ordinary citations and their essential usage", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const sections = lexicalSectionsFor(records).get("thalorna-note-skill-nordmalng");
    const rendered = insertLexicalSections(splitFrontmatter(language.raw).body, sections).markdown;
    for (const w of ordinary) {
        assert(rendered.includes(`**${w.form}**`), w.form);
        for (const sense of [w.gloss].flat())
            assert(rendered.toLowerCase().includes(sense.toLowerCase()), w.form);
    }
});

test("configured Nordmal runs use the real Thuravark wordbook, face and glyph outlines", async () => {
    const { renderRuns } = await import("@heroiclands/package-build/engine/content-scripts");
    const { fontOutlines } = await import("@heroiclands/package-build/engine/font-outlines");
    const { resolveScriptFonts } = await import("@heroiclands/package-build/engine/script-fonts");
    const spelling = read(notePath("doc-nordthuravarkenc"));
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
    const [key, configured] = Object.entries(config.languages).find(
        ([, value]) => value.note === `skill-${language.fm.shortcode}`,
    );
    assert.equal(key, "nord");
    assert.equal(configured.tag, "art-x-nord");
    assert.equal(Object.hasOwn(language.fm.data, "writtenIn"), false);
    const ctx = referenceContext({ ...config, rootDir: process.cwd() }, [
        ...records,
        record(spelling),
    ]);
    assert(ctx.lexicons.has(key));
    assert(ctx.wordBooks.has(key));
    const map = encodingReference("nord").encoding;
    const face = resolveScriptFonts(process.cwd()).faces.get(map.font);
    const native = serializeLexicon(ctx.lexicons.get(key));
    const outlines = fontOutlines(face.file);
    function mappedWithOutlines(form) {
        const mapped = encodeWithLanguage(map, form, { font: face.slug, lexicon: native }).text;
        for (const [at, char] of [...mapped].entries())
            if (!/\s/u.test(char)) {
                assert(face.draws.has(char.codePointAt(0)), `${form}: undeclared glyph`);
                if (char.codePointAt(0) === 0xf0148) {
                    // The face shapes vowel + empty acutecomb into a repeated vowel stave.
                    // HarfBuzz proof for all five vowels is recorded with packet acceptance.
                    assert(
                        /[\u{f0100}-\u{f0104}]/u.test([...mapped][at - 1] ?? ""),
                        `${form}: length mark lacks its vowel`,
                    );
                    assert.equal(outlines.glyph(0xf0148)?.advance, 0);
                } else
                    assert(outlines.glyph(char.codePointAt(0))?.d, `${form}: glyph has no outline`);
            }
        return mapped;
    }
    for (const w of ordinary) {
        const rendered = renderRuns(`[${w.form}]{lang=${key} enc=${map.name}}`, ctx);
        assert.deepEqual(rendered.errors, [], w.form);
        assert(rendered.markdown.includes(mappedWithOutlines(w.form)), w.form);
        assert(rendered.markdown.includes(`lang=${configured.tag}`), w.form);
    }
    mappedWithOutlines("hnoskurv"); // Every letter maps and draws; rejection must be lexical.
    const unknown = renderRuns(`[hnoskurv]{lang=${key} enc=${map.name}}`, ctx);
    assert.equal(unknown.errors.length, 1);
    assert.match(unknown.errors[0].message, /not a word of the `nord` lexicon/u);
});

test("new Nordmal citations preserve interpreted old word and name pieces", async () => {
    const { pieceGlosses } = await import("@heroiclands/package-build/engine/word-rows");
    // The earlier hashes pin these exact original rows and all name metadata.
    // Compare their interpreted meanings too: an added free homonym can override
    // a former loose match to a bound piece without changing that piece's YAML.
    const lastOriginalName = language.fm.data.register.findIndex(
        (entry) => entry.name.toLowerCase() === "aldvar",
    );
    assert(lastOriginalName >= 0);
    const originalData = {
        ...language.fm.data,
        register: language.fm.data.register.slice(0, lastOriginalName + 1),
        words: nameWords,
        fields: language.fm.data.fields.slice(0, -1),
    };
    const originalRecord = { ...record(language), data: originalData };
    const oldDictionary = dictionaryAndTermRows([originalRecord]).dictionary;
    const currentDictionary = dictionaryAndTermRows(records).dictionary;
    for (const row of oldDictionary)
        assert.deepEqual(
            currentDictionary.find((r) => r.language === row.language && r.name === row.name),
            row,
            row.name,
        );
    const forms = new Set();
    function collect(value) {
        if (Array.isArray(value)) {
            for (const item of value) collect(item);
            return;
        }
        if (!value || typeof value !== "object") return;
        for (const [key, item] of Object.entries(value)) {
            if (["form", "front", "joining"].includes(key) && typeof item === "string")
                forms.add(item);
            if (["built", "variants", "elements"].includes(key) && Array.isArray(item))
                for (const form of item) if (typeof form === "string") forms.add(form);
            collect(item);
        }
    }
    collect(originalData);
    const before = pieceGlosses(originalData),
        after = pieceGlosses(language.fm.data);
    for (const form of [...forms].flatMap((form) => [form, form.replace(/^-+|-+$/gu, "")]))
        assert.equal(after(form), before(form), `${form}: original name/word-piece meaning`);
});

const varokhi = read(notePath("skill-varokhlng"));
test("Varokhi independently expresses every inventory concept in its own dictionary", () => {
    const actual = new Set(
        varokhi.fm.data.words
            .filter((w) => glossary.has(parseWordClass(w.class).base))
            .flatMap((w) => [w.concept ?? []].flat()),
    );
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing Varokhi ordinary expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown Varokhi ids",
    );
});

const varokhiRecords = [varokhi, inventory].map(record);
const varokhiWords = varokhi.fm.data.words;
const varokhiOrdinary = varokhiWords.filter((w) => glossary.has(parseWordClass(w.class).base));
test("Varokhi additions preserve every original word, name piece and ordinary body citation", () => {
    const before = beforeEncodingMigration(varokhi.file);
    assertEncodingMigrationPreserved(varokhi, before);
    assertPublicLanguageProjections(varokhi, before, 90);
    assert.equal(
        contentHash(before.fm.data.words.slice(0, 90).map(({ concept, ...word }) => word)),
        "90b5aaaeaa2331b510bd81b602d470b3912d63b70cdc56bb5fdc2ddf14676c9e",
    );
    const { words: _words, fields, register, roman: _roman, ...data } = before.fm.data;
    const original = beforeEncodingMigration(varokhi.file, "cda3ead48").fm;
    assert.equal(
        contentHash({
            ...before.fm,
            data: { ...data, register: register.slice(0, original.data.register.length) },
        }),
        "801ac1d67b9d2d1f3ab010077b2308d200571cd15caa678a6be32eb0be9f804b",
    );
    assert.equal(
        contentHash(fields.slice(0, -1)),
        "e3bb9b85de9cdc104a58caa1ffd399a3c4362b6ee2a26484910a9deda412aba2",
    );
    assert.deepEqual(varokhi.fm.data.fields.at(-1), {
        name: "Everyday speech",
        holds: "Ordinary words and expressions for perception, feeling, bodily life, relationships, things, actions and conversation.",
    });
    const body = splitFrontmatter(before.raw).body.replace(
        /## Everyday speech\n[\s\S]*?(?=## Sample Phrases)/u,
        "",
    );
    assert.equal(
        contentHash(body),
        "7ca5e3b8bd4da8f6d35345c8eeb55182b37156109893f1bd1b33e18bf3bf3c4c",
    );
    assert(body.includes('"Eth shal."'));
});

test("Varokhi satisfies its own source, word, name and dictionary contracts", () => {
    assert.equal(varokhi.fm.data.family, undefined);
    assert.deepEqual(
        lintNote(varokhi, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(varokhi, { index: { notes: [varokhi, inventory] } }), []);
    assert.deepEqual(namesFindings(varokhi, BEING_LOOK_VOCABULARY), []);
    const dictionary = dictionaryAndTermRows(varokhiRecords).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-varokhlng",
    );
    assert.equal(dictionary.length, varokhiOrdinary.length);
    for (const w of varokhiOrdinary) {
        const row = dictionary.find((r) => r.name.normalize("NFC") === w.form.normalize("NFC"));
        assert(row, w.form);
        assert.equal(row.depth, 0, w.form);
        assert.equal(row.class, w.class, w.form);
        assert.deepEqual(
            row.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
    }
    const report = coreReport(varokhiRecords, { language: varokhi.fm.shortcode }).languages[0];
    assert.equal(report.total, expected.size);
    assert.equal(report.covered, expected.size);
});

test("new Varokhi words keep the ordinary forest palette and true phrase roles", () => {
    const defined = new Set(varokhiWords.map((w) => w.form));
    for (const w of varokhiWords.slice(90)) {
        assert.equal(w.form, w.form.trim(), w.form);
        for (const token of w.form.split(/\s+/u)) {
            assert(/^[a-z]+$/u.test(token), token);
            assert(!/[pqxz]|kh|gh|zh|dh/u.test(token), token);
            assert(!/^hn|^dv/u.test(token), token);
            let phonemes = token.replaceAll("th", "T").replaceAll("ch", "C");
            if (token === "shal") phonemes = "Sal"; // The original body attests this ordinary form.
            assert((phonemes.match(/^[^aeiouy]+/u)?.[0].length ?? 0) <= 2, token);
            assert(defined.has(token), `${w.form}: undefined ordinary constituent ${token}`);
        }
    }
    const body = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "body").map((c) => c.id),
    );
    const verbs = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "verbs").map((c) => c.id),
    );
    for (const w of varokhiWords)
        for (const id of [w.concept ?? []].flat()) {
            assert(glossary.has(parseWordClass(w.class).base), `${w.form}: nonordinary ${id}`);
            if (body.has(id)) assert.equal(parseWordClass(w.class).base, "n", `${w.form}: ${id}`);
            if (verbs.has(id)) assert.equal(parseWordClass(w.class).base, "v", `${w.form}: ${id}`);
        }
});

test("Varokhi distinguishes attributive my from belonging and locates quantity examples", () => {
    const mine = varokhiWords.find((w) => [w.concept ?? []].flat().includes("my"));
    assert.equal(mine.form, "melgud er wi");
    assert.equal(mine.class, "n");
    assert(varokhiWords.find((w) => w.form === "thum er wi").concept === "belong");
    for (const form of ["neora", "neri nivre"]) {
        const gloss = varokhiWords.find((w) => w.form === form).gloss;
        assert(gloss.includes("thum hewra"));
        assert(!gloss.includes("thum hera"));
    }
});

test("Varokhi publishes every actual citation and its essential meaning", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const section = lexicalSectionsFor(varokhiRecords).get("thalorna-note-skill-varokhlng");
    const printed = insertLexicalSections(splitFrontmatter(varokhi.raw).body, section).markdown;
    for (const w of varokhiOrdinary) {
        assert(printed.includes(`**${w.form}**`), w.form);
        for (const sense of [w.gloss].flat())
            assert(printed.toLowerCase().includes(sense.toLowerCase()), w.form);
    }
});

test("Varokhi uses its real Semaron face, configured wordbook and drawable glyphs", async () => {
    const { renderRuns } = await import("@heroiclands/package-build/engine/content-scripts");
    const { resolveScriptFonts } = await import("@heroiclands/package-build/engine/script-fonts");
    const { fontOutlines } = await import("@heroiclands/package-build/engine/font-outlines");
    const spelling = read(notePath("doc-elavsemaronenc"));
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
    const [key, configured] = Object.entries(config.languages).find(
        ([, s]) => s.note === `skill-${varokhi.fm.shortcode}`,
    );
    assert.equal(key, "varo");
    assert.equal(configured.tag, "art-x-varo");
    assert.equal(Object.hasOwn(varokhi.fm.data, "writtenIn"), false);
    const ctx = referenceContext({ ...config, rootDir: process.cwd() }, [
        ...varokhiRecords,
        record(spelling),
    ]);
    assert(ctx.wordBooks.has(key));
    assert(ctx.lexicons.has(key));
    const map = encodingReference("varo").encoding,
        face = resolveScriptFonts(process.cwd()).faces.get(map.font);
    const native = serializeLexicon(ctx.lexicons.get(key)),
        outlines = fontOutlines(face.file);
    function mapped(form) {
        const text = encodeWithLanguage(map, form, { font: face.slug, lexicon: native }).text;
        for (const char of text)
            if (!/\s/u.test(char)) {
                assert(face.draws.has(char.codePointAt(0)), `${form}: undeclared glyph`);
                assert(outlines.glyph(char.codePointAt(0))?.d, `${form}: no glyph outline`);
            }
        return text;
    }
    for (const w of varokhiOrdinary) {
        const result = renderRuns(`[${w.form}]{lang=${key} enc=${map.name}}`, ctx);
        assert.deepEqual(result.errors, [], w.form);
        assert(result.markdown.includes(mapped(w.form)), w.form);
        assert(result.markdown.includes(`lang=${configured.tag}`), w.form);
    }
    mapped("wrathun");
    const unknown = renderRuns(`[wrathun]{lang=${key} enc=${map.name}}`, ctx);
    assert.equal(unknown.errors.length, 1);
    assert.match(unknown.errors[0].message, /not a word of the `varo` lexicon/u);
});
