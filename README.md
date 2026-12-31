# Hanafuda Koi-Koi

A modular JavaScript library for implementing Hanafuda card games, with a focus on Koi-Koi. Version 0.4.0 is meant to be used as card primitives, yaku checking, and rule configuration. The optional turn-loop engine is still exported, but games such as [hanafuda-art](https://github.com/fudapop/hanafuda-art) can ignore it and call the pure helpers directly.

## Features

- Complete 48-card Hanafuda deck with English ids and Japanese names
- Pure card, matching, collection, and deck helpers
- Yaku checking with configurable Koi-Koi rules
- Hand and field redeal checks (`teshi`, `kuttsuki`)
- Optional Koi-Koi game engine and state serialization

## Installation

### NPM

```bash
npm install @fudapop/hanafuda-js
```

The package is tree-shakable (`sideEffects: false`). Import only the modules you need:

```typescript
import { CARDS, getCardByJapaneseName } from "@fudapop/hanafuda-js/core"
import { createScoringManager, KOIKOI_RULES, checkTeyaku } from "@fudapop/hanafuda-js/scoring"
```

### Deno

```typescript
import { createScoringManager, KOIKOI_RULES } from "jsr:@fudapop/hanafuda-js"
```

### CDN

You can include Hanafuda-JS directly in your HTML:

```html
<script src="https://unpkg.com/@fudapop/hanafuda-js"></script>
```

Then use it globally:

```html
<script>
  const scoring = hanafudaJS.createScoringManager(hanafudaJS.KOIKOI_RULES)
  const deck = hanafudaJS.createStandardDeck()
  const collection = hanafudaJS.createCollection()
</script>
```

## Card primitives

Cards are addressed by index `0-47`. Each card keeps its English `id` (`pine-crane`) and now also has the Japanese name used by hanafuda-art saves and asset paths (`matsu-ni-tsuru`).

```typescript
import {
  CARDS,
  getCard,
  getCardById,
  getCardByJapaneseName,
  cardIdToJapaneseName,
  japaneseNameToCardId,
  createCollection,
  isMatch,
} from "@fudapop/hanafuda-js/core"

const crane = getCard(0)
// { id: "pine-crane", name: "crane", japaneseName: "matsu-ni-tsuru", month: 1, ... }

cardIdToJapaneseName("pine-crane") // "matsu-ni-tsuru"
japaneseNameToCardId("matsu-ni-tsuru") // "pine-crane"
getCardByJapaneseName("sakura-ni-maku")?.id // "cherry-curtain"

const field = createCollection({ cards: [0, 8, 28] })
isMatch(0, 1) // true, both January
```

These helpers are pure: they do not mutate their inputs. Collections and decks are explicit mutable containers for game state.

## Yaku checking

Use the scoring manager, or the category checkers, with captured cards. Pass `currentMonth` so month cards (`tsuki-fuda`) can score and so Koi-Koi seasonal viewing limits apply.

```typescript
import { createCollection } from "@fudapop/hanafuda-js/core"
import { createScoringManager, KOIKOI_RULES } from "@fudapop/hanafuda-js/scoring"

const captured = createCollection({ cards: [8, 32] }) // cherry curtain + sake cup
const scoring = createScoringManager(KOIKOI_RULES)

scoring(captured, { currentMonth: 3 })
// [{ name: "hanami-zake", points: 10 }]  // 5 base, doubled in March

scoring(captured, { currentMonth: 4 })
// []  // KOIKOI_RULES.viewing.seasonalOnly
```

### Default Koi-Koi point values

| Yaku | Points |
| --- | --- |
| Gokou | 15 |
| Shikou | 8 |
| Ame-shikou | 7 |
| Sankou | 6 |
| Hanami-zake | 5 |
| Tsukimi-zake | 5 |
| Ino-shika-chou | 5 |
| Aka-tan | 5 |
| Ao-tan | 5 |
| Tan | 1 + 1 per extra ribbon |
| Tane | 1 + 1 per extra animal |
| Kasu | 1 + 1 per extra chaff |
| Tsuki-fuda | 4 |
| Teshi | 6 |
| Kuttsuki | 6 |

Viewing points are configurable:

```typescript
import { createViewingChecker } from "@fudapop/hanafuda-js/scoring"

const checker = createViewingChecker({
  points: 5,
  hanamiPoints: 5,
  tsukimiPoints: 5,
  seasonalOnly: true,
})
```

### Month cards

```typescript
import { checkTsukiFuda, createScoringManager } from "@fudapop/hanafuda-js/scoring"

checkTsukiFuda(captured, 1) // scores only if all four January cards are present

const scoring = createScoringManager()
scoring(captured, { currentMonth: 1 })
```

### Hand yaku and redeals

`checkTeyaku` is a pure function. It accepts a hand or the field, as an array of indices or a collection. Four cards of one month is `teshi`; four pairs is `kuttsuki`. Either result is a redeal condition.

```typescript
import { checkTeyaku } from "@fudapop/hanafuda-js/scoring"

checkTeyaku(playerHand) // teshi / kuttsuki / []
checkTeyaku(fieldCards) // four of one month on the field also triggers a redeal
```

## Optional game engine

The original Koi-Koi turn loop is still available if you want it:

```typescript
import { createKoiKoiGame } from "@fudapop/hanafuda-js"

const game = createKoiKoiGame()
const { state, teyaku } = game.startRound()
```

Prefer the primitive and scoring APIs when you already have your own turn loop.

## 0.4.0 behavior changes

These scoring results changed; the public function signatures did not:

- Hanami-zake and tsukimi-zake default to 5 points instead of 3. Pass `viewing.points` (or `hanamiPoints` / `tsukimiPoints`) to restore another value.
- Card objects now include `japaneseName`. Existing `id` and `name` fields are unchanged.
- Sankou no longer scores when the Rain-man is present.

## Example Application

An example web application demonstrating the library's features is available in the [example/](./example) directory.

## Development

```bash
git clone https://github.com/fudapop/hanafuda-js.git
cd hanafuda-js
npm install
npm test
npm run typecheck
npm run build
```

CI runs on Node 24. The published package still supports the Node versions listed in `engines`.

See [RELEASING.md](./RELEASING.md) for the release process.

## Project Structure

```
hanafuda-js/
├── src/
│   ├── core/           # Card primitives, matching, collections, deck
│   ├── scoring/        # Yaku definitions, rule config, pure checkers
│   └── koikoi/         # Optional game engine
├── tests/
└── README.md
```

## License

MIT
