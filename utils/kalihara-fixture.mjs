/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Fixture content trees for the Kalihara guard tests.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";

/**
 * A note's text.
 *
 * @param {object} fields
 * @param {string} fields.shortcode
 * @param {string | object} fields.name `name.full`, or the whole `name` map.
 * @param {string} fields.type
 * @param {string} [fields.subType]
 * @param {string[]} [fields.tags]
 * @param {object} [fields.data]
 * @param {string} [fields.body]
 * @returns {string}
 */
export function note({ shortcode, name, type, subType, tags = [], data = {}, body = "" }) {
    const fm = { shortcode, name: typeof name === "string" ? { full: name } : name, type };
    if (subType) fm.subType = subType;
    fm.tags = tags;
    fm.data = data;
    return `---\n${YAML.stringify(fm)}---\n\n${body}\n`;
}

/**
 * Writes notes into a fresh content tree.
 *
 * @param {Record<string, string>} files Note text by file name.
 * @returns {string} The tree's root.
 */
export function makeTree(files) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "kalihara-guard-"));
    const dir = path.join(root, "assets/content");
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
    return root;
}

/** Removes a fixture tree. */
export function removeTree(root) {
    fs.rmSync(root, { recursive: true, force: true });
}

/** The continent every Kalihara place stands under. */
export const continent = (
    body = "Kalihara lies four hundred and fifty to seven hundred miles west, a tropical island.",
) =>
    note({
        shortcode: "klhrcntnnt",
        name: "Kalihara Continent",
        type: "place",
        subType: "region",
        data: { parents: [] },
        body,
    });
