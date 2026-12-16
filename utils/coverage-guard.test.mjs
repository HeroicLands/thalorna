/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The coverage guard: each rule catches the fault it names on a content tree
 * built to carry exactly that fault, a finding in a land is an error, and an
 * entry of the `exceptions` section waives the finding it covers.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import YAML from "yaml";
import { createExceptionGuard } from "@heroiclands/package-build/engine/exception-run";
import { check } from "./coverage-guard.mjs";
import { loadRegistry } from "./outline-guard.mjs";

const RULES = JSON.parse(
    fs.readFileSync(new URL("./fixtures/coverage-notes.json", import.meta.url), "utf8"),
).rules;

/** Writes one rule's fixture notes into a fresh content tree. */
function tree(name) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "coverage-"));
    const dir = path.join(root, "assets/content");
    fs.mkdirSync(dir, { recursive: true });
    for (const [file, note] of Object.entries(RULES[name].notes)) {
        const filler = Array.from({ length: note.words }, () => "word").join(" ");
        fs.writeFileSync(
            path.join(dir, file),
            `---\n${YAML.stringify(note.fm)}---\n\n${note.body}\n\n${filler}\n`,
        );
    }
    return root;
}

/** The `coverage` exception guard of a configuration declaring `exceptions`. */
const guardWith = (exceptions = []) =>
    createExceptionGuard({ name: "coverage", config: { contentPackage: "thalorna", exceptions } });

const base = loadRegistry();
function registryFor(name, over = {}) {
    const rule = RULES[name];
    return {
        ...base,
        lands: { "the-reach": ["reach"] },
        archetypes: rule.archetypes ?? [],
        ...over,
    };
}
/**
 * Whether a finding's code belongs to the rule a fixture is named after: the
 * archetype rule's codes name the archetype, and every other code is the
 * rule's name in the `coverage.` family.
 */
const belongs = (code, rule) =>
    rule === "archetype-coverage" ?
        code.startsWith("coverage.archetype-")
    :   code === `coverage.${rule}`;
function run(name, over, rule = name, guard = guardWith()) {
    const result = check({ root: tree(name), registry: registryFor(name, over), guard });
    return { ...result, found: result.findings.filter((f) => belongs(f.rule, rule)) };
}
const files = (found) => found.map((f) => path.basename(f.file)).sort();

test("present-coverage counts summary-depth notes with a present slot", () => {
    const { summaries, found } = run("present-coverage");
    assert.deepEqual(summaries.get("the-reach").present, { total: 3, with: 2 });
    assert.deepEqual(found, []);
});

test("homed-being names a summary-depth settlement nobody calls home", () => {
    const { found } = run("homed-being");
    assert.deepEqual(files(found), ["Empty.md"]);
    assert.equal(found[0].severity, "error");
});

test("homed-being accepts an exception for the settlement", () => {
    const guard = guardWith([
        {
            rule: "coverage.homed-being",
            address: "place-empty",
            reason: "No record names its people.",
        },
    ]);
    const { found } = run("homed-being", {}, "homed-being", guard);
    assert.deepEqual(found, []);
});

test("an exception for another rule leaves a homed-being finding", () => {
    const guard = guardWith([
        { rule: "coverage.unique-linked", address: "place-empty", reason: "Not this rule." },
    ]);
    assert.deepEqual(files(run("homed-being", {}, "homed-being", guard).found), ["Empty.md"]);
});

test("archetype-coverage reports an archetype the land lacks", () => {
    const { found, summaries } = run("archetype-coverage");
    assert.equal(found.length, 1);
    assert.equal(found[0].rule, "coverage.archetype-mage");
    assert.match(found[0].message, /mage/);
    assert.equal(summaries.get("the-reach").archetypes.get("warrior"), 1);
});

test("archetype-coverage accepts an exception for the land's anchor note", () => {
    const guard = guardWith([
        {
            rule: "coverage.archetype-mage",
            address: "place-reach",
            reason: "No magic in the reach.",
        },
    ]);
    const { found } = run("archetype-coverage", {}, "archetype-coverage", guard);
    assert.deepEqual(found, []);
});

test("the guard audits an exception that suppresses nothing and one that matches no note", async () => {
    const guard = guardWith([
        { rule: "coverage.homed-being", address: "place-empty", reason: "Used." },
        { rule: "coverage.homed-being", address: "place-homed", reason: "Homed already." },
        { rule: "coverage.homed-being", address: "place-nowhere", reason: "No such note." },
    ]);
    assert.deepEqual(run("homed-being", {}, "homed-being", guard).found, []);
    const { findings } = await guard.finish();
    assert.deepEqual(findings.map((f) => f.rule).sort(), [
        "config.exception-unmatched",
        "config.exception-unused",
    ]);
    assert.ok(findings.some((f) => /place-homed/.test(f.message)));
    assert.ok(findings.some((f) => /place-nowhere/.test(f.message)));
});

test("unpointed-child reports a child its parent does not link", () => {
    const { found } = run("unpointed-child");
    assert.deepEqual(files(found), ["Orphan.md"]);
});

test("shared-governance reports identical governance blocks", () => {
    const { found } = run("shared-governance");
    assert.deepEqual(files(found), ["TwinA.md", "TwinB.md"]);
    assert.ok(found.every((f) => f.line > 1));
});

test("shared-governance accepts an exception for each affiliation it addresses", () => {
    const entry = (address) => ({ rule: "coverage.shared-governance", address, reason: "x" });
    const { found } = run(
        "shared-governance",
        {},
        "shared-governance",
        guardWith([entry("affiliation-twina")]),
    );
    assert.deepEqual(files(found), ["TwinB.md"]);
    const both = guardWith([entry("affiliation-twina"), entry("affiliation-twinb")]);
    assert.deepEqual(run("shared-governance", {}, "shared-governance", both).found, []);
});

test("reciprocal-links reports a border or route stated from one end", () => {
    const { found } = run("reciprocal-links");
    assert.deepEqual(files(found), ["eastt.md", "eastt.md", "westt.md"]);
    assert.ok(found.some((f) => /borders/.test(f.message)));
    assert.ok(found.some((f) => /routes/.test(f.message)));
});

test("cast-resolves reports a cast, location or faction that resolves to nothing", () => {
    const { found } = run("cast-resolves");
    assert.equal(found.length, 3);
    assert.ok(found.every((f) => f.line > 1));
});

test("unique-linked reports a unique item linking no place or being", () => {
    const { found } = run("unique-linked");
    assert.deepEqual(files(found), ["Lost.md"]);
});

test("district-parent reports a district without a settlement or region parent", () => {
    const { found } = run("district-parent");
    assert.deepEqual(files(found), ["Orphan.md", "Wrong.md"]);
});

test("a finding in a land is an error, and a finding in no land is a warning", () => {
    const inLand = run("homed-being");
    assert.equal(inLand.found[0].severity, "error");
    assert.equal(inLand.found[0].land, "the-reach");
    assert.ok(inLand.errors > 0);
    const noLand = run("homed-being", { lands: {} });
    assert.equal(noLand.found[0].severity, "warning");
    assert.equal(noLand.found[0].land, undefined);
    assert.equal(noLand.errors, 0);
});

test("a bare parent resolves by the field's type when the shortcode is also another type", () => {
    const { found } = run("same-shortcode-two-types", {}, "unpointed-child");
    assert.deepEqual(found, []);
});

test("a fully qualified body link with spaces around the label points to its child", () => {
    assert.deepEqual(run("qualified-body-link", {}, "unpointed-child").found, []);
});

test("a link inside inline code does not point to a child", () => {
    assert.deepEqual(files(run("inline-code-link", {}, "unpointed-child").found), ["coded.md"]);
});

test("a link inside a fenced block does not point to a child", () => {
    assert.deepEqual(files(run("fenced-code-link", {}, "unpointed-child").found), ["fenced.md"]);
});

test("a children query points to the children it selects and no others", () => {
    const { found } = run("children-query", {}, "unpointed-child");
    assert.deepEqual(files(found), ["moor.md"]);
});

test("a query outside a fenced sql block does not point to a child", () => {
    assert.deepEqual(files(run("inline-code-query", {}, "unpointed-child").found), ["coded.md"]);
});

for (const name of Object.keys(RULES).filter((n) => n.startsWith("query-included-"))) {
    test(`a children query of the form ${name.slice(15)} points to the child it selects`, () => {
        assert.deepEqual(run(name, {}, "unpointed-child").found, []);
    });
}

for (const name of Object.keys(RULES).filter((n) => n.startsWith("query-excluded-"))) {
    test(`a children query with ${name.slice(15)} points to no child`, () => {
        assert.deepEqual(files(run(name, {}, "unpointed-child").found), ["town.md"]);
    });
}

test("a children query with the gm filter points to the children that are not tagged gm", () => {
    const { found } = run("gm-filter-gm-child", {}, "unpointed-child");
    assert.deepEqual(files(found), ["secret.md"]);
});

test("a unique item's links inside code do not count", () => {
    assert.deepEqual(files(run("unique-code-link", {}, "unique-linked").found), ["Code.md"]);
});

test("a scenario takes its land from its locations, so a missing cast entry is an error", () => {
    const { found } = run("cast-resolves");
    assert.equal(found.length, 3);
    assert.ok(found.every((f) => f.severity === "error" && f.land === "the-reach"));
});

/** Writes a tree of two lands, each a region under one world, and any extra notes. */
function castTree(extra) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "coverage-cast-"));
    const dir = path.join(root, "assets/content");
    fs.mkdirSync(dir, { recursive: true });
    const place = (shortcode, subType, parents) => ({
        shortcode,
        type: "place",
        subType,
        tags: [],
        data: { parents },
    });
    const being = (shortcode, archetype, homes) => ({
        shortcode,
        type: "being",
        subType: "npc",
        tags: [],
        data: { archetypes: [archetype], homes, affiliations: {} },
    });
    const notes = {
        "World.md": place("worldx", "world", []),
        "Reach.md": place("reach", "region", ["worldx"]),
        "Fen.md": place("fen", "region", ["worldx"]),
        "Town.md": place("town", "settlement", ["reach"]),
        "Moor.md": place("moor", "settlement", ["fen"]),
        "Smith.md": being("smith", "warrior", ["town"]),
        "Guest.md": being("guest", "mage", ["moor"]),
        "Other.md": being("other", "healer", ["moor"]),
        ...extra,
    };
    for (const [file, fm] of Object.entries(notes))
        fs.writeFileSync(path.join(dir, file), `---\n${YAML.stringify(fm)}---\n\nText.\n`);
    return root;
}
const scenario = (locations, cast) => ({
    "Tale.md": {
        shortcode: "tale",
        type: "scenario",
        subType: "adventure",
        tags: [],
        data: { parents: [], locations, cast, factions: [], follows: [], status: "draft" },
    },
});
const castRegistry = {
    ...base,
    lands: { "the-reach": ["reach"], "the-fen": ["fen"] },
    archetypes: ["warrior", "mage", "healer"],
};
const countIn = (result, land, archetype) =>
    result.summaries.get(land).archetypes.get(archetype) ?? 0;

test("a being a scenario casts counts in the scenario's land though it lives elsewhere", () => {
    const result = check({
        root: castTree(scenario(["town"], ["guest"])),
        registry: castRegistry,
        guard: guardWith(),
    });
    assert.equal(countIn(result, "the-reach", "mage"), 1);
    assert.equal(result.summaries.get("the-reach").beings, 2);
});

test("a being no scenario casts does not count in the scenario's land", () => {
    const result = check({
        root: castTree(scenario(["town"], ["guest"])),
        registry: castRegistry,
        guard: guardWith(),
    });
    assert.equal(countIn(result, "the-reach", "healer"), 0);
    assert.ok(
        result.findings.some(
            (f) => f.rule === "coverage.archetype-healer" && /healer/.test(f.message),
        ),
    );
});

test("a cast being still counts in the land its home reaches", () => {
    const result = check({
        root: castTree(scenario(["town"], ["guest"])),
        registry: castRegistry,
        guard: guardWith(),
    });
    assert.equal(countIn(result, "the-fen", "mage"), 1);
    assert.equal(countIn(result, "the-fen", "warrior"), 0);
});

test("a scenario that spans two lands adds its cast to both", () => {
    const result = check({
        root: castTree(scenario(["town", "moor"], ["smith", "guest"])),
        registry: castRegistry,
        guard: guardWith(),
    });
    for (const land of ["the-reach", "the-fen"]) {
        assert.equal(countIn(result, land, "warrior"), 1);
        assert.equal(countIn(result, land, "mage"), 1);
    }
});

test("casting leaves an exception alone, and a lacking archetype is an error in each land", () => {
    const result = check({
        root: castTree(scenario(["town"], ["guest"])),
        registry: { ...castRegistry, archetypes: [...castRegistry.archetypes, "scholar"] },
        guard: guardWith([
            {
                rule: "coverage.archetype-healer",
                address: "place-reach",
                reason: "No healer lives there.",
            },
        ]),
    });
    assert.deepEqual(
        result.findings.filter((f) => f.land === "the-reach" && /healer/.test(f.message)),
        [],
    );
    const scholar = (land) =>
        result.findings.filter(
            (f) =>
                f.rule === "coverage.archetype-scholar" &&
                f.land === land &&
                /scholar/.test(f.message),
        );
    assert.equal(scholar("the-reach").length, 1);
    assert.equal(scholar("the-reach")[0].severity, "error");
    assert.equal(scholar("the-fen").length, 1);
    assert.equal(scholar("the-fen")[0].severity, "error");
});

/** The bare, typed and complete addresses of one species note. */
const NESTFOLK = ["nestfolk", "lore-nestfolk", "thalorna-note-lore-nestfolk"];

/** A cast tree with a species note and one being of it, whose species is written as `form`. */
function speciesTree(form) {
    return castTree({
        "Nestfolk.md": { shortcode: "nestfolk", type: "lore", subType: "folk", tags: [], data: {} },
        "Raider.md": {
            shortcode: "raider",
            type: "being",
            subType: "npc",
            tags: [],
            data: {
                archetypes: ["healer"],
                homes: ["town"],
                occupation: "Raider",
                affiliations: { band: { rank: 1, office: "Scout" } },
                species: form,
            },
        },
    });
}

test("a being of an unlisted species holds its archetypes", () => {
    const result = check({
        root: speciesTree("nestfolk"),
        registry: castRegistry,
        guard: guardWith(),
    });
    assert.equal(countIn(result, "the-reach", "healer"), 1);
});

for (const form of NESTFOLK)
    for (const entry of NESTFOLK)
        test(`a being of species ${form} is uncounted when the registry names ${entry}`, () => {
            const result = check({
                root: speciesTree(form),
                registry: {
                    ...castRegistry,
                    archetypeUncountedSpecies: { [entry]: "Never cast." },
                },
                guard: guardWith(),
            });
            const reach = result.summaries.get("the-reach");
            assert.equal(countIn(result, "the-reach", "healer"), 0);
            assert.equal(reach.beings, 2);
            assert.equal(reach.occupations.get("Raider"), 1);
            assert.equal(reach.offices.get("Scout"), 1);
            assert.ok(
                result.findings.some(
                    (f) =>
                        f.rule === "coverage.archetype-healer" &&
                        f.land === "the-reach" &&
                        /healer/.test(f.message),
                ),
            );
        });

test("an uncounted entry that resolves to no note leaves every being counted", () => {
    const result = check({
        root: speciesTree("nestfolk"),
        registry: { ...castRegistry, archetypeUncountedSpecies: { ghostfolk: "No such note." } },
        guard: guardWith(),
    });
    assert.equal(countIn(result, "the-reach", "healer"), 1);
});
