/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The shared reader of the Kalihara guards (`kalihara-names.mjs`,
 * `kalihara-contradictions.mjs`, `kalihara-mechanism.mjs`).
 *
 * A note belongs to Kalihara when its declared frontmatter says so: a
 * Kalihara tag, the Kaliharan culture, a Kalihara pack folder, a place whose
 * parent chain reaches the Kalihara continent, a being whose `data.homes`
 * reaches it, or one of the island's cross-cutting notes named by address.
 * No note is selected by its file or folder.
 *
 * Findings are written `file:line:column: error: message`, the path first and
 * relative to the working directory.
 */

import fs from "node:fs";
import path from "node:path";
import { frontmatterOf, noteFiles } from "./note-index.mjs";

/** The place every Kalihara place stands under. */
export const CONTINENT = "klhrcntnnt";

/** Tags that mark a note as Kalihara's. */
export const KALIHARA_TAGS = new Set(["kalihara", "ithari-work", "kaan-sul"]);

/** Tags that mark an inherited work of the precursors. */
export const WORK_TAGS = new Set(["ithari-work", "kaan-sul"]);

/** The culture note of the island's people. */
export const KALIHARAN_CULTURE = "kaliharanclt";

/** The scenario of the island. */
export const SCENARIO = "scenario-klhrdvntrs";

/** Notes that are Kalihara's though nothing in their own frontmatter places them on the island. */
export const KALIHARA_ADDRESSES = new Set([
    "affiliation-kalihara",
    "affiliation-tharivaan",
    "skill-tharivaan",
    "skill-kalihrlng",
    "skill-luthrscrpt",
    SCENARIO,
    "lore-kaliharanclt",
    "lore-theithari",
    "lore-klhrflora",
    "doc-kaliharaadvguide",
    "doc-kaliharilexcn",
]);

/** The `type` values of notes that are items a character carries. */
export const ITEM_TYPES = new Set([
    "miscgear",
    "weapongear",
    "armorgear",
    "containergear",
    "concoctiongear",
    "projectilegear",
]);

/** Lower case, marks off, curly apostrophes straightened. */
export const fold = (s = "") =>
    String(s).normalize("NFD").replace(/\p{M}/gu, "").replace(/[’`]/g, "'").toLowerCase();

/** 1-based line and column of an offset. */
export function lineCol(text, offset) {
    let line = 1;
    let last = -1;
    for (let i = 0; i < offset && i < text.length; i++) {
        if (text[i] === "\n") {
            line++;
            last = i;
        }
    }
    return { line, column: offset - last };
}

/** `file:line:column: error: message`, dropping the position fields that are not known. */
export function format(f) {
    const file = path.relative(process.cwd(), f.file) || f.file;
    let where = `${file}:`;
    if (f.line) where += `${f.line}:`;
    if (f.line && f.column) where += `${f.column}:`;
    return `${where} error: ${f.message}`;
}

/** Every name a note declares in `name.full`, `name.en`, `name.kali` and `name.aliases`, as one list. */
export function declaredNames(fm) {
    const n = fm?.name;
    if (typeof n === "string") return [n];
    if (!n || typeof n !== "object") return [];
    const out = [];
    if (typeof n.full === "string") out.push(n.full);
    for (const key of ["en", "kali", "aliases"]) {
        if (Array.isArray(n[key])) out.push(...n[key].filter((x) => typeof x === "string"));
    }
    return out;
}

/**
 * Every note of a content root with its parsed frontmatter and text.
 *
 * @param {string} root The directory holding `assets/content`.
 * @returns {Array<{file: string, abs: string, address: string|null, fm: object, text: string}>}
 */
export function readNotes(root) {
    return noteFiles(root).map((file) => {
        const fm = frontmatterOf(file, root);
        const abs = path.join(root, file);
        return {
            file,
            abs,
            fm,
            address: fm.type && fm.shortcode != null ? `${fm.type}-${fm.shortcode}` : null,
            text: fs.readFileSync(abs, "utf8"),
        };
    });
}

/** Places by shortcode, for walking parent chains. */
function placeIndex(notes) {
    const places = new Map();
    for (const n of notes)
        if (n.fm.type === "place" && n.fm.shortcode != null) places.set(String(n.fm.shortcode), n);
    return places;
}

/** Whether a parent list reaches `target` through the places' own `data.parents`. */
function reaches(parents, target, places) {
    const seen = new Set();
    const queue = [...(Array.isArray(parents) ? parents : [])];
    while (queue.length) {
        const code = queue.shift();
        if (code === target) return true;
        if (seen.has(code)) continue;
        seen.add(code);
        const up = places.get(code)?.fm.data?.parents;
        if (Array.isArray(up)) queue.push(...up);
    }
    return false;
}

/**
 * The notes that belong to Kalihara.
 *
 * @param {ReturnType<typeof readNotes>} notes
 * @returns {Set<object>}
 */
export function kaliharaNotes(notes) {
    const places = placeIndex(notes);
    const out = new Set();
    for (const note of notes) {
        const { fm } = note;
        const d = fm.data && typeof fm.data === "object" ? fm.data : {};
        const tags = Array.isArray(fm.tags) ? fm.tags.map(String) : [];
        let yes = false;
        if (note.address && KALIHARA_ADDRESSES.has(note.address)) yes = true;
        else if (tags.some((t) => KALIHARA_TAGS.has(t))) yes = true;
        else if (d.culture === KALIHARAN_CULTURE) yes = true;
        else if (typeof d.packFolder === "string" && /kalihara|tharivaan/.test(d.packFolder))
            yes = true;
        else if (
            fm.type === "place" &&
            (String(fm.shortcode) === CONTINENT || reaches(d.parents, CONTINENT, places))
        )
            yes = true;
        else if (
            Array.isArray(d.homes) &&
            d.homes.some((h) => h === CONTINENT || reaches([h], CONTINENT, places))
        )
            yes = true;
        if (yes) out.add(note);
    }
    return out;
}

/** Print findings to stderr and a summary to stdout; returns the exit status. */
export function report(label, findings, summary = []) {
    for (const f of findings) console.error(format(f));
    for (const s of summary) console.log(s);
    console.log(`${label}: ${findings.length} finding${findings.length === 1 ? "" : "s"}`);
    return findings.length ? 1 : 0;
}

/**
 * Runs a guard from the command line. `--help` or `-h` prints the usage and
 * returns 0 without reading the tree; otherwise the first argument names the
 * directory holding `assets/content`, the current directory when absent.
 *
 * @param {string[]} argv The arguments after the script.
 * @param {string} usage The usage text.
 * @param {(root: string) => number} main The guard's entry point.
 * @returns {number} The exit status.
 */
export function runCli(argv, usage, main) {
    if (argv.includes("--help") || argv.includes("-h")) {
        console.log(usage);
        return 0;
    }
    return main(argv[0] ?? ".");
}
