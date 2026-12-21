/* Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later */

/**
 * The fonts pinned under `fonts:` in `package-build.config.yaml`.
 *
 * `package-build deps fetch` extracts the pinned zip into
 * `<paths.metadataCache>/.fonts/<sha256>/`, and package-build reads the faces
 * from there only when a configuration carries both the pin and its resolved
 * `paths`. A script that parses the YAML itself has neither resolved, so it
 * passes its configuration through {@link withPinnedFonts} first.
 *
 * Run as a script, it fetches the pinned zip alone, without the dependency
 * indexes `deps fetch` also downloads, and prints the extracted directory:
 *
 *     node utils/font-pin.mjs [--root DIRECTORY]
 *
 * Exit: 0 fetched, 1 no pin or a failed download or checksum, 2 invalid
 * arguments.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import YAML from "yaml";
import { DEFAULT_PATHS } from "@heroiclands/package-build/content-config";
import { fetchPinnedFonts, pinnedFontsDir } from "@heroiclands/package-build/engine/fonts-pin";
import { resolveScriptFonts } from "@heroiclands/package-build/engine/script-fonts";

const CONFIG_FILE = "package-build.config.yaml";
const pins = new Map();

/**
 * The `fonts` entry of a package's configuration.
 *
 * @param {string} root - The package root.
 * @returns {{url: string, sha256: string, mirrors?: string[]}|undefined} The
 *   pin, or `undefined` when the package has no configuration or no entry.
 */
function configuredPin(root) {
    if (!pins.has(root)) {
        let parsed;
        try {
            parsed = YAML.parse(fs.readFileSync(path.join(root, CONFIG_FILE), "utf8"));
        } catch (error) {
            if (error?.code !== "ENOENT") throw error;
        }
        pins.set(root, parsed?.fonts ?? undefined);
    }
    return pins.get(root);
}

/**
 * A configuration package-build can find the pinned fonts from: its `rootDir`,
 * its `fonts` pin (the root's own pin when the configuration has none) and
 * every entry of `paths` resolved against the root.
 *
 * @param {object} [config] - A parsed or partial configuration.
 * @param {string} [root] - The package root; `config.rootDir`, or else the
 *   working directory.
 * @returns {object} A new configuration; the argument is not changed.
 */
export function withPinnedFonts(config = {}, root = config.rootDir ?? process.cwd()) {
    const rootDir = path.resolve(root);
    const fonts = config.fonts ?? configuredPin(rootDir);
    const paths = Object.fromEntries(
        Object.entries({ ...DEFAULT_PATHS, ...config.paths }).map(([key, value]) => [
            key,
            path.resolve(rootDir, value),
        ]),
    );
    return { ...config, rootDir, paths, ...(fonts ? { fonts } : {}) };
}

/**
 * The faces of the pinned fonts.
 *
 * @param {string} [root] - The package root; the working directory by default.
 * @returns {import("@heroiclands/package-build/engine/script-fonts").ScriptFonts}
 *   The fonts.
 * @throws {Error} When the pin has not been fetched, or the package pins no
 *   fonts.
 */
export function scriptFonts(root = process.cwd()) {
    const config = withPinnedFonts({}, root);
    const fonts = resolveScriptFonts(config.rootDir, config);
    if (!fonts) throw new Error(`${CONFIG_FILE}: error: no fonts are pinned under \`fonts:\``);
    return fonts;
}

/**
 * Fetch and extract the pinned fonts zip, keeping an extraction already
 * complete for the pinned digest.
 *
 * @param {string} [root] - The package root; the working directory by default.
 * @param {{fetch?: typeof globalThis.fetch, cacheDir?: string}} [options] -
 *   The fetch implementation and the shared download cache directory.
 * @returns {Promise<string>} The extracted directory.
 * @throws {Error} When the package pins no fonts, every source fails, or the
 *   downloaded bytes do not have the pinned SHA-256.
 */
export async function fetchFonts(root = process.cwd(), options = {}) {
    const config = withPinnedFonts({}, root);
    if (!(await fetchPinnedFonts(config, options)))
        throw new Error(`${CONFIG_FILE}: error: no fonts are pinned under \`fonts:\``);
    return pinnedFontsDir(config);
}

/**
 * Run the command line.
 *
 * @param {string[]} argv - The arguments after the script.
 * @returns {Promise<number>} The exit status.
 */
export async function main(argv) {
    if (argv.length && (argv.length !== 2 || argv[0] !== "--root" || !argv[1])) {
        console.error("Usage: node utils/font-pin.mjs [--root DIRECTORY]");
        return 2;
    }
    const root = path.resolve(argv[1] ?? ".");
    try {
        console.log(await fetchFonts(root));
        return 0;
    } catch (error) {
        const message = String(error?.message ?? error);
        console.error(
            message.includes(": error: ") ? message : `${CONFIG_FILE}: error: ${message}`,
        );
        return 1;
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
    process.exitCode = await main(process.argv.slice(2));
