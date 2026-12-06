/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */
import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { respellWord, respellText, scopedEdits, migrationReport } from "./aelwythi-respell.mjs";
import { CONTENT_DIR, notePath } from "./note-index.mjs";

test("approved respelling is deterministic and preserves case and ch/qu", () => {
    for (const [before, after] of [
        ["silence", "sailòns"],
        ["scent", "sent"],
        ["science", "siense"],
        ["pack", "pàk"],
        ["pluck", "plòk"],
        ["cold", "kold"],
        ["exact", "ìgzà́kt"],
        ["exist", "egzist"],
        ["courteous", "kù́rtiòs"],
        ["Courteous", "Kù́rtiòs"],
        ["conquer", "kongkòr"],
        ["offering", "ófòrìng"],
        ["box", "boks"],
        ["Xen", "Zen"],
        ["xen", "zen"],
        ["Blackkiln", "Blakkiln"],
        ["quench", "quench"],
        ["Church", "Church"],
        ["Scent", "Sent"],
        ["SCENT", "SENT"],
        ["EXACT", "ÌGZÀ́KT"],
    ])
        assert.equal(respellWord(before), after, before);
    assert.equal(respellText("Exact scent; silence, pack!"), "Ìgzà́kt sent; sailòns, pàk!");
    assert.equal(
        respellText(respellText("scenic, exact, quench")),
        respellText("scenic, exact, quench"),
    );
});

test("tagged edits preserve English prose, attributes and link addresses", () => {
    const source =
        "English pack [pack]{lang=en}\n[pack [cold]{lang=en} [scent]{.emph}]{lang=aelw}\n[[place-pack|Pack]]{lang=aelw}\n::: {lang=aelw font=serif}\npluck [church](/English-cold/)\n:::\n";
    const edits = scopedEdits(source).filter(({ form, replacement }) => form !== replacement);
    assert.deepEqual(
        edits.map(({ form, replacement }) => [form, replacement]),
        [
            ["pack", "pàk"],
            ["scent", "sent"],
            ["Pack", "Pàk"],
            ["pluck", "plòk"],
        ],
    );
    let changed = source;
    for (const edit of [...edits].reverse())
        changed = changed.slice(0, edit.from) + edit.replacement + changed.slice(edit.to);
    assert(changed.startsWith("English pack [pack]{lang=en}"));
    assert(changed.includes("[cold]{lang=en}"));
    assert(changed.includes("[[place-pack|Pàk]]{lang=aelw}"));
    assert(changed.includes("(/English-cold/)"));
    assert(changed.includes("font=serif"));
});

test("the owner's whole-word sceptic exception preserves every letter's case", () => {
    for (const [before, after] of [
        ["sceptic", "skeptìk"],
        ["Sceptic", "Skeptìk"],
        ["SCEPTIC", "SKEPTÌK"],
        ["sCePtIc", "sKePtÌk"],
    ])
        assert.equal(respellWord(before), after);
    assert.equal(respellWord("sceptical"), "skeptikal");
});

test("encoding-only spans and fences select Aelwythi without changing other languages", () => {
    const source = [
        "English sceptic [pack]{lang=en}",
        "[sceptic [cold]{lang=en} [pack]{enc=foreign}]{enc=aelwsemaronenc}",
        "[Pack]{enc=doc-aelwsemaronenc}",
        "[[place-pack|Pack]]{enc=thalorna-note-doc-aelwsemaronenc}",
        "[pack]{enc=foreign-note-doc-aelwsemaronenc}",
        "::: {.verse enc=thalorna-note-doc-aelwsemaronenc}",
        "pluck [cold]{lang=en}",
        ":::",
        "::: {.verse enc=foreign}",
        "pack",
        ":::",
        "::: {enc=doc-aelwsemaronenc}",
        "pack",
        "::: {enc=foreign}",
        "cold",
        ":::",
        ":::",
        "```scroll {enc=aelwsemaronenc chars=4}",
        "exact",
        "```",
    ].join("\n");
    const edits = scopedEdits(source).filter((edit) => edit.form !== edit.replacement);
    assert.deepEqual(
        edits.map(({ form, replacement }) => [form, replacement]),
        [
            ["sceptic", "skeptìk"],
            ["Pack", "Pàk"],
            ["Pack", "Pàk"],
            ["pluck", "plòk"],
            ["pack", "pàk"],
            ["exact", "ìgzà́kt"],
        ],
    );
    for (const edit of edits) assert.equal(source.slice(edit.from, edit.to), edit.form);
});

test("migration reports include files whose only language selector is an Aelwythi encoding", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "aelwythi-enc-report-"));
    try {
        const content = path.join(root, CONTENT_DIR);
        fs.mkdirSync(path.join(content, "Languages"), { recursive: true });
        fs.copyFileSync(
            path.resolve(notePath("skill-aelwthlng")),
            path.join(content, "Languages", "Language.md"),
        );
        fs.writeFileSync(
            path.join(content, "Enc.md"),
            "[Sceptic]{enc=doc-aelwsemaronenc}\n::: {.verse enc=aelwsemaronenc}\npack\n:::\n",
        );
        fs.writeFileSync(path.join(content, "Foreign.md"), "[Exact]{lang=en} [pack]{enc=foreign}");
        const relative = (name) =>
            path.relative(root, path.join(content, name)).split(path.sep).join("/");
        const report = migrationReport(root);
        const occurrences = report.collisions.flatMap((group) =>
            group.originals.flatMap((original) => original.occurrences),
        );
        assert(occurrences.some((row) => row.file === relative("Enc.md") && row.form === "pack"));
        assert(!occurrences.some((row) => row.file === relative("Foreign.md")));
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test("possessives, elisions and compounds follow the owner's unambiguous spellings", () => {
    for (const [source, target] of [
        ["king's", "kìnges"],
        ["KING'S", "KÌNGES"],
        ["lovers'", "loverses"],
        ["stone's", "stones"],
        ["knife's", "knaifes"],
        ["o'er", "or"],
        ["'tis", "tis"],
        ["kandle-light", "kà́ndòllait"],
        ["sweet-smelling", "swiit smelìng"],
        ["full-fed", "fùl fed"],
        ["Sweet-Smelling", "Swiit Smelìng"],
    ])
        assert.equal(respellWord(source), target, source);
    const source =
        "English king's [king's]{lang=en} [king's lovers' o'er kandle-light]{enc=aelwsemaronenc}";
    const edits = scopedEdits(source).filter((entry) => entry.form !== entry.replacement);
    assert.deepEqual(
        edits.map(({ form, replacement }) => [form, replacement]),
        [
            ["king's", "kìnges"],
            ["lovers'", "loverses"],
            ["o'er", "or"],
            ["kandle-light", "kà́ndòllait"],
        ],
    );
});

test("a retired phrase written with spaces takes the language note's current phrase", () => {
    for (const [source, target] of [
        ["sweet smelling", "swiit smelìng"],
        ["Sweet  Smelling", "Swiit  Smelìng"],
        ["SWEET SMELLING", "SWIIT SMELÌNG"],
        ["the sweet smelling herb", "the swiit smelìng herb"],
        ["sweet, smelling", "swiit, smelling"],
        ["sweet\nsmelling", "swiit\nsmelling"],
    ])
        assert.equal(respellText(source), target, source);
    const source = [
        "English sweet smelling [sweet smelling]{lang=en}",
        "[sweet smelling]{lang=aelw} [sweet `smelling`]{lang=aelw}",
        "[sweet [smelling]{lang=en}]{lang=aelw}",
        "::: {enc=aelwsemaronenc}",
        "Sweet smelling [herb](/sweet-smelling/)",
        ":::",
        "",
    ].join("\n");
    const edits = scopedEdits(source).filter((entry) => entry.form !== entry.replacement);
    assert.deepEqual(
        edits.map(({ form, replacement }) => [form, replacement]),
        [
            ["sweet smelling", "swiit smelìng"],
            ["sweet", "swiit"],
            ["sweet", "swiit"],
            ["Sweet smelling", "Swiit smelìng"],
        ],
    );
    let changed = source;
    for (const edit of [...edits].reverse())
        changed = changed.slice(0, edit.from) + edit.replacement + changed.slice(edit.to);
    assert(changed.startsWith("English sweet smelling [sweet smelling]{lang=en}"));
    assert(changed.includes("[swiit `smelling`]{lang=aelw}"));
    assert(changed.includes("[swiit [smelling]{lang=en}]{lang=aelw}"));
    assert(changed.includes("(/sweet-smelling/)"));
});
