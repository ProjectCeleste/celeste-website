export type CivKey = "g" | "e" | "c" | "p" | "r" | "b" | "n" | "i"

export interface QuizQuestion {
  id: number
  title: string
  options: {
    title: string
    score: Record<CivKey, number>
  }[]
}
