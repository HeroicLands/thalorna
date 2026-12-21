/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import { coreReport } from "@heroiclands/package-build/engine/core-report";
import { lintNote } from "@heroiclands/package-build/engine/frontmatter-lint";
import { checkLanguageWords } from "@heroiclands/package-build/engine/language-words";
import { ENGINE_NOTE_SCHEMAS } from "@heroiclands/package-build/engine/note-schemas";
import { NOTE_SCHEMAS } from "@heroiclands/package-build/sohl/note-schemas";
import { NOTE_VOCABULARY } from "@heroiclands/package-build/engine/note-vocabulary";
import { WORD_CLASS_BASES, parseWordClass } from "@heroiclands/package-build/engine/word-classes";
import { notePath } from "./note-index.mjs";
import { withPinnedFonts } from "./font-pin.mjs";

const read = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
};
const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
const hash = (o) => createHash("sha256").update(JSON.stringify(o)).digest("hex");
const note = read(notePath("skill-peshtarilng")),
    inventory = read(notePath("doc-coreconcepts"));
const ordinary = new Set(WORD_CLASS_BASES.filter((c) => c.glossary).map((c) => c.token));
const expected = new Set(inventory.fm.data.concepts.map((c) => c.id));
const record = ({ fm, file }) => ({ ...fm, file, package: "thalorna", system: "note" });
const records = [note, inventory].map(record);
const words = note.fm.data.words;
const citations = words.filter((w) => ordinary.has(parseWordClass(w.class).base));
const ids = (w) => [w.concept ?? []].flat();
const OLD = 65;
const OLDFIELDS = 6;
const section = (a, b) => {
    const i = note.raw.indexOf(a);
    return note.raw.slice(i, note.raw.slice(i).search(b) + i);
};
const DIGRAPHS = /sh|kh|dh|gh/gu;
const VOWELS = "aeiou";
const strip = (form) => form.replace(/^-|-$/gu, "");
const shape = (form) => strip(form).replace(DIGRAPHS, "C");
const joined = (parts) => {
    let out = "";
    for (const part of parts) {
        const bare = part.replace(/^-/u, "");

        out += bare;
    }
    return out;
};

test("Peshtari supplies an ordinary expression for every core concept", () => {
    const actual = new Set(citations.flatMap(ids));
    assert.equal(expected.size, 921);
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing ordinary expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown IDs",
    );
});

test("Peshtari keeps its established words and their meanings", () => {
    assert.equal(
        hash(words.slice(0, OLD).map(({ concept, ...w }) => w)),
        "3d0a39b187abbe38140666b3cb100a9a06ecbaf6eb16246d42e10bb694f7d789",
    );
    assert.equal(
        hash(note.fm.data.fields.slice(0, OLDFIELDS).map((f) => [f.name, f.holds])),
        "946364b43406d8d159d3ba28574fe4c576e28cd6d9e73e81fcf1c8e5aa9a0ca1",
    );
    assert.equal(
        hash(section("## How Peshtari sounds", /\n## How a Sentence Goes/u)),
        "317d3497c00727392731ac04e5a5575e1a7a68fd38a36fbf87a6eb0085b94e35",
    );
    assert.equal(
        hash(section("## Naming Traditions", /\n## (Words\n|Peshtari Lexicon)/u)),
        "3d5e67fae71a6099d5b236ec481df2f6f3bd9680ee61e081f5018948556a812e",
    );
    const names = note.fm.data.fields.map((f) => f.name);
    for (const name of [
        "Speech and the kept word",
        "Kin and clan",
        "Land and weather",
        "Herds and beasts",
        "Raid, war and the dead",
        "Common words",
    ])
        assert(names.includes(name), name);
});

test("Peshtari states each form once for each class", () => {
    const seen = new Set();
    for (const { form, class: cls } of words) {
        const key = form + "/" + cls;
        assert(!seen.has(key), key);
        seen.add(key);
    }
});

test("Peshtari words keep the palette", () => {
    const roman = new Set(note.fm.data.roman);
    for (const w of words.slice(OLD)) {
        assert.equal(w.form, w.form.trim(), w.form);
        for (const char of w.form) assert(roman.has(char), `${w.form}: ${char}`);
        const bare = strip(w.form);
        const g = shape(w.form);
        assert(!/[^aeiouCa-z]/u.test(g), w.form);
        assert(!/[^aeiou]{3}/u.test(g), w.form);
        assert(!/(.)\1/u.test(g) || w.built, w.form);
        assert(!/[pvwcfjqxyz]/u.test(bare), w.form);
        const open = g.match(/^[^aeiou]+/u)?.[0] ?? "";
        assert(
            open.length < 2 || ["br", "dr", "gr", "kr", "sk", "sl"].includes(bare.slice(0, 2)),
            w.form,
        );
        assert(/[aeiou]$|(k|g|d|n|l|r|s|m|b|t|sh|kh)$/u.test(bare), w.form);
        for (const pair of bare.match(/[aeiou]{2,}/gu) ?? [])
            assert(["ai", "ou"].includes(pair), w.form);
        const syllables = (bare.match(/ai|ou|uy|[aeiou]/gu) ?? []).length;
        assert(syllables <= 4, w.form);
        if (w.built) assert.equal(w.form, joined(w.built), w.form);
    }
});

test("Peshtari words are glossed with the class they carry", () => {
    for (const w of words.slice(OLD)) {
        const g = [w.gloss].flat().join(" ");
        if (w.class === "v") assert(/^to /u.test(g), w.form + ": " + g);
        else assert(!/^to [a-z]+$/u.test(g) || w.class === "part", w.form + ": " + g);
        assert(
            !/productive|forming|requesting|de veras|as the language permits/iu.test(g),
            w.form + ": " + g,
        );
        if (w.class === "adj") assert(!/^(a|an|the) /u.test(g), w.form + ": " + g);
        if (ids(w).some((i) => /^(none|dead|right-ethical|wrong-ethical)$/u.test(i)))
            assert(["pron", "adj", "call", "part"].includes(w.class), w.form);
        assert.notEqual(w.class === "n" && ids(w).includes("none"), true, w.form);
    }
});

test("Peshtari projects actual classes and meanings through the published dictionary", () => {
    assert.deepEqual(
        lintNote(note, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
            languages: Object.keys(config.languages),
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(note, { index: { notes: [note, inventory] } }), []);
    const dict = dictionaryAndTermRows(records).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-peshtarilng",
    );
    for (const w of citations) {
        const r = dict.find(
            (r) => r.name.normalize("NFC") === w.form.normalize("NFC") && r.class === w.class,
        );
        assert(r, w.form);
        assert.deepEqual(
            r.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
    }
    const report = coreReport(records, { language: note.fm.shortcode }).languages[0];
    assert.equal(report.total, 921);
    assert.equal(report.covered, 921);
});

test("Peshtari citations stay in its wordbook", async () => {
    const { runContext, renderRuns } =
        await import("@heroiclands/package-build/engine/content-scripts");
    const [key, setting] = Object.entries(config.languages).find(
        ([, v]) => v.note === "skill-" + note.fm.shortcode,
    );
    const ctx = runContext(withPinnedFonts(config), records);
    assert(ctx.wordBooks.has(key));
    for (const w of citations) {
        const result = renderRuns("[" + w.form + "]{lang=" + key + "}", ctx);
        assert.deepEqual(result.errors, [], w.form);
        assert(result.markdown.includes("lang=" + setting.tag), w.form);
    }
});
