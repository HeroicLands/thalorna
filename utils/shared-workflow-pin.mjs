/* SPDX-License-Identifier: GPL-3.0-or-later */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WORKFLOWS = fileURLToPath(new URL("../.gitea/workflows/", import.meta.url));
const CALL = /HeroicLands\/\.github\/[^\s@'"]+@([^\s'"]+)/g;
const COMMIT = /^[0-9a-f]{40}$/;

/**
 * The commit at which the workflows call the shared `HeroicLands/.github`
 * workflows and actions. Every call names the same full commit SHA, so a
 * dependency update moves all of them together.
 *
 * @param {string} [dir] the workflow directory; `.gitea/workflows` by default
 * @returns {string} the 40-character commit SHA
 * @throws {Error} listing each `file:line:column` when no workflow calls the
 *   shared repository, a call is not pinned to a full commit SHA, or calls
 *   name more than one commit
 */
export function sharedWorkflowPin(dir = WORKFLOWS) {
    const pins = new Map();
    const problems = [];
    for (const name of fs
        .readdirSync(dir)
        .filter((file) => /\.ya?ml$/.test(file))
        .sort()) {
        const file = path.join(dir, name);
        fs.readFileSync(file, "utf8")
            .split("\n")
            .forEach((line, index) => {
                for (const match of line.matchAll(CALL)) {
                    const where = `${file}:${index + 1}:${match.index + 1}`;
                    if (!COMMIT.test(match[1]))
                        problems.push(
                            `${where}: error: ${match[0]} is not pinned to a full commit SHA`,
                        );
                    else pins.set(match[1], [...(pins.get(match[1]) ?? []), where]);
                }
            });
    }
    if (pins.size === 0) problems.push(`${dir}: error: no workflow calls HeroicLands/.github`);
    if (pins.size > 1)
        for (const [pin, places] of pins)
            for (const where of places)
                problems.push(
                    `${where}: error: HeroicLands/.github is called at ${pin}; every call names one commit`,
                );
    if (problems.length) throw new Error(problems.join("\n"));
    return [...pins.keys()][0];
}
