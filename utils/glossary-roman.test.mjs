/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The common-word guard: a `common: true` glossary word that an italic span of
 * prose shows, alone or marked up, is a warning, and roman use, uncommon words,
 * italic phrases, titles, foreign-language spans, cited words, verse and
 * literature pass.
 * It reads the content index, and its command line exits 1 without one.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { check, forms, isCited, main } from "./glossary-roman.mjs";
import { culture, indexed, language, note, tree } from "./glossary-fixture.mjs";
import { CONTENT_DIR } from "./note-index.mjs";

const glossary = [
    { name: "jarl", definition: "A lord of a hold", common: true },
    { name: "huscarl", definition: "A sworn warrior", common: false },
];

const withBody = (body, subType) =>
    tree({
        "lang.md": language([]),
        "culture.md": culture(glossary),
        "a.md": note("anote", body, subType),
    });

const findingsOf = (body, subType) => check(indexed(withBody(body, subType))).findings;

test("an italic common word is a warning with its place", () => {
    const findings = findingsOf("The _jarl_ rides.\n\nShe met two *jarls* there.");
    assert.deepEqual(
        findings.map((f) => [f.file, f.line, f.column, f.severity]),
        [
            [`${CONTENT_DIR}/a.md`, 9, 5, "warning"],
            [`${CONTENT_DIR}/a.md`, 11, 13, "warning"],
        ],
    );
});

test("the same words in roman pass", () => {
    assert.equal(findingsOf("The jarl rides, and jarls follow.").length, 0);
});

test("an italic word that is not common passes", () => {
    assert.equal(findingsOf("The _huscarl_ and the _tob_ wait.").length, 0);
});

test("verse divs, literature, code and bold are not read", () => {
    const verse =
        "::: {.verse}\nThe _jarl_ rode.\n:::\n\n```\n_jarl_\n```\n\nA `_jarl_` and **jarl**.";
    assert.equal(findingsOf(verse).length, 0);
    assert.equal(findingsOf("The _jarl_ rides.", "literature").length, 0);
});

test("an inline verse quotation is not read, and the prose around it is", () => {
    const findings = findingsOf(
        "The _jarl_ heard the song: [The _jarl_ rode, [[lore-x|a]] _jarl_./]{.verse} The *jarl* wept.",
    );
    assert.deepEqual(
        findings.map((f) => f.column),
        [5, 81],
    );
    assert.equal(findingsOf("Sung: [The _jarl_ rode.]{.verse lang=demo}").length, 0);
});

test("a common word's declared plural is reported, from its dictionary word or its language's rule", () => {
    const root = tree({
        "lang.md": language([], {
            words: [
                { form: "gudi", class: "n", gloss: "a priest", plural: "gudar" },
                { form: "gudja", class: "n", gloss: "a priestess", plural: "gydjur" },
                { form: "velva", class: "n", gloss: "a seeress" },
            ],
            grammar: { plural: [{ ending: "a", becomes: "ur" }] },
        }),
        "culture.md": culture([
            { name: "gudi", definition: "A keeper of a hov's rites", common: true },
            { name: "gudja", common: true },
            { name: "velva", common: true },
            { name: "jarl", definition: "A lord of a hold", common: true },
        ]),
        "a.md": note(
            "anote",
            "The faith runs through the _gudar_ and _gydjur_ (priests and priestesses).\n\n" +
                "Beside the priesthood go the wandering _velvur_, and the _jarls_ heed them.\n\n" +
                "The gudar, the gydjur and the velvur pass in roman.",
        ),
    });
    const findings = check(indexed(root)).findings;
    assert.deepEqual(
        findings.map((f) => [f.line, f.column]),
        [
            [9, 28],
            [9, 40],
            [11, 40],
            [11, 58],
        ],
    );
    assert.match(findings[1].message, /"gydjur".*\(gudja\)/);
});

test("an italic phrase, title or foreign-language span that holds a common word passes", () => {
    assert.equal(
        findingsOf(
            "- _Hear the jarl:_ she speaks.\n- _Confront the Jarl._ He waits.\n" +
                "- _Rong jarl_ and _The Jarl's Office_ and _Zik jarl bep_.",
        ).length,
        0,
    );
    assert.equal(findingsOf("Hear the jarl: she speaks.").length, 0);
});

test("a single italic word is a warning beside punctuation and in its plural", () => {
    const findings = findingsOf("_Jarl._ and _jarls,_ and _jarl's_ and *jarl*:");
    assert.deepEqual(
        findings.map((f) => f.column),
        [1, 13, 26, 39],
    );
});

test("a cited word passes by its form: a hyphenated morpheme or a word named as a word", () => {
    assert.equal(
        findingsOf(
            "The name is _jarl-_, a giant, and _-jarl_, a lord. They refuse the word _jarl_; " +
                "the ending _jarls_ differs, as in _jarl_, such as _jarl_ or, for example, _jarl_.",
        ).length,
        0,
    );
    assert.equal(findingsOf("The Ten speak of _jarl_ and the word jarl.").length, 1);
    assert.equal(isCited("-blet", "and "), true);
    assert.equal(isCited("blet", "the word "), true);
    assert.equal(isCited("blet", "and "), false);
});

test("every accepted lead-in phrase exempts a cited word", () => {
    const phrases = [
        "the word",
        "the words",
        "the term",
        "the terms",
        "the name",
        "the names",
        "the ending",
        "the endings",
        "the suffix",
        "the prefix",
        "the stem",
        "the root",
        "the form",
        "the forms",
        "the particle",
        "the morpheme",
        "as in",
        "such as",
        "for example",
        "e.g.",
    ];
    for (const phrase of phrases) {
        assert.equal(isCited("jarl", `See ${phrase} `), true, phrase);
        assert.equal(findingsOf(`See ${phrase} _jarl_.`).length, 0, phrase);
    }
    assert.equal(findingsOf("See the lord _jarl_.").length, 1);
});

test("a lead-in phrase also lets a plain use through, an accepted tradeoff", () => {
    assert.equal(findingsOf("Lords such as _jarls_ rule.").length, 0);
});

test("trailing punctuation is stripped before the hyphen test", () => {
    assert.equal(isCited("jarl-,", "and "), true);
    assert.equal(isCited("jarl-.)", "and "), true);
    assert.equal(isCited("jarl.", "and "), false);
});

test("a marked-up italic word is read as it renders, and the same markup in roman passes", () => {
    const findings = findingsOf(
        '_[Jarl]{.name data-type="lore/custom"}_ and _[[lore-jarl|jarls]]_ ride. ' +
            '[Jarl]{.name data-type="lore/custom"} and [[lore-jarl|jarls]] follow.',
    );
    assert.deepEqual(
        findings.map((f) => [f.column, f.message.match(/^"([^"]+)"/)[1]]),
        [
            [1, "Jarl"],
            [45, "jarls"],
        ],
    );
});

test("a word inside another word, and the title of a work, pass", () => {
    assert.equal(findingsOf("The _jarlheim_ and _jarl-hall_ stand.").length, 0);
    assert.equal(
        findingsOf('She read _[The Jarl Rides]{.name data-type="lore/literature"}_.').length,
        0,
    );
});

test("forms are the word and its regular inflections", () => {
    assert.deepEqual(forms("Jarl"), ["jarl", "jarls", "jarles", "jarl's", "jarl’s"]);
    assert.ok(forms("city").includes("cities"));
});

test("the command line reads the index, and exits 1 without one", (t) => {
    const errors = [];
    t.mock.method(console, "error", (line) => errors.push(line));
    t.mock.method(console, "log", () => {});
    const root = withBody("The _jarl_ rides.");
    assert.equal(main([root]), 0);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /a\.md:9:5: warning: .*jarl/);
    assert.equal(main([root, "--strict"]), 1);

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), "glossary-"));
    errors.length = 0;
    assert.equal(main([empty]), 1);
    assert.match(errors[0], /cannot read the content index.*build:content-index/);
});
