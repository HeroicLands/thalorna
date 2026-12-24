/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */

/** Semantic preservation across the approved encoding migration, not new snapshots. */
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { pieceGlosses } from "@heroiclands/package-build/engine/word-rows";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import { REGISTER_KINDS } from "@heroiclands/package-build/engine/language-terms";
import { nameFormLists } from "@heroiclands/package-build/engine/name-forms";
import { CONTENT_DIR, addressOf, notePath } from "./note-index.mjs";
import { respellVileria } from "../contrib/vileria-sweep.mjs";
import { withGuidePairSpellings, withGuidePairProse } from "./guide-pair-preservation.mjs";
import { withNoteLinkedNameTables } from "./name-table-query.mjs";
import { respellVowelYText } from "../contrib/vowel-y-sweep.mjs";

// The utility CI checkout explicitly fetches full history for pinned git-show
// baselines. This is the last published-dependency commit before the migration;
// the tag baseline/encoding-migration keeps it reachable.
export const ENCODING_BASELINE = "e02f760d9325f1c1398ceeb9622d635224f60400";
export const contentHash = (value) =>
    createHash("sha256")
        .update(typeof value === "string" ? value : JSON.stringify(value))
        .digest("hex");

/** Map a baseline skill parent to its address. */
export function withSkillParent(fm) {
    const result = structuredClone(fm);
    const system = result.sohl?.system;
    if (!system || !Object.hasOwn(system, "parentSkillCode")) return result;
    const parents = { lang: "sohl-note-skill-lang", nyalbnlng: "thalorna-note-skill-nyalbnlng" };
    const code = system.parentSkillCode;
    assert(Object.hasOwn(parents, code), `unknown skill parent: ${code}`);
    result.data.parent = parents[code];
    delete system.parentSkillCode;
    return result;
}
/**
 * Shortcodes a note carried at the pinned baselines where they differ from its
 * current shortcode, by current shortcode.
 */
const BASELINE_SHORTCODES = new Map([["tellumilng", "khazrilng"]]);
/** Addresses the pinned baselines name, by the address that now stands in their place. */
const BASELINE_ADDRESSES = new Map([["place-aelwyth", "place-eilwith"]]);
/** `text` with every baseline address in {@link BASELINE_ADDRESSES} replaced by its current one. */
function withCurrentAddresses(text) {
    let out = text;
    for (const [from, to] of BASELINE_ADDRESSES)
        out = out.replace(new RegExp(`(?<![\\w-])${from}(?![\\w-])`, "gu"), to);
    return out;
}
/**
 * The path a note had at a revision, found by its type and shortcode.
 *
 * @param {string} file The note's current path.
 * @param {string} revision A commit.
 * @returns {string}
 */
export function baselinePath(file, revision = ENCODING_BASELINE) {
    const address = addressOf(file);
    const type = address.slice(0, address.indexOf("-"));
    const current = address.slice(type.length + 1);
    const shortcode = BASELINE_SHORTCODES.get(current) ?? current;
    const found = execFileSync(
        "git",
        [
            "grep",
            "-l",
            "--all-match",
            "-e",
            `^shortcode: ${shortcode}$`,
            "-e",
            `^type: ${type}$`,
            revision,
            "--",
            CONTENT_DIR,
        ],
        { encoding: "utf8" },
    )
        .split("\n")
        .filter(Boolean)
        .map((line) => line.slice(line.indexOf(":") + 1));
    assert.equal(found.length, 1, `${address} at ${revision}: ${found.join(", ") || "no note"}`);
    return found[0];
}
const historical = new Map();
export function beforeEncodingMigration(file, revision = ENCODING_BASELINE) {
    const key = `${revision}:${baselinePath(file, revision)}`;
    if (!historical.has(key)) {
        const raw = execFileSync("git", ["show", key], { encoding: "utf8", maxBuffer: 16000000 });
        historical.set(key, {
            file,
            raw,
            fm: withoutRetiredGlossClauses(YAML.parse(splitFrontmatter(raw).yaml), file),
        });
    }
    return structuredClone(historical.get(key));
}
/**
 * English prose follows American spelling, so the baseline's British forms are
 * read in their American spelling. The fixture lists each such form.
 */
const AMERICAN_SPELLING = JSON.parse(
    fs.readFileSync(new URL("./fixtures/american-spelling.json", import.meta.url), "utf8"),
);
const AMERICAN_WORDS = new RegExp(
    `(?<![\\p{L}\\p{M}'’])(${Object.keys(AMERICAN_SPELLING).join("|")})(?![\\p{L}\\p{M}])`,
    "giu",
);
/**
 * The spans the spelling does not touch: wikilinks, code, link targets,
 * attribute blocks, URLs, name and language spans, whole `{lang=…}` blocks,
 * register names, and the frontmatter fields that hold identifiers, forms or enumerated
 * values, with every entry of a block value.
 */
const PROTECTED_FIELDS =
    "form|forms|group|concept|variants|plural|plurals|pattern|shortcode|id|address|target|path|parents|culture|lang|language|tags|type|subType|packFolder|icon|source|kind|class|built|derived|from|to|instead|root|stem|affix|attaches|examples|[a-z]+_color";
const FRONTMATTER_FIELDS = new RegExp(
    String.raw`\b(?:${PROTECTED_FIELDS})\s*:\s*(?:\[[^\]]*\]|"[^"]*"|\{[^}\n]*\}|[^,}\n]*)`,
    "g",
);
/** A register entry's name, which keeps its established spelling. */
const REGISTER_NAMES = /\bname:[^,}\n]*(?=,\s*tongue:|\n *tongue:)/g;
/** Frontmatter that does not parse is read line by line. */
const LINE_FIELDS = [REGISTER_NAMES, FRONTMATTER_FIELDS];
const KEPT_SPANS = [/\[\[[^\]]*\]\]/g, /`[^`\n]*`/g, /https?:\/\/\S+/g];
const PROTECTED_KEY = new RegExp(`^(?:${PROTECTED_FIELDS})$`);
/** The source range of each protected value: a protected field's, or a register entry's name. */
function protectedRanges(yaml) {
    const doc = YAML.parseDocument(yaml);
    if (doc.errors.length) return undefined;
    const ranges = [];
    const keyOf = (pair) => (YAML.isScalar(pair.key) ? String(pair.key.value) : undefined);
    YAML.visit(doc, {
        Map(_, map) {
            const register = map.items.some((pair) => keyOf(pair) === "tongue");
            for (const pair of map.items) {
                const key = keyOf(pair);
                if (!pair.value?.range || key === undefined) continue;
                if (PROTECTED_KEY.test(key) || (register && key === "name"))
                    ranges.push(pair.value.range.slice(0, 2));
            }
        },
    });
    return ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
}
/**
 * Every protected value of the parsed frontmatter, whatever its source form:
 * plain or quoted keys, flow or block values, and every entry of a list.
 */
function protectedValues(yaml, keep) {
    const ranges = protectedRanges(yaml);
    if (!ranges) return LINE_FIELDS.reduce((out, pattern) => out.replace(pattern, keep), yaml);
    let out = "",
        at = 0;
    for (const [start, end] of ranges) {
        if (start < at) continue;
        out += yaml.slice(at, start) + keep(yaml.slice(start, end));
        at = end;
    }
    return out + yaml.slice(at);
}
/** Every `::: {lang=…}` block, fences and body, nested divs included, indented up to three spaces. */
function langBlocks(body, keep) {
    const lines = body.split("\n");
    const out = [];
    for (let i = 0; i < lines.length; i++) {
        if (!/^ {0,3}:{3,}\s*\{[^}\n]*\blang=[^}\n]*\}\s*$/.test(lines[i])) {
            out.push(lines[i]);
            continue;
        }
        let depth = 0,
            end = i;
        for (; end < lines.length; end++) {
            if (/^ {0,3}:{3,}\s*$/.test(lines[end])) depth--;
            else if (/^ {0,3}:{3,}\s*\S/.test(lines[end])) depth++;
            if (depth === 0) break;
        }
        end = Math.min(end, lines.length - 1);
        out.push(keep(lines.slice(i, end + 1).join("\n")));
        i = end;
    }
    return out.join("\n");
}
const BODY_SPANS = [
    langBlocks,
    /\[[^[\]\n]*\]\{[^}\n]*(?:\.name|lang=|\.glyph)[^}\n]*\}/g,
    /\]\([^)\n]*\)/g,
    /\{[^}\n]*\}/g,
];
/** A baseline record with its prose in American spelling. */
export function inAmericanSpelling(before) {
    const raw = americanSpelling(before.raw);
    // A record built in memory, whose raw text carries no matching frontmatter, keeps its own.
    const fromNote = isDeepStrictEqual(YAML.parse(splitFrontmatter(before.raw).yaml), before.fm);
    return withGuidePairSpellings({
        ...before,
        raw,
        fm:
            fromNote ?
                withoutRetiredGlossClauses(YAML.parse(splitFrontmatter(raw).yaml), before.file)
            :   before.fm,
    });
}
/**
 * `text` with every listed British form in its American spelling, keeping initial case, and
 * the Vilérian forms of Viléria's names, every vowel y respelled, and every baseline address
 * in its current form.
 */
export function americanSpelling(text) {
    return respellVowelYText(respellVileria(britishToAmerican(withCurrentAddresses(text))));
}
function britishToAmerican(text) {
    const kept = [];
    const keep = (span) => `\u0001${kept.push(span) - 1}\u0001`;
    const { yaml, body } = splitFrontmatter(text);
    const spelled = (part, spans) => {
        let out = part;
        for (const pattern of spans)
            out = typeof pattern === "function" ? pattern(out, keep) : out.replace(pattern, keep);
        out = out.replace(AMERICAN_WORDS, (word) => {
            const american = AMERICAN_SPELLING[word.toLowerCase()];
            if (word === word.toUpperCase() && word.length > 1) return american.toUpperCase();
            return word[0] === word[0].toLowerCase() ?
                    american
                :   american[0].toUpperCase() + american.slice(1);
        });
        while (/\u0001\d+\u0001/.test(out))
            out = out.replace(/\u0001(\d+)\u0001/g, (_, n) => kept[Number(n)]);
        return out;
    };
    const head = text.indexOf(yaml);
    if (head < 0) return spelled(text, [...KEPT_SPANS, ...BODY_SPANS]);
    const bodyStart = text.lastIndexOf(body);
    return (
        text.slice(0, head) +
        spelled(yaml, [protectedValues, ...KEPT_SPANS]) +
        text.slice(head + yaml.length, bodyStart) +
        spelled(body, [...KEPT_SPANS, ...BODY_SPANS])
    );
}
const transfers = JSON.parse(
    fs.readFileSync(new URL("./fixtures/encoding-role-transfers.json", import.meta.url), "utf8"),
);
const caseless = new Set([
    "skill-atarzadilng",
    "skill-dunharlng",
    "skill-khelathlng",
    "skill-nordmalng",
    "skill-nyalbnlng",
]);
const isNote = (file, ...addresses) => addresses.includes(addressOf(file));
const lower = (text) => text.toLowerCase().normalize("NFC");
export const caselessCitationKey = (word) => `${lower(word.form)}\u0000${word.class ?? ""}`;
const codeAddress = (text) => text.replace(/^thalorna-note-doc-|^doc-/u, "");
const lowerStrings = (value) =>
    typeof value === "string" ? lower(value)
    : Array.isArray(value) ? value.map(lowerStrings)
    : value && typeof value === "object" ?
        Object.fromEntries(
            Object.entries(value).map(([key, item]) => [
                key,
                ["pattern", "metadata", "source"].includes(key) ? item : lowerStrings(item),
            ]),
        )
    :   value;

/** Case changes apply only to the orthographic fields the migration changed. */
function canonical(value, file, path = []) {
    const fold = caseless.has(addressOf(file));
    if (Array.isArray(value)) return value.map((item) => canonical(item, file, path));
    if (!value || typeof value !== "object") return value;
    if (path[0] === "data" && (path.includes("source") || path.includes("metadata")))
        return structuredClone(value);
    const out = {};
    for (const [key, item] of Object.entries(value)) {
        if (path.join(".") === "data" && ["writtenIn", "roman"].includes(key)) continue;
        const scope = path[1];
        if (scope === "names" && [...path, key].includes("metadata")) {
            out[key] = structuredClone(item);
            continue;
        }
        if (key === "native" && Array.isArray(item)) {
            out.native = item.map((entry) => {
                const { map, enc, text, ...rest } = entry;
                // All old native.map entries in these six language baselines
                // are Khelathi's existing authoritative Zethu writings.
                if (map !== undefined) assert.equal(map, "zethu");
                return {
                    ...rest,
                    text:
                        typeof text === "string" ?
                            text.replace(/[\u{E0120}-\u{E01EF}]/gu, "")
                        :   text,
                    ...(enc !== undefined || map !== undefined ?
                        { enc: codeAddress(enc ?? "khelzethuenc") }
                    :   {}),
                };
            });
            continue;
        }
        const orthography =
            path[0] === "data" &&
            ["words", "elements", "register", "affixes", "names", "grammar", "naming"].includes(
                scope,
            ) &&
            (["form", "variants", "built", "examples"].includes(key) ||
                (key === "name" && scope === "register" && value.tongue !== "translation") ||
                (["ending", "becomes"].includes(key) && scope === "grammar") ||
                (scope === "names" && ![...path, key].includes("pattern")));
        out[key] = fold && orthography ? lowerStrings(item) : canonical(item, file, [...path, key]);
    }
    return out;
}
const stable = (value) =>
    JSON.stringify(value, (_key, item) =>
        item && typeof item === "object" && !Array.isArray(item) ?
            Object.fromEntries(
                Object.keys(item)
                    .sort()
                    .map((key) => [key, item[key]]),
            )
        :   item,
    );

/** Array multiplicities matter; later authored additions remain permitted. */
function contains(actual, expected, label) {
    if (Array.isArray(expected)) {
        assert(Array.isArray(actual), label);
        const remaining = new Map();
        for (const entry of actual) {
            const key = stable(entry);
            remaining.set(key, (remaining.get(key) ?? 0) + 1);
        }
        for (const entry of expected) {
            const key = stable(entry),
                count = remaining.get(key) ?? 0;
            assert(count > 0, `${label}: lost or changed ${key}`);
            remaining.set(key, count - 1);
        }
    } else if (expected && typeof expected === "object") {
        assert(actual && typeof actual === "object", label);
        for (const [key, item] of Object.entries(expected))
            contains(actual[key], item, `${label}.${key}`);
    } else assert.deepEqual(actual, expected, label);
}
function removeOne(entries, entry, label) {
    const index = entries.findIndex((candidate) => stable(candidate) === stable(entry));
    assert(index >= 0, label);
    entries.splice(index, 1);
}
function normalizedRecord(entry, file) {
    return canonical({ data: { words: [entry] } }, file).data.words[0];
}

/** English renderings in a register, by file and baseline name, which take the tongue `translation`. */
const translationRetags = new Map([
    [
        notePath("skill-atarzadilng"),
        new Set(["Atárzadi Language", "Atarzadi Language", "Tribes of Atarzád"]),
    ],
]);

/** The baseline with its English register renderings tagged `translation`, and nothing else changed. */
function withTranslationRetags(fm, file) {
    const names = translationRetags.get(file);
    if (!names) return fm;
    const copy = structuredClone(fm);
    for (const row of copy.data?.register ?? [])
        if (names.has(row?.name)) row.tongue = "translation";
    return copy;
}

/**
 * Names respelled since the baseline, by file: each baseline spelling and its
 * replacement, applied in order. A spelling matches at the start of a word, so
 * it also respells the names built on it, unless a third element `"word"` limits
 * it to the whole word.
 */
const respellings = new Map([
    [
        notePath("skill-dunharlng"),
        [
            ["nushir", "nushiran"],
            ["zarham", "zarvina"],
            ["vast-bahar", "vazder-bahvar", "word"],
            ["baharan", "bahvaran", "word"],
            ["bahar", "bahvar", "word"],
            ["farhazar", "farazar"],
            ["tamirh", "tamirun"],
            ["strmcltsbhrms", "strmcltsbzhrms"],
            ["báhramis", "bazhrámish"],
            ["bahramish", "bazhrámish"],
            ["bazhrámiš", "bazhrámish"],
            ["khavar", "shavend", "word"],
        ],
    ],
    [
        notePath("skill-osketlng"),
        [
            ["rhankel", "rankel"],
            ["rhandug", "randug"],
        ],
    ],
    [
        notePath("skill-nordmalng"),
        [
            ["-eyjar", "-eijar"],
            ["gnuldurthann", "gnuldurvir"],
            ["mídhalión", "midhalión"],
            ["-dómur", "-domur", "word"],
            ["-módir", "-modir", "word"],
            ["-grímur", "-grimur", "word"],
            ["-hnúra", "-hnura", "word"],
            ["-káppar", "-kappar", "word"],
            ["-stjóri", "-stjori", "word"],
            ["-úlfur", "-ulfur", "word"],
            ["hrúm-", "hrum-", "word"],
            ["bú-", "bu-", "word"],
            ["drótt-", "drott-", "word"],
            ["fród-", "frod-", "word"],
            ["gnúm-", "gnum-", "word"],
            ["grím-", "grim-", "word"],
            ["hnúr-", "hnur-", "word"],
            ["hrím-", "hrim-", "word"],
            ["ís-", "is-", "word"],
            ["járn-", "jarn-", "word"],
            ["mál-", "mal-", "word"],
            ["mót-", "mot-", "word"],
            ["nótt-", "nott-", "word"],
            ["ód-", "od-", "word"],
            ["rún-", "run-", "word"],
            ["sár-", "sar-", "word"],
            ["skjálf-", "skjalf-", "word"],
            ["sól-", "sol-", "word"],
            ["thrún-", "thrun-", "word"],
            ["úlf-", "ulf-", "word"],
            ["vél-", "vel-", "word"],
            ["víg-", "vig-", "word"],
            ["dóms-", "doms-", "word"],
            ["velgrímur", "velgrimur", "word"],
            ["vetrúlfur", "vetrulfur", "word"],
            ["Velgrímur", "Velgrimur", "word"],
            ["Vetrúlfur", "Vetrulfur", "word"],
            ["Eldúlfur", "Eldulfur", "word"],
            ["Veturdómur", "Veturdomur", "word"],
        ],
    ],
    [
        notePath("skill-varokhlng"),
        [
            ["vithár", "wíthar"],
            ["wíthar", "wíthgar", "word"],
        ],
    ],
    [notePath("skill-atarzadilng"), [["atárzádegan", "atárzadegan"]]],
    [
        notePath("skill-nyalbnlng"),
        [
            ["fámangalí", "fámangali"],
            ["ódúmbala", "ódumbala"],
            ["ómalesí", "ómalesi"],
            ["njuma", "njúlewa"],
            ["ándiya", "andiya", "word"],
            ["bálesha", "balesha", "word"],
            ["bénduya", "benduya", "word"],
            ["búndeya", "bundeya", "word"],
            ["díngoya", "dingoya", "word"],
            ["éduma", "eduma", "word"],
            ["fádewa", "fadewa", "word"],
            ["féliwa", "feliwa", "word"],
            ["góndesi", "gondesi", "word"],
            ["háyeba", "hayeba", "word"],
            ["káleshi", "kaleshi", "word"],
            ["kénzowa", "kenzowa", "word"],
            ["kíshela", "kishela", "word"],
            ["kóbesa", "kobesa", "word"],
            ["lálija", "lalija", "word"],
            ["lólewa", "lolewa", "word"],
            ["méshola", "meshola", "word"],
            ["mídewa", "midewa", "word"],
            ["míndeli", "mindeli", "word"],
            ["móndawe", "mondawe", "word"],
            ["múndewa", "mundewa", "word"],
            ["néntoli", "nentoli", "word"],
            ["níseta", "niseta", "word"],
            ["núremi", "nuremi", "word"],
            ["píkesa", "pikesa", "word"],
            ["rálesi", "ralesi", "word"],
            ["sálua", "salua", "word"],
            ["sándeyo", "sandeyo", "word"],
            ["sáwemi", "sawemi", "word"],
            ["séndowe", "sendowe", "word"],
            ["sílowe", "silowe", "word"],
            ["súnemi", "sunemi", "word"],
            ["táliba", "taliba", "word"],
            ["témoyi", "temoyi", "word"],
            ["téndoli", "tendoli", "word"],
            ["túndaye", "tundaye", "word"],
            ["wéndasi", "wendasi", "word"],
            ["záyeli", "zayeli", "word"],
            ["bákeni", "bakeni", "word"],
            ["bálesho", "balesho", "word"],
            ["dámbani", "dambani", "word"],
            ["fódemi", "fodemi", "word"],
            ["kádewo", "kadewo", "word"],
            ["kásimo", "kasimo", "word"],
            ["lálumo", "lalumo", "word"],
            ["lóbezo", "lobezo", "word"],
            ["máshelo", "mashelo", "word"],
            ["ndáfiyo", "ndafiyo", "word"],
            ["rábesi", "rabesi", "word"],
            ["sálumo", "salumo", "word"],
            ["tálemo", "talemo", "word"],
            ["tímbelo", "timbelo", "word"],
            ["tóbesho", "tobesho", "word"],
            ["yámeto", "yameto", "word"],
            ["zákesho", "zakesho", "word"],
            ["árambu", "arambu", "word"],
            ["bándala", "bandala", "word"],
            ["béndawe", "bendawe", "word"],
            ["dándira", "dandira", "word"],
            ["dóbalanda", "dobalanda", "word"],
            ["édumba", "edumba", "word"],
            ["fámangali", "famangali", "word"],
            ["gúndala", "gundala", "word"],
            ["índawe", "indawe", "word"],
            ["jándaka", "jandaka", "word"],
            ["kásiramba", "kasiramba", "word"],
            ["kéndalu", "kendalu", "word"],
            ["kómaludi", "komaludi", "word"],
            ["kúbola", "kubola", "word"],
            ["lándala", "landala", "word"],
            ["málazuli", "malazuli", "word"],
            ["mbándala", "mbandala", "word"],
            ["múgandala", "mugandala", "word"],
            ["ndálude", "ndalude", "word"],
            ["ndánga-sólembe", "ndanga-sólembe", "word"],
            ["Ndánga-Sólembe", "Ndanga-Sólembe", "word"],
            ["lómbala", "lombala", "word"],
            ["nkúndala", "nkundala", "word"],
            ["nómaledi", "nomaledi", "word"],
            ["nyámelo", "nyamelo", "word"],
            ["óbandala", "obandala", "word"],
            ["ódawe", "odawe", "word"],
            ["ódumbala", "odumbala", "word"],
            ["ófawe", "ofawe", "word"],
            ["ólambala", "olambala", "word"],
            ["ómalesi", "omalesi", "word"],
            ["ómaletu", "omaletu", "word"],
            ["ópala", "opala", "word"],
            ["órindi", "orindi", "word"],
            ["ótandala", "otandala", "word"],
            ["pálambe", "palambe", "word"],
            ["pándazuli", "pandazuli", "word"],
            ["péndala", "pendala", "word"],
            ["rábandala", "rabandala", "word"],
            ["róbandala", "robandala", "word"],
            ["sábandala", "sabandala", "word"],
            ["sándambala", "sandambala", "word"],
            ["shándiro", "shandiro", "word"],
            ["sónkelada", "sonkelada", "word"],
            ["tábandala", "tabandala", "word"],
            ["tálamba", "talamba", "word"],
            ["tándizuli", "tandizuli", "word"],
            ["téndiro", "tendiro", "word"],
            ["tómalinde", "tomalinde", "word"],
            ["túbandala", "tubandala", "word"],
            ["úlambo", "ulambo", "word"],
            ["úndala", "undala", "word"],
            ["wánduri", "wanduri", "word"],
            ["yándala", "yandala", "word"],
            ["yómasunde", "yomasunde", "word"],
            ["zákedala", "zakedala", "word"],
            ["zímbala", "zimbala", "word"],
            ["lúsani", "lusiro", "word"],
            ["mpanza", "mpalude", "word"],
            ["njúlewa", "njulewa", "word"],
        ],
    ],
]);

/** `text` with the file's respellings applied, in either initial case. */
function respell(text, file) {
    const upper = (word) => word[0].toUpperCase() + word.slice(1);
    let out = text;
    for (const [from, to, scope] of respellings.get(file) ?? []) {
        const end = scope === "word" ? "(?!\\p{L})" : "";
        out = out
            .replace(new RegExp(`(?<!\\p{L})${from}${end}`, "gu"), to)
            .replace(new RegExp(`(?<!\\p{L})${upper(from)}${end}`, "gu"), upper(to));
    }
    return out;
}

/** The baseline with the respellings applied to every string. */
function withRespellings(fm, file) {
    if (!respellings.has(file)) return fm;
    const walk = (value) => {
        if (typeof value === "string") return respell(value, file);
        if (Array.isArray(value)) return value.map(walk);
        if (value && typeof value === "object")
            return Object.fromEntries(
                Object.entries(value).map(([key, item]) => [key, walk(item)]),
            );
        return value;
    };
    return walk(fm);
}

/** Affix examples dropped since the baseline, by file: the affix and the example it no longer cites. */
const droppedExamples = new Map([
    [notePath("skill-varokhlng"), [{ affix: "-ar", example: "Wíthgar" }]],
]);

/** The baseline without those examples. */
function withDroppedExamples(fm, file) {
    const dropped = droppedExamples.get(file);
    if (!dropped || !Array.isArray(fm.data?.affixes)) return fm;
    const copy = structuredClone(fm);
    for (const { affix, example } of dropped) {
        const entry = copy.data.affixes.find((item) => item?.form === affix);
        if (Array.isArray(entry?.examples))
            entry.examples = entry.examples.filter((item) => item !== example);
    }
    return copy;
}

/** Register rows renamed by a ruling, by file: each baseline name, its tongue and the replacement name. */
const registerRenames = new Map([
    [
        notePath("skill-dunharlng"),
        [
            { from: "sahri", tongue: "sovidur", to: "oroqidur" },
            { from: "vast", tongue: "dunhari", to: "vazder" },
            { from: "bazhrámiš", tongue: "ashaian", to: "bazhrámish" },
        ],
    ],
    [
        notePath("skill-nyalbnlng"),
        [
            {
                from: "guardian of a town baobab",
                tongue: "translation",
                to: "Guardian of a Village Baobab",
            },
        ],
    ],
]);

/** The baseline with each such register row carrying its replacement name. */
function withRegisterRenames(fm, file) {
    const renames = registerRenames.get(file);
    if (!renames || !Array.isArray(fm.data?.register)) return fm;
    const copy = structuredClone(fm);
    copy.data.register = copy.data.register.map((row) => {
        const rename = renames.find(
            (item) => item.from === row?.name?.toLowerCase() && item.tongue === row?.tongue,
        );
        return rename ? { ...row, name: rename.to } : row;
    });
    return copy;
}

/**
 * Register rows removed by a ruling, by file: each baseline name and its
 * tongue. The Ashaian priesthood titles belong to Atárzadi, which derives them.
 */
const registerRemovals = new Map([
    [
        notePath("skill-dunharlng"),
        [
            { name: "delkoshekh", tongue: "ashaian" },
            { name: "roqeshekh", tongue: "ashaian" },
            { name: "shekhul", tongue: "ashaian" },
        ],
    ],
]);

/** The baseline without those register rows. */
function withRegisterRemovals(fm, file) {
    const removals = registerRemovals.get(file);
    if (!removals || !Array.isArray(fm.data?.register)) return fm;
    const copy = structuredClone(fm);
    copy.data.register = copy.data.register.filter(
        (row) =>
            !removals.some(
                (item) => item.name === row?.name?.toLowerCase() && item.tongue === row?.tongue,
            ),
    );
    return copy;
}

/**
 * The baseline with each register row carrying the name kind the current note
 * states for the row of the same name and tongue. A baseline row that states a
 * kind keeps it, and a current kind outside the register kinds is not copied.
 */
function withRegisterKinds(fm, current) {
    const rows = current?.data?.register;
    if (!Array.isArray(fm.data?.register) || !Array.isArray(rows)) return fm;
    const kinds = new Map();
    for (const row of rows) {
        if (typeof row?.name !== "string" || !REGISTER_KINDS.includes(row.kind)) continue;
        const key = `${lower(row.name)}\u0000${row.tongue}`;
        kinds.set(key, kinds.has(key) && kinds.get(key) !== row.kind ? undefined : row.kind);
    }
    const copy = structuredClone(fm);
    copy.data.register = copy.data.register.map((row) => {
        if (typeof row?.name !== "string" || row.tongue === undefined || Object.hasOwn(row, "kind"))
            return row;
        const kind = kinds.get(`${lower(row.name)}\u0000${row.tongue}`);
        return kind ? { ...row, kind } : row;
    });
    return copy;
}

/**
 * The baseline with each register row that states no construction carrying the
 * `built` pieces the current note states for the row of the same name and
 * tongue. A baseline row that states its pieces keeps them, and a name whose
 * current rows disagree on their pieces gains none.
 */
function withRegisterConstructions(fm, current) {
    const rows = current?.data?.register;
    if (!Array.isArray(fm.data?.register) || !Array.isArray(rows)) return fm;
    const built = new Map();
    for (const row of rows) {
        if (typeof row?.name !== "string" || !Array.isArray(row.built)) continue;
        const key = `${lower(row.name)}\u0000${row.tongue}`;
        built.set(
            key,
            built.has(key) && stable(built.get(key)) !== stable(row.built) ? undefined : row.built,
        );
    }
    const copy = structuredClone(fm);
    copy.data.register = copy.data.register.map((row) => {
        if (
            typeof row?.name !== "string" ||
            row.tongue === undefined ||
            Object.hasOwn(row, "built")
        )
            return row;
        const pieces = built.get(`${lower(row.name)}\u0000${row.tongue}`);
        return pieces ? { ...row, built: structuredClone(pieces) } : row;
    });
    return copy;
}

/** Baseline words replaced by a ruling, by file: each baseline form and the entry written in its place. */
const wordRenames = new Map([
    [
        notePath("skill-atarzadilng"),
        [
            {
                from: "teqemod",
                to: {
                    form: "ozhmarod",
                    class: "name",
                    field: "Derived words",
                    gloss: "a tribe: the sons of right order; the strict tribe of Shirvan",
                    built: ["ozhmar", "-od"],
                },
            },
            {
                from: "ghishamekh",
                to: {
                    form: "ghishamekh",
                    class: "name",
                    field: "Derived words",
                    gloss: "fear-bringer: the warrior society of the Ozhmarod",
                    built: ["ghisham", "-ekh"],
                },
            },
            {
                from: "shekhulukhem",
                to: {
                    form: "shekhulukhem",
                    class: "name",
                    field: "Derived words",
                    gloss: "council of the flame: the body of the priesthood",
                    built: ["shekhul", "lukhem"],
                },
            },
            // The mountain of the Promise is renamed Mount Burqal.
            {
                from: "burqalod",
                to: {
                    form: "burqalod",
                    class: "name",
                    field: "Derived words",
                    gloss: "a tribe: the sons of the mountain; the keeper-tribe of Mount Burqal",
                    built: ["burqal", "-od"],
                },
            },
            // The tribes descend from twelve lamps on a road, not from one patriarch.
            {
                from: "ebozor",
                to: {
                    form: "ebozor",
                    class: "name",
                    field: "Derived words",
                    gloss: "a man's name: father",
                    built: ["eboz", "-or"],
                },
            },
            // The tribes' founding story no longer carries the Exodus name.
            {
                from: "yotekhor",
                to: {
                    form: "yotekhor",
                    class: "name",
                    field: "Derived words",
                    gloss: "a man's name: covenant; the prophet of the Promise",
                    built: ["yotekh", "-or"],
                },
            },
        ],
    ],
    [
        notePath("skill-khelathlng"),
        [
            // The Earth mineral name gives way to plain salt.
            {
                from: "nezqet",
                to: {
                    form: "nezqet",
                    class: "n",
                    field: "Everyday speech",
                    gloss: "salt",
                    source: { kind: "coined" },
                },
            },
        ],
    ],
]);

/**
 * Entries of a language note's data sections that a later ruling rewords, by
 * file: the section, the key that names the entry, the entry's key in the
 * baseline, and the values the entry now carries.
 */
const entryRewordings = new Map([
    [
        notePath("skill-dunharlng"),
        [
            {
                section: "fields",
                key: "name",
                id: "Sayings",
                set: { holds: "Words met in the language's proverbs and blessings." },
            },
            {
                // The clan ending also marks one from a place, with three place examples.
                section: "affixes",
                key: "form",
                id: "-i",
                set: {
                    gloss: "of it, marked by it; a clan of secondary descent; one from it, of a place",
                    examples: [
                        "qeshv- > qeshvi, lightning-marked",
                        "Golmakhend > Golmakhendi",
                        "Nozhavad > Nozhavadi",
                        "Tahrodan > Tahrodani",
                    ],
                },
            },
        ],
    ],
    [
        notePath("skill-nyalbnlng"),
        [
            {
                // The clan ending also marks one from a place, with three place examples.
                section: "affixes",
                key: "form",
                id: "-zi",
                set: {
                    gloss: "the people of it: a clan, named for its totem; one from it, of a place",
                    examples: [
                        "ruwo > ruwozi, the lion-clan",
                        "Lombesa > Lombesazi",
                        "Ndelushi > Ndelushizi",
                        "Nyangulo > Nyangulozi",
                    ],
                },
            },
        ],
    ],
    [
        notePath("skill-jurthatlng"),
        [
            {
                // The compound ending also marks one from a place, with three place examples.
                section: "affixes",
                key: "form",
                id: "-zu",
                set: {
                    gloss: "a tribe, a people or a caste; one from it, of a place; the compound form of _tsu_",
                    examples: [
                        "nu > nuzu, the bound folk",
                        "Rinjai > Rinjaizu",
                        "Yanwu > Yanwuzu",
                        "Lengwou > Lengwouzu",
                    ],
                },
            },
        ],
    ],
]);

/**
 * The text of a baseline Khelathi value written as the note now writes it: a
 * letter after the catch takes no capital, so `Wal'Enraku` reads `Wal'enraku`.
 * A string, or every string of an object or list, is read this way.
 */
function withoutCapitalAfterCatch(value, file) {
    if (!isNote(file, "skill-khelathlng")) return value;
    const lowered = (item) => {
        if (typeof item === "string")
            return item.replace(/(?<=\p{L}')\p{Lu}/gu, (letter) => letter.toLowerCase());
        if (Array.isArray(item)) return item.map(lowered);
        if (item && typeof item === "object")
            return Object.fromEntries(Object.entries(item).map(([k, v]) => [k, lowered(v)]));
        return item;
    };
    return lowered(value);
}

/** The baseline with each reworded entry carrying its current values. */
export function withEntryRewordings(fm, file) {
    const rewordings = entryRewordings.get(file);
    if (!rewordings) return fm;
    const copy = structuredClone(fm);
    for (const { section, key, id, set } of rewordings) {
        const entry = copy.data?.[section]?.find((item) => item[key] === id);
        if (entry) Object.assign(entry, set);
    }
    return copy;
}

/** Language notes whose baseline glosses end in a clause saying another spelling is retired. */
const retiredClauseNotes = ["skill-atarzadilng", "skill-sowideslng", "skill-tellumilng"].map(
    (address) => notePath(address),
);

/** The baseline with each gloss stating its meaning alone, as the note now writes it. */
export function withoutRetiredGlossClauses(fm, file) {
    if (!retiredClauseNotes.includes(file)) return fm;
    const strip = (item) => {
        if (Array.isArray(item)) return item.map(strip);
        if (!item || typeof item !== "object") return item;
        return Object.fromEntries(
            Object.entries(item).map(([key, value]) => [
                key,
                key === "gloss" && typeof value === "string" ?
                    value.replace(/; `[^`]+` is retired$/u, "")
                :   strip(value),
            ]),
        );
    };
    return strip(fm);
}

/** The baseline with each such word replaced by the entry the ruling wrote. */
function withWordRenames(fm, file) {
    const renames = wordRenames.get(file);
    if (!renames || !Array.isArray(fm.data?.words)) return fm;
    const copy = structuredClone(fm);
    for (const { from, to } of renames) {
        const index = copy.data.words.findIndex((word) => lower(String(word?.form)) === from);
        assert(index >= 0, `${file}: the baseline has no word ${from}`);
        copy.data.words[index] = structuredClone(to);
    }
    return copy;
}

/** Languages whose English name lists moved under `names.en`, which the encoding never reads. */
const englishNameLists = new Map([[notePath("skill-nordmalng"), ["epithet"]]]);

/** The baseline with those lists under `names.en` and their pattern placeholders renamed to match. */
function withEnglishNameLists(fm, file) {
    const lists = englishNameLists.get(file);
    if (!lists) return fm;
    const copy = structuredClone(fm);
    const names = copy.data?.names;
    if (!names) return copy;
    names.en ??= {};
    for (const list of lists) {
        names.en[list] = names[list];
        delete names[list];
    }
    const rename = (text) =>
        lists.reduce((out, list) => out.replaceAll(`{${list}}`, `{en.${list}}`), text);
    for (const [gender, patterns] of Object.entries(names.pattern ?? {}))
        names.pattern[gender] = Array.isArray(patterns) ? patterns.map(rename) : rename(patterns);
    return copy;
}

/** Register rows that wrote two names as one, by file: each baseline row's name and the names it splits into. */
const registerSplits = new Map([
    [
        notePath("skill-nordmalng"),
        new Map([
            ["gudi / gudja", ["gudi", "gudja"]],
            ["hofgudi / hofgudja", ["hofgudi", "hofgudja"]],
        ]),
    ],
]);

/** The baseline with each such register row split into one row per name. */
function withRegisterSplits(fm, file) {
    const splits = registerSplits.get(file);
    if (!splits || !Array.isArray(fm.data?.register)) return fm;
    const copy = structuredClone(fm);
    // Caseless tongues once wrote these rows capitalized; the match ignores case.
    copy.data.register = copy.data.register.flatMap((row) => {
        const names =
            typeof row?.name === "string" ? splits.get(row.name.toLowerCase()) : undefined;
        return names ? names.map((name) => ({ ...row, name })) : [row];
    });
    return copy;
}

/** Keep every meaning, class, concept, native writing, name and English reading. */
/**
 * The baseline with its `name.aliases` moved to the language entries the
 * current note gives. A note names its subject in other languages under
 * language codes, each a list of forms or a map of `full` and `aliases`; a
 * baseline alias is kept when the forms of one of the current note's entries
 * hold it, ignoring case, because a form under a caseless language is written
 * lowercase. A baseline alias no entry holds stays, so the comparison reports
 * where it went.
 *
 * @param {object} fm - A baseline frontmatter.
 * @param {object} [current] - The current frontmatter of the same note.
 * @returns {object} The frontmatter, copied where it changed.
 */
export function withNameForms(fm, current) {
    const aliases = fm?.name?.aliases;
    if (!Array.isArray(aliases)) return fm;
    const entries = nameFormLists(current?.name);
    const held = new Set(entries.flatMap(([, forms]) => forms.map(lower)));
    if (!aliases.every((alias) => held.has(lower(String(alias))))) return fm;
    const copy = structuredClone(fm);
    delete copy.name.aliases;
    for (const [code] of entries) copy.name[code] = structuredClone(current.name[code]);
    return copy;
}

/** Baseline sentences about stress, by note address, and the sentences that now stand in their place. */
export const STRESS_PROSE = new Map([
    [
        "skill-aelendlng",
        [
            [
                "**Stress:** Stress consistently falls on the first syllable of roots, following a clear predictable pattern. This predictability, combined with conservative phonetics, makes Áelendi relatively easy to learn despite its phonetic complexity.",
                "**Stress:** Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]. Áelendi favors short words, so the stress most often lands at the front of a word, in a clear predictable pattern. This predictability, combined with conservative phonetics, makes Áelendi relatively easy to learn despite its phonetic complexity.",
            ],
            [
                "**The stress.** Áelendi has not moved its stress off the first syllable in the whole of its recorded life. Élavendri traded fixed stress",
                "**The stress.** Áelendi keeps a steady, weighty stress and favors short words with the weight at the front. Élavendri traded fixed stress",
            ],
            [
                "It carries one mark, over its first syllable, because that is where the stress falls.",
                "It carries one mark, over the syllable that takes the stress, where the common rule would not place it.",
            ],
        ],
    ],
    [
        "skill-hvarnlng",
        [
            [
                ": Closed; stress falls on the first syllable without exception",
                ": Closed; stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Hvarn favors short, front-stressed words",
            ],
            [
                "Stress falls on the first syllable without exception.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Hvarn favors short words with the weight at the front.",
            ],
        ],
    ],
    [
        "skill-nordmalng",
        [
            [
                "Nordmal is hammer-stressed and short: one or two syllables, with the weight on the first.",
                "Nordmal is hammer-stressed and short: it favors one or two syllables, with the weight at the front.",
            ],
            [
                "Stress is predictable, falling primarily on the first syllable of words (STÓRaldur, HLARTHaruk). This creates",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Nordmal favors short words, so the weight falls at the front. This creates",
            ],
            [
                "Stress falls on the first syllable of every word without exception, so a Nordmal name has exactly one beat and it lands at the front. That is what lets a name be said correctly on sight: AL-thmil, VRA-thy-ra, HLARTH-a-ruk.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], so a Nordmal name has exactly one beat, and the short forms the tongue favors put it at the front: AL-thmil, vra-THI-ra, hlarth-A-ruk.",
            ],
            [
                "Stress is initial in a name as in every other word, so any of these can be said correctly on sight—AL-thann, VRA-thy-ra, HLARTH-a-rukh.",
                "Stress in a name follows the same rule as in every other word, so any of these can be said correctly on sight—AL-thann, vra-THI-ra, hlarth-A-rukh.",
            ],
            [
                "every long vowel falls after the stress, inside the ending. A stem-and-ending name therefore runs two syllables or three and never one or four: a trochee where the ending is one syllable, a dactyl where it is two.",
                "every long vowel falls inside the ending. A stem-and-ending name therefore runs two syllables or three and never one or four: a trochee stressed on the stem where the ending is one syllable, and an amphibrach stressed on the ending's first syllable where it is two.",
            ],
        ],
    ],
    [
        "skill-senalilng",
        [
            [
                "**Stress falls on the first syllable of every word, without exception.** So a Senali word of any length can be said correctly on sight: _NUU-va_, _OL-tes-sa_, _SEL-kin-te_.",
                "**Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Senali favors short words with the weight at the front.** So a Senali word of any length can be said correctly on sight: _NUU-va_, _ol-TES-sa_, _sel-KIN-te_.",
            ],
            [
                "**Writing and performance.** Stress stays on the first syllable. ",
                "**Writing and performance.** ",
            ],
            [
                "**A given name runs two to four syllables**, stressed on the first.",
                "**A given name runs two to four syllables.**",
            ],
        ],
    ],
    [
        "skill-nyalbnlng",
        [
            [
                "Stress the first syllable unless an acute marks another.",
                "Stress follows the guide unless an acute marks another syllable.",
            ],
            [
                "Every word stresses its first syllable, so every word",
                "Every word takes one stress, so every word",
            ],
            [
                "Use the letters and first-syllable stress of [[doc-prnncthlrn|Pronouncing Thalorna]] when reading Nyáluban aloud.",
                "Use the letters and stress of [[doc-prnncthlrn|Pronouncing Thalorna]] when reading Nyáluban aloud.",
            ],
            [
                ": Stress falls on the first syllable unless an acute marks another stressed syllable.",
                ": Stress follows the guide unless an acute marks another stressed syllable.",
            ],
            [
                "uses an acute only to mark stress away from the first syllable.",
                "uses an acute only to mark stress away from where the guide places it.",
            ],
            [
                "Common spelling leaves tone unwritten, uses at most one mark in a word",
                "Common spelling writes tone only where a word needs it, uses at most one mark in a word",
            ],
            [
                "Common spelling uses no grave, caron or circumflex to mark pitch.",
                "Where a word's pitch must be written, common spelling uses the guide's caron for a rise and circumflex for a fall, and most words need neither.",
            ],
            [
                "The common spelling leaves that pitch unwritten and uses an acute only",
                "The common spelling writes that pitch only where a word needs it, with the guide's caron or circumflex, and uses an acute only",
            ],
        ],
    ],
    [
        "skill-provnzlng",
        [
            [
                "Stress is generally initial (FA-ris, AR-vel) but varies for poetic effect.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Provénzian favors short words, so it often lands at the front (FA-ris, AR-vel).",
            ],
        ],
    ],
    [
        "skill-tellumilng",
        [
            [
                "Stress falls on the syllable that a doubled consonant opens: te-**LLU**-mi, ten-**NE**-li-mash. A word with no doubled consonant is stressed on its first syllable: **NE**-lim, **TASH**-bem.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: a word of two syllables is stressed on the first, a longer word on the second-to-last, as in te-**LLU**-mi, ten-ne-**LI**-mash, **NE**-lim and **TASH**-bem. Tellumi favors short words, so the weight most often falls at the front.",
            ],
        ],
    ],
    [
        "skill-kelwanuklng",
        [
            [
                "A word is stressed on its first syllable, whatever its length: _tsilkas_ is TSIL-kas, _kenwatukwa_ is KEN-wa-tu-kwa, and _kelwanuk_ is KEL-wa-nuk. A built word keeps the stress of its first root.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]], and Kelwanuk favors short words with the weight at the front: _tsilkas_ is TSIL-kas, _kenwatukwa_ is ken-wa-TU-kwa, and _kelwanuk_ is kel-WA-nuk.",
            ],
        ],
    ],
    [
        "skill-sowideslng",
        [
            [
                "Stress falls on a doubled vowel where a word has one, and otherwise on the last syllable of the word: **QII**-mod, ko-**DU**, u-ru-**VAQ**.",
                "Stress follows the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: a word of two syllables is stressed on the first, a longer word on the second-to-last, as in **QII**-mod, **KO**-du and u-**RU**-vaq.",
            ],
        ],
    ],
]);

/**
 * Baseline lines a language note drops or rewrites so that it narrows Pronouncing
 * Thalorna and adds nothing to it, by address, in document order: each pair is
 * a whole baseline line and the line that stands for it, or "" where the line
 * goes.
 */
export const GUIDE_PROSE = new Map([
    [
        "skill-atarzadilng",
        [
            [
                "Atárzadi is the harsh cousin of Dunhari, with longer vowels and endings that close hard.",
                "Atárzadi is the harsh cousin of Dunhari, with endings that close hard.",
            ],
            [
                "Atárzadi is the harshest tongue of the belt: full of _kh_, _gh_, _sh_ and _zh_, heavy with long vowels, and closed at the end of every word by a consonant. It shares Dunhari's fricatives and its uvular _q_ but none of its gliding vowels, and it lacks Dunhari's _p_, _f_ and _w_. The two build offices and places on different endings, and one pair looks regular: the place ending _-ez_ answers Dunhari _-adez_, the fort. Speakers of the two tongues understand each other's numbers, kin-words and a good part of their trade talk, and very little else.",
                "Atárzadi is the harshest tongue of the belt: full of _kh_, _gh_, _sh_ and _zh_, and closed at the end of every word by a consonant. It shares Dunhari's fricatives and its uvular _q_ but none of its gliding vowels, and it lacks Dunhari's _p_, _f_ and _w_. The two build offices and places on different endings, and one pair looks regular: the place ending _-ez_ answers Dunhari _-adez_, the fort. Speakers of the two tongues understand each other's numbers, kin-words and a good part of their trade talk, and very little else.",
            ],
            [
                'A syllable opens on one consonant or on nothing and closes on any consonant but _h_ or _y_. A word never sets two vowels side by side, never doubles a letter, and **always ends on a consonant**: _uzhem_ "water", _deshak_ "road", _khumez_ "sand". **Every stem holds a long vowel**, so a name built from Atárzadi stems always carries a long vowel.',
                'A syllable opens on one consonant or on nothing and closes on any consonant but _h_ or _y_. A word never sets two vowels side by side, never doubles a letter, and **always ends on a consonant**: _uzhem_ "water", _deshak_ "road", _khumez_ "sand".',
            ],
            ["### Stress", ""],
            [
                "Stress falls on the last long vowel of a word: de-**SHAK**, **UZH**-em. A word with no long vowel is stressed on its last syllable.",
                "",
            ],
        ],
    ],
    [
        "skill-dunharlng",
        [
            [
                "**The vowels.** _a_ leads, with _e_ and _o_. Long vowels are not written.",
                "**The vowels.** _a_ leads, with _e_ and _o_.",
            ],
            [
                "Dunhari employs a five-vowel system with contrastive length and quality:",
                "Dunhari employs a five-vowel system: _a_, _e_, _i_, _o_ and _u_, each said as the guide gives it. The interplay of vowels creates the characteristic rhythm of Dunhari poetry.",
            ],
            ["a", ""],
            [": open front vowel (short or long)", ""],
            ["e", ""],
            [": mid front vowel (short or long)", ""],
            ["i", ""],
            [": close front vowel", ""],
            ["o", ""],
            [": mid back vowel (short or long)", ""],
            ["u", ""],
            [": close back vowel (short or long)", ""],
            [
                "Long vowels carry significant semantic and poetic weight. The interplay of vowel length creates the characteristic rhythm of Dunhari poetry.",
                "",
            ],
            [
                "Diphthongs are common and phonologically significant:",
                "Diphthongs are common and phonologically significant: _ai_, _au_, _ei_ and _ou_. These diphthongs are fundamental to the melodic quality of the language.",
            ],
            ["ai", ""],
            [": as in _Jamaris, Afshanar_", ""],
            ["au", ""],
            [": as in _Bahrazad, Qavadar_", ""],
            ["ei", ""],
            [": as in _Farvan, Razanash_", ""],
            ["ou", ""],
            [": as in _Goshanad, Rostadar_", ""],
            ["These diphthongs are fundamental to the melodic quality of the language.", ""],
            ["### Stress and Prosody", ""],
            [
                "Dunhari exhibits a primarily stress-timed rhythm with stress typically falling on the first or penultimate syllable. Secondary stress often appears on thematic roots in longer words.",
                "",
            ],
            ["Examples from names:", ""],
            ["- _VAH-dar-un_ (stress on first syllable)", ""],
            ["- _KO-rush-an_ (stress on first, with long vowel emphasis)", ""],
            ["- _par-VAN-dar_ (stress on second syllable in compound forms)", ""],
            [
                "The language employs significant pitch variation in poetic and formal registers, with rising pitch marking questions and falling pitch marking declarations or emphatic statements.",
                "Dunhari exhibits a primarily stress-timed rhythm. The language employs significant pitch variation in poetic and formal registers, with rising pitch marking questions and falling pitch marking declarations or emphatic statements.",
            ],
            [
                "The dialect of the Dunhara tribes and desert peoples, featuring archaic grammatical forms, rich weather vocabulary, and star-navigation terminology. Pronunciation tends toward vowel lengthening and emphatic stress.",
                "The dialect of the Dunhara tribes and desert peoples, featuring archaic grammatical forms, rich weather vocabulary, and star-navigation terminology.",
            ],
            [
                "- Diphthongs and long vowels in final positions (Razashar, Korushan, Yazharan)",
                "- Closed final syllables (Razashar, Korushan, Yazharan)",
            ],
            [
                "The sound of Dunhari is open and flowing. Words open on a vowel or a single consonant, the rasping _kh_ and _gh_ fall anywhere, and long vowels carry the weight of a line of verse. Stress falls on the first syllable or the second-last.",
                "The sound of Dunhari is open and flowing. Words open on a vowel or a single consonant, and the rasping _kh_ and _gh_ fall anywhere.",
            ],
        ],
    ],
    [
        "skill-khelathlng",
        [
            ["Stress Patterns", ""],
            [
                ": Usually fall on the first or second syllable; later syllables receive weaker stress in polysyllabic words",
                "",
            ],
            ["- Stress patterns adhere to classical norms", ""],
            [
                "off after its second vowel, with that vowel held long. A syllable is a vowel or a",
                "off after its second vowel. A syllable is a vowel or a run of vowels, so",
            ],
            [
                "run of vowels, so `Gezehutyu` has four and `Lersais` has two. Nothing is added and",
                "`Gezehutyu` has four and `Lersais` has two. Nothing is added and nothing replaced;",
            ],
            [
                "nothing replaced; the near name is the opening of the given name, and the long",
                "the near name is the opening of the given name, so `Imhugepu` is `Imhu`.",
            ],
            [
                "vowel is the voice holding the place where the rest of it would be. A vowel already",
                "",
            ],
            ["long stays as it is, so `Imhugepu` is `Imhu`.", ""],
            [
                "- Many end in long vowels (_-e, -a, -i_) which grammatically mark feminine gender",
                "- Many end in vowels (_-e, -a, -i_) which grammatically mark feminine gender",
            ],
        ],
    ],
    [
        "skill-nordmalng",
        [
            [
                "**The vowels.** _a_, _o_, _u_ and _i_ are short and hard. _e_ is rarer.",
                "**The vowels.** _a_, _o_, _u_ and _i_ lead, clipped and hard. _e_ is rarer.",
            ],
            [
                '**Consonants:** The language employs a full complement of stop consonants (p, b, t, d, k, g) with strong aspiration in some contexts. Fricatives include f, v, s, z and the voiceless dental fricative _th_ (as in _thin_). Nordmal has **no voiced dental fricative**: the sound older Pelwar carried in that slot merged into plain _d_ generations before the five kingdoms were founded, which is why _seid_ is said SAID and not SAYTH. The runic row still keeps two separate staves for a distinction the tongue gave up, and rune-masters treat that as proof the staves are older than the speech. The combination of these fricatives with the heavy stress patterns creates the characteristic "crackling" sound of Nordmal speech. Initial consonant clusters are common and well-tolerated (str-, skr-, kn- are typical).',
                '**Consonants:** The language employs a full complement of stop consonants (p, b, t, d, k, g) with strong aspiration in some contexts. Fricatives include f, v, s, z and the voiceless dental fricative _th_ (as in _thin_). Nordmal has **no voiced dental fricative**: the sound older Pelwar carried in that slot merged into plain _d_ generations before the five kingdoms were founded, which is why _seid_ is said SEID and not SEITH. The runic row still keeps two separate staves for a distinction the tongue gave up, and rune-masters treat that as proof the staves are older than the speech. The combination of these fricatives with the heavy stress patterns creates the characteristic "crackling" sound of Nordmal speech. Initial consonant clusters are common and well-tolerated (str-, skr-, kn- are typical).',
            ],
            [
                "**Vowels:** Nordmal maintains five vowel positions (a, e, i, o, u) with systematic length distinctions. Diphthongs are limited in inventory but phonemic. Nasal vowels do not occur.",
                "**Vowels:** Nordmal maintains five vowel positions (a, e, i, o, u). Diphthongs are limited in inventory but phonemic. Nasal vowels do not occur.",
            ],
            [
                "**There is no glottal stop.** No name carries an apostrophe and no two vowels stand in hiatus. A vowel pair is a single diphthong spoken in one beat, and the free pairs are `ae`, `au`, `ei` and `ey`. An element carries whatever pair its own spelling has, so `-guard` and `-stead` keep theirs wherever they stand.",
                "**There is no glottal stop.** No name carries an apostrophe. A vowel pair is a single diphthong spoken in one beat, and the free pairs are `au` and `ei`. In `ae`, as in `-aett`, both vowels are said. An element carries whatever pair its own spelling has, so `-guard` and `-stead` keep theirs wherever they stand.",
            ],
            [
                "A name-stem is one syllable and carries a short vowel, so in a given name or a ting-built clan name every long vowel falls inside the ending. A stem-and-ending name therefore runs two syllables or three and never one or four: a trochee stressed on the stem where the ending is one syllable, and an amphibrach stressed on the ending's first syllable where it is two. A compound has as many syllables as its elements bring and no fixed count, and it may carry its length in the stressed syllable, which is the audible difference between a bestowed name and a made one—[[lore-solrundty|Solrún]] and [[lore-thrunvalddty|Thrunvald]] open long, Althmil and Hlartharuk open short.",
                "A name-stem is one syllable, so a stem-and-ending name runs two syllables or three and never one or four: a trochee stressed on the stem where the ending is one syllable, and an amphibrach stressed on the ending's first syllable where it is two. A compound has as many syllables as its elements bring and no fixed count.",
            ],
            [
                "**A place name's joining form changes only its generic.** The first element stays as written. The joining form ends in `-ar`, replacing a final vowel or the strong `-r`: `-brekka` gives `brekkar` and `-vangur` gives `vangar`. The table also gives `eyjar` for `-ey`, `hallar` for `-holl` and `stadar` for `-stead`. Every generic's joining form stands in the third column above, so Nalthmark gives Nalthmarkar and Dvalgheim gives Dvalgheimar by following the row.",
                "**A place name's joining form changes only its generic.** The first element stays as written. The joining form ends in `-ar`, replacing a final vowel or the strong `-r`: `-brekka` gives `brekkar` and `-vangur` gives `vangar`. The table also gives `eijar` for `-ei`, `hallar` for `-holl` and `stadar` for `-stead`. Every generic's joining form stands in the third column above, so Nalthmark gives Nalthmarkar and Dvalgheim gives Dvalgheimar by following the row.",
            ],
        ],
    ],
    [
        "skill-varokhlng",
        [
            [
                "Varokhi is the forest cousin of Nordmal. It is broader and slower, with _w_ and longer vowels.",
                "Varokhi is the forest cousin of Nordmal. It is broader and slower, with _w_.",
            ],
            [
                "**The vowels.** _a_, _e_, _i_ and _u_, with _o_ rarer. One acute marks a long stressed vowel only where the stress moves.",
                "**The vowels.** _a_, _e_, _i_ and _u_, with _o_ rarer. One acute marks the stressed syllable only where the guide's rule would not choose it.",
            ],
            [
                "**Consonants:** Varokhi keeps the stops (b, d, g, k, t) whole, alongside the fricatives (f, h, s, v), the glides (j, w) and the sonorants (l, m, n, r, y). Its habitual digraph is the dental fricative `th`, with `ch` standing in a handful of forest words. Initial consonant clusters are simpler and fewer than in Nordmal, and none runs to three sounds.",
                "**Consonants:** Varokhi keeps the stops (b, d, g, k, t) whole, alongside the fricatives (f, h, s, v), the affricate (j), the glides (w, y) and the sonorants (l, m, n, r). Its habitual digraph is the dental fricative `th`, with `ch` standing in a handful of forest words. Initial consonant clusters are simpler and fewer than in Nordmal, and none runs to three sounds.",
            ],
            [
                "**Vowels:** Varokhi maintains five vowel positions (a, e, i, o, u), each with a long partner. The length distinction is phonemic. Diphthongs are few and sit inside a name rather than at either end of it.",
                "**Vowels:** Varokhi maintains five vowel positions (a, e, i, o, u). Diphthongs are few and sit inside a name rather than at either end of it.",
            ],
            [
                "**Stress and Rhythm:** Stress is more flexible than in Nordmal, typically falling on the first or second syllable, but poets and orators exploit stress shifts for rhythmic and emotional effect. The language employs alliterative patterning, as in Nordmal, but with greater freedom in execution.",
                "**Rhythm:** The language employs alliterative patterning, as in Nordmal, but with greater freedom in execution.",
            ],
            [
                "**Distinctive Features:** Varokhi employs a system of tonal distinctions (rising, falling, level tones) on certain vowels, particularly in emphatic or emotional speech, though these are not always recognized as formal phonemes. This tonal element makes Varokhi sound melodic and expressive compared to the more monotone Nordmal.",
                "",
            ],
            [
                "**The closings part the two tongues.** A Varokhi name may close on `c`, `s` or `th`, a [[skill-nordmalng|Nordmal]] name on `g`, `t` or `v`, and neither tongue closes a name the way the other does.",
                "**The closings part the two tongues.** A Varokhi name may close on `k`, `s` or `th`, a [[skill-nordmalng|Nordmal]] name on `g`, `t` or `v`, and neither tongue closes a name the way the other does.",
            ],
            [
                "**There is no glottal stop.** No name carries an apostrophe. A vowel pair is a single diphthong spoken in one beat, and the free pairs are `ei` and `eo`.",
                "**There is no glottal stop.** No name carries an apostrophe. The free vowel pairs are `ei`, a single diphthong spoken in one beat, and `eo`, in which both vowels are said.",
            ],
            [
                "**Stress is not fixed and alliteration is loose.** A name is said with its beat on the first syllable or the second, and which of the two belongs to the speaker and the region rather than to the name, so a Varokhi name cannot be said correctly on sight the way a Nordmal name can. A kindred binds its generations by repeating an element rather than by holding an onset steady, which is why one opening stands at the head of a whole run of names in the lists below.",
                "**Alliteration is loose.** A kindred binds its generations by repeating an element rather than by holding an onset steady, which is why one opening stands at the head of a whole run of names in the lists below.",
            ],
            [
                "Several spellings may share one row. A long vowel and a short one are two spellings of the same element where the published names disagree about the length, which is why `gar-` and `gar-` stand together and why `skald-` and `skald-` do.",
                "Several spellings may share one row. A stressed spelling and an unmarked one are two spellings of the same element where the published names disagree about the stress, which is why `gar-` and `gar-` stand together and why `skald-` and `skald-` do.",
            ],
        ],
    ],
    [
        "skill-nyalbnlng",
        [
            ["Implosive", ""],
            [
                ": b', d', g'—voiced stops drawn inward instead of released outward, giving them a hollow, popping quality",
                "",
            ],
            [
                ': z, zh (as the "s" in "measure"), x (velar fricative)',
                ': z, zh (as the "s" in "measure")',
            ],
            [
                "- The implosive consonants (b', d', g') create a striking rhythmic pattern and carry grammatical weight",
                "",
            ],
            [
                "- Vowel length is phonemically significant and frequently marks verb tenses or plurality",
                "",
            ],
            [
                "Nyáluban distinguishes five cardinal vowels with length distinctions:",
                "Nyáluban distinguishes five vowels:",
            ],
            ["**Vowels:** a, e, i, o and u, each short or long", "**Vowels:** a, e, i, o and u"],
            [
                "**Diphthongs:** ai, au, ei, eu, oi, ou; these typically function as vowel sequences with distinct syllabic status",
                "**Vowel pairs:** ai, au, ei, oi, ou",
            ],
            [
                "**Nasalization:** Vowels can be nasalized; nasalized vowels are phonemically distinct from their oral counterparts and carry grammatical significance (often marking voice)",
                "",
            ],
            [
                ": Singular and plural are marked through a prefix, and sometimes through vowel lengthening or vowel changes",
                ": Singular and plural are marked through a prefix, and sometimes through vowel changes",
            ],
        ],
    ],
]);

/** Baseline prose with the lines {@link GUIDE_PROSE} names dropped or rewritten. */
export function withGuideProse(text, file) {
    const pairs = [...GUIDE_PROSE].find(([address]) => notePath(address) === file)?.[1];
    if (!pairs) return text;
    const lines = text.split("\n");
    let at = 0;
    for (const [from, to] of pairs) {
        const found = lines.indexOf(from, at);
        if (found < 0) continue;
        if (to) {
            lines[found] = to;
            at = found + 1;
        } else {
            lines.splice(found, 1);
            at = found;
        }
    }
    // A dropped paragraph takes its blank line with it.
    return lines.join("\n").replace(/\n{3,}/gu, "\n\n");
}

/**
 * The baseline sound settings with the letters and pairs Pronouncing Thalorna
 * lacks taken out: Atárzadi's macron vowels and Nyáluban's `eu`.
 */
export function withGuideSounds(fm, file) {
    const sounds = fm?.data?.sounds;
    if (!sounds) return fm;
    const copy = structuredClone(fm);
    if (isNote(file, "skill-atarzadilng") && copy.data.sounds.syllables?.signature)
        copy.data.sounds.syllables.signature = copy.data.sounds.syllables.signature.map((v) =>
            v
                .normalize("NFD")
                .replace(/\u0304/gu, "")
                .normalize("NFC"),
        );
    if (isNote(file, "skill-nyalbnlng"))
        for (const edge of copy.data.sounds.edges ?? [])
            if (edge.edge === "vowelPair") edge.sounds = edge.sounds.filter((v) => v !== "eu");
    return copy;
}

/**
 * The baseline without the sound keys a language note does not carry: the guide
 * owns stress, and a written ending keeps no reading.
 */
export function withoutRetiredSounds(fm) {
    const sounds = fm?.data?.sounds;
    if (!sounds) return fm;
    const copy = structuredClone(fm);
    delete copy.data.sounds.stress;
    for (const row of copy.data.sounds.finals ?? []) delete row.like;
    if (Object.keys(copy.data.sounds).length === 0) delete copy.data.sounds;
    return copy;
}

/** Baseline prose with its stress sentences swapped for the ones that now stand. */
export function withStressProse(text, file) {
    let out = text;
    for (const [address, pairs] of STRESS_PROSE)
        if (notePath(address) === file) for (const [from, to] of pairs) out = out.replace(from, to);
    return out;
}

/** Exact Nordmal prose corrections for Stormveld and its Eilwìthi contact language. */
const NORDMAL_GEOGRAPHY = [
    [
        "Nordmal is the tongue of the frozen north, spoken across the five [[lore-nordheimnclt|Nordmen]] kingdoms of [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], and [[affiliation-kngdmvthgrd|Kingdom of Vithgard]], as well as in portions of western [[place-eilwith|Eilwìth]] where Nordman settlers have established communities among the [[place-elavendre|Élavendri lands]]. A language of harsh beauty, Nordmal reflects the strength, resilience, and warrior culture of its speakers.",
        "Nordmal is the tongue of the frozen north, spoken across the five [[lore-nordheimnclt|Nordmen]] kingdoms of [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], and [[affiliation-kngdmvthgrd|Kingdom of Vithgard]], as well as in [[place-stormveld|Stormveld]], in north-central [[place-eilwith|Eilwìth]], where Nordman settlers rule Eilwìthan communities. A language of harsh beauty, Nordmal reflects the strength, resilience, and warrior culture of its speakers.",
    ],
    [
        "**Frontier Speech (Eilwìth Nordmal):** A mixed variety spoken in north-eastern Eilwìth, where the Nordmen of [[place-stormveld|Stormveld]] hold land, incorporating some [[skill-elvndrlng|Élavendri]] vocabulary and showing phonetic simplification due to bilingual contact.",
        "**Frontier Speech (Eilwìth Nordmal):** A mixed variety spoken in north-central Eilwìth, where the Nordmen of [[place-stormveld|Stormveld]] hold land, incorporating some [[skill-aelwthlng|Eilwìthi]] vocabulary and showing phonetic simplification due to bilingual contact.",
    ],
    [
        "[[skill-elvndrlng|Élavendri]] has had some influence on Nordmal in frontier regions, particularly in western Eilwìth, but the languages remain largely separate. No clear cognates or structural similarities suggest the two languages were ever mutually intelligible.",
        "[[skill-aelwthlng|Eilwìthi]] has had some influence on Nordmal in frontier regions, particularly in Stormveld, but the languages remain largely separate. No clear cognates or structural similarities suggest the two languages were ever mutually intelligible.",
    ],
];

/** Apply the enumerated Stormveld corrections while preserving every other line. */
export function withNordmalGeography(text, file) {
    if (!isNote(file, "skill-nordmalng")) return text;
    let out = text;
    for (const [from, to] of NORDMAL_GEOGRAPHY) out = out.replace(from, to);
    return out;
}

/**
 * The baseline's Fluency sentence in the plain wording every language note now
 * carries: how much of the language a speaker commands, from a traveler's few
 * words to the full speech of a native speaker.
 */
export function withPlainFluency(text) {
    return text.replace(
        /Fluency measures the sophistication of expression in (the language|[^,.]+), from the halting phrases of a traveler to the nuanced(?: and learned)? discourse of a native speaker\./gu,
        (_, subject) =>
            `Fluency measures how much of ${subject} a speaker commands, from a traveler's few words to the full speech of a native speaker.`,
    );
}

/** A baseline body with its approved respellings and stress sentences. */
export function baselineProse(before, file) {
    return withGuidePairProse(
        withNordmalGeography(
            withStressProse(respell(splitFrontmatter(before.raw).body, file), file),
            file,
        ),
        file,
    );
}

/**
 * Baseline lines that later approved prose revisions rewrite, by address: each
 * pair is a whole line of the compared baseline and the line that stands for it.
 */
const REVISED_PROSE = new Map([
    [
        "skill-dunharlng",
        [
            [
                "The offices of the Amradi court take _-ader_ and _-abun_: the sovereign is the _Shebarader_, and his ministers are _vashkader_. The storm cults take _-ogar_ for their lineages and their ranks, from the apprentice (_hamelogar_) to the senior elder (_ruzhogar_). The [[skill-dunharlng#lexicon|Dunhari Lexicon]] gives the stems and every built form.",
                "The offices of the Amradi court take _-ader_ and _-abun_: the sovereign is the _Shebarader_, and his ministers are _vashkader_. The storm cults take _-ogar_ for their lineages and their ranks, from the apprentice (_hamelogar_) to the senior elder (ruzhogar). The [[skill-dunharlng#lexicon|Dunhari Lexicon]] gives the stems and every built form.",
            ],
            [
                "**An office** is a stem with _-ader_, _-abun_ or _-ogar_, written alone: the Shebarader's _vazhmader_ and _gholvabun_, the storm cults' _zevrogar_ and _ruzhogar_. The great offices of the court and the realm itself are named in the language of these pages.",
                "**An office** is a stem with _-ader_, _-abun_ or _-ogar_, written alone: the Shebarader's _vazhmader_ and _gholvabun_, the storm cults' _zevrogar_ and ruzhogar. The great offices of the court and the realm itself are named in the language of these pages.",
            ],
        ],
    ],
    [
        "skill-khelathlng",
        [
            [
                "The particles are _elu_ (of, upon), _ezu_ (in), _ez_ (to, toward) and _agu_",
                "The particles are elu (of, upon), _ezu_ (in), _ez_ (to, toward) and _agu_",
            ],
            [
                "work, _elu_, and the god, the ruler or the author it belongs to, as in _Zamlet elu",
                "work, elu, and the god, the ruler or the author it belongs to, as in _Zamlet elu",
            ],
            [
                "An office is an agent in _-ar_ and, where it holds something, _elu_ and what it holds, as every construct does. The harpooner is _zugelar_ and the bearer is _tuqal_. The butcher of the offering is _tegular elu nelgat_, the one who divides the take. The keeper of the charter is _lagathar elu qathur_, and the scout of the marshes is _mazelar elu shebazet_, the same _mazelar_ that is a surveyor. The boat-steerer is the _igelar_, the boatman.",
                "An office is an agent in _-ar_ and, where it holds something, elu and what it holds, as every construct does. The harpooner is _zugelar_ and the bearer is _tuqal_. The butcher of the offering is _tegular elu nelgat_, the one who divides the take. The keeper of the charter is _lagathar elu qathur_, and the scout of the marshes is _mazelar elu shebazet_, the same _mazelar_ that is a surveyor. The boat-steerer is the _igelar_, the boatman.",
            ],
            [
                "**The linking word is _elu_.** It is the same element that links the halves of a",
                "**The linking word is elu.** It is the same element that links the halves of a",
            ],
            [
                "whatever holds it. What follows _elu_ is a realm, a city, a god or a house:",
                "whatever holds it. What follows elu is a realm, a city, a god or a house:",
            ],
            [
                "These name what a body does, and stand between the head-word and _elu_.",
                "These name what a body does, and stand between the head-word and elu.",
            ],
            [
                "| _lutgar_  | the inn, innkeepers       | _genzet_  | the court, litigants         |",
                "| _lutgar_  | the inn, innkeepers       | genzet    | the court, litigants         |",
            ],
            [
                "| _Genzet'_ | a court or council                      | _Genzet'Uzn'era_                |",
                "| Genzet'   | a court or council                      | _Genzet'Uzn'era_                |",
            ],
            [
                "| _gezan_   | a weight of metal, debt   | _mazgaru_ | bulk, volume                 |",
                "| gezan     | a weight of metal, debt   | _mazgaru_ | bulk, volume                 |",
            ],
            [
                "Several are the ordinary word doing double duty: _gezan_ is a weight of metal",
                "Several are the ordinary word doing double duty: gezan is a weight of metal",
            ],
            [
                "tenth of a _gezan_ is a _qelu_ in the street and a _qezelet_ on an attestation,",
                "tenth of a gezan is a qelu in the street and a _qezelet_ on an attestation,",
            ],
            [
                "Khelathi is the ancient and sacred tongue of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], the monumental empire spanning the southern reaches of the [[place-xerathia|Zerathia]] continent. For over three millennia, Khelathi has served as the language of state, ritual, and sacred knowledge—deeply intertwined with the religious and magical traditions that form the bedrock of Khelathi civilization. Even as vernacular speech has evolved, the written and ritual languages remain largely frozen in their classical forms, creating a diglossia between the formal religious register and the spoken dialects of common life.",
                "Khelathi is the ancient and sacred tongue of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], the monumental empire spanning the southern reaches of the [[place-xerathia|Zerathia]] continent. For over three millennia, Khelathi has been the language of state, ritual, and sacred knowledge, bound up with the religious and magical traditions on which Khelathi civilization rests. Even as vernacular speech has evolved, the written and ritual languages remain largely frozen in their classical forms, creating a diglossia between the formal religious register and the spoken dialects of common life.",
            ],
            // The reigning Gar-Au's note carries her own number in its shortcode.
            [
                "been crowned `Meqes`, which is why the reigning Gar-Au is [[being-garaumeqesxv|Meqes XVI]].",
                "been crowned `Meqes`, which is why the reigning Gar-Au is [[being-garaumeqesxvi|Meqes XVI]].",
            ],
        ],
    ],
    [
        "skill-nordmalng",
        [
            [
                "Nordmal is the tongue of the frozen north, spoken across the five [[lore-nordheimnclt|Nordmen]] kingdoms of [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], and [[affiliation-kngdmvthgrd|Kingdom of Vithgard]], as well as in [[place-stormveld|Stormveld]], in north-central [[place-eilwith|Eilwìth]], where Nordman settlers rule Eilwìthan communities. A language of harsh beauty, Nordmal reflects the strength, resilience, and warrior culture of its speakers.",
                "Nordmal is the tongue of the frozen north, spoken across the five [[lore-nordheimnclt|Nordmen]] kingdoms of [[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmnrgd|Kingdom of Norgaad]], [[affiliation-kingdmtrgd|Kingdom of Targud]], and [[affiliation-kngdmvthgrd|Kingdom of Vithgard]], as well as in [[place-stormveld|Stormveld]], in north-central [[place-eilwith|Eilwìth]], where Nordman settlers rule Eilwìthan communities.",
            ],
            [
                "Nordmal speakers are known for direct, forceful speech. The language employs strong stress patterns, guttural consonants, and harsh consonant clusters that give it a martial character. Yet beneath this severity lies a poetic tradition of considerable depth—the skalds (bards and poets) of the north compose intricate verse in Nordmal, using complex alliterative patterns and kennings (metaphorical names) that require years of training to master.",
                "Nordmal speakers are known for direct, forceful speech. The language employs strong stress patterns, guttural consonants, and harsh consonant clusters that give it a martial character. The skalds (bards and poets) of the north compose verse in Nordmal bound by alliteration and kennings (metaphorical names), a craft that takes years of training to master.",
            ],
            [
                "Two inventories decide whether a name can be Nordmal at all, and both are closed. A name that opens or closes outside them belongs to some other tongue however well its middle behaves, and the closing is the stronger cue of the two, because the last sound by itself places a name in its class. Ordinary words keep the same openings and take a wider range of closings, so _skip_ and _hov_ are Nordmal and no name is.",
                "Two inventories decide whether a name can be Nordmal at all, and both are closed. A name that opens or closes outside them belongs to some other tongue however well its middle behaves, and the closing is the stronger cue of the two, because the last sound by itself places a name in its class. Ordinary words keep the same openings and take a wider range of closings, so _skip_ and hov are Nordmal and no name is.",
            ],
            [
                "**The rank is Skald.** The [[affiliation-skaldscrcl|Skalds' Circle]] writes its sworn rank, [[lore-skaldrnk|Skald]], with the acute, and so are the offices built on it: the **Hirvskáld** and the **Logskáld**, and in the plural the Hirvskaldar and the Logskaldar. Every other use carries no accent—the kept word _skald_, the `-skald` element, and a skald spoken of as the ordinary noun—so the mark tells a reader when the Circle's standing is meant.",
                "**The rank is Skald.** The [[affiliation-skaldscrcl|Skalds' Circle]] writes its sworn rank, [[lore-skaldrnk|Skald]], with the acute, and so are the offices built on it: the **Hirvskáld** and the **Logskáld**, and in the plural the Hirvskaldar and the Logskaldar. Every other use carries no accent—the kept word skald, the `-skald` element, and a skald spoken of as the ordinary noun—so the mark tells a reader when the Circle's standing is meant.",
            ],
        ],
    ],
    [
        "skill-varokhlng",
        [
            [
                "Varokhi is the tongue of the tribal peoples of the [[place-vrystwald|Vristwald]] forests and portions of western [[place-eilwith|Eilwìth]], spoken by the fierce and fiercely independent [[lore-varokhiclt|Varokhi]] clans. A language with no written form, preserved entirely through oral tradition, Varokhi stands as a testament to the power of spoken word and memory among peoples who reject the written traditions of settled kingdoms.",
                "Varokhi is the tongue of the tribal peoples of the [[place-vrystwald|Vristwald]] forests and portions of western [[place-eilwith|Eilwìth]], spoken by the fierce and fiercely independent [[lore-varokhiclt|Varokhi]] clans. Varokhi has no written form; it lives entirely in oral tradition, among peoples who reject the written traditions of settled kingdoms.",
            ],
            [
                "The practice of _eth-kethrun_ (taking a true name) marks the transition to adulthood. A young person earns their true name through a deed of significance, and thereafter this becomes their primary identifier. Some individuals hold multiple names from different periods of their life, each encoding a chapter of their biography.",
                "The practice of eth-kethrun (taking a true name) marks the transition to adulthood. A young person earns their true name through a deed of significance, and thereafter this becomes their primary identifier. Some individuals hold multiple names from different periods of their life, each encoding a chapter of their biography.",
            ],
            [
                "**Derivational Morphology:** Varokhi employs productive derivational suffixes to create new words from roots, allowing speakers considerable freedom to coin new terms. This makes the language highly adaptive to new situations and technologies.",
                "**Derivational Morphology:** Varokhi employs productive derivational suffixes to create new words from roots, allowing speakers considerable freedom to coin new terms. This lets the language adapt easily to new situations and new tools.",
            ],
            [
                "Armund, Arnmund, Arnrád, Athalrik, Athalwin, Balthgar, Balthrith, Balthulf, Brunjár, Brunjulf, Dagbán, Dagrith, Domrik, Domvith, Domwin, Dorghár, Dorgulf, Druthrik, Druthulf, Edrarith, Edrigar, Ermarik, Erthmund, Erthran, Erthrik, Erthulf, Falkwin, Frithgár, Frithrád, Frodhelm, Frodrik, Garbán, Garstein, Garulf, Grimbán, Grimhár, Grimrik, Harmund, Harskald, Hildrik, Hildwin, Hrodar, Hrodmund, Mahnrád, Mahnulf, Othgar, Othwin, Radwin, Rikmund, Skaldár, Skaldwin, Skathrik, Skathulf, Sundgar, Sundrith, Sundrik, Thalrith, Thalwin, Theodbán, Theodhár, Theodmund, Thornak, Thornulf, Thragrim, Thrastein, Thrawald, Vandarik, Vandhelm, Vethar, Vethgar, Wíthgar, Vithmund, Vithskorn, Vristmund, Vristulf, Waldarik, Waldhár, Waldulf, Wítharik, Wulfbán, Wulfrád, Wulfstein",
                "Armund, Arnmund, Arnrád, Athalrik, Athalwin, Balthgar, Balthrith, Balthulf, Brunjár, Brunjulf, Dagbán, Dagrith, Domrik, Domvith, Domwin, Dorghár, Dorgulf, Druthrik, Druthulf, Edrarith, Edrigar, Ermarik, Ermulf, Erthmund, Erthran, Erthrik, Erthulf, Falkwin, Frithgár, Frithrád, Frodgar, Frodhelm, Frodrik, Garbán, Garstein, Garulf, Grimbán, Grimhár, Grimhelm, Grimrik, Harmund, Harskald, Harulf, Hildrik, Hildwin, Hrodar, Hrodmund, Mahnrád, Mahnulf, Othgar, Othwin, Radwin, Rikmund, Skaldár, Skaldwin, Skathrik, Skathulf, Sundgar, Sundrith, Sundrik, Thalmund, Thalrith, Thalwin, Theodbán, Theodhár, Theodmund, Thornak, Thornil, Thornulf, Thragrim, Thrastein, Thrawald, Vandarik, Vandhelm, Vethar, Vethgar, Wíthgar, Vithmund, Vithskorn, Vristmund, Vristulf, Waldarik, Waldhár, Waldulf, Wítharik, Wulfbán, Wulfrád, Wulfstein",
            ],
            [
                "Árhilda, Arwin, Arnhilda, Arnwin, Athalrún, Athalwa, Balthilda, Balthwin, Brunjara, Dagrún, Dagwin, Dómhilda, Dómrika, Domrún, Druthilda, Druthwin, Edrarún, Edrilda, Eldrún, Ermawin, Ermina, Erthilda, Erthwin, Falkilda, Falkwen, Frithilda, Frithwen, Fródhilda, Frodrún, Frodwin, Gárhilda, Garwin, Grimhilda, Grimwin, Harwen, Hildawin, Hildris, Hildrún, Hródara, Hródila, Hrodwin, Mahnilda, Othrún, Othwen, Rádhilda, Radrún, Ríkhilda, Rikwin, Skaldrún, Skaldwen, Skathilda, Skathrún, Skathwin, Sundilda, Sundwira, Sundwin, Thaldrá, Thalrún, Thalwen, Theodris, Theodrún, Theodwin, Thornila, Thornina, Thornwin, Thrarún, Thrawin, Vandilda, Vethwin, Vithilda, Vithwin, Vristwin, Waldrún, Waldwin, Wíthilda, Withrún, Wulfrún, Wulfwin",
                "Árhilda, Arwin, Arnhilda, Arnwin, Athalrún, Athalwa, Balthilda, Balthwin, Brunjara, Dagrún, Dagwin, Dómhilda, Dómrika, Domrún, Druthilda, Druthwin, Edrarún, Edrilda, Eldrún, Ermawin, Ermina, Erthilda, Erthwin, Falkilda, Falkwen, Frithilda, Frithwen, Fródhilda, Frodrún, Frodwin, Gárhilda, Garwin, Grimhilda, Grimwin, Harwen, Hildawin, Hildris, Hildrún, Hródara, Hródila, Hrodwin, Mahnilda, Othrún, Othwen, Rádhilda, Radris, Radrún, Ríkhilda, Rikwin, Skaldrún, Skaldwen, Skathilda, Skathrún, Skathwin, Sundilda, Sundwira, Sundwin, Thaldrá, Thalrún, Thalwen, Theodris, Theodrún, Theodwin, Thornila, Thornina, Thornwin, Thrarún, Thrawin, Vandilda, Vethwin, Vithilda, Vithwin, Vristwin, Waldrún, Waldwin, Wíthilda, Withrún, Wulfrún, Wulfwin",
            ],
        ],
    ],
    [
        "skill-nyalbnlng",
        [
            [
                "The language is remarkable for its sophisticated system of drum and tone communication, which permits long-distance transmission of complex messages across the savanna and through forested regions. This feature, combined with its tonal phonology and rich metaphorical vocabulary, gives Nyáluban a distinctive character among the world's languages.",
                "Nyáluban can be drummed as well as spoken: its drum and tone signals carry complex messages over long distances across the savanna and through forested regions. The drum speech, the tonal phonology and a rich metaphorical vocabulary together set Nyáluban apart among the world's languages.",
            ],
            [
                "Contemporary Nyáluban shows some dialectal variation, though the oral tradition and cultural emphasis on standardized forms has maintained remarkable coherence across dispersed communities:",
                "Contemporary Nyáluban shows some dialectal variation, though the oral tradition and the weight its speakers give to standard forms keep it coherent across dispersed communities:",
            ],
            [
                "A Nyáluban noun stands in a class its prefix marks, and an ending says what a word has become: _ruwo_ is the lion, and _[[affiliation-ruwozi|Ruwozi]]_ is the clan of the lion, the people who are _of_ it. A name of rank is two words, the head first and the thing it stands for after: _Nyoli Ruwozi_ is the Daughter of the Lion, and _[[lore-shorinyadty|Shorinya Ndafo]]_ is the Great Brightness.",
                "A Nyáluban noun stands in a class its prefix marks, and an ending says what a word has become: _ruwo_ is the lion, and _[[affiliation-ruwozi|Ruwozi]]_ is the clan of the lion, the people who are _of_ it. A name of rank is two words, the head first and the thing it stands for after: Nyoli Ruwozi is the Daughter of the Lion, and _[[lore-shorinyadty|Shorinya Ndafo]]_ is the Great Brightness.",
            ],
            [
                "**A person** carries a given name and a clan or tribe, joined by _nu_: [[being-tabesnfnjr|Tabeso nu Fénjara]] is Tabeso, of the [[affiliation-fenjara|Fénjara]]. A man's given name commonly closes on _-o_, and a woman's on _-a_; the name lists above hold the names in use, and a name of standing such as _Nyoli Ruwozi_ passes from one holder to the next.",
                "**A person** carries a given name and a clan or tribe, joined by _nu_: [[being-tabesnfnjr|Tabeso nu Fénjara]] is Tabeso, of the [[affiliation-fenjara|Fénjara]]. A man's given name commonly closes on _-o_, and a woman's on _-a_; the name lists above hold the names in use, and a name of standing such as Nyoli Ruwozi passes from one holder to the next.",
            ],
            [
                "Nyáluban possesses a sophisticated system of long-distance communication through drum patterns that encode tonal and phonological information. The drum patterns follow the tonal melody of the language, permitting skilled drummers to transmit complex messages over distances of up to 10-20 kilometers. This system encodes:",
                "Nyáluban has a system of long-distance communication through drum patterns that encode tonal and phonological information. The drum patterns follow the tonal melody of the language, permitting skilled drummers to transmit complex messages over distances of up to 10-20 kilometers. This system encodes:",
            ],
            [
                "In the last 500 years, intensifying contact with neighboring peoples (particularly peoples speaking [[skill-okharclng|Okharik Language]] to the north) has introduced loanwords, particularly in the domains of trade, warfare, and new technologies. These loanwords are often phonetically adapted to fit Nyáluban phonotactic patterns.",
                "In the last 500 years, intensifying contact with neighboring peoples (particularly peoples speaking [[skill-okharclng|Okharik Language]] to the north) has introduced loanwords, particularly in the domains of trade, warfare, and new tools and crafts. These loanwords are often phonetically adapted to fit Nyáluban phonotactic patterns.",
            ],
        ],
    ],
]);

/**
 * Baseline lines that the plain-prose rewrites of the language notes reword, by
 * address: each pair is a whole line of the compared baseline and the line that
 * now stands for it, with every fact the baseline line carries.
 */
const PLAIN_PROSE = new Map([
    [
        "skill-nyalbnlng",
        [
            [
                "Nouns fall into classes marked by prefixes, and a nasal prefix before a stop is how many words come to open on _mb_, _nd_ or _nk_; this note sets the classes out. Two moves make every built word on this page. **An ending on a stem:** each ending says what the stem has become. **A head and what it stands for:** a name of rank or of a place sets the head word first and the word it stands for after it, with no ending between them, and _nu_ joins a person to a clan.",
                "Nouns fall into classes marked by prefixes, and a nasal prefix before a stop is how many words come to open on _mb_, _nd_ or _nk_. Two moves make every built word on this page. **An ending on a stem:** each ending says what the stem has become. **A head and what it stands for:** a name of rank or of a place sets the head word first and the word it stands for after it, with no ending between them, and _nu_ joins a person to a clan.",
            ],
        ],
    ],
    [
        "skill-dunharlng",
        [
            [
                "One move makes every built word on this page: **an ending on a stem.** The stem is bound, and each ending says what part the stem's act or thing plays. The clan endings _-an_, _-i_ and _-id_ are the ones the language note gives for tribal names; the others make offices, callings and places.",
                "One move makes every built word on this page: **an ending on a stem.** The stem is bound, and each ending says what part the stem's act or thing plays. The clan endings _-an_, _-i_ and _-id_ form tribal names; the others make offices, callings and places.",
            ],
            [
                '**A Dunhari person** carries a given name and a clan name, the given name first: [[being-trvshshrdr|Torvash Shiradar]] is Torvash of the [Shiradar]{.name data-type="affiliation/lineage"}. The clan name carries the endings the language note gives, _-an_ for primary descent, _-i_ for a sub-clan and _-id_ for the descendants of a founder. Most given and clan names are older than the stems on this page, and the register shows `—` for them.',
                '**A Dunhari person** carries a given name and a clan name, the given name first: [[being-trvshshrdr|Torvash Shiradar]] is Torvash of the [Shiradar]{.name data-type="affiliation/lineage"}. The clan name carries _-an_ for primary descent, _-i_ for a sub-clan and _-id_ for the descendants of a founder. Most given and clan names are older than the stems on this page, and the register shows `—` for them.',
            ],
        ],
    ],
    [
        "skill-khelathlng",
        [
            [
                "Khelathi is the ancient and sacred tongue of the [[affiliation-empireakhlth|Empire of Au'khelathu]], the monumental empire spanning the southern reaches of the [[place-xerathia|Zerathia]] continent. For over three millennia, Khelathi has been the language of state, ritual, and sacred knowledge, bound up with the religious and magical traditions on which Khelathi civilization rests. Even as vernacular speech has evolved, the written and ritual languages remain largely frozen in their classical forms, creating a diglossia between the formal religious register and the spoken dialects of common life.",
                "Khelathi is the ancient and sacred tongue of the [[affiliation-empireakhlth|Empire of Au'Khelathu]], the empire of monuments that spans the southern reaches of the [[place-xerathia|Zerathia]] continent. For over three millennia it has been the language of the state, of ritual and of sacred knowledge, bound up with the religious and magical traditions on which the empire rests. The spoken language has moved on while the written and ritual language has stayed close to its classical form, so a Khelathi uses one register in daily speech and another in the temple, the court and the written word.",
            ],
            [
                "Khelathi is spoken by an estimated 8-12 million people across the Khelathi Empire and its trading colonies. It is also the liturgical tongue of several mystery cults and esoteric orders, giving it prestige and mystical authority far beyond its geographic boundaries.",
                "Khelathi is spoken by an estimated 8-12 million people across the Khelathi Empire and its trading colonies. Several mystery cults and esoteric orders use it as their liturgical tongue, and through them it carries prestige and mystical authority well beyond the lands where it is spoken.",
            ],
            [
                "Khelathi possesses a distinctive consonantal inventory with several features that create its characteristic timbre:",
                "These are the consonants of Khelathi:",
            ],
            [
                "**Literacy:** Formal training in sacred Khelathi script is restricted to the priesthood, royal scribes, and members of the esoteric orders. Among the nobility, perhaps one in five can read the Qalezu script, and a smaller number the sacred form. Professional scribes handle all written communication for the rest of the population; even guildsmen and merchants rely entirely on scribes for contracts and records. The gulf between the literate few and the non-literate majority is steep and has become a marker of social prestige and magical authority.",
                "**Literacy:** Formal training in sacred Khelathi script is restricted to the priesthood, royal scribes, and members of the esoteric orders. Among the nobility, perhaps one in five can read the Qalezu script, and a smaller number the sacred form. Professional scribes handle all written communication for the rest of the population; even guildsmen and merchants rely entirely on scribes for contracts and records. Reading marks the few who can do it as people of standing, and as people with a claim to magical authority.",
            ],
            [
                "Khelathi is an isolate language with no widely-accepted external relatives. Its ancient origins are lost in myth and speculation. Some scholars propose that it represents a linguistic refuge—a language family that once spread widely but was supplanted by the expansion of other tongues, leaving Khelathi as its sole surviving member. Certain lexical and structural features show vague similarities to northern [[skill-okharclng|Okharik]], but these connections are tenuous and disputed.",
                "Khelathi is an isolate with no widely accepted external relatives, and its origins are lost in myth and guesswork. It may be the last survivor of a family that once spread widely and gave way as other tongues expanded. A few words and structures resemble northern [[skill-okharclng|Okharik]], but the resemblance is slight and disputed.",
            ],
            [
                'The standardization of Classical Khelathi occurred during the early dynasties of the Khelathi Empire, roughly 2,300 years before present, under [Zab\'uzner]{.name data-type="being/npc"}, the fifth Gar-Au of the First House ([[lore-sacredhand|the Fixing of the Sacred Hand]]). This period saw the composition of the great temple inscriptions, the codification of ritual languages, and the establishment of scribal schools that have persisted to the present day. The language of this period—frozen in written form—remains the prestige register.',
                'The standardization of Classical Khelathi occurred during the early dynasties of the Khelathi Empire, roughly 2,300 years before present, under [Zab\'Uzner]{.name data-type="being/npc"}, the fifth Gar-Au of the First House ([[lore-sacredhand|the Fixing of the Sacred Hand]]). The great temple inscriptions were composed then, the ritual languages were fixed in writing, and the scribal schools that still train scribes today were founded. The language of this period—frozen in written form—remains the prestige register.',
            ],
            [
                'Around 800 years ago, the widening gap between the laborious sacred script and the practical needs of administration led to the development of Qalezu Khelathi, sanctioned by the queen [Gith\'el\'retha I]{.name data-type="being/npc"} of [Amqelu\'gatau]{.name data-type="affiliation/lineage"} ([[lore-qalezusanction|the Sanction of Qalezu]]). While structurally identical to Classical Khelathi, Qalezu represents an orthographic reform rather than a linguistic one. However, its rapid adoption by the merchant class and administrative bureaucracies has gradually introduced vernacular features into what is written, accelerating the divergence between formal and colloquial speech.',
                'Around 800 years ago, the widening gap between the laborious sacred script and the practical needs of administration led to the development of Qalezu Khelathi, sanctioned by the queen [Gith\'el\'Retha I]{.name data-type="being/npc"} of [Amqelu\'Gatau]{.name data-type="affiliation/lineage"} ([[lore-qalezusanction|the Sanction of Qalezu]]). Qalezu changed how the language was written and not the language itself, which is the same as Classical Khelathi. The merchants and the administration took it up quickly, and through them features of the spoken language keep creeping into what is written, widening the gap between formal and colloquial speech.',
            ],
            [
                "The spoken vernaculars of contemporary Khelathi show considerable divergence from Classical Khelathi:",
                "Spoken Khelathi today differs from Classical Khelathi:",
            ],
            [
                "Yet religious conservatism has resulted in Classical Khelathi being actively reinforced through education and ritual. The priesthood has successfully resisted reforms that would modernize the written system, maintaining the sanctity and untranslatability of the sacred texts.",
                "The temples hold the other way. Classical Khelathi is kept alive through education and ritual, and the priesthood has blocked the reforms that would modernize the written system, holding that the sacred texts are holy and cannot be translated.",
            ],
            [
                "In Khelathi tradition, names are sacred utterances that encapsulate divine principles, royal genealogy, and magical potency. The bestowing of a name is a ritualistic act, often overseen by priests. Personal names are believed to carry the essence of the person and to establish sympathetic connections to the divine realm. Secret names, known only to the individual and the priesthood, are thought to confer protection and magical authority.",
                "Every Khelathi name is held to be a sacred utterance that carries a divine principle, a royal descent and a magical power, and priests often oversee the rite of naming. Personal names are believed to carry the essence of the person and to establish sympathetic connections to the divine realm. Secret names, known only to the individual and the priesthood, are thought to confer protection and magical authority.",
            ],
            [
                "- Typically elaborate compounds referencing mythological ancestors, founders, or place names, the seam between elements marked by the glottal and the following element capitalized",
                "- Typically elaborate compounds referencing mythological ancestors, founders, or place names, the seam between elements marked by the glottal and the following element written in lowercase",
            ],
            [
                "Formal address involves extensive titulature; individuals of rank may have five to ten titles reflecting their position, accomplishments, and piety. These are often written before the personal name and may be abbreviated in daily speech but elaborated in formal or religious contexts.",
                "Formal address involves extensive titulature; individuals of rank may have five to ten titles for their position, deeds and piety. These are often written before the personal name and may be abbreviated in daily speech but elaborated in formal or religious contexts.",
            ],
        ],
    ],
]);

/** `text` with every line {@link REVISED_PROSE} and then {@link PLAIN_PROSE} name for the note rewritten. */
function withRevisedProse(text, file) {
    return [REVISED_PROSE, PLAIN_PROSE].reduce((current, table) => {
        const pairs = [...table].find(([address]) => notePath(address) === file)?.[1];
        if (!pairs) return current;
        // A line is read without a capital after a catch, as the note now writes it.
        const revised = new Map(
            pairs.map(([from, to]) => [withoutCapitalAfterCatch(from, file), to]),
        );
        return current
            .split("\n")
            .map((line) => revised.get(withoutCapitalAfterCatch(line, file)) ?? line)
            .join("\n");
    }, text);
}

export function assertEncodingMigrationPreserved(
    current,
    baseline = beforeEncodingMigration(current.file),
) {
    const before = inAmericanSpelling(baseline);
    assert.equal(current.file, before.file);
    const file = current.file;
    const actual = withoutCapitalAfterCatch(canonical(current.fm, file), file),
        expected = withoutCapitalAfterCatch(
            canonical(
                withRegisterConstructions(
                    withRegisterKinds(
                        withRegisterRemovals(
                            withRegisterRenames(
                                withRegisterSplits(
                                    withEnglishNameLists(
                                        withDroppedExamples(
                                            withRespellings(
                                                withTranslationRetags(
                                                    withNameForms(
                                                        withoutRetiredSounds(
                                                            withGuideSounds(
                                                                withEntryRewordings(
                                                                    withWordRenames(
                                                                        withoutRetiredGlossClauses(
                                                                            before.fm,
                                                                            file,
                                                                        ),
                                                                        file,
                                                                    ),
                                                                    file,
                                                                ),
                                                                file,
                                                            ),
                                                        ),
                                                        current.fm,
                                                    ),
                                                    file,
                                                ),
                                                file,
                                            ),
                                            file,
                                        ),
                                        file,
                                    ),
                                    file,
                                ),
                                file,
                            ),
                            file,
                        ),
                        current.fm,
                    ),
                    current.fm,
                ),
                file,
            ),
            file,
        );
    assert(
        !Object.hasOwn(current.fm.data, "writtenIn"),
        "the encoding replaces the retired default",
    );
    const roles = transfers.filter((transfer) => transfer.note === addressOf(file));
    for (const transfer of roles) {
        const source = normalizedRecord(transfer.source, file);
        removeOne(expected.data.words, source, `baseline role ${transfer.form}`);
        const target = canonical(
            { data: { [transfer.target.section]: [transfer.target.entry] } },
            file,
        ).data[transfer.target.section][0];
        contains(
            actual.data[transfer.target.section],
            [target],
            `transferred ${transfer.retainedRole} ${transfer.form}`,
        );
        const ordinaryBefore = normalizedRecord(transfer.ordinaryBefore, file);
        removeOne(expected.data.words, ordinaryBefore, `baseline citation ${transfer.form}`);
        expected.data.words.push(normalizedRecord(transfer.ordinaryAfter, file));
        // A role move may union exact old senses, never replace the original one.
        for (const gloss of [transfer.ordinaryBefore.gloss].flat())
            assert([transfer.ordinaryAfter.gloss].flat().includes(gloss), transfer.form);
    }
    contains(actual, withSkillParent(expected), file);
    let body = withoutCapitalAfterCatch(
        withNoteLinkedNameTables(splitFrontmatter(current.raw).body),
        file,
    );
    let originalBody = withPlainFluency(withGuideProse(baselineProse(before, file), file));
    if (isNote(file, "skill-nordmalng")) {
        const samples = `## Sample Phrases

[fridma tiv thuv]{lang="nord"}
: Hello; peace to you. A greeting addressed to another person.

[komri inn]{lang="nord"}
: Welcome; come inside. Use this to welcome a guest.

[gang miv fridma]{lang="nord"}
: Goodbye; go in peace. A farewell to a departing person.

[ir spurni, nod vatna‼]{lang="nord"}
: Please give water. [ir spurni]{lang="nord"} introduces a courteous request.

[ir sken gnum.]{lang="nord"}
: I see the pot. A plain statement puts the subject before the verb and the object after it.

`;
        const section = /## Sample Phrases\n[\s\S]*?(?=## Vocabulary)/u;
        assert.equal(body.match(section)?.[0], samples);
        const previous = originalBody.match(section)?.[0];
        assert(previous, "the baseline contains the Nordmal sample phrases");
        body = body.replace(section, () => previous);
    }
    // The one baseline sentence whose writing direction follows the shared Qalezu script.
    if (isNote(file, "skill-dunharlng"))
        originalBody = originalBody.replace(
            "the consonantal alphabet of Au'Khelathu, from left to right.",
            "the consonantal alphabet of Au'Khelathu, from right to left.",
        );
    if (roles.length && isNote(file, "skill-atarzadilng")) {
        const addition =
            " The derived-word titles _toqel_, zhudek, rezhul and _shekhul_ stand with their meanings and derivations in the name register.";
        assert(body.includes(addition), "the title/name role remains in the reading guidance");
        body = body.replace(addition, "");
        const column = 'SELECT name AS "Name", coalesce(gloss, \'—\') AS "Meaning", ';
        assert(body.includes(column), "the name register displays its preserved meanings");
        body = body.replace(column, 'SELECT name AS "Name", ');
    }
    if (roles.length && isNote(file, "skill-khelathlng")) {
        const addition =
            'The rank morphemes _nelgir_ ("god"), lekhau ("sacred power") and _halzi_ ("heart, and the account a heart answers for") are stems of the corresponding nouns.';
        assert(body.includes(addition), "the rank-stem roles remain explicit");
        body = body.replace(addition + "\n\n", "");
    }
    // The indexed council reference retains the exact English reading and identity.
    if (isNote(file, "skill-nyalbnlng"))
        originalBody = originalBody.replace(
            'The council of the five is a _lubemo_, a sitting that talks until the objections stop, and the [Great Lubemo]{.name data-type="affiliation/governmental"} is the one that renews the Pact. It meets at _[[place-hetolubemo|Heto Lubemo]]_, the enclosure of the council, one of the Old Hetos of the stone-builders.',
            "The council of the five is a _lubemo_, a sitting that talks until the objections stop, and the [[affiliation-greatlubemo|Great Lubemo]] is the one that renews the Pact. It meets at _[[place-hetolubemo|Heto Lubemo]]_, the enclosure of the council, one of the Old Hetos of the stone-builders.",
        );
    // The Nyáluban reading promotes exactly the listed name spans to links:
    // five clans to their lineage addresses and one spirit-speaker to her note.
    if (isNote(file, "skill-nyalbnlng"))
        for (const [span, link] of nyalubanLinkPromotions)
            originalBody = originalBody.replace(span, link);
    originalBody = withoutCapitalAfterCatch(withRevisedProse(originalBody, file), file);
    // Existing English and sample lines retain their bytes and order. New
    // explanatory prose may be added; an old reading cannot disappear.
    const lines = body.split("\n");
    let at = 0;
    for (const line of originalBody.split("\n")) {
        const found = lines.indexOf(line, at);
        assert(found >= 0, `${file}: original reading changed: ${line}`);
        at = found + 1;
    }
}

/**
 * The name spans of the Nyáluban reading that are promoted to links, as the
 * exact baseline span and its replacement, each name keeping its own address.
 */
const nyalubanLinkPromotions = [
    [
        '[Lusheya nu Kolembozi]{.name data-type="being/npc"}',
        "[[being-lusheyaklm|Lusheya nu Kolembozi]]",
    ],
    [
        '_[Ruwozi]{.name data-type="affiliation/lineage"}_ is the clan of the lion',
        "_[[affiliation-ruwozi|Ruwozi]]_ is the clan of the lion",
    ],
    [
        'the crocodile-clan the _[Kolembozi]{.name data-type="affiliation/lineage"}_',
        "the crocodile-clan the _[[affiliation-kolembozi|Kolembozi]]_",
    ],
    [
        'the eagle-clan the _[Ngonzi]{.name data-type="affiliation/lineage"}_',
        "the eagle-clan the _[[affiliation-ngonzi|Ngonzi]]_",
    ],
    [
        'the baobab-clan the _[Lobwezi]{.name data-type="affiliation/lineage"}_',
        "the baobab-clan the _[[affiliation-lobwezi|Lobwezi]]_",
    ],
    [
        'The leopard-clan, the _[Sengala]{.name data-type="affiliation/lineage"}_,',
        "The leopard-clan, the _[[affiliation-sengala|Sengala]]_,",
    ],
];

/**
 * Pieces a ruling glosses where the baseline gave none, by file: each piece as
 * it is probed, the bare letters of a joining piece included, and the gloss it
 * takes. The Varokhi linking pieces are `link` elements.
 */
const ruledPieceGlosses = new Map([
    [
        notePath("skill-varokhlng"),
        new Map(
            ["-a-", "a", "-i-", "i", "-en-", "en"].map((piece) => [
                piece,
                "a linking piece at the seam, with no sense of its own",
            ]),
        ),
    ],
]);

/** The historical public-API input, with only the approved representation moves. */
function projectionData(before, prefix, moveRoles = true) {
    const data = canonical(withWordRenames(before.fm, before.file), before.file).data;
    if (prefix !== undefined) data.words = data.words.slice(0, prefix);
    if (moveRoles)
        for (const transfer of transfers.filter((entry) => entry.note === addressOf(before.file))) {
            const source = normalizedRecord(transfer.source, before.file);
            const sourceIndex = data.words.findIndex((entry) => stable(entry) === stable(source));
            if (sourceIndex < 0) continue;
            data.words.splice(sourceIndex, 1);
            const ordinary = normalizedRecord(transfer.ordinaryBefore, before.file);
            const ordinaryIndex = data.words.findIndex(
                (entry) => stable(entry) === stable(ordinary),
            );
            if (ordinaryIndex >= 0) data.words.splice(ordinaryIndex, 1);
            data.words.push(normalizedRecord(transfer.ordinaryAfter, before.file));
            const section = transfer.target.section;
            const target = canonical({ data: { [section]: [transfer.target.entry] } }, before.file)
                .data[section][0];
            data[section] ??= [];
            if (!data[section].some((entry) => stable(entry) === stable(target)))
                data[section].push(target);
        }
    return data;
}

/** Restore the public piece-meaning and dictionary projection preservation proofs. */
export function assertPublicLanguageProjections(current, baseline, prefix) {
    const spelled = inAmericanSpelling(baseline);
    const before = { ...spelled, fm: withEntryRewordings(spelled.fm, current.file) };
    const priorData = projectionData(before, prefix);
    const oldMeaning = pieceGlosses(priorData),
        completeMeaning = pieceGlosses(projectionData(before)),
        currentMeaning = pieceGlosses(current.fm.data);
    const forms = new Set();
    const probeKeys =
        isNote(current.file, "skill-atarzadilng", "skill-varokhlng") ? ["form", "front", "joining"]
        : isNote(current.file, "skill-khelathlng") ? ["form", "front", "joining", "instead", "near"]
        : ["form", "name", "front", "joining", "instead", "near"];
    function collect(value) {
        if (Array.isArray(value)) return value.forEach(collect);
        if (!value || typeof value !== "object") return;
        for (const [key, item] of Object.entries(value)) {
            if (probeKeys.includes(key) && typeof item === "string") forms.add(item);
            if (["built", "variants", "elements"].includes(key) && Array.isArray(item))
                for (const form of item) if (typeof form === "string") forms.add(form);
            collect(item);
        }
    }
    function names(value) {
        if (typeof value === "string" && !value.includes("{")) forms.add(value);
        else if (Array.isArray(value)) value.forEach(names);
        else if (value && typeof value === "object")
            Object.entries(value)
                .filter(([key]) => key !== "metadata")
                .forEach(([, item]) => names(item));
    }
    collect(priorData);
    names(priorData.names);
    const body = splitFrontmatter(before.raw).body;
    if (isNote(current.file, "skill-dunharlng", "skill-nyalbnlng")) {
        const nameList =
            /## (?:Example )?Name Lists\n([\s\S]*?)## (?:Dunhari|Nyáluban) Lexicon/u.exec(
                body,
            )?.[1];
        assert(nameList !== undefined, "the original name-list API probes remain present");
        for (const line of nameList.split("\n")) {
            if (line.startsWith("- ")) forms.add(line.slice(2).split(" (")[0].trim());
            else if (isNote(current.file, "skill-dunharlng") && line && !line.startsWith("#"))
                for (const form of line.split(",")) forms.add(form.trim());
        }
        const sayings = /## Sample Phrases\n([\s\S]*?)## (?:Lexicon|Related Languages)/u.exec(
            body,
        )?.[1];
        assert(sayings !== undefined, "the original phrase API probes remain present");
        for (const line of sayings.split("\n"))
            if (line && !line.startsWith(":"))
                for (const form of line.split(" ")) forms.add(form.trim());
    }
    if (isNote(current.file, "skill-varokhlng"))
        for (const match of body.matchAll(/`(-[\p{L}]+-?|-?[\p{L}]+-)`/gu)) forms.add(match[1]);
    const variants = (form) => {
        const bare = form.replace(/^-+|-+$/gu, "");
        if (isNote(current.file, "skill-atarzadilng", "skill-varokhlng")) return [form, bare];
        const values = [form, form.toLowerCase(), bare, bare.toLowerCase()];
        if (isNote(current.file, "skill-nyalbnlng"))
            values.push(
                form
                    .normalize("NFD")
                    .replace(/\p{M}/gu, "")
                    .replace(/^-+|-+$/gu, "")
                    .toLowerCase(),
            );
        return values;
    };
    // A form a ruled rename introduced has no baseline meaning to preserve.
    const introduced = new Set(
        (wordRenames.get(current.file) ?? []).flatMap(({ to }) => [to.form, ...(to.built ?? [])]),
    );
    const ruled = ruledPieceGlosses.get(current.file);
    if (isNote(current.file, "skill-varokhlng")) {
        assert.equal(currentMeaning("-a"), null, "-a: closing ending has no authored gloss");
        assert.equal(currentMeaning("-a-"), ruled.get("-a-"), "-a-: linking piece meaning");
    }
    for (const form of [...forms].flatMap(variants)) {
        if (introduced.has(form) && oldMeaning(form) === null) continue;
        const ruledGloss = ruled?.get(form);
        if (ruledGloss !== undefined && oldMeaning(form) === null) {
            assert.equal(currentMeaning(form), ruledGloss, `${form}: the ruled piece meaning`);
            continue;
        }
        if (isNote(current.file, "skill-nyalbnlng") && form === "zherami le zhone") {
            assert.equal(oldMeaning(form), null);
            assert(
                body.includes(
                    'Zherami le zhone\n: _Blessing invocation; "Spirits good abide" (formulaic expression of peaceful greeting)_',
                ),
            );
            assert.equal(
                currentMeaning(form),
                current.fm.data.words.find((word) => word.form === form).gloss,
            );
        } else
            assert.equal(
                currentMeaning(respell(form, current.file)),
                isNote(current.file, "skill-khelathlng") && oldMeaning(form) === null ?
                    completeMeaning(form)
                :   oldMeaning(form),
                `${form}: preserved public piece meaning`,
            );
    }
    const record = (note, data) => ({
        ...note.fm,
        data,
        file: note.file,
        package: "thalorna",
        system: "note",
    });
    const originalRows = dictionaryAndTermRows([record(before, priorData)]).dictionary;
    const currentRows = dictionaryAndTermRows([record(current, current.fm.data)]).dictionary;
    for (const original of originalRows) {
        const row = {
            ...original,
            name: respell(original.name, current.file),
            name_sort: respell(original.name_sort, current.file),
        };
        assert.deepEqual(
            currentRows.find(
                (candidate) =>
                    candidate.language === row.language &&
                    candidate.name === row.name &&
                    candidate.class === row.class,
            ),
            row,
            `${row.name}: preserved public dictionary projection`,
        );
    }
    if (isNote(current.file, "skill-atarzadilng"))
        assert.equal(
            dictionaryAndTermRows([record(before, projectionData(before, 40, false))]).dictionary
                .length,
            0,
            "the original first forty name/stem citations do not become dictionary entries",
        );
}
