/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The explained-word guard: a native word used in a note without an
 * explaining glossary entry in its culture is one finding on its first use, and
 * an entry with no definition is a finding.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { check } from "./glossary-explained.mjs";
import { CONTENT_DIR } from "./note-index.mjs";
import {
    affiliation,
    culture,
    indexed,
    language,
    note,
    parentLanguage,
    tree,
} from "./glossary-fixture.mjs";

const run = (glossary, ...bodies) =>
    check(
        indexed(
            tree({
                "lang.md": language(["Wulfrith", "Teyan Jenjai", "lurbek"]),
                "culture.md": culture(glossary),
                ...Object.fromEntries(bodies.map((b, i) => [`n${i}.md`, note(`note${i}`, b)])),
            }),
        ),
    );

test("a native word with no entry is one finding on its first use", () => {
    const { findings } = run(
        [],
        "Nothing here.",
        "First the wulfrith came.\n\nThe Wulfrith again.",
        "Wulfrith.",
    );
    assert.equal(findings.length, 1);
    const [f] = findings;
    assert.deepEqual(
        [f.file, f.line, f.column, f.severity, f.rule],
        [`${CONTENT_DIR}/n1.md`, 9, 11, "warning", "unexplained-word"],
    );
});

test("a phrase is found across its words", () => {
    const { findings } = run([], "They call it Teyan Jenjai.");
    assert.deepEqual(
        findings.map((f) => f.line),
        [9],
    );
    assert.match(findings[0].message, /Teyan Jenjai/);
});

test("an explaining entry clears the word, whatever its case", () => {
    const { findings } = run(
        [{ name: "wulfrith", definition: "The one who rides the wolf's ground" }],
        "The Wulfrith came.",
    );
    assert.equal(findings.length, 0);
});

test("a translation of a name is not a native word", () => {
    assert.equal(run([], "The Council met.").findings.length, 0);
});

test("a register name that states a kind is not an unexplained word", () => {
    const { findings } = check(
        indexed(
            tree({
                "lang.md": language([
                    { name: "Wulfrith", kind: "given" },
                    { name: "Teyan Jenjai", kind: "place" },
                    "lurbek",
                ]),
                "culture.md": culture([]),
                "n.md": note("prose", "The Wulfrith crossed the lurbek into Teyan Jenjai."),
            }),
        ),
    );
    assert.deepEqual(
        findings.map((f) => f.rule),
        ["unexplained-word"],
    );
    assert.match(findings[0].message, /lurbek/);
});

test("a register name of each kind that is neither a person nor a place is not an unexplained word", () => {
    for (const kind of ["body", "deity", "people", "work"]) {
        const { findings } = check(
            indexed(
                tree({
                    "lang.md": language([{ name: "Wulfrith", kind }, "lurbek"]),
                    "culture.md": culture([]),
                    "n.md": note("prose", "The Wulfrith crossed the lurbek."),
                }),
            ),
        );
        assert.deepEqual(
            findings.map((f) => f.message.match(/"([^"]+)"/)[1]),
            ["lurbek"],
            kind,
        );
    }
});

test("a word no note uses is not reported", () => {
    assert.equal(run([], "Nothing at all.").findings.length, 0);
});

test("an entry with no explanation is a finding on the entry", () => {
    const { findings } = run([{ name: "lurbek", definition: "  " }], "The lurbek stands.");
    const rules = findings.map((f) => f.rule).sort();
    assert.deepEqual(rules, ["empty-explanation", "unexplained-word"]);
    const entry = findings.find((f) => f.rule === "empty-explanation");
    assert.equal(entry.file, `${CONTENT_DIR}/culture.md`);
});

test("a clean tree reports nothing", () => {
    const { findings } = run(
        [
            { name: "Wulfrith", definition: "An outlaw" },
            { name: "Teyan Jenjai", definition: "The Nine Mountains" },
            { name: "lurbek", definition: "A bridge" },
        ],
        "The Wulfrith crossed the lurbek into Teyan Jenjai.",
    );
    assert.equal(findings.length, 0);
});

test("an entry showing a dictionary word's sense, its own or inherited, explains its word", () => {
    const { findings } = check(
        indexed(
            tree({
                "old.md": parentLanguage("demoold", [
                    { form: "lurbek", class: "n", gloss: "a bridge of stone" },
                ]),
                "lang.md": language(["Wulfrith", "lurbek"], {
                    family: "demoold",
                    words: [{ form: "wulfrith", class: "n", gloss: "an outlaw" }],
                }),
                "culture.md": culture([{ name: "wulfrith" }, { name: "lurbek" }]),
                "n.md": note("prose", "The Wulfrith crossed the lurbek."),
            }),
        ),
    );
    assert.deepEqual(findings, []);
});

test("an entry naming an office of an affiliation of its culture shows the office's sense", () => {
    const { findings } = check(
        indexed(
            tree({
                "lang.md": language([]),
                "culture.md": culture([{ name: "Hall-Warden" }]),
                "aff.md": affiliation({ "Hall-Warden": "The one who keeps the hall's doors" }),
            }),
        ),
    );
    assert.deepEqual(findings, []);
});

test("an entry with neither a definition nor a matching sense explains nothing", () => {
    const { findings } = check(
        indexed(
            tree({
                "lang.md": language(["lurbek"], {
                    words: [{ form: "wulfrith", class: "n", gloss: "an outlaw" }],
                }),
                "culture.md": culture([{ name: "lurbek" }]),
                "n.md": note("prose", "The lurbek stands."),
            }),
        ),
    );
    assert.deepEqual(findings.map((f) => f.rule).sort(), ["empty-explanation", "unexplained-word"]);
});

test("a word a culture of the language declares in its data.english table needs no entry", () => {
    const withEnglish = (english) => {
        const c = culture([]);
        c.fm.data.english = english;
        c.record.data.english = english;
        return check(
            indexed(
                tree({
                    "lang.md": language(["Wulfrith", "Teyan Jenjai", "lurbek"]),
                    "culture.md": c,
                    "n.md": note("prose", "The Wulfrith crossed the lurbek into Teyan Jenjai."),
                }),
            ),
        ).findings.map((f) => f.message.match(/"([^"]+)"/)[1]);
    };
    assert.deepEqual(withEnglish({ demonym: "wulfrith", land: "Teyan Jenjai" }), ["lurbek"]);
    assert.deepEqual(withEnglish({ demonym: "Wulfrith", reading: "lurbek" }), [
        "lurbek",
        "Teyan Jenjai",
    ]);
});

test("a word declared in the table of a culture of another language is still reported", () => {
    const other = culture([]);
    other.fm.shortcode = "otherclt";
    other.fm.data.lang = "other";
    other.record.shortcode = "otherclt";
    other.record.lang = "other";
    other.record.data.lang = "other";
    other.fm.data.english = other.record.data.english = { demonym: "Wulfrith" };
    const { findings } = check(
        indexed(
            tree({
                "lang.md": language(["Wulfrith"]),
                "culture.md": culture([]),
                "other.md": other,
                "n.md": note("prose", "The Wulfrith came."),
            }),
        ),
    );
    assert.equal(findings.length, 1);
});
