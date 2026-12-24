/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import {
    beforeEncodingMigration,
    assertEncodingMigrationPreserved,
    assertPublicLanguageProjections,
    contentHash,
} from "./encoding-preservation.mjs";
import { encodingReference, referenceContext } from "./encoding-reference.mjs";
import { encodeWithLanguage } from "@heroiclands/package-build/engine/encoding-language";
import { serializeLexicon } from "@heroiclands/package-build/engine/encoding-lexicon";
import fs from "node:fs";
import crypto from "node:crypto";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { dictionaryAndTermRows } from "@heroiclands/package-build/engine/dictionary-rows";
import { parseWordClass, WORD_CLASS_BASES } from "@heroiclands/package-build/engine/word-classes";
import { notePath } from "./note-index.mjs";
const read = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    return { file, raw, fm: YAML.parse(splitFrontmatter(raw).yaml) };
};
const language = read(notePath("skill-nyalbnlng"));
const originalRaw = beforeEncodingMigration(language.file, "cda3ead48").raw;
const original = YAML.parse(splitFrontmatter(originalRaw).yaml);

const inventory = read(notePath("doc-coreconcepts"));
const eligible = new Set(WORD_CLASS_BASES.filter((x) => x.glossary).map((x) => x.token));
const words = language.fm.data.words;
const ordinary = words.filter((w) => eligible.has(parseWordClass(w.class).base));
const ids = (w) => [w.concept ?? []].flat();
const record = { ...language.fm, file: language.file, package: "thalorna", system: "note" };
// A name root is a bound stem that a registered Nyáluban name builds with a
// declared ending, such as nyabes- in nyabesa; the names it builds are the
// spoken citations.
const affixes = new Set(language.fm.data.affixes.map(({ form }) => form));
const namesBuiltOn = (word) =>
    language.fm.data.register
        .filter(
            ({ tongue, built }) =>
                tongue === "nyaluban" &&
                built?.length === 2 &&
                built[0] === word.form &&
                affixes.has(built[1]),
        )
        .map(({ name }) => name);
const nameRoot = (word) =>
    word.class === "stem" &&
    word.form.endsWith("-") &&
    !ids(word).length &&
    namesBuiltOn(word).length > 0;
// The original citations are the first 25 of the baseline revision, each under
// its current spelling and class; every other word is a newer citation.
const respelled = new Map(
    (language.fm.data.retired ?? []).map(({ form, instead }) => [form, instead]),
);
const currentForm = (form) => {
    const bare = form.replace(/-$/u, "");
    return respelled.has(bare) ? form.replace(bare, respelled.get(bare)) : form;
};
const originalCitations = original.data.words
    .slice(0, 25)
    .map(({ form, class: wordClass }) => `${currentForm(form)}\u0000${wordClass}`);
const newCitations = words.filter(
    ({ form, class: wordClass }) => !originalCitations.includes(`${form}\u0000${wordClass}`),
);

const dictionary = dictionaryAndTermRows([record]).dictionary;
test("Nyáluban expresses every current core concept with an ordinary word or expression", () => {
    const known = new Set(inventory.fm.data.concepts.map((x) => x.id));
    const covered = new Set(ordinary.flatMap(ids));
    const missing = [...known].filter((id) => !covered.has(id));
    assert.deepEqual(missing, [], `${missing.length} concepts lack ordinary expressions`);
    for (const w of words) for (const id of ids(w)) assert(known.has(id), `${w.form}: ${id}`);
});
test("every ordinary Nyáluban entry retains its real class and all published senses", () => {
    for (const word of ordinary) {
        const row = dictionary.find((r) => r.name === word.form.normalize("NFC"));
        assert(row, word.form);
        assert.equal(row.class, word.class, word.form);
        assert.deepEqual(
            row.senses.map((s) => s.text),
            [word.gloss].flat(),
            word.form,
        );
    }
});

const restoreApproved = (text, changes) =>
    changes.reduce((value, [current, original]) => {
        assert.equal(value.split(current).length, 2);
        return value.replace(current, original);
    }, text);

test("Nyáluban preserves all original meanings, optional writings and name interpretations", () => {
    const before = beforeEncodingMigration(language.file);
    const normalizedRaw = restoreApproved(language.raw, [
        [
            "rather than through written texts.\n\nNyáluban can be drummed as well as spoken. Its drum and tone signals carry complex messages over long distances, across the savanna and through the forests. Its vocabulary is rich in metaphor.",
            "rather than through written texts. The Nyáluban keep their knowledge in speech, memory and communal recitation.\n\nNyáluban can be drummed as well as spoken: its drum and tone signals carry complex messages over long distances across the savanna and through forested regions. The drum speech, the tonal phonology and a rich metaphorical vocabulary together set Nyáluban apart among the world's languages.",
        ],
        [
            ": Only mb-, mp-, nd-, nt-, nk-, nj- and nz-. No word opens",
            ": Only a nasal followed by a stop or affricate: mb-, mp-, nd-, nt-, nk-, nj-, nz-. No word opens",
        ],
        [
            "Nyáluban is the principal language of the [[affiliation-nylbtrblntn|Nyáluba Tribal Nation]], a confederation of communities occupying the southern reaches of the [[place-xerathia|Zerathia]] continent. Spoken by an estimated 2-3 million people across dispersed communities, Nyáluban is an oral language with no writing tradition of its own, transmitted through memory, song, and ceremonial recitation rather than through written texts. The Nyáluban keep their knowledge in speech, memory and communal recitation.",
            "Nyáluban is the principal language of the [[affiliation-nylbtrblntn|Nyáluba Tribal Nation]], a confederation of communities occupying the southern reaches of the [[place-xerathia|Zerathia]] continent. Spoken by an estimated 2-3 million people across dispersed communities, Nyáluban is an oral language with no writing tradition of its own, transmitted through memory, song, and ceremonial recitation rather than through written texts. This linguistic orientation reflects a cultural emphasis on the spoken word, memory, and communal participation in the creation and preservation of knowledge.",
        ],
        [
            "Pitch is numbered on a five-step scale, 1 the lowest register and 5 the highest; this is the notation Thaloran scribes use when transcribing drum-speech.",
            "Pitch is numbered on a five-step scale, 1 the lowest register and 5 the highest—the notation Thaloran scribes use when transcribing drum-speech.",
        ],
        [
            ": Nyáluban may have ancient connections to languages of the far south or east, but the evidence is minimal",
            ": Some scholars propose ancient connections to languages of the far south or east, but evidence is minimal",
        ],
    ]);
    const normalized = {
        ...language,
        raw: normalizedRaw,
        fm: YAML.parse(splitFrontmatter(normalizedRaw).yaml),
    };
    assertEncodingMigrationPreserved(normalized, before);
    assertPublicLanguageProjections(normalized, before, 25);
    assert.equal(
        contentHash(before.fm.data.words.slice(0, 25).map(({ concept, ...word }) => word)),
        "ea0ea12475ed7bd20166c1d38aa72553b28aa477943473b04f3f0ed9a70ddb00",
    );
    const historical = structuredClone(original);
    delete historical.data.words;
    assert.equal(historical.data.fields.pop().name, "Everyday speech");
    assert.equal(
        contentHash(historical),
        "8385741e140d3c8b09b74c0c656085fbd596ace223d83d862cf505f53e5cd591",
    );
    const originalBody = splitFrontmatter(originalRaw).body.replace(
        /## Everyday speech\n[\s\S]*?(?=## Script & Literacy\n)/u,
        "",
    );
    assert.equal(
        contentHash(originalBody),
        "a70222056437b461e14f78113afc2da63d9f152471c5af24e0e20961e1fa5cd8",
    );
    assert(ids(words.find((word) => word.form === "nyoli")).includes("daughter"));
});

test("the current word, schema and name contracts accept the Nyáluban declarations", async () => {
    const { lintNote } = await import("@heroiclands/package-build/engine/frontmatter-lint");
    const { checkLanguageWords } = await import("@heroiclands/package-build/engine/language-words");
    const { ENGINE_NOTE_SCHEMAS } = await import("@heroiclands/package-build/engine/note-schemas");
    const { NOTE_SCHEMAS } = await import("@heroiclands/package-build/sohl/note-schemas");
    const { namesFindings } = await import("@heroiclands/package-build/engine/language-names");
    const { NOTE_VOCABULARY, BEING_LOOK_VOCABULARY } =
        await import("@heroiclands/package-build/engine/note-vocabulary");
    const options = {
        schemas: { ...ENGINE_NOTE_SCHEMAS, ...NOTE_SCHEMAS },
        vocabulary: NOTE_VOCABULARY,
        addressContext: { package: "thalorna", system: "note" },
    };
    assert.deepEqual(
        lintNote(language, options).filter((x) => x.severity === "error"),
        [],
    );
    assert.deepEqual(checkLanguageWords(language), []);
    assert.deepEqual(namesFindings(language, BEING_LOOK_VOCABULARY), []);
    for (const citation of originalCitations)
        assert(
            words.some(({ form, class: wordClass }) => `${form}\u0000${wordClass}` === citation),
            `original citation ${citation.split("\u0000")[0]} remains`,
        );
    for (const word of newCitations) {
        assert(
            eligible.has(parseWordClass(word.class).base) ||
                (word.class === "pref" && word.form.endsWith("-") && !ids(word).length) ||
                nameRoot(word),
            word.form,
        );
        for (const piece of word.form.includes(" ") ? word.form.split(" ") : [])
            assert(
                ordinary.some((w) => w.form === piece),
                `${word.form}: free component ${piece}`,
            );
    }
});
test("new Nyáluban citations keep open syllables and licensed onsets", () => {
    const nasal = new Set(
        language.fm.data.sounds.edges.find((e) => e.edge === "innerCluster").sounds,
    );
    const glides = new Set(language.fm.data.sounds.edges.find((e) => e.edge === "glide").sounds);
    for (const word of newCitations)
        for (const part of nameRoot(word) ? namesBuiltOn(word) : word.form.split(" ")) {
            const spelling = part.replace(/^-+|-+$/gu, "").toLowerCase();
            assert(/^[a-záéíóú]+$/u.test(spelling), part);
            assert((spelling.match(/[áéíóú]/gu) ?? []).length <= 1, part + ": one acute at most");
            const token = spelling.normalize("NFD").replace(/\u0301/gu, "");
            assert(!/v|q|c|th|dh|ph|kh|gh/u.test(token), part);
            assert(/[aeiou]$/u.test(token), part);
            const sounds = token.match(/ny|ng|sh|zh|./gu);
            const clusters = sounds
                .join(" ")
                .split(/ ?[aeiou] ?/u)
                .map((s) => s.trim().split(" ").filter(Boolean));
            for (const c of clusters)
                assert(
                    c.length <= 1 ||
                        (c.length === 2 && (nasal.has(c.join("")) || glides.has(c[1]))),
                    part + ": closed syllable or unlicensed onset",
                );
        }
});
test("Nyáluban publishes every citation and uses borrowed Qalezu only when explicitly selected", async () => {
    const { lexicalSectionsFor, insertLexicalSections } =
        await import("@heroiclands/package-build/engine/lexical-sections");
    const { renderRuns, scanRuns } =
        await import("@heroiclands/package-build/engine/content-scripts");
    const { fontOutlines } = await import("@heroiclands/package-build/engine/font-outlines");
    const { scriptFonts } = await import("./font-pin.mjs");
    const key = "thalorna-note-skill-" + language.fm.shortcode;
    const published = insertLexicalSections(
        splitFrontmatter(language.raw).body,
        lexicalSectionsFor([record]).get(key),
    ).markdown;
    for (const word of ordinary) {
        assert(published.includes(`**${word.form}**`), word.form);
        for (const gloss of [word.gloss].flat()) {
            const sentence = gloss.charAt(0).toUpperCase() + gloss.slice(1);
            assert(published.includes(sentence), `${word.form}: ${sentence}`);
        }
    }
    const spelling = read(notePath("doc-atarqalezuenc"));
    const config = YAML.parse(fs.readFileSync("package-build.config.yaml", "utf8"));
    const context = referenceContext({ ...config, rootDir: process.cwd() }, [
        record,
        { ...spelling.fm, file: spelling.file, package: "thalorna", system: "note" },
    ]);
    const [[lang, definition]] = Object.entries(config.languages).filter(
        ([, value]) => value.note === `${language.fm.type}-${language.fm.shortcode}`,
    );
    assert(context.wordBooks.has(lang));
    assert(context.lexicons.has(lang));
    const map = encodingReference("nyal", { font: "qalezu-hand" }).encoding;
    const face = scriptFonts().faces.get("qalezu-hand");
    assert.equal(language.fm.data.writtenIn, undefined);
    assert.equal(map.name, "thalorna-note-doc-nyalqalezuenc");
    assert.equal(map.font, "qalezu-hand");
    const native = serializeLexicon(context.lexicons.get(lang));
    const outlines = fontOutlines(face.file);
    const box = outlines.glyph("c".codePointAt(0)).index;
    const attributes = `lang=${lang} enc=${map.name} font=${face.slug}`;
    const scan = scanRuns(`[${ordinary[0].form}]{${attributes}}`, context);
    assert.deepEqual(scan.errors, []);
    assert.equal(scan.runs[0].tag, definition.tag);
    const draw = (text, form) => {
        assert(text.trim(), form);
        for (const char of text) {
            if (/\s/u.test(char)) continue;
            const code = char.codePointAt(0),
                glyph = outlines.glyph(code);
            assert(
                face.draws.has(code) && glyph?.d && glyph.index !== box,
                `${form}: U+${code.toString(16)}`,
            );
        }
    };
    for (const word of ordinary) {
        const oral = renderRuns(`[${word.form}]{lang=${lang}}`, context);
        assert.deepEqual(oral.errors, [], word.form);
        assert(oral.markdown.includes(word.form), word.form);
        assert(!oral.markdown.includes("hl-qalezu-hand"), word.form);
        const mapped = encodeWithLanguage(map, word.form, {
            font: face.slug,
            lexicon: native,
        }).text;
        draw(mapped, word.form);
        const rendered = renderRuns(`[${word.form}]{${attributes}}`, context);
        assert.deepEqual(rendered.errors, [], word.form);
        assert(rendered.markdown.includes(mapped), word.form);
    }
    const unknown = "lelomiba";
    assert.equal(context.wordBooks.get(lang).accepts(unknown), false);
    draw(encodeWithLanguage(map, unknown, { font: face.slug, lexicon: native }).text, unknown);
    const negative = renderRuns(`[${unknown}]{${attributes}}`, context);
    assert.equal(negative.errors.length, 1);
    assert(negative.errors[0].message.includes(`\`${unknown}\` is not a word`));
    assert(negative.errors[0].message.includes(`\`${lang}\` lexicon`));
});
