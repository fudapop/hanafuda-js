import { TESHI, KUTTSUKI } from "../yaku/standard/hand.ts"
import { getCard } from "../../core/cards.ts"
import type { Collection } from "../../core/types.ts"
import type { ScoringContext, ScoringManager, YakuResult } from "../types.ts"

export type CardSource = Collection | readonly number[]

const toCardIndices = (cards: CardSource): readonly number[] => {
  return Array.isArray(cards) ? cards : Array.from(cards)
}

const countCardsByMonth = (cards: CardSource): Map<number, number> => {
  const monthCounts = new Map<number, number>()
  for (const cardIndex of toCardIndices(cards)) {
    const card = getCard(cardIndex)
    if (!card) continue
    monthCounts.set(card.month, (monthCounts.get(card.month) ?? 0) + 1)
  }
  return monthCounts
}

/**
 * Pure teyaku / redeal check for a hand or the field.
 * Four cards of one month is teshi; four pairs is kuttsuki.
 */
export const checkTeyaku = (cards: CardSource): YakuResult[] => {
  const indices = toCardIndices(cards)
  if (indices.length !== 8) return []

  const monthCounts = countCardsByMonth(indices)
  const counts = [...monthCounts.values()]

  if (counts.some((count) => count === 4)) {
    return [{ name: TESHI.name, points: TESHI.points }]
  }

  if (counts.length === 4 && counts.every((count) => count === 2)) {
    return [{ name: KUTTSUKI.name, points: KUTTSUKI.points }]
  }

  return []
}

/**
 * Create a hand yaku checker
 */
export const createHandChecker = (): ScoringManager => {
  /**
   * Check hand yaku
   */
  return (collection: Collection, context: ScoringContext = {}): YakuResult[] => {
    // Only check hand yaku if explicitly requested via context
    if (!context?.checkTeyaku) return []
    return checkTeyaku(collection)
  }
}

/**
 * Default hand yaku checker
 */
export const checkHandYaku: ScoringManager = createHandChecker()
