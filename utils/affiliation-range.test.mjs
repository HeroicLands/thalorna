/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import YAML from "yaml";
import { isGmNote } from "@heroiclands/package-build/engine/note-vocabulary";
import { check } from "./coverage-guard.mjs";
import { landsOf, loadRegistry, resolveRef, treeIndex } from "./outline-guard.mjs";

const base = loadRegistry();
const registry = {
    ...base,
    lands: { east: ["east"], west: ["west"] },
    archetypes: [],
};
const body = (shortcode, data = {}, type = "affiliation") => ({
    type,
    subType: type === "affiliation" ? "venture" : "region",
    shortcode,
    name: { full: shortcode },
    data,
});
function fixture(t, notes) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "affiliation-range-"));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(path.join(root, "assets/content"), { recursive: true });
    for (const note of [body("east", {}, "place"), body("west", {}, "place"), ...notes]) {
        fs.writeFileSync(
            path.join(root, "assets/content", `${note.type}-${note.shortcode}.md`),
            `---\n${YAML.stringify(note)}---\n`,
        );
    }
    const index = treeIndex(root);
    return {
        lands: (note) => landsOf(index, note, registry.lands),
        findings: () =>
            check({ root, registry }).findings.filter((f) =>
                f.rule.startsWith("coverage.affiliation-location-"),
            ),
    };
}

test("range resolves bare, typed and qualified place addresses across multiple lands", (t) => {
    const notes = [
        body("coast", { parents: ["east"] }, "place"),
        body("coast", { seat: "west" }),
        body("fleet", { seat: null, range: ["coast", "place-west", "thalorna-note-place-coast"] }),
    ];
    const f = fixture(t, notes);
    assert.deepEqual(f.lands(notes[2]), ["east", "west"]);
    assert.deepEqual(f.findings(), []);
});

test("seat takes priority over range while political parents keep their existing lands", (t) => {
    const seat = body("seated", { seat: "place-east", range: ["west"] });
    const child = body("child", { parents: ["seated"], range: ["west"] });
    const f = fixture(t, [seat, child]);
    assert.deepEqual(f.lands(seat), ["east"]);
    assert.deepEqual(f.lands(child), ["east", "west"]);
});

test("a polity's own seat row supplies its land, including a private location", (t) => {
    const polity = body("polity", {
        seat: { ref: "capital", secret: true },
        settlements: [{ shortcode: "capital", location: { ref: "east", secret: true } }],
    });
    polity.subType = "polity";
    const f = fixture(t, [polity]);
    assert.deepEqual(f.findings(), []);
});

test("political descendants inherit lands from a parent's seat row and private note seat", (t) => {
    const rowParent = body("rowparent", {
        seat: { ref: "capital", secret: true },
        settlements: [{ shortcode: "capital", location: { ref: "east", secret: true } }],
    });
    rowParent.subType = "polity";
    const noteParent = body("noteparent", { seat: { ref: "west", secret: true } });
    const rowChild = body("rowchild", { parents: ["rowparent"] });
    const noteChild = body("notechild", { parents: ["noteparent"] });
    const f = fixture(t, [rowParent, noteParent, rowChild, noteChild]);
    assert.deepEqual(f.lands(rowChild), ["east"]);
    assert.deepEqual(f.lands(noteChild), ["west"]);
});

test("seat rows must belong to the polity and reach a place; note seats still resolve", (t) => {
    const own = body("own", {
        seat: "unknown",
        settlements: [{ shortcode: "capital", location: "east" }],
    });
    const broken = body("broken", {
        seat: { ref: "hidden", secret: true },
        settlements: [{ shortcode: "hidden", location: "absent" }],
    });
    const landed = body("landed", {
        seat: "capital",
        settlements: [{ shortcode: "capital", location: "sea" }],
    });
    const noteSeat = body("note", { seat: { ref: "east", secret: true } });
    for (const note of [own, broken, landed, noteSeat]) note.subType = "polity";
    const findings = fixture(t, [
        body("sea", {}, "place"),
        own,
        broken,
        landed,
        noteSeat,
    ]).findings();
    assert.equal(findings.length, 3);
    assert.equal(
        findings.filter((f) => f.rule === "coverage.affiliation-location-unresolved").length,
        2,
    );
    assert.equal(findings.filter((f) => f.rule === "coverage.affiliation-location-land").length, 1);
    assert.ok(findings.every((f) => !f.message.includes("hidden")));
});

test("a nonempty wrong-type seat never falls back to range", (t) => {
    const note = body("fleet", { seat: "affiliation-east", range: ["west"] });
    const f = fixture(t, [body("east", { seat: "east" }), note]);
    assert.deepEqual(f.lands(note), []);
    assert.match(f.findings()[0].message, /seat.*place/);
    assert.equal(f.findings()[0].rule, "coverage.affiliation-location-unresolved");
});

test("range does not follow wrong-type addresses or change another type's range", (t) => {
    const notes = [
        body("fleet", { range: ["affiliation-east", "place-absent"] }),
        body("ranger", { range: ["east"] }, "being"),
        body("island", { range: ["east"] }, "place"),
        body("east", { seat: "east" }),
    ];
    const f = fixture(t, notes);
    for (const note of notes.slice(0, 3)) assert.deepEqual(f.lands(note), []);
    assert.equal(f.findings().length, 2);
    assert.ok(f.findings().every((finding) => finding.file.endsWith("affiliation-fleet.md")));
});

test("range traversal remains cycle-safe and follows all branches", (t) => {
    const notes = [
        body("loop", { parents: ["loop", "place-coast"], range: ["west"] }),
        body("coast", { parents: ["inlet", "east"] }, "place"),
        body("inlet", { parents: ["coast"] }, "place"),
    ];
    assert.deepEqual(fixture(t, notes).lands(notes[0]), ["east", "west"]);
});

test("missing and empty ranges are findings even when parents supply a land", (t) => {
    const notes = [
        body("missing", { seat: null }),
        body("empty", { seat: "", range: [] }),
        body("null", { range: null }),
        body("scalar", { range: "east" }),
        body("child", { parents: ["place-east"] }),
        body("western", { parents: ["place-west"] }),
    ];
    const found = fixture(t, notes).findings();
    const inLand = ["affiliation-child.md", "affiliation-western.md"];
    const landed = (f) => inLand.some((file) => f.file.endsWith(file));
    assert.equal(found.length, notes.length);
    assert.ok(found.filter(landed).every((f) => f.severity === "error"));
    assert.equal(found.filter(landed).length, inLand.length);
    assert.ok(found.filter((f) => !landed(f)).every((f) => f.severity === "warning"));
    assert.ok(found.every((f) => /nonempty.*range/.test(f.message)));
    assert.ok(found.every((f) => f.rule === "coverage.affiliation-location-required"));
});

test("valid ranges without a registered land remain visible as warnings", (t) => {
    const notes = [body("sea", {}, "place"), body("fleet", { range: ["sea"] })];
    const f = fixture(t, notes);
    assert.deepEqual(f.lands(notes[1]), []);
    assert.equal(f.findings().length, 1);
    assert.equal(f.findings()[0].severity, "warning");
    assert.match(f.findings()[0].message, /registered land/);
    assert.equal(f.findings()[0].rule, "coverage.affiliation-location-land");
});

const sourceIndex = treeIndex();
const sourceCoverage = check();

test("every source affiliation without a seat or range has a coverage finding", () => {
    const missing = [...sourceIndex.frontmatter].filter(
        ([, fm]) => fm.type === "affiliation" && !fm.data?.seat && !fm.data?.range?.length,
    );
    assert.ok(missing.length, "the source has seatless affiliations to exercise the guard");
    for (const [file, fm] of missing) {
        const finding = sourceCoverage.findings.find(
            (f) => f.file === file && f.rule === "coverage.affiliation-location-required",
        );
        assert.ok(finding, `${fm.type}-${fm.shortcode}: missing geographic activity is unreported`);
        const inLand = landsOf(sourceIndex, fm, base.lands).length > 0;
        assert.equal(finding.severity, inLand ? "error" : "warning", file);
    }
});

test("source ranges are nonempty place references and every unresolved land is reported", () => {
    const ranged = [...sourceIndex.frontmatter].filter(
        ([, fm]) => fm.type === "affiliation" && Object.hasOwn(fm.data ?? {}, "range"),
    );
    assert.ok(ranged.length, "the source needs geographic activity for its seatless bodies");
    for (const [file, fm] of ranged) {
        assert.ok(Array.isArray(fm.data.range) && fm.data.range.length, file);
        for (const value of fm.data.range) {
            const place = resolveRef(sourceIndex, value, ["place"]);
            assert.ok(place, `${file}: ${value} is not a place`);
            assert.ok(!isGmNote(place), `${file}: private range`);
        }
        const findings = sourceCoverage.findings.filter(
            (f) => f.file === file && f.rule.startsWith("coverage.affiliation-location-"),
        );
        assert.equal(findings.length, landsOf(sourceIndex, fm, base.lands).length ? 0 : 1, file);
    }
});
