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
 * Expand each clause into one slot per required card.
 */
const expandSlots = (patterns: CardPattern[]): CardPattern[] => {
  const slots: CardPattern[] = []
  for (const pattern of patterns) {
    const count = pattern.count || 1
    for (let i = 0; i < count; i++) {
      slots.push(pattern)
    }
  }
  return slots
}

/**
 * Assign distinct cards to pattern slots. Overlapping clauses can share
 * candidate cards, so a greedy first match is not enough.
 */
const canAssignDistinctCards = (collection: Collection, patterns: CardPattern[]): boolean => {
  const cards = Array.from(collection)
  const slots = expandSlots(patterns)
  const slotMatch = new Array<number>(slots.length).fill(-1)
  const cardMatch = new Map<number, number>()

  const assign = (slot: number, seen: Set<number>): boolean => {
    for (const cardIndex of cards) {
      if (seen.has(cardIndex)) continue
      if (!matchesPattern(cardIndex, slots[slot])) continue
      seen.add(cardIndex)
      const previousSlot = cardMatch.get(cardIndex)
      if (previousSlot === undefined || assign(previousSlot, seen)) {
        cardMatch.set(cardIndex, slot)
        slotMatch[slot] = cardIndex
        return true
      }
    }
    return false
  }

  for (let slot = 0; slot < slots.length; slot++) {
    if (!assign(slot, new Set())) return false
  }
  return slotMatch.every((cardIndex) => cardIndex !== -1)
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

      // Each card may satisfy only one pattern clause.
      if (!canAssignDistinctCards(collection, definition.pattern.cards)) return 0

      return definition.points
    },
  }
}
