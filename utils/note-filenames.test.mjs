/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Tests for the optional file-organization helper. */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { expectedNames, sanitizeName } from "./note-filename.mjs";
import { CONTENT_DIR } from "./note-index.mjs";

/** The content tree of a synthetic repository, as a path prefix. */
const NOTES = `${CONTENT_DIR}/`;

test("the sanitizer transliterates, elides apostrophes and keeps the case", () => {
    assert.equal(sanitizeName("Ki'ich'chik"), "Kiichchik");
    assert.equal(sanitizeName("Kenbet’Pat"), "KenbetPat");
    assert.equal(sanitizeName("Jênchái"), "Jenchai");
    assert.equal(sanitizeName("Temple of Two Fires"), "Temple_of_Two_Fires");
    assert.equal(sanitizeName(" (Old) Road -- North "), "Old_Road_North");
    assert.equal(sanitizeName("Ærin Þór"), "AErin_Thor");
});

/**
 * The notes whose paths differ from the suggested organization.
 *
 * @param {string} root - The repository root.
 */
function mismatches(root) {
    return expectedNames(root)
        .filter((row) => row.expected !== undefined && row.expected !== row.path)
        .map((row) => `${row.path}: expected ${row.expected} (from "${row.name}")`);
}

test("the helper suggests names and suffixes collisions and folders", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "note-filenames-"));
    try {
        const write = (/** @type {string} */ rel, /** @type {string} */ fm) => {
            fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
            fs.writeFileSync(path.join(root, rel), `---\n${fm}\n---\n\nBody.\n`);
        };
        write(NOTES + "Places/Old_Name.md", "shortcode: hilen\nname:\n  full: Hilen");
        write(NOTES + "Places/Hilen_Hall.md", "shortcode: hall\nname:\n  full: Hilen Hall");
        write(NOTES + "Twins/Calypsa.md", "shortcode: calypsa\nname:\n  full: Kalipsa");
        write(NOTES + "Twins/x.md", "shortcode: city\nname:\n  full: Kalipsa");
        write(NOTES + "Folders/F.md", "shortcode: f1\ntype: folder\nname:\n  full: Ki'ich'chik");
        fs.writeFileSync(path.join(root, NOTES + "README.md"), "# Read me\n");

        assert.deepEqual(mismatches(root), [
            `${NOTES}Folders/F.md: expected ${NOTES}Folders/Kiichchik_f1.md (from "Ki'ich'chik")`,
            `${NOTES}Places/Old_Name.md: expected ${NOTES}Places/Hilen.md (from "Hilen")`,
            `${NOTES}Twins/Calypsa.md: expected ${NOTES}Twins/Kalipsa_calypsa.md (from "Kalipsa")`,
            `${NOTES}Twins/x.md: expected ${NOTES}Twins/Kalipsa_city.md (from "Kalipsa")`,
        ]);
        assert.deepEqual(
            expectedNames(root)
                .filter((row) => row.exempt)
                .map((row) => row.path),
            [NOTES + "README.md"],
        );
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});
