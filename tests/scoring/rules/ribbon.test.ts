import { describe, it, expect } from "vitest"
import { createCollection } from "../../../src/core/collection.ts"
import { createRibbonChecker } from "../../../src/scoring/rules/ribbon.ts"
import type { Collection } from "../../../src/core/types.ts"
import type { ScoringManager, YakuResult } from "../../../src/scoring/types.ts"

const POETRY_RIBBONS = [1, 5, 9]
const BLUE_RIBBONS = [21, 33, 37]
const RED_RIBBONS = [13, 17, 25]
const EXTRA_RIBBON = 42

describe("RibbonYaku", () => {
  it("scores aka-tan (poetry ribbons)", () => {
    const collection: Collection = createCollection({ cards: POETRY_RIBBONS })
    const ribbonChecker: ScoringManager = createRibbonChecker()
    const result: YakuResult[] = ribbonChecker(collection)
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe("aka-tan")
    expect(result[0].points).toBe(5)
  })

  it("scores ao-tan (blue ribbons)", () => {
    const collection: Collection = createCollection({ cards: BLUE_RIBBONS })
    const result = createRibbonChecker()(collection)
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe("ao-tan")
    expect(result[0].points).toBe(5)
  })

  it("scores tan-zaku and extra ribbon points", () => {
    const collection: Collection = createCollection({
      cards: [...POETRY_RIBBONS, ...RED_RIBBONS.slice(0, 2)],
    })
    const ribbonChecker = createRibbonChecker()
    let result = ribbonChecker(collection)
    expect(result.map((yaku) => yaku.name)).toContain("tan-zaku")
    expect(result.find((yaku) => yaku.name === "tan-zaku")?.points).toBe(1)

    collection.add(RED_RIBBONS[2])
    result = ribbonChecker(collection)
    expect(result.find((yaku) => yaku.name === "tan-zaku")?.points).toBe(2)

    collection.add(EXTRA_RIBBON)
    result = createRibbonChecker({ extraPoints: 2 })(collection)
    expect(result.find((yaku) => yaku.name === "tan-zaku")?.points).toBe(5)
  })

  it("can score aka-tan, ao-tan, and tan together", () => {
    const collection: Collection = createCollection({
      cards: [...POETRY_RIBBONS, ...BLUE_RIBBONS],
    })
    const result = createRibbonChecker({ allowMultiple: true })(collection)
    expect(result.map((yaku) => yaku.name).sort()).toEqual(["aka-tan", "ao-tan", "tan-zaku"])
    expect(result.find((yaku) => yaku.name === "tan-zaku")?.points).toBe(2)
  })
})
