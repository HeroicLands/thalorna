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
 * and every affiliation with one compiles to an Item. Each lands in a public
 * pack the configuration answers for. A `gm`-tagged note is routed like any
 * other note: no pack is private and no note declares a `data.pack`.
 */

const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
const router = createPackRouter(config.packs);
const notes = [...treeIndex(".").frontmatter.values()];
const statted = notes.filter((n) => n.type === "being" && n.sohl);

/** The pack a note's Actor lands in, or the routing error's message. */
function actorPack(n) {
    try {
        return router.resolve(n, "Actor", "sohl");
    } catch (error) {
        return `error: ${error.message}`;
    }
}

test("no pack is private", () => {
    assert.deepEqual(
        config.packs.filter((p) => p.private).map((p) => p.name),
        [],
    );
});

test("no note declares a pack", () => {
    assert.deepEqual(
        notes.filter((n) => n.data?.pack).map((n) => n.shortcode),
        [],
    );
});

test("every statted being routes to the public Actors pack", () => {
    assert.ok(statted.length > 0);
    const wrong = statted
        .map((n) => [n.shortcode, actorPack(n)])
        .filter(([, pack]) => pack !== "actors");
    assert.deepEqual(wrong, []);
});

test("the router sends each kind of note where the configuration says", () => {
    const being = (extra) => ({ type: "being", shortcode: "fixture", data: {}, ...extra });
    assert.equal(router.resolve(being({ sohl: { system: {} } }), "Actor", "sohl"), "actors");
    assert.equal(router.resolve(being({}), "JournalEntry"), "journals");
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
