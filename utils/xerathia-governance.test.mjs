/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import {
    ZERATHIA,
    borrowedRanks,
    checkZerathia,
    headMissing,
    noOffices,
    noThrone,
    sharedOffices,
} from "./governance-guard.mjs";
import { treeIndex } from "./outline-guard.mjs";

/*
 * The governance guard over the land of Zerathia: Au'Khelathu, Okharis,
 * Bethua, the Southern Savannahs, the Central Rainforests and the South
 * Marches, run against the content tree with a baseline of tolerated findings.
 *
 * The selatu keep one governance block by owner ruling, recorded in the
 * outline registry's `sharedGovernance` list; two polities that are both on
 * that list may share offices.
 *
 * The ALLOWED lists hold the violations the guard tolerates until each
 * polity is rewritten, by the kind of finding. A listed polity that no longer
 * violates fails the test, so an entry is removed in the same change that
 * fixes its polity, and a violation not listed fails at once.
 */

const ALLOWED = {
    sharedOffices: [],
    foreignRanks: [],
    noOffices: [],
    noHead: [],
    noThrone: [],
};

/** The rule code of each kind of finding. */
const CODES = {
    sharedOffices: "governance.shared-offices",
    foreignRanks: "governance.borrowed-ranks",
    noOffices: "governance.no-offices",
    noHead: "governance.head-missing",
    noThrone: "governance.no-throne",
};

const shortcodes = (findings) => findings.map((f) => f.shortcode);

/**
 * The guard's findings, each kind a sorted list of shortcodes.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the polities the guard covers.
 * @param {Set<string>} ruled Shortcodes whose shared block an owner ruling keeps.
 * @param {string} empire Shortcode of the polity whose first office is the throne.
 */
function inspect(notes, covered, ruled = new Set(), empire = ZERATHIA.empire) {
    return {
        sharedOffices: shortcodes(sharedOffices(notes, covered, ruled)),
        foreignRanks: shortcodes(borrowedRanks(notes, covered)),
        noOffices: shortcodes(noOffices(notes, covered)),
        noHead: shortcodes(headMissing(notes, covered)),
        noThrone: shortcodes(noThrone(notes, covered, empire)),
    };
}

const index = treeIndex(".");
const notes = [...index.frontmatter.values()];
const { regions, covered, findings } = checkZerathia(index);
const found = Object.fromEntries(
    Object.entries(CODES).map(([kind, code]) => [
        kind,
        shortcodes(findings.filter((f) => f.rule === code)),
    ]),
);

const unlisted = (kind) => found[kind].filter((code) => !ALLOWED[kind].includes(code));
const cleared = (kind) => ALLOWED[kind].filter((code) => !found[kind].includes(code));

test("every covered Zerathian polity exists and the land is registered", () => {
    const present = new Set(notes.map((n) => n.shortcode));
    assert.deepEqual(
        ZERATHIA.covered.filter((code) => !present.has(code)),
        [],
    );
    assert.ok(regions.length > 0);
    assert.ok(covered.size >= ZERATHIA.covered.length);
});

test("no Zerathian polity shares another polity's offices beyond the ruling and the allowed list", () => {
    assert.deepEqual(unlisted("sharedOffices"), []);
});
test("no Zerathian polity copies another land's rank ladder beyond the allowed list", () => {
    assert.deepEqual(unlisted("foreignRanks"), []);
});
test("every Zerathian polity declares offices beyond the allowed list", () => {
    assert.deepEqual(unlisted("noOffices"), []);
});
test("the Empire's first office is the Gar-Au", () => {
    assert.deepEqual(unlisted("noThrone"), []);
});
test("every Zerathian polity with offices has a living named head beyond the allowed list", () => {
    assert.deepEqual(unlisted("noHead"), []);
});

test("an allowed entry whose polity no longer violates is removed from the list", () => {
    assert.deepEqual(
        Object.fromEntries(Object.keys(ALLOWED).map((kind) => [kind, cleared(kind)])),
        { sharedOffices: [], foreignRanks: [], noOffices: [], noHead: [], noThrone: [] },
    );
});

const polity = (shortcode, offices, ranks = [], extra = {}) => ({
    type: "affiliation",
    subType: "polity",
    shortcode,
    data: { governance: { offices, ranks }, ...extra },
});
const head = (shortcode, body, standing, died) => ({
    type: "being",
    shortcode,
    data: { affiliations: { [body]: standing }, ...(died ? { died } : {}) },
});
const ladder = [
    { level: 0, title: "Resident", description: "Lives there." },
    { level: 1, title: "Speaker", description: "Leads." },
];

test("a new covered polity is checked without being named in an allowed list", () => {
    const notesA = [polity("one", { Speaker: "Leads." }), polity("new", { Speaker: "Leads." })];
    assert.deepEqual(inspect(notesA, new Set(["new"])).sharedOffices, ["new"]);
});
test("reordered office maps still count as one block, and empty maps do not", () => {
    const shared = [
        polity("one", { Speaker: "Leads.", Clerk: "Records." }),
        polity("two", { Clerk: "Records.", Speaker: "Leads." }),
    ];
    assert.deepEqual(inspect(shared, new Set(["one", "two"])).sharedOffices, ["one", "two"]);
    const empty = [polity("one", {}), polity("two", {})];
    const found2 = inspect(empty, new Set(["one", "two"]));
    assert.deepEqual(found2.sharedOffices, []);
    assert.deepEqual(found2.noOffices, ["one", "two"]);
});
test("ruled polities may share with each other but not with an unruled polity", () => {
    const three = [
        polity("a", { Governor: "Governs." }),
        polity("b", { Governor: "Governs." }),
        polity("group", { Governor: "Governs." }),
    ];
    const found2 = inspect(three, new Set(["a", "b", "group"]), new Set(["a", "b"]));
    assert.deepEqual(found2.sharedOffices, ["a", "b", "group"]);
    assert.deepEqual(
        inspect(three.slice(0, 2), new Set(["a", "b"]), new Set(["a", "b"])).sharedOffices,
        [],
    );
});
test("a ladder copied from outside the covered set fails, and one shared inside it does not", () => {
    const pair = [
        polity("here", { A: "a." }, ladder),
        polity("elsewhere", { B: "b." }, structuredClone(ladder)),
    ];
    assert.deepEqual(inspect(pair, new Set(["here"])).foreignRanks, ["here"]);
    assert.deepEqual(inspect(pair, new Set(["here", "elsewhere"])).foreignRanks, []);
});
test("the Empire fails until its first office is the throne", () => {
    const wrong = polity("realm", { Governor: "Governs.", "Gar-Au": "Rules." });
    const right = polity("realm", { "Gar-Au": "Rules.", Governor: "Governs." });
    assert.deepEqual(inspect([wrong], new Set(["realm"]), new Set(), "realm").noThrone, ["realm"]);
    assert.deepEqual(inspect([right], new Set(["realm"]), new Set(), "realm").noThrone, []);
});
test("only a living holder of the first office at a declared rank is a head", () => {
    const body = polity("body", { Speaker: "Leads.", Clerk: "Records." }, ladder);
    const covers = new Set(["body"]);
    const standing = { rank: 1, office: "Speaker" };
    assert.deepEqual(inspect([body], covers).noHead, ["body"]);
    assert.deepEqual(inspect([body, head("a", "body", standing)], covers).noHead, []);
    assert.deepEqual(
        inspect([body, head("a", "affiliation-body", { rank: 1, office: ["Speaker"] })], covers)
            .noHead,
        [],
    );
    for (const wrong of [
        head("a", "body", { rank: 1, office: "Clerk" }),
        head("a", "body", { rank: 9, office: "Speaker" }),
        head("a", "elsewhere", standing),
        head("a", "body", standing, "719.100"),
    ])
        assert.deepEqual(inspect([body, wrong], covers).noHead, ["body"]);
});

test("each check reports its rule code, the polity and its canonical address", () => {
    const body = polity("body", { Speaker: "Leads." }, ladder);
    const twin = polity("twin", { Speaker: "Leads." }, structuredClone(ladder));
    const bare = polity("bare", {});
    const covers = new Set(["body", "bare"]);
    const all = [body, twin, bare];
    const first = (list) => ({ rule: list[0].rule, shortcode: list[0].shortcode });
    assert.deepEqual(first(sharedOffices(all, covers)), {
        rule: "governance.shared-offices",
        shortcode: "body",
    });
    assert.deepEqual(first(borrowedRanks(all, covers)), {
        rule: "governance.borrowed-ranks",
        shortcode: "body",
    });
    assert.deepEqual(first(noOffices(all, covers)), {
        rule: "governance.no-offices",
        shortcode: "bare",
    });
    assert.deepEqual(first(headMissing(all, covers)), {
        rule: "governance.head-missing",
        shortcode: "body",
    });
    assert.deepEqual(first(noThrone(all, covers, "body")), {
        rule: "governance.no-throne",
        shortcode: "body",
    });
    const finding = headMissing(all, covers)[0];
    assert.equal(finding.address, "thalorna-sohl-affiliation-body");
    assert.match(finding.message, /first office/);
});

test("every finding carries its kind's rule code", () => {
    assert.deepEqual(
        findings.filter((f) => !Object.values(CODES).includes(f.rule)),
        [],
    );
});
