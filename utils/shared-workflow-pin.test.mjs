/* SPDX-License-Identifier: GPL-3.0-or-later */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { sharedWorkflowPin } from "./shared-workflow-pin.mjs";

const one = "a".repeat(40);
const two = "b".repeat(40);

/** Writes each workflow body to a fresh directory and returns its path. */
function workflows(files) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shared-pin-"));
    for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), body);
    return dir;
}

test("the repository's workflows call the shared repository at one full commit", () => {
    assert.match(sharedWorkflowPin(), /^[0-9a-f]{40}$/);
});

test("workflows that agree yield their commit", () => {
    const dir = workflows({
        "a.yml": `jobs:\n  x:\n    uses: HeroicLands/.github/.gitea/workflows/a.yml@${one} # main\n`,
        "b.yaml": `steps:\n  - uses: HeroicLands/.github/actions/b@${one}\n`,
        "notes.txt": `HeroicLands/.github/actions/c@${two}\n`,
    });
    assert.equal(sharedWorkflowPin(dir), one);
});

test("workflows that name two commits are reported at each call", () => {
    const dir = workflows({
        "a.yml": `uses: HeroicLands/.github/.gitea/workflows/a.yml@${one}\n`,
        "b.yml": `\n    - uses: HeroicLands/.github/actions/b@${two}\n`,
    });
    assert.throws(
        () => sharedWorkflowPin(dir),
        (error) =>
            error.message.includes(`a.yml:1:7: error: HeroicLands/.github is called at ${one}`) &&
            error.message.includes(`b.yml:2:13: error: HeroicLands/.github is called at ${two}`),
    );
});

test("a call pinned to a branch or tag is refused", () => {
    const dir = workflows({ "a.yml": "uses: HeroicLands/.github/actions/a@main\n" });
    assert.throws(
        () => sharedWorkflowPin(dir),
        /a\.yml:1:7: error: .* is not pinned to a full commit SHA/,
    );
});

test("a directory with no call to the shared repository is refused", () => {
    const dir = workflows({ "a.yml": "uses: actions/checkout@v4\n" });
    assert.throws(() => sharedWorkflowPin(dir), /no workflow calls HeroicLands\/\.github/);
});
