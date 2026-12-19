import * as React from "react"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/** The path after `#`, such as "/review/tag". Empty on the server and without a hash. */
export function useHashRoute() {
  return React.useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => ""
  )
}
