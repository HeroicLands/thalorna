/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import { createExceptionGuard } from "@heroiclands/package-build/engine/exception-run";
import { GREEK_NAMES, IN_WORLD, findEarthNames, scan, waiverFor } from "./earth-names.mjs";

/** The rules the `earth-names` guard owns. */
const RULES = ["proper-name", "greek-name", "common-tongue", "common-calendar", "reader-language"];

/** The `earth-names` exception guard of a configuration declaring `exceptions`. */
const guardWith = (exceptions = []) =>
    createExceptionGuard({
        name: "earth-names",
        config: {
            contentPackage: "thalorna",
            guards: {
                "earth-names": RULES.map((rule) => ({
                    code: `earth-names.${rule}`,
                    description: rule,
                })),
            },
            exceptions,
        },
    });

const ANALOGS = "thalorna-note-doc-analogs";
const GUIDE = "thalorna-note-doc-guide";

test("an Earth name is found, with its column", () => {
    assert.deepEqual(findEarthNames("a.md", "ok\nas in Scottish loch"), [
        'a.md:2:7: error: "Scottish" is an Earth proper name [earth-names.proper-name]',
    ]);
    assert.equal(findEarthNames("a.md", "as in English").length, 1);
    assert.equal(findEarthNames("a.md", "the Common tongue calls it").length, 1);
    assert.equal(findEarthNames("a.md", "a Common-tongue name").length, 1);
    assert.equal(findEarthNames("a.md", "dated in the Common Calendar").length, 1);
    assert.equal(findEarthNames("a.md", "the common calendar calls it").length, 1);
    assert.equal(findEarthNames("a.md", "Latin letters, and Tolkien").length, 2);
    assert.equal(findEarthNames("a.md", "from France to Japan").length, 2);
    assert.equal(findEarthNames("a.md", "speaking Norwegian").length, 1);
});

test("each finding ends with the code of the rule it breaks", () => {
    const codeOf = (text) =>
        findEarthNames("a.md", text).map((f) => /\[(earth-names\.[a-z-]+)\]$/.exec(f)?.[1]);
    assert.deepEqual(codeOf("as in Scottish"), ["earth-names.proper-name"]);
    assert.deepEqual(codeOf("Lord Vasilis"), ["earth-names.greek-name"]);
    assert.deepEqual(codeOf("the Common tongue"), ["earth-names.common-tongue"]);
    assert.deepEqual(codeOf("the common calendar"), ["earth-names.common-calendar"]);
    assert.deepEqual(codeOf("# terran_analog: latin"), ["earth-names.reader-language"]);
});

test("a language or country name in running text names Earth", () => {
    for (const text of ["speaking Polish", "the Ewe language", "from Poland"])
        assert.equal(findEarthNames("a.md", text).length, 1, text);
});

test("the founder of an Earth faith is found under each of his names", () => {
    assert.deepEqual(findEarthNames("a.md", "the month of Zarathustra"), [
        'a.md:1:14: error: "Zarathustra" is an Earth proper name [earth-names.proper-name]',
    ]);
    assert.equal(findEarthNames("a.md", "Zoroaster and Zarathushtra").length, 2);
});

test("the Earth weekday names are found", () => {
    assert.deepEqual(findEarthNames("a.md", "on an ordinary Tuesday"), [
        'a.md:1:16: error: "Tuesday" is an Earth proper name [earth-names.proper-name]',
    ]);
    for (const day of ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]) {
        assert.equal(findEarthNames("a.md", `the ${day} market`).length, 1, day);
    }
    assert.equal(findEarthNames("a.md", "tuesdays and sundayish").length, 0);
});

test("whole words and in-world vocabulary pass", () => {
    assert.equal(findEarthNames("a.md", "englishman").length, 0);
    assert.equal(findEarthNames("a.md", "the common tongue of an empire").length, 0);
    assert.equal(findEarthNames("a.md", "the romans in lower case").length, 0);
    assert.equal(findEarthNames("a.md", "Romanization of the Frankish").length, 0);
});

test("a terran_analog comment line may name Earth", () => {
    assert.deepEqual(findEarthNames("a.md", "# terran_analog: Rome, Norse"), []);
    assert.equal(findEarthNames("a.md", "Rome").length, 1);
});

test("an exceptions entry waives its own rule in the note it addresses", () => {
    const guard = guardWith([
        { rule: "earth-names.proper-name", address: "doc-analogs", reason: "x" },
    ]);
    guard.registerNotes([ANALOGS, GUIDE]);
    const analogs = waiverFor(guard, ANALOGS);
    assert.deepEqual(findEarthNames("a.md", "Rome", undefined, analogs), []);
    assert.equal(findEarthNames("a.md", "French", undefined, analogs).length, 1);
    assert.equal(findEarthNames("a.md", "Lord Vasilis", undefined, analogs).length, 1);
    assert.equal(findEarthNames("a.md", "Rome", undefined, waiverFor(guard, GUIDE)).length, 1);
    assert.equal(findEarthNames("a.md", "Rome", undefined, waiverFor(guard, undefined)).length, 1);
});

test("the reader's languages are refused on a terran_analog line and where no entry waives them", () => {
    assert.equal(findEarthNames("a.md", "# terran_analog: the Latin of Rome").length, 1);
    assert.equal(findEarthNames("a.md", "# terran_analog: latin").length, 1);
    assert.deepEqual(findEarthNames("a.md", "# terran_analog: Japan"), []);
    const guard = guardWith([
        { rule: "earth-names.proper-name", address: "doc-guide", reason: "x" },
        { rule: "earth-names.reader-language", address: "doc-guide", reason: "x" },
    ]);
    guard.registerNotes([GUIDE]);
    assert.deepEqual(
        findEarthNames("a.md", "English, Roman and Scottish", undefined, waiverFor(guard, GUIDE)),
        [],
    );
    assert.equal(findEarthNames("a.md", "English").length, 1);
});

test("the guard audits an entry that suppresses nothing and one that matches no note", async () => {
    const guard = guardWith([
        { rule: "earth-names.greek-name", address: "doc-analogs", reason: "x" },
        { rule: "earth-names.proper-name", address: "doc-nowhere", reason: "x" },
    ]);
    guard.registerNotes([ANALOGS]);
    assert.equal(findEarthNames("a.md", "Rome", undefined, waiverFor(guard, ANALOGS)).length, 1);
    const { findings } = await guard.finish();
    assert.deepEqual(findings.map((f) => f.rule).sort(), [
        "config.exception-unmatched",
        "config.exception-unused",
    ]);
});

test("the data.english key passes and the word elsewhere is still refused", () => {
    // A note opens on frontmatter; without it the file reads as a guide.
    const asNote = (yaml, body = "") => `---\n${yaml}---\n${body}`;
    const note = 'data:\n  english: {demonym: "Aelendan", reading: "ay-LEN-dun"}\n';
    assert.deepEqual(findEarthNames("a.md", asNote(note)), []);
    assert.deepEqual(
        findEarthNames("a.md", asNote("data:\n  english:\n    demonym: Aelendan\n")),
        [],
    );
    assert.equal(
        findEarthNames("a.md", asNote(note, "The English rendering is rhymed.")).length,
        1,
    );
    assert.equal(
        findEarthNames("a.md", asNote("data:\n  english: {demonym: English}\n")).length,
        1,
    );
    assert.equal(findEarthNames("a.md", asNote("data:\n    english: x\n")).length, 1);
});

test("a note that opens on a byte-order mark or blank lines is still a note, not a guide", () => {
    const yaml = "data:\n  english: {demonym: English}\n";
    const note = `---\n${yaml}---\n`;
    assert.equal(findEarthNames("a.md", note).length, 1);
    for (const prefix of ["\uFEFF", "\n", "\r\n\r\n", "\uFEFF\n\n"]) {
        assert.equal(
            findEarthNames("a.md", prefix + note).length,
            1,
            `a note after ${JSON.stringify(prefix)} refuses its English demonym`,
        );
    }
    // A guide has no frontmatter at all, so it stays exempt after a byte-order mark too.
    const block = "data:\n  english: # the English name of its people\n    demonym: English\n";
    assert.deepEqual(findEarthNames("README-guide.md", "\uFEFF" + block), []);
    assert.deepEqual(findEarthNames("README-guide.md", "\n" + block), []);
});

test("the data.english key passes in a flow-style data map", () => {
    assert.deepEqual(findEarthNames("a.md", 'data: {english: {demonym: "Goblin"}}'), []);
    assert.deepEqual(
        findEarthNames("a.md", 'data: {packFolder: ankaris, english: {demonym: "Pelwar"}}'),
        [],
    );
    assert.equal(findEarthNames("a.md", "data: {english: {demonym: English}}").length, 1);
    assert.equal(findEarthNames("a.md", "data: {names: {english: x}}").length, 1);
    assert.equal(findEarthNames("a.md", "info: {english: x}").length, 1);
});

test("a guide's english block may describe its own fields, and a note's may not", () => {
    const block = [
        "data:",
        "  english: # the English name of its people",
        '    demonym: "" # English word for one of the people',
        "  epithet: null",
        "",
    ].join("\n");
    assert.deepEqual(findEarthNames("README-guide.md", block), []);
    assert.equal(findEarthNames("a.md", `---\n${block}---\n`).length, 2);
    assert.equal(findEarthNames("a.yaml", block).length, 2);
    assert.equal(findEarthNames("README-guide.md", block + "an English word").length, 1);
});

test("Earth-Greek given and place names are found, accented or not", () => {
    assert.deepEqual(findEarthNames("a.md", "ok\nLord Commander Vasilis holds it"), [
        'a.md:2:16: error: "Vasilis" is an Earth-Greek name [earth-names.greek-name]',
    ]);
    assert.equal(findEarthNames("a.md", "the scribe-houses of Temnos and Kephala").length, 2);
    assert.equal(findEarthNames("a.md", "Stávros and Anastásios").length, 2);
    assert.equal(findEarthNames("a.md", "Phótios, Fótios and Eufrasía").length, 3);
    assert.equal(findEarthNames("a.md", "Melissêna the Elder").length, 1);
    assert.equal(findEarthNames("a.md", "Fótianos Hodíkot and Grégoras").length, 2);
    assert.equal(findEarthNames("a.md", "Efthymiópoulos, Ángelides and Patrikîos").length, 3);
});

test("Earth-Greek names match whole words only, and the setting's own forms pass", () => {
    assert.equal(findEarthNames("a.md", "Stavrazul and Anastazâde").length, 0);
    assert.equal(findEarthNames("a.md", "Basilkâr, Chrysandáhr and Nikómarzân").length, 0);
    assert.equal(findEarthNames("a.md", "Vasilisk").length, 0);
});

test("the Earth-Greek list is plain, unaccented and free of duplicates", () => {
    assert.equal(new Set(GREEK_NAMES).size, GREEK_NAMES.length);
    for (const name of GREEK_NAMES) {
        assert.equal(name, name.normalize("NFD").replace(/\p{M}/gu, ""), `${name} is accented`);
        assert.match(name, /^[A-Z][a-z]+$/, `${name} is not a single capitalised word`);
    }
});

test("every in-world name carries a reason", () => {
    for (const [name, why] of Object.entries(IN_WORLD)) {
        assert.ok(why.trim().length > 0, `${name} needs a one-line reason`);
    }
});

test("no note, README or lexicon data file names Earth, and every entry waives a finding", async () => {
    const guard = createExceptionGuard({ name: "earth-names" });
    assert.deepEqual(scan(guard), []);
    assert.deepEqual((await guard.finish()).findings, []);
});

test("a retired entry's form is read past and its replacement is checked", () => {
    const note = [
        "---",
        "data:",
        "  retired:",
        "    - {form: Scottish, instead: Scottish, why: x}",
        "    - form: Scottish",
        "      instead: Fine",
        "  words: []",
        "  other: Scottish",
        "---",
    ].join("\n");
    assert.deepEqual(
        findEarthNames("a.md", note).map((f) => f.split(": error")[0]),
        ["a.md:4:33", "a.md:8:10"],
    );
});

test("an encoding note's glyph mappings and rules are read past", () => {
    const text = [
        "---",
        "data:",
        "  mappings:",
        "    Babylon: PELANNE",
        "  rules:",
        "    normalization: NFC",
        "---",
        "Babylon is named in prose.",
    ].join("\n");
    const found = findEarthNames("X.md", text);
    assert.equal(found.length, 1);
    assert.match(found[0], /:8:1: error: "Babylon"/);
});

test("encoding prose admits the Roman writing label without exempting Earth references", () => {
    const source = [
        "---",
        "type: doc",
        "data:",
        "  language: vyl",
        "  font: semaron-kuriale",
        "  mappings: {a: ANKRON_MIN}",
        "  rules: {normalization: NFC, matching: longest-first}",
        "---",
        "Roman word spaces are retained. Roman punctuation follows shared controls. The Roman emperor visited Babylon.",
    ].join("\n");
    const findings = findEarthNames("Example.md", source);
    assert.equal(findings.length, 2);
    assert(findings.some((finding) => finding.includes('"Roman"')));
    assert(findings.some((finding) => finding.includes('"Babylon"')));
});

test("malformed encoding frontmatter does not exempt ordinary Earth references", () => {
    const source = "---\ntype: doc\ndata:\n  mappings: [\n---\nThe Roman emperor visited Babylon.";
    const findings = findEarthNames("Broken.md", source);
    assert(findings.some((finding) => finding.includes('"Roman"')));
    assert(findings.some((finding) => finding.includes('"Babylon"')));
});
