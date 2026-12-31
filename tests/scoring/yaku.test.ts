import { describe, it, expect } from "vitest"
import { createCollection } from "../../src/core/collection.ts"
import { GOKOU, SHIKOU, AME_SHIKOU, SANKOU } from "../../src/scoring/yaku/standard/bright.ts"
import { HANAMI, TSUKIMI } from "../../src/scoring/yaku/standard/viewing.ts"
import { INO_SHIKA_CHOU, TANE } from "../../src/scoring/yaku/standard/animal.ts"
import { AKA_TAN, AO_TAN, TAN } from "../../src/scoring/yaku/standard/ribbon.ts"
import { KASU } from "../../src/scoring/yaku/standard/chaff.ts"
import { TESHI, KUTTSUKI } from "../../src/scoring/yaku/standard/hand.ts"
import { TSUKI_FUDA } from "../../src/scoring/yaku/standard/month.ts"
import { createBrightChecker } from "../../src/scoring/rules/bright.ts"
import { createScoringManager, KOIKOI_RULES } from "../../src/scoring/manager.ts"
import { defineYaku } from "../../src/scoring/yaku/base.ts"
import { CardType, FlowerType } from "../../src/core/cards.ts"

const collectionOf = (cards: number[]) => createCollection({ cards })

describe("Yaku definitions and point values", () => {
  it("scores gokou for 15", () => {
    expect(GOKOU.points).toBe(15)
    expect(GOKOU.check(collectionOf([0, 8, 28, 40, 44]))).toBe(15)
    expect(GOKOU.check(collectionOf([0, 8, 28, 44]))).toBe(0)
  })

  it("scores shikou for 8", () => {
    expect(SHIKOU.points).toBe(8)
    expect(createBrightChecker()(collectionOf([0, 8, 28, 44]))).toEqual([
      { name: "shikou", points: 8 },
    ])
  })

  it("scores ame-shikou for 7", () => {
    expect(AME_SHIKOU.points).toBe(7)
    expect(AME_SHIKOU.check(collectionOf([0, 8, 28, 40]))).toBe(7)
    expect(AME_SHIKOU.check(collectionOf([0, 8, 40]))).toBe(0)
    // Extra non-brights must not let the Rain-man count as one of the three other brights
    expect(AME_SHIKOU.check(collectionOf([0, 8, 40, 2]))).toBe(0)
    expect(createBrightChecker()(collectionOf([0, 8, 28, 40]))).toEqual([
      { name: "ame-shikou", points: 7 },
    ])
  })

  it("scores sankou for 6", () => {
    expect(SANKOU.points).toBe(6)
    expect(SANKOU.check(collectionOf([0, 8, 28]))).toBe(6)
    expect(createBrightChecker()(collectionOf([0, 8, 28]))).toEqual([{ name: "sankou", points: 6 }])
    expect(createBrightChecker()(collectionOf([0, 8, 40]))).toEqual([])
  })

  it("scores hanami-zake for 5", () => {
    expect(HANAMI.points).toBe(5)
    expect(HANAMI.check(collectionOf([8, 32]))).toBe(5)
    expect(HANAMI.check(collectionOf([8]))).toBe(0)
  })

  it("scores tsukimi-zake for 5", () => {
    expect(TSUKIMI.points).toBe(5)
    expect(TSUKIMI.check(collectionOf([28, 32]))).toBe(5)
    expect(TSUKIMI.check(collectionOf([28]))).toBe(0)
  })

  it("scores ino-shika-chou for 5", () => {
    expect(INO_SHIKA_CHOU.points).toBe(5)
    expect(INO_SHIKA_CHOU.check(collectionOf([24, 36, 20]))).toBe(5)
    expect(INO_SHIKA_CHOU.check(collectionOf([24, 36]))).toBe(0)
  })

  it("scores tane-zaku for 1", () => {
    expect(TANE.points).toBe(1)
    expect(TANE.check(collectionOf([4, 12, 16, 20, 24]))).toBe(1)
    expect(TANE.check(collectionOf([4, 12, 16, 20]))).toBe(0)
  })

  it("scores aka-tan for 5", () => {
    expect(AKA_TAN.points).toBe(5)
    expect(AKA_TAN.check(collectionOf([1, 5, 9]))).toBe(5)
    expect(AKA_TAN.check(collectionOf([1, 5]))).toBe(0)
  })

  it("scores ao-tan for 5", () => {
    expect(AO_TAN.points).toBe(5)
    expect(AO_TAN.check(collectionOf([21, 33, 37]))).toBe(5)
    expect(AO_TAN.check(collectionOf([21, 33]))).toBe(0)
  })

  it("scores tan-zaku for 1", () => {
    expect(TAN.points).toBe(1)
    expect(TAN.check(collectionOf([1, 5, 9, 13, 17]))).toBe(1)
    expect(TAN.check(collectionOf([1, 5, 9, 13]))).toBe(0)
  })

  it("scores kasu for 1", () => {
    expect(KASU.points).toBe(1)
    expect(KASU.check(collectionOf([2, 3, 6, 7, 10, 11, 14, 15, 18, 19]))).toBe(1)
    expect(KASU.check(collectionOf([2, 3, 6, 7, 10, 11, 14, 15, 18]))).toBe(0)
  })

  it("scores teshi for 6", () => {
    expect(TESHI.points).toBe(6)
    expect(TESHI.check(collectionOf([0, 1, 2, 3, 12, 16, 20, 24]))).toBe(6)
    expect(TESHI.check(collectionOf([0, 1, 2, 4, 12, 16, 20, 24]))).toBe(0)
  })

  it("scores kuttsuki for 6", () => {
    expect(KUTTSUKI.points).toBe(6)
    expect(KUTTSUKI.check(collectionOf([0, 1, 4, 5, 8, 9, 36, 37]))).toBe(6)
    expect(KUTTSUKI.check(collectionOf([0, 1, 2, 3, 12, 16, 20, 24]))).toBe(0)
  })

  it("scores tsuki-fuda for 4", () => {
    expect(TSUKI_FUDA.points).toBe(4)
    expect(TSUKI_FUDA.check(collectionOf([0, 1, 2, 3]))).toBe(4)
    expect(TSUKI_FUDA.check(collectionOf([0, 1, 2, 4]))).toBe(0)
  })

  it("lets callers pass currentMonth so viewing month limits and tsuki-fuda work", () => {
    const scoring = createScoringManager(KOIKOI_RULES)
    const viewing = collectionOf([8, 32])
    expect(scoring(viewing, { currentMonth: 3 })).toEqual([{ name: "hanami-zake", points: 10 }])
    expect(scoring(viewing, { currentMonth: 4 })).toEqual([])

    const monthCards = collectionOf([0, 1, 2, 3])
    expect(scoring(monthCards, { currentMonth: 1 })).toEqual([{ name: "tsuki-fuda", points: 4 }])
    expect(scoring(monthCards, { currentMonth: 2 })).toEqual([])
  })

  it("assigns distinct cards when custom pattern clauses overlap", () => {
    const overlapping = defineYaku({
      name: "sankou",
      description: ["Two brights plus a willow card"],
      points: 5,
      pattern: {
        cards: [
          { type: CardType.BRIGHT, count: 2 },
          { flower: FlowerType.WILLOW, count: 1 },
        ],
      },
    })

    // Rain-man is both a bright and the willow bright. Matching must be able
    // to reserve it for the willow clause regardless of insertion order.
    expect(overlapping.check(collectionOf([40, 0, 8]))).toBe(5)
    expect(overlapping.check(collectionOf([0, 8, 40]))).toBe(5)
    expect(overlapping.check(collectionOf([40, 0]))).toBe(0)
  })

  it("does not mutate collections while checking yaku", () => {
    const collection = collectionOf([0, 8, 28, 40, 44, 32])
    const before = collection.toJSON()
    GOKOU.check(collection)
    HANAMI.check(collection)
    TSUKIMI.check(collection)
    createBrightChecker()(collection)
    expect(collection.toJSON()).toEqual(before)
  })
})
