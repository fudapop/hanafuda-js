import { getCard } from "../../../core/cards.ts"
import type { Collection } from "../../../core/types.ts"
import type { YakuInstance } from "../types.ts"
import { defineYaku } from "../base.ts"

const countCardsByMonth = (collection: Collection): Map<number, number> => {
  const monthCounts = new Map<number, number>()
  for (const cardIndex of collection) {
    const card = getCard(cardIndex)
    if (!card) continue
    monthCounts.set(card.month, (monthCounts.get(card.month) ?? 0) + 1)
  }
  return monthCounts
}

const BASE_TESHI = defineYaku({
  name: "teshi",
  description: ["Four Cards of the Same Month in Initial Hand"],
  points: 6,
  pattern: {
    cards: [{ count: 4 }],
  },
})

const BASE_KUTTSUKI = defineYaku({
  name: "kuttsuki",
  description: ["Four Pairs in Initial Hand"],
  points: 6,
  pattern: {
    cards: [{ count: 8 }],
  },
})

// Four of a Kind (手四)
export const TESHI: YakuInstance = {
  ...BASE_TESHI,
  check(collection: Collection): number {
    if (collection.size !== 8) return 0
    const counts = [...countCardsByMonth(collection).values()]
    return counts.some((count) => count === 4) ? BASE_TESHI.points : 0
  },
}

// Four Pairs (くっつき)
export const KUTTSUKI: YakuInstance = {
  ...BASE_KUTTSUKI,
  check(collection: Collection): number {
    if (collection.size !== 8) return 0
    const counts = [...countCardsByMonth(collection).values()]
    return counts.length === 4 && counts.every((count) => count === 2) ? BASE_KUTTSUKI.points : 0
  },
}
