import { describe, it, expect } from "vitest"
import { createCollection } from "../../../src/core/collection.ts"
import {
  checkMonthYaku,
  checkTsukiFuda,
  createMonthChecker,
} from "../../../src/scoring/rules/month.ts"
import { createScoringManager, KOIKOI_RULES } from "../../../src/scoring/manager.ts"
import type { Collection } from "../../../src/core/types.ts"

const PINE_CARDS = [0, 1, 2, 3]
const PLUM_CARDS = [4, 5, 6, 7]
const MIXED_CARDS = [0, 1, 4, 8]

describe("MonthYaku", () => {
  it("scores tsuki-fuda when the current month is provided", () => {
    const collection: Collection = createCollection({ cards: PINE_CARDS })

    expect(checkMonthYaku(collection)).toEqual([])
    expect(checkMonthYaku(collection, { currentMonth: 1 })).toEqual([
      { name: "tsuki-fuda", points: 4 },
    ])
    expect(checkTsukiFuda(collection, 1)).toEqual([{ name: "tsuki-fuda", points: 4 }])
  })

  it("does not score a different month's four cards", () => {
    const collection: Collection = createCollection({ cards: PINE_CARDS })
    expect(checkMonthYaku(collection, { currentMonth: 2 })).toEqual([])
    expect(checkTsukiFuda(collection, 2)).toEqual([])
  })

  it("does not score incomplete month sets", () => {
    const collection: Collection = createCollection({ cards: MIXED_CARDS })
    expect(checkMonthYaku(collection, { currentMonth: 1 })).toEqual([])
  })

  it("can score additional months when allowed", () => {
    const collection: Collection = createCollection({ cards: [...PINE_CARDS, ...PLUM_CARDS] })
    const checker = createMonthChecker({ allowMultipleMonths: true })

    expect(checker(collection, { currentMonth: 1 })).toEqual([
      { name: "tsuki-fuda", points: 4 },
      { name: "tsuki-fuda", points: 4 },
    ])
  })

  it("scores through the scoring manager when currentMonth is passed", () => {
    const collection: Collection = createCollection({ cards: PINE_CARDS })
    const scoring = createScoringManager(KOIKOI_RULES)

    expect(scoring(collection)).toEqual([])
    expect(scoring(collection, { currentMonth: 1 })).toEqual([{ name: "tsuki-fuda", points: 4 }])
  })

  it("does not mutate the input collection", () => {
    const collection: Collection = createCollection({ cards: PINE_CARDS })
    const before = collection.toJSON()
    checkTsukiFuda(collection, 1)
    checkMonthYaku(collection, { currentMonth: 1 })
    expect(collection.toJSON()).toEqual(before)
  })
})
