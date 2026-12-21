/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import {
    WORD_CLASS_BASES,
    parseWordClass,
    wordIdentity,
} from "@heroiclands/package-build/engine/word-classes";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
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
import { createHash } from "node:crypto";
import { REGISTER_KINDS } from "@heroiclands/package-build/engine/language-terms";
import {
    beforeEncodingMigration,
    withEntryRewordings,
    withSkillParent,
} from "./encoding-preservation.mjs";
import { notePath } from "./note-index.mjs";
import { withNoteLinkedNameTables } from "./name-table-query.mjs";
import { withPinnedFonts } from "./font-pin.mjs";
function note(file) {
    const raw = fs.readFileSync(file, "utf8");
    return { raw, file, fm: YAML.parse(splitFrontmatter(raw).yaml) };
}
const language = note(notePath("skill-tantsoulng"));
const inventory = note(notePath("doc-coreconcepts"));
const records = [language, inventory].map(({ fm, file }) => ({
    ...fm,
    file,
    package: "thalorna",
    system: "note",
}));
const expected = new Set(inventory.fm.data.concepts.map(({ id }) => id));
const glossary = new Set(
    WORD_CLASS_BASES.filter(({ glossary }) => glossary).map(({ token }) => token),
);
const words = language.fm.data.words;
const initials = language.fm.data.sounds.edges.find((e) => e.edge === "openConsonant").sounds;
const finals = language.fm.data.sounds.finals.map((f) => f.final);
/** Whether a Tantsou form is a root: one syllable, an opening consonant and a final. */
const isTantsouRoot = (form) => initials.some((i) => finals.some((f) => i + f === form));
/**
 * The findings for lexicon entries that share one identity: the same NFC form,
 * normalized class and declared sense. A spelling may stand in several entries
 * of one class only when each declares a distinct `sense`, so a shared identity
 * is one `identity: problem` line naming what to declare.
 */
function lexiconIdentityFindings(entries) {
    const counts = new Map();
    for (const entry of entries) {
        const identity = wordIdentity(entry.form, entry.class, entry.sense);
        counts.set(identity, (counts.get(identity) ?? 0) + 1);
    }
    return [...counts]
        .filter(([, count]) => count > 1)
        .map(
            ([identity, count]) =>
                `${identity}: ${count} entries share one identity; declare a distinct sense on each`,
        );
}
/**
 * The dictionary row of one lexicon entry, selected by the entry's NFC form,
 * normalized class and declared sense, never by form alone. An entry that no
 * row matches fails naming the senses its spelling and class do carry; a
 * selection that several rows match fails as ambiguous.
 */
function dictionaryRowFor(dictionary, entry) {
    const identity = wordIdentity(entry.form, entry.class, entry.sense);
    const rows = dictionary.filter((r) => wordIdentity(r.name, r.class, r.sense) === identity);
    if (rows.length === 1) return rows[0];
    if (rows.length > 1)
        assert.fail(
            `${identity}: ambiguous, ${rows.length} dictionary rows; declare a distinct sense on each entry`,
        );
    const group = wordIdentity(entry.form, entry.class);
    const senses = dictionary
        .filter((r) => wordIdentity(r.name, r.class) === group)
        .map((r) => r.sense ?? "unmarked");
    assert.fail(
        senses.length ?
            `${identity}: no dictionary row; the spelling's senses in this class are ${senses.join(", ")}`
        :   `${identity}: no dictionary row`,
    );
}
test("a dictionary row is selected by form, class and declared sense", () => {
    const row = (name, wordClass, sense, text) => ({
        name,
        class: wordClass,
        ...(sense === undefined ? {} : { sense }),
        senses: [{ text, bodies: [] }],
    });
    const dictionary = [
        row("chen", "n", "emperor", "emperor"),
        row("chen", "n", "frost", "frost"),
        row("chen", "v", undefined, "to rule"),
        row("teng", "n", undefined, "sky"),
        row("teng", "n", undefined, "heaven"),
    ];
    const text = (entry) => dictionaryRowFor(dictionary, entry).senses[0].text;
    assert.equal(text({ form: "chen", class: "n", sense: "frost" }), "frost");
    assert.equal(text({ form: "chen", class: "n", sense: "emperor" }), "emperor");
    assert.equal(text({ form: "chen", class: "v" }), "to rule");
    assert.throws(() => dictionaryRowFor(dictionary, { form: "chen", class: "n" }), {
        message: `["chen","n"]: no dictionary row; the spelling's senses in this class are emperor, frost`,
    });
    assert.throws(() => dictionaryRowFor(dictionary, { form: "chen", class: "n", sense: "hail" }), {
        message: `["chen","n","hail"]: no dictionary row; the spelling's senses in this class are emperor, frost`,
    });
    assert.throws(() => dictionaryRowFor(dictionary, { form: "wo", class: "n" }), {
        message: `["wo","n"]: no dictionary row`,
    });
    assert.throws(() => dictionaryRowFor(dictionary, { form: "teng", class: "n" }), {
        message: `["teng","n"]: ambiguous, 2 dictionary rows; declare a distinct sense on each entry`,
    });
    assert.deepEqual(
        lexiconIdentityFindings([
            { form: "chen", class: "n", sense: "emperor" },
            { form: "chen", class: "n", sense: "frost" },
            { form: "chen", class: "v" },
            { form: "teng", class: "n" },
            { form: "teng", class: "n" },
        ]),
        [`["teng","n"]: 2 entries share one identity; declare a distinct sense on each`],
    );
});
/**
 * The findings for a lexicon's `native` writings under its Teng Chou encoding,
 * one `form: problem` line each. A writing is a single `{text, enc}` entry whose
 * `enc` is the encoding note for the lexicon's own language and whose text is
 * not empty; the font-membership guard checks its characters. An entry states
 * its parts in `built` or a writing of its own, never both. `isRoot`, when
 * given, picks out the roots, and a root is written in one character that no
 * other root shares; a compound's own writing may run to several characters.
 */
function nativeFindings(entries, { encoding, language: tag, isRoot }) {
    const enc = note(notePath(`doc-${encoding}`)).fm;
    const findings = [];
    if (enc.data.language !== tag) findings.push(`${encoding}: writes ${enc.data.language}`);
    const seen = new Map();
    for (const entry of entries) {
        if (entry.native === undefined) continue;
        const at = (problem) => findings.push(`${entry.form}: ${problem}`);
        if (!Array.isArray(entry.native) || entry.native.length !== 1) {
            at("native is not one entry");
            continue;
        }
        const [{ text, enc: named, ...rest }] = entry.native;
        if (Object.keys(rest).length) at(`native carries ${Object.keys(rest).join(", ")}`);
        if (named !== encoding) at(`native names ${named}, not ${encoding}`);
        if (typeof text !== "string" || !text.trim()) {
            at("native has no text");
            continue;
        }
        if (entry.built) at("states both built and native");
        if (!isRoot?.(entry.form)) continue;
        if ([...text].length !== 1) at("root native is not one character");
        if (seen.has(text)) at(`root native repeats the character of ${seen.get(text)}`);
        else seen.set(text, entry.form);
    }
    return findings;
}
test("a Tantsou compound may state a writing of several characters, and a root may not", () => {
    const options = { encoding: "tanttengchouenc", language: "tant", isRoot: isTantsouRoot };
    const native = (...codes) => [{ text: String.fromCodePoint(...codes), enc: "tanttengchouenc" }];
    assert(isTantsouRoot("teng") && isTantsouRoot("wo") && !isTantsouRoot("tengwo"));
    assert.deepEqual(
        nativeFindings([{ form: "tengwo", native: native(0xf1013, 0xf1032) }], options),
        [],
    );
    assert.deepEqual(
        nativeFindings([{ form: "teng", native: native(0xf1013, 0xf1032) }], options),
        ["teng: root native is not one character"],
    );
    assert.deepEqual(
        nativeFindings(
            [
                { form: "teng", native: native(0xf1013) },
                { form: "wo", native: native(0xf1013) },
                { form: "tengwo", built: ["teng", "wo"], native: native(0xf1013, 0xf1032) },
            ],
            options,
        ),
        ["wo: root native repeats the character of teng", "tengwo: states both built and native"],
    );
});
test("Tantsou expresses every inventory concept through ordinary dictionary words", () => {
    const actual = new Set(
        words
            .filter((w) => glossary.has(parseWordClass(w.class).base))
            .flatMap((w) => [w.concept ?? []].flat()),
    );
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing ordinary expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
        "unknown concept ids",
    );
    const report = coreReport(records, { language: language.fm.shortcode }).languages[0];
    assert.equal(report.total, expected.size);
    assert.equal(report.covered, expected.size);
});
test("Tantsou dictionary preserves every actual form, class and meaning", () => {
    const dictionary = dictionaryAndTermRows(records).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-tantsoulng",
    );
    const ordinary = words.filter((w) => glossary.has(parseWordClass(w.class).base));
    assert.deepEqual(lexiconIdentityFindings(ordinary), []);
    assert.equal(dictionary.length, ordinary.length);
    for (const w of ordinary) {
        const row = dictionaryRowFor(dictionary, w);
        assert.equal(row.class, w.class, w.form);
        assert.deepEqual(
            row.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
        assert(
            [w.gloss].flat().every((s) => typeof s === "string" && s.trim()),
            w.form,
        );
    }
});
test("Tantsou preserves its fixed syllables and unchanged compound constituents", () => {
    assert.equal(initials.length, 20);
    assert.equal(finals.length, 19);
    const roots = new Map(words.filter((w) => isTantsouRoot(w.form)).map((w) => [w.form, w]));
    for (const w of words) {
        if (roots.has(w.form)) continue;
        const form = w.form.replaceAll(" ", "").toLowerCase();
        const segments = new Set([0]);
        for (let at = 0; at < form.length; at++) {
            if (!segments.has(at)) continue;
            for (const root of roots.keys())
                if (form.startsWith(root, at)) segments.add(at + root.length);
        }
        assert(segments.has(form.length), `${w.form}: every syllable is a free root`);
        if (w.built) {
            for (const p of w.built) assert(roots.has(p), `${w.form}: undefined free root ${p}`);
            assert.equal(w.built.join("").toLowerCase(), form, w.form);
        }
    }
    for (const root of roots.keys()) {
        assert(!/^yi|^gw[u]/u.test(root), root);
    }
});
test("Tantsou words, names and frontmatter satisfy consumer contracts", () => {
    assert.deepEqual(
        lintNote(language, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(language, { index: { notes: [language, inventory] } }), []);
    assert.deepEqual(namesFindings(language, BEING_LOOK_VOCABULARY), []);
    assert.equal(language.fm.data.writtenIn, undefined);
    assert.deepEqual(
        nativeFindings(words, {
            encoding: "tanttengchouenc",
            language: "tant",
            isRoot: isTantsouRoot,
        }),
        [],
    );
    assert(
        words.some((w) => w.native !== undefined),
        "the lexicon carries its writings",
    );
});
test("Tantsou published dictionary includes essential lexical usage", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const sections = lexicalSectionsFor(records).get("thalorna-note-skill-tantsoulng");
    const rendered = insertLexicalSections(splitFrontmatter(language.raw).body, sections).markdown;
    for (const w of words.filter((w) => glossary.has(parseWordClass(w.class).base))) {
        assert(rendered.includes(`**${w.form}**`), w.form);
        for (const sense of [w.gloss].flat())
            assert(rendered.toLowerCase().includes(sense.toLowerCase()), w.form);
    }
});

test("Tantsou Roman citations retain the configured language without an invented map", async () => {
    const { runContext, renderRuns } =
        await import("@heroiclands/package-build/engine/content-scripts");
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
    const ctx = runContext(withPinnedFonts(config), records);
    for (const word of words) {
        const rendered = renderRuns(`[${word.form}]{lang=tant}`, ctx);
        assert.deepEqual(rendered.errors, [], word.form);
        assert.equal(
            rendered.markdown,
            `[${word.form}]{lang=${config.languages.tant.tag}}`,
            word.form,
        );
    }
});

const daughter = note(notePath("skill-jurthatlng"));
const { parseAddress, renderAddress } = await import("@heroiclands/package-build/engine/address");
const daughterRecords = [
    ...records,
    { ...daughter.fm, file: daughter.file, package: "thalorna", system: "note" },
].map((record) => ({
    ...record,
    data: {
        ...record.data,
        ...(record.data.words ?
            {
                words: record.data.words.map((word) => ({
                    ...word,
                    ...(word.source?.language ?
                        {
                            source: {
                                ...word.source,
                                language: renderAddress(
                                    parseAddress(word.source.language, {
                                        package: "thalorna",
                                        system: "note",
                                        types: new Set(["skill", "doc"]),
                                    }),
                                ),
                            },
                        }
                    :   {}),
                })),
            }
        :   {}),
    },
}));
/**
 * Whether an `exonym:<tag>` register entry is another tongue's own name: the
 * language note that declares the tag registers the same name with the same
 * pieces.
 */
const registeredExonym = (entry) => {
    if (!entry.tongue.startsWith("exonym:")) return false;
    const tag = entry.tongue.slice("exonym:".length);
    const declared = [language.fm, daughter.fm]
        .flatMap((fm) => fm.data.tongues ?? [])
        .find((tongue) => tongue.tag === tag && tongue.language);
    if (!declared) return false;
    return (note(notePath(declared.language)).fm.data.register ?? []).some(
        (row) =>
            row.tongue === tag &&
            row.name === entry.name &&
            JSON.stringify(row.built) === JSON.stringify(entry.built),
    );
};
const digest = (value) =>
    createHash("sha256")
        .update(typeof value === "string" ? value : JSON.stringify(value))
        .digest("hex");
const currentWords = daughter.fm.data.words;
/**
 * Why a coined word does not carry a Jurthati register entry's parts, or
 * undefined when it does. The word states the entry's parts in a nonempty
 * `built`, or states a writing of its own in place of `built`, as the encoding
 * note allows a compound; then the entry's parts are words or affixes of the
 * lexicon that spell the word's form. An empty `built` states no parts.
 */
const registerWordFinding = (
    entry,
    word,
    words = currentWords,
    affixes = daughter.fm.data.affixes ?? [],
) => {
    const parts = JSON.stringify(entry.built);
    if (word.source?.kind !== "coined") return `${word.form} is not a coined word`;
    if (Array.isArray(word.built) && word.built.length > 0)
        return parts === JSON.stringify(word.built) ?
                undefined
            :   `built ${parts} differs from the built ${JSON.stringify(word.built)} of ${word.form}`;
    if (word.native === undefined) return `${word.form} states neither built nor a writing`;
    const pieces = Array.isArray(entry.built) ? entry.built : [];
    const known = (piece) =>
        words.some(({ form }) => form === piece) || affixes.some(({ form }) => form === piece);
    if (!pieces.length) return `the entry states no parts for ${word.form}`;
    if (!pieces.every(known)) return `built ${parts} names a piece the lexicon does not hold`;
    if (pieces.join("").replaceAll("-", "") !== word.form.normalize("NFC"))
        return `built ${parts} does not spell ${word.form}`;
    return undefined;
};
/**
 * Why a Jurthati register entry is not a registered name, or undefined when it
 * is: an `exonym:<tag>` entry that the named tongue registers, or a `jurthati`
 * entry whose coined word of the same form carries its parts.
 */
const registerFinding = (entry, words = currentWords, affixes) => {
    if (registeredExonym(entry)) return undefined;
    if (entry.tongue !== "jurthati") return `${entry.name}: ${entry.tongue} registers no such name`;
    const form = entry.name.normalize("NFC").toLowerCase();
    const candidates = words.filter((word) => word.form.normalize("NFC") === form);
    if (!candidates.length) return `${entry.name}: the lexicon holds no word ${form}`;
    const findings = candidates.map((word) => registerWordFinding(entry, word, words, affixes));
    return findings.includes(undefined) ? undefined : `${entry.name}: ${findings[0]}`;
};
/**
 * Whether a word is a registered name: a name word with nonempty parts that the
 * lexicon holds, or a writing of its own, whose `jurthati` register entry it
 * carries.
 */
const registeredName = (word, words = currentWords, register = daughter.fm.data.register ?? []) =>
    word.class === "name" &&
    (word.built?.length > 0 ?
        word.built.every((piece) => words.some(({ form }) => form === piece))
    :   word.native !== undefined) &&
    register.some(
        (entry) =>
            entry.tongue === "jurthati" &&
            entry.name.normalize("NFC").toLowerCase() === word.form.normalize("NFC") &&
            registerWordFinding(entry, word, words) === undefined,
    );
/**
 * Whether a current row keeps an established row's vocabulary. Its writing
 * under the encoding is not vocabulary: a row may add `native`, and a compound
 * that states a writing of its own drops its `built` parts, as the encoding
 * note directs. Every other field is unchanged.
 */
const keepsEstablishedRow = (word, established) => {
    const { native, ...vocabulary } = word;
    if (digest(vocabulary) === digest(established)) return true;
    if (native === undefined || established.built === undefined) return false;
    const { built: _built, ...unbuilt } = established;
    return digest(vocabulary) === digest(unbuilt);
};
/**
 * The established Jurthati rows: the first 339 of the baseline revision. Each
 * survives in order in the current note with its vocabulary unchanged; the only
 * rows set among them are coined names that the register builds from the same
 * pieces as their words.
 */
const establishedJurthatiRows = () => {
    const established = beforeEncodingMigration(daughter.file, "7dbfd920d").fm.data.words.slice(
        0,
        339,
    );
    let next = 0;
    for (const word of currentWords) {
        if (next === established.length) break;
        if (keepsEstablishedRow(word, established[next])) next++;
        else assert(registeredName(word), `${word.form}: changes or displaces an established row`);
    }
    assert.equal(
        next,
        established.length,
        `${established[next]?.form}: established row is missing or changed`,
    );
    return established;
};

test("Jurthati has its own actual dictionary expression for every core concept", () => {
    assert.equal(daughter.fm.data.family, undefined);
    const actual = new Set(
        daughter.fm.data.words
            .filter((w) => glossary.has(parseWordClass(w.class).base))
            .flatMap((w) => [w.concept ?? []].flat()),
    );
    assert.deepEqual(
        [...expected].filter((id) => !actual.has(id)),
        [],
        "missing own expressions",
    );
    assert.deepEqual(
        [...actual].filter((id) => !expected.has(id)),
        [],
    );
    const dictionary = dictionaryAndTermRows(daughterRecords).dictionary.filter(
        (r) => r.language === "thalorna-note-skill-jurthatlng",
    );
    const ordinary = daughter.fm.data.words.filter((w) =>
        glossary.has(parseWordClass(w.class).base),
    );
    assert.deepEqual(lexiconIdentityFindings(ordinary), []);
    for (const w of ordinary) {
        const row = dictionaryRowFor(dictionary, w);
        assert.equal(row.depth, 0, w.form);
        assert.equal(row.class, w.class, w.form);
        assert.deepEqual(
            row.senses.map((s) => s.text),
            [w.gloss].flat(),
            w.form,
        );
    }
});

test("Jurthati satisfies its word, name and actual-source contracts", () => {
    const allNotes = [language, daughter, inventory];
    const index = {
        notes: allNotes,
        contentPackage: "thalorna",
        types: new Set(["skill", "doc"]),
        addressHit: (key) =>
            daughterRecords.find((r) => key === `thalorna-note-${r.type}-${r.shortcode}`),
    };
    assert.deepEqual(
        lintNote(daughter, {
            schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
            vocabulary: NOTE_VOCABULARY,
            addressContext: { package: "thalorna", system: "note" },
        }),
        [],
    );
    assert.deepEqual(checkLanguageWords(daughter, { index }), []);
    assert.deepEqual(namesFindings(daughter, BEING_LOOK_VOCABULARY), []);
    assert.equal(daughter.fm.data.writtenIn, undefined);
    assert.deepEqual(
        nativeFindings([...daughter.fm.data.words, ...(daughter.fm.data.affixes ?? [])], {
            encoding: "jurttengchouenc",
            language: "jurt",
        }),
        [],
    );
    assert(
        daughter.fm.data.words.some((w) => w.native !== undefined),
        "the lexicon carries its writings",
    );
    for (const word of daughter.fm.data.words) {
        if (word.source?.form) {
            assert.equal(word.source.language, "skill-tantsoulng");
            assert(
                words.some((p) => p.form.normalize("NFC") === word.source.form.normalize("NFC")),
                word.form,
            );
        }
        for (const piece of word.built ?? [])
            assert(
                daughter.fm.data.words.some((w) => w.form === piece) ||
                    daughter.fm.data.affixes.some((a) => a.form === piece),
                `${word.form}: ${piece}`,
            );
    }
});
test("Jurthati publishes every own meaning and its actual Roman citation", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const { runContext, renderRuns } =
        await import("@heroiclands/package-build/engine/content-scripts");
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
    const ctx = runContext(withPinnedFonts(config), daughterRecords);
    const section = lexicalSectionsFor(daughterRecords).get("thalorna-note-skill-jurthatlng");
    const rendered = insertLexicalSections(splitFrontmatter(daughter.raw).body, section).markdown;
    for (const w of daughter.fm.data.words.filter((w) =>
        glossary.has(parseWordClass(w.class).base),
    )) {
        assert(rendered.includes(`**${w.form}**`), w.form);
        for (const sense of [w.gloss].flat())
            assert(rendered.toLowerCase().includes(sense.toLowerCase()), w.form);
        const roman = renderRuns(`[${w.form}]{lang=jurt}`, ctx);
        assert.deepEqual(roman.errors, [], w.form);
        assert.equal(roman.markdown, `[${w.form}]{lang=${config.languages.jurt.tag}}`, w.form);
    }
});

test("Jurthati Roman words follow the actual island syllable structure", () => {
    const onsets = [
        "ch",
        "sh",
        "ts",
        "w",
        "j",
        "z",
        "r",
        "y",
        "d",
        "k",
        "m",
        "n",
        "h",
        "f",
        "t",
        "s",
        "b",
        "g",
        "",
    ];
    const vowels = ["ou", "ai", "ei", "ui", "a", "e", "i", "o", "u"];
    function ordinary(word) {
        const reached = new Set([0]);
        for (let at = 0; at < word.length; at++) {
            if (!reached.has(at)) continue;
            for (const onset of onsets)
                for (const vowel of vowels) {
                    const syllable = onset + vowel;
                    if (!word.startsWith(syllable, at)) continue;
                    const end = at + syllable.length;
                    reached.add(end);
                    if (
                        word[end] === "n" &&
                        (end + 1 === word.length || /^[bdgjmnrwyz]/u.test(word.slice(end + 1)))
                    )
                        reached.add(end + 1);
                }
        }
        return reached.has(word.length);
    }
    for (const w of daughter.fm.data.words)
        for (const token of w.form.toLowerCase().split(/\s+/u))
            assert(ordinary(token), `${w.form}: island syllable ${token}`);
});

test("Jurthati tagged body and action expressions carry their actual grammatical roles", () => {
    const verbs = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "verbs").map((c) => c.id),
    );
    for (const id of ["eat", "breathe"]) verbs.add(id);
    const body = new Set(
        inventory.fm.data.concepts.filter((c) => c.group === "body").map((c) => c.id),
    );
    body.add("cup");
    for (const word of daughter.fm.data.words)
        for (const id of [word.concept ?? []].flat()) {
            if (verbs.has(id))
                assert.equal(parseWordClass(word.class).base, "v", `${word.form}: ${id}`);
            if (body.has(id))
                assert.equal(parseWordClass(word.class).base, "n", `${word.form}: ${id}`);
        }
});

test("Jurthati free citations preserve old recipient name-piece interpretations", async () => {
    const { pieceGlosses } = await import("@heroiclands/package-build/engine/word-rows");
    const originalData = { ...daughter.fm.data, words: establishedJurthatiRows() };
    const before = pieceGlosses(originalData),
        after = pieceGlosses(daughter.fm.data);
    const forms = new Set();
    function collect(value) {
        if (Array.isArray(value)) {
            for (const item of value) collect(item);
            return;
        }
        if (!value || typeof value !== "object") return;
        for (const [key, item] of Object.entries(value)) {
            if (["form", "front", "joining"].includes(key) && typeof item === "string")
                forms.add(item);
            if (["built", "variants", "elements"].includes(key) && Array.isArray(item))
                for (const form of item) if (typeof form === "string") forms.add(form);
            collect(item);
        }
    }
    // Kept mainland names use mainland pieces; recipient words do not reinterpret them.
    const { register, ...recipientData } = originalData;
    collect(recipientData);
    for (const name of register ?? []) if (name.tongue !== "kept") collect(name);
    for (const form of [...forms].flatMap((form) => [form, form.replace(/^-+|-+$/gu, "")]))
        assert.equal(after(form), before(form), `${form}: old recipient piece`);
    const kept = (register ?? []).find((r) => r.name === "Lengwou");
    assert.equal(kept.tongue, "kept");
    assert.deepEqual(kept.built, ["leng", "wou"]);
    assert.equal(pieceGlosses(language.fm.data)("wou"), "court, palace, hall");
});

test("Jurthati name-preservation repair retains old rows and native provenance", async () => {
    assert.equal(
        digest(establishedJurthatiRows()),
        "9a9d26a7a03d70038ea897d1156a9b0350aa8c86dfcf554ee601dd7a2207c4c4",
    );
    // The rest of the frontmatter matches its baseline revision, except for
    // inserted names. A register entry is accepted in one of three forms: a
    // Jurthati name whose citation is a coined word of any class that carries
    // its parts (a common noun that lends its name, as _rija_ does the war
    // junk), in `built` or through a writing of its own; or an `exonym:<tag>`
    // name that the language the tag declares registers with the same pieces,
    // which records another tongue's name for a Jurthati thing. A
    // `translation` entry spells nothing in any tongue and builds from no
    // piece, so it is accepted as the English rendering of a name. A
    // given name is accepted when it is the citation of a name word, inserted or
    // replacing a given name that cites none. An affix's `native` writing is
    // not vocabulary, and the contract test checks it.
    const withoutWords = (fm) => {
        const { words: _words, roman: _roman, ...data } = fm.data;
        if (data.affixes) data.affixes = data.affixes.map(({ native: _native, ...affix }) => affix);
        if (data.register)
            data.register = data.register.map(({ kind, ...row }) =>
                REGISTER_KINDS.includes(kind) ? row : { ...row, kind },
            );
        return { ...fm, data };
    };
    const original = withoutWords(beforeEncodingMigration(daughter.file, "acf0fbf7d").fm);
    assert.equal(
        digest(original),
        "5e20b9fae923817df1eff974a62c8f734542fd948f2a2b4767bedc1c4a4bcf07",
    );
    // The compound ending later also names one from a place.
    const baseline = withEntryRewordings(original, daughter.file);
    // The islands' separation is dated by the Tantsou chronology.
    baseline.description = baseline.description.replace(
        "hardened by a thousand years of separation",
        "hardened by nine centuries of separation",
    );
    const current = withoutWords(daughter.fm);
    const nameWord = (name) =>
        currentWords.some(
            (word) =>
                word.class === "name" &&
                word.form.normalize("NFC") === name.normalize("NFC").toLowerCase(),
        );
    const keepsBaseline = (before, after, findingOf, label) => {
        let kept = 0;
        for (const [index, entry] of after.entries()) {
            if (kept < before.length && digest(entry) === digest(before[kept])) {
                kept++;
                continue;
            }
            const finding = findingOf(entry);
            assert.equal(
                finding,
                undefined,
                `${label}: ${JSON.stringify(entry)} is not a registered name: ${finding}`,
            );
            const replaces =
                kept < before.length &&
                typeof before[kept] === "string" &&
                !nameWord(before[kept]) &&
                (kept + 1 === before.length ?
                    index + 1 === after.length
                :   digest(after[index + 1]) === digest(before[kept + 1]));
            if (replaces) kept++;
        }
        assert.equal(kept, before.length, `${label}: ${before[kept]} is missing or changed`);
    };
    // The court keeps the learned reading of the Emperor's name. Verify the
    // whole row, including its kind, before comparing the older register.
    assert.deepEqual(
        daughter.fm.data.register.filter((row) => row.name === "Weileng"),
        [
            {
                name: "Weileng",
                tongue: "kept",
                kind: "given",
                built: ["wei", "leng"],
            },
        ],
    );
    keepsBaseline(
        baseline.data.register ?? [],
        current.data.register.filter((row) => row.name !== "Weileng"),
        (entry) => (entry.tongue === "translation" ? undefined : registerFinding(entry)),
        "register",
    );
    for (const [list, path] of [
        ["female", ["given", "female"]],
        ["male", ["given", "male"]],
        ["house", ["house"]],
    ]) {
        const at = (names) => path.reduce((value, key) => value?.[key], names) ?? [];
        keepsBaseline(
            at(baseline.data.names),
            at(current.data.names),
            (name) =>
                typeof name === "string" && nameWord(name) ? undefined : "cites no name word",
            list,
        );
    }
    const { register: _register, names: currentNames, ...currentRest } = current.data;
    const { register: _baseRegister, names: baseNames, ...baseRest } = baseline.data;
    assert.deepEqual(
        { ...current, data: currentRest },
        withSkillParent({ ...baseline, data: baseRest }),
    );
    assert.deepEqual(Object.keys(currentNames), Object.keys(baseNames));
    assert.deepEqual(Object.keys(currentNames.given), Object.keys(baseNames.given));
    assert.equal(currentNames.pattern, baseNames.pattern);
    assert.equal(
        digest(
            // The Names table and the Fluency sentence read in their baseline form,
            // and the islands' separation is dated by the Tantsou chronology.
            withNoteLinkedNameTables(splitFrontmatter(daughter.raw).body)
                .replace(
                    "and nine centuries of separation, mutual non-recognition",
                    "and a thousand years of separation, mutual non-recognition",
                )
                .replace(
                    "Nine centuries of separation have made Jurthati",
                    "A thousand years of separation have made Jurthati",
                )
                .replace(
                    "Fluency measures how much of Jurthati a speaker commands, from a traveler's few words to the full speech of a native speaker.",
                    "Fluency measures the sophistication of expression in Jurthati, from the halting phrases of a traveler to the nuanced and learned discourse of a native speaker.",
                )
                .replace("level voice: lei, spirit", "level voice: _lei_, spirit")
                .replace(
                    /^\| (Nwitsou|Shwonong|Nouwen|Tanchei|Wohou|Zhazho|Tsaihwo|Wandwo) {2}( *)\|/gmu,
                    "| _$1_$2|",
                )
                .replace(/## Ordinary expressions\n[\s\S]*?(?=## Sample Phrases)/u, ""),
        ),
        "de047ceac8fe60575840fe777c12d12cba9ed4600dbabc9382df2ac91d3fa996",
    );
    for (const form of ["dun", "jun"])
        assert.deepEqual(daughter.fm.data.words.find((w) => w.form === form).source, {
            kind: "coined",
        });
    assert(!daughter.fm.data.words.some((w) => ["dan", "jai"].includes(w.form)));
});

test("an exonym register entry needs the named tongue to register the same name and pieces", () => {
    const entry = (name, tongue, built) => ({ name, tongue, built });
    assert(registeredExonym(entry("Jari", "exonym:tanvuri", ["ja", "ri"])));
    assert(!registeredExonym(entry("Jari", "exonym:tanvuri", ["ri", "ja"])));
    assert(!registeredExonym(entry("Rijari", "exonym:tanvuri", ["ja", "ri"])));
    assert(!registeredExonym(entry("Jari", "exonym:nowhere", ["ja", "ri"])));
    assert(!registeredExonym(entry("Jari", "jurthati", ["ja", "ri"])));
});

test("a register entry's word carries its parts in built or through its own writing", () => {
    const entry = { name: "Rija", tongue: "jurthati", built: ["ri", "ja"] };
    const {
        built: _built,
        native: _native,
        ...unbuilt
    } = currentWords.find(({ form }) => form === "rija");
    const rija = { ...unbuilt, built: ["ri", "ja"] };
    const writing = [{ text: String.fromCodePoint(0xf10c6, 0xf102e), enc: "jurttengchouenc" }];
    const lexicon = (word) => [...currentWords.filter(({ form }) => form !== "rija"), word];
    assert.equal(registerFinding(entry, lexicon({ ...unbuilt, native: writing })), undefined);
    assert.equal(registerFinding(entry, lexicon(rija)), undefined);
    assert.equal(
        registerFinding(entry, lexicon(unbuilt)),
        "Rija: rija states neither built nor a writing",
    );
    assert.equal(
        registerFinding(entry, lexicon({ ...rija, built: ["ri", "jo"] })),
        'Rija: built ["ri","ja"] differs from the built ["ri","jo"] of rija',
    );
    assert.equal(
        registerFinding(
            { ...entry, built: ["ri", "zzz"] },
            lexicon({ ...unbuilt, native: writing }),
        ),
        'Rija: built ["ri","zzz"] names a piece the lexicon does not hold',
    );
    assert.equal(
        registerFinding(
            { ...entry, built: ["ja", "ri"] },
            lexicon({ ...unbuilt, native: writing }),
        ),
        'Rija: built ["ja","ri"] does not spell rija',
    );
    const empty = { ...entry, built: [] };
    assert.equal(
        registerFinding(empty, lexicon({ ...unbuilt, built: [] })),
        "Rija: rija states neither built nor a writing",
    );
    assert.equal(
        registerFinding(empty, lexicon({ ...unbuilt, native: writing })),
        "Rija: the entry states no parts for rija",
    );
    const name = { ...unbuilt, class: "name" };
    assert(!registeredName({ ...name, built: [] }, lexicon({ ...name, built: [] }), [empty]));
    assert(!registeredName(name, lexicon(name), [empty]));
    assert(registeredName({ ...name, built: ["ri", "ja"] }, currentWords, [entry]));
    assert(registeredName({ ...name, native: writing }, currentWords, [entry]));
});
