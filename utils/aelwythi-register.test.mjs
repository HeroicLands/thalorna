/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { collectContentIndex } from "@heroiclands/package-build/engine/content-index";
import { entryContext } from "@heroiclands/package-build/engine/foundry-entries";
import { loadPackConfig } from "@heroiclands/package-build/engine/pack-config";
import { frontmatterOf, notePath } from "./note-index.mjs";

/** The Aelwythi language note's indexed record, as the content index publishes it. */
const indexedLanguage = () => {
    const file = notePath("skill-aelwthlng");
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aelwythi-register-"));
    try {
        fs.writeFileSync(path.join(dir, path.basename(file)), fs.readFileSync(file, "utf8"));
        const resolved = loadPackConfig();
        const records = collectContentIndex(dir, {
            contentPackage: resolved.contentPackage,
            manifest: entryContext(resolved),
            skipDirectories: [],
        });
        const record = records.find(
            (entry) => entry.shortcode === "aelwthlng" && entry.data?.words,
        );
        assert(record, "the content index publishes the Aelwythi language note");
        return record;
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
};

const note = indexedLanguage();
const words = note.data.words;
const { writing, samples } = note.data;
const forConcept = (id) => words.filter((word) => [word.concept ?? []].flat().includes(id));
const forms = (id) => forConcept(id).map(({ form }) => form);
const hash = (text) => createHash("sha256").update(text).digest("hex");

test("ordinary Aelwythi questions and courtesies state the addressee's number", () => {
    for (const [concept, form] of [
        ["question-polar", "Knoest dhau hìm."],
        ["question-why", "Hwerfór wiipest dhau."],
        ["question-how", "Hau ferest dhau."],
        ["question-how-many", "Hau meni ben dher."],
        ["question-to-whom", "Tuu huum spiikest dhau."],
        ["question-for-what-purpose", "Tuu hwòt end léibòrest dhau."],
        ["question-clarification", "Hwòt miinest dhau."],
        ["expression-please", "Ai prai dhii"],
        ["expression-thank-you", "Ai thàngk dhii"],
        ["expression-how-do-you-say", "Hau seist dhau dhìs ìn Eilwìthi."],
        ["expression-what-is-this-called", "Hwòt kaalest dhau dhìs."],
        ["expression-excuse-me", "Bai dhai liiv"],
    ])
        assert(forms(concept).includes(form), `${concept} needs the standard expression ${form}`);
    for (const word of [...forConcept("you-reference"), ...forConcept("your")])
        assert(!/respectful|honorific|with respect/i.test([word.gloss].flat().join(" ")));
    assert(
        words.some(({ form, gloss }) => form === "yii" && /plural/.test([gloss].flat().join(" "))),
    );
    assert(
        words.some(
            ({ form, gloss }) => form === "naat" && /nothing/.test([gloss].flat().join(" ")),
        ),
    );
});

test("declared finite forms support the prescribed present paradigms without modal plural endings", () => {
    const all = new Set(words.flatMap((word) => [word.form, ...(word.variants ?? [])]));
    // Derive every declared paradigm's usable forms from the note's declared paradigms.
    const rows = writing.paradigms;
    assert.equal(rows.length, 10, "the ordinary and named exceptional paradigms remain declared");
    for (const row of rows) {
        const { verb: headword, I, thou, heSheIt, plural } = row;
        const displayed = [I, thou, heSheIt, plural];
        const word = words.find(({ form }) => form === headword);
        assert(word, `${headword} needs an entry`);
        const declared = new Set([word.form, ...(word.variants ?? [])]);
        for (const form of displayed)
            assert(declared.has(form), `${form} needs a declared usable form`);
    }
    for (const form of [
        "spiikest",
        "spiiketh",
        "spiiken",
        "ben",
        "hàven",
        "duuen",
        "goen",
        "kòmen",
        "knoen",
        "meist",
    ])
        assert(all.has(form), `${form} is part of the prescribed standard`);
    for (const form of ["ar", "hàz", "dòz", "wìlen", "shàlen", "kànen", "meien"])
        assert(!all.has(form), `${form} conflicts with the prescribed present standard`);
});

/** The lines of the declared Aelwythi verse works in `samples`. */
const aelwythiVerseLines = ({ verse }) => verse.flatMap(({ lines }) => lines);

test("the illustrative sample words retain their reviewed form", () => {
    const proseSamples = samples.prose;
    assert.equal(proseSamples.length, 2);
    assert(proseSamples.every((line) => !/["“”]/.test(line)));
    // Exact sample spellings preserve words while applying the declared pause characters.
    // The enumerated punctuation bytes keep the reviewed words hash unchanged.
    const reviewed = [
        [
            true,
            "Hwìdhòr goest dhau streinjòr ànd hwòt kà́riest dhau ìn dhai pàk. Dhò fog laieth hevi on dhò waatòr ànd dhò geit ìz shòt er dark. Tàri wìdh òs dhìs nait ànd wii wìl àsk dhii naat mor.",
            "Whither goest thou, stranger, and what carriest thou in thy pack? The fog lieth heavy on the water, and the gate is shut ere dark. Tarry with us this night, and we will ask thee naught more.",
        ],
        [
            true,
            "Ò wùrd wòns gìvòn ìz ò ston leid ìn dhò waal. plòk ìt aut ànd dhò hol haus faaleth.",
            "A word once given is a stone laid in the wall: pluck it out, and the whole house falleth.",
        ],
        [false, "Dhò wùl ìz shorn dhò barli baund", "The wool is shorn, the barley bound,"],
        [false, "Dhò làst òv sò́mòres gold ìz graund", "The last of summer's gold is ground;"],
        [false, "Fìl hai dhò kòp ànd drìngk ìt diip", "Fill high the cup, and drink it deep,"],
        [false, "Ànd neim dhò ded nau fàst òslíip.", "And name the dead, now fast asleep."],
        [false, "Go softli dhau dhàt waakest leit", "Go softly, thou that walkest late,"],
        [false, "Ànd liiv dhain ofrìng àt dhò geit", "And leave thine offering at the gate;"],
        [false, "Huu wàcheth bai dhò krosìng waid", "Who watcheth by the crossing wide"],
        [false, "Wìl let dhò kùrtyòs pàs bìsáid.", "Will let the courteous pass beside."],
    ];
    const actual = samples.prose
        .map((line) => [true, line])
        .concat(aelwythiVerseLines(samples).map((line) => [false, line]));
    assert.deepEqual(
        actual,
        reviewed.map(([prose, current]) => [prose, current]),
    );
    let quoted = reviewed
        .map(([prose, _current, previous]) => (prose ? `> "${previous}"` : `> ${previous}`))
        .join("\n");
    for (const [current, previous] of [
        ["what carriest thou", "what dost thou carry"],
        ["naught more", "nothing more"],
        ["And name the dead, now fast asleep.", "And name the dead that lie asleep."],
        ["Who watcheth by the crossing wide", "Who watcheth where the roads divide"],
    ]) {
        assert(quoted.includes(current), `missing reviewed sample: ${current}`);
        quoted = quoted.replace(current, previous);
    }
    assert.equal(hash(quoted), "489e6aca669e0750a1259459e4edf229a30add3e65132630d13209e6533869c6");
});

test("auxiliary, modal and fixed impersonal examples keep their meaning and finite agreement", () => {
    const declared = writing.examples;
    for (const phrase of [
        "Wii hàven kòm",
        "wii hàven òweitìd",
        "dhei wìl kòm",
        "dhei mei entòr",
        "Kòm hìdhòr",
        "Entòr not",
        "wii bìliiven not",
        "dhei kòmen not",
        "Hàven yii siin hìm.",
        "Mithì́ngks wii hàven tàrid tuu long.",
        "Wii hàven biin weitìng for dhii sìns morn.",
        "Wii ben mùrchònts òv dhò north ànd hàven kòm hìdhòr tuu sel aur werz.",
        "Yii kànot entòr tìl morn.",
        "Wii kànot òbáid hiir longgòr.",
    ])
        assert(declared.includes(phrase), `missing meaningful example: ${phrase}`);
    const utterances = [
        ...declared,
        ...writing.worked.map(({ text }) => text),
        ...writing.conversation,
    ].join(" ");
    for (const phrase of [/hàven kòmen/i, /(?:wii|yii|dhei) (?:ar|hàv|duu|go|kòm|kno)\b/i])
        assert(!phrase.test(utterances), `a finite-only agreement regression: ${phrase}`);
    const all = new Set(words.flatMap((word) => [word.form, ...(word.variants ?? [])]));
    for (const [headword, singular] of [
        ["wìl", "wìlt"],
        ["shàl", "shàlt"],
        ["kàn", "kànst"],
        ["mei", "meist"],
        ["mait", "maitst"],
        ["wùd", "wùdst"],
        ["shùd", "shùdst"],
        ["aat", "aatest"],
    ]) {
        assert(
            words.some(({ form, variants }) => form === headword && variants?.includes(singular)),
            `${headword} needs its singular form`,
        );
        assert(!all.has(`${headword}en`), `${headword} cannot take a plural ending`);
    }
    for (const form of ["Mithì́ngks", "Misíimz", "Mii laiks", "Mii lìsts"])
        assert(words.some((word) => word.form === form && /fixed impersonal/.test(word.gloss)));
    assert(forConcept("cannot").every((word) => /unable/.test(word.gloss)));
    assert(forConcept("may-permission").every((word) => /permission/.test(word.gloss)));
    assert(forConcept("ought").every((word) => /moral duty/.test(word.gloss)));
    for (const word of words.filter(({ class: kind }) => kind === "call"))
        assert(!/\bdost thou\b|\b(?:don't|doesn't|can't|won't)\b/i.test(word.form), word.form);
});

test("performed verse takes its reading from the guide without lexical contractions", () => {
    // The charm's two-syllable readings are recorded as variants of the dictionary forms.
    const verse = aelwythiVerseLines(samples);
    assert.equal(verse.length, 8);
    for (const [form, charm] of [
        ["ófòrìng", "ofrìng"],
        ["kù́rtiòs", "kùrtyòs"],
    ]) {
        const word = words.find((entry) => entry.form === form);
        assert(word, `${form} remains in the vocabulary`);
        assert(word.variants.includes(charm), `${form} records its charm reading`);
        assert(
            verse.some((line) => line.split(/\s+/).includes(charm)),
            `the charm is written ${charm}`,
        );
        assert(!Object.hasOwn(word, "pronunciation"), `${form} has no reading override`);
        assert(
            !/\b(?:contract(?:ed|ion)?|two[- ]syllable)\b|OFF-ring|COUR-teous/i.test(
                word.note ?? "",
            ),
            `${form} has no contraction override`,
        );
    }
    // Only declared fields are scanned; derived body-heading metadata is excluded.
    const declared = JSON.stringify({ writing, samples, words });
    assert(!/eight-syllable|OFF-ring|COUR-teous/.test(declared));
});

test("the standard uses guide sounds and preserves authored lexical meanings", () => {
    const data = (file) => frontmatterOf(file).data;
    const sounds = data(notePath("doc-prnncthlrn")).sounds.letters;
    for (const [letters, ipa] of [
        ["a", "ɑ"],
        ["e", "ɛ"],
        ["i", "i"],
        ["o", "o"],
        ["u", "u"],
        ["y", "j"],
        ["ch", "tʃ"],
        ["sh", "ʃ"],
        ["th", "θ"],
        ["dh", "ð"],
    ])
        assert(
            sounds.some((row) => !row.tongue && row.letters.includes(letters) && row.ipa === ipa),
            `${letters} has its fixed coined sound`,
        );
    const encoding = data(notePath("doc-aelwsemaronenc"));
    assert.equal(encoding.language, "aelw");
    assert.equal(encoding.font, "semaron-kuriale");
    assert.equal(encoding.mappings["."], "POINT");
    assert.equal(encoding.mappings.k, "KALPEZA_MIN");
    for (const [letter, vowel] of [
        ["à", "ANKRON"],
        ["ì", "ILTHERA"],
        ["ò", "ORNETHE"],
        ["ù", "ULMERA"],
    ]) {
        assert.deepEqual(encoding.mappings[letter], [`${vowel}_MIN`, "SHORT"]);
        assert.deepEqual(encoding.mappings[letter.toUpperCase()], [`${vowel}_MAJ`, "SHORT"]);
    }
    assert(!Object.hasOwn(encoding, "map"));
    assert(words.every((word) => !Object.hasOwn(word, "native")));
    assert(
        !words.some((word) => /^Capitalized spelling of |^Recorded variant of /.test(word.gloss)),
    );
    for (const [form, gloss] of [
        ["ìgzà́kt", "require or demand"],
        ["kongkòr", "overcome or subdue"],
        ["skeptìk", "one who doubts"],
    ])
        assert(
            words.some((word) => word.form === form && word.gloss === gloss),
            form,
        );
});
