/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isEntry } from "./is-entry.mjs";

const utils = path.dirname(fileURLToPath(import.meta.url));

/** A temp directory holding `linked`, a symlink to `utils/`, removed when the test ends. */
function linkedUtils(t) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "is-entry-"));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const link = path.join(dir, "linked");
    fs.symlinkSync(utils, link);
    return { dir, link };
}

test("isEntry is true for the real path and for a symlinked path of the same module", (t) => {
    const { link } = linkedUtils(t);
    const url = pathToFileURL(path.join(utils, "verse.mjs")).href;
    assert.equal(isEntry(path.join(utils, "verse.mjs"), url), true);
    assert.equal(isEntry(path.join(link, "verse.mjs"), url), true);
});

test("isEntry is false for another module, a missing path and no argument", (t) => {
    const { link } = linkedUtils(t);
    const url = pathToFileURL(path.join(utils, "verse.mjs")).href;
    assert.equal(isEntry(path.join(link, "chronology.mjs"), url), false);
    assert.equal(isEntry(path.join(link, "missing.mjs"), url), false);
    assert.equal(isEntry(undefined, url), false);
});

test("verse.mjs reports its findings and fails when run through a symlinked path", (t) => {
    const { dir, link } = linkedUtils(t);
    const root = path.join(dir, "tree");
    fs.mkdirSync(path.join(root, "assets", "content"), { recursive: true });
    fs.writeFileSync(path.join(root, "assets", "content", "a.md"), "```verse\nA line.\n```\n");
    const result = spawnSync(process.execPath, [path.join(link, "verse.mjs")], {
        cwd: root,
        encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /^verse: 1 finding$/m);
    assert.match(result.stderr, /a verse fence renders as code/);
});

test("kalihara-mechanism.mjs prints its usage when run through a symlinked path", (t) => {
    const { link } = linkedUtils(t);
    const result = spawnSync(
        process.execPath,
        [path.join(link, "kalihara-mechanism.mjs"), "--help"],
        {
            encoding: "utf8",
        },
    );
    assert.equal(result.status, 0);
    assert.match(result.stdout, /kalihara-mechanism/);
});
