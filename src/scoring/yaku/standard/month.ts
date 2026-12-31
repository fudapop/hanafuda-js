import { getCard } from "../../../core/cards.ts"
import type { Collection } from "../../../core/types.ts"
import type { YakuInstance } from "../types.ts"
import { defineYaku } from "../base.ts"

const BASE_TSUKI_FUDA = defineYaku({
  name: "tsuki-fuda",
  description: ["Four Cards of the Same Month"],
  points: 4,
  pattern: {
    cards: [{ count: 4 }],
  },
})

/**
 * Month Cards (月札)
 * Pattern matching needs the current month, so use `checkTsukiFuda` or
 * `checkMonthYaku` with `currentMonth`. Direct `check()` scores any complete month set.
 */
export const TSUKI_FUDA: YakuInstance = {
  ...BASE_TSUKI_FUDA,
  check(collection: Collection): number {
    const monthCounts = new Array<number>(12).fill(0)
    for (const cardIndex of collection) {
      const card = getCard(cardIndex)
      if (card) monthCounts[card.month - 1]++
    }
    return monthCounts.some((count) => count === 4) ? BASE_TSUKI_FUDA.points : 0
  },
}
