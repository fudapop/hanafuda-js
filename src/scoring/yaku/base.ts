import { getCard } from "../../core/cards.ts"
import type { Collection } from "../../core/types.ts"
import type { CardPattern, YakuDefinition, YakuInstance } from "./types.ts"

/**
 * Check if a card matches a pattern
 */
const matchesPattern = (cardIndex: number, pattern: CardPattern): boolean => {
  const card = getCard(cardIndex)
  if (!card) return false

  if (pattern.id && card.id !== pattern.id) return false
  if (pattern.type && card.type !== pattern.type) return false
  if (pattern.flower && card.flower !== pattern.flower) return false
  if (pattern.month && card.month !== pattern.month) return false

  return true
}

/**
 * Prefer more specific clauses so a named card is reserved before a type count.
 * Ame-shikou needs this: the Rain-man is both `willow-rain-man` and a bright.
 */
const patternSpecificity = (pattern: CardPattern): number => {
  let score = 0
  if (pattern.id) score += 8
  if (pattern.flower) score += 4
  if (pattern.month) score += 2
  if (pattern.type) score += 1
  return score
}

/**
 * Create a new yaku definition
 */
export const defineYaku = (definition: YakuDefinition): YakuInstance => {
  // Validate the definition
  if (!definition.name || !definition.description || !definition.points || !definition.pattern) {
    throw new Error("Invalid yaku definition")
  }

  return {
    ...definition,
    /**
     * Check if the yaku pattern is matched in the given collection
     * @returns Base points earned (0 if pattern is not matched)
     */
    check(collection: Collection): number {
      // Early return if collection is too small
      const minRequired = definition.pattern.cards.reduce(
        (sum, pattern) => sum + (pattern.count || 1),
        0
      )
      if (collection.size < minRequired) return 0

      // Each card may satisfy only one pattern clause. Match specific clauses first
      // so a named bright is not also counted toward a bright-type requirement.
      const used = new Set<number>()
      const patterns = definition.pattern.cards
        .map((pattern, index) => ({ pattern, index }))
        .sort((a, b) => {
          const diff = patternSpecificity(b.pattern) - patternSpecificity(a.pattern)
          return diff !== 0 ? diff : a.index - b.index
        })

      for (const { pattern } of patterns) {
        const needed = pattern.count || 1
        let found = 0
        for (const cardIndex of collection) {
          if (used.has(cardIndex)) continue
          if (!matchesPattern(cardIndex, pattern)) continue
          used.add(cardIndex)
          found++
          if (found === needed) break
        }
        if (found < needed) return 0
      }

      return definition.points
    },
  }
}
