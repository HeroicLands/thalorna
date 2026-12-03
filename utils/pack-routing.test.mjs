/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import YAML from "yaml";
import { createPackRouter } from "@heroiclands/package-build/engine/pack-router";
import { treeIndex } from "./outline-guard.mjs";

/*
 * Pack routing guard. Every being with a `sohl:` block compiles to an Actor,
 * and the Actor lands in a pack the configuration answers for. A note's page
 * and its Foundry documents are routed independently: a note whose page is
 * public can declare `pack: gm-actors` or `pack: gm-items` so that its Actor or
 * Item lands in a private pack, while its journal stays in the public
 * Journals pack. The `gm` tag hides a note's page everywhere, and `data.pack`
 * routes the note's own document type; a `gm`-tagged being or affiliation
 * declares a private Actor or Item pack, and a `gm`-tagged journal declares
 * `gm-journals`.
 */

const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
const router = createPackRouter(config.packs);
const privatePacks = new Set(config.packs.filter((p) => p.private).map((p) => p.name));
const notes = [...treeIndex(".").frontmatter.values()];
const statted = notes.filter((n) => n.type === "being" && n.sohl);
const declared = (n) => n.data?.pack;
const isPrivatePack = (name) => privatePacks.has(name);
const isGm = (n) => n.tags?.includes("gm");

/** The pack a note's Actor lands in, or the routing error's message. */
function actorPack(n) {
    try {
        return router.resolve(n, "Actor", "sohl");
    } catch (error) {
        return `error: ${error.message}`;
    }
}

test("an undeclared statted being routes to a public Actor pack", () => {
    const undeclared = statted.filter((n) => !declared(n) && !isGm(n));
    assert.ok(undeclared.length > 0);
    const wrong = undeclared
        .map((n) => [n.shortcode, actorPack(n)])
        .filter(([, pack]) => !pack || pack.startsWith("error:") || isPrivatePack(pack));
    assert.deepEqual(wrong, []);
});

test("every GM-tagged statted being routes its Actor to a private pack", () => {
    const wrong = statted
        .filter(isGm)
        .map((n) => [n.shortcode, actorPack(n)])
        .filter(([, pack]) => !isPrivatePack(pack));
    assert.deepEqual(wrong, []);
});

test("a statted being that declares a private Actor pack lands in it", () => {
    const declaring = statted.filter((n) => isPrivatePack(declared(n)));
    assert.ok(declaring.length > 0);
    const wrong = declaring
        .map((n) => [n.shortcode, actorPack(n), declared(n)])
        .filter(([, pack, want]) => pack !== want);
    assert.deepEqual(wrong, []);
});

test("the router sends each kind of being where the configuration says", () => {
    const being = (extra) => ({ type: "being", shortcode: "fixture", data: {}, ...extra });
    assert.equal(router.resolve(being({ sohl: { system: {} } }), "Actor", "sohl"), "actors");
    assert.equal(
        router.resolve(
            being({ tags: ["gm"], data: { pack: "gm-actors" }, sohl: { system: {} } }),
            "Actor",
            "sohl",
        ),
        "gm-actors",
    );
    assert.equal(router.resolve(being({}), "JournalEntry"), "journals");
});

test("the hold affiliations compile to the private Item pack while their journals stay public", () => {
    for (const shortcode of ["mgrthbdhld", "talgnugarhld"]) {
        const hold = notes.find((n) => n.shortcode === shortcode);
        assert.ok(hold, shortcode);
        assert.equal(declared(hold), "gm-items", shortcode);
        assert.equal(router.resolve(hold, "Item", "sohl"), "gm-items", shortcode);
        assert.equal(router.resolve(hold, "JournalEntry"), "journals", shortcode);
    }
});

test("a public journal routes publicly beside a private Actor and a private Item", () => {
    const being = {
        type: "being",
        shortcode: "fixture-being",
        data: { pack: "gm-actors" },
        sohl: { system: {} },
    };
    const affiliation = {
        type: "affiliation",
        subType: "polity",
        shortcode: "fixture-affiliation",
        data: { pack: "gm-items" },
        sohl: { system: {} },
    };
    assert.equal(router.resolve(being, "Actor", "sohl"), "gm-actors");
    assert.equal(router.resolve(being, "JournalEntry"), "journals");
    assert.equal(router.resolve(affiliation, "Item", "sohl"), "gm-items");
    assert.equal(router.resolve(affiliation, "JournalEntry"), "journals");
});

test("a wholly GM-only note routes every document to a private pack", () => {
    const note = {
        type: "being",
        shortcode: "fixture-gm",
        tags: ["gm"],
        data: { pack: "gm-journals" },
    };
    assert.equal(router.resolve(note, "JournalEntry"), "gm-journals");
    const statted = { ...note, data: { pack: "gm-actors" }, sohl: { system: {} } };
    assert.ok(isPrivatePack(router.resolve(statted, "Actor", "sohl")));
});

test("an undeclared public affiliation compiles to the public Item pack", () => {
    const affiliation = {
        type: "affiliation",
        subType: "polity",
        shortcode: "fixture",
        data: {},
        sohl: { system: {} },
    };
    assert.equal(router.resolve(affiliation, "Item", "sohl"), "items");
    assert.equal(router.resolve(affiliation, "JournalEntry"), "journals");
});
