---
shortcode: jenchaigm
name: {full: Jenchai (GM), en: [Jenchai Game Master's Companion]}
type: doc
subType: settingguide
description: "Run the winter contest for Heaven’s Blade, from the courier at Zuju to the first bell of the Dawn Rite."
tags: [gm]
data: {packFolder: adventurersguides, culture: jenchaiclt}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-jenchaiadvguide|What your players see]]** · [[doc-jenchaiadvguide#a-character-from-here|Choose characters]]

## First session {#first-session}

Start with [[scenario-ltrforhawu|A Letter for Hawu]]. The players already know [[place-zujufrry|The Zuju Ferry]] from the guide. Ask them what business they give the clerk and what they leave off the roll. Start ordinary travelers at [[scenario-ltrforhawu#opening|the landing]] in the second scene. A hired party starts a day earlier at [[place-kowu|Kowu]]{lang="jurt"}.

An [[being-jnchhsguard|imperial courier]] gives his real name in public. He has to. His letter is sealed. [[being-chaiwomuwoj|Muwojai Chaiwo]]{lang="jurt"} wants to know which of his three captains has taken a house's money. [[being-henzoshuiwo|Shuiwojai Henzo]]{lang="jurt"} will pay to receive the letter intact and pay again for the names of the people who touched it. Who can the party safely let near the courier?

Choose the captain before play. His men have new coats and silver to cover their back pay. Let the party watch the gate or question the men. The pass closes at dusk and the captain's runner leaves that night. Left alone, the runner gets word to the paying house before [Henzo]{lang="jurt"} reads the letter in [[place-hawu|Hawu]]{lang="jurt"}.

### What the letter asks

[[being-weilengjnch|Weileng]]{lang="jurt"} withholds the office and asks for more silver to support the court. He names no price that will secure the office. As long as he waits, both sides need him. Track who knows the contents and who knows only where the courier went.

## Running the culture {#running-the-culture}

A household short of rice takes its case to the village headman and elders. Put the other households in the room. They have to make up any shortfall. A quarrel between villages, a retainer's involvement or bloodshed takes the case to the lord's judge. The [[lore-jenchaiclt|village headman]] speaks for the village there.

At the ferry, ask a retainer to identify the difficulty in an order. Let him put his objection once. Give the lord a chance to release him before introducing witnesses. Once the order stands in public, what can a companion outside the household do for him?

## A winter at court {#a-winter-at-court}

[[scenario-vcntbld|The Vacant Blade]] is the campaign frame, from first frost to the New Year rite on [[place-zojaishrn|Zojai]]{lang="jurt"}. The three adventures stand alone or fit into the campaign in any order.

For a dispute over grain, start [[scenario-rcbfrsnw|Rice Before the Snow]] in [[place-buiwu|Buiwu]]{lang="jurt"}. [[being-zenjaitsuiwo|Zenjai Tsuiwo]]{lang="jurt"} offers 1,500 spears for enough grain to feed the north. Both sides have promised rice they lack. Have the party count for one house or carry for the other. Whose stores do they inspect first? On the morning of day twelve snow closes the shoulder roads.

For diplomacy at sea, start [[scenario-prfctrdhll|The Prefect in the Red Hall]] with an embassy from [[place-lengwou|Lengwou]]{lang="jurt"} or a crew arriving in [[place-rinwu|Rinwu]]{lang="jurt"}. [[being-hojarinjai|Rinjai Hoja]]{lang="jurt"} holds a mainland prefect. The court wants him returned, [Henzo]{lang="jurt"} wants a ransom and a war junk waits outside the coves. Do the players approach [Hoja]{lang="jurt"} or signal the ship? [Hoja]{lang="jurt"} chooses at first light on day five.

### Other ways into the contest

A merchant in [[place-yuwu|Yuwu]]{lang="jurt"} holds [[miscgear-dwnrtbll|the Bell of the Dawn Rite]] in pawn. [[being-wojaidoja|Wojai Doja]]{lang="jurt"} can redeem it himself or let someone else win the Emperor's gratitude. Give an escort party the choice of whose help to seek before the bell must sound at New Year.

For money and dates, follow the [Weiju]{lang="jurt"} family to the court strongroom at [[place-tsaimustrng|Tsaimu]]{lang="jurt"} and the Omen-Reader to [[place-zijaiobsrvt|The Observatory of Zijai]]. Take a seagoing party to [[place-weworeefs|The Wewo Reefs]] or a retainer seeking a blade to the [Jaju]{lang="jurt"} smiths at [[place-tsaigenfrg|The Forge of Tsaigen]].

See [all adventures set in this region](#regional-adventures).

## Encounters {#encounters}

Choose or roll a d6 when travelers reach a ferry or pass on the road to court. Away from the water, let a gate clerk keep the roll.

| d6  | Encounter                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | A retainer has given his name. The clerk asks him to repeat it in front of someone wearing his lord's colors.      |
| 2   | A village headman wants help counting bales. His nephew asks for a private word before the total goes on the roll. |
| 3   | A shrine dancer asks for a seat in the boat. The men who knelt to her inside the gate take the best places.        |
| 4   | A guard tells a porter to wait. The guard's relief arrives and the porter is still there.                          |
| 5   | A courier needs a fresh horse before the pass closes. The only spare belongs to a rival house.                     |
| 6   | A party coming down through the snow reports a broken bridge. The last cart has already started up.                |

## Adventures in [Jenchai]{lang="jurt"} {#regional-adventures}

```sql
WITH RECURSIVE edges(parent, child) AS (
  SELECT unnest(p.data.parents), p.address.canonical
  FROM notes p
  WHERE p.type = 'place' AND p.state = 'full' AND p.documents IS NULL
),
lands(addr) AS (
  SELECT 'thalorna-note-place-jenchairgn'
  UNION
  SELECT e.child FROM edges e JOIN lands l ON e.parent = l.addr
),
settings(adventure, location) AS (
  SELECT s.address.canonical, unnest(s.data.locations)
  FROM notes s
  WHERE s.type = 'scenario' AND s.state = 'full' AND s.documents IS NULL
)
SELECT a.address.slug AS _ref, a.name.full AS "Title",
       CASE WHEN a.subType = 'campaign' THEN 'Campaign frame' ELSE 'Adventure' END AS "Kind"
FROM notes a
WHERE NOT list_contains(coalesce(a.tags, []), 'draft') AND a.type = 'scenario' AND a.state = 'full' AND a.documents IS NULL
  AND a.address.canonical IN (SELECT s.adventure FROM settings s JOIN lands l ON s.location = l.addr)
ORDER BY a.subType, a.nameSort COLLATE NOACCENT.NOCASE
```
