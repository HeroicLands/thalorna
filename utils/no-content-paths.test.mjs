/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { CONTENT_DIR } from "./note-index.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/*
 * Notes are named by address; no utility names a file under the content tree.
 * The prefix is built from the shared content-directory constant, and a path
 * under a synthetic tree is written from that constant too, so the literal
 * prefix appears only where a utility names a real note by its file.
 */
const PREFIX = `${CONTENT_DIR}/`;

test("no utility names a note by its file or folder", () => {
    const found = [];
    for (const entry of fs.readdirSync(path.join(REPO_ROOT, "utils"), { recursive: true })) {
        const file = `utils/${entry.split(path.sep).join("/")}`;
        const full = path.join(REPO_ROOT, file);
        if (!fs.statSync(full).isFile()) continue;
        const lines = fs.readFileSync(full, "utf8").split("\n");
        lines.forEach((line, index) => {
            if (line.includes(PREFIX)) found.push(`${file}:${index + 1}`);
        });
    }
    assert.deepEqual(found, [], "name notes by address through utils/note-index.mjs");
});
