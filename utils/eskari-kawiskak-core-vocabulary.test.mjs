/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import test from "node:test";
import YAML from "yaml";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { parseWordClass, WORD_CLASS_BASES } from "@heroiclands/package-build/engine/word-classes";
import { notePath } from "./note-index.mjs";

const read = (file) => YAML.parse(splitFrontmatter(fs.readFileSync(file, "utf8")).yaml);
const inventory = read(notePath("doc-coreconcepts"));
const eligible = new Set(WORD_CLASS_BASES.filter((x) => x.glossary).map((x) => x.token));
const ids = (w) => [w.concept ?? []].flat();

// A digest of each tongue's word list: form, class, gloss and concept of every word, in order.
// A change to any of them fails the digest test; after a deliberate edit, replace the digest below.
const digestOf = (words) =>
    crypto
        .createHash("sha256")
        .update(
            JSON.stringify(words.map((w) => [w.form, w.class, w.gloss, ids(w), w.built ?? null])),
        )
        .digest("hex");
const digests = {
    "skill-eskarilng": "9ba276c8da9b97ebd820ca9fea1bd2c01618870356b998da4c91bdc5f4d7e6d8",
    "skill-kawiskaklng": "d0545d7bc220b2ac0cd30a14570682702cff74e30ddbacefb4203ac9a4428b54",
};

// What each tongue's note says of its words, as a pattern a bare form must fit.
const palettes = {
    "skill-eskarilng": (bare) => {
        assert(!/[cfhjqvwxy]/u.test(bare), "a letter the tongue leaves out");
        assert(!/^r/u.test(bare), "opens on r");
        assert(/(?:[aeiou]|n|r|z|ts)$/u.test(bare), "closes on a sound the tongue never closes on");
        assert(!/[aeiou]{2}/u.test(bare.replace(/ai|oi/gu, "x")), "two vowels side by side");
        assert(
            !/(?:^|[aeiou])rr(?![aeiou])/u.test(bare) && !/[^aeiou]rr/u.test(bare),
            "rr outside two vowels",
        );
        const stripped = bare.replace(/ts/gu, "T").replace(/rr/gu, "R");
        assert(!/[^aeiouTR]{3}/u.test(stripped), "three consonants together");
        assert(!/^[^aeiouTR]{2}/u.test(stripped), "opens on two consonants");
    },
    "skill-kawiskaklng": (bare) => {
        assert(/^[ahikmnopstwy]+$/u.test(bare), "a letter the tongue leaves out");
        assert(!/[aio]{2}/u.test(bare), "two vowels side by side");
        assert(/(?:[aio]|k|n|sk|hk)$/u.test(bare), "closes on a sound the tongue never closes on");
        assert(!/^(?:[^aio]{2})/u.test(bare), "opens on two consonants");
        const pairs = bare.match(/[^aio]{2,}/gu) ?? [];
        for (const pair of pairs)
            assert(["hk", "ht", "hp", "sk", "st", "sp", "kw"].includes(pair), `the pair ${pair}`);
        assert(!/h(?![ktp])/u.test(bare.replace(/hk$/u, "k")), "a breath outside its pairs");
    },
};

for (const [address, palette] of Object.entries(palettes)) {
    const language = read(notePath(address));
    const name = language.name.full.replace(" Language", "");
    const words = language.data.words;

    test(`${name} expresses every core concept with an ordinary word or phrase`, () => {
        const inventoryIds = new Set(inventory.data.concepts.map((x) => x.id));
        const covered = new Set(
            words.filter((w) => eligible.has(parseWordClass(w.class).base)).flatMap(ids),
        );
        const missing = [...inventoryIds].filter((id) => !covered.has(id));
        assert.deepEqual(missing, [], `${missing.length} concepts lack a word`);
        for (const w of words)
            for (const id of ids(w)) assert(inventoryIds.has(id), `${w.form}: ${id}`);
    });

    test(`${name} words keep the palette: lowercase, no sound the tongue leaves out`, () => {
        const roman = new Set(language.data.roman);
        for (const { form } of words)
            for (const part of form.split(" ")) {
                const bare = part.replace(/^-|-$/g, "");
                for (const char of bare) assert(roman.has(char), `${form}: ${char}`);
                try {
                    palette(bare);
                } catch (error) {
                    assert.fail(`${form}: ${error.message}`);
                }
            }
    });

    test(`${name} keeps the word list recorded when it was last reviewed`, () => {
        assert.equal(
            digestOf(words),
            digests[address],
            `${name}: the word list changed; update the digest after review`,
        );
    });

    test(`${name} states each form once`, () => {
        const seen = new Set();
        for (const { form } of words) {
            assert(!seen.has(form), form);
            seen.add(form);
        }
    });

    test(`${name} keeps every name element as a word`, () => {
        const forms = new Set(words.map((w) => w.form));
        for (const element of language.data.elements ?? []) {
            if (element.form.startsWith("-")) continue;
            assert(forms.has(element.form), element.form);
        }
    });
}
