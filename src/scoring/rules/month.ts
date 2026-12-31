import { TSUKI_FUDA } from "../yaku/standard/month.ts"
import { getCard } from "../../core/cards.ts"
import type { Collection } from "../../core/types.ts"
import type { ScoringContext, ScoringManager, YakuResult } from "../types.ts"
import type { MonthRules } from "./types.ts"

const countCardsByMonth = (collection: Collection): number[] => {
  const monthCounts = new Array<number>(12).fill(0)
  for (const cardIndex of collection) {
    const card = getCard(cardIndex)
    if (card) {
      monthCounts[card.month - 1]++
    }
  }
  return monthCounts
}

/**
 * Check month-card yaku for a collection.
 * Requires `currentMonth` so the four cards of that month can score.
 */
export const checkTsukiFuda = (
  collection: Collection,
  currentMonth: number,
  rules: MonthRules = {}
): YakuResult[] => {
  if (!Number.isInteger(currentMonth) || currentMonth < 1 || currentMonth > 12) {
    return []
  }

  const { allowMultipleMonths = false } = rules
  const completed: YakuResult[] = []
  const monthCounts = countCardsByMonth(collection)

  if (monthCounts[currentMonth - 1] === 4) {
    completed.push({ name: TSUKI_FUDA.name, points: TSUKI_FUDA.points })
  }

  if (allowMultipleMonths) {
    monthCounts.forEach((count, index) => {
      const month = index + 1
      if (month !== currentMonth && count === 4) {
        completed.push({ name: TSUKI_FUDA.name, points: TSUKI_FUDA.points })
      }
    })
  }

  return completed
}

/**
 * Create a custom month cards yaku checker with specific rules
 */
export const createMonthChecker = (rules: MonthRules = {}): ScoringManager => {
  return (collection: Collection, context: ScoringContext = {}): YakuResult[] => {
    if (!context?.currentMonth) return []
    return checkTsukiFuda(collection, context.currentMonth, rules)
  }
}

/**
 * Default month cards yaku checker (only current month)
 */
export const checkMonthYaku: ScoringManager = createMonthChecker()
