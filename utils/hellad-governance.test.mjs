/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import test from "node:test";
import {
    HELLAD,
    checkHellad,
    headMissing,
    leagueRanks,
    noOffices,
    sharedOffices,
} from "./governance-guard.mjs";
import { treeIndex } from "./outline-guard.mjs";

/*
 * The governance guard over the land of Hellád: Helionis, Bizaria and the
 * Unpaid Fort, run against the content tree with a baseline of tolerated
 * findings.
 *
 * The ALLOWED lists name the polities that may still violate, by the kind of
 * finding. A listed polity that passes fails the test, so an entry is removed
 * in the change that fixes its polity, and a violation not listed fails at
 * once.
 */

const ALLOWED = {
    sharedOffices: [],
    cityRanks: [],
    noOffices: [],
    noHead: [
        "cnclkstrsh",
        "cnclslmr",
        "cncltwlvbzrs",
        "ctysttshlns",
        "hrbrbrdthsln",
        "mgstrcythls",
        "mrchntcnsrtchr",
        "vllgcnclvrdn",
    ],
};

/** The rule code of each kind of finding. */
const CODES = {
    sharedOffices: "governance.shared-offices",
    cityRanks: "governance.league-ranks",
    noOffices: "governance.no-offices",
    noHead: "governance.head-missing",
};

const shortcodes = (findings) => findings.map((f) => f.shortcode);

/**
 * The guard's findings, each kind a sorted list of shortcodes.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the polities the guard covers.
 * @param {string[]} leagues Shortcodes of the federation and the League.
 */
function inspect(notes, covered, leagues = HELLAD.leagues) {
    return {
        sharedOffices: shortcodes(sharedOffices(notes, covered)),
        cityRanks: shortcodes(leagueRanks(notes, covered, leagues)),
        noOffices: shortcodes(noOffices(notes, covered)),
        noHead: shortcodes(headMissing(notes, covered)),
    };
}

const index = treeIndex(".");
const notes = [...index.frontmatter.values()];
const { covered, findings } = checkHellad(index);
const found = Object.fromEntries(
    Object.entries(CODES).map(([kind, code]) => [
        kind,
        shortcodes(findings.filter((f) => f.rule === code)),
    ]),
);

const unlisted = (kind) => found[kind].filter((code) => !ALLOWED[kind].includes(code));
const cleared = (kind) => ALLOWED[kind].filter((code) => !found[kind].includes(code));

test("every covered Hellád polity exists", () => {
    const present = new Set(notes.map((n) => n.shortcode));
    assert.deepEqual(
        HELLAD.covered.filter((code) => !present.has(code)),
        [],
    );
    assert.ok(covered.size >= HELLAD.covered.length);
});

test("no Hellád polity shares another polity's offices beyond the allowed list", () => {
    assert.deepEqual(unlisted("sharedOffices"), []);
});
test("the federation's and the League's ranks describe a league beyond the allowed list", () => {
    assert.deepEqual(unlisted("cityRanks"), []);
});
test("every Hellád polity declares offices beyond the allowed list", () => {
    assert.deepEqual(unlisted("noOffices"), []);
});
test("every Hellád polity with offices has a living named head beyond the allowed list", () => {
    assert.deepEqual(unlisted("noHead"), []);
});

test("every finding carries its kind's rule code and the polity's canonical address", () => {
    assert.deepEqual(
        findings.filter((f) => !Object.values(CODES).includes(f.rule)),
        [],
    );
    for (const f of findings)
        assert.equal(f.address, `thalorna-sohl-affiliation-${f.shortcode}`, f.shortcode);
});

test("an allowed entry whose polity no longer violates is removed from the list", () => {
    assert.deepEqual(
        Object.fromEntries(Object.keys(ALLOWED).map((kind) => [kind, cleared(kind)])),
        { sharedOffices: [], cityRanks: [], noOffices: [], noHead: [] },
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
test("a copy of a polity outside the covered set still counts as sharing", () => {
    const pair = [polity("one", { Speaker: "Leads." }), polity("elsewhere", { Speaker: "Leads." })];
    assert.deepEqual(inspect(pair, new Set(["one"])).sharedOffices, ["one"]);
});
test("league ranks that name one city, or copy a member city's ladder, fail", () => {
    const cityLadder = [
        { level: 0, title: "Freeman of the City", description: "Enrolled in the city's register." },
    ];
    const notesA = [polity("league", { Speaker: "Leads." }, cityLadder)];
    assert.deepEqual(inspect(notesA, new Set(["league"]), ["league"]).cityRanks, ["league"]);
    const copied = [
        polity("league", { A: "a." }, ladder),
        polity("member", { B: "b." }, structuredClone(ladder)),
    ];
    assert.deepEqual(inspect(copied, new Set(["league"]), ["league"]).cityRanks, ["league"]);
    const confederal = [
        polity("league", { A: "a." }, [
            { level: 0, title: "Member", description: "Standing among the member cities." },
        ]),
        polity("member", { B: "b." }, ladder),
    ];
    assert.deepEqual(inspect(confederal, new Set(["league"]), ["league"]).cityRanks, []);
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
