/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import { LANGUAGE, check, languageLists, resolves } from "./kalihara-names.mjs";
import { continent, makeTree, note, removeTree } from "./kalihara-fixture.mjs";

const language = note({
    shortcode: "kalihrlng",
    name: "Kalihari Language",
    type: "skill",
    subType: "language",
    data: {
        words: [
            { form: "sul-", class: "stem", gloss: "stone" },
            { form: "vaan-", class: "stem", gloss: "whole" },
            { form: "thari-", class: "stem", gloss: "what came before" },
        ],
        names: {
            pattern: "{given} {lineage}",
            given: { female: ["Thaelani"], male: ["Ilumanei"] },
            lineage: ["Reiluvao", "Ithorinu"],
        },
        register: [
            { name: "Avoluthei", tongue: "kalihari" },
            { name: "Sul-vaan", tongue: "kalihari" },
            { name: "Cloud Goat", tongue: "translation" },
        ],
    },
});

const place = (name, shortcode = "aplace") =>
    note({
        shortcode,
        name,
        type: "place",
        subType: "feature",
        data: { parents: ["klhrcntnnt"] },
    });

const being = (full) =>
    note({
        shortcode: "abeing",
        name: full,
        type: "being",
        subType: "npc",
        data: { culture: "kaliharanclt" },
    });

const withTree = (files, run) => {
    const root = makeTree({ "continent.md": continent(), "language.md": language, ...files });
    try {
        run(root);
    } finally {
        removeTree(root);
    }
};

test("the language note is addressed by its type and shortcode", () => {
    assert.equal(LANGUAGE, "skill-kalihrlng");
});

test("the lists hold register names of the tongue, every given and lineage name, and word forms", () => {
    const lists = languageLists({
        data: { words: [{ form: "-nei" }], register: [], names: { given: ["A"], lineage: ["B"] } },
    });
    assert.deepEqual([...lists.names].sort(), ["a", "b"]);
    assert.deepEqual([...lists.forms], ["nei"]);
    const real = languageLists({
        data: {
            register: [
                { name: "Cloud Goat", tongue: "translation" },
                { name: "Avoluthei", tongue: "kalihari" },
            ],
        },
    });
    assert.deepEqual([...real.names], ["avoluthei"]);
});

test("a name resolves as a listed name, a given name with a lineage, or stems joined by hyphens", () => {
    const lists = languageLists({
        data: {
            words: [{ form: "sul-" }, { form: "vaan-" }],
            names: { given: ["Thaelani"], lineage: ["Reiluvao"] },
            register: [{ name: "Avoluthei", tongue: "kalihari" }],
        },
    });
    assert.ok(resolves("Avoluthei", lists));
    assert.ok(resolves("THAELANI Reiluvao", lists));
    assert.ok(resolves("Sul-vaan", lists));
    assert.ok(resolves("Sul-Avoluthei", lists));
    assert.ok(!resolves("Thaelani Marlowe", lists));
    assert.ok(!resolves("Sul-qux", lists));
    assert.ok(!resolves("Qux", lists));
});

test("names that resolve to the language note pass", () => {
    withTree(
        {
            "warm.md": place({ full: "The Warm", kali: { full: "Sul-vaan" } }, "warm"),
            "hero.md": being("Ilumanei Reiluvao"),
            "goat.md": place(
                { full: "Cloud Goat", kali: { full: "Avoluthei", aliases: ["Sul-vaan"] } },
                "goat",
            ),
        },
        (root) => {
            const { findings } = check({ root });
            assert.deepEqual(findings, []);
        },
    );
});

test("a Kalihari name in no list is found, with its position", () => {
    const text = place({ full: "The Warm", kali: { full: "Sul-qux" } });
    withTree({ "warm.md": text }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.ok(findings[0].file.endsWith("warm.md"));
        assert.match(findings[0].message, /"Sul-qux" in name\.kali/);
        const offset = text.indexOf("Sul-qux");
        const before = text.slice(0, offset);
        assert.equal(findings[0].line, before.split("\n").length);
        assert.equal(findings[0].column, offset - before.lastIndexOf("\n"));
    });
});

test("every form of a Kalihari name map is read: its full name, aliases and demonym", () => {
    const text = place({
        full: "The Warm",
        kali: { full: "Avoluthei", demonym: "Quxari", aliases: ["Sul-vaan", "Zzzz"] },
    });
    withTree({ "warm.md": text }, (root) => {
        const messages = check({ root }).findings.map((f) => f.message);
        assert.equal(messages.length, 2);
        assert.match(messages[0], /"Zzzz" in name\.kali/);
        assert.match(messages[1], /"Quxari" in name\.kali\.demonym/);
    });
});

test("a Kalihari name list is read as well as a map", () => {
    withTree({ "warm.md": place({ full: "The Warm", kali: ["Sul-vaan", "Sul-qux"] }) }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.match(findings[0].message, /"Sul-qux" in name\.kali/);
    });
});

test("a Kalihara being whose name is not a given name and lineage is found", () => {
    withTree({ "hero.md": being("Lysander Cross") }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.match(findings[0].message, /"Lysander Cross" in name\.full/);
    });
});

test("a note outside Kalihara is not read", () => {
    const elsewhere = note({
        shortcode: "elsewhere",
        name: { full: "Elsewhere", kali: { full: "Zzzz" } },
        type: "place",
        data: { parents: [] },
    });
    const person = note({
        shortcode: "someone",
        name: "Lysander Cross",
        type: "being",
        subType: "npc",
    });
    withTree({ "elsewhere.md": elsewhere, "someone.md": person }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("a tree with no Kalihari language note is a finding", () => {
    const root = makeTree({ "continent.md": continent() });
    try {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.match(findings[0].message, /skill-kalihrlng/);
    } finally {
        removeTree(root);
    }
});
