export const CardType = {
  CHAFF: "chaff",
  ANIMAL: "animal",
  RIBBON: "ribbon",
  BRIGHT: "bright",
} as const
export type CardType = (typeof CardType)[keyof typeof CardType]

export const FlowerType = {
  PINE: "pine",
  PLUM: "plum",
  CHERRY: "cherry",
  WISTERIA: "wisteria",
  IRIS: "iris",
  PEONY: "peony",
  BUSH_CLOVER: "bush-clover",
  SUSUKI: "susuki",
  CHRYSANTHEMUM: "chrysanthemum",
  MAPLE: "maple",
  WILLOW: "willow",
  PAULOWNIA: "paulownia",
} as const
export type FlowerType = (typeof FlowerType)[keyof typeof FlowerType]

const CARDS_LENGTH = 48

/**
 * Romanized Japanese card names used by hanafuda-art saves and asset paths.
 * Order matches the standard 0-47 card index used by this library.
 */
export const JAPANESE_CARD_NAMES = Object.freeze([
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
] as const)

export type JapaneseCardName = (typeof JAPANESE_CARD_NAMES)[number]

const CARD_DATA: ReadonlyArray<[string, CardType, FlowerType, number, JapaneseCardName]> =
  Object.freeze([
    // January - Pine (Matsu)
    ["crane", CardType.BRIGHT, FlowerType.PINE, 1, "matsu-ni-tsuru"], // 0
    ["poetry-ribbon", CardType.RIBBON, FlowerType.PINE, 1, "matsu-no-tan"], // 1
    ["chaff-1", CardType.CHAFF, FlowerType.PINE, 1, "matsu-no-kasu-1"], // 2
    ["chaff-2", CardType.CHAFF, FlowerType.PINE, 1, "matsu-no-kasu-2"], // 3

    // February - Plum (Ume)
    ["bush-warbler", CardType.ANIMAL, FlowerType.PLUM, 2, "ume-ni-uguisu"], // 4
    ["poetry-ribbon", CardType.RIBBON, FlowerType.PLUM, 2, "ume-no-tan"], // 5
    ["chaff-1", CardType.CHAFF, FlowerType.PLUM, 2, "ume-no-kasu-1"], // 6
    ["chaff-2", CardType.CHAFF, FlowerType.PLUM, 2, "ume-no-kasu-2"], // 7

    // March - Cherry (Sakura)
    ["curtain", CardType.BRIGHT, FlowerType.CHERRY, 3, "sakura-ni-maku"], // 8
    ["poetry-ribbon", CardType.RIBBON, FlowerType.CHERRY, 3, "sakura-no-tan"], // 9
    ["chaff-1", CardType.CHAFF, FlowerType.CHERRY, 3, "sakura-no-kasu-1"], // 10
    ["chaff-2", CardType.CHAFF, FlowerType.CHERRY, 3, "sakura-no-kasu-2"], // 11

    // April - Wisteria (Fuji)
    ["cuckoo", CardType.ANIMAL, FlowerType.WISTERIA, 4, "fuji-ni-kakku"], // 12
    ["red-ribbon", CardType.RIBBON, FlowerType.WISTERIA, 4, "fuji-no-tan"], // 13
    ["chaff-1", CardType.CHAFF, FlowerType.WISTERIA, 4, "fuji-no-kasu-1"], // 14
    ["chaff-2", CardType.CHAFF, FlowerType.WISTERIA, 4, "fuji-no-kasu-2"], // 15

    // May - Iris (Ayame)
    ["bridge", CardType.ANIMAL, FlowerType.IRIS, 5, "ayame-ni-yatsuhashi"], // 16
    ["red-ribbon", CardType.RIBBON, FlowerType.IRIS, 5, "ayame-no-tan"], // 17
    ["chaff-1", CardType.CHAFF, FlowerType.IRIS, 5, "ayame-no-kasu-1"], // 18
    ["chaff-2", CardType.CHAFF, FlowerType.IRIS, 5, "ayame-no-kasu-2"], // 19

    // June - Peony (Botan)
    ["butterfly", CardType.ANIMAL, FlowerType.PEONY, 6, "botan-ni-chou"], // 20
    ["blue-ribbon", CardType.RIBBON, FlowerType.PEONY, 6, "botan-no-tan"], // 21
    ["chaff-1", CardType.CHAFF, FlowerType.PEONY, 6, "botan-no-kasu-1"], // 22
    ["chaff-2", CardType.CHAFF, FlowerType.PEONY, 6, "botan-no-kasu-2"], // 23

    // July - Bush Clover (Hagi)
    ["boar", CardType.ANIMAL, FlowerType.BUSH_CLOVER, 7, "hagi-ni-inoshishi"], // 24
    ["red-ribbon", CardType.RIBBON, FlowerType.BUSH_CLOVER, 7, "hagi-no-tan"], // 25
    ["chaff-1", CardType.CHAFF, FlowerType.BUSH_CLOVER, 7, "hagi-no-kasu-1"], // 26
    ["chaff-2", CardType.CHAFF, FlowerType.BUSH_CLOVER, 7, "hagi-no-kasu-2"], // 27

    // August - Susuki Grass
    ["moon", CardType.BRIGHT, FlowerType.SUSUKI, 8, "susuki-ni-tsuki"], // 28
    ["geese", CardType.ANIMAL, FlowerType.SUSUKI, 8, "susuki-ni-kari"], // 29
    ["chaff-1", CardType.CHAFF, FlowerType.SUSUKI, 8, "susuki-no-kasu-1"], // 30
    ["chaff-2", CardType.CHAFF, FlowerType.SUSUKI, 8, "susuki-no-kasu-2"], // 31

    // September - Chrysanthemum (Kiku)
    ["sake-cup", CardType.ANIMAL, FlowerType.CHRYSANTHEMUM, 9, "kiku-ni-sakazuki"], // 32
    ["blue-ribbon", CardType.RIBBON, FlowerType.CHRYSANTHEMUM, 9, "kiku-no-tan"], // 33
    ["chaff-1", CardType.CHAFF, FlowerType.CHRYSANTHEMUM, 9, "kiku-no-kasu-1"], // 34
    ["chaff-2", CardType.CHAFF, FlowerType.CHRYSANTHEMUM, 9, "kiku-no-kasu-2"], // 35

    // October - Maple (Momiji)
    ["deer", CardType.ANIMAL, FlowerType.MAPLE, 10, "momiji-ni-shika"], // 36
    ["blue-ribbon", CardType.RIBBON, FlowerType.MAPLE, 10, "momiji-no-tan"], // 37
    ["chaff-1", CardType.CHAFF, FlowerType.MAPLE, 10, "momiji-no-kasu-1"], // 38
    ["chaff-2", CardType.CHAFF, FlowerType.MAPLE, 10, "momiji-no-kasu-2"], // 39

    // November - Willow (Yanagi)
    ["rain-man", CardType.BRIGHT, FlowerType.WILLOW, 11, "yanagi-ni-ono-no-toufuu"], // 40
    ["swallow", CardType.ANIMAL, FlowerType.WILLOW, 11, "yanagi-ni-tsubame"], // 41
    ["red-ribbon", CardType.RIBBON, FlowerType.WILLOW, 11, "yanagi-no-tan"], // 42
    ["chaff", CardType.CHAFF, FlowerType.WILLOW, 11, "yanagi-no-kasu"], // 43

    // December - Paulownia (Kiri)
    ["phoenix", CardType.BRIGHT, FlowerType.PAULOWNIA, 12, "kiri-ni-ho-oh"], // 44
    ["chaff-1", CardType.CHAFF, FlowerType.PAULOWNIA, 12, "kiri-no-kasu-1"], // 45
    ["chaff-2", CardType.CHAFF, FlowerType.PAULOWNIA, 12, "kiri-no-kasu-2"], // 46
    ["chaff-3", CardType.CHAFF, FlowerType.PAULOWNIA, 12, "kiri-no-kasu-3"], // 47
  ])

export type Card = {
  id: string
  name: string
  japaneseName: JapaneseCardName
  type: CardType
  flower: FlowerType
  month: number
}

export const CARDS: ReadonlyArray<Card> = Object.freeze(
  Array.from({ length: CARDS_LENGTH }, (_, index) => {
    const [name, type, flower, month, japaneseName] = CARD_DATA[index]
    return Object.freeze({
      id: `${flower}-${name}`,
      name,
      japaneseName,
      type,
      flower,
      month,
    })
  })
)

const CARD_INDEX_BY_ID: ReadonlyMap<string, number> = new Map(
  CARDS.map((card, index) => [card.id, index])
)
const CARD_INDEX_BY_JAPANESE_NAME: ReadonlyMap<string, number> = new Map(
  CARDS.map((card, index) => [card.japaneseName, index])
)

// Commonly referenced card indices
export const BRIGHT_INDICES: ReadonlyArray<number> = Object.freeze([0, 8, 28, 40, 44])
export const POETRY_RIBBON_INDICES: ReadonlyArray<number> = Object.freeze([1, 5, 9])
export const BLUE_RIBBON_INDICES: ReadonlyArray<number> = Object.freeze([21, 33, 37])
export const RED_RIBBON_INDICES: ReadonlyArray<number> = Object.freeze([13, 17, 25, 42])
export const ANIMAL_INDICES: ReadonlyArray<number> = Object.freeze([
  4, 12, 16, 20, 24, 29, 32, 36, 41,
])

/**
 * Get card data by index
 */
export const getCard = (index: number): Card | null => {
  if (index < 0 || index >= CARDS_LENGTH) return null
  return CARDS[index]
}

/**
 * Get multiple cards by indices
 */
export const getCards = (indices: number[]): Card[] => {
  return indices.map(getCard).filter((card) => card !== null)
}

/**
 * Find all cards of a specific type
 */
export const findCardIndicesByType = (type: CardType): number[] =>
  CARDS.reduce((indices, card, index) => {
    if (card.type === type) indices.push(index)
    return indices
  }, [] as number[])

/**
 * Find all cards from a specific month
 */
export const findCardIndicesByMonth = (month: number): number[] =>
  CARDS.reduce((indices, card, index) => {
    if (card.month === month) indices.push(index)
    return indices
  }, [] as number[])

/**
 * Check if a value is a valid card index
 */
export const isValidCardIndex = (index: unknown): index is number => {
  return typeof index === "number" && Number.isInteger(index) && index >= 0 && index < CARDS_LENGTH
}

/**
 * Look up a card by its English id (for example `pine-crane`)
 */
export const getCardById = (id: string): Card | null => {
  const index = CARD_INDEX_BY_ID.get(id)
  return index === undefined ? null : CARDS[index]
}

/**
 * Look up a card by its Japanese name (for example `matsu-ni-tsuru`)
 */
export const getCardByJapaneseName = (japaneseName: string): Card | null => {
  const index = CARD_INDEX_BY_JAPANESE_NAME.get(japaneseName)
  return index === undefined ? null : CARDS[index]
}

/**
 * Convert an English card id to the Japanese name used by hanafuda-art
 */
export const cardIdToJapaneseName = (id: string): JapaneseCardName | null => {
  return getCardById(id)?.japaneseName ?? null
}

/**
 * Convert a Japanese card name to the English card id
 */
export const japaneseNameToCardId = (japaneseName: string): string | null => {
  return getCardByJapaneseName(japaneseName)?.id ?? null
}

/**
 * Find the deck index for an English card id
 */
export const findCardIndexById = (id: string): number | null => {
  return CARD_INDEX_BY_ID.get(id) ?? null
}

/**
 * Find the deck index for a Japanese card name
 */
export const findCardIndexByJapaneseName = (japaneseName: string): number | null => {
  return CARD_INDEX_BY_JAPANESE_NAME.get(japaneseName) ?? null
}

/**
 * Type guard for hanafuda-art Japanese card names
 */
export const isJapaneseCardName = (value: unknown): value is JapaneseCardName => {
  return typeof value === "string" && CARD_INDEX_BY_JAPANESE_NAME.has(value)
}
