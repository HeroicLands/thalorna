/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import yaml from "yaml";
import { CONTENT_DIR } from "./note-index.mjs";

const workflow = yaml.parse(fs.readFileSync(".gitea/workflows/lint.yml", "utf8"));
const step = (job, name) => workflow.jobs[job].steps.find((entry) => entry.name === name);

test("required statuses aggregate every independent check", () => {
    assert.equal(workflow.jobs.lint.name, "Content, prose, and registry checks");
    assert.equal(workflow.jobs.build.name, "Content pack compile");
    assert.deepEqual(workflow.jobs.lint.needs, ["gate", "format", "guards", "fonts", "build"]);
    assert.equal(workflow.jobs.lint.if, "${{ !cancelled() }}");
    const run = step("lint", "Every check passed").run;
    const aggregate = (full, gate, format, guards, fonts, build) =>
        spawnSync("bash", ["-e", "-c", run], {
            env: {
                ...process.env,
                FULL: full,
                GATE: gate,
                FORMAT: format,
                GUARDS: guards,
                FONTS: fonts,
                BUILD: build,
            },
        }).status;
    // A pull request treats a job skipped because it was not required as passed.
    assert.equal(aggregate("false", "success", "success", "skipped", "skipped", "skipped"), 0);
    assert.equal(aggregate("false", "success", "success", "skipped", "success", "skipped"), 0);
    assert.equal(aggregate("false", "success", "success", "skipped", "failure", "skipped"), 1);
    assert.equal(aggregate("false", "success", "success", "success", "success", "failure"), 1);
    assert.equal(aggregate("false", "success", "success", "cancelled", "skipped", "skipped"), 1);
    assert.equal(aggregate("false", "success", "failure", "skipped", "skipped", "skipped"), 1);
    // A full run needs guards, build and fonts to have succeeded.
    assert.equal(aggregate("true", "success", "success", "success", "success", "success"), 0);
    for (const index of [0, 1, 2])
        for (const result of ["skipped", "failure", "cancelled"]) {
            const results = ["success", "success", "success"];
            results[index] = result;
            assert.equal(aggregate("true", "success", "success", ...results), 1);
        }
});

test("the gate publishes the full, guards and fonts decisions and the long jobs follow them", () => {
    assert.deepEqual(Object.keys(workflow.on).sort(), [
        "pull_request",
        "push",
        "schedule",
        "workflow_dispatch",
    ]);
    assert.equal(workflow.on.schedule[0].cron, "0 9 * * *");
    assert.equal(workflow.jobs.gate.outputs.full, "${{ steps.scope.outputs.full }}");
    assert.equal(workflow.jobs.gate.outputs.fonts, "${{ steps.scope.outputs.fonts }}");
    assert.equal(workflow.jobs.gate.outputs.guards, "${{ steps.scope.outputs.guards }}");
    const ready = "needs.gate.outputs.ready == 'true'";
    assert.equal(
        workflow.jobs.guards.if,
        `\${{ ${ready} && needs.gate.outputs.guards == 'true' }}`,
    );
    assert.equal(workflow.jobs.build.if, `\${{ ${ready} && needs.gate.outputs.full == 'true' }}`);
    assert.equal(workflow.jobs.fonts.if, `\${{ ${ready} && needs.gate.outputs.fonts == 'true' }}`);
    assert.equal(workflow.jobs.format.needs, undefined);
    assert.equal(workflow.jobs.format.if, undefined);
});

function gateScope(t, event, { files = {}, change } = {}) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lint-scope-"));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const git = (...args) => spawnSync("git", args, { cwd: dir, encoding: "utf8" }).stdout.trim();
    const write = (name, text) => {
        fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
        fs.writeFileSync(path.join(dir, name), text);
    };
    git("init", "-q", "-b", "main");
    git("config", "user.email", "ci@example.org");
    git("config", "user.name", "ci");
    for (const [name, text] of Object.entries(files)) write(name, text);
    write("README.md", "base\n");
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    git("update-ref", "refs/remotes/origin/main", "HEAD");
    git("checkout", "-q", "-b", "topic");
    change?.({ write, git, dir });
    git("add", "-A");
    git("commit", "-q", "-m", "change", "--allow-empty");
    const out = path.join(dir, "output");
    fs.writeFileSync(out, "");
    const run = step("gate", "Decide which long checks run").run;
    const result = spawnSync("bash", ["-e", "-c", run], {
        cwd: dir,
        encoding: "utf8",
        env: {
            ...process.env,
            EVENT: event,
            BASE_REF: "main",
            RUNNER_TEMP: dir,
            GITHUB_OUTPUT: out,
        },
    });
    assert.equal(result.status, 0, result.stderr);
    return Object.fromEntries(
        fs
            .readFileSync(out, "utf8")
            .split("\n")
            .filter(Boolean)
            .map((line) => line.split("=")),
    );
}

const language = "---\ntype: skill\nsubType: language\nshortcode: x\n---\nbody\n";
const encoding = "---\ntype: doc\nshortcode: e\ndata:\n  mappings: []\n  rules: []\n---\n";
const plain = "---\ntype: person\nshortcode: p\n---\nbody\n";

test("a push, a nightly run and a manual run run every long check", (t) => {
    for (const event of ["push", "schedule", "workflow_dispatch"])
        assert.deepEqual(
            gateScope(t, event),
            { full: "true", guards: "true", fonts: "true" },
            event,
        );
});

test("a pull request runs the font guards only when a file they read changes", (t) => {
    const pull = (options) => gateScope(t, "pull_request", options);
    assert.deepEqual(pull(), { full: "false", guards: "false", fonts: "false" });
    assert.equal(
        pull({ change: ({ write }) => write(`${CONTENT_DIR}/a/Person.md`, plain) }).fonts,
        "false",
    );
    for (const file of ["utils/font-lexicon-guard.py", "package-lock.json", "utils/note-index.mjs"])
        assert.equal(pull({ change: ({ write }) => write(file, "x\n") }).fonts, "true", file);
    assert.equal(
        pull({ change: ({ write }) => write(`${CONTENT_DIR}/a/Language.md`, language) }).fonts,
        "true",
    );
    assert.equal(
        pull({ change: ({ write }) => write(`${CONTENT_DIR}/a/Encoding.md`, encoding) }).fonts,
        "true",
    );
    assert.equal(pull().full, "false");
});

test("a pull request runs the coverage lint and utility tests only when their inputs change", (t) => {
    const pull = (options) => gateScope(t, "pull_request", options).guards;
    assert.equal(pull(), "false");
    assert.equal(
        pull({ change: ({ write }) => write(`${CONTENT_DIR}/a/Person.md`, plain) }),
        "false",
    );
    for (const file of [
        "utils/x.mjs",
        "utils/outline-registry.yaml",
        "package-build.config.yaml",
        "package.json",
        ".gitea/workflows/lint.yml",
    ])
        assert.equal(pull({ change: ({ write }) => write(file, "x\n") }), "true", file);
    // A font input sorts before the utils/ file, so the scan continues past fonts=true.
    const both = gateScope(t, "pull_request", {
        change: ({ write }) => {
            write("package-lock.json", "x\n");
            write("utils/x.mjs", "x\n");
        },
    });
    assert.deepEqual(both, { full: "false", guards: "true", fonts: "true" });
});

test("a deleted, renamed or retyped language or encoding note counts for the font guards", (t) => {
    const files = {
        [`${CONTENT_DIR}/a/Language.md`]: language,
        [`${CONTENT_DIR}/a/Encoding.md`]: encoding,
        [`${CONTENT_DIR}/a/Person.md`]: plain,
    };
    const pull = (change) => gateScope(t, "pull_request", { files, change }).fonts;
    assert.equal(
        pull(({ dir }) => fs.rmSync(path.join(dir, `${CONTENT_DIR}/a/Language.md`))),
        "true",
    );
    assert.equal(
        pull(({ dir }) => fs.rmSync(path.join(dir, `${CONTENT_DIR}/a/Encoding.md`))),
        "true",
    );
    assert.equal(
        pull(({ git }) => git("mv", `${CONTENT_DIR}/a/Language.md`, `${CONTENT_DIR}/a/Renamed.md`)),
        "true",
    );
    assert.equal(
        pull(({ write }) => write(`${CONTENT_DIR}/a/Language.md`, plain)),
        "true",
    );
    assert.equal(
        pull(({ dir }) => fs.rmSync(path.join(dir, `${CONTENT_DIR}/a/Person.md`))),
        "false",
    );
    assert.equal(
        pull(({ git }) => git("mv", `${CONTENT_DIR}/a/Person.md`, `${CONTENT_DIR}/a/Moved.md`)),
        "false",
    );
});

test("build retains standalone commands and shares one published index with Veldikko", () => {
    const { scripts } = JSON.parse(fs.readFileSync("package.json", "utf8"));
    assert.equal(
        scripts["build:db"],
        "npm run build:browser && npm run build:deps && package-build content build --calendaria-version 1.4.2",
    );
    for (const command of [
        "build:content-index",
        "build:calendars",
        "build:assets",
        "build:content",
    ])
        assert.ok(scripts[command]);
    assert.ok(step("build", "Veldikko"));
    assert.ok(!step("fonts", "Veldikko"));
    assert.equal(
        step("build", "Veldikko").if,
        "${{ !cancelled() && steps.publication_reset.outcome == 'success' }}",
    );
    assert.equal(step("build", "Clear content publication").id, "publication_reset");
    for (const name of ["Compile the content packs", "Veldikko"])
        assert.notEqual(step("build", name)["continue-on-error"], true);
    assert.ok(
        workflow.jobs.build.steps.indexOf(step("build", "Clear content publication")) <
            workflow.jobs.build.steps.indexOf(step("build", "Install dependencies")),
    );
    assert.ok(
        workflow.jobs.build.steps.indexOf(step("build", "Compile the content packs")) <
            workflow.jobs.build.steps.indexOf(step("build", "Veldikko")),
    );
});

test("the glossary guards read the index the build publishes and run strict", () => {
    for (const [name, guard] of [
        ["Glossary roman guard", "glossary-roman"],
        ["Glossary explained guard", "glossary-explained"],
    ]) {
        const glossary = step("build", name);
        assert.ok(glossary);
        assert.equal(glossary.if, step("build", "Veldikko").if);
        assert.ok(
            workflow.jobs.build.steps.indexOf(step("build", "Compile the content packs")) <
                workflow.jobs.build.steps.indexOf(glossary),
        );
        assert.match(glossary.run, /\.publication-ready/);
        assert.match(
            glossary.run,
            new RegExp(
                `node utils/${guard}\\.mjs --index build/content-index/thalorna-metadata\\.jsonl --strict(?:\\n|$)`,
            ),
        );
    }
});

test("native geometry pins one font revision while language guards use installed encoders", () => {
    assert.match(workflow.env.FONTS_REVISION, /^[a-f0-9]{40}$/);
    const fetch = step("fonts", "Fetch the fonts").run;
    assert.match(fetch, /fetch.*\"\$FONTS_REVISION\"/);
    assert.match(fetch, /checkout.*FETCH_HEAD/);
    assert.equal(workflow.jobs.build.needs, "gate");
    assert.equal(workflow.jobs.fonts.needs, "gate");
    assert.match(step("fonts", "Install Thalorna dependencies").run, /npm ci/);
    assert.doesNotMatch(step("build", "Veldikko").run, /npm ci|git .*fetch|--fonts/);
    const release = step("fonts", "Fetch the pinned fonts release");
    assert.match(release.run, /node utils\/font-pin\.mjs/);
    assert.match(release.run, /FONTS_DIR=.*GITHUB_ENV/);
    assert.match(release.run, /::error/);
    const guardsRelease = step("guards", "Fetch the pinned fonts release");
    assert.match(guardsRelease.run, /node utils\/font-pin\.mjs/);
    assert.ok(
        workflow.jobs.guards.steps.indexOf(guardsRelease) <
            workflow.jobs.guards.steps.indexOf(step("guards", "Run the utility tests")),
    );
    for (const job of ["fonts", "guards"])
        for (const entry of workflow.jobs[job].steps)
            assert.doesNotMatch(entry.run ?? "", /deps fetch|build:deps|@heroiclands\/fonts/);
    const geometry = workflow.jobs.fonts.steps.filter((entry) =>
        /native fixtures and geometry$/.test(entry.name ?? ""),
    );
    assert.equal(geometry.length, 8);
    for (const entry of geometry) {
        assert.ok(
            workflow.jobs.fonts.steps.indexOf(release) < workflow.jobs.fonts.steps.indexOf(entry),
        );
        assert.match(entry.run, /--font \"?\$FONTS_DIR\/fonts\//);
        assert.doesNotMatch(entry.run, /--note|--map-note/);
    }
    const forms = step("fonts", "Shape every lexicon form through its encoding document").run;
    assert.match(forms, /node utils\/font-lexicon-inputs.mjs/);
    assert.match(forms, /utils\/font-lexicon-guard.py.*--input/s);
});

test("Veldikko refuses absent publication, clears stale output, and runs after a later build failure", (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lint-publication-"));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const marker = path.join(dir, "build/content-index/.publication-ready");
    fs.mkdirSync(path.dirname(marker), { recursive: true });
    fs.writeFileSync(marker, "stale");
    const cleared = spawnSync(
        "bash",
        ["-e", "-c", step("build", "Clear content publication").run],
        { cwd: dir },
    );
    assert.equal(cleared.status, 0);
    assert.ok(!fs.existsSync(marker));
    const bin = path.join(dir, "bin");
    fs.mkdirSync(bin);
    for (const tool of ["git", "node"])
        fs.writeFileSync(
            path.join(bin, tool),
            '#!/bin/sh\nprintf "%s\\n" "$0 $*" >> "$RUNNER_TEMP/calls"\n',
            { mode: 0o755 },
        );
    const run = () =>
        spawnSync("bash", ["-e", "-c", step("build", "Veldikko").run], {
            cwd: dir,
            encoding: "utf8",
            env: {
                ...process.env,
                RUNNER_TEMP: dir,
                FONTS_REVISION: workflow.env.FONTS_REVISION,
                PATH: `${bin}:${process.env.PATH}`,
            },
        });
    const absent = run();
    assert.equal(absent.status, 1);
    assert.match(absent.stdout + absent.stderr, /fresh.*index|index.*publish/i);
    assert.ok(!fs.existsSync(path.join(dir, "calls")));
    fs.mkdirSync(path.dirname(marker), { recursive: true });
    fs.writeFileSync(marker, "fresh");
    fs.writeFileSync(path.join(dir, "build/content-index/thalorna-metadata.jsonl"), "{}\n");
    const published = run();
    assert.equal(published.status, 0, published.stderr);
    assert.match(
        fs.readFileSync(path.join(dir, "calls"), "utf8"),
        /node utils\/veldikko-guard.mjs --index build\/content-index\/thalorna-metadata.jsonl(?:\n|$)/,
    );
});

test("a newer push supersedes an older one and a nightly or manual run is never cancelled", () => {
    const group = workflow.concurrency.group;
    assert.equal(
        group,
        "${{ github.repository }}-${{ github.workflow }}-${{ github.event_name }}-${{ github.event.pull_request.number || github.ref }}",
    );
    assert.equal(
        workflow.concurrency["cancel-in-progress"],
        "${{ github.event_name == 'pull_request' || github.event_name == 'push' }}",
    );
});

test("registry toolchain caches follow the lockfile and npm downloads restore only for installation", (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lint npm cache "));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const bin = path.join(dir, "bin");
    fs.mkdirSync(bin);
    fs.writeFileSync(path.join(bin, "npm"), '#!/bin/sh\nprintf "%s\\n" "$@"\n', { mode: 0o755 });
    const keys = new Set();
    const moduleKeys = new Set();
    for (const job of Object.values(workflow.jobs)) {
        const modules = job.steps.find((entry) => entry.id === "modules");
        if (!modules) continue;
        moduleKeys.add(modules.with.key);
        const setup = job.steps.find((entry) => entry.uses?.startsWith("actions/setup-node@"));
        assert.equal(setup.with.cache, undefined);
        const downloads = job.steps.find((entry) => entry.name === "Cache npm downloads");
        const install = job.steps.find((entry) => entry.name === "Install dependencies");
        assert.ok(downloads);
        assert.equal(downloads.if, "${{ steps.modules.outputs.cache-hit != 'true' }}");
        assert.equal(install.if, downloads.if);
        assert.equal(downloads.with.path, "${{ runner.temp }}/npm-cache");
        assert.ok(job.steps.indexOf(modules) < job.steps.indexOf(downloads));
        assert.ok(job.steps.indexOf(downloads) < job.steps.indexOf(install));
        keys.add(downloads.with.key);
        const run = spawnSync("bash", ["-e", "-c", install.run], {
            encoding: "utf8",
            env: { ...process.env, RUNNER_TEMP: dir, PATH: `${bin}:${process.env.PATH}` },
        });
        assert.equal(run.status, 0, run.stderr);
        assert.deepEqual(run.stdout.trim().split("\n"), [
            "ci",
            "--cache",
            path.join(dir, "npm-cache"),
        ]);
    }
    assert.deepEqual(
        [...keys],
        ["${{ runner.os }}-npm-node-24-${{ hashFiles('package-lock.json') }}"],
    );
    assert.deepEqual(
        [...moduleKeys],
        ["${{ runner.os }}-node-24-${{ hashFiles('package-lock.json') }}"],
    );
    assert.doesNotMatch(
        JSON.stringify(workflow),
        /PACKAGE_BUILD_CANDIDATE|package-build-candidate|npm pack\b/,
    );
    assert.ok(!step("fonts", "Cache npm downloads"));
});
