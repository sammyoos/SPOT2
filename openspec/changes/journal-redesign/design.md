## Context
See proposal.md. The stack stays React, TypeScript and Vite: the app already loads well inside its limit.

## Goals / Non-Goals
**Goals:** match the agreed mockup and keep the load and update limits.
**Non-Goals:** saved searches, inventory tracking, a dark theme.

## Decisions
- **Potions are part of the dataset.** The recipe generator gives each distinct set of effects a potion id. Grouping is then a lookup, and effect filters are checked once per potion (under two thousand) rather than once per recipe (133,851). Grouping by comparing effects on each search was the alternative, and is slower.
- **Fonts are bundled**, not loaded from Google, so the app makes no third-party requests. Text shows in a fallback font until they arrive.
- **The native dialog element** holds the content packs, which gives focus handling and Escape for free.

## Risks / Trade-offs
- [The paper look could reduce contrast] → text colors are checked against the paper color, and effects are marked by icon and style as well as color.
