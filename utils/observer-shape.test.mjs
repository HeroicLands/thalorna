/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { CONTENT_DIR } from "./note-index.mjs";
import { findDeterminedObservers, findObservers, scan, scanWarnings } from "./observer-shape.mjs";

const found = (text) => findObservers("a.md", text);

test("a person appended to a fact is found, with its column", () => {
    assert.deepEqual(
        found("The wall is old.\nThe gate is shut, and a Nordman will tell you it never opens."),
        [
            'a.md:2:17: error: ", and a Nordman will tell" appends an invented observer; stop at the fact or make the consequence the subject',
        ],
    );
});

test("each variant of the shape is found", () => {
    assert.equal(
        found("Salt is cheap here, and a Provenzian would correct a foreigner on the point.")
            .length,
        1,
    );
    assert.equal(found("The seal is cut deep—and a clerk would notice at once.").length, 1);
    assert.equal(found("The stone is cold; and an old miner can tell it by the sound.").length, 1);
    assert.equal(
        found(
            "Only a custodian has one, and anyone who has handled a work knows at a touch what it is.",
        ).length,
        1,
    );
    assert.equal(found("The hall is old, and anyone who looks closely can see it.").length, 1);
    assert.equal(
        found("The road bends twice, and you will find the ford below the second bend.").length,
        1,
    );
    assert.equal(found("The road bends twice—and you would notice the ford.").length, 1);
    assert.equal(found("The road bends twice, and you could discover the ford.").length, 1);
    assert.equal(
        found("It is a scribe's answer, and anyone who has sat the course knows it.").length,
        1,
    );
    assert.equal(
        found("They differ, and a herder and a fisher would never mistake each other.").length,
        1,
    );
});

test("a hazard, a capacity or a list of people passes", () => {
    assert.deepEqual(
        found("The open sand kills fast, and a windstorm can bury a camp in minutes."),
        [],
    );
    assert.deepEqual(
        found(
            "An auditor can read a record, and a craftsperson can tell when a repair conceals damage.",
        ),
        [],
    );
    assert.deepEqual(
        found("It serves rogues, scouts, and anyone who needs a moment of concealment."),
        [],
    );
    assert.deepEqual(
        found("A daughter who can read a ledger is worth more, and a son who cannot is not."),
        [],
    );
    assert.deepEqual(
        found("The mistress says them, and anyone with two hands says the fifth."),
        [],
    );
    assert.deepEqual(found("The cave is dark, and you can see the wall through it."), []);
    assert.deepEqual(found("It outruns a horse, and a kick can kill a lion."), []);
});

test("a determiner other than a/an is a warning, never an error", () => {
    const shapes = [
        "The trees fruit better under her care, and the village will say so before they say anything else about her.",
        "She is the best reckoner in the highlands, and the college in Chendrapur would say so.",
        "The road bends for a plain it passes at a distance, and every carter can say why.",
        "The seal is cut deep; and each clerk would notice at once.",
        "The coin is clipped—and any changer will spot it.",
    ];
    for (const shape of shapes) {
        assert.deepEqual(found(shape), []);
        const warnings = findDeterminedObservers("a.md", shape);
        assert.equal(warnings.length, 1, shape);
        assert.match(warnings[0], /^a\.md:1:\d+: warning: /);
    }
});

test("an attributed speaker, a capacity or a hazard after a determiner passes", () => {
    const passing = [
        "A caravan scout on the southern routes will tell you the Wagalu are the band whose grudge is personal.",
        "A Gar-Hálzi Lem-Halzi would tell you why it works:",
        "A companion will tell you about the weather, the trade and the founder's patience with fools.",
        "The junior scribe who meets you at the gate of the Rajavali Library will tell you the shape of it.",
        "A fisherman here will tell you the bargain is a fair one.",
        "It posts a knight of the Shifting Shadow, and you will not see him.",
        "The flood is late, and the river can bury a field in a night.",
        "The guild keeps the scales, and the master can tell when a weight is light.",
        'He says, "The gate is shut, and the warden will say why."',
    ];
    for (const shape of passing) {
        assert.deepEqual(findDeterminedObservers("a.md", shape), [], shape);
        assert.deepEqual(found(shape), [], shape);
    }
});

test("a speaker's words inside quotation marks pass", () => {
    assert.deepEqual(
        found(
            'He says, "The Senate lists the range as imperial, and you will find the stones at the passes."',
        ),
        [],
    );
    assert.deepEqual(found("She says, “The wall is old, and a Nordman will tell you so.”"), []);
    assert.equal(found('"Fine," he says, and a Nordman will tell you otherwise.').length, 1);
});

test("frontmatter, code fences and verse divs are not read", () => {
    const shape = "The wall is old, and a Nordman will tell you so.";
    assert.deepEqual(found(`---\ndescription: ${shape}\n---\nplain`), []);
    assert.deepEqual(found("::: {.verse form=praise}\n" + shape + "\n:::\nplain"), []);
    assert.deepEqual(found(":::verse {form=praise}\n" + shape + "\n:::\nplain"), []);
    assert.deepEqual(found("```text\n" + shape + "\n```\nplain"), []);
    assert.deepEqual(found("~~~\n" + shape + "\n~~~\nplain"), []);
    assert.deepEqual(found("---\ntitle: x\n---\n::: {.verse}\n" + shape + "\n:::\n"), []);
    assert.deepEqual(
        found("::: {.verse}\nverse\n:::\n" + shape).map((f) => f.split(": ")[0]),
        ["a.md:4:16"],
    );
});

test("only notes are scanned, so a file without a note's frontmatter is not read", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "observer-shape-"));
    try {
        const dir = path.join(root, CONTENT_DIR);
        fs.mkdirSync(dir, { recursive: true });
        const shape = "It is filler, and a Nordman will tell you so.";
        fs.writeFileSync(
            path.join(dir, "README-guide.md"),
            `# Writing Thalorna's gazetteer notes\n\n${shape}\n`,
        );
        fs.writeFileSync(path.join(dir, "Untyped.md"), `---\ntitle: x\n---\n\n${shape}\n`);
        fs.writeFileSync(
            path.join(dir, "Wall.md"),
            `---\ntype: place\nshortcode: wall\n---\n\n${shape}\n`,
        );
        fs.writeFileSync(
            path.join(dir, "Gate.md"),
            "---\ntype: place\nshortcode: gate\n---\n\nThe gate is shut, and every warden can say why.\n",
        );
        const wall = path.join(dir, "Wall.md");
        assert.deepEqual(
            scan(root).map((f) => f.split(": ")[0]),
            [`${wall}:6:13`],
        );
        assert.deepEqual(
            scanWarnings(root).map((f) => f.split(": ")[0]),
            [`${path.join(dir, "Gate.md")}:6:17`],
        );
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test("no note appends an invented observer", () => {
    assert.deepEqual(scan(), []);
});
