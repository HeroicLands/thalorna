/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The prose gate: each hard rule catches the fault it names and leaves its
 * exemptions alone, and the scope reader brings a note in for any change below
 * its frontmatter.
 */

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isEntry } from "./is-entry.mjs";
import { CONTENT_DIR } from "./note-index.mjs";
import { baseline, inScope, lintNote, main, syllables } from "./prose-lint.mjs";

const FM = "---\nshortcode: x\nname: {full: Test Note}\ntype: lore\n---\n\n";
const lint = (body, fm = FM) => lintNote(fm + body, "t.md").findings;
const rules = (body, fm) => lint(body, fm).map((f) => f.rule);
const filler = (n) => Array.from({ length: n }, () => "word").join(" ");

/** A temporary directory removed when the test ends. */
function tempDir(t, prefix) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    return dir;
}

test("long-sentence warns above 40 words and never fails the run", (t) => {
    assert.ok(!rules(`${filler(35)}.`).includes("long-sentence"));
    assert.ok(!rules(`${filler(40)}.`).includes("long-sentence"));
    const f = lint(`${filler(45)}.`).find((x) => x.rule === "long-sentence");
    assert.equal(f.severity, "warning");
    const dir = tempDir(t, "prose-long-");
    fs.mkdirSync(path.join(dir, "assets/content"), { recursive: true });
    fs.writeFileSync(
        path.join(dir, `${CONTENT_DIR}/n.md`),
        `${FM}${filler(45)}.
`,
    );
    execFileSync("git", ["init", "-q"], { cwd: dir });
    assert.equal(
        main(["--files", `${CONTENT_DIR}/n.md`], dir, () => {}),
        0,
    );
});

test("banned-phrase flags each phrase", () => {
    for (const p of [
        "a testament to",
        "woven into",
        "echoes of",
        "whispers of",
        "stands as",
        "steeped in",
    ]) {
        assert.ok(rules(`The hall ${p} the hills.`).includes("banned-phrase"), p);
    }
    assert.ok(!rules("The hall stands beside the hills.").includes("banned-phrase"));
    assert.ok(rules("The hall stands as a reminder of the war.").includes("banned-phrase"));
    assert.ok(!rules("The tower stands as it did, roofless.").includes("banned-phrase"));
});

test("archaic flags narration and spares quotes and Aelwythi text", () => {
    assert.ok(rules("The road runs thus to the pass.").includes("archaic"));
    assert.ok(rules("Whence came the grain is unknown.").includes("archaic"));
    assert.ok(!rules('The reeve said, "Ere dawn we ride." Then he left.').includes("archaic"));
    assert.ok(!rules("The word [nigh]{lang=aelw} names the gate.").includes("archaic"));
    assert.ok(!rules("::: {lang=aelw font=serif}\nBetwixt the stones.\n:::").includes("archaic"));
    assert.ok(!rules("The thusly named inn stands here.").includes("archaic"));
});

test("not-x-but-y flags the contrast frame and spares quoted speech", () => {
    assert.ok(rules("The tax is not just heavy, but ruinous.").includes("not-x-but-y"));
    assert.ok(rules("The inn is less a tavern than a shelter.").includes("not-x-but-y"));
    assert.ok(rules("The road is less of a road than of a ditch.").includes("not-x-but-y"));
    assert.ok(
        rules("The governor rules less like a lord than like a merchant.").includes("not-x-but-y"),
    );
    assert.ok(
        !rules('The reeve said, "It is not heavy, but ruinous." Nobody argued.').includes(
            "not-x-but-y",
        ),
    );
    assert.ok(
        !rules("The tax is heavy. The pass is less than a day long.").includes("not-x-but-y"),
    );
    assert.ok(rules("Not gold, but salt is the true wealth here.").includes("not-x-but-y"));
    assert.ok(rules("The tax is not only heavy but ruinous.").includes("not-x-but-y"));
    assert.ok(rules("It is not so much a town as a camp, but it grows.").includes("not-x-but-y"));
    assert.ok(rules("The well is not the deepest, but the oldest.").includes("not-x-but-y"));
    assert.ok(rules("The guards were not a garrison but a watch.").includes("not-x-but-y"));
    assert.ok(rules("It was not a bridge but a wall.").includes("not-x-but-y"));
    assert.ok(rules("The war was less as a conflict than as a feud.").includes("not-x-but-y"));
});

test("not-x-but-y spares plain comparatives and clauses joined by but", () => {
    for (const s of [
        "The north road is less dangerous than the coast road.",
        "A crossing is less likely than a siege.",
        "The valley gets less water than the coast.",
        "The grain ripens less evenly than the barley.",
        "The village harvested less this year than last.",
        "The herders eat less of the grain than the farmers do.",
        "She could not swim, but she crossed the ford anyway.",
        "The miller did not come, but his son did.",
        "Not every village keeps a shrine, but most do.",
        "Not all of the clans agree, but the eldest decide.",
        "It was not a large town, but it held the only bridge.",
        "The tribe was not his own, but he spoke for it.",
        "The guild is not the oldest in the city, but it is the richest.",
        "The river floods less in summer than in spring.",
        "The inn takes less of a toll than the bridge does.",
    ]) {
        assert.ok(!rules(s).includes("not-x-but-y"), s);
    }
});

test("em-dash flags a dash and spares a leading attribution", () => {
    assert.ok(rules("The inn—small and cold—sits here.").includes("em-dash"));
    assert.ok(rules("The inn -- small and cold -- sits here.").includes("em-dash"));
    assert.ok(!rules("> The road is long.\n> — Old saying").includes("em-dash"));
    assert.ok(!rules("— Old saying").includes("em-dash"));
    assert.ok(rules("> — Old saying—told twice").includes("em-dash"));
    assert.ok(rules("- — An item that opens with a dash").includes("em-dash"));
});

test("definition lines are read as prose", () => {
    const body = "[[place-x|Kord]]\n: A town on the river—small and cold. Thus it stays.\n";
    const found = rules(body);
    assert.ok(found.includes("em-dash"));
    assert.ok(found.includes("archaic"));
    assert.ok(
        rules("[[place-x|Kord]]\n: a town on the ford, and\n  thus it stays.\n").includes(
            "archaic",
        ),
    );
    assert.ok(
        !rules("## See Also\n\n[[place-x|Kord]]\n: the town on the ford\n").includes("em-dash"),
    );
    assert.ok(
        !rules("[[place-x|Kord]]\n: Kord, Valmar and Orsk share a market.\n").includes(
            "proper-nouns",
        ),
    );
    assert.ok(rules("## See Also\n\n[[place-x|Kord]]—the town on the ford\n").includes("em-dash"));
});

test("inverted flags each opening and spares ordinary ones", () => {
    for (const o of [
        "Long have",
        "Rare is",
        "Rare are",
        "Never has",
        "Seldom",
        "Gone are",
        "Little did",
        "Not since",
    ]) {
        assert.ok(rules(`${o} the miners left this place.`).includes("inverted"), o);
    }
    assert.ok(!rules("The miners left this place.").includes("inverted"));
});

test("verse blocks, tables, headings, code and comments are not read", () => {
    const body = [
        "# Heading—with a dash",
        "",
        "| a | b |",
        "| - | - |",
        "| thus—and | echoes of |",
        "",
        "::: {.verse form=epic lang=en work=saga}",
        "Thus ere the dawn—and whence/",
        "stands as the long wall.",
        ":::",
        "",
        "```",
        "ere—thus",
        "```",
        "",
        "<!-- ere thus—nigh -->",
        "",
        "> Thus the old verse ends/",
        "",
    ].join("\n");
    assert.deepEqual(lint(body), []);
});

test("inline code spans are not read", () => {
    assert.deepEqual(lint("Never write `temple—treasury`, `thus` or `a testament to` here."), []);
    assert.ok(rules("Never write `x` here—or there.").includes("em-dash"));
});

test("wikilink targets are not read, display text is", () => {
    assert.ok(!rules("The [[place-thus-ere|Gate]] stands.").includes("archaic"));
    assert.ok(rules("The [[place-gate|Thus Gate]] stands.").includes("archaic"));
});

test("literature notes are skipped", () => {
    const fm = "---\ntype: lore\nsubType: literature\n---\n\n";
    assert.deepEqual(lint("Thus ere the dawn—and whence.", fm), []);
});

test("warnings: avg-sentence, opener, yet, of-chain, proper-nouns, grade", () => {
    const long = `${filler(24)}. ${filler(24)}. ${filler(24)}.`;
    assert.ok(rules(long).includes("avg-sentence"));
    assert.ok(
        !rules("The road is short. The pass is high. The inn is old.").includes("avg-sentence"),
    );
    assert.ok(
        rules(
            "Beneath the tall grey hills of the far northern coast and the cold sea, the keep waits.",
        ).includes("opener"),
    );
    assert.ok(!rules("Beneath the hills, the keep waits.").includes("opener"));
    assert.ok(rules("The pass is hard, yet it is used.").includes("yet"));
    assert.ok(!rules("The yeti sleeps.").includes("yet"));
    assert.ok(rules("The hall of the lord of the guild of the north stands.").includes("of-chain"));
    assert.ok(
        !rules("The hall of the lord stands, and the guild of the north waits.").includes(
            "of-chain",
        ),
    );
    assert.ok(rules("The road reaches Kord and Valmar near Orsk.").includes("proper-nouns"));
    assert.ok(
        !rules("The road reaches Kord. The road reaches Kord again.").includes("proper-nouns"),
    );
    assert.ok(!rules("- Kord, Valmar and Orsk are towns.").includes("proper-nouns"));
    const hard = Array.from(
        { length: 20 },
        () =>
            "Administrative considerations notwithstanding, interdepartmental communications necessitate comprehensive documentation.",
    ).join(" ");
    assert.ok(rules(hard).includes("grade"));
    assert.ok(!rules("Administrative considerations necessitate documentation.").includes("grade"));
});

test("syllables follows the vowel-group heuristic", () => {
    assert.equal(syllables("cat"), 1);
    assert.equal(syllables("table"), 2);
    assert.equal(syllables("walked"), 1);
    assert.equal(syllables("information"), 4);
});

function repo(t) {
    const dir = tempDir(t, "prose-lint-");
    const run = (...a) => execFileSync("git", a, { cwd: dir, stdio: "pipe" });
    run("init", "-q", "-b", "main");
    run("config", "user.email", "t@example.org");
    run("config", "user.name", "t");
    fs.mkdirSync(path.join(dir, "assets/content"), { recursive: true });
    const note = (extra = "", tag = "a") =>
        `---\nshortcode: x\nname: {full: Test}\ntags: [${tag}]\n---\n\nThe road is short.\n${extra}\n| a | b |\n| - | - |\n| 1 | 2 |\n\n[[place-y|Orsk]]\n: the next town\n\nThe ford is shallow.\n`;
    const write = (name, text) => fs.writeFileSync(path.join(dir, "assets/content", name), text);
    for (const name of ["body.md", "front.md", "table.md", "definition.md", "deleted.md"])
        write(name, note());
    run("add", ".");
    run("commit", "-q", "-m", "base");
    run("checkout", "-q", "-b", "work");
    write("body.md", note("The pass is old, thus closed."));
    write("front.md", note("", "b"));
    write("table.md", note().replace("| 1 | 2 |", "| 3 | 4 |"));
    write("definition.md", note().replace(": the next town", ": the town past the ford"));
    write("deleted.md", note().replace("\nThe ford is shallow.\n", ""));
    run("add", ".");
    run("commit", "-q", "-m", "work");
    return dir;
}

test("scope: any change below the frontmatter brings a note in; a frontmatter change does not", (t) => {
    const dir = repo(t);
    const scope = inScope("main", dir);
    assert.deepEqual([...scope.keys()].sort(), [
        `${CONTENT_DIR}/body.md`,
        `${CONTENT_DIR}/definition.md`,
        `${CONTENT_DIR}/deleted.md`,
        `${CONTENT_DIR}/table.md`,
    ]);
    assert.equal(scope.get(`${CONTENT_DIR}/body.md`).line, 8);
    assert.equal(scope.get(`${CONTENT_DIR}/table.md`).line, 11);
    assert.equal(scope.get(`${CONTENT_DIR}/definition.md`).line, 14);
});

test("main reports the in-scope notes, fails on a hard rule, and honors --files", (t) => {
    const dir = repo(t);
    const lines = [];
    const status = main(["--base", "main"], dir, (l) => lines.push(l));
    assert.equal(status, 1);
    assert.ok(lines.some((l) => l.startsWith(`info scope ${CONTENT_DIR}/body.md body line 8`)));
    assert.ok(lines.some((l) => l.startsWith(`error archaic ${CONTENT_DIR}/body.md:8 `)));
    assert.ok(lines.at(-1).includes("4 notes in scope, 1 errors"));
    const clean = [];
    assert.equal(
        main(["--files", `${CONTENT_DIR}/front.md`], dir, (l) => clean.push(l)),
        0,
    );
    assert.ok(clean.at(-1).includes("1 notes in scope, 0 errors"));
});

test("--baseline counts every rule and never fails", (t) => {
    const dir = repo(t);
    const b = baseline(dir);
    assert.equal(b.checked, 5);
    assert.equal(b.rules.find((r) => r.rule === "archaic").hits, 1);
    const lines = [];
    assert.equal(
        main(["--baseline"], dir, (l) => lines.push(l)),
        0,
    );
    assert.ok(lines.some((l) => l === "baseline error archaic: 1 hits in 1 notes"));
});

test("--help prints every option and the exit codes; an unknown argument exits 1", () => {
    const lines = [];
    assert.equal(
        main(["--help"], process.cwd(), (l) => lines.push(l)),
        0,
    );
    const text = lines.join("\n");
    for (const o of ["--base", "--files", "--baseline", "--json", "--help", "Exit status"])
        assert.ok(text.includes(o), o);
    const bad = [];
    assert.equal(
        main(["--bogus"], process.cwd(), (l) => bad.push(l)),
        1,
    );
    assert.ok(bad[0].startsWith("prose-lint: unknown argument --bogus"));
});

test("the script runs when invoked through a symlinked path", (t) => {
    const dir = tempDir(t, "prose-link-");
    const script = fileURLToPath(new URL("./prose-lint.mjs", import.meta.url));
    const link = path.join(dir, "linked");
    fs.symlinkSync(path.dirname(script), link);
    const viaLink = path.join(link, "prose-lint.mjs");
    assert.ok(isEntry(viaLink, pathToFileURL(script).href));
    assert.ok(!isEntry(path.join(link, "prose-lint.test.mjs"), pathToFileURL(script).href));
    const result = spawnSync(process.execPath, [viaLink, "--help"], { encoding: "utf8" });
    assert.equal(result.status, 0);
    assert.ok(result.stdout.startsWith("Usage: node utils/prose-lint.mjs"));
});
