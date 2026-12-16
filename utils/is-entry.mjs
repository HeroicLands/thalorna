/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Whether a script was started as the process entry point.
 *
 * Comparing `process.argv[1]` with `import.meta.url` without resolving links
 * fails when the script is run through a symlinked path: the script then does
 * nothing and exits 0. This helper compares the real paths of both.
 */
import fs from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Whether `argv1` names the module at `moduleUrl`, through any symlink in either path.
 *
 * @param {string | undefined} argv1 The entry path, normally `process.argv[1]`.
 * @param {string} moduleUrl The module's `import.meta.url`.
 * @returns {boolean}
 */
export function isEntry(argv1, moduleUrl) {
    if (!argv1) return false;
    try {
        return fs.realpathSync(argv1) === fs.realpathSync(fileURLToPath(moduleUrl));
    } catch {
        return false;
    }
}
