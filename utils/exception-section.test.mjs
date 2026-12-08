/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * An exception lives in the `exceptions` section of
 * `package-build.config.yaml`. The outline registry, which the outline and
 * coverage guards read, holds the keys that define their rules and one
 * exception list, `sharedGovernance`; a key outside those fails here, so an
 * exception written into the registry fails instead of waiving a finding
 * unseen.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { loadRegistry } from "./outline-guard.mjs";

/** The keys that define the outline and coverage rules. */
const RULE_KEYS = new Set([
    "rowMaxWords",
    "lands",
    "archetypes",
    "archetypeUncountedSpecies",
    "closing",
    "slotLevel",
    "kinds",
]);

/**
 * The exception lists the registry holds: `sharedGovernance` names the
 * affiliations exempt from `coverage.shared-governance`, and the coverage and
 * governance guards read it.
 */
const EXCEPTION_KEYS = new Set(["sharedGovernance"]);

test("the outline registry holds no key outside its rule keys and exception lists", () => {
    const extra = Object.keys(loadRegistry()).filter(
        (key) => !RULE_KEYS.has(key) && !EXCEPTION_KEYS.has(key),
    );
    assert.deepEqual(
        extra,
        [],
        `utils/outline-registry.yaml has ${extra.join(", ")}; an exception is an entry of the exceptions section of package-build.config.yaml`,
    );
});

test("the outline registry holds no homed-being or archetype exception", () => {
    const registry = loadRegistry();
    for (const key of ["homedBeingExceptions", "archetypeAbsences"])
        assert.equal(
            Object.hasOwn(registry, key),
            false,
            `utils/outline-registry.yaml has ${key}; its entries are coverage.* entries of the exceptions section of package-build.config.yaml`,
        );
});
