/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The invented-observer guard (`npm run lint:observer`).
 *
 * House prose stops at the fact. A clause that appends a hypothetical person who
 * notices, judges or corrects it is filler: "..., and a Nordman will tell you
 * ...", "...--and a clerk would notice ...", "..., and anyone who has seen one
 * knows ...", "..., and you will find ...". The remedy is to end the sentence at
 * the fact, or to make the consequence the subject.
 *
 * Three shapes are refused in note prose:
 *
 * - `, and a/an <person> will|would|can|could <perceive or react>`, also after a
 *   dash or a semicolon;
 * - `, and anyone who ... <perceives>`, with or without a modal;
 * - `, and you will|would|can|could find|notice|discover`.
 *
 * One shape is reported as a warning and does not fail the run:
 *
 * - `, and the/every/any/each <subject> will|would|can|could <perceive or react>`,
 *   with only the verbs that perceive or react whatever follows them ("and the
 *   village will say so", "and every carter can say why").
 *
 * The verb list is narrow on purpose: "and a windstorm can bury a camp" and
 * "and a craftsperson can tell when a repair conceals damage" state a capacity
 * or a hazard and pass. A speaker's words inside quotation marks pass, because
 * the note attributes them.
 *
 * Only notes are read: the files under `assets/content` whose frontmatter gives
 * a type and a shortcode, as the note index finds them. A file without such
 * frontmatter, such as a README or the style guide that quotes the shape in
 * order to forbid it, is not a note. Within a note, frontmatter, code fences and
 * `.verse` divs (verse is not house prose) are not read.
 *
 * Findings are written `file:line:column: error: message`, the path first and
 * relative to the working directory, to stderr; the summary goes to stdout and the
 * exit status is 1 when there is an error. Warnings never change the exit status.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { noteFiles } from "./note-index.mjs";

/** The opener of a verse div: `::: {.verse …}` or `:::verse {…}`. */
const VERSE_DIV = /^\s*:::\s*(?:\{\.verse(?:\s[^}]*)?\}|verse\s*\{[^}]*\})\s*$/;

const MODAL =
    "(?:will|would|can|could)(?:\\s+(?:also|always|usually|soon|quickly|never|not|easily|still|generally|readily|immediately|simply|at\\s+once))?";

/** Verbs that perceive or react whatever follows them. */
const STRONG =
    "(?:say|notice|spot|recogni[sz]e|correct|object|point\\s+out|remark|distinguish|judge|detect|guess|laugh|wince|smile|frown|sneer|scoff|observe|make\\s+out|work\\s+out|mistake)";

/** What a plain verb must be followed by to count as perceiving something. */
const COMPLEMENT =
    "(?=\\s+(?:at\\b|in\\s+a\\b|by\\b|that\\b|why\\b|how\\b|what\\b|whether\\b|the\\s+difference|it\\b|him\\b|her\\b|them\\b|you\\b|me\\b|from\\b|apart\\b|straight\\b))";

/** Verbs that also name a plain capacity, so they count only with a perceived object. */
const WEAK = `(?:tell|see|hear|smell|find|know|read|identify)${COMPLEMENT}`;

/** Third-person verbs after `anyone who ...`. */
const THIRD = `(?:(?:notices|spots|recogni[sz]es|corrects|objects|remarks|distinguishes|detects|observes|judges|guesses)|(?:tells|sees|hears|smells|finds|knows|reads|identifies)${COMPLEMENT})`;

const SUBJECT =
    "(?:(?!(?:who|that|which|whose)\\b)[\\p{L}'’-]+\\s+){0,3}(?!(?:who|that|which|whose)\\b)[\\p{L}'’-]+";

const PERSON = `[,—–;]\\s?and\\s+(?:a|an)\\s+${SUBJECT}\\s+${MODAL}\\s+(?:${STRONG}|${WEAK})\\b`;
const ANYONE = `[,—–]\\s?and\\s+(?:anyone|anybody)\\s+(?:[\\p{L}'’-]+\\s+){0,8}?(?:${THIRD}|${MODAL}\\s+(?:${STRONG}|${WEAK}))\\b`;
const YOU = `[,—–]\\s?and\\s+you\\s+${MODAL}\\s+(?:find|notice|discover)\\b`;

const OBSERVER = new RegExp(`${PERSON}|${ANYONE}|${YOU}`, "giu");

const DETERMINED = `[,—–;]\\s?and\\s+(?:the|every|any|each)\\s+${SUBJECT}\\s+${MODAL}\\s+${STRONG}\\b`;

/** The report-only shape: a determiner other than a/an before a perceiving verb. */
const DETERMINED_OBSERVER = new RegExp(DETERMINED, "giu");

/**
 * @param {string} line
 * @param {number} index
 * @returns {boolean} whether `index` falls inside a quotation on the line
 */
function inQuotation(line, index) {
    const before = line.slice(0, index);
    const straight = (before.match(/"/g) ?? []).length % 2 === 1;
    const curly = (before.match(/“/g) ?? []).length > (before.match(/”/g) ?? []).length;
    return straight || curly;
}

/**
 * @param {string} file path shown in the finding
 * @param {string} text the note
 * @param {RegExp} [pattern] the shape to find
 * @param {"error" | "warning"} [severity] the severity written in each finding
 * @returns {string[]} one finding per observer clause in the note's prose
 */
export function findObservers(file, text, pattern = OBSERVER, severity = "error") {
    const lines = text.split("\n");
    let i = 0;
    if (lines[0]?.trim() === "---") {
        i = lines.findIndex((l, j) => j > 0 && l.trim() === "---") + 1;
        if (i === 0) return [];
    }
    const findings = [];
    let fence = null;
    let inVerse = false;
    for (; i < lines.length; i++) {
        const line = lines[i];
        if (inVerse) {
            if (/^\s*:::\s*$/.test(line)) inVerse = false;
            continue;
        }
        if (!fence && VERSE_DIV.test(line)) {
            inVerse = true;
            continue;
        }
        const opener = line.match(/^\s*(`{3,}|~{3,})\s*(\w*)/);
        if (fence) {
            if (
                opener &&
                opener[1][0] === fence[0] &&
                opener[1].length >= fence.length &&
                !opener[2]
            )
                fence = null;
            continue;
        }
        if (opener) {
            fence = opener[1];
            continue;
        }
        for (const m of line.matchAll(pattern)) {
            if (inQuotation(line, m.index)) continue;
            findings.push(
                `${file}:${i + 1}:${m.index + 1}: ${severity}: "${m[0].trim()}" appends an invented observer; stop at the fact or make the consequence the subject`,
            );
        }
    }
    return findings;
}

/**
 * @param {string} file path shown in the finding
 * @param {string} text the note
 * @returns {string[]} one warning per report-only observer clause in the note's prose
 */
export function findDeterminedObservers(file, text) {
    return findObservers(file, text, DETERMINED_OBSERVER, "warning");
}

/**
 * @param {string} root The directory holding `assets/content`.
 * @returns {string[]} every note's path, relative to the working directory
 */
function notes(root) {
    return noteFiles(root).map((file) => path.join(root, file));
}

/**
 * @param {string} [root] The directory holding `assets/content`.
 * @returns {string[]} every error across the notes
 */
export function scan(root = ".") {
    return notes(root).flatMap((f) => findObservers(f, fs.readFileSync(f, "utf8")));
}

/**
 * @param {string} [root] The directory holding `assets/content`.
 * @returns {string[]} every warning across the notes
 */
export function scanWarnings(root = ".") {
    return notes(root).flatMap((f) => findDeterminedObservers(f, fs.readFileSync(f, "utf8")));
}

/** Prints the findings and the summary; returns the exit status. */
export function main() {
    const findings = scan();
    const warnings = scanWarnings();
    for (const f of [...findings, ...warnings]) console.error(f);
    const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
    console.log(
        `observer-shape: ${plural(findings.length, "error")}, ${plural(warnings.length, "warning")}`,
    );
    return findings.length ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    process.exitCode = main();
}
