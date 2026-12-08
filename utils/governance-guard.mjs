/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * The governance guard over the polities of Hellád and Zerathia.
 *
 * Every covered polity carries offices of its own and has a living named
 * holder of its first office. Hellád's federation and League keep ranks that
 * describe a league rather than one city; no Zerathian polity borrows another
 * land's rank ladder, and the Empire's first office is the Gar-Au.
 *
 * A polity is covered when its land's `covered` list names it or when its seat,
 * range or parents reach the land, so a new polity is checked without editing
 * the guard. Notes are named by shortcode.
 *
 * Each check takes the frontmatter of every note and the covered shortcodes,
 * and returns one finding for each covered polity that breaks its rule, sorted
 * by shortcode. A finding carries the rule's stable code:
 *
 * - `governance.head-missing`: a polity whose offices are declared has no
 *   living being whose standing in it holds the first declared office at one of
 *   its declared ranks. A person's title alone is not a holder.
 * - `governance.shared-offices`: a polity's offices are identical, member order
 *   aside, to another polity's.
 * - `governance.no-offices`: a polity declares no offices.
 * - `governance.league-ranks`: a league's ranks speak of a single city's
 *   standing (`the city`, `this city`, `city's`), or copy the ladder of a polity
 *   that is not a league.
 * - `governance.borrowed-ranks`: a polity's rank ladder is identical to that of
 *   a polity outside the covered set.
 * - `governance.no-throne`: the Empire's first declared office is not its
 *   throne.
 *
 * An entry of the `exceptions` section of `package-build.config.yaml` waives a
 * finding: a land's check takes the `governance` exception guard, registers
 * the canonical address of each covered polity, and drops a finding whose rule
 * and polity an entry covers. An entry waives the finding of the polity it
 * addresses and no other. A `governance.shared-offices` entry holds only while
 * every polity sharing the block is waived for that rule in the same land: a
 * covered polity sharing offices with an excepted one is reported unless an
 * entry covers it too, and when a polity outside the covered set shares the
 * block, every polity sharing it is reported, the excepted ones included.
 */

import { createExceptionGuard } from "@heroiclands/package-build/engine/exception-run";
import { canonicalAddress } from "./note-index.mjs";
import { landsOf, loadRegistry, treeIndex } from "./outline-guard.mjs";

/** The land of Hellád: Helionis, Bizaria and the Unpaid Fort. */
export const HELLAD = Object.freeze({
    land: "hellad",
    regions: ["heladrgn"],
    covered: [
        "ctysttshlns",
        "thyrenae",
        "theradon",
        "pelagora",
        "kalydria",
        "korinthea",
        "athenikos",
        "kostaros2",
        "byzarianlg",
        "khryshteikhos",
        "nesthiros",
        "argyrteikhos",
        "karvashion",
        "orashion",
        "cncltwlvbzrs",
        "mrchntcnsrtchr",
        "mgstrcythls",
        "cnclkstrsh",
        "cnclslmr",
        "cmmndnpdfrt",
    ],
    /** The federation and the League, whose ranks describe a league. */
    leagues: ["ctysttshlns", "byzarianlg"],
});

/**
 * The land of Zerathia: Au'Khelathu, Okharis, Bethua, the Southern Savannahs,
 * the Central Rainforests and the South Marches. Its regions are the outline
 * registry's `lands` entry.
 */
export const ZERATHIA = Object.freeze({
    land: "zerathia",
    covered: [
        "empireakhlth",
        "capitalselat",
        "borderselatu",
        "deltaselatu",
        "upperrivrslt",
        "okharis",
        "dongarutrb",
        "khamundatrb",
        "kirofatrb",
        "magaratrb",
        "ngorashatrb",
        "shokumatrb",
        "talumengtrb",
        "wambuchitrb",
        "yeshirotrb",
        "zhikandetrb",
        "mtrrchybth",
        "nylbtrblntn",
        "ekunda",
        "fenjara",
    ],
    /** The Empire, whose first office is the throne. */
    empire: "empireakhlth",
    throne: "Gar-Au",
});

const nonemptyMap = (value) =>
    value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length > 0;

/**
 * The shortcode a reference names, with any `thalorna-note-` qualifier and
 * `<type>-` prefix removed.
 *
 * @param {unknown} value A bare shortcode, a typed address or a complete address.
 * @param {string} type The type the reference names.
 * @returns {string}
 */
export const shortcodeOf = (value, type) =>
    String(value).replace(new RegExp(`^(?:thalorna-note-)?(?:${type}-)?`), "");

/** Object member order is not part of an authored governance map. */
function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (value && typeof value === "object")
        return Object.fromEntries(
            Object.entries(value)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([key, item]) => [key, canonical(item)]),
        );
    return value;
}

const signature = (value) => JSON.stringify(canonical(value));
const officesOf = (note) => note.data?.governance?.offices;
const ranksOf = (note) => note.data?.governance?.ranks ?? [];

// Member cities belong in confederal descriptions. Singular-city register,
// citizenship and governing language describes a city's own standing.
const cityStanding = /\b(?:city['’]s|(?:the|this)\s+city)\b/iu;

/**
 * @typedef {object} GovernanceFinding
 * @property {string} rule The rule's code.
 * @property {string} shortcode The polity's shortcode.
 * @property {string | undefined} address The polity's canonical address.
 * @property {string} message What the polity breaks.
 * @property {string[]} [partners] For `governance.shared-offices`, the
 *   shortcodes of the other polities whose offices are identical, sorted.
 */

/** Every polity among the notes. */
const politiesOf = (notes) =>
    notes.filter((n) => n.type === "affiliation" && n.subType === "polity");

/** The covered polities among the notes. */
const targetsOf = (notes, covered) => politiesOf(notes).filter((n) => covered.has(n.shortcode));

/**
 * One finding for each polity, once per shortcode, sorted by shortcode.
 *
 * @param {string} rule The rule's code.
 * @param {object[]} polities The polities that break it.
 * @param {string} message What each breaks.
 * @returns {GovernanceFinding[]}
 */
function findings(rule, polities, message) {
    const byCode = new Map();
    for (const note of polities)
        if (!byCode.has(note.shortcode))
            byCode.set(note.shortcode, {
                rule,
                shortcode: note.shortcode,
                address: canonicalAddress(note),
                message,
            });
    return [...byCode.values()].sort((a, b) =>
        a.shortcode < b.shortcode ? -1
        : a.shortcode > b.shortcode ? 1
        : 0,
    );
}

/**
 * Covered polities whose offices are identical to another polity's.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @returns {GovernanceFinding[]}
 */
export function sharedOffices(notes, covered) {
    const polities = politiesOf(notes).filter((note) => nonemptyMap(officesOf(note)));
    /** @type {Map<string, string[]>} */
    const partners = new Map();
    for (const note of targetsOf(notes, covered)) {
        if (!nonemptyMap(officesOf(note))) continue;
        const mine = signature(officesOf(note));
        const others = polities
            .filter((other) => other !== note && signature(officesOf(other)) === mine)
            .map((other) => other.shortcode);
        if (others.length > 0) partners.set(note.shortcode, [...new Set(others)].sort());
    }
    return findings(
        "governance.shared-offices",
        targetsOf(notes, covered).filter((note) => partners.has(note.shortcode)),
        "the polity's offices are identical to another polity's",
    ).map((finding) => ({ ...finding, partners: partners.get(finding.shortcode) }));
}

/**
 * Covered polities that declare no offices.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @returns {GovernanceFinding[]}
 */
export function noOffices(notes, covered) {
    return findings(
        "governance.no-offices",
        targetsOf(notes, covered).filter((n) => !nonemptyMap(officesOf(n))),
        "the polity declares no offices",
    );
}

/**
 * Covered polities with offices and no living holder of the first office at a
 * declared rank.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @returns {GovernanceFinding[]}
 */
export function headMissing(notes, covered) {
    const headless = targetsOf(notes, covered)
        .filter((n) => nonemptyMap(officesOf(n)))
        .filter((body) => {
            const office = Object.keys(officesOf(body))[0];
            return !notes.some(
                (n) =>
                    n.type === "being" &&
                    !n.data?.died &&
                    Object.entries(n.data?.affiliations ?? {}).some(
                        ([key, standing]) =>
                            shortcodeOf(key, "affiliation") === body.shortcode &&
                            [standing?.office].flat().includes(office) &&
                            ranksOf(body).some((rank) => rank.level === standing.rank),
                    ),
            );
        });
    return findings(
        "governance.head-missing",
        headless,
        "no living being holds the polity's first office at one of its ranks",
    );
}

/**
 * Covered leagues whose ranks describe one city's standing or copy the ladder
 * of a polity that is not a league.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @param {string[]} leagues Shortcodes of the leagues.
 * @returns {GovernanceFinding[]}
 */
export function leagueRanks(notes, covered, leagues) {
    const polities = politiesOf(notes);
    const civic = targetsOf(notes, covered)
        .filter((n) => leagues.includes(n.shortcode))
        .filter(
            (n) =>
                ranksOf(n).some((rank) =>
                    [rank.title, rank.description].some((text) =>
                        cityStanding.test(String(text ?? "")),
                    ),
                ) ||
                (ranksOf(n).length > 0 &&
                    polities.some(
                        (other) =>
                            other !== n &&
                            !leagues.includes(other.shortcode) &&
                            signature(ranksOf(other)) === signature(ranksOf(n)),
                    )),
        );
    return findings(
        "governance.league-ranks",
        civic,
        "the league's ranks describe one city's standing rather than a league's",
    );
}

/**
 * Covered polities whose rank ladder is identical to that of a polity outside
 * the covered set.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @returns {GovernanceFinding[]}
 */
export function borrowedRanks(notes, covered) {
    const polities = politiesOf(notes);
    const borrowing = targetsOf(notes, covered).filter((note) => {
        if (ranksOf(note).length === 0) return false;
        const mine = signature(ranksOf(note));
        return polities.some(
            (other) =>
                !covered.has(other.shortcode) &&
                ranksOf(other).length > 0 &&
                signature(ranksOf(other)) === mine,
        );
    });
    return findings(
        "governance.borrowed-ranks",
        borrowing,
        "the polity's rank ladder is another land's",
    );
}

/**
 * The covered empire when its first declared office is not its throne.
 *
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @param {string} empire Shortcode of the polity whose first office is the throne.
 * @param {string} [throne] The throne's office.
 * @returns {GovernanceFinding[]}
 */
export function noThrone(notes, covered, empire, throne = ZERATHIA.throne) {
    return findings(
        "governance.no-throne",
        targetsOf(notes, covered)
            .filter((n) => n.shortcode === empire)
            .filter((n) => Object.keys(officesOf(n) ?? {})[0] !== throne),
        `the empire's first office is not the ${throne}`,
    );
}

/**
 * The shortcodes of the polities a land covers: those its list names and every
 * polity whose seat, range or parents reach one of its regions.
 *
 * @param {ReturnType<typeof treeIndex>} index The content tree's index.
 * @param {string} land The land's id.
 * @param {string[]} regions The land's region shortcodes.
 * @param {string[]} listed The shortcodes the land's list names.
 * @returns {Set<string>}
 */
export function coveredPolities(index, land, regions, listed) {
    const lands = { [land]: regions };
    return new Set([
        ...listed,
        ...[...index.frontmatter.values()]
            .filter(
                (n) =>
                    n.type === "affiliation" &&
                    n.subType === "polity" &&
                    landsOf(index, n, lands).includes(land),
            )
            .map((n) => n.shortcode),
    ]);
}

/**
 * The findings an `exceptions` entry does not waive. The canonical address of
 * every covered polity is registered with the guard first, so an entry that
 * names one is matched. A waived finding that names partners stands again when
 * a partner's finding for the same rule is not waived, and its message names
 * those partners.
 *
 * @param {ReturnType<typeof createExceptionGuard>} guard The `governance` exception guard.
 * @param {object[]} notes Frontmatter of every note.
 * @param {Set<string>} covered Shortcodes of the covered polities.
 * @param {GovernanceFinding[]} found The land's findings.
 * @returns {GovernanceFinding[]}
 */
export function unwaived(guard, notes, covered, found) {
    guard.registerNotes(
        targetsOf(notes, covered)
            .map((note) => canonicalAddress(note))
            .filter(Boolean),
    );
    const key = (rule, shortcode) => `${rule} ${shortcode}`;
    const waived = new Set(
        found
            .filter((f) => f.address && guard.suppress({ rule: f.rule, address: f.address }))
            .map((f) => key(f.rule, f.shortcode)),
    );
    return found.flatMap((f) => {
        if (!waived.has(key(f.rule, f.shortcode))) return [f];
        const open = (f.partners ?? []).filter((p) => !waived.has(key(f.rule, p)));
        if (open.length === 0) return [];
        return [{ ...f, message: `${f.message}, and ${open.join(", ")} carries no entry for it` }];
    });
}

/**
 * Every Hellád finding of a content tree that no `exceptions` entry waives.
 *
 * @param {ReturnType<typeof treeIndex>} [index] The content tree's index.
 * @param {ReturnType<typeof createExceptionGuard>} [guard] The exception guard;
 *   by default the `governance` guard of the package configuration.
 * @returns {{covered: Set<string>, findings: GovernanceFinding[]}}
 */
export function checkHellad(
    index = treeIndex("."),
    guard = createExceptionGuard({ name: "governance" }),
) {
    const notes = [...index.frontmatter.values()];
    const covered = coveredPolities(index, HELLAD.land, HELLAD.regions, HELLAD.covered);
    return {
        covered,
        findings: unwaived(guard, notes, covered, [
            ...sharedOffices(notes, covered),
            ...leagueRanks(notes, covered, HELLAD.leagues),
            ...noOffices(notes, covered),
            ...headMissing(notes, covered),
        ]),
    };
}

/**
 * Every Zerathian finding of a content tree that no `exceptions` entry waives.
 *
 * @param {ReturnType<typeof treeIndex>} [index] The content tree's index.
 * @param {ReturnType<typeof loadRegistry>} [registry] The outline registry.
 * @param {ReturnType<typeof createExceptionGuard>} [guard] The exception guard;
 *   by default the `governance` guard of the package configuration.
 * @returns {{regions: string[], covered: Set<string>, findings: GovernanceFinding[]}}
 */
export function checkZerathia(
    index = treeIndex("."),
    registry = loadRegistry(),
    guard = createExceptionGuard({ name: "governance" }),
) {
    const notes = [...index.frontmatter.values()];
    const regions = registry.lands?.[ZERATHIA.land] ?? [];
    const covered = coveredPolities(index, ZERATHIA.land, regions, ZERATHIA.covered);
    return {
        regions,
        covered,
        findings: unwaived(guard, notes, covered, [
            ...sharedOffices(notes, covered),
            ...borrowedRanks(notes, covered),
            ...noOffices(notes, covered),
            ...headMissing(notes, covered),
            ...noThrone(notes, covered, ZERATHIA.empire, ZERATHIA.throne),
        ]),
    };
}
