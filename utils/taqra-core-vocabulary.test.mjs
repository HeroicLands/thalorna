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
import { namesFindings } from "@heroiclands/package-build/engine/language-names";
import { ENGINE_NOTE_SCHEMAS } from "@heroiclands/package-build/engine/note-schemas";
import { NOTE_SCHEMAS } from "@heroiclands/package-build/sohl/note-schemas";
import {
    NOTE_VOCABULARY,
    BEING_LOOK_VOCABULARY,
} from "@heroiclands/package-build/engine/note-vocabulary";
import { WORD_CLASS_BASES, parseWordClass } from "@heroiclands/package-build/engine/word-classes";
import { notePath } from "./note-index.mjs";
import { withPinnedFonts } from "./font-pin.mjs";

const read = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
};
const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
const hash = (o) => createHash("sha256").update(JSON.stringify(o)).digest("hex");
const note = read(notePath("skill-taqralng")),
    inventory = read(notePath("doc-coreconcepts"));
const ordinary = new Set(WORD_CLASS_BASES.filter((c) => c.glossary).map((c) => c.token));
const expected = new Set(inventory.fm.data.concepts.map((c) => c.id));
const record = ({ fm, file }) => ({ ...fm, file, package: "thalorna", system: "note" });
const records = [note, inventory].map(record);
const words = note.fm.data.words;
const citations = words.filter((w) => ordinary.has(parseWordClass(w.class).base));
const ids = (w) => [w.concept ?? []].flat();
const OLD = 48;
const OLDFIELDS = 5;
const section = (a, b) => {
    const i = note.raw.indexOf(a);
    return note.raw.slice(i, note.raw.slice(i).search(b) + i);
};
const DIGRAPHS = /ch/gu;
const VOWELS = "aiu";
const strip = (form) => form.replace(/^-|-$/gu, "");
const shape = (form) => strip(form).replace(DIGRAPHS, "C");
const joined = (parts) => {
    let out = "";
    for (const part of parts) {
        const bare = part.replace(/^-/u, "");
        if (out && VOWELS.includes(out.at(-1)) && VOWELS.includes(bare[0])) out = out.slice(0, -1);
        out += bare;
    }
    return out;
};

test("Taqra supplies an ordinary expression for every core concept", () => {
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

test("Taqra keeps its established words and their meanings", () => {
    assert.equal(
        hash(words.slice(0, OLD).map(({ concept, ...w }) => w)),
        "295ac2f2f62a24e01e6f19e59030264d9e3d20567d99fd0ed76c6e5245dac37a",
    );
    assert.equal(
        hash(note.fm.data.fields.slice(0, OLDFIELDS).map((f) => [f.name, f.holds])),
        "b83aa8aa29d2009af7a6b4fbd71489e32fd5c9297ff2cc4b6d09deacd307bdba",
    );
    assert.equal(
        hash(section("## How Taqra sounds", /\n## How a Sentence Goes/u)),
        "2eda1a80225ee05bed167bb80723446bed59cbfd2fd7973bca1e2e319b1c0e63",
    );
    assert.equal(
        hash(section("## Naming Traditions", /\n## (Words\n|Taqra Lexicon)/u)),
        "a382d1390c02bc9d1bac6996f5405c5e8b15ccb0aa07cadbb5d1c287e01aaeaf",
    );
    const names = note.fm.data.fields.map((f) => f.name);
    for (const name of [
        "The house",
        "The body",
        "Speech and the cut",
        "The world outside",
        "Common words",
    ])
        assert(names.includes(name), name);
});

test("Taqra states each form once for each class", () => {
    const seen = new Set();
    for (const { form, class: cls } of words) {
        const key = form + "/" + cls;
        assert(!seen.has(key), key);
        seen.add(key);
    }
});

test("Taqra words keep the palette", () => {
    const roman = new Set(note.fm.data.roman);
    for (const w of words.slice(OLD)) {
        assert.equal(w.form, w.form.trim(), w.form);
        for (const char of w.form) assert(roman.has(char), `${w.form}: ${char}`);
        const bare = strip(w.form);
        const g = shape(w.form);
        assert(!/[^aiuCa-z]/u.test(g), w.form);
        assert(!/[^aiu]{3}/u.test(g), w.form);
        assert(!/(.)\1/u.test(g) || w.built, w.form);
        assert(!/[eosfvbdgjzx]/u.test(bare), w.form);
        assert(!/^[^aiu]{2}/u.test(g), w.form);
        assert(/[aiu]$|[kqnrw]$|uy$/u.test(bare), w.form);
        for (const pair of bare.match(/[aiu]{2,}/gu) ?? []) assert(pair === "ai", w.form);
        assert(!/iu|ui|au|ia|ua|ii|uu|aa/u.test(bare), w.form);
        const syllables = (bare.match(/ai|ou|uy|[aeiou]/gu) ?? []).length;
        assert(syllables <= 4, w.form);
        if (w.built) assert.equal(w.form, joined(w.built), w.form);
    }
});

test("Taqra verbs end in -ai and k leads the consonants, with q and r next", () => {
    for (const w of words) if (w.class === "v") assert(w.form.endsWith("ai"), w.form);
    const count = {};
    for (const w of words)
        for (const c of w.form.replace(/ch/gu, "C").match(/[^aiu-]/gu) ?? [])
            count[c] = (count[c] ?? 0) + 1;
    const rest = Object.entries(count).filter(([c]) => !["k", "q", "r"].includes(c));
    assert(count.k > count.q && count.k > count.r);
    for (const [c, n] of rest) assert(count.q > n && count.r > n, c);
});

test("Taqra words are glossed with the class they carry", () => {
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

test("Taqra projects actual classes and meanings through the published dictionary", () => {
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
    assert.deepEqual(namesFindings(note, BEING_LOOK_VOCABULARY), []);
    const dict = dictionaryAndTermRows(records).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-taqralng",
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

test("Taqra citations stay in its wordbook", async () => {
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
