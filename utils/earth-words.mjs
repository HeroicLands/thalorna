/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The Earth-word guard (`npm run lint:earth-words`).
 *
 * Every native form of a language note is compared with word lists the person
 * running the check keeps locally: the words (`data.words[].form` and
 * `data.words[].variants`), every name
 * in the name lists (`data.names`, apart from `pattern`, `metadata` and the
 * English lists under `en`), and the register names whose tongue is the
 * language's own (`data.register[].name`; the tongues `translation`, `gloss`,
 * `kept`, `exonym…` and `other…` name forms that are not native and are left
 * out). The repository holds no list and no word of any real language.
 *
 * - **An Earth collision is an error.** The word's normalized form equals a
 *   whole word in a list of the language its culture is modelled on
 *   (`SOURCES`). Form alone decides it, except for the two languages in
 *   `MEANING_REQUIRED`, whose short words collide constantly: there the word
 *   must also share a meaning with the list's gloss. A form of one or two
 *   letters is a syllable that nearly every language has as a word, so
 *   elsewhere it is not compared. A form in `RULED_KEPT` is one the owner has
 *   ruled to keep in its note, and is not reported there. A match in any other
 *   list is coincidence and is not reported, and a stem or root inside a word
 *   never counts, so a stem or affix written with a hyphen at either end
 *   (`hrafn-`, `-ar`) is not compared. A language with no human model has no
 *   list and no check.
 *
 * **The lists.** Every `<language>.txt` in the word-list directories holds one
 * form per line; lists of one name in several directories merge. A
 * `<language>.tsv` beside it carries glosses, one entry per line, the form in
 * the first tab-separated column and the gloss in the last. A form may stand on
 * several lines, one per sense. Raw boundary hyphens and explicit bound classes
 * in the second column identify roots and affixes; only free senses contribute
 * words and glosses. An unclassified text-only form is retained. Classification
 * happens before lists from different directories merge, so a free homonym in
 * either source remains a word. A list form of any length is loaded; which
 * forms of a note are compared is described above.
 *
 * **Meaning.** Where it is required, two glosses mean the same when they share content words: each
 * gloss is lowercased, its marks stripped and split into words of letters,
 * cleared of the function words and dictionary labels in `GLOSS_STOPWORDS`, and
 * a plural `-s`, `-es` or `-ies` reduced to its singular. The glosses agree
 * when the words they share are at least half the shorter gloss's words. A form
 * with several senses agrees when any one does. A name or register name has no
 * gloss unless its register row states one, so in those two languages it
 * collides only when it has one.
 *
 * **The directories** are each `--wordlists <dir>`, else the `KHAZRYN_WORDLISTS`
 * environment variable (paths joined by the platform's delimiter), else
 * `lists/` and `base/` of an `earth-wordlists` clone beside the checkout (beside
 * the main checkout inside a worktree under `.claude/worktrees/`). The lists
 * are private to the person who keeps them, so a machine without them is the
 * ordinary case: when no directory holds a list, the check says so once on
 * stderr and exits 0.
 *
 * Findings are `file:line:column: severity: message [earth-words.collision]`,
 * to stderr, the code naming the rule every finding breaks; the summary goes to
 * stdout. The exit status is 1 when there is an error.
 *
 * @module
 */

import fs from "node:fs";
import path from "node:path";
import { addressOfText, noteFilesWhere } from "./note-index.mjs";
import YAML from "yaml";

/** Where the language notes live. */

/** The list whose `j` is said `h`. */
const J_AS_H = "yucatec-maya";

/**
 * The lists that romanize च as a bare `c` (IAST), whose `c` is read as `ch`:
 * Thalorna spells च as `ch`. A list `ch` (छ) is unchanged.
 */
export const C_AS_CH = new Set(["sanskrit", "hindi"]);

/** Register tongues whose names are not native forms of the language. */
const NON_NATIVE_TONGUE = /^(?:translation|gloss|kept|exonym|other)(?::|$)/;

/** Keys under `data.names` that hold no name. */
const NOT_NAMES = new Set(["pattern", "metadata", "en"]);

/** The share of the shorter gloss's content words two glosses must share to mean the same. */
const SAME_MEANING = 0.5;

/**
 * The model languages each language note is written after, as list names, by
 * the note's address. A note absent here, or with an empty list, has no human
 * model and no check.
 */
export const SOURCES = {
    "skill-aelendlng": ["welsh", "old-irish"],
    // Aelwythi speech is rendered in an older register of the reader's language.
    "skill-atarzadilng": ["persian"],
    "skill-bethunlng": ["ancient-greek", "arabic"],
    "skill-byzarnlng": ["ancient-greek", "persian", "turkish"],
    "skill-dunharlng": ["persian", "arabic"],
    "skill-ekpelulng": ["ubangian"],
    "skill-elvndrlng": ["old-french", "breton"],
    "skill-eskarilng": ["basque"],
    "skill-helonclng": ["ancient-greek"],
    "skill-jurthatlng": ["japanese"],
    // The word lists hold no kwakwala or nuu-chah-nulth list, so a Kelwanuk coinage is checked by reading.
    // The word lists hold no cree list, and the Kawiskak note states names only, so its coinages are checked by reading.
    "skill-kawiskaklng": ["cree"],
    "skill-kelwanuklng": ["kwakwala", "nuu-chah-nulth"],
    "skill-khazarlng": ["khuzdul"],
    "skill-tellumilng": ["sogdian", "tajik", "hebrew"],
    "skill-khelathlng": ["egyptian"],
    "skill-kiichek": ["yucatec-maya"],
    "skill-nordmalng": ["old-norse"],
    "skill-nyalbnlng": ["sotho-tswana", "shona"],
    "skill-okharclng": ["tamazight", "hausa"],
    // The word lists hold no mohawk or seneca list, so an Osetakona coinage is checked by reading.
    "skill-osetakonalng": ["mohawk", "seneca"],
    // Irish writes no k and no v, so most Peshtari words cannot meet an Irish one.
    "skill-peshtarilng": ["irish", "old-irish"],
    "skill-provnzlng": ["occitan", "galician", "portuguese"],
    // The word lists hold no chumash list, so a Shuqash coinage is checked by reading.
    "skill-shuqashlng": ["barbareno-chumash", "ventureno-chumash"],
    // The word lists hold no woleaian list, so a Selowe coinage is checked by reading.
    "skill-selowelng": ["woleaian"],
    "skill-senalilng": ["finnish"],
    "skill-sowideslng": ["mongolian", "turkish"],
    "skill-tantsoulng": ["chinese"],
    "skill-taruzelilng": ["akkadian", "phoenician"],
    // The word lists hold no hopi list, so a Teyumi coinage is checked by reading.
    "skill-teyumilng": ["hopi"],
    // The word lists hold no lakota list, so a Tenlaya coinage is checked by reading.
    "skill-tenlayalng": ["lakota"],
    // The word lists hold no yupik list, so a Tikupilarit coinage is checked by reading.
    "skill-tikupilaritlng": ["central-alaskan-yupik"],
    // The word lists hold no mvskoke or choctaw list, so a Tokchili coinage is checked by reading.
    "skill-tokchilng": ["mvskoke", "choctaw"],
    "skill-tarvenlng": ["spanish", "basque"],
    "skill-valtarlng": ["lingua-franca"],
    "skill-varokhlng": ["old-high-german", "old-saxon"],
    "skill-vedyarlng": ["sanskrit", "hindi"],
    // The word lists hold no East Slavic or Old East Slavic list, so a Velanthian coinage is checked by reading.
    "skill-velanthlng": ["old-east-slavic", "russian", "ukrainian", "belarusian"],
    "skill-vylarilng": ["latin"],
};

/**
 * Forms the owner has ruled to keep although they are whole Earth words, by
 * language note, each with the reason.
 */
export const RULED_KEPT = new Map([
    ["skill-nordmalng", new Map([["jarl", "English as well as Old Norse, the Nordmen's rank"]])],
    ["skill-kiichek", new Map([["ha'nal", "the root of the place name Ha'nal Shi'lan"]])],
    [
        "skill-byzarnlng",
        new Map([["pluma", "the spelling The Sayings of the First Warden quotes"]]),
    ],
    ["skill-senalilng", new Map([["sahke", "the spelling The Seven Towers quotes"]])],
    [
        "skill-elvndrlng",
        new Map([
            [
                "geir",
                "owner ruling that Pronouncing Thalorna and the word's own sound take precedence over the old French overlap",
            ],
        ]),
    ],
]);

/** The notes whose words collide only when the meaning agrees as well as the form. */
export const MEANING_REQUIRED = new Set(["skill-tantsoulng", "skill-jurthatlng"]);

/** Function words and dictionary labels a gloss's meaning does not rest on. */
const GLOSS_STOPWORDS = new Set(
    (
        "a an the of to in on at by for from with into onto upon and or nor but as is are be " +
        "been being was were it its this that these those which who whom whose what one ones " +
        "his her their our your my he she they we you i me him them us so such than then also " +
        "very any some each every all no etc especially usually often used kind sort type " +
        "alternative form forms spelling variant obsolete archaic dated rare plural singular " +
        "genitive dative accusative nominative vocative ablative instrumental locative " +
        "inflection participle romanization transliteration abbreviation synonym literally " +
        "figuratively something someone"
    ).split(" "),
);

/**
 * Reduce a form to its comparison shape: lowercase, the letters the spelling
 * guide replaces written as it writes them (`þ` as `th`, `ð` as `dh`, `ŋ` as
 * `ng`, `ß` as `ss`, `æ` as `a`, `ø` as `o`, `œ` as `e`, `ç` as `s`; the
 * hooked `ɓ`, `ɗ`, `ƙ`, `ƴ`, `ɣ` and `ɛ` as `b`, `d`, `k`, `y`, `g` and `e`),
 * marks stripped, `q` and a `c` not followed by `h` become `k`, `w` becomes
 * `v`, `ph` becomes `f`, `dh` becomes `d`, `kh` becomes `k`, doubled letters
 * stay doubled, and anything that is not a letter is dropped, the apostrophe
 * letters U+02BC, U+02BB and U+02BF among them. With `jAsH`, `j` becomes `h`. `th`, `gh` and `ch` are kept: a word spelled with one
 * of them is a different word from one spelled with `t`, `g` or `k`.
 *
 * @param {string} form
 * @param {boolean} [jAsH] - Read `j` as `h`, for a list that writes `h` as `j`.
 * @param {boolean} [cAsCh] - Read a bare `c` (not followed by `h`) as `ch`, for a list that writes च as `c`.
 * @returns {string}
 */
export function normalize(form, jAsH = false, cAsCh = false) {
    const s = form
        .toLowerCase()
        .replace(/þ/g, "th")
        .replace(/ð/g, "dh")
        .replace(/ŋ/g, "ng")
        .replace(/ß/g, "ss")
        .replace(/æ/g, "a")
        .replace(/ø/g, "o")
        .replace(/œ/g, "e")
        .replace(/ç/g, "s")
        .replace(/ɓ/g, "b")
        .replace(/ɗ/g, "d")
        .replace(/ƙ/g, "k")
        .replace(/ƴ/g, "y")
        .replace(/ɣ/g, "g")
        .replace(/ɛ/g, "e")
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replace(/[\u02BB\u02BC\u02BF]/g, "")
        .replace(/[^\p{L}]/gu, "")
        .replace(cAsCh ? /c(?!h)/g : /(?!)/g, "ch")
        .replace(/c(?!h)|q/g, "k")
        .replace(/w/g, "v")
        .replace(/ph/g, "f")
        .replace(/dh/g, "d")
        .replace(/kh/g, "k");
    return jAsH ? s.replace(/j/g, "h") : s;
}

/**
 * The checkout the `earth-wordlists` clone sits beside: this one, or the main
 * checkout when this is a worktree under `.claude/worktrees/`.
 *
 * @param {string} cwd
 * @returns {string}
 */
function checkoutRoot(cwd) {
    const at = cwd.indexOf(`${path.sep}.claude${path.sep}worktrees${path.sep}`);
    return at === -1 ? cwd : cwd.slice(0, at);
}

/**
 * The word-list directories.
 *
 * @param {string[]} argv - Arguments, of which `--wordlists <dir>` are read.
 * @param {Record<string, string|undefined>} env
 * @param {string} cwd
 * @returns {string[]}
 */
export function listDirs(argv, env, cwd) {
    const given = [];
    for (let i = 0; i < argv.length; i += 1) {
        if (argv[i] === "--wordlists") given.push(argv[i + 1]);
        else if (argv[i].startsWith("--wordlists=")) given.push(argv[i].slice(12));
    }
    if (given.length) return given;
    if (env.KHAZRYN_WORDLISTS) return env.KHAZRYN_WORDLISTS.split(path.delimiter).filter(Boolean);
    const root = checkoutRoot(cwd);
    const clone = path.join(path.dirname(root), "earth-wordlists");
    return [path.join(clone, "lists"), path.join(clone, "base")];
}

/**
 * The Earth lists in the given directories.
 *
 * @param {string[]} dirs
 * @returns {{lists: Map<string, Set<string>>, glosses: Map<string, Map<string, string[]>>}}
 */
export function loadEarth(dirs) {
    const isDir = (d) => fs.existsSync(d) && fs.statSync(d).isDirectory();
    return parseEarth(
        dirs.filter(isDir).map(
            (dir) =>
                new Map(
                    fs
                        .readdirSync(dir)
                        .sort()
                        .filter((name) => /\.(txt|tsv)$/.test(name))
                        .map((name) => [name, fs.readFileSync(path.join(dir, name), "utf8")]),
                ),
        ),
    );
}

/**
 * The Earth lists in captured file contents.
 *
 * @param {Map<string, string>[]} sources - One map per directory, in order, of file name to text.
 * @returns {{lists: Map<string, Set<string>>, glosses: Map<string, Map<string, string[]>>}}
 */
export function parseEarth(sources) {
    const lists = new Map();
    const glosses = new Map();
    const boundClasses = new Set([
        "root",
        "affix",
        "suffix",
        "prefix",
        "infix",
        "interfix",
        "circumfix",
        "combining_form",
    ]);
    const hasBoundary = (form) => /^-|-$/.test(form.trim());
    for (const files of sources) {
        for (const name of [...files.keys()].sort()) {
            if (!name.endsWith(".txt")) continue;
            const key = name.slice(0, -4);
            const local = new Set();
            for (const line of files.get(name).split("\n")) {
                if (hasBoundary(line)) continue;
                const n = normalize(line, key === J_AS_H, C_AS_CH.has(key));
                if (n) local.add(n);
            }
            const bound = new Set();
            const free = new Set();
            const localSenses = new Map();
            if (files.has(`${key}.tsv`)) {
                for (const line of files.get(`${key}.tsv`).split("\n")) {
                    const cells = line.split("\t");
                    if (cells.length < 2) continue;
                    const n = normalize(cells[0], key === J_AS_H, C_AS_CH.has(key));
                    if (!n) continue;
                    const pos = cells.length > 2 ? cells[1].trim().toLowerCase() : "";
                    if (hasBoundary(cells[0]) || boundClasses.has(pos)) {
                        bound.add(n);
                        continue;
                    }
                    free.add(n);
                    const gloss = cells[cells.length - 1].trim();
                    if (!gloss) continue;
                    if (!localSenses.has(n)) localSenses.set(n, []);
                    if (!localSenses.get(n).includes(gloss)) localSenses.get(n).push(gloss);
                }
            }
            // Classify each source before union: another directory may attest a free homonym.
            for (const n of bound) if (!free.has(n)) local.delete(n);
            const set = lists.get(key) ?? new Set();
            for (const n of local) set.add(n);
            if (set.size) lists.set(key, set);
            const senses = glosses.get(key) ?? new Map();
            for (const [n, entries] of localSenses) {
                if (!senses.has(n)) senses.set(n, []);
                for (const gloss of entries)
                    if (!senses.get(n).includes(gloss)) senses.get(n).push(gloss);
            }
            if (senses.size) glosses.set(key, senses);
        }
    }
    return { lists, glosses };
}

/** A word reduced to its singular: `-ies` to `-y`, `-es` after a sibilant, a lone `-s`. */
function singular(word) {
    if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
    if (word.length > 4 && /(s|x|z|ch|sh)es$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
    return word;
}

/**
 * The content words of a gloss.
 *
 * @param {string} gloss
 * @returns {Set<string>}
 */
function glossWords(gloss) {
    const words = gloss
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replace(/['\u2019]s\b/g, "")
        .match(/[a-z]+/g);
    return new Set((words ?? []).filter((w) => !GLOSS_STOPWORDS.has(w)).map(singular));
}

/**
 * Whether two glosses mean the same.
 *
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
export function sameMeaning(a, b) {
    const left = glossWords(a);
    const right = glossWords(b);
    if (!left.size || !right.size) return false;
    let shared = 0;
    for (const w of left) if (right.has(w)) shared += 1;
    return shared / Math.min(left.size, right.size) >= SAME_MEANING;
}

/**
 * Every native form of a language note, with where it stands: the words and
 * their variants, the names of the name lists and the native register names. A
 * variant carries its word's gloss.
 *
 * @param {string} text - The note.
 * @returns {{form: string, gloss: string, line: number, column: number}[]}
 */
export function formsOf(text) {
    const match = /^---\n([\s\S]*?)\n---/.exec(text);
    if (!match) return [];
    const lineCounter = new YAML.LineCounter();
    const doc = YAML.parseDocument(match[1], { lineCounter });
    const out = [];
    const add = (node, gloss) => {
        if (!YAML.isScalar(node) || typeof node.value !== "string") return;
        const { line, col } = lineCounter.linePos(node.range[0]);
        out.push({ form: node.value, gloss, line: line + 1, column: col });
    };
    const glossOf = (item) => {
        const gloss = item.get("gloss");
        return typeof gloss === "string" ? gloss : "";
    };
    const words = doc.getIn(["data", "words"]);
    if (YAML.isSeq(words))
        for (const item of words.items) {
            if (!YAML.isMap(item)) continue;
            add(item.get("form", true), glossOf(item));
            const variants = item.get("variants", true);
            if (YAML.isSeq(variants)) for (const v of variants.items) add(v, glossOf(item));
        }
    const walk = (node) => {
        if (YAML.isScalar(node)) add(node, "");
        else if (YAML.isSeq(node)) node.items.forEach(walk);
        else if (YAML.isMap(node))
            for (const pair of node.items)
                if (!NOT_NAMES.has(String(pair.key?.value ?? pair.key))) walk(pair.value);
    };
    walk(doc.getIn(["data", "names"], true));
    const register = doc.getIn(["data", "register"]);
    if (YAML.isSeq(register))
        for (const item of register.items) {
            if (!YAML.isMap(item)) continue;
            const tongue = item.get("tongue");
            if (typeof tongue === "string" && NON_NATIVE_TONGUE.test(tongue)) continue;
            add(item.get("name", true), glossOf(item));
        }
    return out;
}

/** The code of the rule an Earth collision breaks. */
export const COLLISION = "earth-words.collision";

/**
 * What one word collides with in its model languages' lists.
 *
 * @param {{form: string, gloss: string}} word
 * @param {ReturnType<typeof loadEarth>} earth
 * @param {string[]} sources - The list names of the word's model languages.
 * @param {boolean} [meaningRequired] - Whether the meaning must agree too.
 * @returns {{severity: "error", rule: "earth-words.collision", message: string}[]}
 */
export function earthHits({ form, gloss }, earth, sources, meaningRequired = false) {
    const out = [];
    if (/^-|-$/.test(String(form).trim())) return out;
    for (const list of sources) {
        const n = normalize(form, list === J_AS_H);
        if (!n || !earth.lists.get(list)?.has(n)) continue;
        // Nearly every one- or two-letter syllable is a word somewhere, so a short
        // form collides only where its meaning is checked too.
        if (n.length <= 2 && !meaningRequired) continue;
        if (!meaningRequired) {
            out.push({
                severity: "error",
                rule: COLLISION,
                message: `is a word of the ${list} list`,
            });
            continue;
        }
        const sense = earth.glosses
            .get(list)
            ?.get(n)
            ?.find((g) => sameMeaning(gloss, g));
        if (sense)
            out.push({
                severity: "error",
                rule: COLLISION,
                message: `copies its word for "${sense}" in the ${list} list`,
            });
    }
    return out;
}

/**
 * Run the check.
 *
 * @param {string[]} argv - `--wordlists <dir>` options, then language notes; every
 *   language note when none are named.
 * @param {Record<string, string|undefined>} [env]
 * @param {{out: (s: string) => void, err: (s: string) => void}} [io]
 * @param {string} [cwd]
 * @returns {number} The exit status.
 */
export function main(
    argv,
    env = process.env,
    io = { out: console.log, err: console.error },
    cwd = process.cwd(),
) {
    const dirs = listDirs(argv, env, cwd);
    const earth = loadEarth(dirs);
    if (earth.lists.size === 0) {
        io.err(`Earth-word checks skipped: no word lists at ${dirs.join(", ")}`);
        return 0;
    }
    const named = argv.filter((a, i) => !a.startsWith("--") && argv[i - 1] !== "--wordlists");
    const files =
        named.length ? named : (
            noteFilesWhere(({ type, subType }) => type === "skill" && subType === "language", cwd)
        );
    let errors = 0;
    let words = 0;
    for (const file of files) {
        const rel = path.relative(cwd, path.resolve(cwd, file)) || file;
        const text = fs.readFileSync(path.resolve(cwd, file), "utf8");
        const address = addressOfText(text);
        const sources = SOURCES[address] ?? [];
        const kept = RULED_KEPT.get(address);
        for (const word of formsOf(text)) {
            words += 1;
            if (kept?.has(String(word.form).normalize("NFC"))) continue;
            for (const hit of earthHits(word, earth, sources, MEANING_REQUIRED.has(address))) {
                errors += 1;
                io.err(
                    `${rel}:${word.line}:${word.column}: ${hit.severity}: "${word.form}" ${hit.message} [${hit.rule}]`,
                );
            }
        }
    }
    io.out(`${words} words compared: ${errors} error(s)`);
    return errors ? 1 : 0;
}

if (import.meta.filename === path.resolve(process.argv[1] ?? ""))
    process.exitCode = main(process.argv.slice(2));
