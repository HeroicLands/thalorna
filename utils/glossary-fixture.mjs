/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Builds a small content tree for the glossary guard tests: one language note,
 * one culture speaking it, and whatever other notes a test adds, with the
 * content index the guards read.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { INDEX_FILE, readIndex } from "./glossary-index.mjs";

/** A published Address, as the content index writes one. */
const published = (address) => ({ address, anchor: null, anchorKind: null });

/**
 * Writes the notes and their content index into a new tree. Each note's index
 * record is its frontmatter, or its `record` where the index writes a value
 * differently, with the derived `package` and `file`.
 *
 * @param {Record<string, {fm: object, body?: string, record?: object}>} notes Notes by file name.
 * @returns {string} The root of a new tree.
 */
export function tree(notes) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "glossary-"));
    const dir = path.join(root, "assets/content");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
        path.join(root, "package-build.config.yaml"),
        YAML.stringify({
            contentPackage: "thalorna",
            languages: { demo: { tag: "art-x-demo", note: "skill-demolng" } },
        }),
    );
    const lines = [];
    for (const [file, { fm, body = "", record }] of Object.entries(notes)) {
        fs.writeFileSync(path.join(dir, file), `---\n${YAML.stringify(fm)}---\n\n${body}\n`);
        lines.push(
            JSON.stringify({
                ...(record ?? fm),
                package: "thalorna",
                file: { folder: "", name: file.replace(/\.md$/, ""), path: file },
            }),
        );
    }
    fs.mkdirSync(path.dirname(path.join(root, INDEX_FILE)), { recursive: true });
    fs.writeFileSync(path.join(root, INDEX_FILE), `${lines.join("\n")}\n`);
    return root;
}

/**
 * The options a guard's `check` takes for a tree: its root and its index records.
 *
 * @param {string} root From {@link tree}.
 * @returns {{root: string, records: Array<Record<string, any>>}}
 */
export const indexed = (root) => ({
    root,
    records: readIndex(path.join(root, INDEX_FILE), "thalorna"),
});

/**
 * The language note of the fixture tree, the note of the code `demo`,
 * registering the given native words.
 *
 * @param {Array<string | {name: string, kind?: string}>} words The native words of
 *   its register, each a name or an entry.
 * @param {{words?: object[], grammar?: object, family?: string}} [dictionary]
 *   Its `data.words`, its `data.grammar`, and the shortcode of its parent
 *   language.
 */
export function language(words, { words: dictionary, grammar, family } = {}) {
    const fm = {
        shortcode: "demolng",
        name: { full: "Demo Language" },
        type: "skill",
        subType: "language",
        data: {
            tongues: [{ tag: "demo", meaning: "a Demo name", language: "skill-demolng" }],
            register: [
                ...words.map((word) =>
                    typeof word === "string" ?
                        { name: word, tongue: "demo" }
                    :   { tongue: "demo", ...word },
                ),
                { name: "Council", tongue: "translation" },
            ],
            ...(dictionary ? { words: dictionary } : {}),
            ...(grammar ? { grammar } : {}),
            ...(family ? { family: `skill-${family}` } : {}),
        },
    };
    const record = { ...structuredClone(fm), languageCode: "demo" };
    record.data.tongues[0].language = published("thalorna-note-skill-demolng");
    if (family) record.data.family = published(`thalorna-note-skill-${family}`);
    return { fm, record };
}

/** A parent language of the fixture tree, stating the given dictionary words. */
export function parentLanguage(shortcode, words) {
    return {
        fm: {
            shortcode,
            name: { full: "Old Demo" },
            type: "skill",
            subType: "language",
            data: { words },
        },
    };
}

/** The culture note of the fixture tree, holding the given glossary entries. */
export function culture(glossary, body = "") {
    const fm = {
        shortcode: "democlt",
        name: { full: "Demoan" },
        type: "lore",
        subType: "culture",
        data: { lang: "demo", glossary },
    };
    return { fm, body, record: { ...structuredClone(fm), lang: "demo" } };
}

/** An affiliation of the fixture tree, of the culture, holding the given offices. */
export function affiliation(offices) {
    const fm = {
        shortcode: "demoaff",
        name: { full: "Demo Hall" },
        type: "affiliation",
        subType: "polity",
        data: { culture: "lore-democlt", governance: { offices } },
    };
    const record = { ...structuredClone(fm), lang: "demo" };
    record.data.culture = published("thalorna-note-lore-democlt");
    return { fm, record };
}

/** A prose note of the fixture tree. */
export function note(shortcode, body, subType = "history") {
    return { fm: { shortcode, name: { full: shortcode }, type: "lore", subType }, body };
}
