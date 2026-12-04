/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import { PATTERNS, USAGE, check, isNegated } from "./kalihara-contradictions.mjs";
import { continent, makeTree, note, removeTree } from "./kalihara-fixture.mjs";
import { runCli } from "./kalihara-notes.mjs";

// One sentence per pattern, each matching that pattern and no other.
const EXAMPLES = {
    distance: "Kalihara lies one hundred leagues west of the mainland.",
    crossing: "The run takes three to four weeks downwind.",
    westernmost: "It is the westernmost land of the world.",
    south: "It lies south of the known world.",
    islands: "The Kaliharan islands are many.",
    climate: "A tropical-and-temperate island.",
    itharan: "The Itharan people.",
    confederation: "The Kalihara Confederation rules.",
    scripts: "They use five different writing systems.",
    church: "The Institutional Church tends the works.",
    arsenal: "The island keeps an arsenal at the port.",
    conquest: "Kalihara once waged a war of conquest.",
};

// A note elsewhere, writing the ordinary-English phrases about somewhere else.
const elsewhere = note({
    shortcode: "vylaria",
    name: "Vylaria",
    type: "place",
    subType: "region",
    data: { parents: [] },
    body: "The westernmost province keeps the imperial Arsenal, and the Institutional Church blessed a campaign of conquest one hundred leagues inland.",
});

const withTree = (files, run) => {
    const root = makeTree(files);
    try {
        run(root);
    } finally {
        removeTree(root);
    }
};

test("a tree where no claim survives about Kalihara passes", () => {
    withTree({ "continent.md": continent(), "vylaria.md": elsewhere }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("every pattern has an example", () => {
    assert.deepEqual(Object.keys(EXAMPLES).sort(), PATTERNS.map((p) => p.name).sort());
});

test("every claim is found once in a note the frontmatter places on Kalihara", () => {
    const body = PATTERNS.map((p) => EXAMPLES[p.name]).join("\n");
    withTree({ "continent.md": continent(body), "vylaria.md": elsewhere }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, PATTERNS.length);
        assert.ok(findings.every((f) => f.file.endsWith("continent.md")));
        for (const p of PATTERNS)
            assert.equal(findings.filter((f) => f.message.endsWith(p.fact)).length, 1, p.name);
    });
});

test("ordinary statements in a Kalihara note are not found", () => {
    const body = [
        "The westernmost hill stands above the westernmost point of the island.",
        "The behemoth bears an arsenal of spines.",
        "The Khazari campaign of conquest failed far away.",
        "The ring runs a thousand miles round the coast.",
        "The crossing takes about a week with luck.",
        "Kalihara never fought a war of conquest.",
        "Thári-vaan has no institutional church.",
        "The island does not keep an arsenal.",
        "The island does not keep a fleet or an arsenal.",
        "Kalihara has neither a fleet nor an arsenal.",
        "Kalihara isn't the westernmost land of the world.",
    ].join("\n");
    withTree({ "continent.md": continent(body) }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("an affirmative claim is still found beside a negated one", () => {
    const body = [
        "Kalihara has no institutional church, but the island keeps an arsenal.",
        "Kalihara never fought. The island keeps an arsenal.",
        "Kalihara fought a war of conquest.",
    ].join("\n");
    withTree({ "continent.md": continent(body) }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 3);
        assert.equal(findings.filter((f) => f.message.includes("an arsenal")).length, 2);
        assert.equal(findings.filter((f) => f.message.includes("war of conquest")).length, 1);
    });
});

test("a negator counts only inside the clause of the match", () => {
    const text = "never a fleet. no church, an arsenal";
    assert.equal(isNegated(text, text.indexOf("an arsenal"), text.length), false);
    assert.equal(isNegated("it has no arsenal", 10, 17), true);
    assert.equal(isNegated("nothing, a arsenal", 9, 18), false);
});

test("a negator does not reach past a conjunction or contrast word", () => {
    const text = "the island has no fleet but keeps an arsenal";
    assert.equal(isNegated(text, text.indexOf("an arsenal"), text.length), false);
    const direct = "the island has no use for the arsenal";
    assert.equal(isNegated(direct, direct.indexOf("the arsenal"), direct.length), true);
    const joined = "kalihara fought no war and the island keeps an arsenal";
    assert.equal(isNegated(joined, joined.indexOf("an arsenal"), joined.length), false);
    const again = "the island has no fleet and no arsenal";
    assert.equal(isNegated(again, again.indexOf("arsenal"), again.length), true);
    const verb = "the island has no fleet and keeps an arsenal";
    assert.equal(isNegated(verb, verb.indexOf("an arsenal"), verb.length), false);
});

test("or and nor continue a negation over further objects", () => {
    const either = "the island does not keep a fleet or an arsenal";
    assert.equal(isNegated(either, either.indexOf("an arsenal"), either.length), true);
    const neither = "kalihara has neither a fleet nor an arsenal";
    assert.equal(isNegated(neither, neither.indexOf("an arsenal"), neither.length), true);
});

test("an affirmative claim after a negation in one sentence is found", () => {
    const body = [
        "The island has no fleet but keeps an arsenal.",
        "Kalihara fought no war and the island keeps an arsenal.",
        "The island has no fleet and keeps an arsenal.",
        "The island has no use for the arsenal.",
    ].join("\n");
    withTree({ "continent.md": continent(body) }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 3);
        assert.equal(
            findings.every((f) => f.message.includes("an arsenal")),
            true,
        );
    });
});

test("a claim about Kalihara in a note off the island is not found", () => {
    const text = note({
        shortcode: "souls",
        name: "Souls",
        type: "lore",
        body: "The Arsenal of Kalihara is a rumor.\nKalihara waged a war of conquest, say the sailors.",
    });
    withTree({ "continent.md": continent(), "souls.md": text }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("a finding gives the line and column of the claim", () => {
    const text = continent("Kalihara is one island.\nThe island keeps an arsenal.");
    withTree({ "continent.md": text }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        const offset = text.indexOf("an arsenal");
        const before = text.slice(0, offset);
        assert.equal(findings[0].line, before.split("\n").length);
        assert.equal(findings[0].column, offset - before.lastIndexOf("\n"));
    });
});

test("a retired Kalihara form is found in every note", () => {
    const text = note({
        shortcode: "vylaria",
        name: "Vylaria",
        type: "place",
        subType: "region",
        data: { parents: [] },
        body: "The Itharan peoples and the Kalihara Confederation.",
    });
    withTree({ "continent.md": continent(), "vylaria.md": text }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 2);
    });
});

test("a being of the Kaliharan culture counts as Kalihara", () => {
    const hero = note({
        shortcode: "hero",
        name: "Hero",
        type: "being",
        subType: "character",
        data: { culture: "kaliharanclt" },
        body: "He sold charcoal to the Arsenal.",
    });
    withTree({ "continent.md": continent(), "hero.md": hero }, (root) => {
        const { findings } = check({ root });
        assert.equal(findings.length, 1);
        assert.match(findings[0].message, /arsenal/i);
    });
});

test("a place whose parent chain reaches the continent counts as Kalihara", () => {
    const hill = note({
        shortcode: "hill",
        name: "A Hill",
        type: "place",
        subType: "feature",
        data: { parents: ["klhrcntnnt"] },
        body: "The hill looks out from the westernmost land in the world.",
    });
    withTree({ "continent.md": continent(), "hill.md": hill }, (root) => {
        assert.equal(check({ root }).findings.length, 1);
    });
});

test("marks are folded, so Itháran and Itharan are both found", () => {
    withTree({ "continent.md": continent("The Itháran peoples; the Itharan peoples.") }, (root) => {
        assert.equal(check({ root }).findings.length, 2);
    });
});

test("a phrase inside a longer word is not found", () => {
    withTree({ "continent.md": continent("The Arsenals and the Mitharan faith.") }, (root) => {
        assert.deepEqual(check({ root }).findings, []);
    });
});

test("--help prints the usage and reads no tree", (t) => {
    const log = t.mock.method(console, "log", () => {});
    const status = runCli(["--help"], USAGE, () => {
        throw new Error("the tree was read");
    });
    assert.equal(status, 0);
    assert.equal(log.mock.calls.length, 1);
    assert.equal(log.mock.calls[0].arguments[0], USAGE);
});
