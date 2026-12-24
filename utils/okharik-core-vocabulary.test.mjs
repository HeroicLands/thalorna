/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { WORD_CLASS_BASES, parseWordClass } from "@heroiclands/package-build/engine/word-classes";
import { REGISTER_KINDS } from "@heroiclands/package-build/engine/language-terms";
const read = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
};
const note = read(notePath("skill-okharclng")),
    inventory = read(notePath("doc-coreconcepts"));
const ordinary = new Set(WORD_CLASS_BASES.filter((c) => c.glossary).map((c) => c.token));
const expected = new Set(inventory.fm.data.concepts.map((c) => c.id));
test("Okharik supplies actual ordinary expressions for the complete inventory", () => {
    const actual = new Set(
        note.fm.data.words
            .filter((w) => ordinary.has(parseWordClass(w.class).base))
            .flatMap((w) => [w.concept ?? []].flat()),
    );
    assert.equal(expected.size, 921);
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing ordinary expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown IDs",
    );
});

import { createHash } from "node:crypto";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import { pieceGlosses } from "@heroiclands/package-build/engine/word-rows";
import { coreReport } from "@heroiclands/package-build/engine/core-report";
import { lintNote } from "@heroiclands/package-build/engine/frontmatter-lint";
import { checkLanguageWords } from "@heroiclands/package-build/engine/language-words";
import { namesFindings } from "@heroiclands/package-build/engine/language-names";
import { ENGINE_NOTE_SCHEMAS } from "@heroiclands/package-build/engine/note-schemas";
import { NOTE_SCHEMAS } from "@heroiclands/package-build/sohl/note-schemas";
import {
    NOTE_VOCABULARY,
    BEING_LOOK_VOCABULARY,
} from "@heroiclands/package-build/engine/note-vocabulary";
import { SOURCES } from "./earth-words.mjs";
import { notePath } from "./note-index.mjs";
import { withNoteLinkedNameTables } from "./name-table-query.mjs";
import { withPinnedFonts } from "./font-pin.mjs";
/** Women's names respelled away from Earth words, each current spelling and the one it replaced. */
const respelled = [
    ["Sashira", "Sashi"],
    ["Sunari", "Suna"],
    ["Tálumeng", "Táluméng"],
];
const beforeRespelling = (text, pairs = respelled) =>
    pairs.reduce(
        (out, [now, was]) => out.replace(new RegExp(`(?<!\\p{L})${now}(?!\\p{L})`, "gu"), was),
        text,
    );
/** The respelled names as the name lists and the register write them, in lowercase. */
const respelledLowercase = respelled.map((pair) => pair.map((name) => name.toLowerCase()));
/**
 * A register row as the comparison reads it. The one-case Okhatha-zethu
 * encoding writes Okharik's Roman spelling in lowercase, so every register name
 * but a translation compares in lowercase.
 */
const romanCase = (row) =>
    row?.tongue === "translation" || typeof row?.name !== "string" ?
        row
    :   { ...row, name: row.name.toLowerCase() };
/** The name lists in lowercase, their patterns and metadata as written. */
const lowerNames = (value) =>
    typeof value === "string" ? value.toLowerCase()
    : Array.isArray(value) ? value.map(lowerNames)
    : value && typeof value === "object" ?
        Object.fromEntries(
            Object.entries(value).map(([key, item]) => [
                key,
                key === "pattern" || key === "metadata" ? item : lowerNames(item),
            ]),
        )
    :   value;
/** Maps one exact English form to the preservation baseline and requires exactly one occurrence. */
const swapOnce = (text, current, original) => {
    assert.equal(text.split(current).length, 2, current);
    return text.replace(current, () => original);
};
/** Maps the three approved English forms to the preservation baseline in their exact contexts. */
const approvedEnglishForms = (body) => {
    let out = swapOnce(body, "\n### Proto-Okharik\n", "\n### Proto-Okhárik\n");
    out = swapOnce(
        out,
        "The two halves of [[lore-okharinclt|Okharik]] religious life, the [[lore-zohira|zohira]]",
        "The two halves of [[lore-okharinclt|Okharin]] religious life, the [[lore-zohira|zohira]]",
    );
    return swapOnce(
        out,
        "\n**An Okharik person** is named by a given name and described as of a tribe:",
        "\n**An Okharin person** carries a given name and a tribe:",
    );
};
const hash = (o) =>
    createHash("sha256")
        .update(typeof o === "string" ? o : JSON.stringify(o))
        .digest("hex");
const record = ({ fm, file }) => ({ ...fm, file, package: "thalorna", system: "note" }),
    records = [note, inventory].map(record),
    words = note.fm.data.words;
const citations = words.filter((w) => ordinary.has(parseWordClass(w.class).base));

const restoreApproved = (text, changes) =>
    changes.reduce((value, [current, original]) => {
        assert.equal(value.split(current).length, 2);
        return value.replace(current, original);
    }, text);

test("Okharik preserves original words, meanings, names, metadata and prose", () => {
    const people = words.filter((w) => w.form === "okharé");
    assert.equal(people.length, 1);
    assert.equal(people[0].gloss, "one of the people, an Okharik");
    assert.equal(
        hash(
            words
                .slice(0, 85)
                .map(({ concept, ...w }) =>
                    w.form === "okharé" && w.gloss === "one of the people, an Okharik" ?
                        { ...w, gloss: "one of the people, an Okharin" }
                    :   w,
                ),
        ),
        "3a4d5e1c01e338d080331db94451d0aeb78897c61abd5f39368177cc27b98bdc",
    );
    const originalIds = [
        [],
        ["fire"],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["mother"],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        ["envy"],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
        [],
    ];
    for (let i = 0; i < 85; i++)
        for (const id of originalIds[i])
            assert([words[i].concept ?? []].flat().includes(id), words[i].form);
    const { fields } = note.fm.data;
    assert.equal(
        note.fm.description,
        "The tongue of the three Okharik city-states, with an archaic sacred register reserved for scripture and temple rites.",
    );
    assert.equal(originalDigest(note.fm), ORIGINAL_DIGEST);
    assert.equal(
        hash(fields.slice(0, -1)),
        "e02e276458fc4d83fb0999ed9d429a2ec587cdd098694f21ef3ee1f4edd408a5",
    );
    assert.deepEqual(fields.at(-1), {
        name: "Everyday speech",
        holds: "Ordinary words and expressions for perception, bodily life, relationships, things, actions and conversation.",
    });
    // The sentence that names the script's encoding is not part of the original note.
    const encodingSentence =
        " The [[doc-okhaokhathazethuenc|Okharik Okhatha-zethu Encoding]] writes Okharik in this consonantal form.";
    const romanNote =
        "The roman repertoire includes the established name spelling `j` (Jákora, Nánjeri) and the straight catch apostrophe (Nkaru'thar, N'aleya).";
    assert.equal(splitFrontmatter(note.raw).body.split(romanNote).length, 2);
    assert.equal(
        hash(
            beforeRespelling(
                approvedEnglishForms(
                    swapOnce(
                        restoreApproved(withNoteLinkedNameTables(splitFrontmatter(note.raw).body), [
                            [
                                "**Literacy:** True literacy is confined to the priesthood, professional scribes, and perhaps a quarter of the nobility. Guildsmen in major urban centers may possess functional literacy (recognizing trade marks, numerals, and common abbreviations) but rely on scribes for contracts and record-keeping. Rural populations are almost entirely non-literate. The priesthood maintains exclusive knowledge of the oldest liturgical forms, which are recited rather than read, reducing the practical necessity for mass literacy of the sacred texts.",
                                "**Literacy:** True literacy is confined to the priesthood, professional scribes, and perhaps a quarter of the nobility. Guildsmen in major urban centers may possess functional literacy—recognizing trade marks, numerals, and common abbreviations—but rely on scribes for contracts and record-keeping. Rural populations are almost entirely non-literate. The priesthood maintains exclusive knowledge of the oldest liturgical forms, which are recited rather than read, reducing the practical necessity for mass literacy of the sacred texts.",
                            ],
                            [
                                "Okharik is an isolate language with uncertain external relationships. Okharik may have ancient connections to languages of the far south (possibly related to [[skill-nyalbnlng|Nyáluban]] or other Central Zerathian languages), but evidence is sparse and speculative. As an isolate, it may preserve the speech of a refuge population.",
                                "Okharik is an isolate language with uncertain external relationships. Some scholars propose ancient connections to languages of the far south (possibly related to [[skill-nyalbnlng|Nyáluban]] or other Central Zerathian languages), but evidence is sparse and speculative. Its isolate status has made it a focus of intense linguistic study, as it may represent a linguistic refuge population.",
                            ],
                            [
                                "**The vowels.** _a_, _o_, _e_, _i_ and _u_, open and even.",
                                "**The vowels.** _a_, _o_, _e_ and _i_, open and even.",
                            ],
                            [
                                "**Endings.** Common endings include _-ing_, _-ari_, _-oro_, _-el_ and _-u_.",
                                "**Endings.** Okharik words end in _-ing_, _-ari_, _-oro_, _-el_ or _-u_.",
                            ],
                        ]),
                        encodingSentence,
                        "",
                    )
                        .replace(
                            "Sacred liturgical texts were fixed at this time, and oral tradition and written inscription have kept them with little change.",
                            "Sacred liturgical texts were fixed at this time and have been preserved with remarkable fidelity through oral tradition and written inscription.",
                        )
                        // The plain Fluency sentence stands where the original one did.
                        .replace(
                            "Fluency measures how much of Okharik a speaker commands, from a traveler's few words to the full speech of a native speaker.",
                            "Fluency measures the sophistication of expression in Okharik, from the halting phrases of a traveler to the nuanced and learned discourse of a native speaker.",
                        ),
                ),
            )
                .replace(romanNote + "\n\n", "")
                .replace(/\*\*Coining\.\*\*[^\n]*\n\n/u, "")
                .replace(/\n## Everyday speech\n[\s\S]*$/u, ""),
        ),
        "0e5519f5591f21f6f82d34e6a3ed95541a68ae0ed46b3cdf420044fe74690615",
    );
    // The original note: its first words and fields, and the register before the settlement rows.
    const beforeData = {
            ...note.fm.data,
            words: words.slice(0, 85),
            fields: fields.slice(0, -1),
            register: historicalRegister(note.fm.data.register, settlementRegisterRows()),
        },
        before = pieceGlosses(beforeData),
        after = pieceGlosses(note.fm.data),
        forms = new Set();
    function collect(v) {
        if (typeof v === "string") {
            forms.add(v);
            return;
        }
        if (Array.isArray(v)) v.forEach(collect);
        else if (v && typeof v === "object")
            for (let [k, x] of Object.entries(v)) {
                if (["names", "register", "retired"].includes(k)) collect(x);
                else if (
                    [
                        "form",
                        "front",
                        "joining",
                        "built",
                        "variants",
                        "elements",
                        "instead",
                        "name",
                    ].includes(k)
                )
                    collect(x);
                else if (typeof x === "object") collect(x);
            }
    }
    collect(beforeData);
    for (let f of [...forms].flatMap((f) => [f, f.replace(/^-+|-+$/gu, ""), f.toLowerCase()]))
        assert.equal(after(f), before(f), f);
    const prior = dictionaryAndTermRows([{ ...record(note), data: beforeData }]).dictionary,
        current = dictionaryAndTermRows(records).dictionary;
    assert.equal(prior.length, 61);
    for (let r of prior)
        assert.deepEqual(
            current.find((x) => x.name === r.name && x.language === r.language),
            r,
            r.name,
        );
});
test("Okharik projects actual classes and meanings through the published dictionary", () => {
    assert.equal(note.fm.data.family, undefined);
    assert.deepEqual(
        lintNote(note, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(note, { index: { notes: [note, inventory] } }), []);
    assert.deepEqual(namesFindings(note, BEING_LOOK_VOCABULARY), []);
    const dict = dictionaryAndTermRows(records).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-okharclng",
    );
    assert.equal(dict.length, citations.length);
    for (let w of citations) {
        let r = dict.find((r) => r.name.normalize("NFC") === w.form.normalize("NFC"));
        assert(r, w.form);
        assert.equal(r.class, w.class, w.form);
        assert.equal(r.depth, 0, w.form);
        assert.deepEqual(
            r.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
    }
    const report = coreReport(records, { language: note.fm.shortcode }).languages[0];
    assert.equal(report.total, 921);
    assert.equal(report.covered, 921);
});
test("new Okharik citations keep actual vowel, nasal, ending and qualifier contracts", () => {
    const defined = new Map(words.map((w) => [w.form, w]));
    for (const w of words.slice(85)) {
        assert.equal(w.form, w.form.trim(), w.form);
        for (const token of w.form.split(" ")) {
            assert(defined.has(token), w.form + ": " + token);
            if (words.slice(0, 85).some((old) => old.form === token)) continue;
            assert(/^[a-z]+$/u.test(token), token);
            assert(/[aeiou]/u.test(token), token);
            assert(!/dh|gh|[qx]|c(?!h)/u.test(token), token);
            assert(/(?:[aeiounmlrts]|ng)$/u.test(token), token);
            const vowelPairs = note.fm.data.sounds.edges.find(
                (edge) => edge.edge === "vowelPair",
            ).sounds;
            for (const pair of token.match(/[aeiou]{2,}/gu) ?? [])
                assert(vowelPairs.includes(pair), `${token}: unlisted adjacent vowels ${pair}`);
            const phonemes = token.replace(/kh|sh|zh|th|ng|ch/gu, "K");
            const onset = phonemes.match(/^[^aeiou]+/u)?.[0] ?? "";
            assert(
                onset.length <= 1 || ["mb", "nd", "nj", "nk", "nt", "kw", "Kw"].includes(onset),
                token,
            );
            assert(
                (phonemes.match(/[^aeiou]+/gu) ?? []).every((s) => s.length <= 2),
                token,
            );
        }
    }
    assert.deepEqual(SOURCES["skill-okharclng"], ["tamazight", "hausa"]);
});
test("Okharik publishes each ordinary citation and its essential meaning", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const printed = insertLexicalSections(
        splitFrontmatter(note.raw).body,
        lexicalSectionsFor(records).get("thalorna-note-skill-okharclng"),
    ).markdown;
    for (let w of citations) {
        assert(printed.includes("**" + w.form + "**"), w.form);
        for (let sense of [w.gloss].flat())
            assert(printed.toLowerCase().includes(sense.toLowerCase()), w.form);
    }
});
test("configured Okharik stays Roman and enforces its real wordbook and language tag", async () => {
    const { runContext, renderRuns } =
        await import("@heroiclands/package-build/engine/content-scripts");
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8")),
        [key, setting] = Object.entries(config.languages).find(
            ([, v]) => v.note === "skill-" + note.fm.shortcode,
        );
    assert.equal(key, "okha");
    assert.equal(setting.tag, "art-x-okha");
    assert.equal(note.fm.data.writtenIn, undefined);
    const ctx = runContext(withPinnedFonts(config), records);
    assert(ctx.wordBooks.has(key));
    for (let w of citations) {
        const result = renderRuns("[" + w.form + "]{lang=" + key + "}", ctx);
        assert.deepEqual(result.errors, [], w.form);
        assert(result.markdown.includes(w.form), w.form);
        assert(result.markdown.includes("lang=" + setting.tag), w.form);
    }
    const { unknownWords, unknownWordMessage } =
        await import("@heroiclands/package-build/engine/run-words");
    const book = ctx.wordBooks.get(key);
    for (const w of citations) assert.deepEqual(unknownWords(w.form, book), [], w.form);
    const unknown = unknownWords("mbokhazu", book);
    assert.equal(unknown.length, 1);
    assert.equal(unknown[0].word, "mbokhazu");
    assert.match(unknownWordMessage(unknown[0].word, key), /not a word of the .okha. lexicon/u);
    // Roman presentation preserves spelling and enforces the same wordbook.
    const roman = renderRuns("[mbokhazu]{lang=" + key + "}", ctx);
    assert.deepEqual(roman.errors, [
        {
            line: 1,
            column: 2,
            message: unknownWordMessage("mbokhazu", key),
            rule: "content.run-word-unknown",
        },
    ]);
    assert(roman.markdown.includes("mbokhazu"));
});

const ORIGINAL_DIGEST = "05a5af8048cbaa80a64d2484014abce77c5cdc52152d3c7461806fca7e8550fc";
/** Register rows the language note accepts beyond its original register, each exactly once. */
const approvedRegisterRows = () => [
    { name: "Dorumbe", tongue: "okharik", kind: "body" },
    { name: "Hasembe", tongue: "okharik", kind: "body" },
    { name: "Khandoru", tongue: "okharik", kind: "given" },
    { name: "Kwendo", tongue: "okharik", kind: "place" },
    { name: "Mbarelo", tongue: "okharik", kind: "given" },
    { name: "Ngarali", tongue: "okharik", kind: "place" },
    { name: "Njeko", tongue: "okharik", kind: "place" },
    { name: "Okhelo", tongue: "okharik", kind: "place" },
    { name: "South Marches Adventurer's Guide", tongue: "translation" },
    { name: "Tarembe", tongue: "okharik", kind: "place" },
    { name: "Thumbel", tongue: "okharik", kind: "place" },
    { name: "Ukhedo", tongue: "okharik", kind: "given" },
    { name: "Kithma Rembi", tongue: "okharik", kind: "given" },
    { name: "Mbika Pánawe", tongue: "okharik", kind: "given" },
    { name: "Bérathi Kárambi", tongue: "okharik", kind: "given" },
    { name: "Ezoro Jándaka", tongue: "okharik", kind: "given" },
    { name: "Kwathor Mbasu", tongue: "okharik", kind: "given" },
    { name: "Mbeleth Órungi", tongue: "okharik", kind: "given" },
    { name: "Ngoro Mbúlawe", tongue: "okharik", kind: "given" },
    { name: "Nyora Lémberi", tongue: "okharik", kind: "given" },
    { name: "Omilo Tárombu", tongue: "okharik", kind: "given" },
    { name: "Éwura Tébara", tongue: "okharik", kind: "given" },
    { name: "Fúmbari Mákora", tongue: "okharik", kind: "given" },
    { name: "Omare Sónkara", tongue: "okharik", kind: "given" },
    { name: "Ngalu Rómara", tongue: "okharik", kind: "given" },
    ...settlementRegisterRows(),
];
/** Settlement names coined for the Okharis tables, each a head word and a word of belonging. */
const settlementRegisterRows = () =>
    [
        ["Thokili Zheking", ["thokili", "zheku", "-ing"]],
        ["Yenor Zhabing", ["yenor", "zhab-", "-ing"]],
        ["Ngorelku Ngweloring", ["ngorelku", "ngweloru", "-ing"]],
        ["Ombe Vuthring", ["ombe", "vuthr-", "-ing"]],
        ["Ndozhoru Nkaring", ["ndozhoru", "nkaru", "-ing"]],
        ["Ombelu Shimbing", ["ombelu", "shimb-", "-ing"]],
        ["Ombe Nkarking", ["ombe", "nkarku", "-ing"]],
        ["Ombe Thangoring", ["ombe", "thangoru", "-ing"]],
        ["Ngorelu Khubeling", ["ngorelu", "khubelu", "-ing"]],
        ["Ombelu Meboruling", ["ombelu", "meborulu", "-ing"]],
        ["Ngoru Pembomeling", ["ngoru", "pembomelu", "-ing"]],
        ["Ngoru Thangeling", ["ngoru", "thangelu", "-ing"]],
        ["Khuthin Vuthring", ["khuthin", "vuthr-", "-ing"]],
        ["Thokili Ngorening", ["thokili", "ngorenu", "-ing"]],
        ["Ngoru Ngweloring", ["ngoru", "ngweloru", "-ing"]],
        ["Thokenu Nkareming", ["thokenu", "nkaremu", "-ing"]],
        ["Thangelu Lemin", ["thangelu", "lemin"]],
        ["Ngoru Ombing", ["ngoru", "ombe", "-ing"]],
        ["Khuthin Nkombiring", ["khuthin", "nkombira", "-ing"]],
        ["Ngorelu Zhebething", ["ngorelu", "zhebethu", "-ing"]],
        ["Thokili Pembening", ["thokili", "pembenu", "-ing"]],
        ["Khuthin Pembiling", ["khuthin", "pembilu", "-ing"]],
        ["Ombelu Pembiling", ["ombelu", "pembilu", "-ing"]],
        ["Thangelu Mboloring", ["thangelu", "mboloru", "-ing"]],
        ["Ombe Mboloring", ["ombe", "mboloru", "-ing"]],
        ["Ngoru Ngemboring", ["ngoru", "ngemboru", "-ing"]],
        ["Ombelu Ngembeling", ["ombelu", "ngembelu", "-ing"]],
    ].map(([name, built]) => ({ name, tongue: "okharik", built }));
/**
 * The register without the given approved additions, by default all of them. Each approved row
 * must appear once exactly as fixed, its Roman name in lowercase; every other row stays in place
 * and in order.
 */
function historicalRegister(register, additions = approvedRegisterRows()) {
    const rows = [...register];
    for (const approved of additions) {
        const at = rows.flatMap((r, i) =>
            r?.name?.toLowerCase() === approved.name.toLowerCase() ? [i] : [],
        );
        if (at.length === 0) throw new Error(`missing approved register row ${approved.name}`);
        if (at.length > 1) throw new Error(`duplicate approved register row ${approved.name}`);
        try {
            assert.deepEqual(rows[at[0]], romanCase(approved));
        } catch {
            throw new Error(`register row ${approved.name} differs from its approved form`);
        }
        rows.splice(at[0], 1);
    }
    return rows;
}
/**
 * Digest of the language note's original metadata: respelled names and the description's English
 * name mapped back, and the approved register additions and the sound letter inventory excluded.
 * The letter inventory is the alphabet the sound-script encoding writes from. The name lists and
 * the register's Roman names enter the digest in lowercase.
 */
function originalDigest(fm) {
    const { words: _words, fields: _fields, roman: _roman, ...authored } = fm.data;
    const caseless = {
        ...authored,
        names: lowerNames(authored.names),
        register: authored.register.map(romanCase),
    };
    const data = JSON.parse(
        beforeRespelling(beforeRespelling(JSON.stringify(caseless)), respelledLowercase),
    );
    delete data.sounds.letters;
    data.retired = data.retired.filter((row) => !respelled.some(([, was]) => row.form === was));
    data.register = historicalRegister(data.register).map(({ kind, ...row }) =>
        REGISTER_KINDS.includes(kind) ? row : { ...row, kind },
    );
    const description = swapOnce(fm.description, "Okharik city-states", "Okhari city-states");
    return hash({ ...fm, description, data });
}
const cloneFm = () => structuredClone(note.fm);
const approvedNames = new Set(approvedRegisterRows().map((r) => romanCase(r).name));
test("Okharik register additions are exactly the approved rows", () => {
    assert.equal(approvedRegisterRows().length, 25 + settlementRegisterRows().length);
    assert.equal(originalDigest(note.fm), ORIGINAL_DIGEST);
    const present = note.fm.data.register.filter((r) => approvedNames.has(r.name));
    assert.deepEqual(present.map((r) => r.name).sort(), [...approvedNames].sort());
});
/** The reviewed meaning of every piece the settlement names are built from. */
const SETTLEMENT_PIECE_MEANINGS = {
    "-ing": "of it, belonging to it; set after the word it qualifies",
    khubelu: "clay; fine earth molded when wet and fired hard",
    khuthin: "a plain; broad flat open land",
    lemin: "sweet in taste, as honey is",
    mboloru: "leather; animal skin prepared for use by tanning or another curing process",
    meborulu: "a jar; a broad-mouthed storage vessel",
    ndozhoru: "a gate; a closure across an entrance in a fence or wall",
    ngembelu: "cloth; woven fabric",
    ngemboru: "thread; a fine spun line used for weaving or sewing",
    ngorelku: "a shore; the edge where land meets a sea or lake",
    ngorelu: "a stream; a small natural flowing watercourse",
    ngorenu: "wind; moving air",
    ngoru: "a river",
    ngweloru: "a fish",
    nkaremu: "smoke",
    nkarku: "a coal; a lump of carbon fuel or a glowing ember",
    nkaru: "flame, fire",
    nkombira: "the cattle, the herd",
    ombe: "a forest",
    ombelu: "an abode; a house or home",
    pembenu: "grass",
    pembilu: "a seed",
    pembomelu: "a fruit; a seed-bearing part of a plant, especially one eaten",
    "shimb-": "to gleam yellow; gold",
    thangelu: "a tree",
    thangoru: "wood; the material of a tree's trunk and branches",
    thokenu: "a valley; low land between higher slopes",
    thokili: "a hill; a rounded or sloping natural rise of land",
    "vuthr-": "to clash in the battle line",
    "zhab-": "to trade",
    zhebethu: "milk",
    zheku: "light",
    yenor: "a path, a way",
};
test("Okharik settlement names are built from pieces with their reviewed meanings", () => {
    const meaning = pieceGlosses(note.fm.data);
    const pieces = new Set(settlementRegisterRows().flatMap((r) => r.built));
    assert.deepEqual([...pieces].sort(), Object.keys(SETTLEMENT_PIECE_MEANINGS).sort());
    for (const piece of pieces)
        assert.equal(meaning(piece), SETTLEMENT_PIECE_MEANINGS[piece], piece);
});
test("Okharik register rejects approved rows that are missing, duplicated, misspelled or altered", () => {
    const at = (fm, name) =>
        fm.data.register.findIndex((r) => r.name.toLowerCase() === name.toLowerCase());
    const missing = cloneFm();
    missing.data.register.splice(at(missing, "Thumbel"), 1);
    assert.throws(() => originalDigest(missing), /missing approved register row Thumbel$/u);
    const duplicate = cloneFm();
    duplicate.data.register.push({ name: "Ukhedo", tongue: "okharik" });
    assert.throws(() => originalDigest(duplicate), /duplicate approved register row Ukhedo$/u);
    const misspelled = cloneFm();
    misspelled.data.register[at(misspelled, "Mbarelo")].name = "Mbarello";
    assert.throws(() => originalDigest(misspelled), /missing approved register row Mbarelo$/u);
    const retagged = cloneFm();
    retagged.data.register[at(retagged, "Khandoru")].tongue = "translation";
    assert.throws(
        () => originalDigest(retagged),
        /register row Khandoru differs from its approved form$/u,
    );
    const guide = cloneFm();
    guide.data.register[at(guide, "South Marches Adventurer's Guide")].tongue = "okharik";
    assert.throws(
        () => originalDigest(guide),
        /register row South Marches Adventurer's Guide differs from its approved form$/u,
    );
    const extra = cloneFm();
    extra.data.register[at(extra, "Njeko")].built = ["njeko"];
    assert.throws(
        () => originalDigest(extra),
        /register row Njeko differs from its approved form$/u,
    );
});
test("Okharik register keeps every original row, property and order, and all other metadata", () => {
    const originalAt = (fm) => fm.data.register.findIndex((r) => !approvedNames.has(r.name));
    const withBuilt = (fm) => fm.data.register.findIndex((r) => r.built);
    const changes = {
        "changed original name": (fm) => (fm.data.register[originalAt(fm)].name += "x"),
        "changed original tongue": (fm) => (fm.data.register[originalAt(fm)].tongue = "other"),
        "changed native construction": (fm) => fm.data.register[withBuilt(fm)].built.pop(),
        "deleted original row": (fm) => fm.data.register.splice(originalAt(fm), 1),
        "reordered original rows": (fm) => {
            const i = originalAt(fm);
            const j = fm.data.register.findIndex((r, k) => k > i && !approvedNames.has(r.name));
            [fm.data.register[i], fm.data.register[j]] = [fm.data.register[j], fm.data.register[i]];
        },
        "unrelated register addition": (fm) =>
            fm.data.register.push({ name: "Zorumbe", tongue: "okharik" }),
        "unrelated metadata key": (fm) => (fm.data.unrelated = true),
        "changed retired row": (fm) => (fm.data.retired[0].form += "x"),
        "changed description": (fm) => (fm.description += "x"),
    };
    for (const [label, change] of Object.entries(changes)) {
        const fm = cloneFm();
        change(fm);
        assert.notEqual(originalDigest(fm), ORIGINAL_DIGEST, label);
    }
});
