/*
 * This file is part of the Song of Heroic Lands (SoHL) system for Foundry VTT.
 * Copyright (c) 2024-2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 *
 * This work is licensed under the GNU General Public License v3.0 (GPLv3).
 * You may copy, modify, and distribute it under the terms of that license.
 *
 * For full terms, see the LICENSE.md file in the project root or visit:
 * https://www.gnu.org/licenses/gpl-3.0.html
 *
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The prose gate over the body prose of the content notes.
 *
 * `node utils/prose-lint.mjs [--base <ref>] [--files a.md b.md] [--json]`
 * `[--baseline] [--help]`
 *
 * A note is in scope when any line below its frontmatter is added, changed or
 * deleted against `--base` (default `gitea/main`, else `origin/main`): a
 * paragraph, a heading, a table row, a definition line, a verse line, a code
 * fence or a comment. A change confined to the frontmatter does not bring a note
 * in, and neither does a changeset. An in-scope note is read whole. `--files`
 * reads the named files whole, and `--baseline` counts every rule over every
 * note without failing.
 *
 * What is read: paragraphs, list items, blockquotes and definition lines (a line
 * that starts with `: `, with its indented continuation lines) below the
 * frontmatter. Not read: headings, tables, attribute lines that start with `{`,
 * code fences, HTML comments, verse blocks (`::: {.verse ...}`), lines of a
 * blockquote that end in `/` (verse), and `literature` notes. Wikilinks and
 * markdown are reduced to their display text before measuring, and an inline
 * code span counts as one word that no rule reads. Words inside
 * `::: {lang=aelw ...}` blocks and `[...]{lang=aelw}` spans are Aelwythi
 * language text.
 *
 * Hard failures (errors):
 *
 * 1. **`banned-phrase`**: a testament to, woven into, echoes of, whispers of,
 *    steeped in, and stands as followed by a noun phrase (`stands as a
 *    reminder`, not `stands as it did`).
 * 2. **`archaic`**: ere, whence, wherein, betwixt, nigh, thus, in narration:
 *    text inside double quotation marks and Aelwythi language text is exempt.
 * 3. **`not-x-but-y`**, in narration: a sentence that opens `Not ... but`
 *    (except `Not every`, `Not all` and other quantifiers); `not just`, `not
 *    only`, `not merely` or `not so much` followed by `but`; `is`, `are`, `was`
 *    or `were not` followed by a determiner and later a `but` that does not
 *    open a clause with a subject pronoun, `there`, `this` or `that`; `less of
 *    X than of Y`, `less like X than like Y`, `less as X than as Y`, and `less
 *    a X than a Y`. A plain comparison (`less dangerous than`, `less in summer
 *    than in spring`) and two clauses joined by `but` (`could not swim, but`,
 *    `was not a large town, but it held`) pass.
 * 4. **`em-dash`**: an em dash or a spaced double hyphen anywhere except an
 *    attribution line, a line that starts with `— ` (or `> — `) and holds no
 *    other em dash.
 * 5. **`inverted`**: a sentence opening Long have, Rare is, Rare are, Never has,
 *    Seldom, Gone are, Little did or Not since.
 *
 * Warnings:
 *
 * 1. **`long-sentence`**: a sentence of more than 40 words.
 * 2. **`avg-sentence`**: the mean sentence length of the note above 20 words.
 * 3. **`grade`**: a Flesch-Kincaid grade above 10 for a note of 120 words or
 *    more. Capitalized words that do not start a sentence, and every word of the
 *    note's name fields and wikilink display text that starts with a capital,
 *    count as one syllable. Syllables are vowel groups of up to two letters
 *    after a silent final `e`, `es` or `ed` is dropped, and a word has at least
 *    one.
 * 4. **`opener`**: a sentence opening Beneath, Amid, Amidst, Where, Although,
 *    Though, While, Whereas, Despite, Within or Throughout whose first comma
 *    falls after the eighth word.
 * 5. **`proper-nouns`**: a sentence with more than one new name, or a
 *    paragraph with more than two. A name is a run of capitalized words that
 *    does not start the sentence; it is new when none of its words has
 *    appeared earlier in the note. Lists, definition lines and See Also are
 *    exempt.
 * 6. **`of-chain`**: more than two `of` in 12 words without a comma.
 * 7. **`yet`**: `yet` at the start of a clause.
 *
 * Each finding prints as `<severity> <rule> <file>:<line> <text>`. The exit
 * status is 1 when an error was found or an argument is not understood, and 0
 * otherwise.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CONTENT_DIR = "assets/content";

export const HARD_RULES = ["banned-phrase", "archaic", "not-x-but-y", "em-dash", "inverted"];
export const WARNING_RULES = [
    "long-sentence",
    "avg-sentence",
    "grade",
    "opener",
    "proper-nouns",
    "of-chain",
    "yet",
];
export const RULES = [...HARD_RULES, ...WARNING_RULES];

const LONG_SENTENCE = 40;
const AVERAGE_LIMIT = 20;
const GRADE_LIMIT = 10;
const GRADE_MIN_WORDS = 120;
const OPENER_COMMA_LIMIT = 8;

const DETERMINER = "(?:a|an|the|his|her|its|their|our|my|your|this|that|these|those|one)";
const BANNED = new RegExp(
    "\\b(?:a testament to|woven into|echoes of|whispers of|steeped in|" +
        `stands as (?:${DETERMINER}|both|proof|witness|evidence))\\b`,
    "i",
);
const ARCHAIC = /\b(?:ere|whence|wherein|betwixt|nigh|thus)\b/i;
const NOT_BUT = [
    /^\s*Not\s+(?!every\b|all\b|many\b|much\b|far\b|long\b|least\b|once\b|one\b|since\b|until\b|quite\b|always\b|everyone\b|everything\b|everybody\b|enough\b)[^.;!?]*?\bbut\b/,
    /\bnot\s+(?:just|only|merely|so\s+much)\s+[^.;!?]*?\bbut\b/i,
    new RegExp(
        "\\b(?:(?:is|are|was|were)\\s+not|isn['’]t|aren['’]t|wasn['’]t|weren['’]t)\\s+" +
            `${DETERMINER}\\s+[^.;!?]*?\\bbut\\b(?!\\s+(?:it|he|she|they|we|I|you|there|this|that)\\b)`,
        "i",
    ),
];
const LESS_THAN = [
    /\bless\s+(of|like|as)\s+[^.;!?]{1,60}?\s+than\s+\1\b/i,
    /\bless\s+an?\s+[^.;!?]{1,60}?\s+than\s+an?\b/i,
];
const INVERTED = /^(?:Long have|Rare is|Rare are|Never has|Seldom\b|Gone are|Little did|Not since)/;
const OPENERS = new Set(
    "beneath amid amidst where although though while whereas despite within throughout".split(" "),
);
const ABBREVIATION =
    /(?:\b(?:Mr|Mrs|Ms|Dr|St|Mt|No|Nos|vs|etc|cf|Fr|Sr|Jr|Capt|Col|Gen|Lt|Sgt|Ft)|\b[A-Z]|e\.g|i\.e)\.$/;

/** The words of a string that start with a capital letter. */
function capitalizedWords(s) {
    return (s.match(/\p{Lu}[\p{L}'’-]*/gu) ?? []).map((w) => w.toLowerCase());
}

/** The text of a markdown line with links, spans, emphasis and tags reduced to display text. */
function cleanSegment(s, displays) {
    let t = s
        .replace(/`[^`]*`/g, "code")
        .replace(/<!--.*?-->/g, "")
        .replace(/<[^>]+>/g, "");
    t = t.replace(/\[\[([^\]|]*)\|([^\]]*)\]\]/g, (_, _target, shown) => {
        displays.push(shown);
        return shown;
    });
    t = t.replace(/\[\[([^\]]*)\]\]/g, (_, target) => {
        displays.push(target);
        return target;
    });
    t = t.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1");
    t = t.replace(/\[([^\]]*)\]\{[^}]*\}/g, "$1");
    t = t.replace(/\{[^}]*\}/g, "");
    t = t.replace(/[*`]/g, "");
    t = t.replace(/(^|[^\p{L}\p{N}])_+/gu, "$1").replace(/_+(?=[^\p{L}\p{N}]|$)/gu, "");
    return t;
}

/** A line cleaned to display text, with a parallel flag for each character that is Aelwythi text. */
function cleanLine(raw, wholeAelw, displays) {
    if (wholeAelw) {
        const text = cleanSegment(raw, displays);
        return { text, aelw: Array.from({ length: text.length }, () => true) };
    }
    let text = "";
    const aelw = [];
    let last = 0;
    const push = (seg, flag) => {
        const c = cleanSegment(seg, displays);
        text += c;
        for (let i = 0; i < c.length; i++) aelw.push(flag);
    };
    for (const m of raw.matchAll(/\[([^\]]*)\]\{[^}]*lang=aelw[^}]*\}/g)) {
        push(raw.slice(last, m.index), false);
        push(m[1], true);
        last = m.index + m[0].length;
    }
    push(raw.slice(last), false);
    return { text, aelw };
}

/**
 * Reads a note into its prose paragraphs, its em-dash findings, and the set of
 * line numbers that are body prose.
 */
export function parseNote(source) {
    const lines = source.split("\n");
    let bodyStart = 0;
    let fm = [];
    if (lines[0]?.trim() === "---") {
        const close = lines.findIndex((l, i) => i > 0 && l.trim() === "---");
        if (close > 0) {
            fm = lines.slice(1, close);
            bodyStart = close + 1;
        }
    }
    const literature = fm.some((l) => /^subType:\s*literature\b/.test(l));
    const names = new Set();
    for (const l of fm) {
        const m = l.match(/\b(?:full|short|name|names|aka|aliases?|plural|title)\s*:\s*(.*)$/);
        if (m) for (const w of capitalizedWords(m[1])) names.add(w);
    }
    const displays = [];
    const paragraphs = [];
    const proseLines = new Set();
    const emDashes = [];
    const stack = [];
    let fence = false;
    let comment = false;
    let section = "";
    let current = null;
    const close = () => {
        if (current) paragraphs.push(current);
        current = null;
    };
    for (let i = bodyStart; i < lines.length; i++) {
        const number = i + 1;
        let line = lines[i];
        if (/^\s*```/.test(line)) {
            fence = !fence;
            close();
            continue;
        }
        if (fence) continue;
        if (comment) {
            if (line.includes("-->")) comment = false;
            close();
            continue;
        }
        line = line.replace(/<!--.*?-->/g, "");
        if (line.includes("<!--")) {
            comment = true;
            close();
            continue;
        }
        const marker = line.match(/^\s*:::\s*(.*)$/);
        if (marker) {
            close();
            const rest = marker[1].trim();
            if (rest === "") stack.pop();
            else stack.push({ verse: /\.verse\b/.test(rest), aelw: /lang=aelw/.test(rest) });
            continue;
        }
        if (stack.some((f) => f.verse)) {
            close();
            continue;
        }
        const heading = line.match(/^#{1,6}\s+(.*)$/);
        if (heading) {
            close();
            section = heading[1].toLowerCase();
            continue;
        }
        if (/^\s*\|/.test(line) || /^\s*\{/.test(line)) {
            close();
            continue;
        }
        if (line.trim() === "") {
            close();
            continue;
        }
        const attribution = /^(?:>\s*)*— /.test(line.trim());
        let rest = line.trim();
        let quote = false;
        while (rest.startsWith(">")) {
            quote = true;
            rest = rest.slice(1).trim();
        }
        if (rest === "") {
            close();
            continue;
        }
        if (quote && /\/$/.test(rest)) {
            close();
            continue;
        }
        const definition = !quote && line.match(/^ {0,3}:\s+/);
        const listMarker = !definition && rest.match(/^(?:[-*+]|\d+[.)])\s+/);
        if (definition) rest = line.slice(definition[0].length).trim();
        else if (listMarker) rest = rest.slice(listMarker[0].length);
        const kind =
            definition ? "definition"
            : listMarker ? "list"
            : quote ? "quote"
            : "p";
        const continues =
            current &&
            !definition &&
            !listMarker &&
            (current.kind === kind ||
                current.kind === "list" ||
                (current.kind === "definition" && /^\s/.test(line)));
        if (!continues) close();
        if (!current) {
            current = {
                kind,
                line: number,
                section,
                seeAlso: /see also/.test(section),
                lines: [],
            };
        }
        const wholeAelw = stack.some((f) => f.aelw);
        const unquoted = rest.replace(/`[^`]*`/g, "");
        const forDash = attribution ? unquoted.replace(/^— /, "") : unquoted;
        if (/—|\s--\s/.test(forDash)) emDashes.push({ line: number, text: rest });
        current.lines.push({ number, ...cleanLine(rest, wholeAelw, displays) });
        proseLines.add(number);
    }
    close();
    for (const d of displays) for (const w of capitalizedWords(d)) names.add(w);
    return { paragraphs, proseLines, emDashes, names, literature, bodyStart, lines };
}

/** Joins a paragraph's cleaned lines and maps offsets back to line numbers. */
function assemble(paragraph) {
    let text = "";
    const aelw = [];
    const starts = [];
    for (const l of paragraph.lines) {
        if (text !== "") {
            text += " ";
            aelw.push(false);
        }
        starts.push({ at: text.length, line: l.number });
        text += l.text;
        aelw.push(...l.aelw);
    }
    // Characters between a pair of double quotation marks, the marks included.
    const masked = [];
    let straight = false;
    let curly = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === '"') {
            masked.push(true);
            straight = !straight;
            continue;
        }
        if (ch === "“") curly = true;
        masked.push(straight || curly);
        if (ch === "”") curly = false;
    }
    return { text, aelw, starts, quoted: masked };
}

function lineAt(starts, offset) {
    let line = starts[0].line;
    for (const s of starts) if (s.at <= offset) line = s.line;
    return line;
}

/** Splits assembled paragraph text into sentences with their offsets. */
function sentencesOf(asm) {
    const { text } = asm;
    const out = [];
    let from = 0;
    const re = /[.!?]+["”')\]]*\s+(?=["“(\[]?\p{Lu})/gu;
    for (const m of text.matchAll(re)) {
        const end = m.index + m[0].trimEnd().length;
        if (ABBREVIATION.test(text.slice(0, end).slice(-12).replace(/^.*\s/, ""))) continue;
        out.push([from, end]);
        from = m.index + m[0].length;
    }
    if (from < text.length) out.push([from, text.length]);
    return out
        .map(([s, e]) => {
            let a = s;
            while (a < e && /\s/.test(text[a])) a++;
            return { start: a, end: e };
        })
        .filter((s) => s.end > s.start)
        .map((s) => {
            const plain = text.slice(s.start, s.end);
            const narration = [...plain]
                .map((ch, i) => (asm.aelw[s.start + i] || asm.quoted[s.start + i] ? " " : ch))
                .join("");
            const grade = [...plain].filter((_, i) => !asm.aelw[s.start + i]).join("");
            return { ...s, plain, narration, grade, line: lineAt(asm.starts, s.start) };
        });
}

const wordsOf = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));

/** The syllables of a word by the vowel-group heuristic the header documents. */
export function syllables(word) {
    let w = word.toLowerCase().replace(/[^a-z]/g, "");
    if (w.length <= 3) return 1;
    w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
    return Math.max(1, (w.match(/[aeiouy]{1,2}/g) ?? []).length);
}

function gradeOf(sentences, names) {
    let words = 0;
    let syl = 0;
    let count = 0;
    for (const s of sentences) {
        const ws = wordsOf(s.grade);
        if (ws.length === 0) continue;
        count++;
        ws.forEach((raw, i) => {
            const w = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
            if (w === "") return;
            words++;
            const capital = /^\p{Lu}/u.test(w) && w !== "I";
            if (capital && (i > 0 || names.has(w.toLowerCase()))) syl += 1;
            else syl += syllables(w);
        });
    }
    if (count === 0 || words === 0) return { words: 0, grade: 0 };
    return { words, grade: 0.39 * (words / count) + 11.8 * (syl / words) - 15.59 };
}

/** The runs of capitalized words in a sentence that do not start it. */
function nameRuns(sentence) {
    const tokens = sentence.split(/\s+/).filter(Boolean);
    const runs = [];
    let run = null;
    let first = true;
    for (const tok of tokens) {
        const word = tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
        const isWord = /[\p{L}\p{N}]/u.test(word);
        if (isWord && first) {
            first = false;
            run = null;
            continue;
        }
        const capital = isWord && /^\p{Lu}/u.test(word) && word !== "I";
        if (capital) {
            if (!run) {
                run = [];
                runs.push(run);
            }
            run.push(word.replace(/['’]s$/, ""));
        } else if (isWord) {
            run = null;
        }
        if (/[,;:]$/.test(tok)) run = null;
    }
    return runs;
}

function ofChain(sentence) {
    for (const phrase of sentence.split(/[,;:()—]/)) {
        const ws = wordsOf(phrase).map((w) => w.toLowerCase());
        for (let i = 0; i + 1 <= Math.max(1, ws.length - 11); i++) {
            if (ws.slice(i, i + 12).filter((w) => w === "of").length > 2) return true;
        }
    }
    return false;
}

const snippet = (s, n = 80) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/**
 * Lints one note's text. Returns its findings and the counts it measured.
 */
export function lintNote(source, file = "note.md") {
    const note = parseNote(source);
    const findings = [];
    const add = (severity, rule, line, text) => findings.push({ severity, rule, file, line, text });
    if (note.literature) return { findings, sentences: 0, words: 0, skipped: true };
    for (const d of note.emDashes) add("error", "em-dash", d.line, snippet(d.text));

    const all = [];
    const seen = new Set(note.names);
    for (const p of note.paragraphs) {
        const asm = assemble(p);
        const sentences = sentencesOf(asm);
        let newInParagraph = 0;
        for (const s of sentences) {
            all.push(s);
            const n = wordsOf(s.plain).length;
            if (n > LONG_SENTENCE) {
                add("warning", "long-sentence", s.line, `${n} words: ${snippet(s.plain, 50)}`);
            }
            const banned = s.plain.match(BANNED);
            if (banned) add("error", "banned-phrase", s.line, `"${banned[0]}"`);
            const arch = s.narration.match(ARCHAIC);
            if (arch) add("error", "archaic", s.line, `"${arch[0]}"`);
            const frame = [...NOT_BUT, ...LESS_THAN]
                .map((re) => s.narration.match(re))
                .find(Boolean);
            if (frame) add("error", "not-x-but-y", s.line, snippet(frame[0].trim(), 60));
            const lead = s.plain.replace(/^["“'(\[]+/, "");
            const inv = lead.match(INVERTED);
            if (inv) add("error", "inverted", s.line, `"${inv[0]}"`);

            const words = wordsOf(lead);
            const first = words[0]?.replace(/[^\p{L}]/gu, "").toLowerCase();
            if (first && OPENERS.has(first)) {
                const at = words.findIndex((w) => /,$/.test(w));
                if (at + 1 > OPENER_COMMA_LIMIT) {
                    add(
                        "warning",
                        "opener",
                        s.line,
                        `${first} opener, first comma after word ${at + 1}`,
                    );
                }
            }
            if (/(?:^|[,;:—]\s*)yet\b/i.test(s.plain)) {
                add("warning", "yet", s.line, snippet(s.plain, 60));
            }
            if (ofChain(s.plain)) add("warning", "of-chain", s.line, snippet(s.plain, 60));

            const runs = nameRuns(s.plain);
            const fresh = [];
            for (const run of runs) {
                if (run.every((w) => !seen.has(w.toLowerCase()))) fresh.push(run.join(" "));
            }
            const exempt = p.kind === "list" || p.kind === "definition" || p.seeAlso;
            if (!exempt) {
                newInParagraph += fresh.length;
                if (fresh.length > 1) {
                    add(
                        "warning",
                        "proper-nouns",
                        s.line,
                        `${fresh.length} new names: ${fresh.join(", ")}`,
                    );
                }
            }
            for (const w of wordsOf(s.plain)) {
                const bare = w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "").toLowerCase();
                if (/^\p{Lu}/u.test(w.replace(/^[^\p{L}]+/u, "")))
                    seen.add(bare.replace(/['’]s$/, ""));
            }
        }
        if (newInParagraph > 2) {
            add("warning", "proper-nouns", p.line, `${newInParagraph} new names in one paragraph`);
        }
    }

    const measured = all.filter((s) => wordsOf(s.plain).length >= 3);
    const total = measured.reduce((a, s) => a + wordsOf(s.plain).length, 0);
    if (measured.length > 0) {
        const mean = total / measured.length;
        if (mean > AVERAGE_LIMIT) {
            add(
                "warning",
                "avg-sentence",
                measured[0].line,
                `mean ${mean.toFixed(1)} words over ${measured.length} sentences`,
            );
        }
    }
    const g = gradeOf(measured, note.names);
    if (g.words >= GRADE_MIN_WORDS && g.grade > GRADE_LIMIT) {
        add(
            "warning",
            "grade",
            measured[0].line,
            `Flesch-Kincaid grade ${g.grade.toFixed(1)} over ${g.words} words`,
        );
    }
    findings.sort((a, b) => a.line - b.line);
    return { findings, sentences: measured.length, words: total, skipped: false };
}

function git(args, cwd) {
    return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 28 });
}

/** The default base ref: `gitea/main` when it exists, else `origin/main`. */
export function defaultBase(cwd) {
    for (const ref of ["gitea/main", "origin/main"]) {
        try {
            git(["rev-parse", "--verify", "--quiet", ref], cwd);
            return ref;
        } catch {
            // try the next ref
        }
    }
    return null;
}

/**
 * The notes with a line below the frontmatter added, changed or deleted against
 * `base`, each with the first line of the note that brought it in.
 */
export function inScope(base, cwd, contentDir = CONTENT_DIR) {
    const diff = git(["diff", "-U0", "-M", `${base}...HEAD`, "--", contentDir], cwd);
    const result = new Map();
    let file = null;
    let parsed = null;
    for (const line of diff.split("\n")) {
        if (line.startsWith("+++ ")) {
            file = line.startsWith("+++ b/") ? line.slice(6) : null;
            parsed = null;
            if (file && (!file.endsWith(".md") || path.basename(file).startsWith("README")))
                file = null;
            if (file && fs.existsSync(path.join(cwd, file))) {
                parsed = parseNote(fs.readFileSync(path.join(cwd, file), "utf8"));
                if (parsed.literature) file = null;
            } else file = null;
            continue;
        }
        const h = line.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/);
        if (!h || !file || !parsed || result.has(file)) continue;
        const start = Number(h[1]);
        const count = h[2] === undefined ? 1 : Number(h[2]);
        // The closing frontmatter fence is line `bodyStart`; a deletion hunk
        // names the line after which the removed lines stood.
        const trigger =
            count === 0 ?
                start >= parsed.bodyStart ?
                    Math.max(start, 1)
                :   undefined
            : start + count - 1 > parsed.bodyStart ? Math.max(start, parsed.bodyStart + 1)
            : undefined;
        if (trigger !== undefined) {
            result.set(file, {
                line: trigger,
                text: snippet(parsed.lines[trigger - 1]?.trim() ?? ""),
            });
        }
    }
    return result;
}

function walk(dir, out = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else if (e.name.endsWith(".md") && !e.name.startsWith("README")) out.push(p);
    }
    return out;
}

/** Counts every rule's hits and affected notes over a content tree. */
export function baseline(root, contentDir = CONTENT_DIR) {
    const files = walk(path.join(root, contentDir)).sort();
    const hits = Object.fromEntries(RULES.map((r) => [r, 0]));
    const notes = Object.fromEntries(RULES.map((r) => [r, new Set()]));
    let checked = 0;
    let withError = 0;
    for (const f of files) {
        const r = lintNote(fs.readFileSync(f, "utf8"), path.relative(root, f));
        if (r.skipped) continue;
        checked++;
        if (r.findings.some((x) => x.severity === "error")) withError++;
        for (const x of r.findings) {
            hits[x.rule]++;
            notes[x.rule].add(f);
        }
    }
    return {
        checked,
        withError,
        rules: RULES.map((rule) => ({ rule, hits: hits[rule], notes: notes[rule].size })),
    };
}

export const USAGE = `Usage: node utils/prose-lint.mjs [options]

Checks the body prose of content notes against the writing rules.

Options:
  --base <ref>        Compare HEAD with <ref> to find the notes in scope: any
                      note with a line below its frontmatter added, changed or
                      deleted. Default: gitea/main when it exists, else
                      origin/main.
  --files <file>...   Read the named files whole instead of finding a scope.
  --baseline          Count every rule over every note and never fail.
  --json              Print the result as JSON instead of one line a finding.
  --help              Print this text and exit.

Exit status:
  0  no error was found (warnings do not count), or --baseline or --help ran
  1  an error was found, or an argument is not understood`;

class UsageError extends Error {}

function parseArgs(argv) {
    const o = { files: [], json: false, baseline: false, base: null, help: false };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--help" || a === "-h") o.help = true;
        else if (a === "--json") o.json = true;
        else if (a === "--baseline") o.baseline = true;
        else if (a === "--base") {
            if (i + 1 >= argv.length) throw new UsageError("--base needs a ref");
            o.base = argv[++i];
        } else if (a === "--files") {
            while (i + 1 < argv.length && !argv[i + 1].startsWith("--")) o.files.push(argv[++i]);
            o.filesMode = true;
        } else throw new UsageError(`unknown argument ${a}`);
    }
    return o;
}

/** Runs the gate; returns the exit status. */
export function main(argv = process.argv.slice(2), cwd = process.cwd(), out = console.log) {
    let o;
    try {
        o = parseArgs(argv);
    } catch (e) {
        if (!(e instanceof UsageError)) throw e;
        out(`prose-lint: ${e.message}\n\n${USAGE}`);
        return 1;
    }
    if (o.help) {
        out(USAGE);
        return 0;
    }
    const top = git(["rev-parse", "--show-toplevel"], cwd).trim();
    if (o.baseline) {
        const b = baseline(top);
        if (o.json) out(JSON.stringify(b, null, 2));
        else {
            out(`baseline: ${b.checked} notes, ${b.withError} with a hard failure`);
            for (const r of b.rules) {
                const kind = HARD_RULES.includes(r.rule) ? "error" : "warning";
                out(`baseline ${kind} ${r.rule}: ${r.hits} hits in ${r.notes} notes`);
            }
        }
        return 0;
    }
    const targets = [];
    if (o.filesMode) {
        for (const f of o.files) targets.push({ file: f, reason: "--files" });
    } else {
        const base = o.base ?? defaultBase(top);
        if (!base) throw new Error("no base ref: pass --base <ref>");
        for (const [file, why] of inScope(base, top)) {
            targets.push({ file, reason: `body line ${why.line}: ${why.text}` });
        }
    }
    const findings = [];
    const scope = [];
    for (const t of targets) {
        const full = path.resolve(top, t.file);
        const r = lintNote(fs.readFileSync(full, "utf8"), path.relative(top, full));
        if (r.skipped) continue;
        scope.push({ file: path.relative(top, full), reason: t.reason });
        findings.push(...r.findings);
    }
    const errors = findings.filter((f) => f.severity === "error").length;
    const warnings = findings.length - errors;
    if (o.json) {
        out(JSON.stringify({ scope, findings, errors, warnings }, null, 2));
    } else {
        for (const s of scope) out(`info scope ${s.file} ${s.reason}`);
        for (const f of findings) out(`${f.severity} ${f.rule} ${f.file}:${f.line} ${f.text}`);
        out(`prose-lint: ${scope.length} notes in scope, ${errors} errors, ${warnings} warnings`);
    }
    return errors > 0 ? 1 : 0;
}

/** Whether `argv1` names this module, through any symlink in either path. */
export function isEntry(argv1, moduleUrl = import.meta.url) {
    if (!argv1) return false;
    try {
        return fs.realpathSync(argv1) === fs.realpathSync(fileURLToPath(moduleUrl));
    } catch {
        return false;
    }
}

if (isEntry(process.argv[1])) {
    process.exitCode = main();
}
