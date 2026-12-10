/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Retired names stay retired.
 *
 * A name that gives way to its culture's own has its retired forms written out
 * here and swept from prose.
 *
 * A row's `scope` is `corpus` for a name no other tongue writes by accident (a
 * theonym, a place), and a list of note addresses for a personal name another
 * bearer keeps: there the retired form is swept only from the notes that speak
 * of the renamed person.
 *
 * An Adventurer's Guide is a note of type `doc` and subType `settingguide`. It is
 * swept for the forms its culture's language lists in `data.retired`, found
 * through the culture's `lang` key and the build configuration's language table.
 * A row is vocabulary when its `instead` is a form or variant of the language's
 * `data.words`, and a name otherwise. A guide is written in English, where
 * retired vocabulary such as the pronoun `I` is an ordinary English word: a
 * name is swept from all of the guide's prose, capitalized forms only, and
 * vocabulary only from its passages in the language, the spans, divs and verse
 * whose `lang` is the language's key or tag.
 *
 * Read past, because they are not prose: a `shortcode:` line, a
 * `# terran_analog:` comment, a language note's `data.retired` row, a
 * wikilink's target, a markdown link's target, an address and inline code.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import YAML from "yaml";
import { scanBlocks } from "@heroiclands/package-build/engine/content-blocks";
import { scanSpans } from "@heroiclands/package-build/engine/content-spans";
import { scanVerse } from "@heroiclands/package-build/engine/content-verse";
import { frontmatterOf, noteFilesWhere, noteIndex, notePath } from "./note-index.mjs";

const CONTENT_DIR = "assets/content";

/** @type {{retired: string[], replacement: string, scope: "corpus" | string[]}[]} */
export const RETIRED = [
    {
        retired: ["Jánus", "Janus", "Jánusian", "Janusian"],
        replacement: "Árdavon",
        scope: "corpus",
    },
    { retired: ["Thánatos", "Thanatos"], replacement: "Sélmoros", scope: "corpus" },
    {
        retired: ["Vúlcan", "Vulcan", "Vúlcani", "Vulcani", "Vúlcanian", "Vulcanian"],
        replacement: "Ústaron",
        scope: "corpus",
    },
    {
        retired: ["Vénusia", "Venusia", "Vénusian", "Vénustria", "Vénustrian"],
        replacement: "Ólvenía",
        scope: "corpus",
    },
    { retired: ["Aethería", "Aetheria"], replacement: "Zûnêlâs", scope: "corpus" },
    { retired: ["Múrkír", "Murkir", "Múrkían"], replacement: "Pôzêrâs", scope: "corpus" },
    { retired: ["Jánite", "Jánites"], replacement: "Árdavan", scope: "corpus" },
    { retired: ["Samantas"], replacement: "Samontas", scope: "corpus" },
    {
        retired: ["Mercantyler", "Mercantylers", "mercantyler", "mercantylers"],
        replacement: "merchant",
        scope: "corpus",
    },
    { retired: ["Grukarhölm"], replacement: "Grukarholm", scope: "corpus" },
    { retired: ["Saelvri"], replacement: "Seilvri", scope: "corpus" },
    { retired: ["Provènzia"], replacement: "Provénzia", scope: "corpus" },
    { retired: ["Aurèldía"], replacement: "Aureldia", scope: "corpus" },
    {
        retired: ["Thánatic", "Thanatine", "Thanatines", "Thánatan"],
        replacement: "Sélmoran",
        scope: "corpus",
    },
    { retired: ["Tz'umaq'ob"], replacement: "Ts'umaq'ob", scope: "corpus" },
    { retired: ["Tz'ab"], replacement: "Ts'ab", scope: "corpus" },
    { retired: ["Shofar", "Shofár"], replacement: "Burqal", scope: "corpus" },
    { retired: ["Beit-Shofár", "Beit Shofar"], replacement: "Toqelez", scope: "corpus" },
    { retired: ["Kael"], replacement: "the host culture's given names", scope: "corpus" },
    {
        retired: ["Theron"],
        replacement: "the host culture's given names",
        scope: [
            "being-smrnorenkt",
            "being-zenskpkt",
            "being-krnzmrksns",
            "being-angldsthymkt",
            "being-drshkrplytms",
            "being-helnmystks",
            "being-gvrlsnktrts",
            "being-dmrthsvshrds",
            "being-myrnklypss",
            "being-arevynlydr",
            "being-kayvondzrd",
            "being-vshvkhlrtndds",
            "being-aldthchltn",
            "being-audryhrdng",
        ],
    },
    {
        retired: [
            "Malachar Venn",
            "Dustrunner",
            "Casix",
            "Colonel Estáril Dómivar",
            "Colonel Dómivar",
        ],
        replacement: "names and offices of the bearer's culture",
        scope: ["being-afzndhprnzr", "being-kayvondzrd", "being-zltthlvrs"],
    },
    {
        retired: ["Társila", "Tarsila", "Lizéth", "Lizeth"],
        replacement: "the host culture's given names",
        scope: "corpus",
    },
    {
        retired: ["Aldric"],
        replacement: "the host culture's given names",
        scope: [
            "being-gnldrthnslvrgr",
            "being-kelnstylgn",
            "being-vrldmylhrfnsvld",
            "being-dvrnvrshpr",
        ],
    },
    {
        retired: ["Amrita"],
        replacement: "Shrimeti",
        scope: ["being-prtrkpdmdksh"],
    },
    {
        retired: ["Vasilis"],
        replacement: "the host culture's given names",
        scope: ["being-nmshrprklvs", "being-smrnorenkt", "being-vshvkhlrtndds"],
    },
    {
        retired: ["Devani"],
        replacement: "the host culture's given names",
        scope: ["being-vshvkhlrtndds"],
    },
    {
        retired: ["Aldwin"],
        replacement: "the host culture's given names",
        scope: ["being-hrndrndrknt", "being-svlthyrslvrgr", "being-eldiragarrun"],
    },
    {
        retired: ["Keira"],
        replacement: "the host culture's given names",
        scope: ["being-hrndrndrknt", "being-rlthyrdrknt"],
    },
    {
        retired: ["Aldwyn"],
        replacement: "the host culture's given names",
        scope: ["being-idriskrsvr", "being-thrldvrisldr"],
    },
    {
        retired: ["Meredith"],
        replacement: "the host culture's given names",
        scope: ["being-vishvrmhpr", "being-lothnhrlns"],
    },
    {
        retired: ["Kesh"],
        replacement: "the host culture's given names",
        scope: ["being-vishvrmhpr"],
    },
    {
        retired: ["Elara"],
        replacement: "the host culture's given names",
        scope: ["being-thlmthnslvrgr"],
    },
    {
        retired: ["Kyros"],
        replacement: "the host culture's given names",
        scope: ["being-grgrsfthympls", "being-thmdspfnts"],
    },
    {
        retired: ["Korvin"],
        replacement: "the host culture's given names",
        scope: ["being-arkhekrkss", "being-rnthrprdln"],
    },
    {
        retired: ["Mera"],
        replacement: "the host culture's given names",
        scope: ["being-kjrvngjrln"],
    },
    {
        retired: ["Ivar"],
        replacement: "the host culture's given names",
        scope: ["being-thrskrvjrnskl"],
    },
    {
        retired: ["Kalindi"],
        replacement: "the host culture's given names",
        scope: ["being-nrvtjnnd"],
    },
    {
        retired: ["Eirik"],
        replacement: "the host culture's given names",
        scope: ["being-dvlgyndshdwwlkr", "being-hvlgthyrknlthnsdtr"],
    },
    {
        retired: ["Qelti"],
        replacement: "the host culture's given names",
        scope: [
            "being-qelti",
            "being-raiaquuznera",
            "being-rznshmrvrn",
            "being-thiryegezaqe",
            "being-thotkarletgr",
            "being-ziprahuigmth",
        ],
    },
    {
        retired: ["Gezehutyu"],
        replacement: "the host culture's given names",
        scope: ["being-gezehutyu2", "being-thotkarletgr"],
    },
    {
        retired: ["Zezabu"],
        replacement: "the host culture's given names",
        scope: ["being-zezabu2", "being-raiaquuznera", "being-zekhmtglzkhn"],
    },
    {
        retired: ["Uzner"],
        replacement: "the host culture's given names",
        scope: ["being-uzner"],
    },
    {
        retired: ["Southwestern Oasis-Belt", "southwestern oasis-belt"],
        replacement: "Tellumel",
        scope: "corpus",
    },
    { retired: ["Mōbadān-Shōfár"], replacement: "Tōqēl", scope: "corpus" },
    { retired: ["Ashalan"], replacement: "Ashaian", scope: "corpus" },
    {
        retired: ["Báhramis", "Bahramis", "Bahramish", "Bazhrámiš"],
        replacement: "Bazhrámish",
        scope: "corpus",
    },
    { retired: ["Shōfet", "Dūkhen"], replacement: "Zhūdek", scope: "corpus" },
    { retired: ["Gurdi"], replacement: "Vurdil", scope: "corpus" },
    { retired: ["garen"], replacement: "relvan", scope: "corpus" },
    { retired: ["nasi"], replacement: "Rēzhul", scope: "corpus" },
    { retired: ["Chinvat"], replacement: "Mozhelurbek", scope: "corpus" },
    { retired: ["Asha"], replacement: "Ozhmar", scope: "corpus" },
    { retired: ["Druj"], replacement: "Ghuzdak", scope: "corpus" },
    {
        retired: ["Khazryn Confederation", "Khazryn confederation"],
        replacement: "Tellumi Confederation",
        scope: "corpus",
    },
    {
        retired: ["Khazryn Calendar", "Khazryn calendar"],
        replacement: "Tellumi Calendar",
        scope: "corpus",
    },
    { retired: ["Khazri"], replacement: "Tellumi", scope: "corpus" },
    {
        retired: [
            "Augustars",
            "augustars",
            "Augustari",
            "augustari",
            "Augustar",
            "augustar",
            "Augusta",
            "augusta",
        ],
        replacement: "Orzas or Orzoi",
        scope: "corpus",
    },
    { retired: ["Teqemod", "teqemod"], replacement: "Ozhmarod", scope: "corpus" },
    {
        retired: [
            "Morá-Shirván",
            "Mora-Shirvan",
            "Samim",
            "Yazdín",
            "Yazdin",
            "Parván",
            "Parvan",
            "Vahram",
        ],
        replacement: "the Tellumi names of the princely heads",
        scope: "corpus",
    },
    {
        retired: ["Khavar"],
        replacement: "Shavend",
        scope: ["skill-dunharlng"],
    },
    {
        retired: ["Khavar"],
        replacement: "Gureshay",
        scope: [
            "doc-tellumiadvguide",
            "scenario-trenchprinces",
            "affiliation-cnclprinces",
            "place-henhulpedin",
            "affiliation-khzrncnfdrtn",
            "affiliation-hsezargandur",
            "place-relvanvesul",
            "place-zargandur",
        ],
    },
    {
        retired: ["khanates", "khanate", "Khans", "Khan", "khan"],
        replacement: "orqwen (a khanate is an orqwenoq)",
        scope: [
            "affiliation-strmcltsbzhrms",
            "affiliation-wrrscrcldnhrtrbs",
            "affiliation-tghsvrnksrr",
            "lore-hndrdbnnrs",
            "place-eastrnmrch",
            "place-northrnmrch",
            "place-khzryndsrtrgn",
            "lore-hardgenrtn",
            "lore-marupalfl",
            "place-lantustal",
            "place-ludrapur",
            "place-velanthrgn",
        ],
    },
    {
        retired: [
            "Úkua-Arálwen",
            "Arálwen",
            "arálwen",
            "Aralwen",
            "aralwen",
            "Aralwain",
            "aralwain",
        ],
        replacement: "Araelwen (Úkua-Araelwen)",
        scope: "corpus",
    },
    {
        retired: ["Eilwith", "Eilwithi", "Eilwithan", "Eilwithans"],
        replacement: "Eilwìth, Eilwìthi, Eilwìthan, Eilwìthans",
        scope: "corpus",
    },
    {
        retired: ["Sinale", "Sinalean", "Sinalo"],
        replacement: "Senali, Senalian, Senalo",
        scope: "corpus",
    },
    { retired: ["Via Aquaria"], replacement: "Ulmerkazthos", scope: "corpus" },
    { retired: ["naumachiae", "naumachia"], replacement: "mock sea-battles", scope: "corpus" },
    {
        retired: ["Iulia Verronius"],
        replacement: "Ankela Nebralandis",
        scope: ["affiliation-imprlscrblgld", "affiliation-tevran"],
    },
    {
        retired: ["Torvelis Velerianus"],
        replacement: "Solkimar Talothates",
        scope: ["affiliation-tevran", "affiliation-imprlscrblgld"],
    },
    { retired: ["Chandramukha"], replacement: "Chendramukhva", scope: "corpus" },
    {
        retired: ["Karanat", "Dubzar", "Zamir-Kar"],
        replacement: "Sowides well names",
        scope: "corpus",
    },
    {
        retired: [
            "Bahrazad",
            "Darush",
            "Shabar",
            "Bazudar",
            "Sahravan",
            "Timan",
            "Shahrun",
            "Nari",
            "Goravan",
        ],
        replacement: "Sowides names",
        scope: [
            "doc-companies",
            "affiliation-tghsvrnksrr",
            "being-bulaqsovidyo",
            "being-bazdrshhrn",
            "being-lmbhrpdhnn",
            "being-narisahrvn",
            "folder-ankariskhazryndesert",
            "affiliation-ksrrtrb",
            "affiliation-qbdrtrb",
        ],
    },
    {
        retired: ["Lordeme"],
        replacement: "Dolvere",
        scope: ["being-lordhemekoris", "being-arnelkrsvr", "affiliation-hsekorisvar"],
    },
];

const LETTER = "\\p{L}\\p{M}";
const NOT_PROSE =
    /\[\[[^\]|]*(?=[|\]])|\]\([^)]*\)|`[^`]*`|(?<![\w-])(?:affiliation|place|lore|being|skill|icon|image)-[a-z0-9]+/gu;

/**
 * The prose of a note: every line but a shortcode line, a terran_analog line
 * or a line inside the frontmatter's `data.retired` list (the `  retired:` key
 * and its rows, one-line or block), with link targets, addresses and code
 * spans blanked.
 * @param {string} text
 * @returns {string[]}
 */
export function proseLines(text) {
    let fence = 0;
    let top = "";
    let inRetired = false;
    return text.split("\n").map((line) => {
        const bare = line.trimStart();
        if (line === "---" && fence < 2) {
            fence += 1;
            return line;
        }
        if (fence === 1 && bare !== "") {
            const indent = line.length - bare.length;
            if (inRetired && (indent > 2 || (indent === 2 && bare.startsWith("- ")))) return "";
            inRetired = false;
            if (indent === 0 && !bare.startsWith("#")) top = bare.split(":")[0];
            else if (top === "data" && indent === 2 && bare.startsWith("retired:")) {
                inRetired = true;
                return "";
            }
        }
        if (bare.startsWith("shortcode:") || bare.startsWith("# terran_analog")) return "";
        return line.replace(NOT_PROSE, (m) => " ".repeat(m.length));
    });
}

/**
 * Every place a retired form stands in prose, as `file:line:column`.
 * @param {string} file
 * @param {string} text
 * @param {string[]} forms
 * @returns {string[]}
 */
export function sightings(file, text, forms) {
    const alternation = [...forms]
        .sort((a, b) => b.length - a.length)
        .map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|");
    const rx = new RegExp(`(?<![${LETTER}])(?:${alternation})(?![${LETTER}])`, "gu");
    const found = [];
    proseLines(text).forEach((line, i) => {
        for (const m of line.matchAll(rx)) found.push(`${file}:${i + 1}:${m.index + 1}: ${m[0]}`);
    });
    return found;
}

function notes(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...notes(p));
        else if (entry.name.endsWith(".md")) out.push(p);
    }
    return out;
}

/**
 * Every place a retired form stands in prose inside one of `ranges`, as
 * `file:line:column`.
 * @param {string} file
 * @param {string} text
 * @param {string[]} forms
 * @param {{start: number, end: number}[]} ranges Offsets into `text`.
 * @returns {string[]}
 */
export function sightingsWithin(file, text, forms, ranges) {
    const starts = [0];
    for (const m of text.matchAll(/\n/g)) starts.push(m.index + 1);
    return sightings(file, text, forms).filter((found) => {
        const [, line, column] = found.slice(file.length).split(":");
        const offset = starts[Number(line) - 1] + Number(column) - 1;
        return ranges.some((r) => r.start <= offset && offset < r.end);
    });
}

/**
 * The passages of `text` written in a language: the content of every span,
 * div and verse whose `lang` is one of `tags`.
 * @param {string} text
 * @param {string[]} tags The language's configuration key and tag.
 * @returns {{start: number, end: number}[]}
 */
export function passages(text, tags) {
    const starts = [0];
    for (const m of text.matchAll(/\n/g)) starts.push(m.index + 1);
    const lineStart = (i) => starts[Math.min(i, starts.length - 1)];
    const ours = (lang) => tags.includes(lang);
    const ranges = [];
    for (const span of scanSpans(text).spans)
        if (ours(Object.fromEntries(span.attrs).lang))
            ranges.push({ start: span.start + 1, end: span.contentEnd });
    for (const block of scanBlocks(text).blocks)
        if (ours(block.attributes.lang))
            ranges.push({ start: lineStart(block.start + 1), end: lineStart(block.end) });
    for (const verse of scanVerse(text, { checkWorks: false }).blocks)
        if (ours(verse.attributes.lang))
            ranges.push({ start: verse.bodyStart, end: verse.bodyEnd });
    return ranges;
}

/**
 * The forms a guide's culture's language retires, with the guide's file: the
 * capitalized retired names, the retired vocabulary, and the `lang` values
 * that mark a passage in the language.
 * @param {string} root The directory holding `assets/content`.
 * @returns {{file: string, names: string[], words: string[], tags: string[]}[]}
 */
export function guideForms(root = ".") {
    const languages =
        YAML.parse(fs.readFileSync(path.join(root, "package-build.config.yaml"), "utf8"))
            ?.languages ?? {};
    const { byAddress } = noteIndex(root);
    return noteFilesWhere((fm) => fm?.type === "doc" && fm.subType === "settingguide", root).map(
        (file) => {
            const culture = byAddress.get(`lore-${frontmatterOf(file, root).data?.culture}`);
            const key = culture && frontmatterOf(culture, root).data?.lang;
            const note = key && languages[key]?.note;
            const language = note && byAddress.get(note);
            const data = (language && frontmatterOf(language, root).data) || {};
            const lexicon = new Set(
                (data.words ?? []).flatMap((w) => [w.form, ...(w.variants ?? [])]),
            );
            const rows = (data.retired ?? []).filter((row) => row.form);
            const words = rows.filter((row) => lexicon.has(row.instead)).map((row) => row.form);
            const names = rows
                .filter((row) => !lexicon.has(row.instead))
                .map((row) => row.form)
                .filter((form) => /^\p{Lu}/u.test(form));
            const tags = key ? [key, languages[key]?.tag].filter(Boolean) : [];
            return { file, names, words, tags };
        },
    );
}

/**
 * Every sighting in a guide: a retired name anywhere in its prose, retired
 * vocabulary in its passages in the language.
 * @param {{file: string, names: string[], words: string[], tags: string[]}} guide
 * @param {string} text The guide's source.
 * @returns {string[]}
 */
export function guideSightings({ file, names, words, tags }, text) {
    return [
        ...(names.length ? sightings(file, text, names) : []),
        ...(words.length && tags.length ?
            sightingsWithin(file, text, words, passages(text, tags))
        :   []),
    ];
}

/** A guide whose culture's language retires a name and two words. */
const guideFixture = () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "retired-guide-"));
    const write = (name, text) => {
        const file = path.join(root, "assets/content", name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, text);
    };
    fs.writeFileSync(
        path.join(root, "package-build.config.yaml"),
        "languages:\n  zz: {note: skill-zzlng, tag: art-x-zz}\n",
    );
    write(
        "lang.md",
        [
            "---",
            "shortcode: zzlng",
            "type: skill",
            "subType: language",
            "data:",
            "  words:",
            "    - {form: Ai, class: pronoun, gloss: I}",
            "    - {form: sorve, class: verb, gloss: serve, variants: [sorv]}",
            "  retired:",
            "    - {form: Alveryn, instead: Alverin, why: x}",
            "    - {form: I, instead: Ai, why: x}",
            "    - {form: serv, instead: sorv, why: x}",
            "---",
            "",
        ].join("\n"),
    );
    write(
        "culture.md",
        "---\nshortcode: zzclt\ntype: lore\nsubType: culture\ndata: {lang: zz}\n---\n",
    );
    write(
        "guide.md",
        [
            "---",
            "shortcode: zzguide",
            "type: doc",
            "subType: settingguide",
            "data: {culture: zzclt}",
            "---",
            "House Alveryn rules. I am the reeve, and I serve the house.",
            "",
            "She answers: [I serv dhii]{lang=zz}.",
            "",
            "::: {lang=zz}",
            "I serv.",
            ":::",
            "",
            "::: {.verse lang=zz}",
            "I serv/",
            ":::",
            "",
            "[I serv]{lang=en}",
            "",
        ].join("\n"),
    );
    return { root, file: guideForms(root)[0].file };
};

test("a guide's culture's language sorts its retired forms into names and vocabulary", () => {
    const { root } = guideFixture();
    const [{ names, words, tags }] = guideForms(root);
    assert.deepEqual(names, ["Alveryn"]);
    assert.deepEqual(words, ["I", "serv"]);
    assert.deepEqual(tags, ["zz", "art-x-zz"]);
});

test("a retired name is a sighting anywhere in a guide's prose", () => {
    const { root, file } = guideFixture();
    const text = fs.readFileSync(path.join(root, file), "utf8");
    const [guide] = guideForms(root);
    assert(guideSightings(guide, text).some((s) => s.endsWith(": Alveryn")));
});

test("retired vocabulary in a guide's ordinary English is no sighting", () => {
    const { root, file } = guideFixture();
    const text = fs.readFileSync(path.join(root, file), "utf8");
    const [guide] = guideForms(root);
    const prose =
        text.split("\n").indexOf("House Alveryn rules. I am the reeve, and I serve the house.") + 1;
    assert.deepEqual(
        guideSightings(guide, text).filter((s) => s.startsWith(`${file}:${prose}:`)),
        [`${file}:${prose}:7: Alveryn`],
    );
});

test("retired vocabulary in a guide's passage in the language is a sighting", () => {
    const { root, file } = guideFixture();
    const text = fs.readFileSync(path.join(root, file), "utf8");
    const [guide] = guideForms(root);
    const found = guideSightings(guide, text).filter((s) => !s.endsWith(": Alveryn"));
    // The span, the div and the verse each hold "I" and "serv"; the English span is not a passage.
    assert.deepEqual(
        found.map((s) => s.slice(file.length + 1)),
        ["9:15: I", "9:17: serv", "12:1: I", "12:3: serv", "16:1: I", "16:3: serv"],
    );
});

test("no Adventurer's Guide uses a form its culture's language retires", () => {
    const findings = [];
    for (const guide of guideForms())
        findings.push(...guideSightings(guide, fs.readFileSync(guide.file, "utf8")));
    assert.deepEqual(findings, []);
});

test("the sweep reads prose and passes over shortcodes, link targets and analogues", () => {
    const text = [
        "shortcode: janusdty",
        "# terran_analog: Janus, the Roman god of gates",
        "See [[affiliation-janus|Faith of Árdavon]] and `Janus`.",
        "A priest of Jánus.",
    ].join("\n");
    assert.deepEqual(sightings("x.md", text, ["Jánus", "Janus"]), ["x.md:4:13: Jánus"]);
});

test("a one-line data.retired row is passed over", () => {
    const text = [
        "---",
        "data:",
        "  retired:",
        "    - {form: Janus, instead: Árdavon, why: an Earth name}",
        "  inline: x",
        "---",
    ].join("\n");
    assert.deepEqual(sightings("x.md", text, ["Janus"]), []);
});

test("a retired form inside a longer word is not a sighting", () => {
    assert.deepEqual(sightings("x.md", "Januspath and Vénusiana", ["Janus", "Vénusia"]), []);
});

test("the sovereign's retired Latin title is swept in both cases and its plurals", () => {
    const forms = RETIRED.filter((r) => r.replacement === "Orzas or Orzoi").flatMap(
        (r) => r.retired,
    );
    const text = "An augustar and the Augustars, two augustars, an Augustari, an Augusta.";
    assert.equal(sightings("x.md", text, forms).length, 5);
});

test("no retired name stands in the prose of its scope", () => {
    const all = notes(CONTENT_DIR);
    const findings = [];
    for (const row of RETIRED) {
        const files = row.scope === "corpus" ? all : row.scope.map((address) => notePath(address));
        for (const file of files) {
            assert(fs.existsSync(file), `${file}: the scope names a note that does not exist`);
            findings.push(...sightings(file, fs.readFileSync(file, "utf8"), row.retired));
        }
    }
    assert.deepEqual(findings, []);
});

test("a block-form data.retired row names its retired form without being a sighting", () => {
    const text = [
        "---",
        "data:",
        "  retired:",
        "    - form: Augustar",
        "      instead: Orzas",
        "      why: a Latin title",
        "  words:",
        "    - form: Orzas",
        "---",
        "Prose.",
    ].join("\n");
    assert.deepEqual(sightings("x.md", text, ["Augustar"]), []);
});

test("an active block lexicon row naming a retired form is a sighting", () => {
    const text = [
        "---",
        "data:",
        "  retired:",
        "    - form: Orzas",
        "  words:",
        "    - form: Augustar",
        "      gloss: a ruler",
        "---",
    ].join("\n");
    assert.deepEqual(sightings("x.md", text, ["Augustar"]), ["x.md:6:13: Augustar"]);
});

test("a prose line beginning form: is a sighting", () => {
    const text = ["---", "data: {}", "---", "form: Augustar"].join("\n");
    assert.deepEqual(sightings("x.md", text, ["Augustar"]), ["x.md:4:7: Augustar"]);
});
