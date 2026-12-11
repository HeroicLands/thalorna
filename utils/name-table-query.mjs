/*
 * Copyright (c) 2026 Tom Rodriguez ("Toasty") — <toasty@heroiclands.org>
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * A language note's Names table links each note an attested name cites once,
 * sorted, with any event anchor dropped. The preservation guards compare a
 * note's body with its baseline, where the table listed the cited notes as
 * they stood; this module reads the current query in that baseline form, so a
 * comparison sees the table's columns and not the way it lists the notes.
 */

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
    return text.replaceAll(
        `list_transform(${NOTE_LINKED_NOTES}, n -> `,
        "list_transform(notes, n -> ",
    );
}
