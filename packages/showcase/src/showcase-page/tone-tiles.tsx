const tiles = [
  {
    tone: "bg-pink text-pink-foreground",
    value: "3",
    label: "workouts planned",
  },
  {
    tone: "bg-mint text-mint-foreground",
    value: "12.4 km",
    label: "this week",
  },
  {
    tone: "bg-yellow text-yellow-foreground",
    value: "41",
    label: "days in a row",
  },
]

/** Tones tell kinds apart. They never mean a state. */
export function ToneTiles() {
  return (
    <dl className="grid w-full gap-4 md:grid-cols-3">
      {tiles.map(({ tone, value, label }) => (
        <div
          key={label}
          className={`${tone} flex flex-col-reverse rounded-2xl p-5`}
        >
          <dt className="text-sm">{label}</dt>
          <dd className="text-3xl font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
