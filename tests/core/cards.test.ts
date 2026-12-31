import { describe, it, expect } from "vitest"
import {
  getCard,
  findCardIndicesByType,
  findCardIndicesByMonth,
  CardType,
  CARDS,
  JAPANESE_CARD_NAMES,
  getCardById,
  getCardByJapaneseName,
  cardIdToJapaneseName,
  japaneseNameToCardId,
  findCardIndexById,
  findCardIndexByJapaneseName,
  isJapaneseCardName,
  type Card,
} from "../../src/core/cards.ts"

const HANAFUDA_ART_NAMES = [
  "matsu-ni-tsuru",
  "matsu-no-tan",
  "matsu-no-kasu-1",
  "matsu-no-kasu-2",
  "ume-ni-uguisu",
  "ume-no-tan",
  "ume-no-kasu-1",
  "ume-no-kasu-2",
  "sakura-ni-maku",
  "sakura-no-tan",
  "sakura-no-kasu-1",
  "sakura-no-kasu-2",
  "fuji-ni-kakku",
  "fuji-no-tan",
  "fuji-no-kasu-1",
  "fuji-no-kasu-2",
  "ayame-ni-yatsuhashi",
  "ayame-no-tan",
  "ayame-no-kasu-1",
  "ayame-no-kasu-2",
  "botan-ni-chou",
  "botan-no-tan",
  "botan-no-kasu-1",
  "botan-no-kasu-2",
  "hagi-ni-inoshishi",
  "hagi-no-tan",
  "hagi-no-kasu-1",
  "hagi-no-kasu-2",
  "susuki-ni-tsuki",
  "susuki-ni-kari",
  "susuki-no-kasu-1",
  "susuki-no-kasu-2",
  "kiku-ni-sakazuki",
  "kiku-no-tan",
  "kiku-no-kasu-1",
  "kiku-no-kasu-2",
  "momiji-ni-shika",
  "momiji-no-tan",
  "momiji-no-kasu-1",
  "momiji-no-kasu-2",
  "yanagi-ni-ono-no-toufuu",
  "yanagi-ni-tsubame",
  "yanagi-no-tan",
  "yanagi-no-kasu",
  "kiri-ni-ho-oh",
  "kiri-no-kasu-1",
  "kiri-no-kasu-2",
  "kiri-no-kasu-3",
] as const

describe("Cards", () => {
  it("retrieves cards correctly", () => {
    // Test valid card
    const card: Card | null = getCard(0)
    expect(card?.type).toBe(CardType.BRIGHT)
    expect(card?.id).toBe("pine-crane")
    expect(card?.japaneseName).toBe("matsu-ni-tsuru")

    // Test invalid indices
    expect(getCard(-1)).toBeNull()
    expect(getCard(48)).toBeNull()
  })

  it("finds cards by type", () => {
    const brights: number[] = findCardIndicesByType(CardType.BRIGHT)
    expect(brights.length).toBe(5)

    const animals: number[] = findCardIndicesByType(CardType.ANIMAL)
    expect(animals.length).toBe(9)

    const ribbons: number[] = findCardIndicesByType(CardType.RIBBON)
    expect(ribbons.length).toBe(10)

    const chaff: number[] = findCardIndicesByType(CardType.CHAFF)
    expect(chaff.length).toBe(24)
  })

  it("finds cards by month", () => {
    // Test each month has exactly 4 cards
    for (let month = 1; month <= 12; month++) {
      const cards: number[] = findCardIndicesByMonth(month)
      expect(cards.length).toBe(4)
    }

    // Test invalid month
    expect(findCardIndicesByMonth(13).length).toBe(0)
    expect(findCardIndicesByMonth(0).length).toBe(0)
  })

  it("includes all 48 hanafuda-art Japanese names exactly once", () => {
    expect(CARDS).toHaveLength(48)
    expect(JAPANESE_CARD_NAMES).toHaveLength(48)
    expect(HANAFUDA_ART_NAMES).toHaveLength(48)

    const names = CARDS.map((card) => card.japaneseName)
    expect(new Set(names).size).toBe(48)
    expect([...names].sort()).toEqual([...HANAFUDA_ART_NAMES].sort())
    expect([...JAPANESE_CARD_NAMES]).toEqual([...HANAFUDA_ART_NAMES])
  })

  it("round-trips English ids and Japanese names", () => {
    for (const card of CARDS) {
      expect(cardIdToJapaneseName(card.id)).toBe(card.japaneseName)
      expect(japaneseNameToCardId(card.japaneseName)).toBe(card.id)
      expect(getCardById(card.id)).toEqual(card)
      expect(getCardByJapaneseName(card.japaneseName)).toEqual(card)
      expect(findCardIndexById(card.id)).toBe(CARDS.indexOf(card))
      expect(findCardIndexByJapaneseName(card.japaneseName)).toBe(CARDS.indexOf(card))
      expect(japaneseNameToCardId(cardIdToJapaneseName(card.id)!)).toBe(card.id)
      expect(cardIdToJapaneseName(japaneseNameToCardId(card.japaneseName)!)).toBe(card.japaneseName)
    }

    expect(getCardById("not-a-card")).toBeNull()
    expect(getCardByJapaneseName("not-a-card")).toBeNull()
    expect(cardIdToJapaneseName("not-a-card")).toBeNull()
    expect(japaneseNameToCardId("not-a-card")).toBeNull()
    expect(isJapaneseCardName("matsu-ni-tsuru")).toBe(true)
    expect(isJapaneseCardName("pine-crane")).toBe(false)
  })
})
