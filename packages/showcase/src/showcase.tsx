"use client"

import { Review } from "./review/review"
import { ShowcasePage } from "./showcase-page/showcase-page"
import { useHashRoute } from "./use-hash-route"

type ShowcaseProps = {
  framework: string
}

/** The page every reference app renders: the showcase, or the review pages under `#/review`. */
export function Showcase({ framework }: ShowcaseProps) {
  const route = useHashRoute()

  if (route.startsWith("/review")) return <Review route={route} />
  return <ShowcasePage framework={framework} />
}
