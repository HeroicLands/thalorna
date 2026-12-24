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
 * The coverage guard: each land held to its definition of done.
 *
 * Land resolution, the `lands` map and the note index come from the outline
 * guard and its registry (`utils/outline-registry.yaml`). A finding is an error
 * when the note is in a land, and a warning when it is in none. A reference resolves by its field's declared type
 * (`parentTypes`), through the address parser. A scenario's lands are those of
 * its `data.locations`. Every set is derived from frontmatter, heading
 * anchors and wikilink addresses, never from prose. The rules:
 *
 * 1. **`present-coverage`** — a summary per land, not a finding: how many
 *    summary-depth place and affiliation notes carry `{#present}` where the
 *    outline registry requires it. The per-note finding is the outline guard's.
 * 2. **`coverage.homed-being`** — a settlement longer than `rowMaxWords` that no
 *    being's `data.homes` resolves to.
 * 3. **`coverage.archetype-<archetype>`** — an archetype of the registry's
 *    `archetypes` list that no being of the land holds in `data.archetypes`.
 *    The finding sits on the land's anchor, the place note of the first region
 *    the land's `lands` entry names, so an exception addresses a land by that
 *    note (`place-aureldirgn`), and its code names the archetype
 *    (`coverage.archetype-mage`). A being is of the
 *    land its home reaches and of every land of a scenario whose `data.cast`
 *    names it; casting only adds a being to a land's count and moves no
 *    finding's severity. A being whose `data.species` resolves to a note the
 *    registry's `archetypeUncountedSpecies` names holds no archetype for any
 *    land; both sides compare by the note they resolve to, so a bare, typed or
 *    complete address of one species is the same species. The
 *    summary also counts the land's beings by `data.occupation` and by office
 *    (`data.affiliations.<id>.office`).
 * 4. **`coverage.unpointed-child`** — a note whose `data.parents` names a parent that
 *    does not point back. A parent points to a child when its body holds a
 *    wikilink outside code to the child's address (`[[place-x|Name]]`, written bare or
 *    fully qualified), or a string of its
 *    own frontmatter, `data.parents` aside, is the child's address or shortcode.
 *    A parent also points to the children a children query lists: a fenced
 *    `sql` block whose `list_contains(data.parents, '<parent>')` condition names
 *    the parent, narrowed by any `type = '…'` or `subType = '…'` it states.
 *    Only that complete form counts; any other clause or predicate makes the
 *    query point to nothing.
 * 5. **`coverage.shared-governance`** — two or more affiliations whose `governance`
 *    objects are identical, reported on each of them.
 * 6. **`coverage.reciprocal-links`** — an entry of `data.borders` or `data.routes` whose
 *    target does not list the note in the same key.
 * 7. **`coverage.cast-resolves`** — a scenario's `data.cast` (beings), `data.locations`
 *    (places) or `data.factions` (affiliations) entry that resolves to no note.
 * 8. **`coverage.unique-linked`** — a note with `data.unique: true` whose body links no
 *    place or being outside code.
 * 9. **`coverage.district-parent`** — a `place/district` note none of whose
 *    `data.parents` is a settlement or a region.
 * 10. **`coverage.affiliation-location-*`** — an affiliation needs a place
 *    seat, a polity's own settlement row as its seat, or a nonempty place-valued range. A missing one is
 *    `coverage.affiliation-location-required`, a seat or range entry that
 *    resolves to no place is `coverage.affiliation-location-unresolved`, and
 *    valid places that reach no registered land are
 *    `coverage.affiliation-location-land`; political parents still contribute
 *    lands.
 *
 * Each finding's `rule` is its stable `coverage.*` code, and each printed
 * finding ends with that code in square brackets.
 *
 * An entry of the `exceptions` section of `package-build.config.yaml` waives a
 * finding: the guard is package-build's `coverage` exception guard, and drops a
 * finding whose rule and note's canonical address an entry covers. Run on its
 * own, it reports an entry for a `coverage.*` rule that matches no note
 * (`config.exception-unmatched`) or suppresses no finding
 * (`config.exception-unused`), and either fails the run.
 */

import fs from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "@heroiclands/package-build/engine/diagnostics";
import { createExceptionGuard } from "@heroiclands/package-build/engine/exception-run";
import { matchAllOutsideCode } from "@heroiclands/package-build/engine/code-fences";
import { parseWikilink, WIKILINK } from "@heroiclands/package-build/engine/wikilink-syntax";
import { seatRowOf } from "@heroiclands/package-build/engine/settlement-seat";
import {
    hasPrivateMarker,
    referenceValue,
} from "@heroiclands/package-build/engine/secret-references";
import {
    headings,
    landsOf,
    loadRegistry,
    parentTypes,
    resolveRef,
    selectKind,
    treeIndex,
    wordCount,
} from "./outline-guard.mjs";
import { canonicalAddress } from "./note-index.mjs";
import { isEntry } from "./is-entry.mjs";

/** The top-level columns of the notes table a children query may name. */
const NOTE_COLUMNS = new Set([
    "address",
    "name",
    "description",
    "shortcode",
    "type",
    "subtype",
    "tags",
    "data",
    "documentation",
    "documents",
]);

/**
 * A column reference with its qualifier bound to the FROM clause: the alias, or
 * the table name when there is none, may lead the path and is dropped. The path
 * then starts at a top-level column, so `data.type` is a field of `data` and
 * never the top-level `type`, and a qualifier that is not the FROM binding
 * reads as an unknown column.
 *
 * @param {string} ref - A dotted reference.
 * @param {string} binding - The FROM alias, or `notes`.
 * @returns {string | undefined} The unqualified path, lowercased, if the reference is valid.
 */
function columnPath(ref, binding) {
    if (!/^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*$/.test(ref)) return undefined;
    const parts = ref.toLowerCase().split(".");
    if (parts.length > 1 && parts[0] === binding) parts.shift();
    return NOTE_COLUMNS.has(parts[0]) ? parts.join(".") : undefined;
}

/**
 * The parent and narrowing a children query states, or `undefined` when the
 * query is not exactly the supported form: a projection of plain column
 * references (or a lone `*`), `FROM notes` with an optional alias that every
 * qualifier must match, a `WHERE` of one `list_contains(data.parents, '<parent>')`
 * optional `type = '<literal>'` and `subType = '<literal>'`, the gm filter
 * `NOT list_contains(coalesce(<alias>.tags, []), 'gm')` and the journal-row
 * filter `documents IS NULL`, each at most once and joined by `AND`, and an
 * optional `ORDER BY` of column references. The gm filter makes the query select
 * only the notes not tagged `gm`; the journal-row filter selects no fewer notes,
 * because a note a page points to is never a documentation-journal row. A function call, aggregate,
 * `DISTINCT`, expression, literal, subquery, comment or any other clause is
 * unsupported, and so is a field such as `data.type`, which is not the note's
 * `type`.
 *
 * @param {string} sql - The text of a fenced `sql` block.
 * @returns {{target: string, type?: string, subType?: string, excludesGm: boolean} | undefined}
 */
function readChildrenQuery(sql) {
    if (/--|\/\*|;[\s\S]*\S/.test(sql)) return undefined;
    const form =
        /^\s*SELECT\s+([^;]+?)\s+FROM\s+notes(?:\s+(?!WHERE\b)(\w+))?\s+WHERE\s+([\s\S]+?)(?:\s+ORDER\s+BY\s+([^;]+?))?\s*;?\s*$/i.exec(
            sql,
        );
    if (!form) return undefined;
    const [, selected, alias, conditions, order] = form;
    const binding = (alias ?? "notes").toLowerCase();
    const projection = selected.trim();
    if (projection !== "*" && projection.toLowerCase() !== `${binding}.*`) {
        for (const item of projection.split(",")) {
            const column = /^\s*([\w.]+)(?:\s+AS\s+(?:\w+|"[^"]*"))?\s*$/i.exec(item);
            if (!column || columnPath(column[1], binding) === undefined) return undefined;
        }
    }
    for (const item of order?.split(",") ?? []) {
        const key = /^\s*([\w.]+)(?:\s+COLLATE\s+NOCASE)?(?:\s+(?:ASC|DESC))?\s*$/i.exec(item);
        if (!key || columnPath(key[1], binding) === undefined) return undefined;
    }
    const found = {};
    let target;
    let excludesGm = false;
    let excludesJournal = false;
    for (const raw of conditions.split(/\s+AND\s+/i)) {
        const condition = raw.trim();
        const parents = /^list_contains\(\s*([\w.]+)\s*,\s*'([^']+)'\s*\)$/i.exec(condition);
        const narrowing = /^([\w.]+)\s*=\s*'([^']*)'$/.exec(condition);
        const noGm =
            /^NOT\s+list_contains\(\s*coalesce\(\s*([\w.]+)\s*,\s*\[\s*\]\s*\)\s*,\s*'gm'\s*\)$/i.exec(
                condition,
            );
        const noJournal = /^([\w.]+)\s+IS\s+NULL$/i.exec(condition);
        if (noGm) {
            if (excludesGm || columnPath(noGm[1], binding) !== "tags") return undefined;
            excludesGm = true;
        } else if (noJournal) {
            if (excludesJournal || columnPath(noJournal[1], binding) !== "documents")
                return undefined;
            excludesJournal = true;
        } else if (
            parents &&
            columnPath(parents[1], binding) === "data.parents" &&
            target === undefined
        )
            target = parents[2];
        else if (narrowing) {
            const key = columnPath(narrowing[1], binding);
            if ((key !== "type" && key !== "subtype") || found[key] !== undefined) return undefined;
            found[key] = narrowing[2];
        } else return undefined;
    }
    if (target === undefined) return undefined;
    return { target, type: found.type, subType: found.subtype, excludesGm };
}

/** Place-valued references that give a note with no place parents its lands. */
const LOCATION_KEYS = { scenario: ["locations"] };

/** The 1-based line and column of the first `needle` after `from`, if any. */
function locate(raw, needle, from = 0) {
    const at = raw.indexOf(needle, from);
    if (at < 0) return undefined;
    const before = raw.slice(0, at).split("\n");
    return { line: before.length, column: before.at(-1).length + 1 };
}

/** Every string a frontmatter value holds, `data.parents` excluded. */
function strings(value, out = new Set()) {
    if (typeof value === "string") out.add(value);
    else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
    else if (value && typeof value === "object")
        Object.values(value).forEach((v) => strings(v, out));
    return out;
}

/** A value serialized with its keys in order, so equal objects compare equal. */
function canonical(value) {
    if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
    if (value && typeof value === "object")
        return `{${Object.keys(value)
            .sort()
            .map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`)
            .join(",")}}`;
    return JSON.stringify(value);
}

const asList = (v) => (Array.isArray(v) ? v : []);

/**
 * Checks every note of a content tree against the land definitions.
 *
 * @param {object} [options]
 * @param {string} [options.root] The directory holding `assets/content`.
 * @param {ReturnType<typeof loadRegistry>} [options.registry]
 * @param {ReturnType<typeof createExceptionGuard>} [options.guard] The exception
 *   guard that decides which findings an `exceptions` entry waives; by default
 *   the `coverage` guard of the package configuration.
 * @returns {{findings: Array<Record<string, any>>, errors: number, byLand: Map<string, number>, byRule: Map<string, number>, summaries: Map<string, {present: {total: number, with: number}, beings: number, archetypes: Map<string, number>, occupations: Map<string, number>, offices: Map<string, number>}>}}
 */
export function check({
    root = ".",
    registry = loadRegistry(),
    guard = createExceptionGuard({ name: "coverage" }),
} = {}) {
    const index = treeIndex(root);
    const lands = registry.lands ?? {};
    const findings = [];
    const summaries = new Map();
    const summary = (land) => {
        if (!summaries.has(land))
            summaries.set(land, {
                present: { total: 0, with: 0 },
                beings: 0,
                archetypes: new Map(),
                occupations: new Map(),
                offices: new Map(),
            });
        return summaries.get(land);
    };
    for (const land of Object.keys(lands)) summary(land);

    const notes = [...index.frontmatter].map(([file, fm]) => {
        const raw = fs.readFileSync(path.join(root, file), "utf8");
        const split = splitFrontmatter(raw);
        return {
            file,
            fm,
            raw,
            body: split?.body ?? "",
            address: `${fm.type}-${fm.shortcode}`,
            canonical: canonicalAddress(fm, index.contentPackage),
            lands: landsOf(index, fm, lands),
        };
    });
    guard.registerNotes(notes.map((n) => n.canonical).filter(Boolean));
    const byNote = new Map(notes.map((n) => [n.fm, n]));
    const ref = (value, types) => {
        const found = resolveRef(index, value, types);
        return found ? byNote.get(found) : undefined;
    };
    const ALL = [...index.vocabulary.types];
    // A species reference resolves to its note's address; one that resolves to
    // no note names nothing and matches nothing.
    const speciesOf = (value) => {
        const found = resolveRef(index, value, ALL);
        return found ? `${found.type}-${found.shortcode}` : undefined;
    };
    const uncountedSpecies = new Set(
        Object.keys(registry.archetypeUncountedSpecies ?? {})
            .map(speciesOf)
            .filter(Boolean),
    );
    // A note kind whose parents are not places takes its lands from its
    // place-valued references.
    for (const n of notes) {
        if (n.lands.length) continue;
        const found = new Set();
        for (const key of LOCATION_KEYS[n.fm.type] ?? [])
            for (const value of asList(n.fm.data?.[key])) {
                const place = resolveRef(index, value, ["place"]);
                if (place) landsOf(index, place, lands).forEach((l) => found.add(l));
            }
        n.lands = [...found].sort();
    }
    // The notes a body links, outside code, by the address each link names.
    const linksOf = (n) => {
        const out = [];
        for (const [, inner] of matchAllOutsideCode(n.body, new RegExp(WIKILINK.source, "g"))) {
            const found = resolveRef(index, parseWikilink(inner).target, ALL);
            if (found) out.push(byNote.get(found));
        }
        return out;
    };

    // The children queries a body holds. Only one complete form counts: a single
    // `SELECT … FROM notes WHERE list_contains(data.parents, '<parent>')`,
    // narrowed only by `type = '<literal>'` and `subType = '<literal>'`, the gm
    // filter and `documents IS NULL` joined by `AND`, with an optional
    // `ORDER BY`. A query with any other clause, predicate, comment or nesting
    // points to nothing. A query with the gm filter points to no note tagged
    // `gm`; a query without it points to every note it selects, as before.
    const queriesOf = (n) => {
        if (!n.queries) {
            n.queries = [];
            for (const [, sql] of n.body.matchAll(/^```sql[^\n]*\n([\s\S]*?)^```/gm)) {
                const query = readChildrenQuery(sql);
                if (query) n.queries.push(query);
            }
        }
        return n.queries;
    };
    const queryPoints = (parent, child) =>
        queriesOf(parent).some(
            (q) =>
                [parent.address, `thalorna-note-${parent.address}`, parent.fm.shortcode].includes(
                    q.target,
                ) &&
                !(q.excludesGm && asList(child.fm.tags).includes("gm")) &&
                (q.type ?? child.fm.type) === child.fm.type &&
                (q.subType ?? child.fm.subType) === child.fm.subType,
        );

    const report = (note, rule, message, at = {}, landIds = note.lands) => {
        if (note.canonical && guard.suppress({ rule, address: note.canonical })) return;
        findings.push({
            file: path.join(root, note.file),
            ...at,
            severity: landIds.length > 0 ? "error" : "warning",
            rule,
            land: landIds[0],
            message,
        });
    };
    /** The position of a key's line, or of a literal after it. */
    const where = (note, key, literal) => {
        const keyAt = note.raw.search(new RegExp(`^\\s*${key}:`, "m"));
        if (keyAt < 0) return {};
        return locate(note.raw, literal ?? `${key}:`, keyAt) ?? locate(note.raw, `${key}:`) ?? {};
    };

    // 1. present-coverage
    for (const n of notes) {
        if (n.fm.type !== "place" && n.fm.type !== "affiliation") continue;
        const kind = selectKind(registry, n.fm);
        const slot = kind?.slots.find((s) => s.id === "present" && s.status === "required");
        if (!slot || (slot.needs === "summary" && wordCount(n.body) <= registry.rowMaxWords))
            continue;
        const level = slot.level ?? registry.slotLevel ?? 2;
        const has = headings(n.body).some((h) => h.id === "present" && h.level === level);
        for (const land of n.lands) {
            summary(land).present.total++;
            if (has) summary(land).present.with++;
        }
    }

    // 2. coverage.homed-being
    const homed = new Set();
    for (const n of notes)
        if (n.fm.type === "being")
            for (const home of asList(n.fm.data?.homes)) {
                const place = ref(home, ["place"]);
                if (place) homed.add(place.address);
            }
    for (const n of notes) {
        if (n.fm.type !== "place" || n.fm.subType !== "settlement") continue;
        if (wordCount(n.body) <= registry.rowMaxWords || homed.has(n.address)) continue;
        report(
            n,
            "coverage.homed-being",
            "settlement of summary depth has no being whose home it is",
        );
    }

    // 3. coverage.archetype-<archetype>
    const cast = new Map();
    for (const n of notes) {
        if (n.fm.type !== "scenario") continue;
        for (const entry of asList(n.fm.data?.cast)) {
            const being = ref(entry, ["being"]);
            if (!being) continue;
            if (!cast.has(being)) cast.set(being, new Set());
            n.lands.forEach((l) => cast.get(being).add(l));
        }
    }
    for (const n of notes) {
        if (n.fm.type !== "being") continue;
        for (const land of new Set([...n.lands, ...(cast.get(n) ?? [])])) {
            const s = summary(land);
            s.beings++;
            const bump = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
            const species = speciesOf(n.fm.data?.species);
            if (!(species && uncountedSpecies.has(species)))
                for (const a of asList(n.fm.data?.archetypes)) bump(s.archetypes, a);
            if (typeof n.fm.data?.occupation === "string")
                bump(s.occupations, n.fm.data.occupation);
            for (const link of Object.values(n.fm.data?.affiliations ?? {}))
                if (typeof link?.office === "string") bump(s.offices, link.office);
        }
    }
    for (const [land, codes] of Object.entries(lands)) {
        const anchor =
            notes.find((n) => n.fm.shortcode === codes[0] && n.fm.type === "place") ??
            notes.find((n) => n.fm.shortcode === codes[0]);
        if (!anchor) continue;
        for (const archetype of registry.archetypes ?? []) {
            if (summary(land).archetypes.has(archetype)) continue;
            report(
                anchor,
                `coverage.archetype-${archetype}`,
                `land ${land} has no being of archetype ${archetype}`,
                {},
                [land],
            );
        }
    }

    // 4. coverage.unpointed-child
    for (const n of notes) {
        for (const parentRef of asList(n.fm.data?.parents)) {
            const parent = ref(parentRef, parentTypes(n.fm.type));
            if (!parent) continue;
            const linked = linksOf(parent).includes(n) || queryPoints(parent, n);
            const { parents: _parents, ...rest } = parent.fm.data ?? {};
            const named = [...strings(rest)].some((s) => s === n.address || s === n.fm.shortcode);
            if (linked || named) continue;
            report(
                n,
                "coverage.unpointed-child",
                `parent ${parent.address} does not point to this note`,
                where(n, "parents"),
            );
        }
    }

    // 5. coverage.shared-governance
    const byGovernance = new Map();
    for (const n of notes) {
        const g = n.fm.data?.governance;
        if (n.fm.type !== "affiliation" || !g || typeof g !== "object") continue;
        const key = canonical(g);
        if (!byGovernance.has(key)) byGovernance.set(key, []);
        byGovernance.get(key).push(n);
    }
    for (const group of byGovernance.values()) {
        if (group.length < 2) continue;
        for (const n of group) {
            const others = group.filter((o) => o !== n).map((o) => o.address);
            report(
                n,
                "coverage.shared-governance",
                `governance is identical to ${others.join(", ")}`,
                where(n, "governance"),
            );
        }
    }

    // 6. coverage.reciprocal-links
    for (const n of notes) {
        for (const key of ["borders", "routes"]) {
            for (const entry of asList(n.fm.data?.[key])) {
                const target = ref(entry?.to, ["place"]);
                if (!target) continue;
                const back = asList(target.fm.data?.[key]).some((e) => ref(e?.to, ["place"]) === n);
                if (back) continue;
                report(
                    n,
                    "coverage.reciprocal-links",
                    `${key} lists ${target.address}, which does not list ${n.address} in ${key}`,
                    where(n, key, String(entry.to)),
                );
            }
        }
    }

    // 7. coverage.cast-resolves
    const castKeys = { cast: ["being"], locations: ["place"], factions: ["affiliation"] };
    for (const n of notes) {
        if (n.fm.type !== "scenario") continue;
        for (const [key, types] of Object.entries(castKeys))
            for (const entry of asList(n.fm.data?.[key])) {
                if (ref(entry, types)) continue;
                report(
                    n,
                    "coverage.cast-resolves",
                    `${key} entry ${JSON.stringify(entry)} resolves to no ${types[0]} note`,
                    where(n, key, String(entry)),
                );
            }
    }

    // 8. coverage.unique-linked
    for (const n of notes) {
        if (n.fm.data?.unique !== true) continue;
        const links = linksOf(n).some((t) => t.fm.type === "place" || t.fm.type === "being");
        if (!links) report(n, "coverage.unique-linked", "unique item links no place or being");
    }

    // 9. coverage.district-parent
    for (const n of notes) {
        if (n.fm.type !== "place" || n.fm.subType !== "district") continue;
        const ok = asList(n.fm.data?.parents).some((p) => {
            const parent = ref(p, ["place"]);
            return parent && ["settlement", "region"].includes(parent.fm.subType);
        });
        if (!ok)
            report(
                n,
                "coverage.district-parent",
                "district has no settlement or region among its parents",
                where(n, "parents"),
            );
    }

    // 10. coverage.affiliation-location-*
    for (const n of notes) {
        if (n.fm.type !== "affiliation") continue;
        const key = n.fm.data?.seat ? "seat" : "range";
        const places = key === "seat" ? [n.fm.data.seat] : asList(n.fm.data?.range);
        if (!places.length) {
            report(
                n,
                "coverage.affiliation-location-required",
                "seatless affiliation needs a nonempty data.range of places",
                where(n, "seat"),
            );
            continue;
        }
        let valid = true;
        for (const place of places) {
            const row = key === "seat" ? seatRowOf(n.fm, index.contentPackage) : undefined;
            const target = row ? row.location : place;
            if (ref(referenceValue(target), ["place"])) continue;
            valid = false;
            report(
                n,
                "coverage.affiliation-location-unresolved",
                `${key} entry ${hasPrivateMarker(place) ? "(private)" : JSON.stringify(place)} resolves to no place note`,
                where(n, key, String(place)),
            );
        }
        if (valid && !n.lands.length)
            report(
                n,
                "coverage.affiliation-location-land",
                "affiliation's places reach no registered land",
                where(n, key),
            );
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
        byLand: tally("land"),
        byRule: tally("rule"),
        summaries,
    };
}

/**
 * Run the guard over a content tree and print what it finds, then the audit of
 * its `exceptions` entries.
 *
 * @param {string} [root] The directory holding `assets/content`.
 * @returns {Promise<number>} The exit code: 1 when a finding is an error or an
 *   entry is unmatched or unused.
 */
export async function main(root = ".") {
    const guard = createExceptionGuard({ name: "coverage" });
    const result = check({ root, guard });
    const { findings: audit } = await guard.finish();
    const here = (file) => path.relative(process.cwd(), file);
    for (const f of [...result.findings, ...audit]) {
        const at =
            f.line ? `${here(f.file)}:${f.line}:${f.column}`
            : f.file ? here(f.file)
            : "package-build config";
        console.error(`${at}: ${f.severity}: ${f.message} [${f.rule}]`);
    }
    const line = (counts) =>
        [...counts]
            .sort((a, b) => b[1] - a[1])
            .map(([k, n]) => `${k} ${n}`)
            .join(", ") || "none";
    console.log(`coverage: ${result.findings.length} findings (${result.errors} errors)`);
    console.log(`coverage: ${audit.length} exception audit findings`);
    console.log(`coverage: by rule: ${line(result.byRule)}`);
    console.log(`coverage: by land: ${line(result.byLand)}`);
    for (const [land, s] of result.summaries) {
        const pct = s.present.total ? Math.round((100 * s.present.with) / s.present.total) : 0;
        console.log(
            `coverage: ${land}: {#present} ${s.present.with}/${s.present.total} (${pct}%), ${s.beings} beings, ${s.archetypes.size} archetypes, ${s.occupations.size} occupations, ${s.offices.size} offices`,
        );
    }
    return result.errors === 0 && audit.length === 0 ? 0 : 1;
}

if (isEntry(process.argv[1], import.meta.url)) {
    process.exitCode = await main(process.argv[2] ?? ".");
}
