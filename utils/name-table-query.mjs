/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * A language note's Names table links each note an attested name cites once,
 * sorted, with any event anchor dropped. The preservation guards compare a
 * note's body with its baseline, where the table listed the cited notes as
 * they stood; this module reads the current query in that baseline form, so a
 * comparison sees the table's columns and not the way it lists the notes. The
 * register queries also leave out the notes kept for the Game Master; the
 * baseline has no such filter, so that filter is read away as well.
 */

/** The filter that leaves the notes kept for the Game Master out of a name's notes. */
const GM_NOTE_FILTER =
    "list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1)))";

/** A register cell that lists notes and shows a dash when the filter leaves none. */
const FILTERED_NOTE_LIST = /coalesce\(nullif\(array_to_string\(([^\n]*?), ', '\), ''\), '—'\)/gu;

/** The register source that supplies the Game Master note addresses. */
const GM_ADDRESS_SOURCE =
    "FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE";

/** The current Names-table expression for the notes an attested name cites. */
export const NOTE_LINKED_NOTES =
    "list_sort(list_distinct(list_transform(notes, n -> split_part(n, '#', 1))))";

/**
 * The text with every note-linked Names-table query read in its baseline form.
 *
 * @param {string} text A note body.
 * @returns {string} The body with `list_transform(notes, n -> …)` in place of the note-linked form.
 */
export function withNoteLinkedNameTables(text) {
    return text
        .replaceAll(GM_ADDRESS_SOURCE, "FROM register WHERE")
        .replace(FILTERED_NOTE_LIST, (cell, notes) =>
            notes.includes(GM_NOTE_FILTER) ?
                `coalesce(array_to_string(${notes.replaceAll(GM_NOTE_FILTER, "notes")}, ', '), '—')`
            :   cell,
        )
        .replaceAll(`list_transform(${NOTE_LINKED_NOTES}, n -> `, "list_transform(notes, n -> ");
}
