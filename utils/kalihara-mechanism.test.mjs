/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import { VOCABULARY, check } from "./kalihara-mechanism.mjs";
import { continent, makeTree, note, removeTree } from "./kalihara-fixture.mjs";

const withTree = (files, run) => {
    const root = makeTree(files);
    try {
        run(root);
    } finally {
        removeTree(root);
    }
};

const work = (body, tags = ["ithari-work"]) =>
    note({
        shortcode: "sulvaan",
        name: "The Warm",
        type: "place",
        subType: "structure",
        tags,
        data: { parents: ["klhrcntnnt"] },
        body,
    });

test("notes in scope that state effects only pass", () => {
    withTree(
        {
            "continent.md": continent(),
            "warm.md": work(
                "The stone is warm, and the ring's peaks have not erupted in the whole of the record.",
            ),
            // Out of scope: not Kalihara's, not tagged, not the scenario.
            "mills.md": note({
                shortcode: "mills",
                name: "Mills",
                type: "lore",
                body: "A machine in a field, driven by an engine.",
            }),
        },
        (root) => {
            assert.deepEqual(check({ root }).findings, []);
        },
    );
});

test("every word of the vocabulary is found in a Kalihara place", () => {
    const words = [
        "energy",
        "fields",
        "power source",
        "machinery",
        "engineering",
        "resonance",
        "frequencies",
        "circuit",
        "technology",
        "devices",
    ];
    assert.equal(words.length, VOCABULARY.length);
    withTree({ "continent.md": continent(), "warm.md": work(`${words.join(", ")}.`) }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, words.length);
        assert.ok(findings.every((f) => f.file.endsWith("warm.md")));
    });
});

test("a note tagged as an inherited work is read wherever it stands", () => {
    const rod = note({
        shortcode: "warmsrod",
        name: "The Warm's Rod",
        type: "lore",
        tags: ["kaan-sul"],
        body: "It hums with energy.",
    });
    withTree({ "continent.md": continent(), "rod.md": rod }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.match(findings[0].message, /"energy"/);
    });
});

test("a Kalihara item is read whatever else it is tagged", () => {
    const mattock = note({
        shortcode: "terracemattock",
        name: "A Terrace Mattock",
        type: "miscgear",
        tags: ["kalihara"],
        body: "A field tool.",
    });
    const other = note({
        shortcode: "othertool",
        name: "Another Tool",
        type: "miscgear",
        body: "A field tool.",
    });
    withTree({ "continent.md": continent(), "mattock.md": mattock, "other.md": other }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.ok(findings[0].file.endsWith("mattock.md"));
    });
});

test("a Kalihara lore note that carries no work tag is out of scope", () => {
    const lore = note({
        shortcode: "klhrlore",
        name: "A Custom",
        type: "lore",
        tags: ["kalihara"],
        body: "A field is tended in common.",
    });
    withTree({ "continent.md": continent(), "lore.md": lore }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("the scenario is read, and the finding carries its position", () => {
    const text = note({
        shortcode: "klhrdvntrs",
        name: "Kalihara Adventures",
        type: "scenario",
        subType: "adventure",
        body: "the lost power-source",
    });
    withTree({ "continent.md": continent(), "scenario.md": text }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        const offset = text.indexOf("power-source");
        const before = text.slice(0, offset);
        assert.equal(findings[0].line, before.split("\n").length);
        assert.equal(findings[0].column, offset - before.lastIndexOf("\n"));
    });
});

test("a word inside a longer word is not found", () => {
    withTree(
        { "continent.md": continent(), "warm.md": work("A fieldstone and a deviceless ring.") },
        (root) => {
            assert.deepEqual(check({ root }).findings, []);
        },
    );
});
