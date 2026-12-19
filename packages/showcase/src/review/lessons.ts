export type Lesson = {
  id: string
  title: string
  week: number
  minutes: number
  score: number | null
  status: "Done" | "In progress" | "Not started"
}

export const LESSON_TONES = {
  Done: "success",
  "In progress": "info",
  "Not started": "outline",
} as const

export const lessons: Lesson[] = [
  {
    id: "l01",
    title: "Greetings and names",
    week: 1,
    minutes: 12,
    score: 96,
    status: "Done",
  },
  {
    id: "l02",
    title: "Numbers to 100",
    week: 1,
    minutes: 15,
    score: 88,
    status: "Done",
  },
  {
    id: "l03",
    title: "Ordering food",
    week: 2,
    minutes: 18,
    score: 91,
    status: "Done",
  },
  {
    id: "l04",
    title: "Asking the way",
    week: 2,
    minutes: 14,
    score: 74,
    status: "Done",
  },
  {
    id: "l05",
    title: "The past tense",
    week: 3,
    minutes: 22,
    score: 62,
    status: "In progress",
  },
  {
    id: "l06",
    title: "Irregular verbs",
    week: 3,
    minutes: 20,
    score: null,
    status: "Not started",
  },
  {
    id: "l07",
    title: "At the doctor",
    week: 4,
    minutes: 16,
    score: null,
    status: "Not started",
  },
  {
    id: "l08",
    title: "Small talk",
    week: 4,
    minutes: 10,
    score: null,
    status: "Not started",
  },
]
