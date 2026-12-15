---
shortcode: companies
name: {full: Companies}
type: doc
subType: reference
description: The warbands, mercenary companies, hunting bands, outlaw bands and ships' crews of note in Thalorna, grouped by the kind of body each is.
tags: []
data: {banner: companybnr, packFolder: politiescompanies}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Companies are among the groups of individuals of note in [[place-worldthlrn|the world of Thalorna]]: a handful of named people bound to one another by a contract, an oath, a clan's need or a ship's deck.

## Where to begin {#where-to-begin}

[[affiliation-blckpnwlvs|The Blackpine Wolves]]
: six road bandits of the Vristwald, held together only by desperation

[[affiliation-slntlncmpny|Silent Talon]]
: a five-member mercenary company of Provénzia, known for discretion in morally gray contracts

[[affiliation-thetamzir|The Crew of the Tamzir]]
: a coastal trader's crew on the Vilérian Sea, juggling honest trade with smuggling

## The companies {#every-company}

The companies of note, under the kind of body each is. A venture works for pay or profit, an outlaw band lives outside the law, and an order is bound by a charter or an oath to a duty.

```sql {section-level=3}
SELECT address.slug AS _ref,
       CASE subType
         WHEN 'venture' THEN 'Ventures'
         WHEN 'criminal' THEN 'Outlaw bands'
         WHEN 'order' THEN 'Orders'
         ELSE 'Other companies'
       END AS _section,
       name.full AS "Company",
       description AS "Who they are"
FROM notes
WHERE type = 'affiliation'
  AND documents IS NULL
  AND list_contains(tags, 'company')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE subType WHEN 'venture' THEN 1 WHEN 'criminal' THEN 2 WHEN 'order' THEN 3 ELSE 4 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-affiliation|Affiliations]]: every organized body a character can belong to.
- [[doc-polities|Polities]]: the realms, tribes and city-states the companies work within.
- [[doc-being|Beings]]: every named person in the setting, people by people.
- [[doc-heroesknvs|Heroes and Knaves]]: the ready-made people of the setting.
