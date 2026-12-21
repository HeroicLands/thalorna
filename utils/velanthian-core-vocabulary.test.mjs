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
const note = read(notePath("skill-velanthlng")),
    inventory = read(notePath("doc-coreconcepts"));
const ordinary = new Set(WORD_CLASS_BASES.filter((c) => c.glossary).map((c) => c.token));
const expected = new Set(inventory.fm.data.concepts.map((c) => c.id));
const record = ({ fm, file }) => ({ ...fm, file, package: "thalorna", system: "note" });
const records = [note, inventory].map(record);
const words = note.fm.data.words;
const citations = words.filter((w) => ordinary.has(parseWordClass(w.class).base));
const joined = (parts) => parts.join("");
const ids = (w) => [w.concept ?? []].flat();
const OLD = 37;

test("Velanthian states data.core so the core report counts it", () => {
    assert.equal(note.fm.data.core, true);
});

test("Velanthian supplies an ordinary expression for every core concept", () => {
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

test("Velanthian keeps its established words and their meanings", () => {
    assert.equal(
        hash(words.slice(0, OLD).map(({ concept, ...w }) => w)),
        "24e174329ee1d3cfc4025fd3909dcefa87064c6cd472de74313b2851f206ab93",
    );
    const names = note.fm.data.fields.map((f) => f.name);
    for (const name of [
        "Princes, courts and retinues",
        "The Hosts and the frontier",
        "Grain and monastery",
        "River and trade",
        "The turn of the fields",
        "Greeting",
        "The black earth",
        "The eastern loans",
    ])
        assert(names.includes(name), name);
});

test("Velanthian new words keep their recorded forms, classes, glosses and pieces", () => {
    const NEWDIGEST = "bdd74760bdf00c5ec18f788a204aaadb5cc3cc298094ebd4b41f6d5ece0a5c7b";
    assert.equal(
        hash(words.slice(OLD).map((w) => [w.form, w.class, w.field, w.gloss, w.concept, w.built])),
        NEWDIGEST,
    );
});

test("Velanthian states each form once", () => {
    const seen = new Set();
    for (const { form } of words) {
        const key = form.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
        assert(!seen.has(key), key);
        seen.add(key);
    }
});

test("Velanthian words keep the palette", () => {
    const roman = new Set(note.fm.data.roman);
    for (const w of words.slice(OLD)) {
        assert.equal(w.form, w.form.trim(), w.form);
        for (const token of w.form.split(" ")) {
            for (const char of token) assert(roman.has(char), `${token}: ${char}`);
            assert(!/[fjqwx]|kh|th|dh|gh|ng/u.test(token), token);
            assert(/[aeiou]$|(?:d|k|l|n|r|sh|t|z|ch|v)$/u.test(token), token);
            assert(!/[aeiou]{2}/u.test(token), token);
            const shapes = token.replace(/zh|sh|ch/gu, "S");
            assert(!/[^aeiouy]{4}/u.test(shapes), token);
            const onset = shapes.match(/^[^aeiou]*/u)[0];
            assert(
                onset.length <= 1 ||
                    [
                        "br",
                        "dv",
                        "gr",
                        "kr",
                        "pr",
                        "sk",
                        "sl",
                        "st",
                        "sv",
                        "tv",
                        "vl",
                        "zv",
                    ].includes(onset),
                token,
            );
            assert(!/(?:ov|ich|avesh)$/u.test(token), token);
            assert(shapes.length <= 11, token);
        }
        if (w.built)
            assert.equal(
                w.form,
                w.form.includes(" ") ? w.built.join(" ") : joined(w.built),
                w.form,
            );
    }
});

test("Velanthian projects actual classes and meanings through the published dictionary", () => {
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
        (r) => r.language === "thalorna-note-skill-velanthlng",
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

test("Velanthian citations stay in its wordbook", async () => {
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
