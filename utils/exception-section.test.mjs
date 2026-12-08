/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * An exception lives in the `exceptions` section of
 * `package-build.config.yaml`. The outline registry, which the outline and
 * coverage guards read, holds only the keys that define their rules; a key
 * outside those fails here, so an exception written into the registry fails
 * instead of waiving a finding unseen. No guard module reads an exception list
 * of its own, and the Earth-name and governance guards name no note that an
 * entry for their rules addresses.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { loadRegistry } from "./outline-guard.mjs";

const UTILS = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(UTILS, "..");
const SELF = path.basename(fileURLToPath(import.meta.url));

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

/** Names of exception lists whose entries belong to the `exceptions` section. */
const EXCEPTION_LISTS = [
    "homedBeingExceptions",
    "archetypeAbsences",
    "sharedGovernance",
    "ruledPolities",
];

/** Each guard whose waived notes the section names, and the modules that must not name them. */
const GUARD_MODULES = {
    "earth-names": ["earth-names.mjs", "earth-names.test.mjs"],
    governance: [
        "governance-guard.mjs",
        "xerathia-governance.test.mjs",
        "hellad-governance.test.mjs",
    ],
};

const source = (file) => fs.readFileSync(path.join(UTILS, file), "utf8");
const { exceptions = [] } = YAML.parse(
    fs.readFileSync(path.join(ROOT, "package-build.config.yaml"), "utf8"),
);

test("the outline registry holds no key outside its rule keys", () => {
    const extra = Object.keys(loadRegistry()).filter((key) => !RULE_KEYS.has(key));
    assert.deepEqual(
        extra,
        [],
        `utils/outline-registry.yaml has ${extra.join(", ")}; an exception is an entry of the exceptions section of package-build.config.yaml`,
    );
});

test("no utility reads an exception list outside the section", () => {
    const found = [];
    for (const file of fs.readdirSync(UTILS)) {
        if (file === SELF || !/\.(?:mjs|ya?ml)$/.test(file)) continue;
        const text = source(file);
        for (const name of EXCEPTION_LISTS)
            if (new RegExp(`\\b${name}\\b`).test(text)) found.push(`${file}: ${name}`);
    }
    assert.deepEqual(
        found,
        [],
        "an exception is an entry of the exceptions section of package-build.config.yaml",
    );
});

test("the Earth-name and governance guards name no note an entry for their rules addresses", () => {
    const found = [];
    for (const [guard, files] of Object.entries(GUARD_MODULES)) {
        const names = exceptions
            .filter(({ rule }) => rule.startsWith(`${guard}.`))
            .map(({ address }) => address.split("-").at(-1))
            .filter((name) => !name.includes("*"));
        assert.ok(names.length > 0, `the section holds entries for ${guard}`);
        for (const file of files) {
            const text = source(file);
            for (const name of names)
                if (new RegExp(`\\b${name}\\b`).test(text)) found.push(`${file}: ${name}`);
        }
    }
    assert.deepEqual(found, [], "the note's entry in the exceptions section waives it");
});

test("neither governance test keeps an allowed list", () => {
    for (const file of ["xerathia-governance.test.mjs", "hellad-governance.test.mjs"])
        assert.doesNotMatch(source(file), /\bALLOWED\b/, file);
});
