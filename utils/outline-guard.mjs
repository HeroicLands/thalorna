/*
 * This file is part of the Song of Heroic Lands (SoHL) system for Foundry VTT.
 * Copyright (c) 2024-2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 *
 * This work is licensed under the GNU General Public License v3.0 (GPLv3).
 * You may copy, modify, and distribute it under the terms of that license.
 *
 * For full terms, see the LICENSE.md file in the project root or visit:
 * https://www.gnu.org/licenses/gpl-3.0.html
 *
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The outline guard over every note's section anchors.
 *
 * `utils/outline-registry.yaml` gives each note kind its slots in order. A note
 * marks a slot on a heading with an anchor (`## Any Wording {#present}`), and
 * the guard reads those anchors, never the heading's wording. The rules:
 *
 * 1. **`outline.missing-required`** — a required slot has no heading. A slot that
 *    `needs: summary` is required only of a note longer than the registry's
 *    `rowMaxWords`.
 * 2. **`outline.out-of-order`** — a slot's heading comes after the heading of a slot
 *    the registry places later.
 * 3. **`outline.see-also-not-last`** — a heading of any level follows See Also, other
 *    than a section the registry lists as `closing` and the headings nested
 *    under it. A See Also heading is the one anchored `{#see-also}`, or an
 *    unanchored heading whose text is the `heading` the kind's registry entry
 *    declares for that slot.
 * 4. **`outline.forbidden-slot`** — a note carries a slot its kind lists as `absent`.
 * 5. **`outline.misplaced-level`** — a slot's anchor is on a heading of another level
 *    than the slot takes, so it fills nothing; a being's `{#appearance}` and
 *    `{#dossier}` are level one, as the content engine reads them.
 *
 * 6. **`outline.scenario-backlink`** — a scenario's declared `data.locations`
 *    names a place whose See Also does not link the scenario by address. The
 *    rule's finding is always an error and sits on the place's See Also
 *    heading.
 *
 * A note whose kind has no entry is not read. A finding is an error when the
 * note is in a land, and a warning when it is in none; a
 * `outline.see-also-not-last` finding is an error in every case. The
 * registry's `lands` map names each land's regions, and a note is in a land
 * when any branch of its `data.parents`, a being's `data.homes`, or an
 * affiliation's `data.seat` (or its seatless `data.range`) reaches one. A lore
 * note also reaches every place whose `data.lore` lists it, since a lore note's
 * own `data.parents` name only lore. A reference is a bare shortcode or a full
 * address.
 *
 * Each finding's `rule` is its stable `outline.*` code, and each printed
 * finding ends with that code in square brackets.
 */

import fs from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { parseAddress } from "@heroiclands/package-build/engine/address";
import { matchAllOutsideCode } from "@heroiclands/package-build/engine/code-fences";
import { WIKILINK, parseWikilink } from "@heroiclands/package-build/engine/wikilink-syntax";
import { scanHeadingAttributes } from "@heroiclands/package-build/engine/heading-attributes";
import { seatRowOf } from "@heroiclands/package-build/engine/settlement-seat";
import { referenceValue } from "@heroiclands/package-build/engine/secret-references";
import YAML from "yaml";
import { CONTENT_DIR, noteIndex } from "./note-index.mjs";
import { isEntry } from "./is-entry.mjs";

export const REGISTRY = new URL("./outline-registry.yaml", import.meta.url);

/**
 * The outline registry.
 *
 * @param {URL | string} [file] The registry file.
 * @returns {{rowMaxWords: number, closing: string[], kinds: Array<Record<string, any>>}}
 */
export function loadRegistry(file = REGISTRY) {
    return YAML.parse(fs.readFileSync(file, "utf8"));
}

/**
 * The first registry entry whose selector a note satisfies.
 *
 * @param {{kinds: Array<Record<string, any>>}} registry
 * @param {{type?: string, subType?: string, tags?: string[]}} fm A note's frontmatter.
 * @returns {Record<string, any> | undefined}
 */
export function selectKind(registry, fm) {
    const tags = Array.isArray(fm.tags) ? fm.tags : [];
    return registry.kinds.find(({ match }) => {
        if (match.type !== undefined && match.type !== fm.type) return false;
        if (match.subType !== undefined && ![match.subType].flat().includes(fm.subType))
            return false;
        if (match.anyTag && !match.anyTag.some((t) => tags.includes(t))) return false;
        if (match.noTag && match.noTag.some((t) => tags.includes(t))) return false;
        for (const [key, value] of Object.entries(match.data ?? {})) {
            if (fm.data?.[key] !== value) return false;
        }
        return true;
    });
}

/**
 * The headings of a body with their anchors, outside code and raw HTML, read by
 * the content engine's own heading scanner.
 *
 * @param {string} body
 * @param {number} firstLine The 1-based line the body starts on.
 * @returns {Array<{level: number, id?: string, text: string, line: number, column: number}>}
 */
export function headings(body, firstLine = 1) {
    const lines = body.split("\n");
    return scanHeadingAttributes(body, firstLine).headings.map((h) => {
        const at = lines[h.line - firstLine].indexOf("{#");
        return {
            level: h.level,
            id: h.id || undefined,
            text: h.text,
            line: h.line,
            column: h.id ? at + 1 : 1,
        };
    });
}

export function wordCount(body) {
    return body.split(/\s+/).filter(Boolean).length;
}

/** The content package a tree belongs to, which qualifies a written address. */
export function contentPackage(root) {
    try {
        const config = YAML.parse(
            fs.readFileSync(path.join(root, "package-build.config.yaml"), "utf8"),
        );
        if (typeof config?.contentPackage === "string") return config.contentPackage;
    } catch {
        // A tree without a configuration is read as the Thalorna package.
    }
    return "thalorna";
}

/** A reference as a note's frontmatter: a bare shortcode or a full address. */
export function resolveRef(index, ref, types) {
    if (typeof ref !== "string") return undefined;
    const vocabulary = index.vocabulary;
    for (const type of types) {
        const tuple = parseAddress(ref, {
            ...vocabulary,
            package: index.contentPackage,
            system: "note",
            type,
        });
        if (tuple.reason || tuple.package !== index.contentPackage) continue;
        const file = index.byAddress.get(`${tuple.type}-${tuple.shortcode}`);
        if (file && types.includes(tuple.type)) return index.frontmatter.get(file);
    }
    return undefined;
}

/**
 * The types a note's `data.parents` may name, in the order a bare shortcode
 * is tried: a place's parents are places, an affiliation's its liege
 * affiliations or the places that hold it, and any other kind's its own kind.
 *
 * @param {string} type A note's type.
 * @returns {string[]}
 */
export function parentTypes(type) {
    if (type === "place") return ["place"];
    if (type === "affiliation") return ["affiliation", "place"];
    return [type, "place", "affiliation"];
}

/**
 * The addresses a note's See Also section links, in the labelled
 * `[[address|text]]` form the content engine's wikilink grammar reads, outside
 * code. A link without a label addresses nothing and does not count. The section
 * runs from the See Also heading to the next heading.
 *
 * @param {string} body
 * @param {number} firstLine The 1-based line the body starts on.
 * @returns {{heading?: {line: number, column: number}, targets: string[]}}
 */
export function seeAlsoLinks(body, firstLine = 1) {
    const marks = headings(body, firstLine);
    const at = marks.findIndex(
        (h) =>
            h.id === "see-also" || (h.id === undefined && h.level === 2 && h.text === "See Also"),
    );
    if (at < 0) return { targets: [] };
    const first = marks[at].line - firstLine + 1;
    const last = marks[at + 1] ? marks[at + 1].line - firstLine : Infinity;
    const targets = [];
    for (const m of matchAllOutsideCode(body, WIKILINK)) {
        const line = body.slice(0, m.index).split("\n").length - 1;
        if (line < first || line >= last) continue;
        const link = parseWikilink(m[1], m[0]);
        if (link.labelled && link.target) targets.push(link.target);
    }
    return { heading: marks[at], targets };
}

/**
 * The scenario and place pairs where the scenario declares the place in
 * `data.locations` and the place's See Also does not link the scenario.
 *
 * @param {ReturnType<typeof treeIndex>} index
 * @param {string} root The directory holding `assets/content`.
 * @returns {Array<{scenario: string, place: string, file: string, line?: number, column?: number}>}
 */
export function missingBacklinks(index, root = ".") {
    const missing = [];
    const links = new Map();
    const linked = (file) => {
        if (!links.has(file)) {
            const raw = fs.readFileSync(path.join(root, file), "utf8");
            const split = splitFrontmatter(raw);
            const firstLine =
                split ? raw.slice(0, raw.length - split.body.length).split("\n").length : 1;
            const found = split ? seeAlsoLinks(split.body, firstLine) : { targets: [] };
            const types = ["scenario"];
            links.set(file, {
                heading: found.heading,
                scenarios: new Set(
                    found.targets
                        .map((t) => resolveRef(index, t, types))
                        .filter(Boolean)
                        .map((fm) => fm.shortcode),
                ),
            });
        }
        return links.get(file);
    };
    for (const [file, fm] of index.frontmatter) {
        if (fm.type !== "scenario") continue;
        const locations = Array.isArray(fm.data?.locations) ? fm.data.locations : [];
        for (const ref of locations) {
            const place = resolveRef(index, ref, ["place"]);
            if (!place) continue;
            const placeFile = index.byAddress.get(`place-${place.shortcode}`);
            const { heading, scenarios } = linked(placeFile);
            if (scenarios.has(fm.shortcode)) continue;
            missing.push({
                scenario: fm.shortcode,
                place: place.shortcode,
                file: placeFile,
                line: heading?.line,
                column: heading?.column,
            });
        }
    }
    return missing;
}

/** Per index, each lore note's address to the places whose `data.lore` list it. */
const listingPlaces = new WeakMap();

/** The places whose `data.lore` lists the lore note `fm`. */
function placesListing(index, fm) {
    if (!listingPlaces.has(index)) {
        const byLore = new Map();
        for (const place of index.frontmatter.values()) {
            if (place.type !== "place" || !Array.isArray(place.data?.lore)) continue;
            for (const r of place.data.lore) {
                const lore = resolveRef(index, r, ["lore"]);
                if (!lore) continue;
                const key = `lore-${lore.shortcode}`;
                if (!byLore.has(key)) byLore.set(key, []);
                byLore.get(key).push(place);
            }
        }
        listingPlaces.set(index, byLore);
    }
    return listingPlaces.get(index).get(`lore-${fm.shortcode}`) ?? [];
}

/**
 * The ids of the lands a note is in: every branch of `data.parents` (and, for a
 * being, `data.homes`, an affiliation, its seat or seatless range, or a lore
 * note, the places whose `data.lore` list it) is followed upward, cycle-safely.
 * The nearest note along it that a land names puts the note in that land.
 */
export function landsOf(index, fm, lands) {
    const owner = new Map();
    for (const [id, codes] of Object.entries(lands ?? {}))
        for (const code of codes) owner.set(code, id);
    const found = new Set();
    const visit = (note, seen) => {
        if (!note) return;
        const identity = `${note.type}-${note.shortcode}`;
        if (seen.has(identity)) return;
        const land = note.type === "place" ? owner.get(note.shortcode) : undefined;
        if (land) {
            found.add(land);
            return;
        }
        seen.add(identity);
        const row = seatRowOf(note, index.contentPackage);
        const up = [
            ...(Array.isArray(note.data?.parents) ? note.data.parents : []).map((r) =>
                resolveRef(index, r, parentTypes(note.type)),
            ),
            ...(note.type === "affiliation" ?
                (note.data?.seat ? [row ? row.location : note.data.seat]
                : Array.isArray(note.data?.range) ? note.data.range
                : []
                ).map((r) => resolveRef(index, referenceValue(r), ["place"]))
            :   []),
            ...(note.type === "lore" ? placesListing(index, note) : []),
            ...(note.type === "being" ?
                (Array.isArray(note.data?.homes) ? note.data.homes : []).map((r) =>
                    resolveRef(index, r, ["place"]),
                )
            :   []),
        ];
        for (const parent of up) visit(parent, new Set(seen));
    };
    visit(fm, new Set());
    return [...found].sort();
}

/**
 * The note index of a content root, with the content package and the
 * vocabulary a written address is parsed against.
 *
 * @param {string} [root] The directory holding `assets/content`.
 */
export function treeIndex(root = ".") {
    const base = noteIndex(root);
    const pkg = contentPackage(root);
    return {
        ...base,
        contentPackage: pkg,
        vocabulary: {
            types: new Set([...base.frontmatter.values()].map((fm) => fm.type)),
            packages: new Set([pkg]),
        },
    };
}

/**
 * Checks every note of a content tree against the registry.
 *
 * @param {object} [options]
 * @param {string} [options.root] The directory holding `assets/content`.
 * @param {ReturnType<typeof loadRegistry>} [options.registry]
 * @returns {{findings: Array<{file: string, line?: number, column?: number, severity: string, rule: string, kind: string, land?: string, message: string}>, errors: number, checked: number, byLand: Map<string, number>, byRule: Map<string, number>, byKind: Map<string, number>}}
 */
export function check({ root = ".", registry = loadRegistry() } = {}) {
    const index = treeIndex(root);
    const closing = new Set(registry.closing ?? []);
    const findings = [];
    let checked = 0;

    for (const [file, fm] of index.frontmatter) {
        const kind = selectKind(registry, fm);
        if (!kind) continue;
        checked++;
        const raw = fs.readFileSync(path.join(root, file), "utf8");
        const split = splitFrontmatter(raw);
        if (!split) continue;
        const firstLine = raw.slice(0, raw.length - split.body.length).split("\n").length;
        const lands = landsOf(index, fm, registry.lands);
        const land = lands[0];
        const severity = lands.length > 0 ? "error" : "warning";
        const report = (rule, message, at = {}) =>
            findings.push({
                file: path.join(root, file),
                ...at,
                severity: rule === "outline.see-also-not-last" ? "error" : severity,
                rule,
                kind: kind.id,
                land,
                message,
            });

        const marks = headings(split.body, firstLine);
        const slotIndex = new Map(kind.slots.map((s, i) => [s.id, i]));
        const levelOf = (slot) => slot.level ?? registry.slotLevel ?? 2;
        const slotById = new Map(kind.slots.map((s) => [s.id, s]));
        const present = new Map();
        for (const h of marks) {
            const slot = h.id === undefined ? undefined : slotById.get(h.id);
            if (slot && h.level === levelOf(slot) && !present.has(h.id)) present.set(h.id, h);
        }
        const anyAnchor = new Map();
        for (const h of marks) if (h.id && !anyAnchor.has(h.id)) anyAnchor.set(h.id, h);

        const long = wordCount(split.body) > registry.rowMaxWords;
        for (const slot of kind.slots) {
            if (slot.status !== "required" || present.has(slot.id)) continue;
            if (slot.needs === "summary" && !long) continue;
            report(
                "outline.missing-required",
                `${kind.id} note is missing the required slot {#${slot.id}}`,
            );
        }

        for (const id of kind.absent ?? []) {
            const h = anyAnchor.get(id);
            if (h)
                report(
                    "outline.forbidden-slot",
                    `${kind.id} note carries {#${id}}, which its kind never has`,
                    h,
                );
        }

        // A See Also heading is the one anchored `{#see-also}`, or one without an
        // anchor whose text is the heading the kind's registry entry declares for
        // that slot.
        const seeAlsoSlot = slotById.get("see-also");
        const seeAlso = marks.find(
            (h) =>
                h.id === "see-also" ||
                (h.id === undefined &&
                    seeAlsoSlot?.heading !== undefined &&
                    h.text === seeAlsoSlot.heading &&
                    h.level === levelOf(seeAlsoSlot)),
        );
        let highest = -1;
        let highestId;
        let closingLevel = 0;
        for (const h of marks) {
            if (seeAlso && h.line > seeAlso.line) {
                if (closingLevel && h.level > closingLevel) continue;
                closingLevel = 0;
                if (closing.has(h.id)) {
                    closingLevel = h.level;
                } else {
                    report(
                        "outline.see-also-not-last",
                        "a section follows See Also, which comes last",
                        h,
                    );
                }
                continue;
            }
            const at = h.id === undefined ? undefined : slotIndex.get(h.id);
            if (at === undefined) continue;
            if (h.level !== levelOf(slotById.get(h.id))) {
                report(
                    "outline.misplaced-level",
                    `{#${h.id}} is on a level ${h.level} heading; this slot takes level ${levelOf(slotById.get(h.id))}`,
                    h,
                );
                continue;
            }
            if (at < highest) {
                report(
                    "outline.out-of-order",
                    `{#${h.id}} comes after {#${highestId}}, which the registry places later`,
                    h,
                );
            } else {
                highest = at;
                highestId = h.id;
            }
        }
    }

    for (const pair of missingBacklinks(index, root)) {
        const fm = index.frontmatter.get(pair.file);
        const lands = landsOf(index, fm, registry.lands);
        findings.push({
            file: path.join(root, pair.file),
            line: pair.line,
            column: pair.line === undefined ? undefined : pair.column,
            severity: "error",
            rule: "outline.scenario-backlink",
            kind: "place",
            land: lands[0],
            message: `See Also does not link scenario-${pair.scenario}, which lists this place in its locations`,
        });
    }

    const tally = (key) => {
        const counts = new Map();
        for (const f of findings)
            counts.set(f[key] ?? "(none)", (counts.get(f[key] ?? "(none)") ?? 0) + 1);
        return counts;
    };
    return {
        findings,
        errors: findings.filter((f) => f.severity === "error").length,
        checked,
        byLand: tally("land"),
        byRule: tally("rule"),
        byKind: tally("kind"),
    };
}

/** Run the guard over a content tree and print what it finds. */
export function main(root = ".") {
    const result = check({ root });
    const here = (file) => path.relative(process.cwd(), file);
    for (const f of result.findings) {
        const at = f.line ? `${here(f.file)}:${f.line}:${f.column}` : here(f.file);
        console.error(`${at}: ${f.severity}: ${f.message} [${f.rule}]`);
    }
    const line = (counts) =>
        [...counts]
            .sort((a, b) => b[1] - a[1])
            .map(([k, n]) => `${k} ${n}`)
            .join(", ") || "none";
    console.log(
        `outline: ${result.checked} notes checked, ${result.findings.length} findings (${result.errors} errors)`,
    );
    console.log(`outline: by rule: ${line(result.byRule)}`);
    console.log(`outline: by kind: ${line(result.byKind)}`);
    console.log(`outline: by land: ${line(result.byLand)}`);
    return result.errors === 0 ? 0 : 1;
}

if (isEntry(process.argv[1], import.meta.url)) {
    process.exitCode = main(process.argv[2] ?? ".");
}
